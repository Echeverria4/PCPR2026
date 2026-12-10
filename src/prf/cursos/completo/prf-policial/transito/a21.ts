import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-21",
  resumo: {
    ideia:
      "A Resolução 968/2022 regula a identificação de veículos do art. 114 do CTB: o que é gravado, onde, quem pode regravar e como regularizar motores. A aula cobra também a Resolução 969/2022, das placas PIV. São 37 blocos: A Res. 968 e o art. 114; quem segue a regra; as seções do VIN; outras siglas; itens de identificação; identificação oculta; gravação do VIN; segunda gravação do VIN; motor e outras peças; etiquetas (ETA); vidros e veículo inacabado; ano de fabricação; dever de informar; regravações; erro de fábrica no VIN; troca de agregados; troca de ETA e plaquetas; troca de motor; motor sem número ou duplicado; motor fora do padrão; número dado pelo órgão; chassi duplicado; renavam e VIN fora do padrão; infrações e vigência da 968; res. 969: a placa PIV; QR Code; segunda placa traseira; placa antiga (PNU); troca em outra UF; fabricantes e estampadores; credenciamento e sanções; autoridades e diplomatas; placa de fabricante; placa de experiência; clonagem; infrações da placa; pegadinhas.",
    itens: [
      {
        parte: "1. A Res. 968 e o art. 114",
        termo: "Res. 968/2022",
        faz: "Fixa o critério de identificação de veículos do art. 114 do CTB. É de 20/06/2022 e entrou em vigor em 1º/07/2022.",
      },
      {
        termo: "Art. 114 do CTB",
        faz: "O veículo é identificado por caracteres gravados no chassi ou no monobloco e repetidos em outras partes. Quem grava é o fabricante ou montador, junto com o ano de fabricação, que não pode ser alterado.",
      },
      {
        termo: "Mudar a identificação",
        faz: "Nenhum proprietário pode fazer, nem mandar fazer, mudança na identificação do veículo sem permissão prévia da autoridade executiva de trânsito (art. 114, § 3º).",
      },
      {
        parte: "2. Quem segue a regra",
        termo: "Veículos alcançados",
        faz: "Veículos fabricados, montados e encarroçados, nacionais ou importados (art. 2º).",
      },
      {
        termo: "Fora da Res. 968",
        faz: "Quatro exceções: tratores; protótipos usados só em competição e registrados na espécie competição; veículos de uso bélico; veículos para exportação que não vão a registro e licenciamento.",
        pista: "Moto, reboque, importado, elétrico, oficial, de coleção e diplomático seguem a regra.",
      },
      {
        parte: "3. As seções do VIN",
        termo: "VIN",
        faz: "17 caracteres em três seções: WMI (3), VDS (6) e VIS (8).",
        pista: "O VIS é o que aparece nos vidros.",
      },
      {
        termo: "WMI",
        faz: "Primeira seção do VIN, com 3 caracteres. Identifica o fabricante.",
      },
      {
        termo: "VDS",
        faz: "Segunda seção do VIN, com 6 caracteres. Descreve as características gerais do veículo.",
      },
      {
        termo: "VIS",
        faz: "Terceira e última seção do VIN, com 8 caracteres. Separa um veículo do outro na produção.",
      },
      {
        termo: "Divisor",
        faz: "Símbolo, caractere ou marca física que separa as seções do VIN ou mostra onde ele começa e termina.",
      },
      {
        parte: "4. Outras siglas",
        termo: "NIEV",
        faz: "Número do equipamento veicular (carroceria), com 17 caracteres, dado pelo fabricante do equipamento.",
      },
      {
        termo: "NICV",
        faz: "Número da carroceria de ônibus, com 21 caracteres, dado pelo encarroçador.",
      },
      {
        termo: "SSP",
        faz: "Terceira seção do NICV, com 6 dígitos. Mostra a sequência de produção da carroceria.",
      },
      {
        termo: "Fornecedor",
        faz: "Pessoa física ou jurídica que fabrica, monta, importa, encarroça ou modifica um veículo.",
      },
      {
        termo: "Agregado",
        faz: "Motor, câmbio, cabine, carroceria, eixo ou outra peça que serve para identificar o veículo.",
      },
      {
        parte: "5. Itens de identificação",
        termo: "Base de todos",
        faz: "VIN gravado no chassi ou no monobloco e número do motor, quando houver motor (art. 4º, I e II).",
      },
      {
        termo: "4.536 kg ou mais",
        faz: "Veículo automotor com PBT igual ou acima de 4.536 kg também tem número na caixa de câmbio e nos eixos de tração.",
      },
      {
        termo: "Rebocado acima de 3.500 kg",
        faz: "Veículo rebocado com PBT acima de 3.500 kg tem número nos eixos.",
      },
      {
        termo: "Carroceria e cabine",
        faz: "NIEV na carroceria montada depois da fabricação. NICV em ônibus e micro-ônibus (M2 e M3) encarroçados. Número da cabine quando o habitáculo é montado sobre o chassi.",
      },
      {
        termo: "Etiquetas, vidros e plaquetas",
        faz: "ETA com VIN ou VIS, VIS nos vidros, plaqueta de pesos e capacidades (quando exigida) e plaqueta do SSP no M3 encarroçado.",
      },
      {
        termo: "Plaqueta do SSP",
        faz: "Destrutível ao ser retirada e fixada de vez (soldada, rebitada ou colada): na carroceria, na portinhola dianteira, na lateral direita ou na cabine perto do motorista.",
      },
      {
        termo: "Uma ou duas linhas",
        faz: "Número gravado direto na peça pode ficar em 1 ou 2 linhas. Divisores e caracteres especiais são opcionais. De preferência, em local de fácil acesso.",
      },
      {
        parte: "6. Identificação oculta",
        termo: "Identificação oculta",
        faz: "VIS ou VIN em local escolhido pelo fabricante: monobloco, chassi, cabine ou, em ônibus e micro-ônibus, carroceria.",
      },
      {
        termo: "Isentos da oculta",
        faz: "Ciclomotores, motonetas, motocicletas, triciclos, quadriciclos, reboques, semirreboques e ônibus M3.",
      },
      {
        termo: "Oculta e o CAT",
        faz: "Não precisa ser mostrada na emissão do CAT. O fabricante informa o local aos órgãos do SNT, às polícias e à perícia oficial sempre que pedirem.",
      },
      {
        parte: "7. Gravação do VIN",
        termo: "Lado direito, 0,2 mm",
        faz: "O VIN vai no lado direito do chassi ou do monobloco, pela norma técnica, com profundidade mínima de 0,2 mm (art. 5º).",
      },
      {
        termo: "Chassi não metálico",
        faz: "O VIN vai em plaqueta metálica destrutível, incorporada ou moldada no chassi ou monobloco durante a fabricação.",
      },
      {
        termo: "Punção manual",
        faz: "Proibida para gravar o VIN. Exceção: fabricante que produz até 500 veículos por ano.",
      },
      {
        termo: "Ano-modelo",
        faz: "É o décimo caractere do VIN. Pode ser o ano anterior, o mesmo ou o seguinte ao de fabricação.",
      },
      {
        termo: "Décimo caractere",
        faz: "Pode ser letra ou número, mas sempre indica o ano-modelo.",
      },
      {
        termo: "VIN em duas e três rodas",
        faz: "Ciclomotor, motoneta, motocicleta, triciclo e quadriciclo: caracteres com no mínimo 4 mm de altura, gravados em ponto na coluna de direção ou no chassi.",
      },
      {
        termo: "VIN em reboque e M3",
        faz: "Na face lateral externa da longarina direita. No M3, na frente do chassi, perto do eixo dianteiro. No reboque, num trecho de até 10% da longarina, fácil de ver.",
      },
      {
        termo: "Película sobre o VIN",
        faz: "Proibida. Só vale a película de proteção posta pelo fabricante, desde que não impeça ver ou inspecionar.",
      },
      {
        parte: "8. Segunda gravação do VIN",
        termo: "Quatro formas",
        faz: "Alto relevo (altura mínima de 0,2 mm), plaqueta metálica destrutível (colada, soldada ou rebitada), baixo relevo (0,2 mm) ou ETA.",
        pista: "Reboque e semirreboque não podem usar a ETA como segunda gravação.",
      },
      {
        termo: "Longarina esquerda",
        faz: "Em reboque e semirreboque, a segunda gravação vai na longarina esquerda, com as mesmas regras da primeira.",
      },
      {
        termo: "Cabine ou monobloco",
        faz: "A segunda gravação vai em quadrante diferente da primeira. A feita na cabine pode valer como número da cabine.",
      },
      {
        termo: "Isentos da segunda",
        faz: "Ciclomotores, motonetas, motocicletas, triciclos, quadriciclos, chassis plataforma e ônibus M3 encarroçados.",
      },
      {
        parte: "9. Motor e outras peças",
        termo: "Número do motor",
        faz: "Gravado no bloco, em local fácil de ver depois da montagem, em alto ou baixo relevo. Pode ter letras e números (art. 7º).",
      },
      {
        termo: "Bloco difícil de ver",
        faz: "O número é repetido em etiqueta ou plaqueta destrutível, resistente ao tempo, no compartimento do motor, em peça que não sai com facilidade.",
      },
      {
        termo: "Motor de duas e três rodas",
        faz: "Ciclomotor, motoneta, moto, triciclo e quadriciclo têm segunda gravação do motor em etiqueta ou plaqueta destrutível.",
      },
      {
        termo: "Motor elétrico",
        faz: "Número no bloco, na carcaça ou na peça de tração. Aceita plaqueta destrutível, para evitar risco de descarga elétrica.",
      },
      {
        termo: "Gravação de câmbio e eixos",
        faz: "Câmbio, eixos, cabine e carroceria: baixo ou alto relevo direto na peça, fácil de ver. Plaqueta metálica ou ETA é opcional (art. 11).",
      },
      {
        parte: "10. Etiquetas (ETA)",
        termo: "ETA",
        faz: "Etiqueta autocolante que se destrói ao ser removida. Traz pelo menos o VIS.",
      },
      {
        termo: "Cinco requisitos da ETA",
        faz: "Ter pelo menos o VIS, ser autocolante, se destruir ao ser retirada, resistir às intempéries e ter mais um elemento de segurança.",
      },
      {
        termo: "ETA em moto",
        faz: "Ciclomotor, motoneta, moto, triciclo e quadriciclo: sob o assento ou na parte da frente.",
      },
      {
        termo: "ETA nos demais",
        faz: "Uma na coluna da porta dianteira direita e outra no compartimento do motor, quando houver.",
      },
      {
        termo: "ETA em reboque",
        faz: "Numa das longarinas, longe das gravações do VIN. Pode ser trocada por plaqueta metálica soldada ou colada.",
      },
      {
        termo: "ETA em ônibus",
        faz: "Ônibus e micro-ônibus podem usar plaqueta metálica soldada na carroceria no lugar da ETA.",
      },
      {
        termo: "Película sobre a ETA",
        faz: "Sempre proibida, sem exceção.",
      },
      {
        termo: "Segurança informada",
        faz: "Fabricante ou importador informa quais elementos de segurança cada ETA tem.",
      },
      {
        parte: "11. Vidros e veículo inacabado",
        termo: "VIS nos vidros",
        faz: "Em um para-brisa, em um vidro traseiro e em pelo menos dois vidros de cada lado. Os quebra-ventos ficam de fora (art. 9º).",
      },
      {
        termo: "Chassi plataforma",
        faz: "Veículo sem cabine ou com cabine incompleta: quem põe a carroceria faz a ETA e a marcação dos vidros. Não vale para fabricante de equipamento homologado.",
      },
      {
        termo: "Placa nos vidros",
        faz: "Gravar as letras e números da placa nos vidros é opcional, por vontade do dono. A falta dessa gravação não é infração (art. 47).",
      },
      {
        parte: "12. Ano de fabricação",
        termo: "Ano gravado",
        faz: "Gravar o ano de fabricação no chassi ou monobloco é obrigatório (art. 114, § 1º, do CTB). Pode ser ETA, plaqueta destrutível ou etiqueta única com o ano e o VIN ou o VIS.",
      },
      {
        termo: "Gravação do ano",
        faz: "Perto do VIN, em 4 algarismos, com 0,2 mm de profundidade. Altura mínima de 4 mm em duas e três rodas e quadriciclos e de 7 mm nos demais.",
      },
      {
        termo: "Plaqueta do ano",
        faz: "Feita de modo que qualquer tentativa de adulteração fique clara.",
      },
      {
        parte: "13. Dever de informar",
        termo: "Imagens dos números",
        faz: "Fabricantes e importadores mandam ao órgão máximo executivo da União o local, o padrão, a fonte e o tamanho de todos os números, e como ler o VIN e os motores (art. 13).",
      },
      {
        termo: "Repasse das imagens",
        faz: "O órgão máximo executivo da União repassa esses dados aos órgãos do SNT, às polícias e à perícia oficial.",
      },
      {
        termo: "Mudança de padrão",
        faz: "Se mudar modelo, padrão ou local de gravação, o fabricante atualiza o órgão máximo com 30 dias de antecedência, no mínimo.",
      },
      {
        parte: "14. Regravações",
        termo: "Regravação",
        faz: "Exige autorização prévia, razão justificada e empresa credenciada. Usa superfície virgem e o caractere “R”.",
      },
      {
        termo: "Prova para regravar",
        faz: "Além da razão justificada, o dono comprova a propriedade e a originalidade do veículo e dos agregados.",
      },
      {
        termo: "Quem credencia",
        faz: "Os órgãos executivos de trânsito estaduais ou distrital credenciam as empresas de regravação e regulam o processo.",
      },
      {
        termo: "VIN regravado",
        faz: "Segue a norma técnica própria, com profundidade mínima de 0,2 mm.",
      },
      {
        termo: "Itens com “R”",
        faz: "VIN, câmbio, NIEV, cabine, eixos de tração e eixos de rebocado: regravados em superfície virgem, em local diferente do original, com os mesmos caracteres e o “R”.",
      },
      {
        termo: "Anulação",
        faz: "A gravação adulterada ou deteriorada recebe um “A” no início e outro no final.",
      },
      {
        termo: "Etiqueta e plaqueta nova",
        faz: "O fabricante ou importador fornece, só com autorização do órgão estadual ou distrital. Sem representante no país, o próprio órgão fornece, com a sua marca e a da empresa.",
      },
      {
        termo: "Foto da regravação",
        faz: "A empresa que regrava o chassi manda foto do resultado ao órgão de registro do veículo.",
      },
      {
        parte: "15. Erro de fábrica no VIN",
        termo: "Erro de fábrica",
        faz: "O fabricante pode corrigir o próprio erro e usa a partícula “RF”.",
      },
      {
        termo: "Anular o VIN errado",
        faz: "O fabricante põe a letra “A” no início e no fim do VIN errado, separada por divisor.",
      },
      {
        termo: "VIN correto + RF",
        faz: "Gravado em superfície virgem, de preferência ao lado da anulada, no mesmo padrão. No sistema, consta o VIN com “RF”.",
      },
      {
        termo: "Registro da correção",
        faz: "O fabricante guarda: marca, modelo e versão; VIN corrigido; VIN anulado; local da nova gravação; data.",
      },
      {
        parte: "16. Troca de agregados",
        termo: "Câmbio, eixos, cabine e carroceria",
        faz: "A troca é comunicada ao órgão. A nota fiscal vai em até 30 dias.",
      },
      {
        termo: "Prazo do órgão",
        faz: "O órgão estadual ou distrital registra a troca no Renavam em até 30 dias da comunicação e mantém o cadastro em dia.",
      },
      {
        parte: "17. Troca de ETA e plaquetas",
        termo: "Vistoria antes",
        faz: "O dono pede autorização para trocar ETA ou plaqueta e passa por vistoria (art. 18).",
      },
      {
        termo: "Autorização de 60 dias",
        faz: "Emitida pelo órgão onde o veículo está registrado. Vale 60 dias. O fabricante só entrega a peça com ela.",
      },
      {
        termo: "O que a autorização traz",
        faz: "Dados do dono; marca, modelo, versão, VIN, placa e Renavam; quantas e quais identificações; motivo.",
      },
      {
        termo: "Pedido na concessionária",
        faz: "Feito pelo dono numa concessionária autorizada da marca, escolhida por ele.",
      },
      {
        termo: "Papel da concessionária",
        faz: "Ter contato do dono, mandar a autorização ao fabricante, avisar quando a peça chegar e emitir nota fiscal citando o ofício.",
      },
      {
        termo: "Quem instala",
        faz: "O órgão estadual ou distrital ou a concessionária. A concessionária manda laudo com fotos e emite nota do serviço. Se o órgão instala, a concessionária fornece a peça.",
      },
      {
        termo: "Papel do dono",
        faz: "Retirar e pagar a peça, garantir a instalação por quem pode e regularizar o veículo em até 30 dias da nota fiscal.",
      },
      {
        termo: "Papel do fabricante",
        faz: "Guardar os documentos, mandar a peça à concessionária e garantir que ela conheça o fluxo. A União pode criar sistema digital para isso.",
      },
      {
        parte: "18. Troca de motor",
        termo: "Troca de motor",
        faz: "60 dias para regularizar a numeração, contados da nota fiscal da instalação ou da declaração da frotista.",
      },
      {
        termo: "Nota do motor",
        faz: "Sempre exigida. Traz marca, número de cilindros, combustível, cilindrada, potência e número do motor, se houver.",
      },
      {
        termo: "Agente confere",
        faz: "Os agentes de fiscalização verificam o cadastro do veículo no órgão de registro.",
      },
      {
        termo: "Motor ou bloco novo",
        faz: "Depois da vistoria, o dono pede a gravação do número pela regra do art. 34.",
      },
      {
        parte: "19. Motor sem número ou duplicado",
        termo: "Sem numeração de origem",
        faz: "Grava no bloco o número dado pelo órgão estadual ou distrital (art. 34). Motor novo ou usado com bloco novo: nota fiscal original. Usado que perdeu a plaqueta: nota ou declaração de origem lícita.",
      },
      {
        termo: "Número original intocável",
        faz: "Motor usado, recondicionado ou remanufaturado não pode ter o número original alterado ou removido.",
        pista: "Exceção: remanufaturado pelo próprio fabricante, que pode até manter o número antigo.",
      },
      {
        termo: "Fora das hipóteses",
        faz: "Caso não previsto: a autoridade de trânsito manda o veículo à autoridade policial.",
      },
      {
        termo: "Fora do cadastro",
        faz: "Número no padrão do fabricante, mas fora do cadastro, divergente ou duplicado: vale com confirmação do fabricante, aviso de motor repetido de fábrica, nota fiscal ou declaração.",
      },
      {
        termo: "Número de outro veículo",
        faz: "Se o número está ligado a um outro veículo, os dois ganham restrição por duplicidade até regularizar. Nesse caso, nova gravação é obrigatória.",
      },
      {
        termo: "Padrão desconhecido",
        faz: "O órgão consulta o fabricante. Ele reconhece o padrão por documento e manda à autoridade policial para laudo pericial.",
      },
      {
        parte: "20. Motor fora do padrão",
        termo: "Gravação autorizada",
        faz: "Número fora do padrão do fabricante só é registrado se um órgão estadual ou distrital confirmar que a gravação foi autorizada.",
      },
      {
        termo: "Antes de 2008",
        faz: "Antes da Res. 282/2008, vale como autorização o documento de empresa credenciada ou a partícula “REM” depois do número do motor.",
      },
      {
        termo: "Casos de polícia",
        faz: "Número fora do padrão sem autorização, número removido ou número ligado a veículo de furto ou roubo vão de imediato à autoridade policial.",
        pista: "Não vai se o número consta na BIN para aquele veículo ou se o fabricante confirma a montagem.",
      },
      {
        termo: "Motor adulterado",
        faz: "Vai de imediato à autoridade policial. Regulariza por documento dela (DA/UF) ou decisão judicial (DJ/UF).",
      },
      {
        termo: "Recuperado de roubo",
        faz: "Motor devolvido pela autoridade depois de furto ou roubo regulariza pela gravação do art. 34.",
      },
      {
        termo: "Erro na BIN",
        faz: "Número registrado errado na BIN ou no Renavam: o fabricante confirma a montagem e os outros veículos com o mesmo número são ignorados.",
      },
      {
        parte: "21. Número dado pelo órgão",
        termo: "Gravação do órgão",
        faz: "9 dígitos: sigla da UF com sequencial de 7 dígitos, em superfície virgem do bloco.",
      },
      {
        termo: "Sequencial",
        faz: "Começa em 0000001 e é dado pelos órgãos estaduais ou distrital. Só empresas autorizadas por eles gravam.",
      },
      {
        termo: "Bloco raspado",
        faz: "Se o número original foi removido de forma mecânica, a nova gravação só sai depois de perícia da autoridade policial.",
      },
      {
        termo: "Partícula RM",
        faz: "Motor remanufaturado pelo próprio fabricante: número com “RM” antes ou depois. No sistema também consta o “RM”.",
      },
      {
        termo: "RF no motor",
        faz: "O fabricante corrige o número errado com “RF” antes ou depois. Aqui pode refazer no mesmo local da gravação original.",
      },
      {
        termo: "Prontuário do motor",
        faz: "Os documentos vão ao prontuário do veículo, em original. Cópia só de órgão oficial, autenticada por ele.",
      },
      {
        parte: "22. Chassi duplicado",
        termo: "Chassi em duas UFs",
        faz: "Depois de consulta para afastar erro de cadastro, o órgão que achou a duplicidade avisa, com fundamento, o órgão do outro registro (art. 38).",
      },
      {
        termo: "Documentos do aviso",
        faz: "Laudo pericial ou laudo de vistoria com imagem do chassi e dos agregados; ficha de montagem do fabricante; documentos do veículo e, se possível, a nota fiscal.",
      },
      {
        termo: "Marca DB",
        faz: "Em até 60 dias, o veículo suspeito recebe “DB” (dublê) no fim do VIN, só no sistema estadual e no Renavam, com restrição administrativa.",
      },
      {
        termo: "Reversão",
        faz: "Se a informação do órgão era falsa ou inconsistente, o cadastro volta ao estado inicial.",
      },
      {
        termo: "Bloqueio pela União",
        faz: "O órgão máximo executivo da União pode bloquear o cadastro quando comprovar irregularidade e pode exigir dados extras.",
      },
      {
        parte: "23. Renavam e VIN fora do padrão",
        termo: "Pré-cadastro",
        faz: "Fabricantes, importadores, encarroçadores e a alfândega (na importação por pessoa física) lançam os números no Renavam (art. 125 do CTB).",
      },
      {
        termo: "Só letras e números",
        faz: "No Renavam e no CRLV-e, sem caracteres especiais nem espaços. Só o NIEV pode ter outros caracteres.",
      },
      {
        termo: "VIN fora do padrão nacional",
        faz: "Recebe nova composição (Anexo II), definida pelo órgão máximo da União. Casos: diplomáticos, veículos de órgãos de trânsito, doados a órgão público, decisão judicial, coleção, leiloados e importados fora da norma.",
      },
      {
        termo: "Diplomático vendido",
        faz: "Veículo de representação diplomática recebe nova composição quando muda de dono.",
      },
      {
        parte: "24. Infrações e vigência da 968",
        termo: "Sinal adulterado de propósito",
        faz: "Sinal identificador não posto, suprimido ou adulterado de propósito pelo dono ou possuidor: art. 230, I, gravíssima, com remoção.",
      },
      {
        termo: "Sinal perdido sem querer",
        faz: "Sinal perdido ou danificado sem intenção, em manutenção ou troca de peça, ou troca de agregado não informada: art. 237, grave, com retenção.",
      },
      {
        termo: "Datas da 968",
        faz: "Vigor em 1º/07/2022. Os requisitos valem para veículos produzidos ou importados desde 1º/01/2025 (pode antecipar). O Capítulo V (troca de ETA e plaquetas) vale desde 1º/01/2023.",
      },
      {
        termo: "Normas revogadas",
        faz: "Desde 1º/01/2025, seis resoluções antigas saíram, entre elas a 24/1998 e a 282/2008.",
      },
      {
        parte: "25. Res. 969: a placa PIV",
        termo: "Res. 969/2022",
        faz: "Trata do sistema de Placas de Identificação de Veículos (PIV). É de 20/06/2022 e vigora desde 1º/07/2022.",
      },
      {
        termo: "Duas placas",
        faz: "Depois do registro, cada veículo usa PIV dianteira e traseira (art. 2º).",
      },
      {
        termo: "Só PIV traseira",
        faz: "Reboques, semirreboques, motocicletas, motonetas, ciclomotores, cicloelétricos, triciclos, quadriciclos e guindastes.",
        pista: "Caminhão-trator não está na lista: usa as duas.",
      },
      {
        termo: "Art. 115 do CTB",
        faz: "Placas dianteira e traseira. Os caracteres são de um só veículo e o acompanham até a baixa, sem reaproveitamento. Veículo de duas ou três rodas não usa placa dianteira.",
      },
      {
        termo: "Placa de coleção",
        faz: "Veículo de coleção classificado como original pode usar placa específica, só dentro do país.",
      },
      {
        parte: "26. QR Code",
        termo: "QR Code",
        faz: "Toda PIV tem. Traz número de série e acesso ao banco do fabricante. Controla produção, entrega, estampagem e instalação e prova a autenticidade (art. 5º).",
      },
      {
        termo: "Lacre eletrônico",
        faz: "O QR Code é o lacre da placa e substitui o lacre do art. 115 do CTB (art. 3º).",
        pista: "O CTB dispensa o lacre na placa com tecnologia que identifica o veículo.",
      },
      {
        termo: "Aplicativo de leitura",
        faz: "O órgão máximo executivo da União fornece aplicativo aos órgãos do SNT para ler o QR Code.",
      },
      {
        termo: "Vínculo no sistema",
        faz: "Quem emplaca liga o QR Code à placa pelo sistema. Todas as etapas deixam trilha de auditoria.",
      },
      {
        parte: "27. Segunda placa traseira",
        termo: "Quando usar a segunda",
        faz: "Obrigatória em veículo com engate ou carroceria intercambiável quando a carga cobre, no todo ou em parte, a placa traseira (art. 4º).",
      },
      {
        termo: "Onde vai a segunda",
        faz: "Em local visível. Com engate: no para-choque ou na carroceria, com suporte se preciso. Com carga ou bicicleta por fora de automóvel, caminhonete, camioneta ou utilitário: pela norma do Contran.",
      },
      {
        termo: "Fixação da segunda",
        faz: "Segue as mesmas regras de instalação do Anexo I.",
      },
      {
        parte: "28. Placa antiga (PNU)",
        termo: "PNU",
        faz: "Modelo anterior: 3 letras e 4 números, no padrão “AAA-1111”.",
      },
      {
        termo: "PIV obrigatória",
        faz: "Sempre no primeiro emplacamento. Em circulação: troca por mudança de categoria; furto, extravio, roubo ou dano da placa; mudança de Município ou de UF; segunda placa traseira (art. 56).",
      },
      {
        termo: "Compra fora da UF",
        faz: "Nos casos de furto, extravio, roubo, dano ou segunda placa, o dono pode comprar a PIV em outra UF, com intermediação do órgão de registro.",
      },
      {
        termo: "PNU até o sucateamento",
        faz: "Fora do art. 56, a placa antiga circula até o veículo virar sucata. O dono pode trocar quando quiser.",
      },
      {
        termo: "Troca voluntária",
        faz: "Quem troca por vontade própria tem o segundo caractere numérico trocado de forma automática, pelo Anexo II.",
      },
      {
        termo: "Placa anterior",
        faz: "Os caracteres antigos ficam no cadastro e no campo “placa anterior” do CRLV-e. A consulta funciona pelas duas combinações (art. 57, § 1º).",
      },
      {
        termo: "Exigir a troca",
        faz: "Órgãos e estampadores não podem exigir a troca da PNU fora dos casos do art. 56, § 1º.",
      },
      {
        parte: "29. Troca em outra UF",
        termo: "Placa perdida em viagem",
        faz: "Extravio, furto ou roubo da placa: dono, possuidor ou condutor pede a troca em qualquer UF onde o veículo circula, seja qual for o local do registro (art. 25).",
      },
      {
        termo: "Retido ou recolhido",
        faz: "Vale também para veículo retido ou recolhido em outra UF ou Município que precisa regularizar para voltar a rodar.",
      },
      {
        parte: "30. Fabricantes e estampadores",
        termo: "Estampador",
        faz: "Empresa credenciada pelo órgão estadual ou distrital, com sistema da União. Só faz o acabamento final da placa e a vende ao dono.",
      },
      {
        termo: "Fabricante de PIV",
        faz: "Empresa credenciada pelo órgão máximo da União. Fabrica, gerencia e distribui as placas semiacabadas aos estampadores.",
      },
      {
        termo: "Papel da União",
        faz: "Credencia fabricantes (Anexo III), fiscaliza, mantém o sistema de emplacamento e aplica sanções a fabricantes, publicando-as.",
      },
      {
        termo: "Papel dos estaduais",
        faz: "Credenciam os estampadores na sua área, fiscalizam e aplicam sanções a eles, publicando-as.",
      },
      {
        termo: "Vedado aos órgãos",
        faz: "Credenciar empresa sem objeto social para placas, criar critério além do Anexo III ou, no caso dos estaduais, criar intermediários.",
      },
      {
        termo: "Sem exclusividade",
        faz: "O fabricante atende todas as UFs e só vende a estampador credenciado. Contrato de exclusividade com estampador gera descredenciamento. O estampador compra de qualquer fabricante.",
      },
      {
        termo: "Venda direta",
        faz: "O estampador emite a nota direto ao consumidor e vende sem intermediários, com preço total público.",
      },
      {
        termo: "Procuração",
        faz: "O dono pode mandar qualquer pessoa com procuração específica. Se o órgão regulou despachantes, um documento do órgão pode substituir a procuração.",
      },
      {
        termo: "Deveres das credenciadas",
        faz: "Seguir os insumos do Anexo I, guardar sigilo, manter arquivo, registrar no sistema, não atuar em outros serviços de legalização, informar na internet e lançar QR Code, XML da nota e CPF do funcionário.",
        pista: "Respondem por vícios do produto por no mínimo 5 anos.",
      },
      {
        termo: "Responsabilidade solidária",
        faz: "Fabricante e estampador respondem juntos pelas irregularidades na estampagem. Insumos só podem ir para credenciados.",
      },
      {
        parte: "31. Credenciamento e sanções",
        termo: "Validade de 5 anos",
        faz: "O credenciamento vale 5 anos e pode ser renovado sem limite. Pode ser cassado se a empresa perder os requisitos.",
      },
      {
        termo: "Advertência",
        faz: "Falta de menor gravidade: a empresa é avisada para corrigir (art. 20).",
      },
      {
        termo: "Suspensão de 30 dias",
        faz: "Se não corrigir em 30 dias. Na suspensão, não produz, não estampa e não vende placas.",
      },
      {
        termo: "Cassação",
        faz: "Falta grave ou persistência do motivo da suspensão. Novo pedido só 2 anos depois, com análise das causas e ressarcimento dos prejuízos.",
      },
      {
        termo: "Bloqueio do sistema",
        faz: "Durante suspensão, cassação ou sem renovação, o acesso ao sistema de emplacamento fica bloqueado.",
      },
      {
        termo: "Credenciadas antigas",
        faz: "Seguem até o fim do prazo do credenciamento antigo, sem prorrogação fora da nova regra.",
      },
      {
        parte: "32. Autoridades e diplomatas",
        termo: "Placa verde e amarela",
        faz: "Presidente e Vice da República, presidentes do Senado e da Câmara, Presidente e Ministros do STF, Ministros de Estado, Advogado-Geral da União e Procurador-Geral da República (art. 115, § 2º).",
      },
      {
        termo: "Placas especiais",
        faz: "Presidentes de tribunais federais, estaduais e distrital, governadores, prefeitos, secretários, presidentes de assembleias e câmaras municipais, chefe do Ministério Público e oficiais generais.",
        pista: "Comandantes das Forças Armadas e secretários do governo federal também têm modelos próprios no Anexo I.",
      },
      {
        termo: "Uso a pedido",
        faz: "Vice-governadores, vice-prefeitos, ministros de tribunais federais, senadores e deputados podem usar as mesmas placas, a pedido do presidente da instituição.",
      },
      {
        termo: "Representação no Renavam",
        faz: "Os veículos de representação devem estar registrados no Renavam.",
      },
      {
        termo: "Placa diplomática",
        faz: "Registro, CRLV-e e combinação feitos pelo órgão estadual ou distrital, com autorização do Cerimonial do Ministério das Relações Exteriores, que faz o pré-cadastro.",
      },
      {
        termo: "Quem usa a diplomática",
        faz: "Chefes de missão, missões e agentes diplomáticos, consulados de carreira, organismos internacionais, funcionários técnicos estrangeiros e peritos estrangeiros sem residência permanente.",
      },
      {
        termo: "Diplomático: venda e licença",
        faz: "Mudança de dono ou categoria exige autorização do Cerimonial, liberação no Renavam e adequação. O licenciamento anual só sai sem restrição do Cerimonial.",
      },
      {
        parte: "33. Placa de fabricante",
        termo: "PIV-Fab",
        faz: "Placa de fabricantes, montadoras, encarroçadores e fabricantes de peças, pneus, acessórios e implementos, para testes dos produtos.",
      },
      {
        termo: "Sem limite de hora",
        faz: "O uso da PIV-Fab não depende de horário, local ou qualquer restrição (art. 36).",
      },
      {
        termo: "Extensões da PIV-Fab",
        faz: "Vale no veículo de teste entregue a fornecedor de peças ou serviços, em veículo importado pelo fabricante e entre montadoras que dividem componentes.",
      },
      {
        termo: "Comodato",
        faz: "Quem empresta e quem recebe o veículo com PIV-Fab respondem juntos por danos a terceiros e infrações.",
      },
      {
        termo: "Quem dirige com PIV-Fab",
        faz: "Só técnicos ou engenheiros do fabricante ou das empresas parceiras. Há registro com nomes, dia e hora. O condutor mostra a autorização.",
      },
      {
        termo: "Teste fora do normal",
        faz: "Depende de autorização prévia da autoridade com circunscrição sobre a via, com condições, local e horário.",
      },
      {
        termo: "Colocação da PIV-Fab",
        faz: "As placas são entregues avulsas. O fabricante põe uma na frente e outra atrás e as mantém legíveis.",
      },
      {
        parte: "34. Placa de experiência",
        termo: "PIV-Exp",
        faz: "Placa dos estabelecimentos do art. 330 do CTB: os que reformam, recuperam, compram, vendem ou desmontam veículos.",
      },
      {
        termo: "Pedido da PIV-Exp",
        faz: "Pedido prévio ao órgão estadual ou distrital, com o sistema de controle que será usado.",
      },
      {
        termo: "Só na UF que expediu",
        faz: "Circula só nas vias da UF do órgão que expediu, com todas as exigências, inclusive a categoria de habilitação (art. 42).",
      },
      {
        termo: "Livro da experiência",
        faz: "Físico ou digital. Traz entrada, vendedor, saída ou baixa, comprador, dados do veículo, número da placa, condutor e horas de saída e de volta.",
      },
      {
        termo: "Antes de sair",
        faz: "Quase tudo é escrito antes da saída. Só a baixa e a hora de volta ficam para depois.",
      },
      {
        termo: "Condutor não identificado",
        faz: "Em sinistro, infração ou problema, o dono do estabelecimento responde na esfera administrativa. O infrator segue com a responsabilidade civil e penal (art. 44).",
      },
      {
        termo: "Prazos do livro",
        faz: "Autenticação até o 10º dia do mês seguinte. Ordem de serviço guardada por 12 meses e listagens por 5 anos. Autoridades consultam, mas não levam os registros físicos.",
      },
      {
        termo: "Livro em falta",
        faz: "Não escriturar, atrasar, fraudar ou recusar mostrar: multa das gravíssimas (art. 49), pelo art. 238 do CTB.",
      },
      {
        parte: "35. Clonagem",
        termo: "Clonado e dublê",
        faz: "Clonado é o veículo original, cuja placa foi copiada. Dublê ou clone usa a combinação copiada, com ou sem as mesmas características e com ou sem o VIN adulterado.",
      },
      {
        termo: "Processo de troca",
        faz: "Aberto no órgão de registro a pedido do dono, com provas da existência do clone (arts. 50 e 51).",
      },
      {
        termo: "Suspeita de clonagem",
        faz: "Restrição posta no cadastro do original até a troca. Pode sair a pedido do dono.",
      },
      {
        termo: "Provas do pedido",
        faz: "Cópias de documentos, CRLV-e, notificações, imagens e recursos; fotos coloridas dos quatro lados; laudo de vistoria; laudo do Instituto de Criminalística.",
      },
      {
        termo: "Marca CL",
        faz: "O órgão põe “CL” no fim do VIN e do número do motor no registro antigo e cria novo registro, com novo Renavam e nova PIV (art. 53).",
      },
      {
        termo: "Registro com CL",
        faz: "Perde os dados do dono, recebe a restrição “Registro de veículo clonado” e tem “baixa por clonagem”.",
      },
      {
        termo: "Gravames e restrições",
        faz: "A financeira é avisada para mudar o gravame. O juízo e a Receita Federal são informados quando houver restrição deles.",
      },
      {
        termo: "Débitos antes da troca",
        faz: "O dono paga débitos, impostos, taxas e multas do registro, menos os gerados pelo clone.",
      },
      {
        termo: "Multas do clone",
        faz: "Processos do original passam para o novo cadastro. Pontos do clone saem do prontuário. As infrações do clone ficam no registro com CL (art. 62).",
      },
      {
        parte: "36. Infrações da placa",
        termo: "Art. 221: média",
        faz: "Placa fora da especificação ou com cor errada; QR Code arranhado ou gasto; PIV-Fab, PIV-Exp, de representação ou de coleção mal usada; PNU sem lacre ou sem tarjeta; fixação errada.",
        pista: "Retenção para regularizar e apreensão das placas irregulares.",
      },
      {
        termo: "Art. 230, I",
        faz: "QR Code violado, adulterado, raspado, suprimido ou falso; lacre da PNU solto, violado ou falso; combinação diferente do registro; placa não registrada. Gravíssima, com remoção.",
      },
      {
        termo: "Art. 230, III",
        faz: "Aparelho que neutraliza, inibe ou detecta medidor de velocidade ou que dificulta ler a placa. GPS que avisa medidores cadastrados é permitido.",
      },
      {
        termo: "Art. 230, IV",
        faz: "Veículo registrado sem uma das placas; carga, bicicleta, camper ou engate cobrindo a placa traseira sem a segunda PIV.",
      },
      {
        termo: "Art. 230, VI",
        faz: "Placa com letras e números sem visibilidade ou legibilidade, no todo ou em parte.",
      },
      {
        termo: "Art. 250, III",
        faz: "Veículo em movimento à noite com a placa traseira apagada: média.",
      },
      {
        termo: "Outras penalidades",
        faz: "As infrações da Res. 969 não afastam outras do CTB.",
      },
      {
        parte: "37. Pegadinhas",
        termo: "Película: VIN × ETA",
        faz: "Sobre o VIN, só a película de proteção da fábrica. Sobre a ETA, nenhuma.",
      },
      {
        termo: "4.536 × 3.500",
        faz: "4.536 kg ou mais (automotor): câmbio e eixos de tração. Acima de 3.500 kg (rebocado): eixos.",
      },
      {
        termo: "R, RF, RM e REM",
        faz: "R: regravação por empresa credenciada. RF: erro de fábrica. RM: remanufatura de fábrica. REM: regravação antiga, antes de 2008.",
      },
      {
        termo: "A, DB e CL",
        faz: "A: anula gravação. DB: chassi duplicado entre UFs. CL: placa clonada.",
      },
      {
        termo: "DA × DJ",
        faz: "DA: liberação da autoridade policial (via administrativa). DJ: ordem do juiz.",
      },
      {
        termo: "QR Code: sem querer × de propósito",
        faz: "Gasto ou ilegível: art. 221 (média). Violado ou adulterado de propósito: art. 230, I (gravíssima).",
      },
      {
        termo: "Prazos de 30 e 60 dias",
        faz: "60 dias: troca de motor, validade da autorização da ETA e marca DB. 30 dias: nota do agregado, registro no Renavam, regularização após a ETA, prazo antes da suspensão e aviso de novo padrão.",
      },
      {
        termo: "PIV-Fab × PIV-Exp",
        faz: "PIV-Fab: qualquer hora e lugar. PIV-Exp: só nas vias da UF que expediu.",
      },
    ],
    cuidado: "A regravação mantém a identificação anterior, inclusive o ano de fabricação (art. 114, § 2º, do CTB).",
  },
  questoes: [
    {
      topico: "VIN",
      subassunto: "Seções",
      dificuldade: 4,
      raciocinio: "Vidro e etiqueta usam a última seção.",
      enunciado:
        "Na vistoria, o agente confere os caracteres marcados nos vidros de um automóvel. Pelos arts. 3º e 9º da Resolução Contran 968/2022, essa marcação traz",
      alternativas: [
        "o WMI, com 3 caracteres",
        "o VDS, com 6 caracteres",
        "o NIEV, com 17 caracteres",
        "o NICV, com 21 caracteres",
        "o VIS, com 8 caracteres",
      ],
      correta: 4,
      explicacao: "O art. 9º manda marcar o VIS nos vidros. O art. 3º, IV, define o VIS como a última seção do VIN, com 8 caracteres.",
      explicacaoErradas:
        "“WMI” identifica o fabricante e “VDS” descreve o veículo, mas nenhum dos dois vai aos vidros. “NIEV” é de carroceria implementada. “NICV” é de carroceria de ônibus.",
      pegadinha: "Pensar que o vidro traz o VIN completo.",
      conhecimento: "A marcação vai em um para-brisa, em um vidro traseiro e em pelo menos dois vidros de cada lado, quando existentes.",
    },
    {
      topico: "VIN",
      subassunto: "Ano-modelo",
      dificuldade: 4,
      raciocinio: "Uma casa para cada lado do ano de fabricação.",
      enunciado:
        "Um veículo tem 2025 como ano de fabricação. Pelo art. 5º, § 4º, da Resolução Contran 968/2022, o ano-modelo pode ser",
      alternativas: [
        "2024, 2025 ou 2026",
        "somente 2025 ou 2026",
        "somente 2025",
        "2025, 2026 ou 2027",
        "de 2023 a 2027",
      ],
      correta: 0,
      explicacao: "O ano-modelo só pode ser imediatamente anterior, igual ou imediatamente posterior ao ano de fabricação.",
      explicacaoErradas:
        "“somente 2025 ou 2026” esquece o ano anterior, que a norma admite. “somente 2025” iguala os dois. “2027” e “2023” saem do intervalo de um ano para cada lado.",
      pegadinha: "Achar que o ano-modelo nunca pode ser anterior.",
      conhecimento: "O ano-modelo corresponde ao décimo caractere do VIN, que pode ser alfanumérico.",
    },
    {
      topico: "Regravação",
      subassunto: "Erro de fábrica",
      dificuldade: 5,
      raciocinio: "Quem errou corrige, com partícula própria.",
      enunciado:
        "Um fabricante percebe que gravou incorretamente o VIN de um veículo. Pelo art. 15 da Resolução Contran 968/2022, a correção",
      alternativas: [
        "depende de empresa credenciada e usa o caractere “R” depois do VIN",
        "depende de autorização do Detran e usa a partícula “RM” depois do VIN",
        "é feita pelo fabricante, que anula com “A” e remarca com a partícula “RF”",
        "é feita pelo fabricante sobre a gravação errada, sem nenhuma anulação",
        "só pode ser feita por ordem judicial, com o diferencial DJ/UF no cadastro",
      ],
      correta: 2,
      explicacao: "O fabricante está autorizado a corrigir. A gravação errada recebe “A” no início e no fim, e o VIN correto vai em superfície virgem seguido de “RF”.",
      explicacaoErradas:
        "“R” é da regravação do art. 14. “RM” indica motor remanufaturado de fábrica. “sobre a gravação errada” contraria a superfície virgem do § 4º. “DJ/UF” é da regularização de motor.",
      pegadinha: "Confundir as partículas R, RF e RM.",
      conhecimento: "No cadastro, o VIN corrigido consta com a partícula “RF”.",
    },
    {
      topico: "Agregados",
      subassunto: "Prazos",
      dificuldade: 5,
      raciocinio: "Motor tem prazo próprio, maior que o dos demais agregados.",
      enunciado:
        "Um proprietário trocou o motor e a caixa de câmbio na mesma oficina. Pelos arts. 16 e 27 da Resolução Contran 968/2022, contados dos marcos de cada artigo, os prazos para regularizar o motor e para entregar a nota fiscal do câmbio são, respectivamente,",
      alternativas: [
        "30 e 60 dias",
        "60 e 30 dias",
        "30 e 30 dias",
        "60 e 60 dias",
        "90 e 30 dias",
      ],
      correta: 1,
      explicacao: "O art. 27 dá 60 dias para o motor. O art. 16, § 1º, dá no máximo 30 dias para o comprovante do agregado.",
      explicacaoErradas:
        "“30 e 60” inverte os prazos. “30 e 30” e “60 e 60” igualam regras diferentes. “90” não aparece nesses artigos.",
      pegadinha: "Inverter os dois prazos.",
      conhecimento: "O órgão de trânsito tem até 30 dias, contados da comunicação, para registrar a alteração no Renavam.",
    },
    {
      topico: "Motor",
      subassunto: "Adulteração",
      dificuldade: 5,
      raciocinio: "DA é decisão administrativa. DJ é decisão judicial.",
      enunciado:
        "A vistoria constata motor com numeração removida. O veículo é encaminhado à autoridade policial, e depois um juiz determina a regularização. Pelos arts. 31 e 32 da Resolução Contran 968/2022, o cadastro estadual receberá, depois do número do motor,",
      alternativas: [
        "a partícula “RM”, própria de motor remanufaturado",
        "o diferencial DA/UF, mesmo com a decisão judicial",
        "a partícula “REM”, por ser motor regravado",
        "o diferencial DJ/UF, em razão da decisão judicial",
        "a partícula “RF”, própria de correção de fábrica",
      ],
      correta: 3,
      explicacao: "O art. 31, II, manda encaminhar o veículo à autoridade policial. O art. 32, II, regulariza por determinação judicial, com o diferencial DJ/UF.",
      explicacaoErradas:
        "“DA/UF” segue documento da autoridade policial. “RM” e “RF” são marcações do fabricante. “REM” é referência de ocorrências anteriores à Resolução 282/2008, no art. 30.",
      pegadinha: "Trocar DA por DJ.",
      conhecimento: "Adulterar sinal identificador de veículo é crime do art. 311 do Código Penal.",
    },
    {
      topico: "Motor",
      subassunto: "Gravação",
      dificuldade: 5,
      raciocinio: "Numeração removida exige perícia antes da nova gravação.",
      enunciado:
        "Um bloco de motor teve a numeração original removida mecanicamente, e o caso será resolvido com nova gravação fornecida pelo órgão estadual. Pelo art. 34 da Resolução Contran 968/2022, essa gravação",
      alternativas: [
        "tem 17 caracteres, e o proprietário escolhe a oficina que fará o serviço",
        "repete o número antigo com “R”, no mesmo local da gravação original",
        "tem 9 dígitos, e pode ser feita sem perícia se houver nota fiscal do motor",
        "tem 7 dígitos, todos sequenciais, sem indicar a UF que autorizou o serviço",
        "tem 9 dígitos, em superfície virgem, e só é autorizada depois de perícia",
      ],
      correta: 4,
      explicacao: "São 2 dígitos da UF e 7 do sequencial, em superfície virgem do bloco, por empresa autorizada. Com a numeração removida mecanicamente, o § 2º exige perícia da autoridade policial.",
      explicacaoErradas:
        "“17 caracteres” é o VIN. “oficina” e “sem perícia” contrariam os §§ 1º e 2º. “com R” é da regravação do art. 14. “7 dígitos” esquece a sigla da UF.",
      pegadinha: "Dispensar a perícia por causa da nota fiscal.",
      conhecimento: "O sequencial começa em 0000001 e é fornecido pelo órgão estadual ou do DF.",
    },
    {
      topico: "ETA",
      subassunto: "Reposição",
      dificuldade: 4,
      raciocinio: "Vistoria, autorização, concessionária.",
      enunciado:
        "A ETA da coluna da porta de um veículo foi danificada. Pelos arts. 18, 20 e 24 da Resolução Contran 968/2022, a reposição exige",
      alternativas: [
        "vistoria e autorização de 60 dias, com pedido por meio de concessionária",
        "somente a compra em loja de autopeças, com a nota fiscal em nome do dono",
        "autorização judicial, com a etiqueta nova entregue pelo órgão de trânsito",
        "autorização de 30 dias, com pedido feito diretamente ao fabricante da marca",
        "perícia policial, com a nova etiqueta afixada por empresa de regravação",
      ],
      correta: 0,
      explicacao: "A autorização sai depois da vistoria, vale 60 dias e o pedido corre por concessionária autorizada escolhida pelo proprietário.",
      explicacaoErradas:
        "“autopeças” e “judicial” não constam desse procedimento. “30 dias” é o prazo para regularizar depois da nota fiscal. “diretamente ao fabricante” contraria o art. 20. “perícia policial” não é exigência da reposição.",
      pegadinha: "Trocar os 60 dias da autorização pelos 30 dias da regularização.",
      conhecimento: "A instalação cabe ao órgão de trânsito do Estado ou do DF ou à concessionária da marca.",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "Placa só traseira",
      dificuldade: 5,
      raciocinio: "A lista da resolução vai além dos veículos de duas ou três rodas.",
      enunciado:
        "Numa fiscalização, a equipe encontra quatro veículos registrados, todos só com a placa traseira no modelo de PIV: um quadriciclo, um guindaste, um semirreboque e um caminhão-trator. Pela Resolução Contran 969/2022,",
      alternativas: [
        "todos estão regulares, pois a placa dianteira só é exigida de automóveis, camionetas e utilitários",
        "o quadriciclo está irregular, pois só os veículos de duas ou três rodas dispensam a placa dianteira",
        "o semirreboque está irregular, pois reboques e semirreboques também precisam da placa dianteira",
        "só o caminhão-trator está irregular, por não constar da lista dos que usam só a placa traseira",
        "o guindaste e o caminhão-trator estão irregulares, pois veículos de carga e especiais usam duas placas",
      ],
      correta: 3,
      explicacao:
        "O art. 2º, § 1º, lista os veículos identificados apenas pela PIV traseira: reboques, semirreboques, motocicletas, motonetas, ciclomotores, cicloelétricos, triciclos, quadriciclos e guindastes. O caminhão-trator não está na lista e precisa das duas placas, como manda o caput.",
      explicacaoErradas:
        "“só os veículos de duas ou três rodas” é a regra do § 6º do art. 115 do CTB, mas a lista da resolução inclui também o quadriciclo e o guindaste. “também precisam da placa dianteira” erra, pois reboques e semirreboques estão na lista. “veículos de carga e especiais” não é critério da norma. “todos estão regulares” ignora o caminhão-trator.",
      pegadinha: "Aplicar só a dispensa do CTB para duas ou três rodas e esquecer o quadriciclo e o guindaste.",
      conhecimento:
        "Veículo registrado sem qualquer uma das placas comete a infração gravíssima do art. 230, IV, do CTB (art. 60, IV, a, da resolução).",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "QR Code da placa",
      dificuldade: 5,
      raciocinio: "Defeito que impede a leitura é uma coisa; mexer no QR Code de propósito é outra.",
      enunciado:
        "Numa blitz, a equipe confere duas PIV com o aplicativo oficial. Na primeira, o QR Code está desgastado pelo tempo e não é lido. Na segunda, o dono raspou o QR Code de propósito. Pela Resolução Contran 969/2022,",
      alternativas: [
        "o primeiro caso cai no art. 221 do CTB, infração média, e o segundo, no art. 230, I, infração gravíssima",
        "os dois caem no art. 230, I, pois o QR Code é o lacre eletrônico e qualquer dano equivale a violá-lo",
        "os dois caem no art. 221, pois o QR Code não é lacre e só integra as especificações técnicas da placa",
        "o primeiro cai no art. 230, VI, por falta de legibilidade, e o segundo, no art. 230, I, por adulteração",
        "o primeiro não é infração, por falta de dolo do dono, e o segundo cai no art. 230, I, infração gravíssima",
      ],
      correta: 0,
      explicacao:
        "O art. 60, I, b, leva ao art. 221 do CTB (média) a PIV com QR Code arranhado, desgastado ou com defeito que impeça a leitura pelo aplicativo oficial. O art. 60, II, a, leva ao art. 230, I (gravíssima) a PIV com QR Code violado, adulterado de propósito, raspado, suprimido ou falsificado.",
      explicacaoErradas:
        "“qualquer dano equivale a violá-lo” ignora a divisão do art. 60 entre defeito e ato intencional. “não é lacre” contraria o art. 3º. O “art. 230, VI” trata dos caracteres sem visibilidade ou legibilidade, não do QR Code. “por falta de dolo” erra, pois o desgaste também é infração, só que média.",
      pegadinha: "Tratar o desgaste do QR Code como violação do lacre, ou levá-lo ao inciso dos caracteres ilegíveis.",
      conhecimento: "O QR Code é o lacre eletrônico da PIV e substitui o lacre previsto no art. 115 do CTB (art. 3º).",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "Segunda placa traseira",
      dificuldade: 5,
      raciocinio: "A necessidade da segunda placa traseira está entre os casos que obrigam a adotar a PIV.",
      enunciado:
        "Um automóvel ainda com a Placa Nacional Única (PNU), de três letras e quatro números, transporta duas bicicletas num suporte traseiro que encobre parte da placa, e não tem segunda placa. Pela Resolução Contran 969/2022,",
      alternativas: [
        "não há exigência de segunda placa, pois ela vale só para veículo com engate de reboque",
        "há infração do art. 230, IV, do CTB, e instalar a segunda placa obriga o carro a adotar a PIV",
        "há infração média do art. 221 do CTB, por ser placa fixada em desacordo com as especificações",
        "o dono pode instalar uma segunda PNU traseira, igual à primeira, sem trocar o modelo das placas",
        "a segunda placa só é obrigatória na carroceria intercambiável, como a de camper, e não para bicicleta",
      ],
      correta: 1,
      explicacao:
        "O art. 60, IV, b, leva ao art. 230, IV, do CTB o veículo que transporta carga ou bicicleta encobrindo, total ou parcialmente, a PIV traseira sem ter a segunda PIV. O art. 4º, § 1º, II, trata da instalação dessa placa no automóvel com bicicletas, e o art. 56, § 1º, III, exige a PIV quando há necessidade da segunda placa traseira.",
      explicacaoErradas:
        "“só para veículo com engate” esquece as bicicletas do art. 60, IV, b. O “art. 221” não é o enquadramento previsto para esse caso. A “segunda PNU traseira” não cabe, pois a segunda placa obriga a adotar a PIV. “e não para bicicleta” contraria o art. 60, IV, b.",
      pegadinha: "Achar que a segunda placa vale só para engate de reboque ou que pode repetir a placa antiga.",
      conhecimento:
        "Nesse caso, a nova PIV pode ser comprada em outra UF, com intermediação do órgão de trânsito de registro do veículo (art. 56, § 2º).",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "Troca em outra UF",
      dificuldade: 4,
      raciocinio: "A regra facilita a vida de quem está longe do local de registro do veículo.",
      enunciado:
        "Sobre a substituição de PIV extraviada, furtada ou roubada, a Resolução Contran 969/2022 prevê que",
      alternativas: [
        "só o proprietário pode fazer o pedido, no órgão de trânsito do Município de registro do veículo",
        "o pedido fora da UF de registro só é aceito se o veículo estiver retido ou recolhido a depósito",
        "o pedido em outra UF só vale para furto ou roubo comunicados à polícia, não para o simples extravio",
        "o veículo recolhido a depósito em outra UF precisa ser levado à UF de registro para trocar a placa",
        "o proprietário, o possuidor ou o condutor pode pedir a troca em qualquer UF onde o veículo circule",
      ],
      correta: 4,
      explicacao:
        "O art. 25 permite que o proprietário, o possuidor ou o condutor peça a substituição em qualquer UF onde o veículo estiver circulando, não importa onde esteja registrado. O parágrafo único estende a regra ao veículo retido ou recolhido a depósito em outra UF ou Município que precise voltar a circular.",
      explicacaoErradas:
        "“só o proprietário” ignora o possuidor e o condutor. “retido ou recolhido a depósito” é extensão da regra, não condição. “não para o simples extravio” erra, pois o extravio está no art. 25. “precisa ser levado à UF de registro” contraria o parágrafo único.",
      pegadinha: "Achar que a troca só pode ser feita no local de registro ou só pelo dono.",
      conhecimento:
        "Pelo art. 56, § 1º, I, b, o furto, o extravio, o roubo ou o dano da placa também obrigam o veículo que ainda usa a PNU a adotar a PIV.",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "Quando trocar a PNU",
      dificuldade: 5,
      raciocinio: "A troca só é obrigatória nos casos do art. 56, § 1º; fora deles, a PNU vale até o sucateamento.",
      enunciado:
        "Um carro ainda com a Placa Nacional Única (PNU) circula regularmente. Pela Resolução Contran 969/2022, a troca pela PIV passa a ser obrigatória quando o veículo",
      alternativas: [
        "é vendido a outro morador do mesmo Município, com a transferência registrada no órgão de trânsito",
        "tem a cor alterada com autorização, e a mudança é anotada no registro e no CRLV-e do veículo",
        "tem o registro mudado para outro Município, ainda que dentro do mesmo estado em que já estava",
        "passa pelo licenciamento anual e o órgão de trânsito do estado decide exigir o novo modelo",
        "completa dez anos de fabricação, prazo final dado pela resolução para o uso da PNU",
      ],
      correta: 2,
      explicacao:
        "O art. 56, § 1º, exige a PIV do veículo em circulação só em três casos: troca de placa por mudança de categoria ou por furto, extravio, roubo ou dano; mudança de Município ou de UF; e necessidade da segunda placa traseira. Fora disso, a PNU pode circular até o sucateamento (art. 57).",
      explicacaoErradas:
        "A venda com “transferência registrada” no mesmo Município não está na lista. A “cor alterada” também não, pois a lista fala em mudança de categoria. O art. 57, § 2º, proíbe o órgão de trânsito de “exigir o novo modelo” fora dos casos do art. 56. E não há prazo de “dez anos de fabricação”.",
      pegadinha: "Achar que a venda do carro ou o tempo de uso obrigam a trocar a PNU.",
      conhecimento: "No primeiro emplacamento do veículo, a PIV é sempre exigida (art. 56, caput).",
    },
    {
      topico: "PIV-Exp e PIV-Fab",
      subassunto: "Circulação",
      dificuldade: 5,
      raciocinio: "Uma placa fica presa à UF que a expediu; a outra não tem limite de horário nem de lugar.",
      enunciado:
        "Uma revendedora de veículos usa placas de experiência (PIV-Exp), e uma montadora usa placas de fabricante (PIV-Fab) em testes. Pela Resolução Contran 969/2022,",
      alternativas: [
        "a PIV-Exp fica restrita às vias da UF que a expediu, e a PIV-Fab não tem limite de horário nem de lugar",
        "as duas circulam em todo o país, bastando que o condutor leve a autorização emitida pela própria empresa",
        "a PIV-Fab só circula de dia e na UF da fábrica, e a PIV-Exp, em qualquer UF, com o livro de registro",
        "o condutor do veículo com PIV-Exp fica dispensado da categoria de habilitação, por se tratar de um teste",
        "o veículo com PIV-Fab pode ser dirigido por clientes interessados na compra, desde que anotados no registro",
      ],
      correta: 0,
      explicacao:
        "O art. 42 restringe a PIV-Exp às vias da UF de circunscrição do órgão que a expediu, com todas as exigências de circulação, inclusive a categoria de habilitação. Já o art. 36 diz que o uso da PIV-Fab independe de horário, situação geográfica ou restrições de qualquer natureza.",
      explicacaoErradas:
        "“em todo o país” erra quanto à PIV-Exp. “só circula de dia e na UF da fábrica” inverte as regras das duas placas. A “categoria de habilitação” é exigida também na PIV-Exp. E a PIV-Fab só pode ser conduzida e ocupada por técnicos ou engenheiros, não por “clientes interessados na compra”.",
      pegadinha: "Trocar as regras e achar que a PIV-Fab é a placa presa a uma UF.",
      conhecimento:
        "Se o condutor do veículo com PIV-Exp não for identificado em acidente ou infração, o dono do estabelecimento responde administrativamente (art. 44).",
    },
    {
      topico: "Clonagem de placas",
      subassunto: "Fim do processo",
      dificuldade: 5,
      raciocinio: "O carro original ganha registro novo; o registro antigo, marcado com CL, é baixado.",
      enunciado:
        "O dono de um carro prova, em processo administrativo, que um clone circula com a mesma combinação de placa. Concluído o processo, pela Resolução Contran 969/2022,",
      alternativas: [
        "o carro original mantém o número do RENAVAM e só troca as placas, já que o registro continua o mesmo",
        "o VIN do carro original passa a terminar em CL, e o veículo segue circulando com esse VIN no novo registro",
        "a troca de placas só ocorre depois de pagos todos os débitos do registro, inclusive as multas do clone",
        "o original ganha novo registro, com novo RENAVAM e nova placa, e o registro com CL recebe baixa",
        "os pontos das multas do clone ficam no prontuário do dono até o julgamento de cada recurso apresentado",
      ],
      correta: 3,
      explicacao:
        "O art. 53 manda inserir CL ao final do VIN e do número do motor no registro antigo, criar novo registro para o carro original, com novo número de RENAVAM e nova PIV, emplacá-lo de novo e fazer a baixa por clonagem do registro com CL.",
      explicacaoErradas:
        "“mantém o número do RENAVAM” erra, pois o novo registro gera número novo. O CL fica só no registro antigo, que é baixado, e o novo registro não leva “esse VIN” com CL. “inclusive as multas do clone” erra, pois o art. 54 exclui os débitos gerados pelo clone. E os pontos das multas comprovadamente do clone são excluídos do prontuário (art. 55), sem esperar “o julgamento de cada recurso”.",
      pegadinha: "Achar que o carro original passa a usar o VIN com CL ou que paga as multas do clone.",
      conhecimento:
        "As infrações do clone passam a ser registradas no registro com CL ao final do VIN, para apurar a responsabilidade dos infratores (art. 62).",
    },
    {
      topico: "Credenciamento de PIV",
      subassunto: "Sanções e prazos",
      dificuldade: 4,
      raciocinio: "Advertência, suspensão de 30 dias e cassação, nessa ordem; depois da cassação, espera de 2 anos.",
      enunciado:
        "Sobre o credenciamento das empresas que fabricam e estampam PIV, a Resolução Contran 969/2022 prevê que",
      alternativas: [
        "o estampador é credenciado pelo órgão máximo executivo de trânsito da União, e o fabricante, pelo órgão estadual",
        "o credenciamento vale por cinco anos e pode ser renovado uma única vez, por igual período, a pedido",
        "a empresa que tiver o credenciamento cassado só pode pedir outro depois de dois anos da cassação",
        "a advertência não sanada em trinta dias leva direto à cassação, sem passar pela suspensão",
        "o fabricante só pode fornecer placas aos estampadores do estado onde fica a sua fábrica",
      ],
      correta: 2,
      explicacao:
        "O art. 20, § 5º, só permite novo pedido de credenciamento depois de dois anos da cassação, com análise das causas da penalidade. As sanções seguem a gravidade: advertência, suspensão por trinta dias e cassação.",
      explicacaoErradas:
        "“o estampador é credenciado pelo órgão máximo” inverte os papéis: a União credencia o fabricante (art. 7º), e o órgão estadual, o estampador (art. 8º). “uma única vez” erra, pois a renovação não tem limite (art. 19). “leva direto à cassação” pula a suspensão do § 2º do art. 20. E o fabricante pode fornecer para todas as UF (art. 11), sem ficar preso ao “estado onde fica a sua fábrica”.",
      pegadinha: "Inverter quem credencia o fabricante e quem credencia o estampador.",
      conhecimento: "Durante a suspensão, o credenciado não pode produzir, estampar nem vender PIV (art. 20, § 3º).",
    },
    {
      topico: "Placas (PIV)",
      subassunto: "Troca voluntária da PNU",
      dificuldade: 5,
      raciocinio: "Só um caractere muda, e a combinação antiga não some do cadastro.",
      enunciado:
        "O dono de um carro com a Placa Nacional Única (PNU) decide, por vontade própria, passar para o modelo de PIV. Pela Resolução Contran 969/2022,",
      alternativas: [
        "o sistema sorteia uma combinação nova, e a antiga é apagada do cadastro para evitar consultas duplicadas",
        "as três letras mudam para indicar a UF de registro, e os quatro números são mantidos na nova placa",
        "basta trocar a placa traseira, pois a dianteira da PNU continua válida até o sucateamento do veículo",
        "o primeiro caractere numérico é substituído, e a consulta passa a aceitar só a combinação nova",
        "muda só o segundo caractere numérico, e a combinação antiga fica como placa anterior no CRLV-e",
      ],
      correta: 4,
      explicacao:
        "Pelo art. 2º, § 4º, a adoção voluntária troca automaticamente o segundo caractere numérico da PNU, conforme o Anexo II. O art. 57, § 1º, manda manter os caracteres originais no cadastro e no campo placa anterior do CRLV-e, permitindo consultas e transações pelas duas combinações.",
      explicacaoErradas:
        "“o sistema sorteia uma combinação nova” erra, pois a nova combinação vem da troca de um só caractere, e a antiga continua consultável. “as três letras mudam” não tem base na norma. A “dianteira da PNU” não pode ficar, pois o veículo passa a ser identificado por PIV dianteira e traseira (art. 2º). “o primeiro caractere numérico” erra a posição, e a consulta aceita as duas combinações.",
      pegadinha: "Achar que a combinação muda toda ou que a antiga some do cadastro.",
      conhecimento:
        "A troca voluntária pode ser feita a qualquer tempo, e nem o órgão estadual nem o estampador podem exigir a troca da PNU fora dos casos do art. 56, § 1º (art. 57, § 2º).",
    },
    {
      topico: "PIV-Exp e PIV-Fab",
      subassunto: "Livro da PIV-Exp",
      dificuldade: 4,
      raciocinio: "O livro é controle do estabelecimento, mas a fiscalização pode vê-lo sempre que pedir.",
      enunciado:
        "Na fiscalização de uma revendedora que usa placas de experiência (PIV-Exp), o agente pede o controle de uso dessas placas. Pela Resolução Contran 969/2022,",
      alternativas: [
        "o livro de registro precisa ser físico, com páginas numeradas, pois o meio digital não é aceito",
        "faltar com a escrituração, atrasá-la, fraudá-la ou recusar a exibição do livro gera multa gravíssima",
        "o agente pode levar o livro físico para a unidade policial, para conferir os dados com mais calma",
        "o livro só registra a entrada e a saída dos veículos, sem os dados do condutor que saiu com a PIV-Exp",
        "os dados do livro devem ser autenticados pelo órgão de trânsito até o quinto dia útil do mês seguinte",
      ],
      correta: 1,
      explicacao:
        "O art. 49 pune com a multa das infrações gravíssimas a falta de escrituração do livro, o atraso, a fraude ao fazê-lo e a recusa de exibi-lo. O art. 60, VI, enquadra esses casos no art. 238 do CTB.",
      explicacaoErradas:
        "O livro pode ser físico ou digital (art. 41), então “o meio digital não é aceito” erra. As autoridades têm acesso aos registros, mas não podem retirá-los do estabelecimento (art. 48), o que afasta “levar o livro físico”. O livro traz o nome e a habilitação do condutor que saiu com a PIV-Exp, ao contrário de “sem os dados do condutor”. E a autenticação vai até o décimo dia do mês seguinte, não “até o quinto dia útil”.",
      pegadinha: "Achar que o agente pode recolher o livro ou que o livro digital não vale.",
      conhecimento:
        "A PIV-Exp é usada pelos estabelecimentos do art. 330 do CTB, que reformam, recuperam, compram, vendem ou desmontam veículos (art. 39).",
    },
  ],
};

import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "transito-24",
  resumo: {
    ideia:
      "A Resolução 882/2021 é a norma geral de pesos e dimensões dos veículos. Ela diz quanto um veículo pode medir e pesar sem autorização, quando precisa de AET ou de AE, como a balança fiscaliza e qual infração cabe em cada caso. Já vem com as mudanças das Deliberações 250/2021 e 270/2023 e das Resoluções 994/2023 e 1.015/2024. São 33 blocos: a resolução e a regra geral; definições: pesos; definições: limites e autorizações; definições: veículos; dimensões máximas; medição e balanço traseiro; anexo I: o que não entra na medida; PBT e PBTC: os números; PBT e PBTC: a CVC de 57 t e as reduções; peso por eixo; ônibus rodoviário e pneus; tandem e AET; veículos antigos (até 1996); semirreboque, tanques e 74 t; CVC com AET: quando e requisitos; CVC: tração e dispensa da AET; CVC: horário e velocidade; pedido e conteúdo da AET; sinalização traseira; anexo II: como é a sinalização; CVR: composição remontada; viagem internacional: pesos; viagem internacional: dimensões e regras; ônibus articulados e biarticulados; inscrições dos dados técnicos; anexo VI: o que e onde inscrever; fiscalização do peso e tolerâncias; multa sobre o excesso e transbordo; cálculo da multa e CMT; infrações: autorização e peso; infrações: equipamentos, carga e sinalização; disposições finais; pegadinhas.",
    itens: [
      {
        parte: "1. A resolução e a regra geral",
        termo: "O que a 882 faz",
        faz: "Fixa os limites de pesos e dimensões dos veículos nas vias terrestres e referenda a Deliberação 246/2021 (art. 1º).",
      },
      {
        termo: "Datas da 882",
        faz: "É de 13/12/2021 e entrou em vigor em 3/1/2022 (art. 65). Juntou num texto só várias normas antigas, como a 210/2006 (pesos e dimensões) e a 211/2006 (CVC), que foram revogadas (art. 64).",
      },
      {
        termo: "Alterações da 882",
        faz: "Deliberação 250/2021 (referendada pela Res. 899/2022): arts. 17, 19, 63 e 64. Res. 994/2023: largura e comprimento dos tratores. Deliberação 270/2023 (aprovada pela Res. 1.005/2024): comprimento do caminhão-trator com semirreboque. Res. 1.015/2024: eixo dianteiro de veículos a gás, elétricos e a hidrogênio.",
      },
      {
        termo: "Regra do art. 2º",
        faz: "Nenhum veículo pode passar do PBT, do PBTC ou do peso por eixo fixado pelo fabricante, nem da CMT da unidade tratora.",
      },
      {
        termo: "Dois limites diferentes",
        faz: "Se o limite do fabricante e o da norma forem diferentes, vale o menor. Esse é o limite regulamentar (art. 2º, parágrafo único).",
      },
      {
        parte: "2. Definições: pesos",
        termo: "Caminhão",
        faz: "Automotor de carga com PBT acima de 3.500 kg. Pode puxar outro veículo, respeitada a CMT (art. 3º, I).",
      },
      {
        termo: "Caminhão-trator",
        faz: "Automotor feito para puxar ou arrastar outro veículo (art. 3º, II).",
      },
      {
        termo: "CMT",
        faz: "Capacidade Máxima de Tração: o maior peso que a unidade de tração consegue puxar, informado pelo fabricante (art. 3º, III).",
      },
      {
        termo: "Tara",
        faz: "Peso do próprio veículo, somando carroçaria, equipamentos, combustível, ferramentas, estepe, extintor e fluido de arrefecimento, em kg (art. 3º, XV).",
      },
      {
        termo: "Lotação",
        faz: "Carga útil máxima, contando condutor e passageiros. Em kg no veículo de carga; em número de pessoas no de passageiros (art. 3º, IV).",
      },
      {
        termo: "PBT",
        faz: "Peso Bruto Total: o máximo que o veículo passa ao pavimento. É a tara mais a lotação (art. 3º, V).",
      },
      {
        termo: "PBTC",
        faz: "Peso Bruto Total Combinado: o máximo que a combinação passa ao pavimento, seja caminhão-trator com semirreboque, seja caminhão com reboque ou reboques (art. 3º, VI).",
      },
      {
        parte: "3. Definições: limites e autorizações",
        termo: "Limite legal",
        faz: "Pesos e capacidades máximos da resolução, observada a sinalização da via (art. 3º, VII).",
      },
      {
        termo: "Limite técnico",
        faz: "Pesos e capacidades máximos informados pelo fabricante, importador, transformador ou implementador (art. 3º, VIII).",
      },
      {
        termo: "Limite regulamentar",
        faz: "O menor entre o legal e o técnico. Para quem tem AET ou AE, o menor entre o autorizado e o técnico (art. 3º, XI).",
      },
      {
        termo: "Limite autorizado",
        faz: "Pesos, capacidades e dimensões que constam na AET ou na AE (art. 3º, XII).",
      },
      {
        termo: "AET",
        faz: "Autorização Especial de Trânsito. Emitida só pelos OEER, em papel ou eletrônica, para veículo, combinação ou carga que não cabe nos limites (art. 3º, IX).",
      },
      {
        termo: "AE",
        faz: "Autorização Específica. Também emitida só pelos OEER, para ônibus ou para veículo e CVC de carga que o Contran deixou circular até o sucateamento fora dos limites (art. 3º, X).",
      },
      {
        termo: "OEER",
        faz: "Órgão ou entidade executivo rodoviário da União, dos estados, dos municípios ou distrital: é quem tem circunscrição sobre a via (art. 3º, XXIII).",
      },
      {
        termo: "OAE",
        faz: "Obras de Arte Especiais: pontes, viadutos, túneis e outras estruturas que passam sobre obstáculos como avenidas, vales e rios (art. 3º, XXIV).",
      },
      {
        parte: "4. Definições: veículos",
        termo: "Reboque e semirreboque",
        faz: "Reboque é engatado atrás do automotor. Semirreboque tem um ou mais eixos e se apoia na unidade tratora ou se liga a ela por articulação (art. 3º, XIII e XIV).",
      },
      {
        termo: "Veículo articulado",
        faz: "Combinação de veículos acoplados em que um deles é automotor (art. 3º, XVI).",
      },
      {
        termo: "Ônibus articulado",
        faz: "Categoria M3, com 2 unidades rígidas ligadas e passagem entre elas. Pelo menos uma tem tração. Pode ter piso único ou duplo (art. 3º, XVII).",
      },
      {
        termo: "Ônibus biarticulado",
        faz: "Categoria M3, com 3 unidades rígidas ligadas e passagem entre elas. Pelo menos uma tem tração. Só pode ter piso simples (art. 3º, XVIII).",
      },
      {
        termo: "Acabado, inacabado e novo",
        faz: "Acabado sai da fábrica pronto para registro. Inacabado é o chassi de ônibus ou de caminhão, com ou sem cabine. Novo é o veículo antes do registro e do licenciamento (art. 3º, XIX a XXI).",
      },
      {
        termo: "CVC",
        faz: "Combinação de Veículos de Carga: veículo de tração, de carga ou especial mais seu semirreboque ou reboque (art. 3º, XXII).",
      },
      {
        parte: "5. Dimensões máximas",
        termo: "Largura",
        faz: "2,60 m. Os tratores que puxam máquinas ou fazem trabalho agrícola, de construção, de pavimentação ou de guindaste podem ter 2,80 m (art. 4º, I, com a Res. 994/2023).",
      },
      {
        termo: "Altura",
        faz: "4,40 m (art. 4º, II).",
      },
      {
        termo: "Não articulado",
        faz: "Comprimento máximo de 14,00 m (art. 4º, III, a).",
      },
      {
        termo: "Ônibus de 15 m",
        faz: "Dois casos podem ter 15 m: o ônibus urbano não articulado com 3º eixo de apoio direcional e o ônibus rodoviário não articulado com chassi 8X2 (art. 4º, III, b e c).",
      },
      {
        termo: "Caminhão-trator e semirreboque",
        faz: "Máximo de 19,30 m (art. 4º, III, e, com a Deliberação 270/2023). O texto original dizia 18,60 m.",
        pista: "Material antigo ainda traz 18,60 m. Vale 19,30 m.",
      },
      {
        termo: "Limite de 19,80 m",
        faz: "Vale para o ônibus articulado, para caminhão ou ônibus com reboque e para os articulados com mais de duas unidades (art. 4º, III, d, f e g).",
      },
      {
        termo: "Tratores: 15 m",
        faz: "Os mesmos tratores de máquinas, de trabalho agrícola, de construção, de pavimentação e guindastes podem ter até 15 m (art. 4º, III, h, incluída pela Res. 994/2023).",
      },
      {
        termo: "Sem registro acima do limite",
        faz: "Não se registra nem se licencia veículo com dimensões acima do art. 4º, salvo nova configuração aprovada pelo Contran (art. 4º, § 8º).",
      },
      {
        parte: "6. Medição e balanço traseiro",
        termo: "Como medir o comprimento",
        faz: "Do ponto mais à frente ao ponto mais atrás, com todos os acessórios que não estejam na lista de exceções (art. 4º, § 1º).",
      },
      {
        termo: "Balanço de carga",
        faz: "No não articulado de carga: até 60% da distância entre os eixos, sem passar de 3,50 m. Reboque e semirreboque: até 3,50 m (art. 4º, § 2º, I e II).",
      },
      {
        termo: "Balanço de ônibus",
        faz: "No não articulado de passageiros, sobre a distância entre os eixos: motor traseiro 62%, motor central 66%, motor dianteiro 71% (art. 4º, § 2º, III).",
      },
      {
        termo: "Distância entre eixos",
        faz: "Medida de centro a centro das rodas dos eixos das pontas do veículo (art. 4º, § 3º).",
      },
      {
        termo: "Guindaste",
        faz: "O comprimento é medido da ponta da lança até o suporte dos contrapesos (art. 4º, § 5º).",
      },
      {
        termo: "Balanço dianteiro do semirreboque",
        faz: "Segue norma técnica própria, a NBR NM ISO 1726 (art. 4º, § 4º).",
      },
      {
        termo: "Aparelho de medir",
        faz: "Os instrumentos que medem as dimensões seguem a legislação metrológica (art. 5º).",
      },
      {
        parte: "7. Anexo I: o que não entra na medida",
        termo: "Dispositivos do Anexo I",
        faz: "Não contam na largura, no comprimento nem no balanço traseiro. Somados, podem passar até 100 mm da largura (art. 4º, §§ 6º e 7º).",
      },
      {
        termo: "Exemplos na largura",
        faz: "Parte curva do pneu junto ao chão, indicadores de pressão e de falha do pneu, lanternas laterais e delimitadoras, retrorrefletor lateral, pisca, radares e sensores, vedações, para-lamas flexíveis, correntes de pneu e partes flexíveis do anti-spray.",
      },
      {
        termo: "Peças aerodinâmicas na largura",
        faz: "Até 50 mm de cada lado, sem aumentar a carga e retráteis com o veículo parado. Em uso, a largura total não passa de 2.650 mm.",
      },
      {
        termo: "Rampas recolhidas na largura",
        faz: "Rampas, plataformas e travas recolhidas podem sobrar no máximo 10 mm de cada lado, com cantos arredondados.",
      },
      {
        termo: "Exemplos no comprimento",
        faz: "Limpadores de para-brisa, placas, olhais de amarração, luzes, retrovisores, tubos de ar, batentes, degraus, borrachas e engate.",
      },
      {
        termo: "Limites no comprimento",
        faz: "Plataformas e rampas em ordem de marcha: até 200 mm. Peças aerodinâmicas dobráveis atrás: até 500 mm, sem aumentar a área de carga.",
      },
      {
        parte: "8. PBT e PBTC: os números",
        termo: "Não articulado: 29 t",
        faz: "PBT máximo do veículo não articulado (art. 6º, I, a). Sempre respeitando a CMT da unidade tratora.",
      },
      {
        termo: "Com reboque, exceto caminhão: 39,5 t",
        faz: "Peso combinado de veículo com reboque ou semirreboque, menos os caminhões (art. 6º, I, b).",
      },
      {
        termo: "Faixa de 45 t",
        faz: "Caminhão-trator e semirreboque com menos de 16 m; caminhão e reboque com menos de 17,5 m; mais de duas unidades com menos de 17,5 m (art. 6º, I, c, g e i).",
      },
      {
        termo: "Faixa de 54,5 t",
        faz: "Caminhão-trator e semirreboque com tandem triplo e mais de 16 m, ou com eixos distanciados e 16 m ou mais (art. 6º, I, d e e).",
      },
      {
        termo: "Quatro eixos: 58,5 t",
        faz: "Caminhão-trator e semirreboque com quatro eixos (tandem triplo atrás e um eixo distanciado) e 17,5 m ou mais (art. 6º, I, f).",
      },
      {
        termo: "Caminhão e reboque: 57 t",
        faz: "Caminhão com reboque e 17,5 m ou mais (art. 6º, I, h).",
      },
      {
        parte: "9. PBT e PBTC: a CVC de 57 t e as reduções",
        termo: "CVC de até 57 t",
        faz: "A CVC com mais de duas unidades pode chegar a 57 t, sem AET, se cumprir seis requisitos (art. 6º, I, j).",
      },
      {
        termo: "Requisitos da CVC de 57 t (1)",
        faz: "No máximo 7 eixos; comprimento entre 17,5 m e 19,8 m; unidade tratora do tipo caminhão-trator.",
      },
      {
        termo: "Requisitos da CVC de 57 t (2)",
        faz: "Freios conjugados entre si e com a tratora; engate automático dos rebocados, reforçado com correntes ou cabos de aço; pino-rei e quinta roda dentro das normas técnicas.",
      },
      {
        termo: "Redução para 48,5 t",
        faz: "A combinação de 58,5 t cai para 48,5 t se não foi fabricada para essa configuração com o CAT da União, ou se foi modificada sem cumprir a inspeção do Contran (art. 6º, § 1º).",
      },
      {
        termo: "Volta a 54,5 t",
        faz: "Nesse caso, o limite é 54,5 t se a CVC for puxada por veículo com dois eixos direcionais (art. 6º, § 2º).",
      },
      {
        termo: "CAT",
        faz: "Certificado de Adequação à Legislação de Trânsito, expedido pelo órgão máximo executivo de trânsito da União.",
      },
      {
        parte: "10. Peso por eixo",
        termo: "Eixo isolado de 2 pneus",
        faz: "6 t (art. 6º, II).",
      },
      {
        termo: "Eixo dianteiro de 7 t",
        faz: "Sobe para 7 t no eixo dianteiro de veículos a GNV, GNL ou biometano, híbridos, híbridos plug-in, elétricos e a hidrogênio ou célula de combustível (art. 6º, § 3º, incluído pela Res. 1.015/2024).",
      },
      {
        termo: "Mais 1 t no PBT",
        faz: "Esses mesmos veículos ganham 1 t a mais no PBT ou no PBTC (art. 6º, § 4º, Res. 1.015/2024).",
      },
      {
        termo: "Eixo isolado de 4 pneus",
        faz: "10 t (art. 6º, III).",
      },
      {
        termo: "Dois eixos direcionais",
        faz: "12 t, com no mínimo 1,20 m entre eles e dois pneus em cada (art. 6º, IV).",
      },
      {
        termo: "Dois eixos em tandem",
        faz: "17 t, com distância entre os centros das rodas acima de 1,20 m e até 2,40 m (art. 6º, V).",
      },
      {
        termo: "Dois eixos não em tandem",
        faz: "15 t, na mesma distância de 1,20 m a 2,40 m (art. 6º, VI).",
      },
      {
        termo: "Três eixos em tandem",
        faz: "25,5 t, só para semirreboque, na distância de 1,20 m a 2,40 m (art. 6º, VII).",
      },
      {
        termo: "Eixo de 4 pneus com eixo de 2 pneus",
        faz: "Ligados por suspensão especial: 9 t se a distância for até 1,20 m; 13,5 t se for acima de 1,20 m e até 2,40 m (art. 6º, VIII).",
      },
      {
        parte: "11. Ônibus rodoviário e pneus",
        termo: "Eixos do ônibus rodoviário",
        faz: "Simples com 2 pneus: 7 t. Simples com 4 pneus: 11 t. Duplo com 6 pneus: 14,5 t. Duplo com 8 pneus: 18 t. Dois direcionais (1,20 m ou mais, 2 pneus cada): 13 t (art. 7º, I).",
      },
      {
        termo: "PBT do ônibus rodoviário",
        faz: "É a soma dos limites de cada eixo (art. 7º, II).",
      },
      {
        termo: "Ônibus urbano",
        faz: "Os limites do art. 7º não valem para o ônibus de característica urbana (art. 7º, parágrafo único).",
      },
      {
        termo: "Pneus iguais",
        faz: "Os limites por eixo só valem se todos os pneus do conjunto forem da mesma rodagem e calçarem rodas do mesmo diâmetro (art. 8º).",
      },
      {
        termo: "Capacidade dos pneus",
        faz: "A soma da capacidade máxima de carga dos pneus do eixo prevalece sobre os limites por eixo (art. 8º, parágrafo único).",
      },
      {
        parte: "12. Tandem e AET",
        termo: "Eixos em tandem",
        faz: "Dois ou mais eixos que formam um conjunto integral de suspensão e dividem o peso entre si. Podem ser motrizes ou não (art. 9º).",
      },
      {
        termo: "Mais de 2,40 m",
        faz: "Se a distância entre os centros das rodas passa de 2,40 m, cada eixo conta como distanciado (art. 9º, § 1º).",
      },
      {
        termo: "Diferença de 1,7 t",
        faz: "Em par ou trio de eixos em tandem com 4 pneus cada (limites de 17 t e 25,5 t), a diferença de peso entre os eixos mais próximos não passa de 1,7 t (art. 9º, § 2º).",
      },
      {
        termo: "Registro com peso acima",
        faz: "Não se registra nem se licencia veículo com limites de peso acima da resolução (art. 10).",
      },
      {
        termo: "AET para carga fora do limite",
        faz: "O OEER pode dar AET com prazo certo, por viagem ou por período, ao veículo ou à combinação fora dos limites de peso e dimensões. Também quando é a carga que passa das dimensões (art. 11).",
      },
      {
        parte: "13. Veículos antigos (até 1996)",
        termo: "Ônibus pesado antigo",
        faz: "Transporte coletivo com peso por eixo acima do limite e licenciado antes de 13/11/1996 circula até o fim da vida útil, respeitando o art. 100 do CTB, o pavimento e as OAE (art. 12).",
      },
      {
        termo: "Dimensões acima, até 1996",
        faz: "Veículos registrados e licenciados até 13/11/1996 com dimensões acima do art. 4º circulam até o sucateamento, com AE (art. 13).",
      },
      {
        termo: "AE definitiva de 24 horas",
        faz: "Se tiver até 20 m de comprimento, 2,86 m de largura e 4,40 m de altura: AE definitiva do OEER, vale 24 horas por dia até o sucateamento (art. 13, I).",
      },
      {
        termo: "O que a AE de 1996 traz",
        faz: "Nome e endereço do dono, cópia do CRLV ou CRLV-e e desenho do veículo com dimensões e excessos (art. 13, I, a a c).",
      },
      {
        termo: "Acima de 20 m",
        faz: "Pode receber AE definitiva, levando em conta o volume de tráfego, o traçado da via e o projeto do conjunto (art. 13, II).",
      },
      {
        termo: "Balanço de 3,5 a 4,2 m",
        faz: "Veículo registrado até 13/11/1996 com balanço traseiro acima de 3,5 m e até 4,2 m, respeitados os 60%: AE de até 1 ano, renovável até o sucateamento (art. 14).",
      },
      {
        termo: "Caminhão-trator mais novo",
        faz: "Nos combinados, essa AE vale mesmo se o caminhão-trator foi registrado depois de 13/11/1996 (art. 14, parágrafo único).",
      },
      {
        parte: "14. Semirreboque, tanques e 74 t",
        termo: "Semirreboque com eixos distanciados",
        faz: "Só é homologado ou registrado com suspensão pneumática e eixo autodirecional em pelo menos um eixo. Isso consta no CRV ou CRV-e e no CRLV-e (art. 15).",
      },
      {
        termo: "Semirreboque até 21/5/2007",
        faz: "Se homologado ou registrado até essa data, circula até o sucateamento mesmo sem esses itens (art. 15, § 2º).",
      },
      {
        termo: "Dois eixos distanciados",
        faz: "Semirreboque com só 2 eixos, ambos distanciados, dispensa o eixo autodirecional se o 1º eixo tiver suspensão pneumática (art. 15, § 3º).",
      },
      {
        termo: "Tanque com 5% a mais",
        faz: "Veículo de carga líquida ou gasosa licenciado de 1/1/2000 a 31/12/2007, com tanque daquela época até 5% acima do PBT ou PBTC: recebe AE de porte obrigatório, válida até o sucateamento (art. 16).",
      },
      {
        termo: "Requisitos do tanque",
        faz: "Certificado de verificação metrológica do INMETRO da mesma época e cumprimento do capítulo das CVC. Na CVC vale a data das unidades rebocadas. A AE pode ser pedida a qualquer tempo (art. 16).",
      },
      {
        termo: "AET de 74 t",
        faz: "Por exceção, CVC de até 74 t e menos de 25 m recebe AET se as unidades puxadas foram registradas até 3/2/2006. Exige laudo técnico de engenheiro com ART (art. 17).",
      },
      {
        termo: "Boiadeiro articulado",
        faz: "Veículo de animais vivos articulado de até 25 m: pode ter AET, não precisa cumprir a data de registro e pode ter trânsito diuturno (art. 17, § 2º, com a Deliberação 250/2021).",
      },
      {
        termo: "CVC de até 19,80 m",
        faz: "Tem trânsito diuturno, de dia e de noite (art. 17, § 3º).",
      },
      {
        parte: "15. CVC com AET: quando e requisitos",
        termo: "Quando a CVC precisa de AET",
        faz: "CVC com mais de duas unidades, contando a tratora, com PBTC acima de 57 t ou comprimento acima de 19,80 m. O porte da AET é obrigatório (art. 18).",
      },
      {
        termo: "Uso bélico",
        faz: "Veículos de uso bélico (Res. 570/2015) não precisam de AET. Os OEER informam às Forças Armadas os limites das vias e OAE, e os militares conferem antes se o trajeto é viável (art. 18, §§ 2º e 3º).",
      },
      {
        termo: "Limites da CVC com AET",
        faz: "PBTC de até 74 t. Se o PBTC for até 57 t: de mais de 19,80 m até 30 m. Se passar de 57 t: de 25 m a 30 m (art. 19, I, a a c).",
      },
      {
        termo: "Outros requisitos da CVC com AET",
        faz: "Peso por eixo dentro do limite legal, CMT compatível com o PBTC, freios conjugados (Res. 519/2015), engate automático com correntes ou cabos, pino-rei e quinta roda (art. 19, I, d a h).",
      },
      {
        termo: "Sinalização e lanternas da CVC",
        faz: "Sinalização especial do Anexo II e lanternas laterais a no máximo 3 m uma da outra, mostrando todo o comprimento (art. 19, I, i).",
      },
      {
        termo: "Condições da via",
        faz: "O OEER também avalia o tráfego das vias que a CVC vai usar (art. 19, II).",
      },
      {
        parte: "16. CVC: tração e dispensa da AET",
        termo: "Tração 6x4",
        faz: "A tratora da CVC com AET tem tração dupla (6x4) e, carregada, sobe rampa de 6%. Só pode suspender um eixo de tração se estiver vazia, operando em 4x2 (art. 19, § 1º).",
      },
      {
        termo: "Parâmetros da rampa",
        faz: "O cálculo usa atrito pneu-solo de 0,45, resistência ao rolamento de 11 kgf/t e rendimento da transmissão de 90% (art. 19, § 1º).",
      },
      {
        termo: "Até 58,5 t: tração simples",
        faz: "Na CVC de até 58,5 t, o caminhão-trator pode ter tração simples, 4x2 ou 6x2 (art. 19, § 2º).",
      },
      {
        termo: "Faixa adicional",
        faz: "Em via de mão dupla, o OEER pode exigir medidas extras, como faixa para veículos lentos em rampas acima de 5% com mais de 600 m (art. 19, § 3º).",
      },
      {
        termo: "AET por caminhão-trator",
        faz: "A AET é dada para cada caminhão-trator e diz o comprimento e o PBTC da CVC. As unidades rebocadas ficam vinculadas na AET, mas podem ser trocadas por outras de mesma configuração, dimensões, peso e CMT (art. 19, § 4º, com a Deliberação 250/2021).",
        pista: "O texto original dizia que as rebocadas não se vinculavam. Hoje se vinculam.",
      },
      {
        termo: "Dispensa da AET",
        faz: "O OEER pode dispensar a AET, publicando a lista dos trechos e se não houver limite físico da via ou das OAE, para: CVC de mais de 57 t até 74 t com 25 m a 30 m; e CVC de até 57 t com menos de 25 m (art. 19, § 5º, com a Deliberação 250/2021).",
      },
      {
        termo: "AET eletrônica",
        faz: "O OEER deve oferecer a AET de preferência por meio eletrônico. A União regula a integração das bases dos OEER. O Contran pode criar outros requisitos para transportes específicos (art. 19, §§ 6º a 8º).",
      },
      {
        parte: "17. CVC: horário e velocidade",
        termo: "Horário da CVC com AET",
        faz: "Do amanhecer ao pôr do sol, a no máximo 80 km/h, respeitada a placa com limite menor (art. 20).",
      },
      {
        termo: "Diuturno na pista dupla",
        faz: "Liberado em pista dupla, de mão dupla, com separador físico e duas ou mais faixas no mesmo sentido (art. 20, § 1º).",
      },
      {
        termo: "Noite na pista simples",
        faz: "Só em casos especiais justificados, com três requisitos: tráfego noturno até o nível de serviço C, traçado seguro para ultrapassagens e placas em todo o trecho avisando de veículos longos (art. 20, § 2º).",
      },
      {
        termo: "Medida mitigadora",
        faz: "Sem esses requisitos, o interessado pode fazer medida que torne a noite segura, com estudo técnico aprovado pelo OEER (art. 20, § 3º).",
      },
      {
        parte: "18. Pedido e conteúdo da AET",
        termo: "Projeto técnico",
        faz: "Antes de tudo, projeto da CVC assinado por engenheiro habilitado, que responde pela estabilidade e pela segurança (art. 21, I).",
      },
      {
        termo: "O que o projeto traz",
        faz: "Planta com medidas, pesos e CMT; cálculo da rampa de 6% (fórmula do Anexo III); gráfico das velocidades em aclives de 0 a 6%; capacidade de frenagem; desenho de arraste e varredura; laudo de inspeção com ART (art. 21, I, a a f).",
      },
      {
        termo: "Documentos do pedido",
        faz: "Além do projeto, os CRLV-e do veículo e dos semirreboques (art. 21, II).",
      },
      {
        termo: "Antes da aprovação",
        faz: "Nenhuma CVC opera ou circula sem o OEER analisar e aprovar toda a documentação (art. 21, § 1º).",
      },
      {
        termo: "Reboques homologados",
        faz: "Só se acoplam reboques e semirreboques feitos para aquele tipo de CVC, homologados pela União com código próprio no RENAVAM (art. 21, § 2º).",
      },
      {
        termo: "Validade da AET",
        faz: "Por viagem ou por período, para percursos e horários aprovados antes (art. 22).",
      },
      {
        termo: "Conteúdo mínimo da AET",
        faz: "Órgão emissor, número, veículos e suas características, peso e dimensões autorizados, prazo de validade, percurso e aviso de carga indivisível (art. 22, I a VII).",
      },
      {
        termo: "Vistoria da CVC",
        faz: "O OEER pode vistoriar a CVC para emitir ou renovar a AET sempre que achar necessário (art. 22, parágrafo único).",
      },
      {
        termo: "AET não livra de danos",
        faz: "Condutor e dono continuam respondendo pelos danos à via ou a terceiros (art. 23; CTB, art. 101, § 2º).",
      },
      {
        parte: "19. Sinalização traseira",
        termo: "Sinalização especial de advertência",
        faz: "Veículo ou CVC com dimensões ou carga acima dos limites leva na traseira a sinalização dos anexos. Ela deve estar visível e legível, sem nenhuma outra informação (art. 24).",
      },
      {
        termo: "Placa de velocidade na traseira",
        faz: "A CVC da Res. 872/2021 leva o limite de velocidade na traseira do último veículo. As demais CVC com AET podem usar. Pode ficar separada da sinalização de advertência (art. 25).",
      },
      {
        termo: "Sinalização bipartida",
        faz: "Por exceção, caminhões, reboques e semirreboques com rampa de acesso podem usar a sinalização cortada ao meio, sem prejudicar a leitura (art. 26).",
      },
      {
        termo: "Portas traseiras",
        faz: "Furgão de carga geral, furgão frigorífico, sider, basculante e outros com portas atrás e comprimento excedente também podem usar a bipartida (art. 27, parágrafo único).",
      },
      {
        termo: "CTV e CTVP",
        faz: "A sinalização das cegonhas (CTV e CTVP) também segue a 882 (art. 27).",
      },
      {
        termo: "Novas composições",
        faz: "Só circulam depois de testes de campo (manobra, frenagem, distribuição de carga e estabilidade) e de Portaria da União com as composições homologadas e seus limites (art. 28).",
      },
      {
        parte: "20. Anexo II: como é a sinalização",
        termo: "Faixas pretas e laranjas",
        faz: "Adesivo no veículo ou em placa, com faixas a 45º, da direita para a esquerda e de cima para baixo, alternando preto e laranja.",
      },
      {
        termo: "Cores refletivas",
        faz: "Branco, laranja e vermelho são de material retrorrefletivo.",
      },
      {
        termo: "Tipos de sinalização",
        faz: "Há modelos para comprimento excedente, largura excedente, os dois juntos, com ou sem limite de velocidade, e o modelo bipartido.",
      },
      {
        termo: "Bipartida: até 5 cm",
        faz: "As duas partes da sinalização bipartida ficam a no máximo 5 cm uma da outra.",
      },
      {
        termo: "Durabilidade da película",
        faz: "Mínimo de 7 anos. Ao fim, deve manter pelo menos 50% da retrorrefletância inicial.",
      },
      {
        termo: "Identificação da película",
        faz: "No canto inferior esquerdo do quadro branco, em até 3 cm x 10 cm: fabricante da película, entidade que a certificou e número e data do certificado. Nenhuma outra inscrição.",
      },
      {
        parte: "21. CVR: composição remontada",
        termo: "O que é CVR",
        faz: "Composição de Veículo de Carga Remontada: quatro unidades com o caminhão-trator, quando carregada; ou quatro unidades em que as duas de trás viajam em cima das duas da frente (art. 29).",
      },
      {
        termo: "Exigências da CVR",
        faz: "Freios conforme a Res. 519/2015, adesivos, para-choques, iluminação, pesos e dimensões dentro das normas e pino-rei com quinta roda (art. 30).",
      },
      {
        termo: "Altura das unidades",
        faz: "As unidades transportadas não podem ficar acima do painel dianteiro (art. 31).",
      },
      {
        termo: "Amarração atrás",
        faz: "Na CVR que leva unidades em cima, a parte de trás é presa com as catracas pneumáticas do próprio equipamento (art. 32).",
      },
      {
        termo: "Cintas da CVR",
        faz: "Cada cinta resiste a 7 t de ruptura e usa gancho tipo delta. São duas cintas por composição: a do meio prende a de trás, e a da frente prende a do meio (art. 32, §§ 1º e 2º).",
      },
      {
        termo: "Amarração na frente",
        faz: "Na frente, usa o sistema de pino-rei e quinta roda. Um pino próprio trava o movimento horizontal, e o vertical deve ser nulo, sem folga (art. 33).",
      },
      {
        parte: "22. Viagem internacional: pesos",
        termo: "Veículos do Mercosul",
        faz: "Veículos registrados nos países do Mercosul, em transporte internacional de carga ou de passageiros, seguem os limites do acordo do bloco quando passam pelo território nacional (art. 34).",
      },
      {
        termo: "PBT internacional",
        faz: "45 t (art. 34, § 1º, I).",
      },
      {
        termo: "Eixos simples internacionais",
        faz: "Com 2 rodas: 6 t. Com 4 rodas: 10,5 t (art. 34, § 1º, II, a e b).",
      },
      {
        termo: "Eixos duplos internacionais",
        faz: "Com 4 rodas: 10 t. Com 6 rodas: 14 t. Com 8 rodas: 18 t (art. 34, § 1º, II, c a e).",
      },
      {
        termo: "Eixos triplos internacionais",
        faz: "Com 6 rodas: 14 t. Com 10 rodas: 21 t. Com 12 rodas: 25,5 t (art. 34, § 1º, II, f a h).",
      },
      {
        termo: "Eixo duplo e triplo",
        faz: "Conjunto de 2 ou 3 eixos com distância entre os centros das rodas de 1,20 m a 2,40 m, incluídos os dois valores (art. 34, §§ 2º e 3º).",
      },
      {
        parte: "23. Viagem internacional: dimensões e regras",
        termo: "Comprimentos internacionais (1)",
        faz: "Caminhão simples: 14 m. Caminhão com reboque: 20 m. Reboque: 8,60 m (art. 34, § 4º, I).",
      },
      {
        termo: "Comprimentos internacionais (2)",
        faz: "Caminhão-trator com semirreboque: 18,60 m. Caminhão-trator com semirreboque e reboque: 20,50 m. Ônibus de longa distância: 14 m (art. 34, § 4º, I).",
        pista: "Os 18,60 m continuam valendo aqui. A mudança para 19,30 m foi só no art. 4º.",
      },
      {
        termo: "Largura e altura internacionais",
        faz: "Largura de 2,6 m. Altura de 4,1 m para ônibus de longa distância e 4,3 m para caminhão (art. 34, § 4º, II e III).",
      },
      {
        termo: "Acima do art. 6º",
        faz: "Veículo especial ou combinação acima dos pesos do art. 6º só circula com AET, segundo as normas do país por onde passa (art. 35).",
      },
      {
        termo: "Restrições locais",
        faz: "Cada país do bloco pode limitar pesos e dimensões em certas rodovias, rotas ou OAE (art. 36).",
      },
      {
        termo: "Excesso de peso internacional",
        faz: "Aplica-se a penalidade e a medida administrativa do art. 231, V, do CTB (art. 37).",
      },
      {
        termo: "Outros países com acordo",
        faz: "Veículos de outros países com acordo de transporte terrestre seguem os limites gerais do Capítulo III (art. 38).",
      },
      {
        parte: "24. Ônibus articulados e biarticulados",
        termo: "Ônibus acima de 19,80 m",
        faz: "Articulado ou biarticulado com mais de 19,80 m só circula com AE (art. 39).",
      },
      {
        termo: "Limites para a AE do ônibus",
        faz: "Largura de 2,60 m. Articulado: acima de 19,80 m até 25 m. Biarticulado: acima de 25 m até 30 m. Pesos dentro dos limites legais (art. 39, parágrafo único).",
      },
      {
        termo: "Ônibus sem AE",
        faz: "Não precisam de AE: o articulado de até 19,80 m com largura normal; e os articulados e biarticulados dentro dos limites que rodam em faixa própria ou trajeto definido para a operação (art. 40).",
      },
      {
        termo: "Fora do trajeto",
        faz: "Fora do trajeto próprio, só circulam com AE que traga o percurso aprovado pelo órgão da via (art. 41).",
      },
      {
        termo: "Horário do ônibus articulado",
        faz: "Do amanhecer ao pôr do sol, a no máximo 60 km/h. O articulado de até 19,80 m não tem restrição de horário (art. 42 e § 1º).",
      },
      {
        termo: "Ônibus articulado à noite",
        faz: "Pode rodar à noite em faixa própria, pista dupla, via de várias faixas em sentido único, via de mão dupla com separador e duas ou mais faixas por sentido e trecho rodoviário de pista simples (art. 42, § 2º).",
      },
      {
        termo: "Horários especiais",
        faz: "A autoridade da via pode propor outros horários em trechos específicos. Os desenhos do Anexo V só ilustram as medidas (arts. 42, § 3º, e 43).",
      },
      {
        parte: "25. Inscrições dos dados técnicos",
        termo: "Inscrição obrigatória",
        faz: "Veículos de tração, de carga, especiais e de transporte coletivo têm, em local visível, as características registradas para o CAT, conforme o Anexo VI. A inscrição é individualizada (art. 44).",
      },
      {
        termo: "Inscrição × AET",
        faz: "Se a inscrição técnica e a AET ou AE divergirem, valem os pesos e capacidades da inscrição (art. 45).",
      },
      {
        termo: "Quem faz a inscrição",
        faz: "Fabricante ou importador (veículo novo, acabado ou não); fabricante da carroçaria ou do implemento, como complemento; quem modificou o veículo; e o dono, no caso do art. 47 (art. 46).",
      },
      {
        termo: "Sem inscrição",
        faz: "Cabem as infrações próprias, sem prejuízo do art. 231, V e X, do CTB. O agente pode usar os dados do fabricante ou dos órgãos do SNT (art. 46, § 1º).",
      },
      {
        termo: "Implemento muda a tara",
        faz: "Instalar eixo, tanque extra, compressor, guindaste e afins exige nova inscrição com a nova tara (art. 46, § 2º).",
      },
      {
        termo: "Registrados até 2008",
        faz: "Veículos registrados até 31/12/2008 sem a inscrição podem pintar tara e lotação em amarelo sobre fundo preto, com letras de pelo menos 30 mm, por fora e em local visível (art. 47).",
      },
      {
        termo: "Registrados a partir de 2009",
        faz: "Regularizam a inscrição pelas regras do Anexo VI (art. 47, § 2º).",
      },
      {
        termo: "Peso do inacabado",
        faz: "O fabricante ou importador declara na nota fiscal o peso do veículo inacabado (art. 48).",
      },
      {
        termo: "Peso por eixo inscrito",
        faz: "A inscrição do peso por eixo é obrigatória só para veículos fabricados a partir de 1º/7/2022 (art. 63, com a Deliberação 250/2021).",
      },
      {
        parte: "26. Anexo VI: o que e onde inscrever",
        termo: "Novo acabado",
        faz: "Acima de 3.500 kg: tara, lotação, PBT, peso por eixo e CMT.",
      },
      {
        termo: "Novo inacabado",
        faz: "PBT, peso por eixo e CMT.",
      },
      {
        termo: "Com carroçaria ou eixos mudados",
        faz: "Recebeu carroçaria: tara e lotação, como complemento. Mudou eixos ou capacidades: tara, lotação, peso por eixo e PBT, respeitada a CMT no já licenciado.",
      },
      {
        termo: "Reboque e semirreboque inscritos",
        faz: "Novo ou alterado: tara, lotação, peso por eixo e PBT. Para até 3.500 kg valem as mesmas informações.",
      },
      {
        termo: "Plaqueta ou etiqueta",
        faz: "Plaqueta ou etiqueta resistente ao tempo, com letras de pelo menos 3 mm em cor que contraste. Em alto ou baixo relevo, o contraste é dispensado.",
      },
      {
        termo: "Onde fica a inscrição",
        faz: "Carga, tração e especiais: coluna, borda ou face interna da porta, embaixo do banco ou no painel. Ônibus: acima do para-brisa por dentro ou na divisória do motorista. Reboque e implemento: por fora, na lateral dianteira.",
      },
      {
        parte: "27. Fiscalização do peso e tolerâncias",
        termo: "Balança ou documento",
        faz: "O peso é fiscalizado por equipamento de pesagem. Se não der, pelo documento fiscal ou de transporte (art. 49).",
      },
      {
        termo: "Balança do INMETRO",
        faz: "Balança fixa ou portátil precisa de modelo aprovado pelo INMETRO. Aferida e certificada, prevalece sobre o peso do documento (art. 49, §§ 1º e 2º).",
      },
      {
        termo: "Documento sem tolerância",
        faz: "Pelo peso da nota fiscal, conhecimento ou manifesto, a fiscalização é feita em qualquer tempo ou local, sem nenhuma tolerância. O peso vem em kg (art. 49, §§ 3º e 4º).",
      },
      {
        termo: "Documento sem peso",
        faz: "O veículo pode ir para a balança ou apresentar outro documento fiscal com o peso (art. 49, § 5º).",
      },
      {
        termo: "Tolerâncias na balança",
        faz: "5% sobre o PBT ou o PBTC e 12,5% sobre o peso por eixo (art. 50).",
      },
      {
        termo: "Até 50 t",
        faz: "Veículo ou combinação com PBT ou PBTC regulamentar de até 50 t é fiscalizado só no PBT ou PBTC. Se passar da tolerância, também é fiscalizado por eixo, e as multas se somam (art. 50, §§ 1º e 2º).",
      },
      {
        termo: "Tolerância fora do carregamento",
        faz: "Quem carrega não pode somar a tolerância ao limite do Contran (art. 50, § 3º).",
      },
      {
        termo: "Limite dos eixos",
        faz: "Cabe ao transportador respeitar os limites técnicos e legais de resistência dos eixos (art. 51).",
      },
      {
        parte: "28. Multa sobre o excesso e transbordo",
        termo: "PBT dentro e eixo fora",
        faz: "Se o peso total fica dentro dos 5%, mas algum eixo passa, a multa incide só sobre o que passou da tolerância. A carga é remanejada ou transbordada. Não vale para os veículos de até 50 t (art. 52).",
      },
      {
        termo: "PBT acima dos 5%",
        faz: "A multa incide só sobre a parte acima da tolerância, e esse excesso é transbordado (art. 53).",
      },
      {
        termo: "Seguir viagem",
        faz: "Só depois de resolver a irregularidade, com segurança. Resolver não apaga a multa (art. 54 e § 3º).",
      },
      {
        termo: "Dispensa a critério do agente",
        faz: "Pode dispensar o remanejamento ou o transbordo de produtos perigosos, perecíveis, cargas vivas e passageiros (art. 54, § 1º).",
      },
      {
        termo: "Recolhimento ao depósito",
        faz: "Sem dispensa e sem resolver, o veículo vai para o depósito. Sai só depois de sanar e pagar remoção e estada (art. 54, § 2º).",
      },
      {
        termo: "Segue sem transbordo",
        faz: "Se o excesso de cada eixo ou conjunto ficar abaixo de 12,5% do menor valor entre o limite do Contran e o do fabricante (art. 55; CTB, art. 100).",
      },
      {
        termo: "Margens que não se somam",
        faz: "Essa margem para seguir sem transbordo não se soma às tolerâncias do art. 50 (art. 55, parágrafo único).",
      },
      {
        parte: "29. Cálculo da multa e CMT",
        termo: "Quem é o embarcador",
        faz: "O remetente ou expedidor da carga, mesmo com frete a pagar (art. 56; CTB, art. 257, §§ 4º e 6º).",
      },
      {
        termo: "Base da multa de peso",
        faz: "O valor segue o art. 231, V, do CTB e suas alíneas (art. 57).",
      },
      {
        termo: "Média uma vez só",
        faz: "Mesmo com excesso no eixo e no PBT ao mesmo tempo, a multa da infração média é aplicada uma única vez (art. 57, § 1º).",
      },
      {
        termo: "Acréscimos somados",
        faz: "Os acréscimos do eixo e do PBT são calculados em separado e somados. Depois se soma o valor da infração média (art. 57, § 2º).",
      },
      {
        termo: "Passo a passo do acréscimo",
        faz: "1) Ver em qual faixa do art. 231, V, cai o excesso total. 2) Dividir o excesso por 200 kg, arredondando para cima: são as frações. 3) Multiplicar as frações pelo valor daquela faixa (art. 57, § 3º).",
      },
      {
        termo: "Excesso de CMT",
        faz: "Art. 231, X, do CTB. Até 600 kg: média. De 601 a 1.000 kg: grave. Acima de 1.000 kg: gravíssima, aplicada a cada 500 kg ou fração (art. 58).",
      },
      {
        termo: "Documentos da balança",
        faz: "Na fiscalização com balança, deve-se garantir acesso aos documentos que provam que ela cumpre a legislação metrológica (art. 59).",
      },
      {
        parte: "30. Infrações: autorização e peso",
        termo: "Art. 187, I",
        faz: "Peso ou dimensão acima do limite em local ou horário com restrição do órgão da via que não consta na AET ou AE (art. 60, I).",
      },
      {
        termo: "Art. 231, IV",
        faz: "Circular sem a autorização especial exigida para os limites de peso e dimensões (art. 60, IV).",
      },
      {
        termo: "Art. 231, V",
        faz: "Excesso de peso, respeitadas as tolerâncias da resolução (art. 60, V).",
      },
      {
        termo: "Art. 231, VI",
        faz: "Dimensões acima do limite em desacordo com a AET ou AE expedida, ou com ela vencida (art. 60, VI e VII).",
      },
      {
        termo: "Art. 231, VII",
        faz: "Lotação passada: excesso de passageiros (art. 60, VIII).",
      },
      {
        termo: "Art. 231, X",
        faz: "Passar da capacidade máxima de tração (art. 60, IX).",
      },
      {
        termo: "Art. 232",
        faz: "Dimensões acima do limite sem portar a AET ou AE regularmente expedida (art. 60, X).",
      },
      {
        parte: "31. Infrações: equipamentos, carga e sinalização",
        termo: "Art. 230, IX e X",
        faz: "CVR em desacordo com as regras do Capítulo VI (art. 60, II).",
      },
      {
        termo: "Art. 230, XXI",
        faz: "Veículo de carga sem as inscrições do Anexo VI (art. 60, III).",
      },
      {
        termo: "Art. 235",
        faz: "Carga passando das laterais, da frente ou de trás do veículo, mesmo dentro dos limites da resolução (art. 60, XI).",
      },
      {
        termo: "Art. 237",
        faz: "Três casos: tração em desacordo com o art. 19; veículo de tração ou ônibus sem inscrições técnicas ou com dados errados; dimensões acima sem a sinalização traseira ou com ela fora do padrão (art. 60, XII a XIV).",
      },
      {
        termo: "Art. 239",
        faz: "Retirar do local veículo retido para regularização, sem permissão da autoridade ou do agente (art. 60, XV).",
      },
      {
        termo: "Outras penalidades",
        faz: "Esses enquadramentos não impedem outras penalidades do CTB (art. 60, parágrafo único).",
      },
      {
        parte: "32. Disposições finais",
        termo: "OEER mais restritivo",
        faz: "O OEER pode fixar limites menores nas suas vias, por causa da estrutura da via, da faixa ou da obra de arte, desde que tenha estudo de engenharia (art. 61).",
      },
      {
        termo: "Placas R-14 e R-17",
        faz: "Limite menor exige placa de regulamentação, em especial R-14 (peso bruto total máximo) e R-17 (peso máximo por eixo). Os estudos ficam disponíveis no portal da AET ou por meio eletrônico (art. 61, §§ 1º e 2º).",
      },
      {
        termo: "Biodiesel B-100",
        faz: "Na pesagem por balança ou por nota fiscal, tolerância de 7,5% no PBT ou PBTC para veículos não adaptados para esse produto, até o sucateamento (art. 62).",
      },
      {
        termo: "Anexo III: rampa",
        faz: "A fórmula usa a rampa máxima (i), o PBTC (G), a resistência ao rolamento (Rr) e a força de tração (Ft), que é o menor valor entre a força na roda e a força de aderência.",
      },
      {
        termo: "Força na roda e aderência",
        faz: "A força na roda depende do torque do motor, das reduções do câmbio e do eixo e do raio do pneu. A de aderência é o peso nos eixos de tração vezes o atrito pneu-solo.",
      },
      {
        parte: "33. Pegadinhas",
        termo: "Pegadinha: 19,30 × 18,60",
        faz: "Caminhão-trator com semirreboque: 19,30 m na regra geral (art. 4º). Os 18,60 m ficaram só para a viagem internacional (art. 34).",
      },
      {
        termo: "Pegadinha: AET × AE",
        faz: "AET: veículo ou carga fora dos limites, por viagem ou período. AE: ônibus articulados, veículos antigos, tanques e casos que o Contran deixou rodar até o sucateamento.",
      },
      {
        termo: "Pegadinha: balança × documento",
        faz: "Na balança há tolerância (5% e 12,5%). No peso da nota fiscal, nenhuma.",
      },
      {
        termo: "Pegadinha: os dois 12,5%",
        faz: "12,5% é a tolerância por eixo na balança (art. 50) e também a margem para seguir sem transbordo (art. 55). Uma não se soma à outra.",
      },
      {
        termo: "Pegadinha: 80 × 60 km/h",
        faz: "CVC com AET: até 80 km/h. Ônibus articulado ou biarticulado: até 60 km/h. Os dois rodam do amanhecer ao pôr do sol, com exceções.",
      },
      {
        termo: "Pegadinha: 57 × 74 t",
        faz: "CVC com mais de duas unidades, até 57 t e até 19,80 m, roda sem AET se cumprir os requisitos. Acima disso precisa de AET (salvo dispensa do OEER), e o teto é 74 t.",
      },
      {
        termo: "Pegadinha: CMT",
        faz: "Excesso de CMT não segue a escala de 200 kg do peso. Vai por faixas: até 600 kg média, até 1.000 kg grave, acima disso gravíssima a cada 500 kg.",
      },
    ],
    cuidado: "O PDF desta aula ainda traz 18,60 m para o caminhão-trator com semirreboque. Desde a Deliberação 270/2023, a regra geral é 19,30 m. O resumo já usa os números atuais.",
  },
  questoes: [],
};

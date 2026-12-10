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
  questoes: [
    {
      topico: "Pesos e dimensões",
      subassunto: "Limite regulamentar",
      dificuldade: 4,
      raciocinio: "Com AET, o limite regulamentar é o menor entre o autorizado e o técnico.",
      enunciado:
        "Uma CVC de três unidades e 26 m (limite legal sem AET de 57 t) tem PBTC técnico de 64 t fixado pelo fabricante e circula com AET do OEER indicando 68 t para determinado trecho. Pelos arts. 2º, parágrafo único, e 3º, XI, da Resolução Contran 882/2021, o limite regulamentar desse conjunto é",
      alternativas: [
        "68 t, pois a AET expedida pelo OEER prevalece sobre o limite técnico informado pelo fabricante",
        "57 t, pois o limite legal sem AET previsto na resolução supera os valores técnico e autorizado",
        "64 t, pois prevalece o menor valor entre o limite autorizado na AET e o técnico do fabricante",
        "66 t, pois a divergência entre o limite técnico e o autorizado se resolve pela média simples",
        "68 t, pois a autorização especial afasta o teto do fabricante desde que respeite o teto de 74 t",
      ],
      correta: 2,
      explicacao: "Pelo art. 3º, XI, quem possui AET ou AE segue o menor valor entre o limite autorizado e o limite técnico. O art. 2º proíbe superar o PBTC fixado pelo fabricante.",
      explicacaoErradas:
        "“AET expedida pelo OEER prevalece” inverte o art. 3º, XI. “limite legal sem AET” ignora que a AET eleva o patamar legal até o teto técnico. “média simples” não existe na norma. “afasta o teto do fabricante” viola o art. 2º.",
      pegadinha: "Achar que a AET permite superar o limite técnico do fabricante.",
      conhecimento: "Sem AET, o limite regulamentar é o menor entre o legal e o técnico; o OEER também pode fixar limites menores nas vias com estudo de engenharia e placas R-14 e R-17 (art. 61).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Definições de pesos",
      dificuldade: 4,
      raciocinio: "PBT soma tara e lotação; acima de 3.500 kg, o veículo de carga é caminhão.",
      enunciado:
        "Um automotor de carga tem tara de 4.200 kg (já incluídos carroçaria, combustível, estepe, extintor e fluido de arrefecimento), lotação de 3.800 kg e CMT de 12.000 kg. Pelo art. 3º da Resolução Contran 882/2021, esse veículo",
      alternativas: [
        "é um caminhão com PBT de 8.000 kg e pode puxar outro veículo dentro da CMT de 12.000 kg",
        "tem PBT de 8.000 kg, mas o combustível e o estepe entram na lotação e ficam fora da tara",
        "tem PBT de 12.000 kg, soma da tara, da lotação máxima e do peso bruto da unidade puxada",
        "é um caminhão-trator porque sua CMT de 12.000 kg supera o marco de 3.500 kg da norma",
        "tem lotação medida em número de passageiros e pode puxar reboque acima da CMT sem carga",
      ],
      correta: 0,
      explicacao: "O PBT soma tara e lotação (4.200 + 3.800 = 8.000 kg, art. 3º, V). Como o PBT passa de 3.500 kg, é caminhão e pode puxar outro veículo dentro da CMT (art. 3º, I).",
      explicacaoErradas:
        "“ficam fora da tara” contraria o art. 3º, XV, que inclui combustível e estepe na tara. “PBT de 12.000 kg” confunde PBT com CMT. “caminhão-trator” é o feito só para puxar ou arrastar (art. 3º, II). “em número de passageiros” vale só para veículos de passageiros (art. 3º, IV).",
      pegadinha: "Confundir PBT com CMT ou tirar combustível e estepe da tara.",
      conhecimento: "No art. 3º, ônibus articulado tem 2 unidades rígidas (piso único ou duplo) e biarticulado tem 3 unidades rígidas (só piso simples).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Dimensões máximas",
      dificuldade: 4,
      raciocinio: "Caminhão-trator com semirreboque agora vai a 19,30 m, e tratores chegam a 2,80 m.",
      enunciado:
        "Em rodovia federal, a equipe mede quatro veículos sem AET: caminhão-trator com semirreboque de 19,20 m, ônibus rodoviário não articulado 8x2 de 14,90 m, trator de pavimentação com 2,75 m de largura e caminhão com reboque de 19,70 m. Pelo art. 4º da Resolução Contran 882/2021, atualizado,",
      alternativas: [
        "apenas o caminhão-trator com semirreboque excede a norma, pois o teto do conjunto é 18,60 m",
        "apenas o trator de pavimentação excede a norma, pois a largura máxima sem AET é de 2,60 m",
        "o ônibus rodoviário e o trator excedem a norma, pois os limites gerais são de 14 m e 2,60 m",
        "apenas o caminhão com reboque está regular, pois os outros três superam os tetos da norma",
        "todos os quatro veículos respeitam os limites máximos de dimensões sem precisar de AET",
      ],
      correta: 4,
      explicacao: "O art. 4º admite 19,30 m para caminhão-trator com semirreboque (Deliberação 270/2023), 15 m para ônibus rodoviário 8x2, 2,80 m de largura para tratores de pavimentação (Res. 994/2023) e 19,80 m para caminhão com reboque.",
      explicacaoErradas:
        "“teto do conjunto é 18,60 m” traz o valor antigo do art. 4º. “largura máxima sem AET é de 2,60 m” ignora a exceção de 2,80 m dos tratores. “limites gerais são de 14 m e 2,60 m” esquece o ônibus 8x2 de 15 m e o trator. “apenas o caminhão com reboque” erra os outros três limites.",
      pegadinha: "Usar o antigo limite de 18,60 m no lugar de 19,30 m.",
      conhecimento: "Também têm limite de 15 m o ônibus urbano não articulado com 3º eixo de apoio direcional e os tratores listados no art. 4º, III, h.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Balanço traseiro e Anexo I",
      dificuldade: 5,
      raciocinio: "60% de 6 m daria 3,60 m, mas trava em 3,50 m; itens do Anexo I não entram na medida.",
      enunciado:
        "Um caminhão não articulado de carga tem 6,00 m entre os centros das rodas dos eixos extremos e balanço traseiro estrutural de 3,50 m. Atrás há peças aerodinâmicas dobráveis de 400 mm que não aumentam a área de carga, e nas laterais há lanternas delimitadoras e sensores do Anexo I que somam 80 mm além dos 2,60 m. Pelos §§ 2º, 6º e 7º do art. 4º e Anexo I da Resolução Contran 882/2021, o veículo está",
      alternativas: [
        "irregular no balanço, pois as peças aerodinâmicas dobráveis elevam a medida traseira a 3,90 m",
        "regular, pois o balanço cumpre o teto de 3,50 m e os itens do Anexo I ficam fora das medidas",
        "irregular na largura, pois os dispositivos do Anexo I somados só podem ultrapassar 50 mm",
        "irregular no balanço, pois para 6,00 m entre eixos o limite máximo cai para exatamente 3,00 m",
        "irregular atrás, pois peças aerodinâmicas dobráveis traseiras têm limite de 200 mm no Anexo I",
      ],
      correta: 1,
      explicacao: "O balanço de carga vai até 60% do entre-eixos (3,60 m), travado em 3,50 m (art. 4º, § 2º, I). Itens do Anexo I não entram nas medidas, podem somar até 100 mm na largura (§ 7º) e peças aerodinâmicas traseiras vão até 500 mm.",
      explicacaoErradas:
        "“elevam a medida traseira a 3,90 m” ignora que o Anexo I não entra no balanço. “ultrapassar 50 mm” confunde a regra geral de 100 mm com peça aerodinâmica lateral. “exatamente 3,00 m” usa 50% em vez de 60%. “limite de 200 mm” é o teto de plataformas e rampas em marcha.",
      pegadinha: "Somar a peça aerodinâmica de 400 mm ao balanço traseiro de 3,50 m.",
      conhecimento: "No ônibus não articulado, o balanço traseiro sobre o entre-eixos vai até 62% (motor traseiro), 66% (central) e 71% (dianteiro), conforme o art. 4º, § 2º, III.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Limites de PBT e PBTC",
      dificuldade: 4,
      raciocinio: "Abaixo de 16 m, caminhão-trator com semirreboque fica em 45 t mesmo com tandem triplo.",
      enunciado:
        "Uma transportadora opera duas composições sem AET: a primeira é um caminhão-trator com semirreboque de 15,80 m e tandem triplo atrás; a segunda é um caminhão-trator com semirreboque de 18,00 m dotado de quatro eixos (tandem triplo atrás e um eixo distanciado), fabricado regularmente com CAT. Pelo art. 6º, I, da Resolução Contran 882/2021, os limites de PBTC da primeira e da segunda são, respectivamente,",
      alternativas: [
        "54,5 t para a primeira composição e 57 t para a segunda composição",
        "45 t para a primeira composição e 54,5 t para a segunda composição",
        "54,5 t para a primeira composição e 58,5 t para a segunda composição",
        "45 t para a primeira composição e 58,5 t para a segunda composição",
        "39,5 t para a primeira composição e 57 t para a segunda composição",
      ],
      correta: 3,
      explicacao: "Caminhão-trator com semirreboque abaixo de 16 m tem limite de 45 t (art. 6º, I, c), pois 54,5 t exige mais de 16 m. O conjunto de 4 eixos com 17,5 m ou mais e CAT tem limite de 58,5 t (art. 6º, I, f).",
      explicacaoErradas:
        "“54,5 t” para a primeira esquece que o comprimento de 15,80 m é menor que 16 m. “57 t” na segunda é o teto de caminhão com reboque ou CVC de mais de duas unidades. “54,5 t” na segunda ignora o 4º eixo distanciado. “39,5 t” vale para combinação com reboque exceto caminhão.",
      pegadinha: "Aplicar 54,5 t pelo tandem triplo sem checar a exigência de mais de 16 m.",
      conhecimento: "O limite de 29 t vale para veículo não articulado; 57 t vale para caminhão com reboque de 17,5 m ou mais (art. 6º, I, a e h).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Redução de PBTC",
      dificuldade: 5,
      raciocinio: "Sem inspeção do Contran, 58,5 t cai a 48,5 t, mas dois eixos direcionais elevam a 54,5 t.",
      enunciado:
        "Um caminhão-trator com semirreboque de 18,20 m e quatro eixos (tandem triplo atrás e um eixo distanciado) foi modificado para essa configuração sem cumprir a inspeção do Contran, mas a unidade tratora possui dois eixos direcionais. Pelos §§ 1º e 2º do art. 6º da Resolução Contran 882/2021, o limite de PBTC dessa combinação passa a ser",
      alternativas: [
        "54,5 t, pois a unidade tratora com dois eixos direcionais eleva o teto reduzido",
        "48,5 t, pois a falta de inspeção trava o limite mesmo com dois eixos direcionais",
        "58,5 t, pois os dois eixos direcionais da tratora suprem a ausência da inspeção",
        "45 t, pois toda modificação sem inspeção rebaixa o conjunto ao patamar mínimo",
        "57 t, pois a combinação acima de 17,5 m com dois eixos direcionais segue essa faixa",
      ],
      correta: 0,
      explicacao: "A combinação de 58,5 t sem CAT original ou sem a inspeção do Contran cai para 48,5 t (art. 6º, § 1º), mas fica em 54,5 t quando puxada por veículo com dois eixos direcionais (§ 2º).",
      explicacaoErradas:
        "“48,5 t” ignora a exceção do § 2º para tratora com dois eixos direcionais. “58,5 t” não se mantém sem CAT ou inspeção. “45 t” e “57 t” não correspondem à redução prevista nos §§ 1º e 2º.",
      pegadinha: "Parar na regra do § 1º (48,5 t) e esquecer a exceção do § 2º (54,5 t).",
      conhecimento: "CVC com mais de duas unidades chega a 57 t sem AET se tiver até 7 eixos, 17,5 a 19,8 m, caminhão-trator, freios conjugados, engate automático com correntes ou cabos e quinta roda nas normas (art. 6º, I, j).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Peso por eixo",
      dificuldade: 5,
      raciocinio: "Veículo elétrico ganha 7 t no eixo dianteiro e +1 t no PBT pela Res. 1.015/2024.",
      enunciado:
        "Um caminhão não articulado 100% elétrico possui eixo dianteiro isolado de 2 pneus e, atrás, um conjunto de dois eixos em tandem com 4 pneus em cada eixo, espaçados em 1,50 m. Pelo art. 6º, II, V e §§ 3º e 4º, da Resolução Contran 882/2021 (com a Res. 1.015/2024), o limite do eixo dianteiro, do tandem traseiro e o acréscimo no PBT são, respectivamente,",
      alternativas: [
        "6 t no eixo dianteiro, 17 t no tandem traseiro e acréscimo de 1 t no PBT",
        "7 t no eixo dianteiro, 15 t no tandem traseiro e acréscimo de 2 t no PBT",
        "7 t no eixo dianteiro, 17 t no tandem traseiro e acréscimo de 1 t no PBT",
        "6 t no eixo dianteiro, 15 t no tandem traseiro e nenhum acréscimo no PBT",
        "7 t no eixo dianteiro, 18 t no tandem traseiro e acréscimo de 1 t no PBT",
      ],
      correta: 2,
      explicacao: "Veículos elétricos, híbridos, a gás natural, biometano ou hidrogênio têm limite de 7 t no eixo dianteiro (§ 3º) e mais 1 t no PBT ou PBTC (§ 4º). Dois eixos em tandem entre 1,20 m e 2,40 m admitem 17 t (art. 6º, V).",
      explicacaoErradas:
        "“6 t no eixo dianteiro” é a regra geral do art. 6º, II, sem o § 3º. “15 t” vale para dois eixos não em tandem (art. 6º, VI). “acréscimo de 2 t” e “nenhum acréscimo” erram a 1 t do § 4º. “18 t” é limite de ônibus rodoviário (art. 7º), não de caminhão.",
      pegadinha: "Esquecer o aumento do eixo dianteiro de 6 t para 7 t nos veículos elétricos.",
      conhecimento: "No art. 6º: eixo isolado de 4 pneus = 10 t; dois direcionais = 12 t; tandem triplo (só semirreboque) = 25,5 t; eixo de 4 + 2 pneus com suspensão especial = 9 t (até 1,20 m) ou 13,5 t (1,20 a 2,40 m).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Ônibus rodoviário e pneus",
      dificuldade: 4,
      raciocinio: "A capacidade dos pneus prevalece sobre o teto do eixo do ônibus rodoviário.",
      enunciado:
        "Um ônibus rodoviário possui eixo dianteiro simples de 2 pneus e conjunto traseiro duplo de 6 pneus, todos da mesma rodagem e diâmetro. A soma da capacidade máxima dos pneus supera o limite legal no conjunto traseiro, mas soma 6,5 t no eixo dianteiro. Pelos arts. 7º e 8º da Resolução Contran 882/2021, os limites do dianteiro e do traseiro são, respectivamente,",
      alternativas: [
        "7 t no dianteiro e 14,5 t no traseiro, pois o teto do art. 7º supera o dos pneus",
        "6 t no dianteiro e 13,5 t no traseiro, pois o ônibus segue o art. 6º da resolução",
        "6,5 t no dianteiro e 18 t no traseiro, pois conjunto duplo rodoviário admite 18 t",
        "7 t no dianteiro e 11 t no traseiro, regra válida também para o ônibus urbano",
        "6,5 t no dianteiro e 14,5 t no traseiro, pois a capacidade dos pneus prevalece",
      ],
      correta: 4,
      explicacao: "No ônibus rodoviário, o eixo simples de 2 pneus tem teto de 7 t e o duplo de 6 pneus tem 14,5 t (art. 7º, I). Porém, pelo art. 8º, parágrafo único, a capacidade máxima dos pneus (6,5 t) prevalece sobre o limite por eixo.",
      explicacaoErradas:
        "“teto do art. 7º supera” inverte o art. 8º, parágrafo único. “segue o art. 6º” ignora os limites próprios do ônibus rodoviário. “admite 18 t” vale para conjunto duplo de 8 pneus, não de 6. “também para o ônibus urbano” contraria o art. 7º, parágrafo único.",
      pegadinha: "Aplicar os 7 t do art. 7º ignorando o limite menor dos pneus no art. 8º.",
      conhecimento: "No art. 7º, o PBT do ônibus rodoviário é a soma dos limites de cada eixo, e os limites desse artigo não se aplicam ao ônibus urbano.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Eixos em tandem",
      dificuldade: 5,
      raciocinio: "Mesmo abaixo de 17 t no conjunto, a diferença entre eixos próximos não passa de 1,7 t.",
      enunciado:
        "Na pesagem de um semirreboque com par de eixos em tandem de 4 pneus cada, espaçados em 1,80 m entre os centros das rodas, a balança aponta 9,4 t no primeiro eixo e 7,4 t no segundo, somando 16,8 t no conjunto. Pelos arts. 6º, V, e 9º, § 2º, da Resolução Contran 882/2021, essa distribuição está",
      alternativas: [
        "regular, pois a soma de 16,8 t fica abaixo de 17 t e o tandem divide o peso livremente",
        "irregular, pois a diferença entre os eixos próximos é de 2,0 t e não pode passar de 1,7 t",
        "irregular, pois com 1,80 m entre centros cada eixo passa a contar como eixo distanciado",
        "regular, pois a norma admite diferença de até 2,5 t entre os eixos mais próximos no tandem",
        "irregular, pois um par de eixos em tandem com 4 pneus cada tem teto de 15 t no conjunto",
      ],
      correta: 1,
      explicacao: "Em par ou trio de eixos em tandem com 4 pneus cada (limites de 17 t e 25,5 t), a diferença de peso entre os eixos mais próximos não pode passar de 1,7 t (art. 9º, § 2º). Aqui ela chegou a 2,0 t.",
      explicacaoErradas:
        "“divide o peso livremente” ignora o teto de diferença do art. 9º, § 2º. “conta como eixo distanciado” só ocorre acima de 2,40 m (art. 9º, § 1º). “diferença de até 2,5 t” troca 1,7 t por valor inexistente. “teto de 15 t” vale para eixos não em tandem.",
      pegadinha: "Olhar só a soma de 16,8 t (abaixo de 17 t) e não calcular a diferença entre os eixos.",
      conhecimento: "Acima de 2,40 m entre centros das rodas, cada eixo conta como distanciado (art. 9º, § 1º); fora dos limites de peso ou dimensões, inclusive pela carga, o OEER pode expedir AET (art. 11).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Regras de transição e exceções",
      dificuldade: 5,
      raciocinio: "O caminhão-trator mais novo não tira a AE do art. 14, e o boiadeiro dispensa a data de 2006.",
      enunciado:
        "Um transportador pede autorização para dois casos: (I) um semirreboque registrado em 1995 com balanço traseiro de 4,0 m (dentro de 60% do entre-eixos), puxado por caminhão-trator registrado em 2021; (II) um boiadeiro articulado de 24 m registrado em 2022, para animais vivos. Pelos arts. 14 e 17, § 2º, da Resolução Contran 882/2021,",
      alternativas: [
        "o primeiro perde o direito à AE porque o caminhão-trator foi registrado após 13/11/1996",
        "o segundo não pode receber AET porque foi registrado depois da data limite de 3/2/2006",
        "o primeiro recebe AE definitiva vitalícia e o segundo só roda do amanhecer ao pôr do sol",
        "o primeiro pode ter AE renovável de até 1 ano e o segundo obtém AET sem limite de data",
        "ambos dependem de AET com laudo de engenheiro porque superam as dimensões do art. 4º",
      ],
      correta: 3,
      explicacao: "Veículo até 13/11/1996 com balanço entre 3,5 m e 4,2 m (até 60%) recebe AE de até 1 ano renovável, mesmo com trator mais novo (art. 14, parágrafo único). O boiadeiro articulado até 25 m dispensa a data de registro para AET (art. 17, § 2º).",
      explicacaoErradas:
        "“perde o direito à AE” contraria o art. 14, parágrafo único. “data limite de 3/2/2006” vale para a CVC de 74 t com menos de 25 m, mas não se aplica ao boiadeiro. “AE definitiva vitalícia” é do art. 13, I, e o boiadeiro pode ter trânsito diuturno. “ambos dependem de AET” confunde AE do art. 14 com AET.",
      pegadinha: "Aplicar a trava de 13/11/1996 ao caminhão-trator e a de 3/2/2006 ao boiadeiro.",
      conhecimento: "Tanques de 2000 a 2007 com até 5% a mais recebem AE até o sucateamento (art. 16); semirreboque de 2 eixos distanciados dispensa autodirecional se o 1º eixo tiver suspensão pneumática (art. 15, § 3º).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "CVC com AET",
      dificuldade: 4,
      raciocinio: "Acima de 57 t, a CVC nova precisa medir no mínimo 25 m e no máximo 30 m.",
      enunciado:
        "Uma CVC com três unidades (caminhão-trator e dois semirreboques fabricados em 2023) apresenta 24,00 m de comprimento e PBTC de 62 t, respeitando a CMT e os limites por eixo. Pelos arts. 18 e 19, I, da Resolução Contran 882/2021, essa composição",
      alternativas: [
        "pode receber AET regular, pois o PBTC não passa de 74 t e o comprimento fica abaixo de 30 m",
        "dispensa AET, pois apenas composições com mais de 25 m precisam de autorização do OEER",
        "não atende ao art. 19, pois CVC acima de 57 t precisa medir entre 25 m e 30 m",
        "recebe AET se instalar lanternas laterais espaçadas a no máximo 5 m uma da outra",
        "não atende ao art. 19, pois CVC com três unidades tem PBTC máximo limitado a 57 t",
      ],
      correta: 2,
      explicacao: "Pelo art. 19, I, c, a CVC com PBTC acima de 57 t (até 74 t) deve ter comprimento mínimo de 25 m e máximo de 30 m. Com 24 m e unidades de 2023, não cumpre esse requisito.",
      explicacaoErradas:
        "“fica abaixo de 30 m” esquece o mínimo de 25 m para PBTC acima de 57 t. “dispensa AET” erra porque acima de 57 t ou 19,80 m exige AET (art. 18). “no máximo 5 m” erra o espaçamento das lanternas, que é de até 3 m (art. 19, I, i). “limitado a 57 t” confunde o teto sem AET com o teto de 74 t.",
      pegadinha: "Achar que o teto de 30 m vale sem comprimento mínimo para CVC acima de 57 t.",
      conhecimento: "Veículos de uso bélico dispensam AET (art. 18, § 2º); para PBTC até 57 t, a CVC com AET mede de mais de 19,80 m até 30 m (art. 19, I, b).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Tração e vinculação na AET",
      dificuldade: 5,
      raciocinio: "A tratora 6x4 pode suspender eixo vazia, e as rebocadas vinculadas podem ser trocadas por equivalentes.",
      enunciado:
        "Uma empresa detém AET para CVC de 74 t e 26 m, puxada por caminhão-trator 6x4. Em viagem vazia, o condutor suspende um eixo de tração para rodar em 4x2 e, em outra viagem, a empresa troca um dos semirreboques vinculados na AET por outro de mesma configuração, dimensões, peso e compatível com a CMT. Pelo art. 19, §§ 1º e 4º, da Resolução Contran 882/2021,",
      alternativas: [
        "ambas as práticas são regulares, pois suspendeu vazia e trocou por padrão equivalente",
        "só a troca é regular, pois a tratora 6x4 não pode suspender eixo de tração nem quando vazia",
        "só a suspensão é regular, pois a vinculação na AET proíbe trocar qualquer unidade rebocada",
        "ambas são irregulares, pois a AET trava as placas originais e exige tração 6x4 o tempo todo",
        "a CVC de 74 t aceita até tratora 6x2, desde que vença rampa de 6% quando estiver carregada",
      ],
      correta: 0,
      explicacao: "O art. 19, § 1º, permite suspender um eixo de tração da 6x4 se estiver vazia (em 4x2). O § 4º vincula as rebocadas na AET, mas admite trocá-las por outras de mesma configuração, dimensões, peso e CMT.",
      explicacaoErradas:
        "“nem quando vazia” contraria a exceção expressa do § 1º. “proíbe trocar qualquer unidade rebocada” ignora a parte final do § 4º. “trava as placas originais” distorce a vinculação flexível. “aceita até tratora 6x2” só vale para CVC de até 58,5 t (§ 2º).",
      pegadinha: "Achar que vincular as unidades rebocadas impede substituí-las por equivalentes.",
      conhecimento: "O OEER pode dispensar a AET em trechos publicados para CVC de mais de 57 t até 74 t (25 a 30 m) e de até 57 t com menos de 25 m (art. 19, § 5º).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Horário e velocidade da CVC",
      dificuldade: 4,
      raciocinio: "Pista dupla com separador físico e duas faixas por sentido libera trânsito diuturno até 80 km/h.",
      enunciado:
        "Às 23h, uma CVC de 26 m e 74 t, com AET regular, trafega a 75 km/h em rodovia federal de pista dupla, mão dupla, com separador físico e duas faixas no mesmo sentido, sob sinalização de 80 km/h. Pelo art. 20 da Resolução Contran 882/2021, a circulação dessa CVC é",
      alternativas: [
        "irregular no horário, pois CVC com AET nunca pode rodar após o pôr do sol nas rodovias",
        "irregular na velocidade, pois a CVC com AET tem limite máximo regulamentar de 60 km/h",
        "irregular no horário, pois o trânsito noturno exige nível de serviço C na pista dupla",
        "regular, pois há trânsito diuturno nessa pista dupla e a velocidade respeita os 80 km/h",
        "irregular na velocidade, pois no período noturno o teto da CVC com AET cai para 70 km/h",
      ],
      correta: 3,
      explicacao: "A CVC com AET tem limite de 80 km/h (art. 20, caput) e trânsito diuturno liberado em pista dupla, de mão dupla, com separador físico e duas ou mais faixas por sentido (art. 20, § 1º).",
      explicacaoErradas:
        "“nunca pode rodar após o pôr do sol” ignora o § 1º. “limite máximo regulamentar de 60 km/h” é o teto do ônibus articulado (art. 42), não da CVC. “nível de serviço C” é requisito para noite em pista simples (§ 2º). “cai para 70 km/h” não existe no art. 20.",
      pegadinha: "Trocar o limite de 80 km/h da CVC pelos 60 km/h do ônibus articulado.",
      conhecimento: "Em pista simples, a CVC só roda à noite em casos especiais com nível de serviço C, traçado seguro e placas de veículos longos, ou mediante medida mitigadora aprovada (art. 20, §§ 2º e 3º).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Pedido e efeitos da AET",
      dificuldade: 4,
      raciocinio: "Sem aprovação prévia do OEER não se opera, e a AET não afasta responsabilidade por danos.",
      enunciado:
        "Após protocolar no OEER o projeto técnico assinado por engenheiro com ART e os CRLV-e dos veículos, mas antes da análise e aprovação do órgão, uma empresa inicia o trajeto com uma CVC de 28 m e danifica um viaduto. Pelos arts. 21 a 23 da Resolução Contran 882/2021,",
      alternativas: [
        "o protocolo com ART libera o trânsito provisório, mas o proprietário paga pelos danos",
        "a operação prévia é vedada, e mesmo com AET dono e condutor respondem pelos danos",
        "a circulação prévia é vedada, mas a AET aprovada transfere ao OEER os danos ao viaduto",
        "apenas o engenheiro da ART responde pelos danos na via, afastando o dono e o condutor",
        "o OEER só poderia emitir a AET após vistoria prévia obrigatória em toda renovação",
      ],
      correta: 1,
      explicacao: "Nenhuma CVC opera ou circula sem o OEER analisar e aprovar toda a documentação (art. 21, § 1º). Mesmo com AET, condutor e proprietário continuam respondendo por danos à via ou a terceiros (art. 23).",
      explicacaoErradas:
        "“libera o trânsito provisório” contraria o art. 21, § 1º. “transfere ao OEER os danos” viola o art. 23. “apenas o engenheiro” ignora a responsabilidade do dono e do condutor. “vistoria prévia obrigatória” erra o art. 22, parágrafo único, em que a vistoria é facultativa.",
      pegadinha: "Achar que o protocolo da ART autoriza a viagem ou que a AET isenta de danos.",
      conhecimento: "Só se acoplam reboques e semirreboques homologados pela União com código próprio no RENAVAM (art. 21, § 2º); a AET vale por viagem ou por período (art. 22).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Sinalização traseira",
      dificuldade: 5,
      raciocinio: "Furgão com portas traseiras admite placa bipartida até 5 cm, mas telefone extra é proibido.",
      enunciado:
        "Um caminhão furgão com portas traseiras e comprimento excedente usa sinalização especial bipartida, com as duas metades separadas por 4 cm, faixas pretas e laranjas a 45º e película retrorrefletiva com durabilidade de 7 anos. No canto inferior esquerdo do quadro branco (3 cm x 10 cm), constam fabricante, certificadora, número e data do certificado e o telefone da empresa. Pelos arts. 24 e 27 e Anexo II da Resolução Contran 882/2021, a sinalização está",
      alternativas: [
        "irregular, pois a sinalização bipartida é restrita a veículos com rampa de acesso atrás",
        "irregular, pois a distância entre as duas metades da bipartida não pode passar de 3 cm",
        "regular, pois o telefone foi inserido dentro do espaço de 3 cm x 10 cm da identificação",
        "irregular, pois a película retrorrefletiva exige durabilidade mínima de 10 anos de uso",
        "irregular, pois é vedada qualquer outra inscrição como o telefone da empresa na placa",
      ],
      correta: 4,
      explicacao: "O art. 24 e o Anexo II proíbem qualquer outra informação na sinalização além dos dados obrigatórios da película no canto de até 3 cm x 10 cm. O furgão com portas traseiras pode usar a bipartida até 5 cm (art. 27, parágrafo único).",
      explicacaoErradas:
        "“restrita a veículos com rampa” ignora o art. 27, parágrafo único, que inclui furgões com portas atrás. “não pode passar de 3 cm” erra o teto do Anexo II, que é de 5 cm. “dentro do espaço” não libera telefone da empresa. “mínima de 10 anos” erra o prazo de 7 anos (50% de retrorrefletância).",
      pegadinha: "Rejeitar a bipartida no furgão e deixar passar o telefone da empresa na placa.",
      conhecimento: "A placa de limite de velocidade na traseira do último veículo é obrigatória na CVC da Res. 872/2021 e facultativa nas demais CVC com AET (art. 25).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Composição remontada (CVR)",
      dificuldade: 4,
      raciocinio: "Na CVR com duas unidades sobre duas, a amarração traseira exige duas cintas de 7 t.",
      enunciado:
        "Ao fiscalizar uma CVR vazia em que as duas unidades de trás viajam sobre as duas da frente, o agente verifica que elas ficam abaixo do painel dianteiro, a frente usa pino-rei e quinta roda com trava horizontal e folga vertical nula, e a traseira usa catracas pneumáticas com uma única cinta de 7 t de ruptura e gancho tipo delta. Pelos arts. 29 a 33 da Resolução Contran 882/2021, essa CVR está",
      alternativas: [
        "irregular, pois a composição exige duas cintas de 7 t de ruptura com gancho tipo delta",
        "regular, pois uma cinta de 7 t com gancho delta e catracas pneumáticas cumpre o art. 32",
        "irregular, pois as unidades transportadas devem ficar na linha acima do painel dianteiro",
        "irregular, pois o pino de trava dianteiro deve manter leve folga vertical de amortecimento",
        "regular, pois o uso de duas cintas só se aplica quando a CVR trafega totalmente carregada",
      ],
      correta: 0,
      explicacao: "O art. 32, §§ 1º e 2º, exige duas cintas por composição, cada uma com resistência de 7 t de ruptura e gancho tipo delta: a do meio prende a de trás, e a da frente prende a do meio.",
      explicacaoErradas:
        "“uma cinta de 7 t” não basta diante das duas exigidas no art. 32, § 2º. “acima do painel dianteiro” inverte o art. 31, que proíbe ultrapassá-lo. “leve folga vertical” contraria o art. 33, que exige movimento vertical nulo. “totalmente carregada” não faz sentido, pois as unidades vão em cima só quando vazias.",
      pegadinha: "Ver a resistência certa de 7 t e o gancho delta e esquecer que são duas cintas.",
      conhecimento: "Na frente, a CVR usa pino-rei e quinta roda com pino contra movimento horizontal e folga vertical nula (art. 33); atrás, usa catracas pneumáticas do equipamento (art. 32).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Viagem internacional",
      dificuldade: 5,
      raciocinio: "Os 19,30 m alteraram o art. 4º, mas na viagem internacional do art. 34 continuam 18,60 m.",
      enunciado:
        "Um caminhão-trator com semirreboque registrado em país vizinho signatário do acordo regional de transporte terrestre, em viagem internacional de carga pelo território nacional, mede 19,10 m de comprimento, 2,60 m de largura e 4,25 m de altura, com PBT de 44 t. Pelo art. 34 da Resolução Contran 882/2021, esse conjunto",
      alternativas: [
        "está regular em todas as medidas, pois a regra de 19,30 m também alterou o art. 34",
        "excede a altura máxima de 4,10 m, teto aplicável tanto a caminhões quanto a ônibus",
        "excede o comprimento máximo de 18,60 m previsto no art. 34 para viagem internacional",
        "está regular no comprimento, mas excede o PBT internacional cujo teto geral é 42 t",
        "excede o comprimento de 18,60 m e a altura de 4,20 m fixados para caminhões no art. 34",
      ],
      correta: 2,
      explicacao: "No art. 34, § 4º, I, o comprimento máximo de caminhão-trator com semirreboque em viagem internacional segue em 18,60 m (a mudança para 19,30 m atingiu só o art. 4º). PBT (até 45 t), largura (2,6 m) e altura de caminhão (4,3 m) estão regulares.",
      explicacaoErradas:
        "“também alterou o art. 34” erra porque a Deliberação 270/2023 mudou só o art. 4º. “altura máxima de 4,10 m” vale apenas para ônibus de longa distância, não para caminhão (4,3 m). “teto geral é 42 t” erra o PBT internacional de 45 t. “altura de 4,20 m” troca o teto de 4,3 m.",
      pegadinha: "Aplicar os 19,30 m do art. 4º à viagem internacional do art. 34.",
      conhecimento: "Na viagem internacional do art. 34, o excesso de peso recebe a penalidade e medida do art. 231, V, do CTB (art. 37); eixos simples de 4 rodas têm teto de 10,5 t e duplos de 8 rodas, 18 t.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Ônibus articulado e biarticulado",
      dificuldade: 4,
      raciocinio: "Em faixa própria, o biarticulado dentro dos limites dispensa AE e pode rodar à noite até 60 km/h.",
      enunciado:
        "Um ônibus biarticulado com 27,00 m de comprimento e 2,60 m de largura, dentro dos limites de peso, opera em faixa própria exclusiva e trajeto definido para a operação, circulando às 21h a 55 km/h. Pelos arts. 39 a 42 da Resolução Contran 882/2021, essa operação",
      alternativas: [
        "exige AET do OEER por ultrapassar 19,80 m e não pode ocorrer após o pôr do sol",
        "dispensa AE na faixa própria, mas está irregular por circular no período noturno",
        "exige AE por ser biarticulado acima de 25 m, mesmo operando em faixa própria exclusiva",
        "dispensa AE na faixa própria, pode circular à noite e cumpre o teto de 60 km/h",
        "dispensa AE na faixa própria e pode trafegar até 80 km/h nos períodos diurno e noturno",
      ],
      correta: 3,
      explicacao: "O biarticulado até 30 m (acima de 25 m) em faixa própria ou trajeto definido dispensa AE (art. 40), pode rodar à noite em faixa própria (art. 42, § 2º) e respeita o limite de 60 km/h (art. 42, caput).",
      explicacaoErradas:
        "“exige AET” confunde AE com AET e ignora a dispensa do art. 40. “irregular por circular no período noturno” esquece as exceções do art. 42, § 2º. “mesmo operando em faixa própria” contraria o art. 40. “até 80 km/h” troca o teto de 60 km/h do ônibus pelo da CVC.",
      pegadinha: "Achar que todo ônibus acima de 19,80 m precisa de AE e não pode rodar à noite.",
      conhecimento: "Fora do trajeto próprio, articulado acima de 19,80 m (até 25 m) ou biarticulado (25 a 30 m) só roda com AE trazendo o percurso aprovado (arts. 39 e 41); articulado até 19,80 m não tem restrição de horário.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Inscrições dos dados técnicos",
      dificuldade: 5,
      raciocinio: "A inscrição técnica vence a AET, implemento exige nova tara e 2023 exige peso por eixo.",
      enunciado:
        "Um caminhão de carga novo e acabado, acima de 3.500 kg, fabricado em 2023, recebeu depois a instalação de um guindaste sobre o chassi e circula com AET indicando PBT maior que o da plaqueta técnica. Pelos arts. 45, 46, § 2º, 63 e Anexo VI da Resolução Contran 882/2021,",
      alternativas: [
        "prevalece o PBT da AET sobre a plaqueta, mas o guindaste exige nova inscrição de tara",
        "valem os dados da inscrição, o guindaste exige nova tara e o peso por eixo é obrigatório",
        "valem os dados da inscrição, mas o peso por eixo só se exige em veículos fabricados após 2024",
        "prevalece o PBT da AET sobre a plaqueta e o guindaste dispensa atualizar a tara inscrita",
        "o caminhão novo pode suprir a plaqueta pintando tara e lotação em amarelo sobre fundo preto",
      ],
      correta: 1,
      explicacao: "Havendo divergência, prevalecem os dados da inscrição técnica sobre a AET (art. 45). Instalar guindaste exige nova inscrição da tara (art. 46, § 2º), e o peso por eixo é obrigatório para fabricados a partir de 1º/7/2022 (art. 63).",
      explicacaoErradas:
        "“prevalece o PBT da AET” inverte o art. 45. “fabricados após 2024” erra o marco de 1º/7/2022 do art. 63. “dispensa atualizar a tara” contraria o art. 46, § 2º. “amarelo sobre fundo preto” só vale para veículos registrados até 31/12/2008 sem inscrição (art. 47).",
      pegadinha: "Achar que a AET recente supera os dados gravados na inscrição técnica.",
      conhecimento: "No Anexo VI, a plaqueta ou etiqueta tem letras de pelo menos 3 mm em cor contrastante (dispensado o contraste em alto ou baixo relevo); no caminhão novo inacabado constam PBT, peso por eixo e CMT.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Fiscalização e tolerâncias",
      dificuldade: 5,
      raciocinio: "Até 50 t, se o PBT ficar dentro dos 5%, não se fiscaliza nem autua por eixo.",
      enunciado:
        "Um caminhão com PBT regulamentar de 29.000 kg, levando carga comum, passa em balança certificada pelo INMETRO que acusa 30.200 kg no PBT e 11.400 kg no eixo traseiro simples de 4 pneus (limite de 10.000 kg). Pelos arts. 49, 50 e 52 da Resolução Contran 882/2021, nessa pesagem",
      alternativas: [
        "há autuação só no eixo traseiro, pois 11.400 kg passam de 11.250 kg com os 12,5%",
        "há autuação no PBT e no eixo, pois a tolerância de 5% no PBT vale só a partir de 50 t",
        "há autuação no PBT sobre 1.200 kg, pois a balança admite apenas 2% para carga comum",
        "há autuação no eixo traseiro apenas se a nota fiscal apontar peso acima de 29.000 kg",
        "não há autuação, pois até 50 t dentro dos 5% no PBT não se fiscaliza o peso por eixo",
      ],
      correta: 4,
      explicacao: "Com PBT regulamentar até 50 t, a fiscalização ocorre só no PBT (art. 50, § 1º). Como 29.000 kg + 5% resulta em 30.450 kg, os 30.200 kg ficam dentro da tolerância e não cabe autuação por eixo (art. 52).",
      explicacaoErradas:
        "“só no eixo traseiro” ignora a regra especial dos veículos até 50 t. “vale só a partir de 50 t” inverte a regra do § 1º. “apenas 2%” erra o percentual de 5% do art. 50. “se a nota fiscal apontar” esquece que a balança certificada prevalece sobre o documento (art. 49, § 2º).",
      pegadinha: "Autuar o eixo de 11.400 kg sem notar que o veículo tem PBT até 50 t e ficou dentro dos 5%.",
      conhecimento: "Na fiscalização por documento fiscal não há nenhuma tolerância (art. 49, § 3º); para Biodiesel B-100 em veículo não adaptado, a tolerância é de 7,5% no PBT ou PBTC na balança ou na nota fiscal (art. 62).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Excesso e transbordo",
      dificuldade: 5,
      raciocinio: "Os 12,5% para seguir sem transbordo (art. 55) não se somam aos 12,5% da balança (art. 50).",
      enunciado:
        "Uma CVC com PBTC regulamentar de 57 t, levando carga seca comum, passa na balança com PBTC dentro dos 5%, mas um eixo isolado de 4 pneus (limite legal e técnico de 10.000 kg) marca 11.500 kg. Pelos arts. 50, 52, 54 e 55 da Resolução Contran 882/2021,",
      alternativas: [
        "a multa incide sobre 250 kg e exige remanejar ou transbordar, pois as margens não se somam",
        "a multa incide sobre 1.500 kg, mas o conjunto segue sem transbordo por somar os dois 12,5%",
        "a multa incide sobre 250 kg e o conjunto segue sem transbordo por ficar abaixo de 25% no eixo",
        "a multa incide sobre 1.500 kg e o remanejamento feito no pátio cancela a multa da balança",
        "não cabe multa nem transbordo, pois o PBTC respeitou o limite com 5% de tolerância na balança",
      ],
      correta: 0,
      explicacao: "Acima de 50 t, aplica-se o art. 52: a multa incide só sobre o que passa dos 12,5% (11.500 - 11.250 = 250 kg). Como a margem do art. 55 não se soma à do art. 50 (parágrafo único), exige-se remanejamento ou transbordo.",
      explicacaoErradas:
        "“somar os dois 12,5%” e “abaixo de 25%” violam o art. 55, parágrafo único. “incide sobre 1.500 kg” e “cancela a multa” contrariam os arts. 52 e 54, § 3º. “não cabe multa” aplica indevidamente a regra dos veículos de até 50 t.",
      pegadinha: "Somar os 12,5% do art. 50 com os 12,5% do art. 55 para liberar o veículo sem transbordo.",
      conhecimento: "O agente pode dispensar remanejamento ou transbordo de produtos perigosos, perecíveis, cargas vivas e passageiros (art. 54, § 1º); sem regularizar nem dispensa, o veículo vai ao depósito (§ 2º).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Cálculo da multa e CMT",
      dificuldade: 5,
      raciocinio: "A multa média incide uma vez, frações de 200 kg sobem, e CMT acima de 1.000 kg é gravíssima.",
      enunciado:
        "Após descontar as tolerâncias na pesagem de uma CVC, apura-se excesso de 450 kg no PBTC e de 250 kg em um eixo, além de excesso de 1.200 kg na CMT da unidade tratora. Pelos arts. 57 e 58 da Resolução Contran 882/2021,",
      alternativas: [
        "no peso aplica-se a média duas vezes com 2 e 1 frações de 200 kg, e na CMT cabe gravíssima",
        "no peso somam-se 700 kg em faixa única com 4 frações, e na CMT de 1.200 kg cabe grave",
        "no peso aplica-se a média uma vez com 3 e 2 frações, e na CMT segue a escala de 200 kg",
        "no peso aplica-se a média uma vez com 3 e 2 frações de 200 kg, e na CMT cabe gravíssima",
        "no peso aplica-se a média uma vez com 2 e 1 frações, e na CMT de 1.200 kg cabe grave",
      ],
      correta: 3,
      explicacao: "A multa da infração média incide uma única vez, com acréscimos separados em frações de 200 kg arredondadas para cima (450 kg = 3; 250 kg = 2, art. 57, §§ 1º a 3º). Na CMT acima de 1.000 kg, a infração é gravíssima a cada 500 kg ou fração (art. 58).",
      explicacaoErradas:
        "“média duas vezes” contraria o art. 57, § 1º. “somam-se 700 kg em faixa única” viola o § 2º, que calcula os acréscimos em separado. “escala de 200 kg” na CMT erra o art. 58 (500 kg). “2 e 1 frações” arredonda para baixo em vez de cima; “grave” na CMT vai só de 601 a 1.000 kg.",
      pegadinha: "Arredondar as frações de 200 kg para baixo ou aplicar a escala de peso na CMT.",
      conhecimento: "Na CMT (art. 231, X, CTB): até 600 kg é média; de 601 a 1.000 kg é grave; acima de 1.000 kg é gravíssima a cada 500 kg ou fração (art. 58). Embarcador é o remetente ou expedidor mesmo com frete a pagar (art. 56).",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Infrações: autorização e restrição",
      dificuldade: 4,
      raciocinio: "Falta de porte vai ao art. 232, AET vencida ao 231, VI, e restrição de horário ao 187, I.",
      enunciado:
        "A PRF aborda três CVC com dimensões excedentes: a primeira tem AET vigente, mas o motorista não a porta; a segunda circula com a AET vencida; a terceira circula com AET válida em horário proibido por placa do OEER não autorizado na AET. Pelo art. 60, I, VII e X, da Resolução Contran 882/2021, os enquadramentos no CTB são, respectivamente,",
      alternativas: [
        "art. 231, IV, art. 231, VI e art. 232",
        "art. 232, art. 231, VI e art. 187, I",
        "art. 232, art. 231, IV e art. 231, VI",
        "art. 231, IV, art. 232 e art. 187, I",
        "art. 231, VI, art. 231, IV e art. 187, I",
      ],
      correta: 1,
      explicacao: "Não portar AET regularmente expedida vai ao art. 232 (art. 60, X); AET vencida ou em desacordo vai ao art. 231, VI (art. 60, VI e VII); violar restrição local ou de horário fora da AET vai ao art. 187, I (art. 60, I).",
      explicacaoErradas:
        "“art. 231, IV” vale para circular sem nenhuma autorização expedida, não para falta de porte nem AET vencida. “art. 232” no segundo ou terceiro caso confunde falta de porte com validade ou restrição de horário. “art. 231, VI” no primeiro ou terceiro caso troca o tipo de infração.",
      pegadinha: "Enquadrar a falta de porte de AET válida no art. 231, IV, em vez do art. 232.",
      conhecimento: "No art. 60: sem AET exigida = art. 231, IV; excesso de peso = art. 231, V; excesso de passageiros = art. 231, VII; excesso de CMT = art. 231, X.",
    },
    {
      topico: "Pesos e dimensões",
      subassunto: "Infrações: inscrições e sinalização",
      dificuldade: 5,
      raciocinio: "Caminhão de carga sem inscrição cai no art. 230, XXI; ônibus sem inscrição e falta de sinalização vão ao 237.",
      enunciado:
        "Em operação de fiscalização, a equipe constata três faltas distintas: um caminhão de carga sem a inscrição técnica do Anexo VI; um ônibus sem a inscrição de seus dados técnicos; e uma CVC com comprimento excedente sem a sinalização traseira especial. Pelo art. 60, III, XIII e XIV, da Resolução Contran 882/2021, os enquadramentos no CTB são, respectivamente,",
      alternativas: [
        "art. 230, XXI, art. 230, XXI e art. 237",
        "art. 237, art. 237 e art. 230, IX",
        "art. 230, XXI, art. 237 e art. 237",
        "art. 230, XXI, art. 237 e art. 235",
        "art. 230, IX, art. 230, XXI e art. 237",
      ],
      correta: 2,
      explicacao: "Veículo de carga sem as inscrições do Anexo VI entra no art. 230, XXI (art. 60, III). Já veículo de tração ou ônibus sem inscrições técnicas e ausência de sinalização traseira especial entram no art. 237 (art. 60, XIII e XIV).",
      explicacaoErradas:
        "“art. 230, XXI” no segundo caso ignora que esse inciso é específico de veículo de carga. “art. 230, IX” é usado para CVR irregular (com o X), não para sinalização especial. “art. 235” trata de carga passando das partes externas do veículo. “art. 237” no primeiro caso troca carga por tração ou ônibus.",
      pegadinha: "Aplicar o art. 230, XXI também para ônibus sem inscrições técnicas.",
      conhecimento: "No art. 60: CVR em desacordo = art. 230, IX e X; carga passando das partes externas = art. 235; tração irregular da CVC = art. 237; retirar veículo retido sem permissão = art. 239.",
    },
  ],
};

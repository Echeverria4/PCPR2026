import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "rlm-06",
  resumo: {
    ideia:
      "A regra de três acha um valor desconhecido quando as grandezas são proporcionais. Antes de qualquer conta, descubra se elas andam juntas (diretas) ou em sentido contrário (inversas): é aí que a prova costuma derrubar. São 6 blocos: grandezas proporcionais; regra de três simples; usos da regra de três simples; equivalências; regra de três composta; problemas de equipe.",
    itens: [
      {
        parte: "1. Grandezas proporcionais",
        termo: "Regra de três",
        faz: "É um jeito rápido de resolver problemas de proporção. Simples: liga duas grandezas. Composta: liga três ou mais.",
      },
      {
        termo: "Diretamente proporcionais",
        faz: "Uma dobra, a outra dobra. Mais horas de viagem, mais quilômetros; mais quilos, mais dinheiro.",
        pista: "Multiplica cruzado.",
      },
      {
        termo: "Inversamente proporcionais",
        faz: "Uma dobra, a outra cai pela metade. Mais agentes, menos dias para o mesmo serviço; mais velocidade, menos tempo no mesmo percurso.",
        pista: "O produto das duas fica constante.",
      },
      {
        termo: "Nem toda relação é proporcional",
        faz: "Se o lado do quadrado dobra, a área quadruplica: a relação existe, mas não é proporcional. Idade e altura crescem juntas, mas sem proporção. Nesses casos, regra de três não serve.",
      },
      {
        parte: "2. Regra de três simples",
        termo: "Montar a tabela",
        faz: "Uma coluna para cada grandeza. Valores da mesma situação ficam na mesma linha, e o x fica na linha da situação nova.",
      },
      {
        termo: "Regra de três direta",
        faz: "Multiplique em cruz. 5 kg custam R$ 35; 8 kg custam x: 5 × x = 35 × 8 = 280, então x = R$ 56.",
      },
      {
        termo: "Regra de três inversa",
        faz: "Multiplique em linha (cada linha com ela mesma), porque o produto é constante. 4 agentes fazem a ronda em 6 h; com 3 agentes: 4 × 6 = 3 × x, então x = 8 h.",
        pista: "Outro jeito: inverta a coluna da grandeza inversa e multiplique em cruz.",
      },
      {
        termo: "Pela constante",
        faz: "Dá para resolver sem montar a regra de três: ache a constante e aplique. Direta: 35 ÷ 5 = R$ 7 por kg, e 8 kg = R$ 56. Inversa: 4 × 6 = 24 horas de trabalho; com 3 agentes, 24 ÷ 3 = 8 h.",
      },
      {
        parte: "3. Usos da regra de três simples",
        termo: "Regra de três com porcentagem",
        faz: "O total é 100%. Serviço combinado para 40 h por semana ficou 6 h fora do ar e funcionou 34 h: 40 h estão para 100% assim como 34 h estão para x; x = 85%.",
      },
      {
        termo: "Conversão de unidades",
        faz: "Use o fator dado na questão. Se 1 milha vale 1,6 km, 400 km são 400 ÷ 1,6 = 250 milhas.",
      },
      {
        termo: "Consumo",
        faz: "Carro que faz 12 km por litro gasta, em 540 km, 540 ÷ 12 = 45 L, que são 45 dm³.",
      },
      {
        termo: "Ritmo e tempo",
        faz: "Ache o tamanho do trabalho primeiro. Quem digita 60 palavras por minuto e leva 30 min faz um texto de 1.800 palavras. Para fazer em 24 min: 1.800 ÷ 24 = 75 palavras por minuto.",
      },
      {
        termo: "Medida pela foto",
        faz: "Um objeto de tamanho conhecido serve de régua. Se uma caneta de 15 cm aparece com 60% do comprimento de uma pegada, a pegada mede 15 ÷ 0,6 = 25 cm.",
      },
      {
        termo: "Resposta em horas e minutos",
        faz: "Se a conta dá hora com vírgula, multiplique a parte decimal por 60. 8,5 h = 8 h 30 min; 7,25 h = 7 h 15 min; 2,35 h = 2 h 21 min.",
      },
      {
        parte: "4. Equivalências",
        termo: "Trocar por equivalente",
        faz: "Se dois tipos de trabalhador ou de máquina fazem o mesmo serviço, converta tudo para um tipo só. 3 máquinas grandes fazem o mesmo que 5 pequenas: 6 grandes e 2 pequenas valem 10 + 2 = 12 pequenas.",
        pista: "Depois, regra de três normal: se 5 pequenas levam 24 dias, 12 pequenas levam 5 × 24 ÷ 12 = 10 dias (inversa).",
      },
      {
        termo: "Eficiência diferente",
        faz: "Se um aprendiz rende 80% de um profissional, cada aprendiz vale 0,8 profissional. 3 profissionais e 5 aprendizes = 3 + 4 = 7 profissionais.",
      },
      {
        termo: "Produtos de tamanhos diferentes",
        faz: "Se uma peça grande dá o dobro do trabalho de uma pequena, conte tudo em peças pequenas: 4 grandes e 3 pequenas equivalem a 8 + 3 = 11 pequenas.",
      },
      {
        parte: "5. Regra de três composta",
        termo: "Regra de três composta",
        faz: "Liga três grandezas ou mais. Ponha a grandeza do x na primeira coluna: ela é a referência. Compare cada outra grandeza com a referência, uma de cada vez, imaginando as demais paradas.",
      },
      {
        termo: "Montagem da composta",
        faz: "A razão da referência é igual ao produto das outras razões: direta entra como está; inversa entra invertida. 6 pedreiros fazem 30 m de muro em 5 dias; quantos fazem 48 m em 4 dias? Metros: direta. Dias: inversa (menos dias, mais pedreiros). 6/x = 30/48 × 4/5 = 1/2, então x = 12.",
        pista: "Com quatro grandezas ou mais, siga igual: uma razão para cada grandeza, invertendo só as inversas.",
      },
      {
        termo: "Conferir pela constante",
        faz: "Serviço ÷ (pessoas × tempo) é constante. 30 ÷ (6 × 5) = 1 m por pedreiro por dia; 48 ÷ (12 × 4) = 1. Confere.",
      },
      {
        parte: "6. Problemas de equipe",
        termo: "Trabalho total",
        faz: "Em problemas de equipe, pense em pessoas × dias (× horas por dia, se houver): é o tamanho do serviço. 10 pessoas em 12 dias = 120 pessoas-dia. Com 15 pessoas: 120 ÷ 15 = 8 dias.",
      },
      {
        termo: "Reforço desde o início",
        faz: "Some as pessoas e faça a inversa. 20 operários fariam a obra em 18 dias; com reforço de 25 (45 no total): 20 × 18 ÷ 45 = 8 dias.",
      },
      {
        termo: "Mudança no meio do serviço",
        faz: "Calcule só o que falta. 10 pessoas fariam em 12 dias (120 pessoas-dia). Depois de 4 dias, faltam 120 − 40 = 80 pessoas-dia. Chegam mais 6 (16 no total): 80 ÷ 16 = 5 dias. Total: 4 + 5 = 9 dias.",
      },
      {
        termo: "Demanda que muda",
        faz: "Se a demanda e a jornada mudam juntas, monte a composta. 10 técnicos, 8 h por dia, atendem toda a demanda. A demanda sobe 50% e a jornada cai para 6 h: técnicos = 10 × 1,5 × 8/6 = 20, ou seja, 10 novos.",
        pista: "Se a conta der número quebrado de pessoas, arredonde para cima: 13,2 técnicos viram 14.",
      },
    ],
    cuidado:
      "Antes de montar a conta, pergunte se cada grandeza é direta ou inversa em relação à do x: trocar uma pela outra é o erro mais comum. E horas e minutos não são decimais: 3 h 15 min são 195 minutos (3,25 h), e não 3,15 h.",
  },
  questoes: [
    {
      topico: "Regra de três simples",
      subassunto: "Mudança da equipe no meio do serviço",
      dificuldade: 5,
      raciocinio: "Calcular o serviço que falta em agentes × dias e dividir pela nova equipe.",
      enunciado:
        "Doze agentes concluiriam um levantamento em 15 dias. Depois de 5 dias de trabalho, 4 agentes foram deslocados para outra missão, e o ritmo individual se manteve. O levantamento inteiro levou, em dias,",
      alternativas: ["15", "27,5", "20", "22,5", "10"],
      correta: 2,
      explicacao:
        "Faltavam 10 dias com 12 agentes: 120 agentes-dia. Com 8 agentes, são 15 dias. Somando os 5 iniciais: 20 dias.",
      explicacaoErradas:
        "“15” conta só os dias finais. “22,5” aplica a nova equipe ao serviço inteiro, e “27,5” ainda soma os 5 dias a esse valor. “10” repete o que faltava sem mudar a equipe.",
      pegadinha:
        "Parar em 15 dias. A pergunta é sobre o levantamento inteiro, e os 5 dias iniciais também contam.",
      conhecimento: "Agentes e dias são inversamente proporcionais quando o serviço é o mesmo.",
    },
    {
      topico: "Regra de três composta",
      subassunto: "Três grandezas com sentidos diferentes",
      dificuldade: 5,
      raciocinio: "Comparar cada grandeza com “dias”, uma de cada vez.",
      enunciado:
        "Oito máquinas, trabalhando 6 horas por dia, pintam 12 km de faixa em 5 dias. Quatro máquinas iguais, trabalhando 10 horas por dia, pintam 18 km de faixa em quantos dias?",
      alternativas: ["6", "6,25", "15", "9", "25"],
      correta: 3,
      explicacao:
        "Menos máquinas pedem mais dias: 8/4. Mais horas pedem menos dias: 6/10. Mais quilômetros pedem mais dias: 18/12. Logo, 5 · 2 · 0,6 · 1,5 = 9 dias.",
      explicacaoErradas:
        "“6,25” trata tudo como direto. “15” ignora as horas, e “6” ignora os quilômetros. “25” inverte a fração das horas.",
      pegadinha:
        "Montar todas as frações na mesma direção. Máquinas e horas são inversas a dias.",
      conhecimento: "Na composta, compare cada grandeza isoladamente com a que se procura.",
    },
    {
      topico: "Regra de três composta",
      subassunto: "Consumo de uma frota",
      dificuldade: 4,
      raciocinio: "Todas as grandezas são diretas em relação ao consumo.",
      enunciado:
        "Doze viaturas, rodando 10 horas por dia, consomem 1.800 litros em 5 dias. Com três viaturas a menos, rodando 12 horas por dia durante 8 dias, no mesmo ritmo, o consumo, em litros, será de",
      alternativas: ["2.592", "1.620", "2.160", "3.456", "4.320"],
      correta: 0,
      explicacao: "1.800 · (9/12) · (12/10) · (8/5) = 1.800 · 0,75 · 1,2 · 1,6 = 2.592 litros.",
      explicacaoErradas:
        "“3.456” não tira as viaturas. “4.320” soma três viaturas, em vez de tirar. “2.160” ignora as horas por dia, e “1.620” ignora os dias.",
      pegadinha:
        "Usar 3 viaturas no cálculo. O enunciado diz “três a menos”, ou seja, nove viaturas.",
      conhecimento: "Se todas as grandezas são diretas, basta multiplicar pelas razões novas sobre as antigas.",
    },
    {
      topico: "Grandezas proporcionais",
      subassunto: "Reconhecer a relação inversa",
      dificuldade: 4,
      raciocinio: "Dobrar uma grandeza e ver o que acontece com a outra.",
      enunciado: "Assinale o par de grandezas inversamente proporcionais.",
      alternativas: [
        "A distância percorrida e o tempo gasto, com velocidade constante.",
        "O lado de um quadrado e a área desse mesmo quadrado.",
        "A idade de um condutor e a quantidade de multas dele.",
        "A velocidade média e o tempo gasto, em um trecho fixo.",
        "A quantidade de agentes e os autos lavrados por dia, em igual ritmo.",
      ],
      correta: 3,
      explicacao:
        "Em um trecho fixo, dobrar a velocidade reduz o tempo à metade. O produto da velocidade pelo tempo é a distância, que não muda.",
      explicacaoErradas:
        "Distância e tempo são diretos, assim como agentes e autos lavrados. Lado e área têm relação quadrática, e não proporcional. Idade e multas não têm relação fixa.",
      pegadinha:
        "Marcar qualquer relação em que uma coisa cresce e a outra muda. A inversa exige que o produto seja constante.",
      conhecimento: "Inversamente proporcionais: x · y é constante.",
    },
    {
      topico: "Regra de três simples",
      subassunto: "Tempo em horas e minutos",
      dificuldade: 5,
      raciocinio: "Converter o tempo para minutos e usar a relação inversa.",
      enunciado:
        "A 80 km/h, um comboio faz um percurso em 3 h 15 min. Mantendo sempre 100 km/h, o mesmo percurso levaria",
      alternativas: ["2 h 26 min 15 s", "2 h 31 min 12 s", "2 h 36 min", "2 h 52 min", "4 h 3 min 45 s"],
      correta: 2,
      explicacao: "3 h 15 min = 195 min. Pela relação inversa: 195 · 80 ÷ 100 = 156 min = 2 h 36 min.",
      explicacaoErradas:
        "“2 h 52 min” e “2 h 31 min 12 s” tratam 3 h 15 min como 3,15 horas. “2 h 26 min 15 s” corta 25% do tempo, porque a velocidade subiu 25%. “4 h 3 min 45 s” usa a relação direta.",
      pegadinha:
        "Achar que 25% a mais de velocidade tira 25% do tempo. O tempo cai 20%, porque 80/100 = 0,8.",
      conhecimento: "Em cálculos de tempo, passe tudo para minutos ou use frações de hora: 15 min = 0,25 h.",
    },
    {
      topico: "Regra de três composta",
      subassunto: "Ritmo individual",
      dificuldade: 5,
      raciocinio: "Achar o ritmo de um fiscal e então escalar para o tempo pedido.",
      enunciado:
        "Cinco fiscais preenchem cinco autos em cinco minutos, no mesmo ritmo. Para preencher cem autos em cem minutos, o número de fiscais necessários é",
      alternativas: ["1", "20", "25", "100", "5"],
      correta: 4,
      explicacao:
        "Cada fiscal preenche 1 auto em 5 minutos, ou seja, 20 autos em 100 minutos. Para 100 autos, são 100 ÷ 20 = 5 fiscais.",
      explicacaoErradas:
        "“100” acompanha os números do enunciado. “20” é a produção de cada fiscal. “1” supõe que um fiscal faz um auto por minuto, e “25” multiplica 5 por 5.",
      pegadinha:
        "Achar que cinco fiscais fazem um auto por minuto cada um. Juntos, eles fazem um por minuto.",
      conhecimento: "Quando autos e tempo crescem na mesma razão, a equipe não muda.",
    },
  ],
};

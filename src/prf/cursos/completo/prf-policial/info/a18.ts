import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-18",
  resumo: {
    ideia:
      "Inteligência artificial (IA) é a área da computação que faz máquinas realizarem tarefas que antes só uma pessoa conseguia: entender texto e fala, reconhecer imagens, aprender com exemplos, decidir e criar conteúdo. A aula mostra a história, os tipos de IA, o aprendizado de máquina e suas medidas de acerto, os riscos e a ética, a IA generativa, as redes neurais, os modelos de linguagem, os agentes, as ferramentas mais conhecidas e a engenharia de prompt. Estude um bloco por vez. São 32 blocos: O que é IA; Raízes e Teste de Turing; Linha do tempo; Áreas e subcampos; Hierarquia e paradigmas; Ontologia; Onde a IA é usada; IA forte × IA fraca; ANI, AGI e ASI; Aprendizado de máquina; Supervisionado: classificação; Supervisionado: regressão; Medir acertos da classificação; Erro da regressão e viés × variância; Não supervisionado; Aprendizado por reforço; Riscos e ética; Tipos de viés; Ferramentas éticas e supervisão humana; IA Responsável × IA Explicável; IA generativa; Ciclo de vida da IA generativa; Generativos × discriminativos; Redes neurais; GAN, VAE e difusão; Modelos de linguagem (LLMs); Agentes de IA; Tipos de agentes; Ferramentas de IA; Engenharia de prompt; RAG; Pegadinhas de prova.",
    itens: [
      {
        parte: "1. O que é IA",
        termo: "Inteligência artificial (IA)",
        faz: "Ramo da ciência da computação que cria sistemas capazes de imitar processos da inteligência humana: aprender (guardar informações e as regras para usá-las), raciocinar (usar essas regras para chegar a uma conclusão) e se corrigir sozinho quando erra.",
        pista: "IA = máquina fazendo tarefa que normalmente exigiria inteligência humana.",
      },
      {
        termo: "Características da IA",
        faz: "Aprendizado (melhora com dados e experiência), adaptação (ajusta o comportamento a situações novas), autonomia (age sem alguém mandando a cada passo), raciocínio (tira conclusões) e interação (conversa em linguagem natural, entende imagens e sinais de sensores).",
      },
      {
        termo: "Problemas, não só exercícios",
        faz: "Exercício tem fórmula fixa e resposta já conhecida; problema é aberto e imprevisível. A IA ganha valor justamente quando resolve problemas, situações em que não dá para escrever todas as regras de antemão.",
      },
      {
        termo: "Área interdisciplinar",
        faz: "A IA junta várias ciências: computação, matemática e estatística, lógica, linguística, psicologia, neurociência e filosofia. Por isso as bancas dizem que ela é marcada pela interdisciplinaridade.",
      },
      {
        termo: "Nem toda IA aprende ou age sozinha",
        faz: "A IA é um campo amplo. Há sistemas de IA baseados só em regras escritas por pessoas, que não aprendem com dados nem agem de forma autônoma. Também nem toda IA tenta imitar o ser humano.",
        pista: "Item que diz 'todo sistema de IA aprende e age de forma autônoma' está errado.",
      },
      {
        termo: "Percepção × ação",
        faz: "Percepção é captar e interpretar o que vem do ambiente (câmera, microfone, sensores, dados). Mudar o ambiente é ação, feita pelos atuadores (motor, braço robótico, envio de comando). Não confunda as duas.",
      },
      {
        termo: "Autonomia",
        faz: "Capacidade de decidir e agir sem que uma pessoa intervenha o tempo todo. Acumular conhecimento é outra coisa (é aprendizado e memória).",
      },
      {
        parte: "2. Raízes e Teste de Turing",
        termo: "Raízes antigas na lógica",
        faz: "A ideia de raciocinar com regras vem da lógica clássica: o silogismo (duas afirmações levam a uma conclusão, como 'todo metal conduz eletricidade; o cobre é metal; logo, o cobre conduz eletricidade'). Depois vieram o algoritmo (passos ordenados para resolver um problema), a álgebra booleana no século XIX (verdadeiro/falso, 1/0) e a computação no século XX.",
      },
      {
        termo: "Máquina de Turing (1936)",
        faz: "Modelo teórico de uma máquina que lê e escreve símbolos numa fita seguindo regras. Mostrou o que um computador consegue calcular e serviu de base para a computação moderna.",
      },
      {
        termo: "Teste de Turing (1950)",
        faz: "Proposto num artigo que perguntava 'máquinas podem pensar?'. Uma pessoa conversa por escrito, sem ver quem responde. Se ela não consegue dizer se do outro lado está uma pessoa ou um computador, a máquina passa no teste.",
        pista: "Teste de Turing = conversa escrita; a máquina passa se não der para distingui-la de um humano.",
      },
      {
        termo: "O que a máquina precisa para passar no Teste de Turing",
        faz: "Quatro capacidades: processamento de linguagem natural (conversar num idioma humano), representação de conhecimento (guardar o que sabe ou ouve), raciocínio automatizado (usar o que guardou para responder e tirar conclusões novas) e aprendizado de máquina (se adaptar e achar padrões).",
      },
      {
        termo: "Teste de Turing Total",
        faz: "Versão ampliada que inclui vídeo e a troca de objetos físicos. Além das quatro capacidades, a máquina precisa de visão computacional (perceber objetos) e de robótica (pegar objetos e se movimentar).",
        pista: "Total = as 4 do teste comum + visão computacional + robótica.",
      },
      {
        parte: "3. Linha do tempo",
        termo: "1956: nasce o nome 'Inteligência Artificial'",
        faz: "O termo foi criado numa conferência acadêmica de pesquisadores em 1956, considerada o marco de nascimento da IA como área de estudo.",
      },
      {
        termo: "Anos 1950 e 1960: primeiros programas",
        faz: "Surgem programas que provavam teoremas de lógica e jogavam damas. Em 1966, o ELIZA simulava uma conversa (como um terapeuta) usando apenas regras de troca de palavras, sem entender nada.",
      },
      {
        termo: "Anos 1970: inverno da IA",
        faz: "As promessas não se cumpriram, os computadores eram lentos e caros, e o dinheiro para pesquisa diminuiu. O período ficou conhecido como 'inverno da IA'.",
      },
      {
        termo: "Anos 1980: sistemas especialistas",
        faz: "Programas com regras do tipo 'se... então' escritas a partir do saber de especialistas humanos (por exemplo, o MYCIN, que ajudava a diagnosticar infecções e indicar antibióticos). Limite: todo o conhecimento precisava ser escrito à mão e o sistema não aprendia sozinho.",
      },
      {
        termo: "Anos 1990 e 2000: aprendizado de máquina",
        faz: "Em vez de escrever regras, os sistemas passam a aprender padrões a partir de dados. Em 1997, um computador venceu o campeão mundial de xadrez, marco de IA para uma tarefa específica.",
      },
      {
        termo: "Anos 2010: aprendizado profundo (deep learning)",
        faz: "Redes neurais com muitas camadas, mais dados e placas de vídeo (GPUs) mais potentes fazem a IA dar um salto no reconhecimento de imagens e de fala. Em 2012, uma rede profunda venceu com folga uma grande competição de reconhecimento de imagens.",
      },
      {
        termo: "2017 em diante: Transformer e IA generativa",
        faz: "Em 2017 surge a arquitetura Transformer, base dos modelos de linguagem atuais. Em 2018 aparecem os modelos GPT (Generative Pre-trained Transformer = transformador generativo pré-treinado). Em 2022 o ChatGPT é lançado ao público e populariza a IA generativa.",
      },
      {
        termo: "Por que a IA explodiu agora",
        faz: "Junção de fatores: muito mais dados de treino, computadores e GPUs mais fortes, o ajuste com avaliação humana (RLHF) e interfaces fáceis de usar, que levaram a ferramenta a qualquer pessoa.",
        pista: "A IA já era usada há décadas (por exemplo, leitura automática de cheques e de endereços em cartas); o destaque recente veio com os modelos generativos.",
      },
      {
        parte: "4. Áreas e subcampos",
        termo: "Áreas clássicas da IA",
        faz: "Percepção (visão, fala, escrita, olfato e tato), linguagem natural (compreensão, geração e tradução), raciocínio do senso comum, representação do conhecimento, matemática (provar teoremas), sistemas especialistas, robôs e jogos.",
      },
      {
        termo: "Processamento de linguagem natural (PLN ou NLP)",
        faz: "Faz o computador entender e produzir a língua humana. Exemplos: tradução automática, análise de sentimento de comentários, corretor de texto, ditado por voz, reconhecimento de fala e chatbots.",
      },
      {
        termo: "Geração de linguagem natural (NLG)",
        faz: "Parte do PLN que produz texto coerente e fluente, imitando o jeito humano de escrever (vocabulário, gramática e estilo), a partir de dados ou de um comando.",
      },
      {
        termo: "Reconhecimento de voz",
        faz: "Transforma fala em texto. Não é uma cópia direta do som: o sistema usa modelos (acústicos, de linguagem ou redes neurais) para ligar o áudio a sons da língua e a palavras, e só então escreve o texto.",
      },
      {
        termo: "Visão computacional",
        faz: "Faz o computador identificar e interpretar imagens e vídeos: reconhecer objetos e rostos, ler placas de veículos, acompanhar movimento e analisar cenas. Usada em segurança, trânsito e veículos autônomos.",
      },
      {
        termo: "Robótica",
        faz: "Une IA a máquinas físicas que percebem o ambiente e se movem ou manipulam objetos (robôs industriais, drones, carros autônomos).",
      },
      {
        termo: "Aprendizado de máquina, redes neurais e IA generativa",
        faz: "Aprendizado de máquina: algoritmos que melhoram com a experiência usando estatística. Redes neurais: modelos inspirados nas ligações entre neurônios do cérebro; com muitas camadas viram deep learning. IA generativa: cria conteúdo novo (texto, imagem, som, código), por exemplo com GANs.",
      },
      {
        termo: "Computação cognitiva",
        faz: "Subcampo da IA que tenta simular capacidades humanas de alto nível, como raciocinar, compreender e tomar decisões, chegando perto do julgamento humano.",
      },
      {
        parte: "5. Hierarquia e paradigmas",
        termo: "Hierarquia: IA > ML > DL > generativa",
        faz: "A IA é a área maior. Dentro dela está o aprendizado de máquina (machine learning, ML). Dentro do ML está o aprendizado profundo (deep learning, DL), com redes neurais de muitas camadas. A IA generativa moderna é construída sobre o deep learning.",
        pista: "Aprendizado de máquina é subárea da IA, e não o contrário.",
      },
      {
        termo: "Machine Learning × Deep Learning",
        faz: "ML: aprende com dados, mas muitas vezes uma pessoa escolhe quais características o modelo deve olhar. DL: usa redes neurais com várias camadas que descobrem sozinhas as características em dados complexos (imagem, som, texto); precisa de muito mais dados e poder de computação.",
      },
      {
        termo: "IA simbólica (clássica)",
        faz: "Representa a inteligência com símbolos, regras explícitas e lógica ('se acontecer A, então faça B'). Funciona bem em ambientes com regras claras e objetivos definidos, como os sistemas especialistas.",
      },
      {
        termo: "IA conexionista",
        faz: "Representa a inteligência com uma rede de unidades simples ligadas entre si, parecidas com neurônios, que aprendem ajustando as ligações. Deu origem às redes neurais artificiais.",
        pista: "Simbólica = regras e lógica. Conexionista = redes de 'neurônios'.",
      },
      {
        parte: "6. Ontologia",
        termo: "Ontologia",
        faz: "Representação formal e organizada do conhecimento de um assunto (domínio): quais são os conceitos, as categorias, as propriedades e como eles se relacionam. Dá um significado comum que pessoas e máquinas compartilham.",
        pista: "Ontologia = mapa formal de conceitos e relações de um domínio.",
      },
      {
        termo: "Exemplo de ontologia",
        faz: "Num domínio de fiscalização: 'Veículo' tem as propriedades placa e categoria; 'Condutor' conduz 'Veículo'; 'Infração' é cometida por 'Condutor' e gera 'Auto de infração'. A máquina passa a saber o que cada coisa é e como se liga às outras.",
      },
      {
        termo: "Para que serve",
        faz: "Permite que o computador faça inferências (deduza fatos novos a partir das relações) e que sistemas diferentes troquem informação entendendo a mesma coisa (interoperabilidade).",
      },
      {
        termo: "Formal × gráfica",
        faz: "A representação formal usa linguagens próprias que a máquina processa (como RDF e OWL). A representação gráfica (desenhos de conceitos e setas) facilita a leitura por pessoas.",
      },
      {
        termo: "Ontologia × sistema especialista",
        faz: "Sistema especialista usa regras de especialistas para resolver problemas e dar recomendações. Ontologia descreve conceitos, propriedades e relações de um domínio; ela organiza o conhecimento, não é o motor de regras.",
        pista: "Item que descreve regras 'se... então' de especialista chamando isso de ontologia está errado.",
      },
      {
        parte: "7. Onde a IA é usada",
        termo: "Usos do dia a dia",
        faz: "Filtro de spam no e-mail, recomendação de filmes, músicas e produtos, assistentes de voz, chatbots de atendimento, tradução automática, corretor de texto e reconhecimento facial para desbloquear o celular.",
      },
      {
        termo: "Usos em serviço público e segurança",
        faz: "Leitura automática de placas em rodovias, análise de imagens de câmeras, detecção de fraudes em pagamentos, triagem de documentos, apoio a diagnósticos médicos e previsão de demanda.",
      },
      {
        termo: "Análise de dados",
        faz: "A IA acha padrões, encontra anomalias (comportamentos fora do comum, como uma compra estranha no cartão) e prevê tendências, ajudando a gestão a decidir.",
      },
      {
        termo: "Moderação de conteúdo",
        faz: "A IA pode identificar e frear a divulgação de notícias falsas e conteúdos nocivos nas plataformas, mas ainda precisa de supervisão humana. Na checagem de fatos, ela ajuda e não substitui totalmente as pessoas.",
      },
      {
        termo: "Sistemas embarcados e campo",
        faz: "Aparelhos com IA embutida (como sensores numa lavoura) coletam e guardam dados, interpretam padrões e apoiam ou automatizam decisões, por exemplo ligar a irrigação.",
      },
      {
        termo: "Busca na internet",
        faz: "Os buscadores usam aprendizado de máquina para ordenar os resultados e recomendar páginas, aprendendo com as buscas e os cliques anteriores.",
      },
      {
        termo: "Inclusão digital",
        faz: "A IA pode ampliar a inclusão ao adaptar telas, ler textos em voz alta, legendar vídeos e facilitar o acesso para pessoas com deficiência. Ela não garante sozinha segurança e privacidade: há risco de vazamento, viés e uso indevido de dados.",
      },
      {
        parte: "8. IA forte × IA fraca",
        termo: "IA fraca (estreita)",
        faz: "Feita para uma tarefa específica ou um conjunto limitado de tarefas, sem consciência nem compreensão real. Apenas simula inteligência, achando padrões nos dados em que foi treinada. É a única que existe hoje.",
        pista: "Chatbots, ChatGPT, assistentes de voz, tradutores, reconhecimento facial, filtro de spam e recomendação = IA fraca.",
      },
      {
        termo: "Como a IA fraca funciona",
        faz: "Aprende com uma base de dados limitada, não transfere o que aprendeu para áreas diferentes, decide com base em regras e dados e responde por padrões de probabilidade. Pode até superar pessoas numa tarefa bem delimitada (reconhecer padrões), mas criatividade e contexto amplo continuam difíceis para ela.",
      },
      {
        termo: "IA forte (geral)",
        faz: "IA hipotética que teria uma mente: entenderia de verdade o que acontece, raciocinaria de forma geral como um ser humano, levaria o que aprendeu de um assunto para outro e poderia ter consciência, emoções e criatividade. Ainda não existe.",
        pista: "O ChatGPT parece esperto, mas é IA fraca: não tem consciência.",
      },
      {
        termo: "Riscos de cada uma",
        faz: "IA fraca: viés, manipulação e falta de transparência. IA forte: perda de controle e dilemas morais, já que ela poderia agir com vontade própria.",
      },
      {
        termo: "Classificação pela natureza",
        faz: "Forte × fraca olha a natureza da inteligência: tem mente e consciência (forte) ou só simula e acha padrões (fraca).",
      },
      {
        termo: "Classificação pela funcionalidade",
        faz: "IA de uso estreito (ferramenta feita para um problema certo, como jogar xadrez ou ler caracteres, num universo de regras conhecidas) × IA de uso geral (método que serviria para problemas de todo tipo, mesmo grandes e difíceis).",
      },
      {
        parte: "9. ANI, AGI e ASI",
        termo: "ANI (inteligência artificial estreita)",
        faz: "Faz tarefas específicas. Corresponde à IA fraca e é o que existe hoje.",
      },
      {
        termo: "AGI (inteligência artificial geral)",
        faz: "Teria capacidade geral parecida com a humana, aplicável a qualquer área e problema. Corresponde à IA forte. É hipotética.",
      },
      {
        termo: "ASI (superinteligência artificial)",
        faz: "Superaria o ser humano em praticamente tudo: ciência, criatividade, decisões e habilidades sociais. Poderia evoluir sozinha e fugir do controle humano. É hipotética e levanta debates éticos sérios.",
        pista: "Escala por amplitude: ANI (estreita, existe) → AGI (igual ao humano) → ASI (acima do humano).",
      },
      {
        parte: "10. Aprendizado de máquina",
        termo: "Aprendizado de máquina (machine learning)",
        faz: "Criação e uso de modelos que aprendem a partir dos dados. Em vez de o programador escrever cada regra, o algoritmo descobre sozinho os padrões nos exemplos e passa a fazer previsões ou tomar decisões sobre casos novos.",
        pista: "ML = aprender com dados, sem regra escrita à mão para cada caso.",
      },
      {
        termo: "Dedução × inferência probabilística",
        faz: "Dedução tira uma conclusão certa a partir de regras fixas. O aprendizado de máquina trabalha com inferência probabilística: a partir dos dados, estima o resultado mais provável (por exemplo, 92% de chance de ser spam).",
      },
      {
        termo: "Algoritmo × modelo",
        faz: "O algoritmo é o método de aprendizagem. O modelo é o resultado do treino: a relação (muitas vezes de probabilidade) entre as variáveis que o algoritmo encontrou nos dados.",
      },
      {
        termo: "Features (características)",
        faz: "São as entradas do modelo, os atributos de cada exemplo. Num modelo que prevê acidente numa rodovia, podem ser horário, chuva, tipo de pista e velocidade média.",
      },
      {
        termo: "Treino e teste",
        faz: "O modelo aprende com um conjunto de dados de treino e depois é avaliado com dados que ele não viu (teste), para saber se consegue generalizar. O treinamento é a etapa que inicia o processo de classificação.",
      },
      {
        termo: "Os três tipos de aprendizado",
        faz: "Supervisionado (dados com rótulo: classificação e regressão), não supervisionado (dados sem rótulo: agrupamento) e por reforço (recompensa e punição).",
        pista: "'Aprendizado estruturado' e 'aprendizado não estruturado' não são tipos de aprendizado de máquina.",
      },
      {
        parte: "11. Supervisionado: classificação",
        termo: "Aprendizado supervisionado",
        faz: "Treina o modelo com dados rotulados, isto é, cada exemplo já vem com a resposta certa. É como se um supervisor conhecesse o resultado e guiasse o modelo, que ajusta seus parâmetros até ligar bem as entradas às saídas. Depois ele prevê a resposta de casos novos.",
      },
      {
        termo: "Classificação",
        faz: "Tarefa supervisionada que prevê uma categoria (rótulo). Exemplos: e-mail é spam ou não; transação é fraude ou não; imagem mostra caminhão, carro ou moto.",
      },
      {
        termo: "Binária × multiclasse",
        faz: "Binária: só duas classes (sim ou não, fraude ou normal). Multiclasse: três ou mais classes (carro, moto, caminhão, ônibus).",
      },
      {
        termo: "Variável qualitativa (categórica)",
        faz: "Expressa uma qualidade. Nominal: categorias sem ordem (cor do veículo, estado civil). Ordinal: categorias com ordem, mas sem distância medida entre elas (escolaridade fundamental, médio, superior; satisfação ruim, média, boa).",
      },
      {
        termo: "Variável quantitativa (numérica)",
        faz: "Expressa um número. Discreta: valores inteiros que se contam (número de eixos, de multas, de filhos). Contínua: valores com casas decimais numa faixa (peso, velocidade, altura, renda).",
        pista: "Saída qualitativa → classificação. Saída numérica → regressão.",
      },
      {
        parte: "12. Supervisionado: regressão",
        termo: "Regressão",
        faz: "Tarefa supervisionada que prevê um valor numérico. Exemplos: preço de um imóvel, tempo de viagem num trecho, quantidade de acidentes no mês.",
      },
      {
        termo: "Variável independente",
        faz: "É a entrada usada para prever (o x). Outros nomes: variável explicativa, preditora, input ou feature.",
      },
      {
        termo: "Variável dependente",
        faz: "É o que se quer prever (o y). Outros nomes: variável resposta, alvo, meta, output ou target.",
        pista: "O alvo (target) é a variável dependente. Item que chama o atributo previsto de 'variável independente' está errado.",
      },
      {
        termo: "Modelo como função y = f(x)",
        faz: "Uma função liga cada entrada x a uma única saída y. Treinar um modelo supervisionado é achar a função f que melhor se ajusta aos dados observados, para prever y a partir de x.",
      },
      {
        termo: "Regressão constante (grau 0)",
        faz: "A saída é sempre a mesma, qualquer que seja a entrada: y = c. Exemplo próprio: uma tarifa fixa cobrada de todo veículo, não importa a distância.",
      },
      {
        termo: "Regressão linear (grau 1)",
        faz: "Os dados crescem ou caem em linha reta: y = ax + b. Exemplo: quanto mais quilômetros rodados, maior o gasto de combustível, numa proporção constante.",
      },
      {
        termo: "Regressão polinomial (grau 2, 3...)",
        faz: "Os dados formam uma curva. Grau 2: y = ax² + bx + c (sobe e depois desce, ou o contrário). Grau 3 permite curvas com mais mudanças de direção.",
      },
      {
        termo: "Treino por ajuste de pesos",
        faz: "No treino, o modelo ajusta repetidas vezes seus pesos (parâmetros) para diminuir o erro, usando técnicas de otimização como o gradiente. O objetivo é chegar ao menor erro possível (mínimo global), evitando ficar preso num mínimo local.",
      },
      {
        parte: "13. Medir acertos da classificação",
        termo: "Matriz de confusão",
        faz: "Tabela que compara o que o modelo previu com o que era de verdade. Mostra a frequência de acertos e de erros de cada classe e é a base das medidas de desempenho de um classificador.",
      },
      {
        termo: "As quatro casas da matriz",
        faz: "Verdadeiro positivo (VP): previu positivo e era positivo. Verdadeiro negativo (VN): previu negativo e era negativo. Falso positivo (FP): previu positivo, mas era negativo (alarme falso). Falso negativo (FN): previu negativo, mas era positivo (caso que escapou).",
        pista: "A primeira palavra diz se o modelo acertou (verdadeiro) ou errou (falso); a segunda diz o que ele previu.",
      },
      {
        termo: "Acurácia (exatidão)",
        faz: "Quanto o modelo acertou no total: (VP + VN) ÷ total de casos.",
      },
      {
        termo: "Precisão",
        faz: "Dos casos que o modelo chamou de positivos, quantos eram mesmo positivos: VP ÷ (VP + FP). Importa quando o alarme falso custa caro.",
      },
      {
        termo: "Revocação (recall ou sensibilidade)",
        faz: "Dos casos que eram positivos de verdade, quantos o modelo encontrou: VP ÷ (VP + FN). Importa quando deixar passar um caso é grave.",
      },
      {
        termo: "Especificidade e F1",
        faz: "Especificidade: dos negativos de verdade, quantos o modelo acertou como negativos: VN ÷ (VN + FP). F1: média harmônica entre precisão e revocação, um resumo das duas num número só.",
      },
      {
        termo: "Exemplo de cálculo",
        faz: "Um modelo analisa 100 veículos para apontar carga irregular: VP = 30, FN = 10, FP = 20, VN = 40. Acurácia = (30 + 40) ÷ 100 = 70%. Precisão = 30 ÷ 50 = 60%. Revocação = 30 ÷ 40 = 75%. Especificidade = 40 ÷ 60 ≈ 66,7%.",
        pista: "Na prova, some primeiro a diagonal dos acertos (VP + VN) e divida pelo total.",
      },
      {
        parte: "14. Erro da regressão e viés × variância",
        termo: "Medidas de erro da regressão",
        faz: "Erro absoluto médio (MAE): média das diferenças, sem sinal, entre o previsto e o real. Erro quadrático médio (EQM ou MSE): média dos erros elevados ao quadrado, pune mais os erros grandes. Raiz do erro quadrático médio (RMSE): raiz do EQM, volta à mesma unidade do dado.",
      },
      {
        termo: "Coeficiente de determinação (R²)",
        faz: "Mostra quanto da variação do resultado o modelo consegue explicar. Vai de 0 a 1: quanto mais perto de 1, melhor o ajuste.",
        pista: "MAE, EQM e RMSE: quanto menor, melhor. R²: quanto maior, melhor.",
      },
      {
        termo: "Viés (bias) do modelo",
        faz: "O quanto o modelo se afasta da realidade por ser simples demais. Exemplo: usar uma reta para algo que claramente é uma curva.",
      },
      {
        termo: "Variância do modelo",
        faz: "O quanto o modelo muda quando é treinado com outros conjuntos de dados. Variância alta = modelo instável, que depende demais dos exemplos que viu.",
      },
      {
        termo: "Underfitting (subajuste)",
        faz: "Modelo simples demais, que não pega nem os padrões do treino. Vai mal no treino e no teste. Viés alto e variância baixa; mesmo com mais dados, quase não melhora.",
      },
      {
        termo: "Overfitting (sobreajuste)",
        faz: "Modelo que decora o treino, inclusive o ruído (variações por acaso). Vai muito bem no treino e mal em dados novos. Viés baixo e variância alta: memoriza em vez de aprender o padrão geral.",
        pista: "Underfitting = não aprendeu. Overfitting = decorou e não generaliza.",
      },
      {
        termo: "Generalização",
        faz: "Capacidade de acertar em dados novos, que o modelo nunca viu. É o objetivo do treino: o equilíbrio entre viés e variância.",
      },
      {
        parte: "15. Não supervisionado",
        termo: "Aprendizado não supervisionado",
        faz: "Trabalha com dados sem rótulo, sem resposta certa dada. O algoritmo explora os dados sozinho e descobre padrões escondidos, sem intervenção humana para ensinar o resultado.",
      },
      {
        termo: "Agrupamento (clusterização)",
        faz: "Abordagem mais comum do não supervisionado. Junta em grupos os itens mais parecidos entre si e diferentes dos outros grupos. Começa com suposições e repete cálculos para melhorar os grupos. Exemplo: separar motoristas em perfis de comportamento sem dizer antes quais são os perfis.",
      },
      {
        termo: "Como medir a semelhança",
        faz: "Por medidas de distância ou de semelhança, como a distância euclidiana (linha reta entre dois pontos), a distância de Manhattan (andando só por linhas e colunas, como quarteirões) e a semelhança do cosseno (ângulo entre dois vetores).",
      },
      {
        termo: "Outras tarefas do não supervisionado",
        faz: "Detectar anomalias e outliers (casos muito diferentes do padrão da amostra), encontrar regras de associação (quem compra A também compra B) e reduzir a dimensionalidade (resumir muitas variáveis em poucas).",
      },
      {
        termo: "Vantagem",
        faz: "Dispensa o trabalho caro de rotular os dados à mão. Por isso tem papel central no pré-treino dos grandes modelos de linguagem, que leem enormes volumes de texto sem rótulo.",
      },
      {
        parte: "16. Aprendizado por reforço",
        termo: "Aprendizado por reforço",
        faz: "Um agente aprende por tentativa e erro, interagindo com um ambiente. Cada ação recebe recompensa (se foi boa) ou punição (se foi ruim). Com o tempo, ele descobre a melhor forma de agir.",
      },
      {
        termo: "Política e retorno acumulado",
        faz: "A política é a regra que diz qual ação tomar em cada situação. O agente ajusta a política para conseguir a maior soma de recompensas ao longo do tempo, e não apenas no próximo passo.",
      },
      {
        termo: "Onde é usado",
        faz: "Jogos, robôs que aprendem a andar, controle de sistemas (semáforos inteligentes, por exemplo) e ajuste do comportamento de modelos generativos.",
      },
      {
        termo: "Reforço não usa rótulos",
        faz: "O reforço trata de decisões em sequência guiadas por recompensa, sem dados rotulados prévios. Classificar com dados rotulados é tarefa do aprendizado supervisionado.",
        pista: "Item que liga 'classificação supervisionada' ao aprendizado por reforço está errado.",
      },
      {
        termo: "RLHF (reforço com avaliação humana)",
        faz: "Aprendizado por reforço com feedback humano: pessoas avaliam várias respostas do modelo por clareza, utilidade e segurança, e essa nota vira recompensa. Assim o modelo aprende a responder de forma mais útil, a recusar pedidos impróprios e a manter o tom adequado.",
      },
      {
        parte: "17. Riscos e ética",
        termo: "Ética e responsabilidade",
        faz: "Usar IA não é só questão de tecnologia. O uso deve gerar valor social, com equidade, responsabilização, transparência, segurança e privacidade. A IA não é neutra: pode repetir e aumentar injustiças.",
      },
      {
        termo: "Princípios FAT",
        faz: "Fairness (justiça ou equidade: tratar grupos sem discriminação), Accountability (responsabilização ou prestação de contas: alguém responde pelas decisões) e Transparency (transparência: dá para entender e verificar como o sistema funciona).",
        pista: "FAT = Fairness, Accountability, Transparency.",
      },
      {
        termo: "Desinformação e deepfakes",
        faz: "A IA gera textos, áudios e vídeos falsos muito realistas (deepfakes), que podem enganar o público, prejudicar pessoas e confundir eleições. Respostas: marca d'água digital no conteúdo gerado, educação midiática, regras legais e checagem de fatos.",
      },
      {
        termo: "Direitos autorais",
        faz: "Modelos são treinados com obras protegidas (textos, imagens, músicas) e podem gerar algo muito parecido, o que lembra plágio. A lei parte da ideia de autoria humana, então a obra feita só por IA gera dúvidas. Respostas: licenciar o uso das obras, permitir ao autor ficar de fora do treino (opt-out) e rastrear a origem do conteúdo.",
      },
      {
        termo: "Alucinações",
        faz: "O modelo inventa fatos, números, leis ou referências e os apresenta com total confiança. Isso acontece porque ele apenas prevê a próxima palavra mais provável, sem checar a verdade. O risco continua mesmo quando a ferramenta pesquisa na internet.",
        pista: "Sempre confira na fonte oficial o que a IA disser sobre lei ou número.",
      },
      {
        termo: "Desatualização",
        faz: "O modelo só conhece o que existia até a data do treino. Fatos posteriores podem sair errados ou faltar.",
      },
      {
        termo: "Dados de treino não garantem verdade",
        faz: "Os dados vêm de fontes variadas, com erros e preconceitos. Por isso modelos generativos podem alucinar, repetir vieses e errar. Nem fonte confiável torna a IA imparcial por padrão.",
      },
      {
        termo: "Dados sensíveis e LGPD",
        faz: "Inserir dados pessoais ou sigilosos numa IA pode expor pessoas e a organização. A LGPD exige base legal, como o consentimento livre, informado e claro; transparência sobre a finalidade, em especial nas decisões automatizadas; e prestação de contas por quem trata os dados. Voz e imagem também são dados pessoais.",
      },
      {
        parte: "18. Tipos de viés",
        termo: "Viés algorítmico (ideia geral)",
        faz: "Acontece quando a IA repete ou aumenta preconceitos que estavam nos dados ou no desenho do modelo, levando a decisões automáticas injustas ou discriminatórias. Um modelo pode funcionar bem para um grupo e mal para outro.",
      },
      {
        termo: "Viés de dados",
        faz: "Os dados de treino não representam a realidade. Exemplo: reconhecimento facial treinado quase só com rostos de um grupo erra mais com outros. Correção: dados mais variados e revisados.",
      },
      {
        termo: "Viés de amostragem",
        faz: "Alguns grupos aparecem demais e outros de menos na amostra. Exemplo: pesquisa feita só pela internet ignora quem não tem acesso. Correção: amostragem equilibrada.",
      },
      {
        termo: "Viés de rotulagem",
        faz: "Quem marca os dados à mão coloca o próprio preconceito nos rótulos. Correção: vários revisores e critérios claros.",
      },
      {
        termo: "Viés histórico",
        faz: "O modelo aprende com decisões passadas que já eram injustas e as repete. Exemplo: triagem de currículos que penalizava mulheres porque os contratados antigos eram quase todos homens. Correção: reequilibrar os dados e usar medidas de justiça.",
      },
      {
        termo: "Viés algorítmico (do modelo)",
        faz: "A forma do modelo ou o peso dado a certas variáveis aumenta uma distorção. Exemplo: dar peso enorme ao bairro de moradia numa análise de crédito. Correção: revisar parâmetros e pesos.",
      },
      {
        termo: "Viés de exclusão",
        faz: "Grupos ou situações ficam de fora do treino. Exemplo: assistente de voz que não entende sotaques regionais. Correção: ampliar a cobertura dos dados.",
      },
      {
        termo: "Viés de resposta",
        faz: "O modelo dá a resposta 'aceitável' ou genérica, que agrada, em vez da mais correta. Correção: revisar os comandos (prompts) e as respostas.",
      },
      {
        termo: "Viés de confirmação",
        faz: "O sistema reforça o que a pessoa já acredita e cria bolhas de informação, como a rede que só mostra o que você já curte. Correção: diversidade de fontes.",
      },
      {
        termo: "Viés de seleção",
        faz: "O critério usado para escolher os dados é tendencioso. Exemplo: avaliar um sistema só com os dias em que ele funcionou bem. Correção: testar com dados de fora da amostra.",
      },
      {
        termo: "Viés de interpretação (excesso de confiança)",
        faz: "A pessoa confia demais na resposta da máquina e não confere (overtrust). Correção: explicar como a IA decidiu e manter revisão humana.",
      },
      {
        parte: "19. Ferramentas éticas e supervisão humana",
        termo: "Painéis de explicabilidade (XAI)",
        faz: "Mostram quais fatores mais pesaram numa decisão da IA. Técnicas conhecidas: SHAP e LIME, que medem a contribuição de cada variável para o resultado.",
      },
      {
        termo: "Alertas de confiabilidade",
        faz: "Mostram o grau de certeza da resposta (por exemplo, 'confiança baixa'), avisando quando é preciso conferir.",
      },
      {
        termo: "Registros de auditoria (logs)",
        faz: "Guardam quem usou o sistema, quem revisou e quem aprovou cada decisão, permitindo cobrar responsabilidade depois.",
      },
      {
        termo: "Validação colaborativa e políticas de uso",
        faz: "Validação colaborativa: várias pessoas e áreas revisam os resultados. Políticas de uso responsável: regras internas sobre o que pode e o que não pode ser feito com IA na organização.",
      },
      {
        termo: "Human-in-the-loop × human-on-the-loop",
        faz: "Human-in-the-loop: a pessoa participa do processo e dá a palavra final em cada decisão. Human-on-the-loop: o sistema decide sozinho e a pessoa vigia o funcionamento, podendo intervir quando necessário.",
        pista: "In = humano dentro da decisão. On = humano supervisionando por cima.",
      },
      {
        termo: "Opacidade não é boa prática",
        faz: "Os princípios de governança valorizam transparência e explicabilidade. Um sistema opaco (caixa-preta) dificulta auditoria, responsabilização e a descoberta de vieses.",
        pista: "Item que trata a opacidade como prática padrão aceitável está errado.",
      },
      {
        parte: "20. IA Responsável × IA Explicável",
        termo: "IA Responsável (Responsible AI)",
        faz: "Garante que a IA seja criada, usada e mantida de forma ética, legal, segura, justa e transparente em todo o seu ciclo de vida. Atua antes do fato: desde o projeto do sistema.",
      },
      {
        termo: "IA Explicável (Explainable AI, XAI)",
        faz: "Capacidade de o sistema mostrar, de forma clara, quais fatores e caminhos levaram a um resultado. Atua depois do fato: explica a decisão já tomada, para que ela possa ser entendida e contestada.",
        pista: "Responsável = mais ampla, ética no ciclo todo (antes). Explicável = explica a decisão (depois).",
      },
      {
        termo: "Responsável não é o mesmo que explicável",
        faz: "Uma IA pode seguir princípios éticos e ainda ser uma caixa-preta difícil de explicar. A explicabilidade é um dos princípios da IA Responsável, não sinônimo dela.",
      },
      {
        termo: "Objetivos da IA Responsável",
        faz: "Ética e legalidade; transparência e explicabilidade (para que as pessoas possam entender e contestar decisões); equidade e inclusão; segurança e confiabilidade.",
      },
      {
        termo: "Princípios da IA Responsável",
        faz: "Imparcialidade (justiça e equidade), confiabilidade e proteção (robustez), privacidade e segurança, inclusão e diversidade, transparência (interpretabilidade e explicabilidade), responsabilização (accountability), legalidade e conformidade e IA benéfica (gerar bem para a sociedade, sem danos éticos, sociais e ambientais).",
        pista: "Desempenho (performance) não é princípio central da IA Responsável.",
      },
      {
        termo: "Transparência",
        faz: "As pessoas precisam saber que estão lidando com uma IA. A organização deve informar o que o sistema faz, seus limites e permitir rastrear como ele chegou ao resultado.",
      },
      {
        termo: "Interpretabilidade",
        faz: "Capacidade de entender a relação de causa e efeito dentro do modelo: por que tal entrada levou a tal previsão.",
      },
      {
        termo: "IA no Poder Judiciário",
        faz: "O Conselho Nacional de Justiça editou a Resolução 332/2020 sobre ética, transparência e governança no desenvolvimento e no uso de IA no Judiciário. O tema depois ganhou norma mais nova do próprio CNJ; o que a prova cobra é a ideia de ética, transparência e governança.",
      },
      {
        parte: "21. IA generativa",
        termo: "IA generativa",
        faz: "Tipo de IA que cria conteúdo novo (texto, imagem, áudio, vídeo, código e até dados sintéticos) a partir dos padrões que aprendeu no treino. O resultado é parecido com os exemplos, mas não é cópia deles.",
        pista: "Generativa cria. Discriminativa classifica.",
      },
      {
        termo: "Como ela gera",
        faz: "Aprende a distribuição de probabilidade dos dados (o que costuma vir junto com o quê) e sorteia amostras novas dentro dessa distribuição. Por isso produz conteúdo inédito e realista em grande escala, sem repetir literalmente o que viu.",
      },
      {
        termo: "Modelos de base (foundation models)",
        faz: "Modelos enormes, treinados com muitos dados para tarefas gerais, que depois podem ser ajustados para usos específicos (atendimento, resumo de processos, código).",
      },
      {
        termo: "Multimodalidade",
        faz: "Capacidade de trabalhar com vários tipos de dados de forma integrada: texto, imagem, áudio, vídeo e código. Exemplo: responder perguntas sobre uma foto ou criar uma imagem a partir de uma frase. O modelo unimodal lida com um tipo só.",
      },
      {
        termo: "Versatilidade",
        faz: "O mesmo modelo serve para muitas tarefas: escrever, resumir, traduzir, explicar, programar, criar imagens.",
      },
      {
        termo: "Como ela aprende",
        faz: "Não é baseada principalmente em aprendizado supervisionado. O pré-treino é auto-supervisionado ou não supervisionado (o modelo aprende sozinho com montanhas de dados sem rótulo); depois vêm ajustes supervisionados e por reforço com avaliação humana para alinhar o comportamento.",
        pista: "Item que diz que a IA generativa se baseia prioritariamente em aprendizado supervisionado está errado.",
      },
      {
        termo: "Não tem consciência",
        faz: "A IA generativa não pensa nem entende como um ser humano. Ela produz conteúdo a partir de padrões estatísticos, mas funciona como uma colaboradora criativa muito útil.",
      },
      {
        parte: "22. Ciclo de vida da IA generativa",
        termo: "1. Coleta e preparação dos dados",
        faz: "Reunir, limpar e organizar grandes volumes de dados (textos, imagens, áudios).",
      },
      {
        termo: "2. Treinamento",
        faz: "O modelo ajusta milhões ou bilhões de parâmetros (pesos) com base nos padrões estatísticos dos dados.",
      },
      {
        termo: "3. Ajuste fino (fine-tuning) e alinhamento",
        faz: "Calibra o modelo para tarefas específicas e para respostas mais úteis, seguras e coerentes (por exemplo, com RLHF).",
      },
      {
        termo: "4. Implantação e inferência",
        faz: "O modelo é colocado à disposição dos usuários. A inferência é o uso propriamente dito: o modelo recebe o pedido e gera o conteúdo.",
      },
      {
        termo: "5. Monitoramento",
        faz: "O modelo é acompanhado em uso real e é atualizado, corrigido ou treinado de novo quando necessário.",
        pista: "Ordem: dados → treino → ajuste fino → implantação/inferência → monitoramento.",
      },
      {
        parte: "23. Generativos × discriminativos",
        termo: "Modelos generativos",
        faz: "Aprendem como os dados são distribuídos, isto é, a probabilidade conjunta da entrada com a saída. Com isso conseguem gerar exemplos novos. Exemplos de técnicas: GAN, VAE, modelos de difusão e modelos de mistura gaussiana. Podem funcionar bem mesmo com poucos dados.",
      },
      {
        termo: "Modelos discriminativos",
        faz: "Aprendem só a fronteira entre as classes, isto é, a probabilidade da saída dada a entrada. Servem para classificar e prever rótulos. Exemplos: regressão logística, SVM (máquina de vetores de suporte), redes neurais supervisionadas comuns e o BERT (modelo de linguagem voltado a entender e classificar texto).",
      },
      {
        termo: "Usos típicos",
        faz: "Discriminativos: detectar spam, apoiar diagnóstico, reconhecer fala, classificar documentos. Generativos: criar textos, imagens, vozes e dados sintéticos.",
        pista: "Discriminativo separa (diz 'é isto ou aquilo'). Generativo cria (produz algo novo).",
      },
      {
        parte: "24. Redes neurais",
        termo: "Rede neural artificial",
        faz: "Modelo formado por camadas de 'neurônios' artificiais ligados entre si. Cada ligação tem um peso; no treino, os pesos são ajustados até a rede acertar. Camada de entrada recebe o dado, camadas ocultas processam e a camada de saída dá o resultado.",
      },
      {
        termo: "Feed-forward (MLP)",
        faz: "Rede mais simples: a informação anda num só sentido, da entrada para a saída. Aprende pela retropropagação do erro (backpropagation), que volta corrigindo os pesos. Usada em classificação e regressão.",
      },
      {
        termo: "Rede convolucional (CNN)",
        faz: "Feita para imagens. Usa filtros (convolução) que passam pela imagem procurando bordas, formas e texturas, e etapas de redução (pooling). Base da visão computacional, como ler placas e reconhecer rostos.",
      },
      {
        termo: "Rede recorrente (RNN)",
        faz: "Tem memória do que veio antes, por isso serve para sequências: texto, fala, tradução e séries no tempo. Variantes LSTM e GRU guardam melhor as informações de longo prazo.",
      },
      {
        termo: "Transformer",
        faz: "Arquitetura de 2017 que abandonou a recorrência e usa o mecanismo de atenção: cada palavra 'olha' para todas as outras da frase e dá mais peso às mais importantes para o sentido. Processa a sequência em paralelo, por isso treina rápido e entende contexto em textos longos. É a base do GPT e do BERT.",
        pista: "Transformer = atenção + processamento em paralelo.",
      },
      {
        termo: "Exemplo de atenção",
        faz: "Na frase 'o motorista entregou o documento porque ele estava vencido', a atenção ajuda o modelo a ligar 'ele' a 'documento', e não a 'motorista'.",
      },
      {
        parte: "25. GAN, VAE e difusão",
        termo: "GAN (rede generativa adversária)",
        faz: "Duas redes competem. A geradora cria dados falsos a partir de ruído aleatório; a discriminadora tenta distinguir o que é real (do treino) do que foi gerado. Uma tenta enganar e a outra tenta descobrir, e as duas melhoram com a disputa.",
        pista: "GAN = geradora × discriminadora. É a técnica clássica dos deepfakes.",
      },
      {
        termo: "Problemas da GAN",
        faz: "Treino instável e o colapso de modo: a geradora passa a produzir sempre o mesmo tipo de resultado, com pouca variedade.",
      },
      {
        termo: "VAE (autocodificador variacional)",
        faz: "Tem duas partes: o codificador (encoder) comprime o dado num espaço latente e o decodificador (decoder) reconstrói o dado a partir dali. Esse espaço é organizado com probabilidades, o que permite sortear pontos e gerar dados novos. É mais estável que a GAN, mas as imagens costumam sair menos nítidas.",
      },
      {
        termo: "Regularização no VAE",
        faz: "A organização do espaço latente (regularização) acontece durante o treino, e não só depois dele. É ela que permite sortear amostras e gerar dados novos.",
      },
      {
        termo: "Espaço latente",
        faz: "Espaço de vetores com muitas dimensões em que o modelo guarda, de forma resumida, as características abstratas dos dados. Mexendo nesses vetores, o modelo combina características e gera amostras novas coerentes.",
      },
      {
        termo: "Modelos de difusão",
        faz: "Aprendem a desfazer ruído. Partem de uma imagem só de chiado e vão tirando o ruído passo a passo até formar uma imagem nítida. Dão altíssima qualidade, mas são mais lentos. São usados em ferramentas que criam imagem a partir de texto.",
        pista: "Difusão gera dados; não é técnica de classificação.",
      },
      {
        parte: "26. Modelos de linguagem (LLMs)",
        termo: "LLM (grande modelo de linguagem)",
        faz: "Rede neural de deep learning, quase sempre do tipo Transformer, treinada com enormes volumes de texto para prever o próximo pedaço de texto. Com isso consegue gerar texto, traduzir, resumir, responder perguntas e escrever código.",
      },
      {
        termo: "Como o LLM é treinado",
        faz: "Principalmente por aprendizado estatístico sobre grandes coleções de texto. Não é treinado só com regras de gramática escritas à mão, nem só com dados anotados por pessoas.",
      },
      {
        termo: "Token e tokenização",
        faz: "O texto é quebrado em pedaços chamados tokens, que podem ser palavras inteiras, partes de palavras ou sinais. Uma técnica comum (BPE) divide palavras raras em subpalavras frequentes. O modelo lê e escreve token por token.",
      },
      {
        termo: "Embeddings",
        faz: "Cada token vira um vetor de números. Palavras de sentido parecido ficam com vetores próximos (por exemplo, 'rodovia' perto de 'estrada'). Assim a máquina trabalha com o significado em forma de números.",
      },
      {
        termo: "Autorregressivo",
        faz: "O modelo gera um token de cada vez; cada token gerado entra na entrada para prever o seguinte, até completar a resposta.",
      },
      {
        termo: "Janela de contexto",
        faz: "Quantidade máxima de tokens que o modelo consegue considerar de uma vez (pergunta, histórico da conversa e documentos). O que passa desse limite fica de fora.",
      },
      {
        termo: "Sem compreensão real",
        faz: "O LLM não entende como uma pessoa: escolhe a continuação mais provável. Por isso pode alucinar. Usos: chatbots, tradução, resumo, redação e programação.",
      },
      {
        termo: "Sigla GPT",
        faz: "Generative Pre-trained Transformer: transformador generativo pré-treinado.",
        pista: "Não é 'gerador de processamento de texto'.",
      },
      {
        parte: "27. Agentes de IA",
        termo: "Agente de IA",
        faz: "Sistema que percebe o ambiente por sensores (câmeras, microfones, dados digitais), decide o que fazer e age sobre o ambiente por atuadores (motores, telas, comandos) para alcançar um objetivo.",
        pista: "Sensores percebem; atuadores agem.",
      },
      {
        termo: "Agente racional",
        faz: "Aquele que, com o que sabe, escolhe a ação que deve dar o melhor desempenho esperado para atingir seu objetivo.",
      },
      {
        termo: "Recursos de um agente",
        faz: "Raciocinar, agir, observar o resultado, planejar etapas, colaborar com pessoas ou outros agentes e se aprimorar com a experiência.",
      },
      {
        termo: "Agentes autônomos",
        faz: "Agem por conta própria, sem depender de ordens humanas a cada passo. Dividem tarefas complexas em etapas, avaliam opções, usam ferramentas e se adaptam. Levantam desafios de controle, segurança e responsabilidade.",
      },
      {
        termo: "Ambiente parcialmente observável",
        faz: "O agente não precisa ver tudo. Ele pode agir sem informação completa, usando estimativas e o que guardou na memória.",
      },
      {
        termo: "Agente × assistente × bot",
        faz: "Agente: decide, planeja, usa ferramentas e age com autonomia. Assistente: tipo de agente voltado a ajudar o usuário, que mantém o controle e a decisão final (como o Copilot). Bot tradicional: segue fluxos prontos, com pouco ou nenhum raciocínio, bom para tarefas repetitivas (consultar saldo, agendar).",
      },
      {
        parte: "28. Tipos de agentes",
        termo: "Agente reativo simples",
        faz: "Age por regras 'se... então' com base só no que percebe agora, sem memória. Funciona em ambiente simples e totalmente observável. Exemplo: termostato que liga o ar quando passa de certa temperatura.",
      },
      {
        termo: "Agente baseado em modelo",
        faz: "Guarda um modelo interno do mundo e memória do que já viu, por isso lida com ambientes parcialmente observáveis.",
      },
      {
        termo: "Agente baseado em objetivo",
        faz: "Escolhe ações pensando em atingir uma meta, planejando o caminho até ela (como o GPS calculando a rota até o destino).",
      },
      {
        termo: "Agente baseado em utilidade",
        faz: "Além de atingir a meta, compara as opções por uma função de utilidade e escolhe a melhor (rota mais rápida, mais barata ou mais segura).",
      },
      {
        termo: "Agente de aprendizado",
        faz: "Melhora com o tempo a partir de retorno e recompensas sobre as próprias ações.",
      },
      {
        termo: "Agente deliberativo e híbrido",
        faz: "Deliberativo: usa raciocínio simbólico e planejamento antes de agir; mais preciso, porém mais lento e caro. Híbrido: junta a rapidez do reativo com o planejamento do deliberativo.",
      },
      {
        termo: "Multiagente, cognitivo e social",
        faz: "Multiagente: vários agentes que cooperam ou competem. Cognitivo: trabalha com crenças, desejos e intenções. Social: interage com pessoas seguindo normas de convivência.",
      },
      {
        parte: "29. Ferramentas de IA",
        termo: "ChatGPT",
        faz: "Assistente de conversa baseado em LLM do tipo Transformer. Escreve textos, responde dúvidas, explica conteúdos, gera código e, nas versões recentes, entende imagens (multimodal). Mantém o contexto da conversa. Tem versão gratuita, planos pagos e API para integrar a outros sistemas. Nas versões corporativas, os dados dos clientes não são usados para treinar o modelo. Pode alucinar.",
        pista: "A naturalidade das respostas vem do ajuste fino com RLHF.",
      },
      {
        termo: "Microsoft 365 Copilot",
        faz: "Assistente de produtividade dentro do Word, Excel, PowerPoint, Outlook e Teams. Usa os documentos, e-mails e reuniões da própria organização para resumir, redigir, montar apresentações e analisar planilhas. Os dados ficam no ambiente (tenant) da organização. Dentro do Microsoft 365 é recurso pago, contratado à parte. Não é um chatbot generalista.",
      },
      {
        termo: "Gemini",
        faz: "Família de modelos multimodais que lida com texto, imagem, áudio, vídeo, código e PDF, com janela de contexto muito longa. Vem integrado a serviços como Gmail, Documentos e Meet.",
      },
      {
        termo: "DeepSeek",
        faz: "Modelos de linguagem com pesos abertos (licença MIT), eficientes e de custo baixo. Usam a arquitetura de mistura de especialistas (MoE): só uma parte da rede é ativada para cada pergunta, o que economiza processamento. Recebe críticas sobre censura e privacidade.",
      },
      {
        termo: "DALL·E",
        faz: "Gera imagens a partir de descrição em texto (da mesma empresa do ChatGPT e integrado a ele). Edita imagens completando uma área apagada (inpainting) ou ampliando a imagem para além da borda (outpainting). Tem filtros de conteúdo e bloqueia imagens de pessoas públicas.",
      },
      {
        termo: "Texto para imagem (text-to-image)",
        faz: "A IA generativa cria imagens só com a descrição escrita, sem precisar de imagem de referência. Além do DALL·E, há ferramentas como Midjourney e Stable Diffusion.",
      },
      {
        parte: "30. Engenharia de prompt",
        termo: "Prompt e engenharia de prompt",
        faz: "Prompt é a instrução ou entrada dada ao modelo generativo para guiar a resposta. Engenharia de prompt é a técnica de escrever essas instruções de forma clara (papel, tarefa, contexto, formato e limites) para obter respostas melhores.",
      },
      {
        termo: "Zero-shot e few-shot",
        faz: "Zero-shot: só a instrução, sem exemplos. Few-shot: a instrução vem com alguns exemplos resolvidos para o modelo imitar o padrão.",
      },
      {
        termo: "Cadeia de pensamento (chain of thought)",
        faz: "Pede que o modelo raciocine em etapas antes de responder. Zero-shot CoT: apenas acrescenta 'pense passo a passo', sem dar exemplos.",
      },
      {
        termo: "Self-consistency e tree of thoughts",
        faz: "Self-consistency: o modelo faz vários raciocínios e fica com a resposta que mais se repete. Tree of thoughts: explora vários caminhos de raciocínio em paralelo, como galhos de uma árvore, e escolhe o melhor.",
      },
      {
        termo: "Persona e instruções",
        faz: "Role/persona prompting: o modelo assume um papel ('aja como instrutor de trânsito'). Instruction prompting: instruções claras de formato, tamanho e limites. Constraint-based: restrições rígidas ('no máximo 5 linhas, sem gírias'). Multi-persona: vários pontos de vista sobre o mesmo tema.",
      },
      {
        termo: "Dividir a tarefa",
        faz: "Decomposition: quebra o problema em subtarefas. Step-by-step: pede a resposta em sequência numerada. Least-to-most: começa pelo caso mais simples e sobe até o mais complexo.",
      },
      {
        termo: "Revisar e agir",
        faz: "Self-critique ou reflexion: o modelo revisa e corrige a própria resposta. ReAct: alterna raciocinar e agir, usando ferramentas (busca, calculadora) entre um passo e outro.",
      },
      {
        parte: "31. RAG",
        termo: "RAG (geração aumentada por recuperação)",
        faz: "Antes de responder, o sistema busca trechos relevantes em uma base externa (documentos, banco de dados, base de vetores) e coloca esse material no prompt. O modelo responde com base nesses documentos.",
      },
      {
        termo: "Vantagem do RAG",
        faz: "Reduz alucinações, deixa a resposta mais precisa e atualizada e permite usar documentos internos sem treinar o modelo de novo.",
      },
      {
        termo: "O LLM não busca sozinho",
        faz: "No RAG, o modelo não acessa fontes externas por conta própria: é preciso um mecanismo de recuperação (busca, banco de dados ou base de vetores) integrado a ele.",
        pista: "RAG = recuperar documentos + gerar a resposta com eles.",
      },
      {
        parte: "32. Pegadinhas de prova",
        termo: "Hierarquia trocada",
        faz: "Machine learning é subárea da IA; deep learning é subárea do machine learning. Dizer que a IA é subárea do machine learning está errado.",
      },
      {
        termo: "ChatGPT tem consciência?",
        faz: "Não. ChatGPT, assistentes de voz e tradutores são IA fraca: simulam inteligência sem consciência. IA forte e superinteligência são hipotéticas.",
      },
      {
        termo: "Tipos de aprendizado misturados",
        faz: "Supervisionado usa rótulos (classificação e regressão). Não supervisionado agrupa sem rótulos. Reforço aprende por recompensa e punição, sem rótulos. A IA generativa não é prioritariamente supervisionada.",
      },
      {
        termo: "IA não garante verdade nem privacidade",
        faz: "Dados de treino têm erros e vieses; a IA pode alucinar e não garante sempre precisão, imparcialidade, segurança nem privacidade. A checagem humana continua necessária.",
      },
      {
        termo: "Algoritmos de IA não são fixos",
        faz: "Muitos modelos evoluem com novos dados e treinos, e mesmo os 'fixos' podem ser recalibrados. Item que diz que algoritmos de IA nunca mudam está errado.",
      },
      {
        termo: "Deep learning e geração",
        faz: "O deep learning trouxe grandes avanços para os modelos generativos (GANs, Transformers, difusão). Item que diz que os generativos fracassaram e foram substituídos está errado.",
      },
      {
        termo: "Siglas e nomes",
        faz: "GPT = Generative Pre-trained Transformer. FAT = Fairness, Accountability, Transparency. GAN = geradora × discriminadora. RAG = recuperação + geração. RLHF = reforço com avaliação humana.",
      },
      {
        termo: "Conceitos parecidos",
        faz: "Ontologia (organiza conceitos e relações) ≠ sistema especialista (regras de especialista). Percepção (sensores) ≠ ação (atuadores). IA Responsável (ampla, antes) ≠ IA Explicável (explica a decisão, depois). Overfitting (decorou) ≠ underfitting (não aprendeu).",
      },
    ],
    cuidado:
      "Ligue cada palavra-chave ao conceito: consciência e raciocínio geral = IA forte (hipotética); tarefa específica = IA fraca (a que existe); rótulo = supervisionado; agrupar = não supervisionado; recompensa = reforço; decorou o treino = overfitting; acertos totais = acurácia; geradora × discriminadora = GAN; tirar ruído = difusão; atenção = Transformer; próximo token = LLM; buscar documentos antes de responder = RAG; sensores e atuadores = agente; Fairness, Accountability e Transparency = FAT; explica a decisão = IA Explicável; visão + robótica = Teste de Turing Total. Sempre desconfie de itens com 'sempre', 'garante', 'exclusivamente' e 'nunca' sobre IA.",
  },
  questoes: [],
};

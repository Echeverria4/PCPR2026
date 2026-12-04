import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "pt-12",
  resumo: {
    ideia:
      "Coesão é a ligação entre as partes do texto: retomar o que já foi dito e encadear o que vem depois. Coerência é a lógica das ideias. Reescrita é trocar um trecho por outro e julgar se a correção, o sentido e a coerência continuam. São 13 blocos: o que é coesão; anáfora, catáfora e referência fora do texto; pronomes como coesão; este, esse e aquele; artigo, numeral, advérbio e termos que resumem; sinônimos e outras trocas de palavra; elipse; coesão sequencial e conectivos; justaposição e relações lógicas; coerência; reescrita: o que a questão pede; reescrita: armadilhas de sentido; reescrita: armadilhas de gramática.",
    itens: [
      {
        parte: "1. O que é coesão",
        termo: "Coesão",
        faz: "É a ligação entre palavras e partes do texto. Há dois tipos: a coesão referencial (retomar ou anunciar algo do texto) e a coesão sequencial (encadear as ideias numa ordem lógica). Até a omissão de uma palavra pode servir de coesão.",
      },
      {
        termo: "Coesão referencial",
        faz: "Evita repetir a mesma palavra. Usa pronomes, advérbios, sinônimos, termos que resumem e outras palavras que apontam para algo já dito ou que ainda vai ser dito.",
      },
      {
        termo: "Retomar e avançar",
        faz: "Um bom texto faz duas coisas: retoma o que já disse (coesão) e traz informação nova (progressão). Texto que só repete fica cansativo e redundante; texto que só traz novidade, sem ligar ao que veio antes, fica sem lógica.",
      },
      {
        termo: "Referente",
        faz: "É a palavra ou a ideia que o termo coesivo retoma. Pode ser uma palavra só ou o conteúdo de uma frase inteira.",
        pista: "Na prova, quase toda questão de coesão pergunta: “esta palavra retoma qual termo?”.",
      },
      {
        parte: "2. Anáfora, catáfora e referência fora do texto",
        termo: "Anáfora e catáfora",
        faz: "Anáfora retoma o que veio antes: “Estudo todo dia. Isso faz diferença.” Catáfora anuncia o que vem depois: “Desejo isto: ser aprovado logo.”",
      },
      {
        termo: "Qualquer palavra pode ser anafórica",
        faz: "Ser anafórico é só retomar algo anterior. Até “este” pode retomar: “Há necessidades básicas, como comer e se proteger do frio. Estas colocam o ser humano em dependência da natureza.”",
      },
      {
        termo: "Referência fora do texto",
        faz: "“Aqui”, “amanhã” e “nós” podem apontar para o lugar, o tempo e as pessoas da situação, e não para palavras do texto. “Vamos almoçar amanhã”: que dia é amanhã? Depende do dia em que se escreveu.",
        pista: "O nome técnico é dêitico (ou exofórico).",
      },
      {
        termo: "Cá e lá",
        faz: "Num texto em que alguém fala da terra natal estando longe, “cá” é onde ele está e “lá” é a terra de onde veio: os dois apontam para lugares fora do texto, não retomam palavras. Já em “a justiça cá embaixo e lá em cima”, eles aludem à justiça terrena e à divina.",
      },
      {
        parte: "3. Pronomes como coesão",
        termo: "Pronomes",
        faz: "Retomam e substituem nomes, para evitar repetição: o agente chegou, e ele preencheu o auto.",
      },
      {
        termo: "Pronomes que retomam",
        faz: "Pessoais (ele, o, a, lhe), possessivos (seu, sua), demonstrativos (este, esse, isso), relativos (que, o qual, onde, cujo) e indefinidos (outros, alguns, muitos). Ex.: “Muitos desistem, alguns logo no início.”",
      },
      {
        termo: "Como achar o referente",
        faz: "Faça a pergunta que o pronome pede e troque o pronome pela resposta. “A lei passou anos sem guiar sua efetivação”: efetivação de quê? Da lei. “Caiu-lhe a pasta”: a pasta de quem? Do homem (aqui “lhe” vale “dele”).",
        pista: "Se a frase com a palavra no lugar do pronome fica sem sentido, o referente está errado.",
      },
      {
        termo: "O referente nem sempre é o mais próximo",
        faz: "A prova costuma oferecer a palavra mais perto como isca. Em “grupos que têm formas próprias de organização, que ocupam territórios…”, o segundo “que” retoma “grupos”, não “formas”. Leia a frase toda antes de decidir.",
      },
      {
        termo: "Mesmo referente, várias palavras",
        faz: "Um texto pode retomar o mesmo termo muitas vezes: “a polícia… dessa agência de segurança… sua… seu… dessa instituição”. Todas apontam para “a polícia”.",
      },
      {
        termo: "“Isso” retoma ideias",
        faz: "“Isso” costuma retomar uma oração, um período ou um parágrafo inteiro, não uma palavra só: “O imposto tem 27 leis diferentes no país. Isso dificulta a vida das empresas.” Retoma o fato narrado, não uma opinião que o texto não deu.",
      },
      {
        termo: "Pronome relativo",
        faz: "“Que”, “o qual”, “onde” e “cujo” retomam o termo anterior e, ao mesmo tempo, ligam duas orações: “paguei a conta, que vencia hoje” (o “que” retoma “a conta”). Também formam cadeias: “a violência, aquela que envolve…” (“que” retoma “aquela”, que retoma “a violência”).",
      },
      {
        termo: "“Onde” só para lugar",
        faz: "“Onde” retoma lugar físico. Para “situações”, “casos”, “momentos”, use “em que” ou “nos quais”: “situações em que (nas quais) alguém se fere”, não “situações onde”. Sem palavra antes, “onde” vale “no lugar em que”: “isso ocorre mesmo onde as leis proíbem”.",
      },
      {
        termo: "“Cujo” indica posse",
        faz: "Fica entre dois substantivos, mostra que o segundo pertence ao primeiro e concorda com o segundo: “o condutor cujo carro foi multado”; “a empresa cujas notas sumiram”. Sem ideia de posse, “cujo” não serve: “metade delas” não vira “cuja metade”.",
      },
      {
        parte: "4. Este, esse e aquele",
        termo: "Demonstrativos no tempo",
        faz: "“Este” = tempo presente (“este mês”). “Esse” = passado ou futuro próximos (“nesse último verão”). “Aquele” = passado ou futuro distantes (“aquela década”; “calculado desde 1971; naquele ano…”).",
      },
      {
        termo: "Demonstrativos no espaço",
        faz: "“Este” = perto de quem fala (“este celular aqui na minha mão”). “Esse” = perto de quem ouve (“esse celular aí”). “Aquele” = longe dos dois (“aquela placa lá no alto”). No espaço, eles apontam para fora do texto.",
        pista: "“Aqui, neste escritório”: quem escreve está no escritório, por isso “neste”. “Nesse” apontaria para perto de quem lê.",
      },
      {
        termo: "“Este” e “esse” no texto",
        faz: "“Este” anuncia o que virá. “Esse” retoma o que já foi dito.",
        pista: "“Este” também retoma, quando aponta para o termo recém-citado.",
      },
      {
        termo: "“Este” e “aquele”",
        faz: "Entre dois termos citados, “este” é o último, o mais próximo. “Aquele” é o primeiro, o mais distante: “[nome] e [nome] são agentes; esta na PRF, aquele na PF”.",
      },
      {
        termo: "Três ou mais termos",
        faz: "Com três termos, “este” e “aquele” confundem. Prefira numerais: “o primeiro…, o segundo…, o terceiro…”.",
      },
      {
        termo: "“Este texto” pode retomar",
        faz: "Depois de uma citação entre aspas, “de acordo com este texto” retoma a citação que acabou de aparecer (é anafórico).",
      },
      {
        parte: "5. Artigo, numeral, advérbio e termos que resumem",
        termo: "Artigo, numeral e advérbio",
        faz: "O artigo definido marca termo já conhecido. “O primeiro”, “ambos”, “aqui” e “lá” também retomam.",
      },
      {
        termo: "Artigo definido",
        faz: "Mostra que a palavra já apareceu ou já é conhecida: “Na praça havia vários agentes. Os assaltantes não viram os agentes.” O segundo “os agentes” são os mesmos de antes.",
      },
      {
        termo: "Numerais",
        faz: "“Eu e meu colega fomos lá. Nós dois não gostamos.” “Comprei um rádio e um farol. Ambos deram defeito.” “[nome] e [nome] saíram; o primeiro foi ao posto, o segundo à base” (“o primeiro” = o mais distante; “o segundo” = o último citado).",
      },
      {
        termo: "Ordenadores",
        faz: "“Em primeiro lugar”, “em segundo lugar”, “o primeiro caso”, “no segundo (caso)”, “por fim”: dividem as ideias, retomam o que foi listado e fazem o texto avançar.",
      },
      {
        termo: "Advérbios",
        faz: "“Estamos no Brasil; aqui, muita gente confunde esperteza com fraude” (“aqui” retoma “Brasil”: anáfora). “Sinto falta de lá: [nome da cidade] é linda” (“lá” anuncia o lugar: catáfora).",
      },
      {
        termo: "Termos que resumem",
        faz: "Juntam vários itens numa palavra só: “Estudar, revisar, fazer questões: tudo isso é indispensável.” “Acordo às 6h, vou ao trabalho, depois à academia… No dia seguinte, repito a rotina.” “Vieram quatro; os outros faltaram.”",
      },
      {
        parte: "6. Sinônimos e outras trocas de palavra",
        termo: "Sinônimos",
        faz: "Uma palavra de sentido parecido retoma a anterior: “a noção de que cuidar é amor… a ideia vem da cultura” (“a ideia” retoma “a noção”).",
      },
      {
        termo: "Hiperônimo e hipônimo",
        faz: "Retoma-se o termo específico com um mais amplo: a carreta, depois “o veículo”.",
        pista: "Hiperônimo = o grupo (veículo, animal, combustível). Hipônimo = o item do grupo (carreta, cão, diesel).",
      },
      {
        termo: "Termo geral que junta exemplos",
        faz: "“Ele era admirável, maravilhoso e extraordinário (os adjetivos são exagerados)”: “os adjetivos” retoma as três palavras.",
      },
      {
        termo: "Antonomásia",
        faz: "Troca o nome próprio por uma característica da pessoa: “[nome] venceu a prova. O piloto comemorou. O campeão agradeceu à equipe.” “O piloto” e “o campeão” retomam o nome.",
      },
      {
        termo: "Expressão que interpreta",
        faz: "Às vezes o texto retoma com uma expressão que exige leitura: “bibliotecas… esses santuários… lá”; “o pavilhão verde e amarelo… o emblema da pátria”. Veja no contexto o que a expressão quer dizer antes de ligar ao referente.",
      },
      {
        termo: "Simbolização",
        faz: "Troca uma entidade por um símbolo dela: “O rei mandava. A palavra da Coroa sempre prevalecia” (“a Coroa” = o rei).",
      },
      {
        termo: "Nominalização",
        faz: "Um verbo volta como substantivo: fiscalizaram a carga; a fiscalização durou uma hora.",
        pista: "Adjetivo também vira substantivo: “as provas são difíceis… essa dificuldade…”.",
      },
      {
        termo: "Redução e sigla",
        faz: "Nome por extenso primeiro, com a sigla entre parênteses. Depois, usa-se só a sigla ou a forma curta.",
      },
      {
        termo: "Redução e ampliação",
        faz: "Alterne formas longas e curtas do mesmo nome: “o cantor [nome completo]… [sobrenome]… o músico… o artista”.",
      },
      {
        termo: "Sigla só depois do nome",
        faz: "“A Polícia Rodoviária Federal (PRF) abriu concurso. O site da PRF…” Nunca use a sigla antes de o nome completo aparecer. Vale muito na redação.",
      },
      {
        parte: "7. Elipse",
        termo: "Elipse",
        faz: "Omite-se um termo que o leitor recupera: o agente parou o carro e [ele] pediu os documentos.",
      },
      {
        termo: "Sujeito oculto",
        faz: "“Um cientista pode atacar o problema. (Ele) Pode ir direto ao centro da questão.” O sujeito some porque já está claro: isso é coesão por elipse.",
      },
      {
        termo: "Substantivo subentendido",
        faz: "“Dos vinte estados, apenas cinco (estados) não mudaram.” “O casaco do meu pai era novo; no (casaco) do vizinho havia buracos.” “Equiparadas às (escolas) de ensino médio.” “Problemas como furto, fraude, entre outros (problemas).”",
        pista: "Para achar o termo oculto, pergunte: cinco o quê? no o quê?",
      },
      {
        termo: "Repetir ou omitir",
        faz: "Se o referente está claro, dá para tirar ou repetir o pronome sem erro: “deterioram sua autoestima e (sua) saúde mental”; “se elas são excluídas…” ou “se são excluídas…”.",
      },
      {
        parte: "8. Coesão sequencial e conectivos",
        termo: "Coesão sequencial",
        faz: "Os conectivos encadeiam as ideias e mostram a relação entre elas: oposição, causa, conclusão.",
      },
      {
        termo: "Conectivos fazem o texto andar",
        faz: "Cada conectivo avisa o que vem: “mas” quebra a expectativa criada antes; “portanto” traz uma conclusão; “além disso” soma; “no entanto” opõe; “por outro lado” supõe que já houve um primeiro lado.",
        pista: "Os conectivos ligam a parte já dita à parte nova. É assim que o texto avança.",
      },
      {
        termo: "Preposição também liga",
        faz: "“Fez vários testes para achar a falha”: “para” liga as orações e dá ideia de finalidade (= com a finalidade de).",
      },
      {
        termo: "Conectivos equivalentes",
        faz: "Causa/explicação: porque = pois = já que = visto que. Concessão: embora = apesar de = mesmo que. Soma: e ainda = além disso. Tempo de início: desde que = a partir do momento em que. Meio: por meio de = por intermédio de.",
      },
      {
        termo: "Conectivos que não se trocam",
        faz: "Trocar “embora” por “visto que” (causa), “contanto que” (condição), “à medida que” (proporção) ou “consoante” (conformidade) muda o sentido.",
        pista: "Antes de aceitar a troca, diga qual é a relação de cada conectivo.",
      },
      {
        termo: "Concessão pede subjuntivo",
        faz: "“Mesmo que os números indiquem queda…”: o verbo está no subjuntivo por causa de “mesmo que”, e não porque os números sejam duvidosos.",
      },
      {
        termo: "“Através de”",
        faz: "Na norma tradicional, “através de” é “atravessando”: “a luz passa através do vidro”. Para meio ou instrumento, prefira “por meio de” ou “por intermédio de”.",
      },
      {
        parte: "9. Justaposição e relações lógicas",
        termo: "Justaposição",
        faz: "Sem conectivo, a relação fica implícita: estou atrasado: tenho que sair. O leitor deduz a causa.",
      },
      {
        termo: "Pontuação no lugar do conectivo",
        faz: "Dois-pontos, ponto e vírgula, vírgula ou ponto podem ligar frases: “Tenho que sair: estou atrasado” (= porque estou atrasado). “Estudou tanto; não passou” (= mas não passou).",
      },
      {
        termo: "Tornar a relação visível",
        faz: "A relação lógica já existe; o conectivo só a deixa clara. “Pegamos trânsito; chegamos atrasados” = “Como pegamos trânsito, chegamos atrasados” = “Pegamos trânsito, logo chegamos atrasados”.",
      },
      {
        termo: "Oposição, explicação, causa e consequência",
        faz: "Oposição: “Queria viajar, mas não tinha dinheiro.” Explicação: “Não me esperem, pois vou me atrasar.” Causa: “Foi ver os amigos porque se sentia só.” Consequência: “Sentia-se só, de modo que foi ver os amigos.”",
      },
      {
        termo: "Treino: ache a relação",
        faz: "“Preparou-se muito. Estava nervoso” → concessão (embora tenha se preparado). “O jogo foi cancelado. Houve um problema” → causa (porque). “Saiu atrasada. Perdeu o ônibus” → consequência (por isso). “Levem casaco. Pode fazer frio” → explicação (pois). “Não trouxe guarda-chuva. Molhou-se” → conclusão (logo).",
      },
      {
        parte: "10. Coerência",
        termo: "Coerência",
        faz: "Relação lógica entre as ideias e com a realidade. Contradição gera incoerência.",
        pista: "Mudar o sentido não é o mesmo que quebrar a coerência.",
      },
      {
        termo: "Coerência interna e externa",
        faz: "Interna: as partes e os argumentos do texto combinam entre si. Externa: o texto não contraria a realidade, a história e os dados conhecidos.",
        pista: "Você não precisa concordar com o autor; só precisa ver se a lógica dele se sustenta.",
      },
      {
        termo: "Contradição",
        faz: "“Precisamos de medidas urgentes. Portanto, vamos pensar sem pressa, a longo prazo.” Urgência e “sem pressa” se contradizem: texto incoerente. Vale para qualquer contradição: de tempo, de lugar, de argumento, de nível de formalidade.",
      },
      {
        termo: "Conectivo errado gera incoerência",
        faz: "“Estudou com disciplina e, mesmo assim, foi aprovada”: “mesmo assim” (concessão) espera o contrário; o certo seria “por isso”. “Todos me odeiam, mas ninguém gosta de mim”: “mas” pede oposição, e as ideias dizem a mesma coisa.",
      },
      {
        termo: "Incoerência com a realidade",
        faz: "“Comprei um carro caro porque estava com pouco dinheiro”: a causa contraria o que se espera no mundo real.",
      },
      {
        termo: "Paradoxo não é incoerência",
        faz: "“O único conselho que posso dar é: não aceite conselhos.” Parece contraditório, mas reforça a tese (cada um deve ser livre). Se combina com a ideia do texto, é coerente.",
      },
      {
        parte: "11. Reescrita: o que a questão pede",
        termo: "Reescrita",
        faz: "Quase toda questão de gramática é de reescrita: trocar uma palavra, tirar uma vírgula, mudar a ordem. Qualquer assunto de Português pode aparecer (ortografia, verbo, concordância, regência, crase, pontuação, conectivos).",
      },
      {
        termo: "Três pedidos diferentes",
        faz: "A questão pode pedir para manter a correção gramatical, o sentido original ou a coerência, ou uma combinação de dois deles. Cada pedido exige uma análise diferente.",
      },
      {
        termo: "Sentido não é coerência",
        faz: "“Estudaram e não jogaram” → “Estudaram, mas não jogaram”: a relação passou de soma para oposição (mudou o sentido), mas o texto continua lógico (coerente).",
        pista: "Mudança de sentido não torna o texto incoerente, nem errado.",
      },
      {
        termo: "Onde o sentido costuma mudar",
        faz: "Fique atento a quatro pontos: 1) troca por falso sinônimo; 2) troca de conectivo ou preposição; 3) troca de tempo ou modo do verbo; 4) oração adjetiva restritiva virando explicativa (ou o contrário), o que muda o sentido mas costuma manter a correção.",
      },
      {
        termo: "Onde a correção costuma quebrar",
        faz: "Ortografia e acentos; correlação dos tempos verbais; concordância verbal e nominal; regência; crase; pontuação (por exemplo, vírgula entre sujeito e verbo).",
      },
      {
        termo: "Compare o todo e as partes",
        faz: "Leia a frase reescrita inteira e depois confira palavra por palavra. “Representar a natureza como um relógio” → “compreender a natureza como um maquinário”: “compreender” ≠ “representar” e “maquinário” é bem mais amplo que “relógio”. O sentido mudou.",
      },
      {
        parte: "12. Reescrita: armadilhas de sentido",
        termo: "Falsos sinônimos",
        faz: "“Transmitidas” (já aconteceu) ≠ “transmissíveis” (podem ser). “Sacrifício” (abrir mão de algo) ≠ “esforço” (empenho). “Restam” ≠ “mantêm-se”. “Deparar-se com” ≠ “confrontar”. “Patente” = evidente, claro (não “impressionante”).",
      },
      {
        termo: "Troca que mantém o sentido",
        faz: "“Exceto” = “com exceção de”; “figura principal” = “principal figura”; “anos de cárcere” = “anos de encarceramento”; “uma quadra distante da estação” = “a uma quadra de distância da estação”.",
      },
      {
        termo: "Antônimo disfarçado",
        faz: "“Os do campo são melhores que os da cidade” → “os da cidade são piores que os do campo”: mesmo sentido. Mas “os do campo são menos bons que os da cidade” diz o contrário.",
        pista: "Só mudar a ordem dos termos não muda o sentido; trocar a comparação, sim.",
      },
      {
        termo: "Mudar a palavra de lugar",
        faz: "“Certas pessoas” (algumas) ≠ “pessoas certas” (as adequadas). “Como disse o mesmo [nome]” (o mesmo já citado) ≠ “como disse mesmo [nome]” (disse de fato).",
      },
      {
        termo: "Mudar o termo de lugar",
        faz: "Um trecho entre vírgulas modifica a palavra perto dele. Se ele muda de lugar, passa a modificar outra palavra, e o sentido muda: “a violência, que envolve, sob vários tipos de crime, mortes, manteve a queda” ≠ “a violência manteve, sob vários tipos de crime, a queda”.",
      },
      {
        termo: "Mudou o referente, mudou o sentido",
        faz: "Se na reescrita um complemento passa a se ligar a outra palavra (“as questões das origens da vida” → “as origens da vida são as questões”), o sentido muda, mesmo com a gramática certa.",
      },
      {
        termo: "Restritiva × explicativa",
        faz: "“As entidades por eles indicadas recebem verba” (só as indicadas) ≠ “Indicadas por eles, as entidades recebem verba” (todas as entidades foram indicadas).",
      },
      {
        termo: "Preposição muda o sentido",
        faz: "“A realidade em que vivemos” (vivemos dentro dela) × “a realidade que vivemos” (a realidade que experimentamos). Tirar o “em” não gera erro, mas muda a relação entre as palavras.",
      },
      {
        parte: "13. Reescrita: armadilhas de gramática",
        termo: "Concordância na reescrita",
        faz: "“Muitas empresas mantêm-se” (plural, com acento). “Não existem problemas” (existir concorda). “Não costuma haver problemas” (haver = existir é impessoal e passa isso ao auxiliar: “costuma”, no singular). “Se não estão” deve concordar com o sujeito no plural.",
      },
      {
        termo: "Regência na reescrita",
        faz: "“Deparar-se com” ou “deparar com” (não “deparar-se a” nem “deparar-se diante de”). “A ela não se resume” → “não lhe resume” é erro: sem o “se”, o verbo muda de regência e de sentido.",
      },
      {
        termo: "“Trata-se de” não tem sujeito",
        faz: "“Trata-se de” (= é o caso de) tem sujeito indeterminado e fica sempre no singular. Por isso “Isso não se trata de…” está errado: não se põe sujeito nessa expressão.",
      },
      {
        termo: "Voz passiva na reescrita",
        faz: "“A ciência esclarece as questões” → “As questões são esclarecidas pela ciência”: mantém o sentido. Na passiva com “se”, o verbo concorda com o sujeito: “as entidades beneficiam-se”, não “beneficia-se”.",
      },
      {
        termo: "Trocar o tempo verbal",
        faz: "Trocar “seja” por “é” pode manter a correção e a coerência, se combinar com os outros verbos do trecho (todos no presente). Mas o sentido muda: o subjuntivo indica possibilidade; o indicativo, certeza.",
      },
      {
        termo: "Reescrita que mantém tudo",
        faz: "Mudar a ordem com a vírgula certa, trocar um aposto por uma oração ou um verbo no gerúndio por “se” + verbo conjugado pode manter correção e sentido. Confira sempre a concordância da nova forma: “inexistindo” → “se inexiste”; “não estando” → “se não estão”.",
      },
    ],
    cuidado:
      "Em questões de reescrita, leia o comando: “manter o sentido”, “manter a coerência” e “manter a correção” são pedidos diferentes. Em questões de referência, troque o pronome pela palavra que você acha que ele retoma: se a frase continuar fazendo sentido, acertou. E não confie na palavra mais próxima: a prova costuma usá-la como isca.",
  },
  questoes: [
    {
      topico: "Coesão referencial",
      subassunto: "“Este” e “aquele” retomando dois termos",
      dificuldade: 4,
      raciocinio: "Ligar “este” ao termo citado por último e “aquele” ao citado primeiro.",
      enunciado:
        "“O condutor e o passageiro foram ouvidos no posto; este negou ter visto o radar, e aquele confirmou o excesso de velocidade.” Assinale a leitura correta do período.",
      alternativas: [
        "O passageiro negou ter visto o radar, e o condutor confirmou o excesso.",
        "O condutor negou ter visto o radar, e o passageiro confirmou o excesso.",
        "O condutor e o passageiro negaram ter visto o radar, e outro confirmou o excesso.",
        "O passageiro negou ter visto o radar e, depois, ele mesmo confirmou o excesso.",
        "O condutor negou o radar e o excesso, sem nenhuma confirmação do passageiro.",
      ],
      correta: 0,
      explicacao:
        "“Este” retoma o termo mais próximo, “o passageiro”. “Aquele” retoma o termo mais distante, “o condutor”.",
      explicacaoErradas:
        "A leitura com o condutor negando inverte as referências. As demais fazem os dois pronomes apontarem para a mesma pessoa, ou para alguém que não foi citado.",
      pegadinha:
        "Ler na ordem em que os nomes aparecem. A retomada corre ao contrário: o primeiro pronome pega o último nome.",
      conhecimento:
        "Em retomada de dois termos: “este” é o último citado; “aquele”, o primeiro.",
    },
    {
      topico: "Coesão referencial",
      subassunto: "Anáfora, catáfora e referência externa",
      dificuldade: 4,
      raciocinio: "Perguntar se o termo aponta para trás, para frente ou para fora do texto.",
      enunciado:
        "Assinale a frase em que o termo entre aspas antecipa uma informação que aparece depois dele.",
      alternativas: [
        "O agente conferiu os documentos e “os” devolveu ao condutor.",
        "A carga estava irregular, e “isso” levou à apreensão do caminhão.",
        "Os fiscais querem apenas “isto”: que a pista seja sinalizada.",
        "A equipe chegou à barreira e “lá” encontrou o motorista ferido.",
        "O chefe avisou que “amanhã” a equipe trabalha até mais tarde.",
      ],
      correta: 2,
      explicacao:
        "“Isto” anuncia o que vem depois dos dois-pontos. Esse uso é chamado de catafórico.",
      explicacaoErradas:
        "“os”, “isso” e “lá” retomam, nessa ordem, “documentos”, a informação anterior e “barreira”. “amanhã” depende do dia em que a frase foi dita: aponta para fora do texto.",
      pegadinha:
        "Marcar “amanhã” porque ele fala do futuro. A pergunta trata da posição da informação no texto, não do tempo dos fatos.",
      conhecimento:
        "Anáfora olha para trás, catáfora olha para frente, e a referência externa olha para a situação em que o texto foi produzido.",
    },
    {
      topico: "Coesão referencial",
      subassunto: "Retomada por hiperônimo",
      dificuldade: 4,
      raciocinio: "Comparar o sentido de “carreta” com o de “veículo” e ver qual deles é mais amplo.",
      enunciado:
        "“A carreta tombou na curva da serra. O veículo bloqueou as duas faixas, e o socorro demorou uma hora.” Assinale a opção que descreve o mecanismo de coesão em “O veículo”.",
      alternativas: [
        "Retomada por hipônimo, palavra de sentido mais restrito que “carreta”.",
        "Retomada por elipse, com omissão do termo recuperado pelo contexto.",
        "Retomada por nominalização de um verbo usado antes no mesmo período.",
        "Retomada por hiperônimo, palavra de sentido mais amplo que “carreta”.",
        "Retomada por sigla, forma reduzida do nome que apareceu por extenso.",
      ],
      correta: 3,
      explicacao:
        "Toda carreta é veículo, mas nem todo veículo é carreta. “Veículo” é o termo mais amplo e retoma o específico.",
      explicacaoErradas:
        "O hipônimo é o termo específico, e “carreta” é que tem esse papel. Na elipse, nada aparece no lugar do termo. Não há verbo virando substantivo. “Veículo” não é sigla.",
      pegadinha:
        "Trocar hipônimo por hiperônimo. Memorize assim: hiper é o grupo maior; hipo é o tipo dentro do grupo.",
      conhecimento:
        "Retomar com hiperônimo evita repetição e mantém a referência ao mesmo objeto.",
    },
    {
      topico: "Coesão sequencial",
      subassunto: "Valor do conectivo na reescrita",
      dificuldade: 5,
      raciocinio: "Identificar a relação do original, que é de oposição, e procurar a mesma relação na reescrita.",
      enunciado:
        "“Embora a pista estivesse molhada, o motorista manteve a velocidade.” Assinale a reescrita que preserva o sentido do período.",
      alternativas: [
        "A pista estava molhada, portanto o motorista manteve a velocidade.",
        "O motorista manteve a velocidade porque a pista estava molhada.",
        "A pista estava molhada, mas o motorista manteve a velocidade.",
        "Como a pista estava molhada, o motorista manteve a velocidade.",
        "O motorista manteve a velocidade para que a pista ficasse molhada.",
      ],
      correta: 2,
      explicacao:
        "“Embora” marca concessão: o fato esperado não ocorreu. “Mas” mantém essa oposição, ainda que a estrutura mude.",
      explicacaoErradas:
        "“portanto” indica conclusão, “porque” e “Como” indicam causa, e “para que” indica finalidade. Em todas essas, a pista molhada passa a explicar a conduta do motorista.",
      pegadinha:
        "Exigir que a nova frase tenha outra concessiva. Trocar “embora” por “mas” muda a estrutura e mantém a oposição.",
      conhecimento:
        "Concessão e adversidade expressam a mesma ideia de oposição. A primeira fica na subordinada; a segunda, na coordenada.",
    },
    {
      topico: "Coesão sequencial",
      subassunto: "Relação implícita entre orações justapostas",
      dificuldade: 4,
      raciocinio: "Descobrir qual fato explica o outro e testar os conectivos.",
      enunciado:
        "“A operação foi cancelada: a ponte caiu.” Assinale a opção que explicita, com conectivo, a relação entre as orações.",
      alternativas: [
        "A operação foi cancelada porque a ponte caiu.",
        "A operação foi cancelada, embora a ponte tenha caído.",
        "A operação foi cancelada, portanto a ponte acabou caindo.",
        "A operação foi cancelada para que a ponte caísse.",
        "A operação foi cancelada à medida que a ponte caía.",
      ],
      correta: 0,
      explicacao:
        "Os dois-pontos introduzem o motivo do cancelamento. A queda da ponte é a causa, e “porque” torna isso visível.",
      explicacaoErradas:
        "“embora” trata a causa como obstáculo. “portanto” inverte a relação e transforma a queda em consequência. “para que” indica finalidade, e “à medida que” indica proporção.",
      pegadinha:
        "Escolher “portanto” porque a palavra lembra uma relação de causa. Ele introduz a conclusão, e a queda da ponte não é a conclusão.",
      conhecimento:
        "Sem conectivo também há coesão: a pontuação e a ordem das ideias mostram a relação.",
    },
    {
      topico: "Coerência",
      subassunto: "Contradição entre as ideias",
      dificuldade: 4,
      raciocinio: "Verificar se o conectivo combina com a relação real entre os fatos.",
      enunciado: "Assinale a frase em que há quebra de coerência.",
      alternativas: [
        "Apesar do nevoeiro, a equipe manteve a operação na serra.",
        "Como a pista seguia interditada, o tráfego foi todo desviado.",
        "A pista seguia interditada, mas o tráfego passou ao acostamento.",
        "A pista seguia interditada; logo, o tráfego fluía sem bloqueios.",
        "O tráfego fluía normalmente; por isso, a equipe retirou os cones.",
      ],
      correta: 3,
      explicacao:
        "“Logo” apresenta uma conclusão, mas a pista interditada não leva a um tráfego sem bloqueios. As duas ideias se contradizem.",
      explicacaoErradas:
        "O nevoeiro é um obstáculo vencido, e “Apesar” marca isso. “Como” liga a interdição ao desvio. “mas” opõe a interdição à saída encontrada. “por isso” liga o fluxo normal à retirada dos cones.",
      pegadinha:
        "Considerar incoerente toda frase com oposição. Oposição não é contradição: o problema é o conectivo indicar uma lógica que os fatos negam.",
      conhecimento:
        "A coerência depende da lógica entre as ideias. A frase pode estar certa na gramática e, mesmo assim, ser incoerente.",
    },
  ],
};

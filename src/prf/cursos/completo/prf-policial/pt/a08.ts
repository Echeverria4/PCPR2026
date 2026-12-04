import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "pt-08",
  resumo: {
    ideia:
      "Período composto tem duas ou mais orações. A pergunta central é uma só: a oração vive sozinha (coordenada) ou faz o papel de um termo de outra oração (subordinada)? São 20 blocos: ponto de partida; coordenação × subordinação; orações coordenadas; substantivas: sujeito e objetos; substantivas: outras funções; adjetivas: restritiva × explicativa; adjetivas nas questões; adverbiais: causa, consequência e condição; adverbiais: concessão, tempo e finalidade; adverbiais: proporção, comparação e conformidade; reduzidas: como desenvolver; reduzidas: tipos e sentidos; paralelismo sintático; paralelismo semântico; palavra “que”: classes; “Que” conjunção; função do “que” relativo; palavra “se”: tipos; palavra “se”: como não confundir; palavra “como”.",
    itens: [
      {
        parte: "1. Ponto de partida",
        termo: "Período simples e composto",
        faz: "Período vai até um ponto final, de exclamação, de interrogação ou reticências. Com um verbo, é simples; com dois ou mais, é composto. Frase sem verbo (“Que dia!”) não tem oração.",
      },
      {
        termo: "Contar as orações",
        faz: "Cada oração tem um verbo. Locução verbal conta como um só, e o “ser + que” de realce pode sair da frase.",
        pista: "“Foi a equipe que apreendeu a carga” é uma oração só.",
      },
      {
        termo: "Verbo escondido na comparação",
        faz: "Na comparação, o segundo verbo costuma ficar subentendido e mesmo assim conta: “trabalho tanto quanto meu colega (trabalha)” tem duas orações.",
      },
      {
        termo: "Falsa locução",
        faz: "Deixar, fazer e mandar, e também ver, ouvir e sentir, seguidos de infinitivo não formam locução: “mandei sair”, “fez desistir”, “vi passar” têm duas orações, cada verbo com seu sujeito.",
      },
      {
        termo: "Contagem nas questões",
        faz: "Conte os verbos: “O número de multas, que no ano passado era baixo, mais que dobrou: neste ano, passou de mil” tem três verbos (era, dobrou, passou), então três orações.",
      },
      {
        parte: "2. Coordenação × subordinação",
        termo: "Coordenação",
        faz: "Orações independentes na estrutura: separadas, cada uma tem sentido completo. “Acordei cedo e saí” → “Acordei cedo.” / “Saí.”",
      },
      {
        termo: "Subordinação",
        faz: "Uma oração depende da outra e faz o papel de um termo dela (sujeito, objeto, adjunto). Sozinha, fica pela metade: “Apesar de ter chovido…” (falta algo). A outra se chama oração principal.",
      },
      {
        termo: "Teste da separação",
        faz: "Separe as orações. Se cada uma fica de pé sozinha, é coordenação. Se uma fica ‘faltando algo’, ela é subordinada.",
      },
      {
        termo: "Período misto",
        faz: "Tem coordenação e subordinação juntas, e é o mais comum na prova: “Assim que saí, percebi que tinha esquecido o celular e voltei” (tempo + objeto direto + soma).",
      },
      {
        termo: "Subordinadas ligadas por “e”",
        faz: "Duas subordinadas podem vir enfileiradas por “e”: “quero que você venha e que traga os documentos”. As duas continuam subordinadas (objetos de “quero”); o “e” só as organiza.",
      },
      {
        termo: "Termos coordenados",
        faz: "Termos com a mesma função também se coordenam: “apreendeu armas, drogas e dinheiro” (três objetos diretos de “apreendeu”).",
      },
      {
        parte: "3. Orações coordenadas",
        termo: "Coordenadas",
        faz: "Independentes na estrutura: aditivas, adversativas, alternativas, conclusivas e explicativas.",
      },
      {
        termo: "Sindética e assindética",
        faz: "Sindética tem conjunção: “estudei e passei”. Assindética vem sem conjunção, só com vírgula: “cheguei, vi, multei”; “o lixo custa caro, gasta energia, ocupa espaço”.",
      },
      {
        termo: "Aditivas",
        faz: "Somam: e, nem (= e não), não só… mas também, não só… como também, bem como. “Não só fiscalizou, como também orientou.”",
      },
      {
        termo: "Adversativas",
        faz: "Opõem e trazem a ideia mais forte: mas, porém, contudo, todavia, entretanto, no entanto, não obstante, senão. “Estudei pouco, no entanto passei.”",
      },
      {
        termo: "Alternativas",
        faz: "Escolha ou alternância: ou, ou… ou, ora… ora, já… já, quer… quer, seja… seja. “Ora acelerava, ora freava.”",
      },
      {
        termo: "Conclusivas",
        faz: "Tiram uma conclusão: logo, portanto, por conseguinte, por isso, então, assim, desse modo, pois (depois do verbo). “Estudei pouco, por conseguinte não passei.”",
      },
      {
        termo: "Explicativas",
        faz: "Justificam o que foi dito, muitas vezes depois de uma ordem ou pedido: que, porque, pois (antes do verbo), porquanto. “Reduza, que a pista está molhada.”",
      },
      {
        termo: "“Pois” muda de valor",
        faz: "Antes do verbo, explica: “Corra, pois o ônibus vai sair.” Depois do verbo, entre vírgulas, conclui: “O ônibus vai sair; corra, pois.”",
      },
      {
        parte: "4. Substantivas: sujeito e objetos",
        termo: "Substantivas",
        faz: "Valem por um substantivo e trocam por “isso”: subjetiva, objetiva direta, objetiva indireta, completiva nominal, predicativa e apositiva.",
        pista: "“Desconfio de que” é objetiva indireta. “Tenho receio de que” é completiva nominal.",
      },
      {
        termo: "Teste do “isso”",
        faz: "Troque a oração por “isso” (ou “disso”, “nisso”). Se a frase continuar de pé, é substantiva. Começa por “que” ou “se” (conjunção integrante), que só liga e não tem função própria.",
      },
      {
        termo: "Subjetiva",
        faz: "A oração é o sujeito. Aparece depois de “é importante”, “é preciso”, “é claro”, “convém”, “parece”: “é claro que a prova será difícil” → isso é claro. Não é complemento de “claro”. Reduzida: “é proibido fumar”. O verbo da principal fica no singular.",
      },
      {
        termo: "Subjetiva com “se”",
        faz: "Verbo transitivo direto + “se” + oração com “que”: a oração é o sujeito (voz passiva). “Estima-se que os gastos tenham subido” = isso é estimado; “afirma-se que…”; “não se ignora que…”. Não é complemento.",
      },
      {
        termo: "Objetiva direta",
        faz: "Objeto direto em forma de oração: “disse que viria”; “não sei se ele vem” (o “se” integrante quase sempre abre objetiva direta); reduzida: “mandei-o sair”. Em “fazer com que”, o “com” é só reforço, e a oração continua objetiva direta.",
      },
      {
        termo: "Objetiva indireta",
        faz: "Objeto indireto em forma de oração, com a preposição que o verbo pede: “desconfio de que mentiu”; “discordo de que aumentem a multa” (discordo disso); reduzida: “insisti em falar com o chefe”.",
      },
      {
        termo: "Integrante escondido",
        faz: "Às vezes o “que” some e a oração continua substantiva: “Espero (que) cheguem cedo.”",
      },
      {
        parte: "5. Substantivas: outras funções",
        termo: "Completiva nominal",
        faz: "Completa um nome (substantivo ou adjetivo), sempre com preposição: “tenho medo de que chova”; “a certeza de que vou passar me acalma” (a certeza disso); reduzida: “tenho receio de errar”.",
      },
      {
        termo: "Preposição que pode sair",
        faz: "Antes de objetiva indireta ou completiva nominal, há quem aceite tirar a preposição: “estava desejoso (de) que viesse”; “duvidei (de) que fosse rápido”. Na prova, prefira com preposição, mas saiba que a forma sem ela pode ser aceita.",
      },
      {
        termo: "Apositiva",
        faz: "Explica um termo anterior, quase sempre depois de dois-pontos: “Tenho um objetivo: que eu passe logo.” / “Tenho um objetivo: passar logo.”",
      },
      {
        termo: "Predicativa",
        faz: "Vem depois de verbo de ligação e dá a característica do sujeito: “a meta é que todos voltem bem”; reduzida: “a meta é zerar os acidentes”.",
      },
      {
        termo: "Subjetiva × predicativa",
        faz: "O artigo decide. “Certo é que todos querem passar” (isso é certo: subjetiva). “O certo é que todos querem passar” (o certo é isso: predicativa). Com artigo ou pronome antes do adjetivo, é predicativa.",
      },
      {
        termo: "Agente da passiva",
        faz: "Oração que faz o papel de agente na voz passiva: “as vagas foram conquistadas por quem estudou”.",
      },
      {
        termo: "Justapostas",
        faz: "Começam sem conjunção, com palavra de pergunta (quem, quanto, qual, como, onde, quando, por que): “ignoro quem saiu”; “descobri quando ele começou a desconfiar”; “falava a quem quisesse ouvir”. Ainda trocam por “isso”, então são substantivas.",
      },
      {
        termo: "Substantiva nas questões",
        faz: "“É a primeira vez, desde a mudança da lei, que a medida é aplicada”: tire o trecho entre vírgulas e veja “isso é a primeira vez” → o “que” é integrante e a oração é sujeito. Em “dizendo que precisam ajudar”, o “que” só liga; a função é da oração inteira (objeto de “dizendo”).",
      },
      {
        parte: "6. Adjetivas: restritiva × explicativa",
        termo: "Adjetivas",
        faz: "Valem por um adjetivo e começam por pronome relativo. Restritiva, sem vírgula: escolhe parte do grupo. Explicativa, com vírgula: vale para o grupo todo.",
      },
      {
        termo: "Adjetiva vale por um adjetivo",
        faz: "“O time que venceu” = “o time vencedor”. A oração se liga a um substantivo que vem antes (o antecedente) e faz o papel de adjunto adnominal dele. Começa por pronome relativo: que, quem, o qual, cujo, onde, como.",
      },
      {
        termo: "Explicativa",
        faz: "Com vírgula. Acrescenta um dado sobre um ser já definido e vale para ele todo: “Meu irmão, que mora no interior, estuda on-line” (tenho um irmão só, e ele mora no interior).",
      },
      {
        termo: "Restritiva",
        faz: "Sem vírgula. Separa uma parte do grupo: “Meu irmão que mora no interior estuda on-line” (tenho mais de um irmão; só o do interior estuda on-line).",
      },
      {
        termo: "Tirar a vírgula muda o sentido",
        faz: "A explicativa vira restritiva e o sentido muda, mas em geral não surge erro de gramática. Se o item disser que tirar as vírgulas deixa a frase incorreta, desconfie; se disser que muda o sentido, costuma estar certo.",
      },
      {
        termo: "Adjetivo entre vírgulas",
        faz: "Vale a mesma ideia para um adjetivo: “O menino, cansado, foi dormir” (só acrescenta) × “O menino cansado foi dormir” (escolhe qual menino).",
      },
      {
        termo: "Restrição impossível",
        faz: "Ser único não aceita restritiva, e a vírgula é obrigatória: “O Sol, que é uma estrela, aquece a Terra”; “A Constituição Federal, que é de 1988, …”. Sem vírgula, daria a ideia de que existem vários.",
      },
      {
        parte: "7. Adjetivas nas questões",
        termo: "Vírgula antes do relativo",
        faz: "Relativo logo depois de vírgula indica explicativa, mesmo que a frase pareça escolher um tipo: “… levado às refinarias, que separam o óleo” é explicativa. Com “cujo” entre vírgulas, também: “as bombas, cujo uso não é restrito, …”.",
      },
      {
        termo: "“Que seja” revela a adjetiva",
        faz: "“Uma economia pautada na ética” = “uma economia que seja pautada na ética”. Pôr “que seja” só deixa o relativo à vista: não muda o sentido nem cria erro.",
      },
      {
        termo: "Relativo repetido pode sair",
        faz: "Em “um equilíbrio que afeta todos e que se aproxima do limite”, o segundo “que” pode cair: “que afeta todos e se aproxima do limite”.",
      },
      {
        termo: "Vírgula que não é da adjetiva",
        faz: "“Fomos, mesmo cansados, a um posto que funcionava à noite”: a vírgula fecha o trecho “mesmo cansados”. A oração “que funcionava à noite” não tem vírgula própria e é restritiva.",
      },
      {
        termo: "Explicativas que classificam",
        faz: "Explicativas em sequência podem definir e agrupar seres: “os carros, que são veículos leves, …; os caminhões, que são pesados, …”.",
      },
      {
        termo: "Adjetiva com comparação dentro",
        faz: "Uma explicativa pode trazer outra ideia dentro dela: “… os estudos, que se concentravam mais na teoria do que na prática” explica e, ao mesmo tempo, compara.",
      },
      {
        termo: "Relativo × integrante na mesma frase",
        faz: "“Temos alunos que trabalham, dizendo que precisam ajudar a família”: o 1º “que” retoma “alunos” (relativo, sujeito de “trabalham”); o 2º só liga (integrante; a oração é objeto de “dizendo”).",
      },
      {
        parte: "8. Adverbiais: causa, consequência e condição",
        termo: "Adverbiais",
        faz: "Valem por um advérbio: causa, consequência, condição, concessão, comparação, conformidade, finalidade, proporção e tempo.",
      },
      {
        termo: "Adverbial = circunstância",
        faz: "Faz o papel de adjunto adverbial, como um advérbio com verbo: “sairemos à noite” → “sairemos quando ela chegar”. Começa por conjunção subordinativa.",
      },
      {
        termo: "Causal",
        faz: "Dá a causa, que acontece antes do fato: porque, visto que, já que, uma vez que, como (no início), porquanto, que. “Como faltou luz, acendemos a lanterna.” “Haja vista” também indica causa (= por causa de).",
      },
      {
        termo: "Causa × explicação",
        faz: "A causa também explica, e às vezes a diferença é fina. Na dúvida, veja se o fato aconteceu antes e provocou o outro (causa) ou se só justifica uma fala ou uma ordem (explicação).",
      },
      {
        termo: "Consecutiva",
        faz: "Dá a consequência: “que” depois de tão, tanto, tal, tamanho ou cada; também de modo que, de sorte que, de forma que. “Choveu tanto que a pista fechou”; “a prova era tão forte que dispensava outras”.",
      },
      {
        termo: "Condicional",
        faz: "Hipótese: se, caso, contanto que, desde que, salvo se, exceto se, a não ser que, a menos que, sem que. O verbo vai ao subjuntivo: “caso pague, exija o recibo”; “sem que estude, não passa” (= se não estudar).",
      },
      {
        termo: "“Uma vez que” e “desde que”",
        faz: "Com subjuntivo, indicam condição: “uma vez que pague, receberá” (se pagar). Com indicativo, “uma vez que” é causa: “uma vez que pagou, recebeu”. “Desde que” pode ser condição (“desde que estude”) ou tempo (“desde que chegou”).",
      },
      {
        parte: "9. Adverbiais: concessão, tempo e finalidade",
        termo: "Concessiva",
        faz: "Um fato que deveria impedir o outro, mas não impede: embora, ainda que, mesmo que, conquanto, posto que, se bem que, por mais que, apesar de que, malgrado. Verbo no subjuntivo: “Embora estivesse cansado, terminou o plantão.”",
      },
      {
        termo: "Concessiva com outra cara",
        faz: "“Por mais cuidadoso que seja, precisa revisar”; “pobres que sejam, pagam as contas” (= ainda que sejam pobres); “os obstáculos, que sejam muitos, não o desanimam”.",
      },
      {
        termo: "“Apesar de” + infinitivo",
        faz: "Com preposição, o verbo vai ao infinitivo: “apesar de ser engenheiro, errava as contas” = “por mais que fosse engenheiro, …”. Trocar um pelo outro exige ajustar o verbo.",
      },
      {
        termo: "“Não obstante” duplo",
        faz: "Com subjuntivo, é concessiva: “não obstante tenha medo, segue em frente”. Com indicativo, é adversativa (coordenada): “estudei pouco, não obstante passei”.",
      },
      {
        termo: "Concessiva × adversativa",
        faz: "As duas opõem ideias, mas o peso muda. Com “mas”, a ideia que vem depois dele é a mais forte. Com “embora”, a ideia que vem junto dele é a mais fraca. Por isso “mas valorizam o lazer” não equivale a “embora valorizem o lazer”.",
      },
      {
        termo: "Temporal",
        faz: "Tempo: quando, enquanto, antes que, depois que, logo que, assim que, sempre que, todas as vezes que, desde que, agora que, mal (= assim que). “Mal saiu, o ônibus passou.”",
      },
      {
        termo: "Final",
        faz: "Finalidade: para que, a fim de que, que, porque (= para que), de modo que. “Explico para que você entenda.” Reduzida: “para” + infinitivo quase sempre é finalidade: “lutam para sobreviver”.",
      },
      {
        parte: "10. Adverbiais: proporção, comparação e conformidade",
        termo: "Proporcional",
        faz: "Um fato cresce ou diminui junto com o outro: à medida que, à proporção que, ao passo que, quanto mais… mais, quanto menos… menos. “À medida que o tempo passa, a confiança aumenta.”",
      },
      {
        termo: "Proporção em par",
        faz: "Em “tanto mais me incomoda quanto menos reclama”, a oração com “quanto” é a proporcional, e a outra é a principal.",
      },
      {
        termo: "Comparativa",
        faz: "Compara: como, assim como, tal qual, tal como, mais (do) que, menos (do) que, tanto quanto. O verbo costuma ficar escondido: “corre tanto quanto o irmão (corre)”. “Como um detetive que junta pistas, …” = assim como (comparação).",
      },
      {
        termo: "Conformativa",
        faz: "Algo ocorre de acordo com outra coisa: conforme, consoante, segundo, como (= conforme). “Tudo correu conforme o planejado”; “como mostram os estudos, …” (= conforme mostram).",
      },
      {
        termo: "Circunstância sem verbo",
        faz: "Expressões sem verbo também carregam esses sentidos: “com a chegada de novas variantes, os casos subiram” traz causa.",
      },
      {
        parte: "11. Reduzidas: como desenvolver",
        termo: "Reduzidas",
        faz: "Verbo no infinitivo, gerúndio ou particípio, sem conectivo. Para desenvolver, ponha o conectivo e conjugue o verbo: “Ao chegar” vira “Quando chegar”.",
      },
      {
        termo: "Desenvolvida × reduzida",
        faz: "Desenvolvida tem conectivo (conjunção ou pronome relativo) e verbo conjugado. Reduzida não tem conectivo, o verbo fica numa forma nominal e pode vir preposição antes. É mais curta.",
      },
      {
        termo: "Três tipos de reduzida",
        faz: "De infinitivo (“ao me ver, não fale” = quando me vir), de gerúndio (“vi alguém chorando” = que chorava) e de particípio (“terminado o serviço, saiu” = assim que terminou).",
      },
      {
        termo: "Cuidado ao desenvolver",
        faz: "Mantenha o tempo e a voz combinando com a oração principal. “Certas pólvoras, submetidas ao calor, explodem” → “caso sejam submetidas ao calor, explodem”. Usar “caso fossem” obrigaria a trocar por “explodiriam”.",
      },
      {
        termo: "Mais de um sentido",
        faz: "Algumas reduzidas aceitam mais de uma leitura: “em se plantando, tudo dá” = quando se planta (tempo) ou se plantar (hipótese). O contexto decide.",
      },
      {
        termo: "Reduzidas fixas",
        faz: "Algumas não se desenvolvem: “coube-nos pagar a conta”; “além de ser rápido, era gentil”; “em vez de reclamar, ajude”; “longe de desanimar, animou-se”; “não faz outra coisa senão estudar”. Não perca tempo com elas.",
      },
      {
        parte: "12. Reduzidas: tipos e sentidos",
        termo: "Ao + infinitivo",
        faz: "Tempo: “ao chegar, avise” = quando chegar; “ao coletar um dado” = quando um dado é coletado; “ao estudar em casa” = quando estudam em casa.",
      },
      {
        termo: "A + infinitivo",
        faz: "Condição: “a persistirem os sintomas, procure um médico” = se persistirem.",
      },
      {
        termo: "Por + infinitivo",
        faz: "Causa: “por serem mais seguros, os recibos viraram meio de pagamento” = porque eram mais seguros.",
      },
      {
        termo: "Sem + infinitivo",
        faz: "Concessão: “sem se preparar, passou” (= embora não tenha se preparado). Condição negativa: “sem se preparar, não passará” (= se não se preparar).",
      },
      {
        termo: "Reduzidas substantivas",
        faz: "Subjetiva: “não é certo comprar produto falso”. Objetiva direta: “dizem ter casado”. Objetiva indireta: “a vaga depende de ter constância”. Predicativa: “o jeito é estudar muito”. Completiva: “tinha medo de errar”. Apositiva: “resta uma opção: estudarmos”.",
      },
      {
        termo: "Reduzidas adverbiais",
        faz: "Causal (“passou por estudar muito”), concessiva (“apesar de ter chorado, sorriu”), consecutiva (“aprendeu tanto a ponto de ensinar”), condicional (“sem treinar, ninguém passa”), final (“estudo para passar”), temporal (“ao rever o amigo, emocionou-se”).",
      },
      {
        termo: "Reduzidas adjetivas",
        faz: "“Não é pessoa de abandonar os filhos” (= que abandona); “é o último livro a ser publicado” (= que foi publicado); “li um texto explicando o tema” (= que explicava).",
      },
      {
        termo: "Trocar a reduzida muda o sentido",
        faz: "“… alterar as regras e suprimir o crime” (soma) × “… alterar as regras ao suprimir o crime” (tempo). A frase continua correta, mas o sentido muda.",
      },
      {
        parte: "13. Paralelismo sintático",
        termo: "Paralelismo",
        faz: "Itens coordenados têm a mesma forma: nome com nome, infinitivo com infinitivo, oração com oração.",
      },
      {
        termo: "Quebra de paralelismo",
        faz: "“Tenho um colega inteligente e que é rico” mistura adjetivo com oração. Paralelo: “inteligente e rico” ou “que é inteligente e que é rico”. “Estudo por estar desempregado e porque quero crescer” → “por estar desempregado e por querer crescer”.",
      },
      {
        termo: "Mistura aceita",
        faz: "Adjetivo com locução adjetiva e advérbio com locução adverbial podem se misturar, porque têm o mesmo valor: “ele é rude e sem paciência”; “anda rapidamente e com pressa”.",
      },
      {
        termo: "Conectivos que pedem paralelismo",
        faz: "e, nem, não só… mas também, tanto… quanto, ou… ou, quer… quer, seja… seja. “Não gosto de chuva nem de que faça sol” quebra (nome + oração); “nem de sol” corrige.",
      },
      {
        termo: "“Isto é” e “ou seja”",
        faz: "O que vem antes e depois deles deve ter a mesma forma: “enriqueceu com investimentos, isto é, com ações” (e não “isto é, negociando ações”).",
      },
      {
        termo: "Paralelismo na enumeração",
        faz: "“Perseguição política, racial ou religiosa” pode virar “perseguição por posição política, por raça ou por religião”: mesma preposição + substantivo em todos. Em “uma visão da pista, dos trechos, da quantidade de tráfego”, o “de” + artigo se repete porque “visão” pede “de”.",
      },
      {
        termo: "Nome e oração juntos",
        faz: "“Planejam nova manifestação e interditar a via” mistura nome e infinitivo como complementos de “planejam”: quebra. Corrija para “nova manifestação e a interdição da via”.",
      },
      {
        parte: "14. Paralelismo semântico",
        termo: "Um complemento para dois verbos",
        faz: "Se dois verbos dividem o mesmo complemento, os dois precisam aceitar a mesma regência. “O contrato que assinei e concordei” está errado (concordar pede “com”): “que assinei e com que concordei”. “Gosto e respeito o chefe” → “gosto do chefe e o respeito”.",
      },
      {
        termo: "Complemento que não cabe",
        faz: "“Mande-me tudo sobre o caso e se acharam os documentos”: “mande-me se…” não existe. Use um verbo que aceite os dois: “descubra tudo sobre o caso e se acharam os documentos”.",
      },
      {
        termo: "Paralelismo semântico",
        faz: "As ideias ligadas devem ser do mesmo tipo. “Fez duas operações: uma no morro e outra no pulmão” junta lugar e órgão (até “operação” muda de sentido). “Tem um carro a diesel e um nacional” mistura combustível com origem.",
      },
      {
        termo: "Qualidade com profissão",
        faz: "“Ele é gentil e técnico de informática” liga uma qualidade pessoal a uma profissão como se fossem do mesmo tipo: falta paralelismo semântico.",
      },
      {
        termo: "Quebra de propósito",
        faz: "Em texto literário, a quebra pode ser recurso de estilo: “ficou na empresa três anos e dois aumentos” iguala tempo e dinheiro para mostrar interesse. O contexto dá sentido.",
      },
      {
        termo: "Paralelismo não é regra rígida",
        faz: "É orientação de estilo, não regra obrigatória. A prova raramente diz que a falta de paralelismo é erro de gramática; ela pergunta se há paralelismo ou qual reescrita o mantém.",
      },
      {
        parte: "15. Palavra “que”: classes",
        termo: "Muitas classes do “que”",
        faz: "Pode ser pronome, conjunção, advérbio, substantivo, preposição, interjeição ou só realce. A prova quer saber o papel dele no trecho.",
      },
      {
        termo: "“Que” pronome",
        faz: "Relativo: retoma um nome (“o aluno que estuda passa”). Indefinido: acompanha um nome, = qual ou quais (“sei que intenções você tem”; “que ideia!”). Interrogativo: em pergunta direta ou indireta (“(o) que houve?”; “não sei que fazer”).",
      },
      {
        termo: "Substantivo, advérbio e interjeição",
        faz: "Substantivo leva acento e artigo: “tem um quê de mistério”. Advérbio de intensidade, = quão: “que difícil!”. Interjeição de surpresa: “Quê! Não acredito!”.",
      },
      {
        termo: "“Que” preposição",
        faz: "Vale por “de”: “tenho que sair” (= tenho de sair); “primeiro que tudo”.",
      },
      {
        termo: "“Que” de realce",
        faz: "Pode sair sem mudar nada: “você é que manda” → “você manda”; “quase que caí”. Com “ser + que”, os dois saem juntos: “é a razão que move” → “a razão move”; “daí é que vêm os erros” → “daí vêm os erros”.",
      },
      {
        parte: "16. “Que” conjunção",
        termo: "“Que” integrante",
        faz: "Abre oração substantiva (troca por “isso”): “quero que você venha” (quero isso); “é preciso que estudemos”. Só liga; quem tem função é a oração inteira.",
      },
      {
        termo: "Integrante × relativo",
        faz: "O relativo retoma um nome e pode virar “o qual”: “a carga que apreenderam” (a qual apreenderam). O integrante não retoma nada, e a oração vira “isso”: “sei que apreenderam” (sei isso).",
      },
      {
        termo: "“Que” coordenativo",
        faz: "Explicativo: “estude, que a prova vem aí” (= pois). Adversativo: “culpem todos, que não a mim” (= mas não). Aditivo: “fala que fala” (= fala e fala). Alternativo: “que chova, que faça sol, irei” (= quer… quer).",
      },
      {
        termo: "“Que” subordinativo",
        faz: "Consecutivo: “bebeu tanto que passou mal”. Comparativo: “estudo mais (do) que você”. Final: “faço votos que sejas feliz” (= para que). Concessivo: “estude, pouco que seja” (= ainda que pouco). Temporal: “agora que ia sair, choveu”. Causal: “não fui, que estava doente”.",
      },
      {
        termo: "Dois “que” lado a lado",
        faz: "Em “…que daí é que vêm os erros”, o 1º explica (= pois) e o 2º é só realce. A classe é diferente, mesmo estando juntos.",
      },
      {
        termo: "Consecutiva sem “tão”",
        faz: "“Ele não sai à rua que não encontre um amigo” (= sem encontrar): o “que” traz consequência mesmo sem “tão” ou “tanto” por perto.",
      },
      {
        parte: "17. Função do “que” relativo",
        termo: "Função do “que” relativo",
        faz: "Troque o “que” pelo antecedente e analise a oração: “a carga que apreenderam” dá “apreenderam a carga”, então é objeto direto.",
      },
      {
        termo: "Três passos",
        faz: "1) Separe a oração que começa no “que”. 2) Troque o “que” pelo nome que ele retoma. 3) Analise: a função desse nome é a função do “que”.",
      },
      {
        termo: "Funções possíveis do relativo",
        faz: "Sujeito (“os atletas que representarão o país”); objeto direto (“o fone que você queria”); objeto indireto (“o curso de que preciso”); complemento nominal (“remédios de que tem necessidade”); predicativo (“a pessoa que eu gostaria de ser”); agente da passiva (“o cão por que fui atacado”); adjunto adverbial (“o dia em que chegaram”).",
      },
      {
        termo: "O antecedente fica de fora",
        faz: "O nome retomado não faz parte da oração adjetiva. Em “os processos de produção dos objetos que nos cercam movimentam relações”, o sujeito de “cercam” é o próprio “que”; o trecho antes dele é só o referente. Item que diz que o sujeito é o trecho de fora está errado.",
      },
      {
        termo: "Sujeito é o pronome",
        faz: "Quando o relativo é sujeito, o sujeito é simples e o núcleo é o próprio pronome: “tributos que incidam sobre a riqueza” → sujeito de “incidam” = “que”. Também: “a água, que satura as folhas” (sujeito: “que”).",
      },
      {
        termo: "Mesmo referente, funções diferentes",
        faz: "“O açúcar que não conseguem receber e que sai na urina”: no 1º, o “que” é objeto (não recebem o açúcar); no 2º, é sujeito (o açúcar sai).",
      },
      {
        termo: "Relativo com “se”",
        faz: "“Alguma coisa que se ache escondida” → “alguma coisa se ache escondida”: o “que” é sujeito, não complemento de “ache”.",
      },
      {
        termo: "O relativo liga orações",
        faz: "O relativo retoma o termo anterior e liga a oração principal à adjetiva: “chega alguém para pagar a conta que vence hoje”.",
      },
      {
        parte: "18. Palavra “se”: tipos",
        termo: "Palavra “se”",
        faz: "Apassivador, indeterminador, integrante (“não sei se”), condicional, reflexivo e parte do verbo (“arrepender-se”).",
      },
      {
        termo: "“Se” apassivador",
        faz: "Verbo transitivo direto + “se”: voz passiva, e o verbo concorda com o sujeito. “Vendem-se casas” (casas são vendidas); “espera-se uma prova difícil”; “não se poderiam resolver todas as questões” (o plural prova que é passiva).",
      },
      {
        termo: "“Se” indeterminador",
        faz: "Verbo sem objeto direto (transitivo indireto, intransitivo ou de ligação) + “se”: sujeito indeterminado e verbo sempre no singular. “Precisa-se de técnicos”; “vive-se bem aqui”; “sempre se está sujeito a erro”; “quando se depara com…”; “para se chegar a esse ponto”.",
      },
      {
        termo: "“Se” conjunção",
        faz: "Integrante: abre objetiva direta (“não sei se ele vem”; “pode decidir se o autor será entendido”). Condicional: hipótese (“se estudar, passa”). Causal: = já que, com fato real (“se você gosta dela, por que não a procura?”).",
      },
      {
        termo: "Reflexivo e recíproco",
        faz: "Reflexivo: a pessoa faz a ação em si mesma, e o “se” é objeto: “feriu-se com a faca”; “ele se penteia”; “preparou-se para a missão”; “eles se julgam no direito”. Recíproco: um ao outro: “os irmãos se abraçaram”.",
      },
      {
        termo: "Parte do verbo",
        faz: "Verbo pronominal não vive sem o “se”, e esse “se” não tem função: queixar-se, arrepender-se, atrever-se, candidatar-se, esforçar-se, certificar-se, debruçar-se, render-se, orgulhar-se. Costumam ser intransitivos ou transitivos indiretos.",
      },
      {
        termo: "“Se” de realce",
        faz: "Pode sair sem prejuízo: “vão-se as economias”; “passaram-se anos”; “sorriam-se das lágrimas” (= sorriam). É comum com rir e sorrir.",
      },
      {
        parte: "19. Palavra “se”: como não confundir",
        termo: "Primeiro, olhe o verbo",
        faz: "Transitivo direto + “se” pode ser passiva. Transitivo indireto + “se” nunca é passiva: ou indetermina o sujeito, ou faz parte do verbo.",
      },
      {
        termo: "Teste da passiva",
        faz: "Passe para “ser + particípio”. Se fizer sentido e houver alguém de fora agindo, é passiva: “consertam-se relógios” = relógios são consertados (relógio não conserta a si mesmo); “vacinou-se” = foi vacinado por alguém; “demandava-se eficiência” = eficiência era demandada.",
      },
      {
        termo: "Ação espontânea",
        faz: "Quando nada de fora age e o ser também não age de propósito em si mesmo, o “se” é parte do verbo: “a criança se afogou”; “o barco se partiu”; “as nuvens se movimentam”; “os órgãos se veem pressionados” (= estão pressionados).",
      },
      {
        termo: "Reflexivo exige intenção",
        faz: "Só há reflexivo quando um ser age de propósito em si mesmo: “ele se amarrou ao poste”. Como reflexivo e pronominal se confundem até entre estudiosos, a prova quase sempre compara com a passiva.",
      },
      {
        termo: "Frase ambígua",
        faz: "“Vestiram-se os noivos” pode ser passiva (alguém os vestiu), reflexiva (cada um se vestiu) ou recíproca (um vestiu o outro).",
      },
      {
        termo: "“Tratar-se de” × “tratar”",
        faz: "“Trata-se de crises” (= é sobre): sujeito indeterminado, sempre no singular. Já em “tratava-se a instituição no código”, o verbo é “tratar” transitivo direto: passiva (a instituição era tratada), e o verbo concorda com o sujeito.",
      },
      {
        termo: "Sujeito oracional na passiva",
        faz: "“Afirma-se que a regra é justa” = isso é afirmado: a oração é sujeito, e o agente só não foi dito. “Não se ignora que…” (passiva, sujeito oracional) × “Ninguém ignora que…” (sujeito “ninguém”; a oração é objeto).",
      },
      {
        termo: "“Se” × “que” integrante",
        faz: "“Não sabia se você vinha” = dúvida. “Não sabia que você vinha” = é fato, eu só não sabia. A troca não gera erro, mas muda o sentido.",
      },
      {
        termo: "Dois “se”, classes diferentes",
        faz: "“Trabalhos que vão se beneficiar” (parte do verbo) × “avaliar se o impacto será bom” (integrante). “Se debruçaram sobre o tema” (pronominal) × “para se chegar a esse ponto” (indeterminador).",
      },
      {
        termo: "“Se” puxado para antes",
        faz: "Palavras como “sempre”, “não” e “que” puxam o “se” para antes do verbo: “sempre se encontrava uma alma boa”. A posição não muda o tipo: aqui é passiva (uma alma boa era encontrada).",
      },
      {
        parte: "20. Palavra “como”",
        termo: "Palavra “como”",
        faz: "Causa (no início), comparação, conformidade (igual a “conforme”), qualidade (“atuou como perito”) e modo, em perguntas.",
      },
      {
        termo: "Outras classes do “como”",
        faz: "Verbo comer (“eu não como carne”); interjeição (“Como?!”); conjunção aditiva em par (“tanto corre como nada”; “não só estuda, como revisa”).",
      },
      {
        termo: "Comparação, conformidade e causa",
        faz: "Comparativo: “canta como um profissional”; “agiu como se fosse o chefe”. Conformativo (= conforme): “como todos sabem, …”; “como atestam os estudos, …”. Causal, no início: “como choveu, a pista molhou”.",
      },
      {
        termo: "“Como” relativo",
        faz: "Retoma modo, maneira, forma ou jeito: “a maneira como você fala”. Pode trocar com “pela qual”: “a forma pela qual escolhem” = “a forma como escolhem”.",
      },
      {
        termo: "“Como” = na qualidade de",
        faz: "Funciona como preposição: “joga como atacante”; “teve como prêmio uma medalha”. Também introduz exemplos: “matérias de peso, como português e direito”.",
      },
      {
        termo: "“Como” advérbio",
        faz: "Em pergunta, é advérbio de modo: “como lidar com críticas?”. Também abre oração substantiva sem conjunção: “quero saber como vai” (objeto); “não se sabe como ficarão as leis” (sujeito). Com sentido de “quão”: “descobrimos como eram infelizes” (= quão infelizes).",
      },
      {
        termo: "A prova cobra o sentido",
        faz: "Mais do que o nome da classe, a prova pede o valor do “como”: troque por “conforme”, “porque”, “assim como” ou “na qualidade de” e veja qual mantém o sentido.",
      },
    ],
    cuidado:
      "Pôr ou tirar a vírgula de uma oração adjetiva muda o sentido, mesmo que a frase continue correta. A prova costuma perguntar qual dos dois sentidos ficou. Lembre também: o “que” relativo tem função própria (troque pelo nome que ele retoma), o integrante só liga; e o “se” com verbo transitivo direto forma passiva, com o verbo concordando.",
  },
  questoes: [
    {
      topico: "Orações adjetivas",
      subassunto: "Restritiva e explicativa",
      dificuldade: 5,
      raciocinio: "Perguntar se a oração separa uma parte do grupo ou se vale para todos os elementos citados.",
      enunciado:
        "Compare: “Os agentes que atuaram na serra receberam folga.” e “Os agentes, que atuaram na serra, receberam folga.” Assinale a conclusão correta.",
      alternativas: [
        "Na primeira frase, todos os agentes receberam folga; na segunda, só os que atuaram na serra ganharam o benefício.",
        "As duas frases têm o mesmo sentido, porque a vírgula é um recurso opcional nas orações adjetivas da norma-padrão.",
        "Nas duas frases, “que” é conjunção integrante, e a oração iniciada por ele completa o sentido do verbo “receberam”.",
        "A segunda frase é incorreta, porque as vírgulas separam indevidamente o sujeito “Os agentes” do verbo “receberam”.",
        "Na primeira frase, só parte dos agentes recebeu folga; na segunda, todos os agentes citados atuaram na serra.",
      ],
      correta: 4,
      explicacao:
        "Sem vírgula, a oração é restritiva: separa um grupo menor. Com vírgulas, é explicativa: acrescenta um dado sobre todos os agentes de que se fala.",
      explicacaoErradas:
        "A conclusão que dá folga a todos na primeira frase inverte os valores. A pontuação muda o sentido, portanto ele não é o mesmo. “que” é pronome relativo, pois retoma “agentes”. As vírgulas isolam a oração intercalada, o que é correto.",
      pegadinha:
        "Pensar em vírgula só como erro ou acerto. Aqui, as duas frases estão certas e dizem coisas diferentes.",
      conhecimento:
        "Restritiva não leva vírgula e limita o antecedente. Explicativa leva vírgula e vale para todo o antecedente.",
    },
    {
      topico: "Orações substantivas",
      subassunto: "Completiva nominal e objetiva indireta",
      dificuldade: 4,
      raciocinio: "Trocar a oração por “isso” e ver qual palavra a exige: verbo, nome ou nenhuma das duas.",
      enunciado:
        "Assinale a frase em que a oração entre aspas é subordinada substantiva completiva nominal.",
      alternativas: [
        "A equipe desconfiava “de que a ponte cederia” com o aumento da chuva.",
        "A equipe tinha receio “de que a ponte cedesse” com o aumento da chuva.",
        "Era bem provável “que a ponte cedesse” com o aumento da chuva na serra.",
        "O temor da equipe era “que a ponte cedesse” com o aumento da chuva.",
        "A equipe temia uma só coisa: “que a ponte cedesse” com a chuva da serra.",
      ],
      correta: 1,
      explicacao:
        "A preposição é exigida pelo nome “receio”: receio disso. Oração que completa um nome é completiva nominal.",
      explicacaoErradas:
        "“desconfiava de” tem a preposição exigida pelo verbo: objetiva indireta. “Era provável” forma subjetiva, pois “isso era provável”. Depois de “era”, com “temor” como sujeito, há predicativa. Depois dos dois-pontos, há apositiva.",
      pegadinha:
        "Ver “de que” e marcar objetiva indireta. A diferença está na palavra que pede a preposição: verbo ou nome.",
      conhecimento:
        "A substantiva recebe o nome da função do termo que ela substitui.",
    },
    {
      topico: "Orações adjetivas",
      subassunto: "Função sintática do pronome relativo",
      dificuldade: 5,
      raciocinio: "Isolar a oração adjetiva e trocar “que” pelo antecedente.",
      enunciado: "Assinale a frase em que o pronome relativo “que” exerce a função de objeto direto.",
      alternativas: [
        "A carga que os agentes apreenderam estava sem nota fiscal.",
        "A carga que tombou na serra estava sem a nota fiscal exigida.",
        "A carga a que o laudo se refere estava sem a nota fiscal.",
        "A carga de que o motorista precisava chegou sem nota fiscal.",
        "A carga que parecia suspeita estava sem a nota fiscal exigida.",
      ],
      correta: 0,
      explicacao:
        "Na oração “os agentes apreenderam a carga”, o sujeito é “os agentes”, e “a carga” é objeto direto. O “que” a substitui e assume essa função.",
      explicacaoErradas:
        "Em “que tombou” e “que parecia suspeita”, a carga tomba e parece: o “que” é sujeito. “a que” e “de que” trazem preposição exigida por “refere” e “precisava”: objeto indireto.",
      pegadinha:
        "Dar ao “que” a função do antecedente na oração principal. “A carga” é sujeito de “estava”, mas o “que” é analisado dentro da própria oração.",
      conhecimento:
        "O pronome relativo tem função dentro da oração que inicia, e ela pode ser diferente da função do antecedente.",
    },
    {
      topico: "Orações reduzidas",
      subassunto: "Desenvolvimento sem mudança de sentido",
      dificuldade: 4,
      raciocinio: "Descobrir a relação da reduzida e conferir se o conectivo novo mantém essa relação.",
      enunciado: "Assinale o par em que a oração reduzida foi desenvolvida sem mudança de sentido.",
      alternativas: [
        "“Encerrada a vistoria, a carreta seguiu.” / “Embora a vistoria tivesse acabado, a carreta seguiu.”",
        "“Apesar de conhecer a serra, ele reduziu.” / “Porque já conhecia bem a serra, ele reduziu.”",
        "“Por estar sem placa, o carro foi retido.” / “Caso esteja sem a placa, o carro foi retido.”",
        "“Havendo neblina, a pista será fechada.” / “Caso haja neblina, a pista será fechada.”",
        "“Ao cruzar a divisa, avise o posto mais próximo.” / “Se bem que cruze a divisa, avise o posto.”",
      ],
      correta: 3,
      explicacao:
        "A reduzida de gerúndio apresenta uma hipótese, e a condicional “caso haja” mantém essa relação, com o subjuntivo.",
      explicacaoErradas:
        "“Encerrada a vistoria” indica tempo, e “Embora” traz concessão. “Apesar de” indica concessão, e “Porque” traz causa. “Por estar” indica causa, e “Caso” traz condição. “Ao cruzar” indica tempo, e “Se bem que” traz concessão.",
      pegadinha:
        "Avaliar só se a frase final é correta. Todas as desenvolvidas estão bem escritas: o erro é a relação de sentido.",
      conhecimento:
        "“Ao + infinitivo” costuma indicar tempo. “Por + infinitivo”, causa. “Apesar de + infinitivo”, concessão. Particípio e gerúndio dependem do contexto.",
    },
    {
      topico: "Paralelismo",
      subassunto: "Paralelismo sintático",
      dificuldade: 4,
      raciocinio: "Comparar a forma dos termos ligados pelo conectivo.",
      enunciado: "Assinale a frase que respeita o paralelismo sintático.",
      alternativas: [
        "A operação visa não só reduzir acidentes, como também à prevenção de crimes.",
        "O agente pediu o documento do veículo e que o motorista descesse da cabine.",
        "O curso ensina a abordar veículos e a redigir boletins de ocorrência na rodovia.",
        "A equipe tanto fiscalizou a carga quanto a documentação foi conferida depois.",
        "O relatório da chefia é claro, objetivo e traz precisão nos dados de toda a operação.",
      ],
      correta: 2,
      explicacao:
        "Os dois complementos de “ensina” têm a mesma forma: “a abordar” e “a redigir”.",
      explicacaoErradas:
        "“reduzir” (infinitivo) está ligado a “à prevenção” (substantivo). “o documento” (nome) está ligado a “que o motorista descesse” (oração). “tanto fiscalizou” está na voz ativa, e “quanto ... foi conferida”, na passiva. “claro, objetivo” são adjetivos, e “traz precisão” é um verbo com complemento.",
      pegadinha:
        "Considerar que basta a frase ser compreensível. Paralelismo é simetria de forma entre os termos coordenados.",
      conhecimento:
        "Correlações como “não só... mas também” e “tanto... quanto” exigem a mesma estrutura depois de cada parte.",
    },
    {
      topico: "Palavra “se”",
      subassunto: "Conjunção integrante e outros valores",
      dificuldade: 4,
      raciocinio: "Testar a troca por “isso”, depois o sentido de hipótese, e por último a relação com o verbo.",
      enunciado: "Assinale a frase em que “se” é conjunção integrante.",
      alternativas: [
        "Se a pista for liberada, o comboio seguirá até o posto da divisa.",
        "Liberou-se a pista depois da retirada da carreta tombada na curva.",
        "Aqui se trabalha muito durante as operações de feriado prolongado.",
        "O motorista se arrependeu de ter seguido pela serra durante a chuva.",
        "O chefe quer saber se a pista será liberada até o fim desta tarde.",
      ],
      correta: 4,
      explicacao:
        "A oração “se a pista será liberada” é o objeto de “saber” e pode ser trocada por “isso”: o chefe quer saber isso.",
      explicacaoErradas:
        "“Se a pista for liberada” indica condição. “Liberou-se a pista” é passiva sintética. “se trabalha” indetermina o sujeito. Em “se arrependeu”, o “se” faz parte do verbo pronominal.",
      pegadinha:
        "Ver “se” no meio da frase e pensar em condição. A oração condicional traz hipótese; a integrante completa outro termo.",
      conhecimento:
        "O “se” integrante aparece depois de verbos como saber, perguntar e verificar, com sentido de dúvida.",
    },
    {
      topico: "Palavra “como”",
      subassunto: "Valores semânticos",
      dificuldade: 4,
      raciocinio: "Trocar “como” por “conforme”, “porque”, “na qualidade de” ou “tal qual” em cada frase.",
      enunciado: "Assinale a frase em que “como” tem valor de conformidade.",
      alternativas: [
        "Como previa o plano, a pista foi fechada às dez da noite.",
        "Como a chuva aumentou, a pista foi fechada às dez da noite.",
        "O servidor atuou como perito na apuração daquele acidente.",
        "A neblina de hoje é densa como a da semana passada na serra.",
        "Ninguém sabe como a carreta conseguiu sair da pista da serra.",
      ],
      correta: 0,
      explicacao:
        "A troca funciona: “Conforme previa o plano”. O fato aconteceu de acordo com o que outra fonte previa.",
      explicacaoErradas:
        "“Como a chuva aumentou” indica causa e pode ser trocado por “porque”. “como perito” indica qualidade. “densa como” indica comparação. “sabe como” indica modo, em pergunta indireta.",
      pegadinha:
        "Ver “como” no início e marcar causa. No início, o valor pode ser causal ou conformativo: a troca é que decide.",
      conhecimento:
        "No início do período, “como” é causal quando traz o motivo do fato principal, e conformativo quando indica a fonte ou o modelo.",
    },
    {
      topico: "Coordenação e subordinação",
      subassunto: "Contagem de orações e realce",
      dificuldade: 5,
      raciocinio: "Retirar o “ser + que” e ver se a frase continua completa.",
      enunciado: "Assinale a frase que forma período simples, com uma única oração.",
      alternativas: [
        "A equipe apreendeu a carga e liberou a carreta no feriado.",
        "Foi a equipe do posto que apreendeu a carga no feriado.",
        "A equipe informou que apreendeu a carga no feriado.",
        "A equipe apreendeu a carga quando o feriado começou.",
        "A equipe que apreendeu a carga trabalhou no feriado.",
      ],
      correta: 1,
      explicacao:
        "“Foi... que” é expressão de realce. Sem ela, a frase segue completa: “A equipe do posto apreendeu a carga no feriado”. Há um só verbo.",
      explicacaoErradas:
        "“apreendeu” e “liberou” formam duas coordenadas. “informou” tem oração objetiva direta. “quando o feriado começou” é adverbial temporal. “que apreendeu a carga” é adjetiva restritiva.",
      pegadinha:
        "Contar dois verbos e concluir que há duas orações. Só se conta verbo que tenha função própria na frase.",
      conhecimento:
        "Expressões de realce com “ser” e “que” não formam oração. Locução verbal também vale por um só verbo.",
    },
  ],
};

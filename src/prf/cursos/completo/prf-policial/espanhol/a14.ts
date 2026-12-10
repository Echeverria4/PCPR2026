import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-14",
  resumo: {
    ideia:
      "O espanhol parece muito com o português, mas muda na divisão das sílabas, na sílaba forte, no gênero e no sentido de várias palavras. Esta aula ensina a separar sílabas, usar sinônimos e antônimos na leitura e identificar os falsos amigos que mudam o sentido do texto. São 12 blocos: Silabeo e consoantes; Ditongo, tritongo e hiato; Sinônimos e antônimos; Divergências e heterotônicos; Heterogenéricos; Falsos amigos nas ações; Falsos amigos de trabalho e trânsito; Falsos amigos de tempo, corpo e medidas; Falsos amigos de qualidades e conectivos; Falsos amigos de comida e cozinha; Falsos amigos de casa e cotidiano; Pegadinhas.",
    itens: [
      {
        parte: "1. Silabeo e consoantes",
        termo: "O que é silabeo",
        faz: "Silabeo é a divisão das palavras em sílabas (do verbo silabear). Saber separar sílabas ajuda na pronúncia, na acentuação e na quebra de linha.",
      },
      {
        termo: "Vogais e consoantes",
        faz: "O espanhol tem 5 vogais (a, e, i, o, u) e 22 consoantes. Não existe sílaba sem vogal, mas existe sílaba só de vogal: a-é-re-o.",
      },
      {
        termo: "Uma consoante entre vogais",
        faz: "Ela sempre fica com a vogal que vem depois: ca-mi-no, mo-tor, a-vi-so.",
        pista: "Por isso, separar “ve-lo-cid-ad” é erro; o certo é ve-lo-ci-dad, unindo o d ao a.",
      },
      {
        termo: "Duas consoantes entre vogais",
        faz: "Em regra, a primeira fica com a vogal anterior e a segunda vai com a seguinte: par-te, cam-po, car-ga.",
        pista: "A exceção são os dígrafos e os grupos inseparáveis com l ou r.",
      },
      {
        termo: "Três consoantes entre vogais",
        faz: "Em geral, as duas primeiras ficam antes e a terceira vai depois: cons-tar, trans-por-te. Se as duas últimas formam grupo com l ou r, fica 1 antes e 2 depois: com-prar, en-trar.",
      },
      {
        termo: "Quatro consoantes entre vogais",
        faz: "Dividem-se duas para cada lado, porque as duas últimas sempre formam grupo inseparável: cons-truir, ins-cri-bir, abs-trac-to.",
      },
      {
        termo: "Dígrafos ch, ll e rr",
        faz: "Cada par representa um único som e nunca se separa: co-che, ca-lle, ca-rre-te-ra, pe-rro.",
        pista: "Diferente do português, que divide “car-ro”, o espanhol mantém o rr junto.",
      },
      {
        termo: "Grupos fixos e consoante + h",
        faz: "Os 13 grupos bl, br, cl, cr, dr, fl, fr, gl, gr, pl, pr, tl e tr ficam juntos com a vogal seguinte: ha-blar, cua-dro, re-gla, a-tle-ta. Já consoante seguida de h sempre se separa: des-ha-cer, an-he-lo, ex-hu-mar.",
        pista: "Na norma atual, o grupo tl admite união (a-tle-ta) ou separação (at-le-ta), mas costuma ser ensinado junto.",
      },
      {
        parte: "2. Ditongo, tritongo e hiato",
        termo: "Vogais fortes e fracas",
        faz: "As vogais a, e, o são abertas (fortes). As vogais i, u são fechadas (fracas), mas ganham força quando recebem tilde (í, ú).",
      },
      {
        termo: "Ditongo",
        faz: "É o encontro de duas vogais na mesma sílaba, que não se separam: forte + fraca átona (cau-sa), fraca átona + forte (cie-lo) ou duas fracas diferentes (ciu-dad, cui-da-do).",
      },
      {
        termo: "Tritongo",
        faz: "É o encontro de três vogais na mesma sílaba, sempre no padrão fraca + forte + fraca: lim-piáis, cam-biáis, a-ve-ri-güéis.",
      },
      {
        termo: "Letra y com som de vogal",
        faz: "No fim de palavra ou sílaba, o y soa como i e forma ditongo ou tritongo: ley, hoy, buey.",
      },
      {
        termo: "Hiato de vogais fortes",
        faz: "Duas vogais fortes (a, e, o) juntas sempre ficam em sílabas separadas: re-al, ca-os, po-e-ta, hé-ro-e.",
      },
      {
        termo: "Hiato com fraca acentuada",
        faz: "Quando i ou u é a vogal forte do encontro, recebe tilde e separa a sílaba: pa-ís, ra-íz, ba-úl, dí-a, grú-a, flú-or.",
        pista: "Essa tilde é obrigatória mesmo contra as regras gerais de acentuação.",
      },
      {
        termo: "Hiato de vogais iguais",
        faz: "Duas vogais idênticas sempre se separam, mesmo sendo fracas: le-er, co-o-pe-rar, an-ti-in-cen-dios, ti-i-ta.",
      },
      {
        termo: "Letra h entre vogais",
        faz: "O h é mudo e não impede ditongo nem hiato: ahu-mar e ahu-yen-tar mantêm ditongo; ve-hí-cu-lo, bú-ho, a-ho-ra e ba-hí-a formam hiato.",
      },
      {
        parte: "3. Sinônimos e antônimos",
        termo: "Semântica e leitura",
        faz: "Semântica estuda o significado das palavras no contexto. Em prova, saber sinônimos e antônimos decide se uma troca mantém ou destrói a ideia do texto.",
      },
      {
        termo: "Sinonímia total",
        faz: "Duas palavras da mesma classe podem ser trocadas no mesmo contexto sem mudar o sentido: empezar e comenzar; marido e esposo.",
        pista: "A sinonímia total (ou estrita) é rara; a parcial domina os textos.",
      },
      {
        termo: "Sinonímia parcial",
        faz: "Uma palavra troca por certo sinônimo em uma frase, mas não em outra. Em “el camión se detuvo”, detenerse é parar; em “el agente detuvo al sospechoso”, detener é prender (quem é preso é el detenido).",
        pista: "Parar e prender são sinônimos parciais de detener, mas não se trocam entre si.",
      },
      {
        termo: "Sinonímia conceitual",
        faz: "Palavras diferentes apontam para o mesmo referente e têm exatamente o mesmo significado básico: dentista e odontólogo; vivienda e morada; morir e fallecer.",
      },
      {
        termo: "Sinonímia referencial",
        faz: "Termos que retomam o mesmo elemento no texto, mas sem terem exatamente o mesmo sentido: chamar um “camión” de “vehículo”, ou uma “multa” de “sanción”.",
        pista: "É muito usada para evitar repetição sem perder a ligação com o termo anterior.",
      },
      {
        termo: "Sinonímia contextual",
        faz: "Palavras que só funcionam como equivalentes em certa situação: “caso duro” (difícil), “suelo duro” (firme) e “castigo duro” (severo).",
      },
      {
        termo: "Sinonímia de conotação",
        faz: "O termo ganha valor figurado e subjetivo, afastando-se do sentido literal: dizer que o motorista foi “un rayo” equivale a muito rápido.",
      },
      {
        termo: "Antonímia",
        faz: "Relação entre palavras de sentidos opostos: claro/oscuro, fácil/difícil, seco/mojado, verdad/mentira, añadir/eliminar, largo/corto, ancho/estrecho.",
        pista: "Em questão de interpretação, trocar uma palavra pelo antônimo inverte a ideia e torna o item falso.",
      },
      {
        termo: "Palavras comuns em substituições",
        faz: "Nos textos de prova, valem atenção: acotar (delimitar), mermar (diminuir), abrumador ou aplastante (esmagador) e fallo (decisão judicial, além de falha).",
      },
      {
        parte: "4. Divergências e heterotônicos",
        termo: "Divergência léxica",
        faz: "Léxico é o conjunto de palavras de uma língua. Divergências léxicas são os desacordos entre palavras parecidas do espanhol e do português.",
      },
      {
        termo: "Três tipos de divergência",
        faz: "O prefixo “hetero-” indica diferença: heterotônicos mudam a sílaba forte; heterosemânticos mudam o sentido; heterogenéricos mudam o gênero.",
      },
      {
        termo: "Heterotônicos",
        faz: "Têm grafia igual ou quase igual à do português, mas a sílaba pronunciada com mais força cai em outro lugar.",
      },
      {
        termo: "Heterotônicos com tilde",
        faz: "Quando há tilde no espanhol, a diferença aparece de cara: policía (cí), límite (lí), teléfono (lé), atmósfera (mós), océano (cé), fútbol (fút), cóndor (cón), edén (dén).",
      },
      {
        termo: "Mais heterotônicos com tilde",
        faz: "Também mudam a tônica: demócrata (mó), aristócrata (tó), acróbata (cró), anécdota (néc), imbécil (bé), nitrógeno (tró), oxígeno (xí), régimen (ré), síntoma (sín).",
      },
      {
        termo: "Heterotônicos sem tilde",
        faz: "Sem acento gráfico, só a pronúncia revela a mudança: alcohol (hol), nivel (vel), cerebro (re), alguien (al), lilas (li), terapia (ra), epidemia (de), burocracia (cra), elogio (lo).",
      },
      {
        termo: "Palavras que não são heterotônicas",
        faz: "Médico, célebre, café, azúcar, amigo e veloz têm a mesma sílaba forte nas duas línguas. Questões costumam misturá-las para testar atenção.",
      },
      {
        termo: "Leitura fiel ao texto",
        faz: "Em prova de interpretação, só vale o que o texto afirma ou permite deduzir. Uma frase verdadeira no mundo real está errada se não tiver apoio no texto.",
      },
      {
        parte: "5. Heterogenéricos",
        termo: "Gênero trocado",
        faz: "Heterogenéricos são substantivos parecidos nas duas línguas, mas masculinos em espanhol e femininos em português, ou vice-versa.",
      },
      {
        termo: "Impacto na interpretação",
        faz: "Artigos, pronomes e adjetivos concordam com o gênero do espanhol. Em “el puente nuevo fue cerrado”, o masculino liga “cerrado” a “puente” (a ponte).",
      },
      {
        termo: "Masculinos em espanhol",
        faz: "São masculinos em espanhol (e femininos em português): el color (a cor), el dolor (a dor), el puente (a ponte), el origen (a origem), el desorden (a desordem), el énfasis (a ênfase).",
        pista: "Também entram: el estante (a estante), el estreno (a estreia), el cutis (a cútis), el aguardiente (a aguardente), el lapicero (a lapiseira) e el árbol (a árvore).",
      },
      {
        termo: "Regra do final -aje",
        faz: "Substantivos terminados em -aje são masculinos em espanhol: el viaje (a viagem), el mensaje (a mensagem), el paisaje (a paisagem), el garaje (a garagem), el equipaje (a bagagem).",
      },
      {
        termo: "Femininos em espanhol",
        faz: "São femininos em espanhol (e masculinos em português): la sangre (o sangue), la nariz (o nariz), la leche (o leite), la miel (o mel), la sonrisa (o sorriso), la cárcel (o cárcere).",
        pista: "Também entram: la labor (o trabalho), la baraja (o baralho), la hiel (o fel), la contrata (o contrato de obra), la hamburguesa (o hambúrguer), la sal (o sal) e la señal (o sinal).",
      },
      {
        termo: "Regra do final -umbre",
        faz: "Substantivos terminados em -umbre são femininos em espanhol: la costumbre (o costume), la legumbre (o legume), la cumbre (o cume).",
      },
      {
        parte: "6. Falsos amigos nas ações",
        termo: "Cognatos e falsos amigos",
        faz: "Cognatos são palavras com a mesma raiz. Falsos cognatos (heterosemânticos ou falsos amigos) parecem com o português na forma, mas têm sentido diferente.",
        pista: "Se a tradução pelo português soar estranha na frase, desconfie logo de falso amigo.",
      },
      {
        termo: "Apagar, borrar e prender",
        faz: "Apagar é desligar aparelho ou extinguir fogo (apagó el motor). Borrar é apagar algo escrito ou salvo (borró el registro). Prender é acender ou deter.",
      },
      {
        termo: "Acordar, despertar e concertar",
        faz: "Acordar é combinar; acordarse é lembrar-se. Acordar do sono é despertar. Concertar é combinar ou marcar; consertar é arreglar ou reparar.",
        pista: "Ex.: El testigo despertó temprano y concertó una cita en la comisaría.",
      },
      {
        termo: "Ações policiais e de gestão",
        faz: "Arrestar e apresar = prender/deter. Cachear = revistar alguém. Asignar = atribuir. Acreditar = creditar valor ou comprovar. Atestar = lotar ou testemunhar.",
      },
      {
        termo: "Movimento e distância",
        faz: "Alejar = afastar. Alargar = alongar o comprimento (alargar a largura é ensanchar). Brincar = pular/saltar (brincar é jugar). Acostarse = deitar-se. Acudir = comparecer. Asistir = frequentar ou auxiliar.",
      },
      {
        termo: "Fala, papéis e pagamento",
        faz: "Contestar = responder. Firmar = assinar. Fechar = datar (fechar porta é cerrar). Cancelar = pagar conta ou anular. Calar = penetrar; callar = ficar calado.",
      },
      {
        termo: "Contato e uso de objetos",
        faz: "Pegar = bater ou colar (pegar algo é tomar/agarrar). Quitar = tirar/remover. Tirar = jogar ou puxar. Prestar = emprestar. Reparar = consertar ou notar. Desenvolver = desembrulhar.",
        pista: "Em espanhol, desenvolver é desarrollar, e colar também pode ser encolar (colar líquido = coar).",
      },
      {
        termo: "Cozinha, trato e sentimentos",
        faz: "Abonar = adubar ou pagar. Aceitar = lubrificar com óleo (aceitar é aceptar). Adobar e aliñar = temperar. Colar = coar. Afeitarse = barbear-se. Agasajar = acolher; halagar = elogiar.",
        pista: "Nos sentimentos: aborrecer = odiar; enojar = irritar; extrañar = sentir saudade ou estranhar; desquitarse = vingar-se.",
      },
      {
        parte: "7. Falsos amigos de trabalho e trânsito",
        termo: "Vias e veículos",
        faz: "Calzada é a pista dos veículos; a calçada de pedestres é acera ou vereda. Coche = carro; carretera = rodovia; carro = carroça (ou carro em algumas regiões); autobús = ônibus; faro = farol.",
      },
      {
        termo: "Polícia e ocorrências",
        faz: "Comisaría = delegacia. Esposas = algemas (ou cônjuges). Presunto = suposto/suspeito (o alimento é jamón). Apresado = detido (apressado é apresurado). Trampa = armadilha. Ronda = rodada ou patrulha.",
        pista: "Bala = projétil; botiquín = estojo de primeiros socorros.",
      },
      {
        termo: "Escritório e profissões",
        faz: "Oficina = escritório; oficina de consertos é taller. Escritorio = escrivaninha. Dependiente = vendedor/balconista. Despido = demissão (sem roupa é desnudo). Dirección = endereço ou direção.",
      },
      {
        termo: "Documentos e estudo",
        faz: "Firma = assinatura. Carpeta = pasta de papéis. Cita = encontro ou reunião marcada. Encuesta = pesquisa. Aula = sala de aula (a aula em si é clase). Asignatura = matéria. Beca = bolsa de estudos.",
        pista: "Experto = especialista; competencia = concorrência ou atribuição; apuntador = quem anota ou dita.",
      },
      {
        termo: "Salário e dinheiro",
        faz: "Nómina = folha de pagamento (ou lista). Sueldo = salário. Neto = valor líquido (neto de família é nieto). Billete = cédula ou passagem. Billetera = carteira de dinheiro; cartera = pasta, bolsa ou carteira; carné = documento.",
      },
      {
        termo: "Mil millones e billón",
        faz: "Em espanhol, mil millones equivale a 1 bilhão; billón equivale a 1 trilhão. Trocar os dois altera o valor do texto em mil vezes.",
        pista: "Doce é o número 12; doce de comer é dulce.",
      },
      {
        termo: "Comércio, bens e valores",
        faz: "Propina = gorjeta (não suborno). Tasa = taxa (xícara é taza). Pago = pagamento. Inversión = investimento (invertir = investir). Venta = venda (não ventar). Sitio = lugar ou site (chácara é finca). Predio = terreno/propriedade.",
        pista: "Cancelar en efectivo = pagar em dinheiro; cancelar con tarjeta = pagar com cartão; abono = adubo ou passe.",
      },
      {
        parte: "8. Falsos amigos de tempo, corpo e medidas",
        termo: "Tempo e acaso",
        faz: "Rato = pouco tempo, instante (o animal é ratón). Luego = depois (logo/em breve é pronto). Todavía = ainda (todavia/porém é sin embargo). Fecha = data. Suceso = acontecimento. Azar = acaso (azar é mala suerte).",
      },
      {
        termo: "Medidas e distância",
        faz: "Largo = comprido; largo (em largura) é ancho; estreito é angosto. Cerca = perto (cerca de terreno é valla). Despacio = devagar.",
        pista: "Ex.: La carretera es larga y estrecha (A rodovia é comprida e estreita).",
      },
      {
        termo: "Cores e cabelo",
        faz: "Rojo = vermelho (roxo é morado). Rubio = loiro (ruivo é pelirrojo). Cana = cabelo branco. Pelado = careca. Pelo = cabelo da cabeça (pelo do corpo é vello).",
      },
      {
        termo: "Partes do corpo",
        faz: "Cuello = pescoço (coelho é conejo). Cadera = quadril (cadeira é silla). Frente = testa (na frente é delante). Talón = calcanhar. Rasgo = traço do rosto ou característica.",
        pista: "Costa é litoral; costas é espalda. Sem o til, ano é ânus; com til, año é ano.",
      },
      {
        termo: "Família e vínculos",
        faz: "Apellido = sobrenome (apelido é apodo ou alias). Embarazada = grávida (embarazo = gravidez). Enamorado = apaixonado (namorado é novio). Celos = ciúmes (celoso = ciumento).",
        pista: "Niño = criança/menino (ninho é nido); pareja = casal; crianza = criação/educação.",
      },
      {
        termo: "Estados físicos e hábitos",
        faz: "Zurdo = canhoto (surdo é sordo). Flaco = magro (fraco é débil). Borracha = bêbada (borracha escolar é goma). Jubilación = aposentadoria (jubilado = aposentado).",
      },
      {
        parte: "9. Falsos amigos de qualidades e conectivos",
        termo: "Conectivos e expressões",
        faz: "Sin embargo = porém, contudo. Sino = mas sim, senão. En cambio = por outro lado. En cuanto = assim que. Traído = trazido (traído por traição é traicionado).",
        pista: "Acaecer = acontecer; alquilo = eu alugo (aquilo é aquello); fijar = fixar/marcar.",
      },
      {
        termo: "Elogio que parece ofensa",
        faz: "Exquisito = delicioso, refinado (esquisito é raro ou excéntrico). Bárbaro = ótimo, incrível (além de cruel). Rico = gostoso (além de rico). Chulo = estiloso (ou arrogante).",
      },
      {
        termo: "Tom negativo ou trocado",
        faz: "Espantoso = horrível (o que causa admiração é extraordinario). Pesado = chato ou indigesto. Chata = plana, achatada (chata de incômoda é pesada ou aburrida). Raro = estranho.",
      },
      {
        termo: "Comportamento e caráter",
        faz: "Vago/vaga = preguiçoso, ocioso (vazio é vacío; vaga é vacante). Caprichoso = teimoso. Tonto = bobo. Listo/lista = pronto ou esperto. Malo/mala = ruim, má (mala de viagem é maleta).",
      },
      {
        termo: "Estado de produtos e objetos",
        faz: "Desechable = descartável (desejável é deseable). Desgrasado = desengordurado (desgraçado é desgraciado). Engrasado = lubrificado. Barata = preço baixo (o inseto é cucaracha).",
      },
      {
        termo: "Verdade, sorte e aperto",
        faz: "Cierto = verdadeiro. Apurado = apressado ou em apuros. Reto = desafio (linha reta é recto). Prejuicio = preconceito. Camelo = engano, mentira.",
      },
      {
        termo: "Substantivos de ação parecidos",
        faz: "Brinco = pulo, salto (brinco de orelha é pendiente). Alza = alta, subida (alça é tirante). Agasajo = acolhimento, mimo (agasalho é abrigo). Brega = luta, esforço (de bregar).",
      },
      {
        parte: "10. Falsos amigos de comida e cozinha",
        termo: "Refeições e mesa",
        faz: "Cena = jantar (cena de filme é escena). Sobremesa = conversa à mesa após comer (o doce final é postre). Comedor = sala de jantar. Mantel = toalha de mesa.",
      },
      {
        termo: "Copos, taças e talheres",
        faz: "Copa = taça. Vaso = copo (vaso de flores é florero ou maceta). Taza = xícara. Cubiertos = talheres (taller é oficina).",
      },
      {
        termo: "Utensílios e cozinha",
        faz: "Olla = panela. Estufa = fogão ou aquecedor (estufa de plantas é invernadero). Horno = forno. Tapa = tampa ou petisco (tapas). Garrafa = garrafão/botijão (garrafa comum é botella).",
      },
      {
        termo: "Carnes, massas e lanches",
        faz: "Pasta = massa, macarrão (pasta de papéis é carpeta). Pastel = bolo. Bocadillo = sanduíche. Empanada = pastel assado. Jamón = presunto. Pollo = frango. Pulpo = polvo. Estofado = ensopado.",
      },
      {
        termo: "Legumes, frutas e ervas",
        faz: "Batata = batata-doce (batata comum é patata ou papa). Berro = agrião (grito é berrido). Seta = cogumelo (seta é flecha). Perejil = salsinha. Ciruela = ameixa. Choclo = milho.",
      },
      {
        termo: "Óleos, líquidos e molhos",
        faz: "Aceite = óleo ou azeite. Grasa = gordura ou graxa. Jugo = suco (jugoso = suculento). Salsa = molho (salsinha é perejil). Adobo = tempero.",
      },
      {
        termo: "Salada × salada",
        faz: "Salada em espanhol é o adjetivo “salgada” (la sopa está salada). A salada de folhas chama-se ensalada.",
      },
      {
        parte: "11. Falsos amigos de casa e cotidiano",
        termo: "Cômodos e construções",
        faz: "Balcón = varanda, sacada (balcão é mostrador). Sótano = porão (sótão é buhardilla ou desván). Aposento = quarto/alojamento. Ladrillo = tijolo. Carpa = barraca.",
      },
      {
        termo: "Móveis, cama e limpeza",
        faz: "Silla = cadeira. Cajón = gaveta. Almohada = travesseiro (almofada é almohadilla ou cojín). Funda = fronha ou capa. Escoba = vassoura; cepillo = escova. Campana = sino ou exaustor.",
      },
      {
        termo: "Roupas e bolsas",
        faz: "Abrigo = casaco (abrigado = agasalhado). Saco = paletó ou saco. Albornoz = roupão. Bolsa = sacola; bolso = bolsa feminina (bolso de roupa é bolsillo). Pendiente = brinco ou pendente.",
        pista: "Zapatillas = tênis ou chinelos; zueco = tamanco; careta = máscara.",
      },
      {
        termo: "Materiais e ferramentas",
        faz: "Cartón = papelão (cartão é tarjeta). Clavo = prego (cravo flor é clavel). Cinta = fita. Pluma = caneta ou pena. Calza = calço. Aspas = pás de moinho.",
      },
      {
        termo: "Rua, sujeira e pedaços",
        faz: "Polvo = pó, poeira (o animal é pulpo). Basura = lixo. Barro = lama (bairro é barrio). Cola = fila ou rabo (cola adesiva é pegamento). Cacho e trozo = pedaço; gajo = gomo; trueno = trovão.",
      },
      {
        termo: "Animais que enganam",
        faz: "Cachorro = filhote de mamífero (cão adulto é perro). Oso = urso (osso é hueso). Gallo = galo (galho é rama). Topo = toupeira. Bicho = inseto ou pequeno animal.",
      },
      {
        termo: "Cultura, mídia e lazer",
        faz: "Leyendas = lendas (legendas de filme são subtítulos). Novela = romance/livro. Fantasía = imaginação (fantasia de festa é disfraz). Dibujo = desenho; diseño = design. Palco = camarote (palco é escenario).",
        pista: "Hinchada = torcida; balón = bola (balão é globo); pipa = cachimbo (pipa de brincar é cometa); lienzo = tela (lenço é pañuelo).",
      },
      {
        termo: "Profissões e termos soltos",
        faz: "Buzo = mergulhador. Bañero = salva-vidas. Cueca = dança folclórica (a peça íntima é calzoncillo). Latir = pulsar do coração (latir de cão é ladrar). Juguete = brinquedo.",
      },
      {
        parte: "12. Pegadinhas",
        termo: "Separar ch, ll e rr",
        faz: "Quem aplica a regra do português escreve “car-re-te-ra” ou “cal-le”. Em espanhol, rr, ll e ch são inseparáveis: ca-rre-te-ra, ca-lle, co-che.",
      },
      {
        termo: "Tratar iu e ui como hiato",
        faz: "Pela norma atual de 2010, duas vogais fracas diferentes formam ditongo: ciu-dad, jui-cio, cui-da-do. Só vogais iguais se separam em hiato: an-ti-in-cen-dios.",
      },
      {
        termo: "Esquecer o y no fim da palavra",
        faz: "Em ley, hoy e buey, o y tem som de i e conta como vogal na sílaba, formando ditongo ou tritongo.",
      },
      {
        termo: "Ler heterotônicos como em português",
        faz: "Polícia, nível, cérebro e álcool mudam a sílaba forte em espanhol: po-li-CÍ-a, ni-VEL, ce-RE-bro, al-co-HOL. Já médico e célebre mantêm a mesma sílaba forte.",
      },
      {
        termo: "Traduzir falso amigo ao pé da letra",
        faz: "Ler “reto” como linha reta, “presunto” como comida, “polvo” como animal ou “todavía” como porém muda completamente o sentido da frase.",
      },
      {
        termo: "Trocar apagar, borrar e acordar",
        faz: "Apagar é desligar; borrar é apagar o escrito; acordar é combinar; despertar é acordar do sono. Uma frase curta costuma juntar dois ou três desses verbos.",
      },
      {
        termo: "Confundir billón com bilhão",
        faz: "Em textos de economia e notícias, mil millones = 1 bilhão e billón = 1 trilhão. Na mesma linha, largo = comprido, enquanto ancho = largo.",
      },
    ],
    cuidado: "Não traduza palavra parecida pelo português sem testar na frase: um falso amigo muda todo o sentido do texto. Pela norma atual de 2010, duas vogais fracas diferentes (iu, ui) formam ditongo, nunca hiato, e demonstrativos como ese não levam tilde.",
  },
  questoes: [
    {
      topico: "Heterosemánticos",
      subassunto: "Rato, apellido e zurdo",
      dificuldade: 5,
      raciocinio: "Três palavras não são o que parecem.",
      enunciado: "A tradução correta de “En un rato, el agente anotó el apellido del conductor zurdo.” é",
      alternativas: [
        "Em um rato, o agente anotou o nome do motorista surdo.",
        "Em pouco tempo, o agente anotou o nome do motorista surdo.",
        "Em um rato, o agente anotou o sobrenome do motorista canhoto.",
        "Em pouco tempo, o agente anotou o sobrenome do motorista canhoto.",
        "Em pouco tempo, o agente anotou o apelido do motorista surdo da empresa.",
      ],
      correta: 3,
      explicacao: "Rato é pouco tempo, apellido é sobrenome e zurdo é canhoto.",
      explicacaoErradas:
        "“rato” mantém a palavra do português, que em espanhol é ratón. “nome” e “apelido” erram apellido. “surdo” erra zurdo, pois surdo é sordo.",
      pegadinha: "Acertar duas palavras e errar a terceira.",
      conhecimento: "Apelido, em espanhol, é apodo.",
    },
    {
      topico: "Heterosemánticos",
      subassunto: "Polvo, largo, vaso e cena",
      dificuldade: 4,
      raciocinio: "A frase fala de sujeira e de refeição.",
      enunciado: "Em “El polvo del largo camino entró en el vaso durante la cena.”, os termos significam, nessa ordem,",
      alternativas: [
        "pó, comprido, copo e jantar",
        "polvo, largo, vaso e cena de filme",
        "pó, largo, vaso e jantar",
        "polvo, comprido, copo e jantar",
        "pó, largo, copo e cena de filme",
      ],
      correta: 0,
      explicacao: "Polvo é pó, largo é comprido, vaso é copo e cena é jantar.",
      explicacaoErradas:
        "“polvo” mantém o animal, que em espanhol é pulpo. “largo” mantém o sentido de largura, que é ancho. “vaso” e “cena de filme” mantêm palavras do português.",
      pegadinha: "Olhar só para o primeiro termo.",
      conhecimento: "Vaso de flores, em espanhol, é florero.",
    },
    {
      topico: "Heterotônicos",
      subassunto: "Sílaba forte",
      dificuldade: 5,
      raciocinio: "Leia cada palavra em voz alta nas duas línguas.",
      enunciado: "Heterotônicas têm grafia parecida e sílaba forte diferente do português. Não se enquadra nesse grupo",
      alternativas: ["policía", "cerebro", "nivel", "límite", "médico"],
      correta: 4,
      explicacao: "Médico tem a mesma sílaba forte nas duas línguas. As outras mudam: po-li-CÍ-a, ce-RE-bro, ni-VEL, LÍ-mi-te.",
      explicacaoErradas:
        "“policía” é forte no cí. “cerebro” é forte no re. “nivel” é forte no vel. “límite” é forte no lí. Todas diferem do português.",
      pegadinha: "Ler as palavras com a pronúncia do português.",
      conhecimento: "Alcohol e fútbol também costumam ser citados nesse grupo.",
    },
    {
      topico: "Silabeo",
      subassunto: "Rr, ll e ch",
      dificuldade: 4,
      raciocinio: "Em espanhol, esses grupos não se dividem.",
      enunciado: "Segue a divisão silábica do espanhol a forma",
      alternativas: [
        "car-re-te-ra, cal-le, coc-he",
        "ca-rre-te-ra, ca-lle, co-che",
        "car-re-te-ra, ca-lle, co-che",
        "ca-rre-te-ra, cal-le, co-che",
        "car-re-te-ra, ca-ll-e, co-ch-e",
      ],
      correta: 1,
      explicacao: "Rr, ll e ch são um só som e ficam juntos na sílaba seguinte.",
      explicacaoErradas:
        "“car-re” separa rr, como faz o português. “cal-le” separa ll. “coc-he” separa ch. “ca-ll-e” e “co-ch-e” deixam consoantes sem vogal.",
      pegadinha: "Separar o rr como em carro no português.",
      conhecimento: "Grupos como bl e br também ficam juntos: ha-blar.",
    },
    {
      topico: "Silabeo",
      subassunto: "Hiato, ditongo e tritongo",
      dificuldade: 5,
      raciocinio: "A tilde na vogal fraca separa as vogais.",
      enunciado: "Os encontros de vogais de “país”, “cielo” e “Uruguay” são, nessa ordem,",
      alternativas: [
        "ditongo, hiato e tritongo",
        "hiato, tritongo e ditongo",
        "tritongo, ditongo e hiato",
        "hiato, ditongo e tritongo",
        "ditongo, ditongo e ditongo, sem diferença",
      ],
      correta: 3,
      explicacao: "Pa-ís separa as vogais, cie-lo as mantém juntas, e U-ru-guay reúne três vogais em uma sílaba.",
      explicacaoErradas:
        "“ditongo, hiato” erra as duas primeiras. “hiato, tritongo” erra cielo. “tritongo, ditongo” erra país. “sem diferença” ignora a tilde de país.",
      pegadinha: "Tratar o y final como consoante.",
      conhecimento: "Ao final da palavra, o y soa como i.",
    },
    {
      topico: "Sinônimos",
      subassunto: "Detener",
      dificuldade: 5,
      raciocinio: "O contexto escolhe o sentido.",
      enunciado: "Em “El camión se detuvo en el puesto, y el agente detuvo al conductor por el robo.”, o verbo detener significa, nessa ordem,",
      alternativas: ["parar e prender", "prender e parar", "parar e demorar", "demorar e parar", "atrasar e soltar"],
      correta: 0,
      explicacao: "Detenerse é parar. Detener a alguien por un delito é prender.",
      explicacaoErradas:
        "“prender e parar” inverte os sentidos. “demorar” não cabe nas frases. “atrasar e soltar” contraria a ideia de um crime.",
      pegadinha: "Dar o mesmo sentido às duas formas.",
      conhecimento: "Quem é preso assim é el detenido.",
    },
    {
      topico: "Heterosemánticos",
      subassunto: "Borrar e apagar",
      dificuldade: 5,
      raciocinio: "Cada verbo tem um alvo diferente.",
      enunciado: "A tradução correta de “El agente borró el dato, apagó la radio y despertó al compañero.” é",
      alternativas: [
        "O agente borrou o dado, desligou o rádio e acordou o colega.",
        "O agente apagou o dado, desligou o rádio e acordou o colega.",
        "O agente apagou o dado, apagou o rádio e combinou com o colega.",
        "O agente borrou o dado, apagou o rádio e combinou com o colega.",
        "O agente manchou o dado, queimou o rádio e dispensou o colega de turno.",
      ],
      correta: 1,
      explicacao: "Borrar é apagar o escrito, apagar é desligar e despertar é acordar.",
      explicacaoErradas:
        "“borrou” usa o sentido do português. “apagou o rádio” copia a palavra. “combinou” é o sentido de acordar em espanhol. “manchou”, “queimou” e “dispensou” não traduzem os verbos.",
      pegadinha: "Ler apagar como no português.",
      conhecimento: "Acordar, em espanhol, é combinar.",
    },
  ],
};

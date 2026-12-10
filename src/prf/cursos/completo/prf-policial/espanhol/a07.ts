import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "espanhol-07",
  resumo: {
    ideia:
      "Os substantivos dão nome a pessoas, coisas, lugares e ideias, e mudam de gênero e de número. Em espanhol, o gênero nem sempre acompanha o português, e trocar um artigo pode mudar todo o sentido da frase. Esta aula reúne as regras de gênero, plural e classificação junto ao vocabulário básico de leitura. São 13 blocos: O que é substantivo; Gênero e grupos masculinos; Grupos femininos e casos especiais; Epicenos e bigêneros; Heterogenéricos; Plural dos substantivos; Classificações dos substantivos; Tempo, cores e família; Comércio, transportes e viagens; Profissões; Alimentos, cozinha e banheiro; Corpo humano e roupas; Pegadinhas.",
    itens: [
      {
        parte: "1. O que é substantivo",
        termo: "Sustantivo ou nombre",
        faz: "É a palavra que nomeia pessoas, animais, objetos, lugares, sentimentos e ideias, reais ou imaginárias.",
        pista: "Ex.: el policía, la carretera, la seguridad, el miedo.",
      },
      {
        termo: "Palavra variável",
        faz: "O substantivo muda em gênero (masculino ou feminino) e em número (singular ou plural). Não existe substantivo neutro em espanhol.",
      },
      {
        termo: "Papel na frase",
        faz: "Costuma funcionar como sujeito ou núcleo de um termo nominal, quase sempre acompanhado de artigo que concorda com ele.",
        pista: "Ex.: El agente revisó los documentos del vehículo.",
      },
      {
        termo: "Classes de palavras",
        faz: "As classes são quase as mesmas do português: artigos, substantivos, adjetivos, pronomes, verbos, advérbios, preposições e conjunções. Os numerais não formam classe à parte na gramática atual do espanhol.",
      },
      {
        termo: "Artigo como pista",
        faz: "Se houver artigo antes de uma palavra, ela funciona como substantivo. Os artigos são el, la, los, las, un, una, unos e unas.",
        pista: "Na leitura, olhar o artigo ajuda a achar rápido quem pratica ou sofre a ação.",
      },
      {
        termo: "Artigo neutro lo",
        faz: "Lo nunca vem antes de substantivo: ele transforma adjetivos ou advérbios em ideia abstrata, como lo necesario (o necessário) e lo mejor (o melhor).",
        pista: "Diz-se el bien (o bem) e el viaje (a viagem), nunca lo bien nem lo viaje.",
      },
      {
        parte: "2. Gênero e grupos masculinos",
        termo: "Como checar o gênero",
        faz: "A forma mais rápida de saber o gênero no texto é olhar o artigo e o adjetivo ligados à palavra: el, los, un, unos indicam masculino; la, las, una, unas indicam feminino.",
      },
      {
        termo: "Dias da semana e meses",
        faz: "Todos os dias da semana e todos os meses do ano são masculinos: el lunes, el viernes, el enero más frío.",
        pista: "Pela norma atual do espanhol, dias e meses vão com inicial minúscula no meio da frase.",
      },
      {
        termo: "Números e pontos cardeais",
        faz: "Os números usados como substantivo e os pontos cardeais são masculinos: el uno, el cinco, el norte, el sur, el este, el oeste.",
      },
      {
        termo: "Rios, lagos e oceanos",
        faz: "Nomes de rios, lagos e oceanos levam gênero masculino, concordando com a ideia de el río, el lago e el océano.",
      },
      {
        termo: "Finais -aje e -o",
        faz: "A maioria das palavras em -aje e em -o é masculina: el viaje, el equipaje, el garaje, el mensaje, el peaje, el paisaje, el casco, el trabajo.",
        pista: "O final -aje é fonte constante de erro porque em português quase todas equivalem a -agem (feminino).",
      },
      {
        termo: "Finais -l, -n, -r e -ón",
        faz: "Costumam ser masculinos os substantivos terminados em -l (el canal, el nivel), -n (el tren, el jardín), -r (el motor, el taller) e -ón (el balón, el camión, el buzón, el ratón).",
        pista: "Exceções comuns: la sal, la miel, la piel, la cárcel, la imagen, la flor e la labor.",
      },
      {
        termo: "Masculinos que terminam em -a",
        faz: "Muitas palavras terminam em -a, sobretudo em -ma, mas são masculinas: el problema, el sistema, el tema, el programa, el clima, el poema, el drama, el dilema, el idioma, el mapa, el planeta, el día, el sofá, el tranvía.",
        pista: "Não confie só na letra final: el mapa nuevo, el problema grave.",
      },
      {
        parte: "3. Grupos femininos e casos especiais",
        termo: "Letras, ilhas e cidades em -a",
        faz: "São femininos os nomes das letras do alfabeto (la a, la be, la eñe), os nomes de ilhas e, em geral, os nomes de cidades terminados em -a.",
      },
      {
        termo: "Finais -a, -d e -z",
        faz: "A maioria das palavras em -a (la multa, la ventana), -d (la ciudad, la verdad, la libertad, la autoridad, la velocidad) e -z (la luz, la cruz, la paz, la voz, la nariz) é feminina.",
        pista: "Exceções masculinas em -z: el lápiz, el arroz, el maíz e el pez.",
      },
      {
        termo: "Finais -ión e -umbre",
        faz: "São em geral femininas as palavras em -ión (la información, la educación, la tradición, la notificación, la comunicación) e em -umbre (la costumbre, la cumbre, la legumbre, la muchedumbre, la podredumbre).",
        pista: "Exceções masculinas em -ión: el avión, el camión e el guion.",
      },
      {
        termo: "Femininos que terminam em -o",
        faz: "Algumas palavras terminam em -o e são femininas, como la mano e encurtamentos de palavras femininas: la foto (fotografía), la moto (motocicleta), la radio (radiodifusión) e la disco (discoteca).",
        pista: "A concordância segue o feminino: la moto roja, la foto antigua.",
      },
      {
        termo: "Femininos com a ou ha tônico",
        faz: "Substantivos femininos que começam com a ou ha forte usam el ou un no singular para evitar choque de som: el agua, el arma, el águila, el área, el alma, el hacha.",
        pista: "A palavra continua feminina nos adjetivos e no plural: el agua fría, las armas nuevas.",
      },
      {
        termo: "Caso especial de arte",
        faz: "No singular, arte costuma aparecer no masculino (el arte moderno). No plural, vai normalmente no feminino (las artes visuales, las bellas artes).",
      },
      {
        termo: "Invariáveis (comuns de dois)",
        faz: "A mesma forma serve para homem e mulher; quem revela o gênero é o artigo: el/la artista, el/la estudiante, el/la dentista, el/la cónyuge, el/la periodista, el/la atleta, el/la centinela, el/la testigo.",
        pista: "Algumas profissões aceitam flexão na norma atual, como el modisto / la modista e el juez / la jueza.",
      },
      {
        parte: "4. Epicenos e bigêneros",
        termo: "Epicenos de animais",
        faz: "Têm um só gênero gramatical para macho e fêmea. Para indicar o sexo, acrescenta-se macho ou hembra sem trocar o artigo: el cocodrilo macho/hembra, el mosquito macho/hembra, la ballena macho/hembra, la tortuga macho/hembra, la perdiz macho/hembra.",
      },
      {
        termo: "Epicenos de pessoas",
        faz: "Palavras como la víctima, la persona, el personaje e la criatura mantêm sempre o mesmo gênero, seja homem ou mulher.",
        pista: "A concordância segue a palavra, não o sexo: La víctima, un peatón joven, fue atendida en la carretera.",
      },
      {
        termo: "O que são bigêneros",
        faz: "São substantivos em que trocar el por la muda completamente o sentido do texto. É diferente de palavras como el/la mar, em que o significado continua quase igual.",
      },
      {
        termo: "Capital e orden",
        faz: "El capital é dinheiro ou patrimônio; la capital é a cidade sede de governo. El orden é organização ou sequência; la orden é mandado, determinação ou congregação religiosa.",
        pista: "Ex.: La orden del jefe cambió el orden de los turnos.",
      },
      {
        termo: "Cura e frente",
        faz: "El cura é o padre ou sacerdote; la cura é o tratamento para sarar uma doença. El frente é coalizão ou linha de frente; la frente é a testa.",
      },
      {
        termo: "Cometa e corte",
        faz: "El cometa é o astro no céu; la cometa é a pipa de brincar ao vento. El corte é o ato ou marca de cortar; la corte é o tribunal ou a sede real.",
      },
      {
        termo: "Parte e margen",
        faz: "El parte é comunicado oficial, boletim ou relatório (como el parte médico); la parte é uma porção do todo. El margen é o espaço em branco da página ou folga; la margen é a beira de um rio ou de uma via.",
      },
      {
        termo: "Policía, cólera, pendiente e barba",
        faz: "El policía é o agente homem; la policía é a corporação ou a agente mulher. El cólera é a doença e la cólera é a raiva; el pendiente é brinco e la pendiente é ladeira; el barba é ator que interpreta um ancião e la barba são os pelos do rosto.",
      },
      {
        parte: "5. Heterogenéricos",
        termo: "O que são heterogenéricos",
        faz: "Hetero significa diferente e genérico vem de gênero. São palavras que têm um gênero em espanhol e o gênero oposto em português.",
        pista: "Na leitura, saber o gênero mostra a qual termo se refere um pronome ou adjetivo na frase.",
      },
      {
        termo: "Masculinos em -aje",
        faz: "São masculinos em espanhol e femininos em português: el viaje (a viagem), el equipaje (a bagagem), el garaje (a garagem), el mensaje (a mensagem), el paisaje (a paisagem), el lenguaje (a linguagem), el coraje (a coragem).",
        pista: "Ex.: El mensaje avisó que el equipaje quedó en el garaje.",
      },
      {
        termo: "Masculinos em espanhol (1)",
        faz: "Também mudam para o masculino em espanhol: el color (a cor), el dolor (a dor), el origen (a origem), el puente (a ponte), el árbol (a árvore), el análisis (a análise) e el equipo (a equipe).",
      },
      {
        termo: "Masculinos em espanhol (2)",
        faz: "Mais heterogenéricos masculinos: el aguardiente (a aguardente), el cutis (a cútis), el desorden (a desordem), el énfasis (a ênfase), el estante (a estante), el estreno (a estreia) e el lapicero (a lapiseira).",
        pista: "Repare na grafia: el desorden termina em -n, não em -m.",
      },
      {
        termo: "Femininos em espanhol (1)",
        faz: "São femininos em espanhol e masculinos em português: la leche (o leite), la sal (o sal), la miel (o mel), la sangre (o sangue), la nariz (o nariz), la sonrisa (o sorriso), la costumbre (o costume) e la legumbre (o legume).",
        pista: "Ex.: La conductora pidió la leche fría y la sal.",
      },
      {
        termo: "Femininos em espanhol (2)",
        faz: "Mais heterogenéricos femininos: la baraja (o baralho), la cárcel (o cárcere), la hiel (o fel), la labor (o labor ou trabalho), la hamburguesa (o hambúrguer), la señal (o sinal), la alarma (o alarme), la pesadilla (o pesadelo) e la contrata (contrato de serviço; o contrato comum é el contrato).",
      },
      {
        parte: "6. Plural dos substantivos",
        termo: "Final em vogal: + s",
        faz: "Palavras terminadas em vogal átona ou em -é tônico formam o plural apenas com -s: coche/coches, mesa/mesas, hombre/hombres, café/cafés, policía/policías, sofá/sofás.",
      },
      {
        termo: "Final em consoante: + es",
        faz: "Substantivos terminados em consoante levam -es: azul/azules, mes/meses, mujer/mujeres, verdad/verdades, árbol/árboles, televisión/televisiones.",
      },
      {
        termo: "Final em -z vira -ces",
        faz: "Antes de -es, a letra z troca sempre para c: luz/luces, cruz/cruces, lápiz/lápices, vez/veces, juez/jueces.",
        pista: "Contraste: em português “lápis” não muda no plural, mas em espanhol vira lápices; nunca escreva “luzes”.",
      },
      {
        termo: "Vogal tônica -í ou -ú",
        faz: "Palavras terminadas em -í ou -ú tônicos admitem -es (preferido na norma culta) ou -s: jabalí/jabalíes, bambú/bambúes, rubí/rubíes.",
        pista: "Em termos muito usados do dia a dia, o -s prevalece: menús, champús.",
      },
      {
        termo: "Invariáveis em -s ou -x",
        faz: "Palavras não oxítonas terminadas em -s ou -x e compostos já em -s não mudam; só o artigo passa para o plural: el/los lunes, el/los martes, la/las crisis, la/las hipótesis, el/los análisis, el/los ómnibus, el/los tórax, el/los paraguas.",
        pista: "Se a palavra for oxítona ou monossílaba em -s, leva -es: mes/meses, autobús/autobuses.",
      },
      {
        termo: "Acento que muda no plural",
        faz: "Oxítonas em -n ou -s perdem o acento no plural porque a tônica vira penúltima: camión/camiones, información/informaciones, autobús/autobuses. Graves em -n ganham acento porque viram esdrúxulas: examen/exámenes, origen/orígenes, joven/jóvenes.",
        pista: "Três palavras deslocam a sílaba forte no plural: régimen/regímenes, carácter/caracteres e espécimen/especímenes.",
      },
      {
        termo: "Uso habitual no plural",
        faz: "Alguns substantivos aparecem quase sempre no plural, indicando peças duplas ou conjuntos: las gafas (óculos), las tijeras (tesoura), las vacaciones (férias).",
      },
      {
        parte: "7. Classificações dos substantivos",
        termo: "Próprios e comuns",
        faz: "Os próprios (propios) nomeiam um ser único e levam inicial maiúscula, como nomes de pessoas, lugares, instituições e festas. Os comuns (comunes) nomeiam seres de forma genérica: calle, conductor, vehículo.",
      },
      {
        termo: "Concretos e abstratos",
        faz: "Os concretos (concretos) designam seres que existem por si, reais ou imaginários: coche, gato, montaña, fantasma. Os abstratos (abstractos) designam sentimentos, qualidades ou ideias: amistad, belleza, nostalgia, verdad, amor.",
      },
      {
        termo: "Simples e compostos",
        faz: "Os simples têm uma só palavra: luna, ojo, libro. Os compostos unem duas ou mais palavras com sentido novo: abrelatas (abridor de latas), sacapuntas (apontador), pararrayos (para-raios), salvoconducto (salvo-conduto), salvavidas.",
        pista: "Cuidado: el sacapuntas e el abrelatas terminam em -s, mas estão no singular.",
      },
      {
        termo: "Primitivos e derivados",
        faz: "Os primitivos não nascem de outra palavra da língua: carta, pan, sal, tinta. Os derivados surgem deles com sufixos ou prefixos: cartero, panadero, salero, tintero.",
      },
      {
        termo: "Coletivos",
        faz: "No singular, indicam um conjunto de seres da mesma espécie: enjambre (enxame), jauría (matilha), muchedumbre (multidão), parroquia (freguesia ou paróquia), rebaño (rebanho).",
        pista: "Na leitura, o verbo costuma ficar no singular concordando com o coletivo.",
      },
      {
        termo: "Contáveis e incontáveis",
        faz: "Contáveis (contables) podem ser numerados um a um: dos coches, tres cascos. Incontáveis (incontables) nomeiam substâncias ou matérias sem unidade fixa: leche, aceite, mantequilla, azúcar, agua.",
      },
      {
        termo: "Valor prático na leitura",
        faz: "Reconhecer derivados, compostos e coletivos evita confundir singular com plural e ajuda a deduzir o sentido de palavras desconhecidas pela raiz.",
        pista: "Se sabe que pan é pão, entende panadero (padeiro) e panadería (padaria).",
      },
      {
        parte: "8. Tempo, cores e família",
        termo: "Dias da semana",
        faz: "Domingo, lunes (segunda), martes (terça), miércoles (quarta), jueves (quinta), viernes (sexta) e sábado. Todos são masculinos e vão em minúscula no texto.",
        pista: "De lunes a viernes, o plural muda só o artigo: los lunes; já sábado e domingo ganham -s: los sábados, los domingos.",
      },
      {
        termo: "Meses do ano",
        faz: "Enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre e diciembre. Todos são masculinos e escritos com inicial minúscula.",
      },
      {
        termo: "Estações do ano",
        faz: "Verano (verão), otoño (outono), invierno (inverno) e primavera (primavera). Apenas la primavera é feminina; as outras três são masculinas.",
      },
      {
        termo: "Cores (los colores)",
        faz: "Rojo (vermelho), negro (preto), gris (cinza), marrón (marrom), amarillo (amarelo), blanco (branco), azul (azul claro, azul marino), verde, naranja (laranja), rosa, lila (lilás), violeta (roxo), dorado (dourado) e beis ou beige (bege).",
        pista: "Pegadinha clássica: rojo é vermelho, não roxo.",
      },
      {
        termo: "Família próxima",
        faz: "Padre (pai), madre (mãe), hijo/hija (filho/filha), hermano/hermana (irmão/irmã), esposo/esposa (esposo/esposa), tío/tía, primo/prima e sobrino/sobrina.",
        pista: "No plural, los padres pode significar “os pais” (pai e mãe juntos).",
      },
      {
        termo: "Gerações",
        faz: "Antepassados (antepasados): tatarabuelo/a (tataravô/ó), bisabuelo/a (bisavô/ó), abuelo/a (avô/ó). Descendentes (descendientes): nieto/a (neto/a), bisnieto/a (bisneto/a).",
      },
      {
        termo: "Família política e nova união",
        faz: "Por casamento: suegro/suegra (sogro/sogra), yerno (genro), nuera (nora), cuñado/cuñada. Em segunda união: padrastro (padrasto), madrastra (madrasta), hijastro/hijastra (enteado/a), hermanastro/hermanastra (filho/a do padrasto ou madrasta) e medio hermano / media hermana (meio-irmão/meia-irmã).",
      },
      {
        parte: "9. Comércio, transportes e viagens",
        termo: "Comércio e serviços (diferentes)",
        faz: "Carnicería (açougue), peluquería (cabeleireiro), comisaría (delegacia), bufete de abogados (escritório de advocacia), floristería (floricultura), panadería (padaria), gasolinera (posto de gasolina), zapatería (sapataria), heladería (sorveteria) e tienda de muebles ou de regalos (loja de móveis ou de presentes).",
      },
      {
        termo: "Comércio e serviços (parecidos)",
        faz: "Aeropuerto, banco, bar, biblioteca, bomberos, cementerio, cine, correo, escuela, estadio, fábrica, hotel, iglesia, librería, museo, policía, restaurante, supermercado, teatro e universidad.",
        pista: "Atenção: taller é oficina mecânica, enquanto oficina é escritório ou balcão.",
      },
      {
        termo: "Transportes (diferentes)",
        faz: "Coche (carro), autobús (ônibus), camión (caminhão), furgoneta (furgão), tranvía (bonde), cohete (foguete), globo (balão), buque (navio), velero (veleiro) e yate (iate).",
      },
      {
        termo: "Transportes (parecidos)",
        faz: "Avión, avioneta (avião pequeno), barca, barco, bicicleta ou bici, crucero, helicóptero, metro, motocicleta ou moto, petrolero, submarino, taxi e tren.",
      },
      {
        termo: "Viagens: passagem e bagagem",
        faz: "Agencia de viajes, destino, excursión, billete (passagem, de ida ou de ida y vuelta), precio del billete, taquilla (bilheteria), equipaje (bagagem, de mano, permitido, exceso de equipaje), bolsa de viaje, carrito de equipajes, consigna (guarda-volumes) e cheque de viaje.",
      },
      {
        termo: "Viagens: hospedagem e trajeto",
        faz: "Albergue, fonda ou posada (pousada), parador (tipo de hotel), pensión (media pensión, pensión completa), hotel de lujo, residencia, habitación doble/individual, reserva, estancia, gira (passeio), itinerario, ruta, horario, sala de espera, llegada (chegada), salida (saída) e regreso ou vuelta.",
        pista: "Oficina de información e oficina de objetos perdidos significam balcão de informação e achados e perdidos.",
      },
      {
        termo: "Viagens: documentos e tipos",
        faz: "Aduana, frontera, pasaporte, visado (visto), tarjeta de identidad (identidade), documentación del automóvil, permiso internacional de conducción (autorização para dirigir), seguro de viajes, retraso (atraso), polizón (clandestino), mapa, pasajero, turista e viajero ou viajante.",
        pista: "Tipos comuns: viaje de novios (lua de mel), viaje de recreo (férias), viaje de negocios e viaje de turismo.",
      },
      {
        parte: "10. Profissões",
        termo: "Comércio e atendimento",
        faz: "Carnicero (açougueiro), peluquero (cabeleireiro), cajero (caixa), camarero (garçom), cocinero (cozinheiro), panadero (padeiro), costurera (costureira), zapatero (sapateiro) e vendedor.",
      },
      {
        termo: "Obras, manutenção e casa",
        faz: "Albañil (pedreiro), plomero ou fontanero (encanador), cerrajero (chaveiro), electricista, mecánico, pintor, jardinero, basurero (gari), asistenta (faxineira), criada ou empleada (empregada doméstica) e limpiabotas ou lustrabotas (engraxate).",
        pista: "Basurero também pode significar lixeira; o contexto define se é pessoa ou objeto.",
      },
      {
        termo: "Transporte e segurança",
        faz: "Conductor (motorista), chofer, azafata (aeromoça), policía, bombero, guardián ou guardia (guarda), salvavidas (salva-vidas) e cartero (carteiro).",
      },
      {
        termo: "Saúde, direito e escritório",
        faz: "Médico, pediatra, dentista, abogado (advogado), juez (juiz), administrador, empleado de banco, director, secretaria e pasante (estagiário).",
        pista: "Pasante não é “passante” na rua: no ambiente de trabalho, é estagiário.",
      },
      {
        termo: "Técnica, arte e ensino",
        faz: "Ingeniero (engenheiro), arquitecto, artesano (artesão), bibliotecario, cantante (cantor) e maestro ou docente.",
      },
      {
        parte: "11. Alimentos, cozinha e banheiro",
        termo: "Frutas com nomes diferentes",
        faz: "Palta ou aguacate (abacate), piña ou ananás (abacaxi), ciruela (ameixa), manzana (maçã), sandía ou melón de agua (melancia), frutilla ou fresa (morango), durazno ou melocotón (pêssego), mamón ou papaya (mamão), guayaba (goiaba), mandarina (tangerina) e plátano ou banana.",
      },
      {
        termo: "Outras frutas comuns",
        faz: "Almendra (amêndoa), avellana (avelã), castaña, cereza, coco, damasco, higo (figo), frambuesa, naranja (laranja), limón (limão), mango (manga), melón, pera e uva.",
      },
      {
        termo: "Verduras e legumes diferentes",
        faz: "Calabaza ou zapallo (abóbora), chaucha (vagem), col (couve), maíz (milho), lechuga (alface), patata ou papa (batata), pimiento (pimentão), rábano (rabanete), remolacha (beterraba), zanahoria (cenoura) e yuca (mandioca).",
      },
      {
        termo: "Outras verduras, grãos e temperos",
        faz: "Berenjena, brócoli, cebolla, coliflor, espárragos, espinaca, pepino, tomate e repollo. Grãos (granos): arvejas ou guisantes (ervilhas), frijoles ou judías (feijões), lentejas e soja. Temperos (condimentos): ajo (alho), cilantro (coentro), comino, perejil (salsinha) e pimienta (pimenta).",
        pista: "Atenção: salsa em espanhol significa molho; salsinha é perejil.",
      },
      {
        termo: "Cozinha: talheres e panelas",
        faz: "Cuchara (colher, de madera, cucharita de café), cucharón ou cazo (concha), cuchillo (faca), tenedor (garfo), cubiertos (talheres), servilleta (guardanapo), sartén (frigideira), olla (panela, olla a presión), tetera (chaleira) e tapa (tampa).",
      },
      {
        termo: "Cozinha: preparo e apoio",
        faz: "Abrebotellas, abrelatas, sacacorchos (saca-rolhas), azucarero, salero, cerillas (fósforos), embudo (funil), escurridor ou colador (escorredor ou peneira), escurreplatos, molde (forma), cubeta de hielo, rallador, prensapuré, espátula ou paleta, brocheta ou broqueta (espeto), tabla de cortar ou tajadero, mondadientes (palito), palillero, trapo de cocina, basurero (lixeira) e desatascador ou sopapa (desentupidor).",
      },
      {
        termo: "Mesa: pratos, copos e tigelas",
        faz: "Plato (hondo = fundo; llano, playo ou raso = raso), platillo (pires), cuenco (tigela), copa (taça) e pocillo de café (xícara de café).",
        pista: "Em espanhol, vaso é copo de beber; vaso sanitário é inodoro.",
      },
      {
        termo: "Banheiro (cuarto de baño)",
        faz: "Ducha (chuveiro), cabina de ducha (boxe), bañera (banheira), agua caliente, grifo (torneira), lavabo (pia), inodoro (vaso sanitário), jabón (sabonete), champú (xampu), cepillo de pelo ou de dientes (escova), peine (pente), espejo, pasta dentífrica, papel higiénico, toalla e alfombra (tapete).",
      },
      {
        parte: "12. Corpo humano e roupas",
        termo: "Cabeça e rosto",
        faz: "Cabeza, cabello ou pelo, frente (testa), ceja (sobrancelha), pestañas (cílios), ojos, mejilla (bochecha), nariz, oreja, oído, boca, labios, lengua, dientes, mentón ou barbilla (queixo), cuello (pescoço) e garganta.",
      },
      {
        termo: "Tronco, braços e dedos",
        faz: "Pecho, senos, corazón, pulmón, costillas, columna, cintura, barriga, ombligo, axila, brazo, antebrazo, codo (cotovelo), muñeca (pulso), mano e uña. Dedos: pulgar, índice, medio, anular e meñique (mínimo).",
        pista: "Muñeca significa pulso ou boneca, conforme a frase.",
      },
      {
        termo: "Pernas, pés, ossos e pele",
        faz: "Nalgas (nádegas), muslo (coxa), rodilla (joelho), pierna, tobillo (tornozelo), pie, dedo gordo del pie, huesos (ossos) e piel (pele).",
      },
      {
        termo: "Roupas com nomes diferentes",
        faz: "Falda ou pollera (saia), minifalda, pantalón ou pantalones (calça), vaqueros (jeans), traje (terno), traje de baño (maiô), chaqueta ou saco (paletó; saco de lana = blusa de lã), cazadora (jaqueta), abrigo (casaco), sobretodo, chaleco (colete), corbata (gravata), calcetín (meia), calzoncillo (cueca) e braga (calcinha).",
      },
      {
        termo: "Outras roupas e acessórios",
        faz: "Camisa, camiseta, camisón (camisola), blusa, blusón, bermuda, bikini, vestido, pijama ou piyama, enterito (macacão), impermeable (capa de chuva), capucha ou caperuza (capuz), gorra (boné), sombrero (chapéu), bufanda (cachecol), cinturón (cinto), guantes (luvas) e corpiño, sostén ou sujetador (sutiã).",
      },
      {
        termo: "Calçados",
        faz: "Zapato (sapato), tenis ou zapatillas (tênis), botas, sandalia, chinela (chinelo) e pantuflas.",
      },
      {
        parte: "13. Pegadinhas",
        termo: "Usar lo antes de substantivo",
        faz: "Erro muito comum de quem fala português. Lo não acompanha substantivo: escreva el viaje, el bien, el problema, nunca lo viaje nem lo bien.",
      },
      {
        termo: "Copiar o gênero do português",
        faz: "Dizer la viaje, la paisaje, el leche, el sal ou el nariz é erro. Lembre que -aje é masculino e que leche, sal, miel, sangre, nariz e sonrisa são femininas.",
      },
      {
        termo: "Concordar epiceno com o sexo",
        faz: "Em La víctima, un pasajero herido, fue llevada al puesto médico, o particípio fica no feminino porque concorda com la víctima, e não com pasajero.",
      },
      {
        termo: "Ignorar o artigo nos bigêneros",
        faz: "Trocar el por la muda o que a frase diz: el orden é organização, la orden é mandado; el capital é dinheiro, la capital é a cidade; el cometa é astro, la cometa é pipa.",
      },
      {
        termo: "Plural com acento errado ou -zes",
        faz: "Camiones perde o acento; exámenes ganha acento; luces troca z por c; los lunes não vira “luneses”. Cada regra derruba uma alternativa.",
      },
      {
        termo: "Falsos amigos de roupa, casa e corpo",
        faz: "Rojo é vermelho (não roxo); falda é saia (não fralda); saco é paletó; cuello é pescoço; vaso é copo (não inodoro); oficina é escritório ou balcão (não taller); botiquín é estojo de primeiros socorros (não boteco).",
      },
      {
        termo: "Compostos em -s que são singulares",
        faz: "El sacapuntas, el abrelatas, el paraguas e el pararrayos terminam em -s, mas estão no singular. Só o artigo marca o plural: los sacapuntas.",
      },
    ],
    cuidado:
      "Não leve o gênero nem o acento do português para o espanhol: el viaje é masculino, la leche é feminina, camiones perde o acento e trocar o artigo muda o sentido nos bigêneros. Pela norma atual do espanhol (2010), dias da semana, meses e estações vão em minúscula; além disso, la cometa é pipa (não foguete), botiquín é estojo de primeiros socorros (não boteco), e atleta e centinela variam conforme o artigo.",
  },
  questoes: [
    {
      topico: "Heterogenéricos",
      subassunto: "Leche, sal e viaje",
      dificuldade: 4,
      raciocinio: "Esqueça o gênero do português.",
      enunciado: "Complete, na ordem: “___ leche, ___ sal y ___ viaje.”",
      alternativas: ["el, el, la", "la, la, el", "la, el, el", "el, la, la", "el, el, el"],
      correta: 1,
      explicacao: "Leche e sal são femininas em espanhol, e viaje é masculina, ao contrário do português.",
      explicacaoErradas:
        "“el, el, la” copia o gênero do português. “la, el, el” acerta leche e erra sal. “el, la, la” erra leche e viaje. “el, el, el” erra as duas femininas.",
      pegadinha: "Traduzir o artigo junto com a palavra.",
      conhecimento: "Sangre, nariz e costumbre também são femininas.",
    },
    {
      topico: "Heterogenéricos",
      subassunto: "Palavras em -aje",
      dificuldade: 4,
      raciocinio: "O final -aje indica masculino.",
      enunciado: "Palavras em -aje costumam ser masculinas em espanhol. Segue essa regra a frase",
      alternativas: [
        "La viaje terminó en la peaje y la paisaje cambió.",
        "El viaje terminó en la peaje y la paisaje cambió.",
        "El viaje terminó en el peaje y la paisaje cambió.",
        "El viaje terminó en el peaje y el paisaje cambió.",
        "Lo viaje terminó en lo peaje y lo paisaje cambió de color.",
      ],
      correta: 3,
      explicacao: "Viaje, peaje e paisaje terminam em -aje e são masculinas. Em português, viagem e paisagem são femininas.",
      explicacaoErradas:
        "“La viaje” e “la paisaje” copiam o gênero do português. “la peaje” erra a palavra que significa pedágio. “Lo viaje” usa o neutro antes de substantivo.",
      pegadinha: "Levar o feminino de viagem e paisagem para o espanhol.",
      conhecimento: "Garaje e equipaje seguem o mesmo padrão.",
    },
    {
      topico: "Bigêneros",
      subassunto: "La orden e el orden",
      dificuldade: 5,
      raciocinio: "O artigo decide o sentido.",
      enunciado: "Em “La orden del juez alteró el orden de la fila.”, as duas palavras significam, nessa ordem,",
      alternativas: [
        "sequência e mandado",
        "pedido de compra e organização religiosa",
        "sequência e sequência, sem diferença",
        "mandado e mandado, apenas repetido na frase",
        "mandado e sequência",
      ],
      correta: 4,
      explicacao: "La orden é o mandado, a determinação. El orden é a sequência, a organização.",
      explicacaoErradas:
        "“sequência e mandado” inverte os sentidos. “pedido de compra” não cabe em uma ordem de juiz. As formas “sem diferença” e “apenas repetido” ignoram o artigo.",
      pegadinha: "Achar que a troca do artigo não muda nada.",
      conhecimento: "O mesmo ocorre com el cura, o padre, e la cura, o tratamento.",
    },
    {
      topico: "Epicenos",
      subassunto: "La víctima",
      dificuldade: 5,
      raciocinio: "A concordância segue a palavra, e não a pessoa.",
      enunciado: "Em “La víctima, un hombre de cuarenta años, fue trasladada al hospital.”, “trasladada” está no feminino porque",
      alternativas: [
        "concorda com víctima, feminina para os dois sexos",
        "o homem citado passou a ser tratado como mulher no texto",
        "o particípio em espanhol fica sempre no feminino singular",
        "a palavra hospital é feminina e exige essa concordância",
        "há erro de concordância, pois o certo seria a forma trasladado",
      ],
      correta: 0,
      explicacao: "Víctima é epiceno: tem um só gênero para homem e mulher. O particípio concorda com a palavra.",
      explicacaoErradas:
        "“tratado como mulher” confunde gênero da palavra e sexo da pessoa. “sempre no feminino” é falso. “hospital” é masculina. “erro de concordância” ignora a regra.",
      pegadinha: "Concordar com hombre.",
      conhecimento: "Persona funciona da mesma forma.",
    },
    {
      topico: "Terminações que enganam",
      subassunto: "Problema, mapa, foto e moto",
      dificuldade: 4,
      raciocinio: "A terminação não garante o gênero.",
      enunciado: "Com substantivos que enganam pela terminação, segue a norma a frase",
      alternativas: [
        "La mapa muestra la problema y el foto del moto.",
        "El mapa muestra el problema y la foto de la moto.",
        "El mapa muestra la problema y la foto de la moto.",
        "La mapa muestra el problema y el foto de la moto.",
        "El mapa muestra el problema y el foto del moto que cayó.",
      ],
      correta: 1,
      explicacao: "Mapa e problema são masculinas, apesar do -a. Foto e moto são femininas, pois encurtam fotografía e motocicleta.",
      explicacaoErradas:
        "“La mapa” e “la problema” seguem a terminação. “el foto” e “del moto” esquecem as palavras de origem.",
      pegadinha: "Achar que -a sempre é feminino e -o, masculino.",
      conhecimento: "Palavras de origem grega em -ma costumam ser masculinas: el sistema, el tema.",
    },
    {
      topico: "Plural",
      subassunto: "Lunes, luz e camión",
      dificuldade: 5,
      raciocinio: "Cada palavra segue uma regra.",
      enunciado: "O plural de “el lunes”, “la luz” e “el camión” é",
      alternativas: [
        "los lunes, las luzes, los camiónes",
        "los luneses, las luces, los camiones",
        "los lunes, las luces, los camiones",
        "los luneses, las luzes, los camiónes",
        "los lunes, las lucez, los camiónes de carga",
      ],
      correta: 2,
      explicacao: "Lunes não muda. O z vira c antes de -es: luces. Camiones perde o acento, porque vira palavra llana terminada em s.",
      explicacaoErradas:
        "“luzes” mantém o z do português. “luneses” acrescenta plural a palavra invariável. “camiónes” conserva um acento que cai. “lucez” inventa a forma.",
      pegadinha: "Manter o acento de camión.",
      conhecimento: "Crisis e análisis também ficam iguais no plural.",
    },
    {
      topico: "Gênero por grupo",
      subassunto: "Nomes próprios e numerais",
      dificuldade: 4,
      raciocinio: "Pense em el lunes, el Amazonas e el cinco.",
      enunciado: "Segundo as regras de gênero por grupo, são masculinos os nomes de",
      alternativas: [
        "letras, ilhas e cidades terminadas em -a",
        "dias, meses, letras e ilhas do Caribe",
        "rios, lagos, letras e cidades em -a",
        "ilhas, rios, oceanos e pontos cardeais",
        "dias, meses, rios e números",
      ],
      correta: 4,
      explicacao: "Dias, meses, rios, lagos, oceanos, números e pontos cardeais são masculinos: el lunes, el Amazonas, el cinco, el sur.",
      explicacaoErradas:
        "“letras”, “ilhas” e “cidades terminadas em -a” são grupos femininos: la be, las Canarias. As demais listas misturam os dois grupos.",
      pegadinha: "Misturar um grupo feminino em uma lista quase certa.",
      conhecimento: "As palavras em -ción e -dad são femininas: la nación, la ciudad.",
    },
  ],
};

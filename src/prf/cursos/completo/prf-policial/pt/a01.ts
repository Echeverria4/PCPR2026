import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "pt-01",
  resumo: {
    ideia:
      "Som e escrita andam separados. Primeiro descubra quantos sons a palavra tem e onde cai a força da voz; só depois aplique a regra do acento, do hífen ou da letra. São 25 blocos: som e sílaba forte; letras e sons; dígrafo e encontro consonantal; encontros vocálicos; divisão silábica; acento: regras gerais; acento: paroxítonas e proparoxítonas; acento: hiato; acento diferencial; pronúncia que engana; hífen: regra dos prefixos; hífen: prefixos especiais; hífen: mais prefixos especiais; hífen nos compostos; letras: família e ç; letras: s, ss e sc; letras: s ou z; letras: g, j, x e ch; grafias que caem; maiúsculas; siglas e abreviações; expressões mais cobradas; expressões: pares parecidos; expressões: sentido e direção; verbos e Acordo.",
    itens: [
      {
        parte: "1. Som e sílaba forte",
        termo: "Ortoépia e prosódia",
        faz: "Ortoépia é pronunciar os sons do jeito certo. Prosódia é acertar a sílaba forte da palavra: “rubrica” tem a força no “bri”, não no “ru”.",
        pista: "A prova costuma cobrar a prosódia: em qual sílaba cai a força.",
      },
      {
        termo: "Sílaba tônica × átona",
        faz: "Tônica é a sílaba falada com mais força. As outras são átonas. Em “janela”, a tônica é “ne”.",
        pista: "Toda palavra com duas sílabas ou mais tem uma tônica, mesmo sem acento no papel.",
      },
      {
        termo: "Acento tônico × acento gráfico",
        faz: "Acento tônico é a força da voz; toda palavra tem. Acento gráfico é o sinal escrito; só algumas têm. “Saci” tem a força no “ci” e não leva sinal. “Café” tem a força no “fé” e leva.",
      },
      {
        termo: "Monossílabo tônico × átono",
        faz: "Monossílabo tônico tem força própria e sentido sozinho: pé, pó, dor, mês. Átono se apoia na palavra vizinha: artigos (o, a), preposições (de, em), conjunções (e, que) e pronomes como me, se, lhe.",
      },
      {
        termo: "Acento que muda a palavra",
        faz: "Trocar a sílaba forte troca a palavra: sabia (verbo), sabiá (ave), sábia (que sabe muito). “Acumulo” é verbo; “acúmulo” é substantivo.",
      },
      {
        termo: "Agudo × circunflexo",
        faz: "O agudo marca som aberto: avó, café, herói. O circunflexo marca som fechado: avô, você, ônibus.",
      },
      {
        parte: "2. Letras e sons",
        termo: "Letra × fonema",
        faz: "Letra é o que se vê; fonema é o som. Fonema é o som que muda o sentido: “pato” e “gato” só diferem no primeiro som.",
        pista: "O h no começo da palavra não tem som: em “hora” há 4 letras e 3 sons.",
      },
      {
        termo: "Contar letras e sons",
        faz: "Com dígrafo, a palavra tem menos sons do que letras: “chuva” tem 5 letras e 4 sons. Com x valendo “ks”, tem mais sons do que letras: “táxi” tem 4 letras e 5 sons.",
        pista: "Conte o som que você ouve, não a letra que você vê.",
      },
      {
        termo: "O x de vários sons",
        faz: "O x muda de som conforme a palavra: “ch” em vexame, “z” em exame, “ss” em sintaxe e próximo, e “ks” em táxi, sexo e tórax.",
        pista: "Quando vale “ks”, uma letra dá dois sons.",
      },
      {
        parte: "3. Dígrafo e encontro consonantal",
        termo: "Dígrafos consonantais",
        faz: "Duas letras com um som só: ch, lh, nh, rr, ss, sc, sç, xc, xs, qu, gu. Exemplos: chave, filho, ninho, carro, passo, nascer, desça, exceto.",
        pista: "Na divisão de sílabas, rr, ss, sc, sç, xc e xs se separam (car-ro, nas-cer). Ch, lh, nh, qu e gu ficam juntos (chu-va, quei-jo).",
      },
      {
        termo: "Dígrafos nasais",
        faz: "Vogal seguida de m ou n que só serve para fazer o som sair pelo nariz: am, an, em, en, im, in, om, on, um, un. Exemplos: campo, antes, tempo, limpo, onda, mundo.",
        pista: "O m ou o n aqui não tem som próprio: “campo” tem 5 letras e 4 sons.",
      },
      {
        termo: "Qu e gu: dígrafo ou não",
        faz: "Só são dígrafo quando o u não soa: quero, guerra, aquilo. Quando o u soa, não há dígrafo: qualidade, aguentar, linguiça, frequente.",
      },
      {
        termo: "Encontro consonantal",
        faz: "Duas consoantes juntas, cada uma com seu som. Podem ficar na mesma sílaba (cla-ro, pra-to, psi-có-lo-go) ou em sílabas separadas (ad-vo-ga-do, ét-ni-co, rit-mo).",
        pista: "Em “pr” e “bl” cada letra tem som: é encontro, não dígrafo. O “rs” de “perspectiva” também é encontro.",
      },
      {
        termo: "Dígrafo nasal × ditongo nasal",
        faz: "Em “an-tes”, o “an” é um som só: dígrafo. No fim de “falam” e “batem”, o m soa como semivogal (“falãu”, “batẽi”): é ditongo nasal.",
        pista: "Em “campo”, o m só nasaliza: é dígrafo. Em “falam”, o m vira som: é ditongo.",
      },
      {
        parte: "4. Encontros vocálicos",
        termo: "Ditongo, tritongo e hiato",
        faz: "Ditongo: vogal e semivogal na mesma sílaba (sé-rie). Tritongo: semivogal, vogal e semivogal na mesma sílaba (i-guais). Hiato: vogais em sílabas separadas (sa-ú-de).",
        pista: "Semivogal é o i ou o u fraco que se apoia na vogal: o “i” de “pai”.",
      },
      {
        termo: "Ditongo crescente × decrescente",
        faz: "Crescente: a semivogal vem antes da vogal (his-tó-ria, á-gua, quan-do). Decrescente: a vogal vem antes da semivogal (pai, a-zei-te, cãi-bra).",
      },
      {
        termo: "Ditongo oral, nasal, aberto e fechado",
        faz: "Oral: o ar sai só pela boca (pai, meu). Nasal: sai também pelo nariz (mãe, pão). Aberto: éi, éu, ói (papéis, chapéu, herói). Fechado: ei, eu, oi (lei, meu, boi).",
      },
      {
        termo: "Tritongo e o m final",
        faz: "Tritongo: semivogal, vogal e semivogal numa sílaba só: i-guais, quais, sa-guão, en-xá-guam.",
        pista: "Em “enxáguam” e “deságuem”, o m final soa como semivogal e fecha o tritongo.",
      },
      {
        parte: "5. Divisão silábica",
        termo: "Número de sílabas",
        faz: "Monossílaba tem 1 sílaba (pé). Dissílaba tem 2 (ca-sa). Trissílaba tem 3 (sá-ba-do). Polissílaba tem 4 ou mais (a-ve-ni-da).",
      },
      {
        termo: "Separar sílabas: o que fica junto",
        faz: "Não se separam ch, lh, nh, qu e gu, nem as vogais do ditongo e do tritongo: chu-va, fi-lho, ni-nho, quei-jo, cau-le, sa-guão.",
      },
      {
        termo: "Separar sílabas: o que se separa",
        faz: "Separam-se rr, ss, sc, sç, xc e xs, e as vogais do hiato: car-ro, pás-sa-ro, des-cer, des-ça, ex-ce-to, sa-ú-de, co-o-pe-rar.",
      },
      {
        termo: "Consoante sem vogal",
        faz: "Consoante que não tem vogal logo depois fica na sílaba de antes: ap-to, rit-mo, ab-so-lu-to, op-ção, at-mos-fe-ra.",
        pista: "Prefixo “des-” antes de vogal: o s passa para a sílaba seguinte: de-so-nes-to, de-sa-ten-to.",
      },
      {
        parte: "6. Acento: regras gerais",
        termo: "Oxítona, paroxítona e proparoxítona",
        faz: "Oxítona: a força cai na última sílaba (café, ruim, refém). Paroxítona: na penúltima (casa, fácil). Proparoxítona: na antepenúltima (lâmpada, médico).",
        pista: "A força nunca cai antes da antepenúltima sílaba.",
      },
      {
        termo: "Regras gerais do acento",
        faz: "Proparoxítona: todas levam acento. Oxítona: a, e, o, em, ens. Paroxítona: l, n, r, x, ps, i(s), us, um, ã(s), ão(s) e ditongo.",
        pista: "Monossílabo tônico segue a, e, o: pá, pé, só.",
      },
      {
        termo: "Monossílabos tônicos",
        faz: "Levam acento os terminados em a, e, o (com ou sem s): pá, pás, pé, mês, só, nós. Também os de ditongo aberto éu, éi, ói: céu, réis, dói.",
      },
      {
        termo: "Oxítonas",
        faz: "Levam acento as terminadas em a, e, o (com ou sem s), em e ens: sofá, você, avô, também, parabéns. Também as de ditongo aberto éu, éi, ói: chapéu, papéis, herói.",
        pista: "Terminadas em i, u, im, l, r e z ficam sem acento: saci, urubu, ruim, sutil, cantar, feliz.",
      },
      {
        parte: "7. Acento: paroxítonas e proparoxítonas",
        termo: "Paroxítonas: regra geral",
        faz: "Levam acento as que NÃO terminam como as oxítonas acentuadas: fácil, hífen, açúcar, tórax, bíceps, júri, lápis, vírus, álbum, órfã, órgão, próton.",
        pista: "Regra espelhada: a, e, o, em e ens dão acento na oxítona e tiram na paroxítona (casa, jovem, itens).",
      },
      {
        termo: "Paroxítonas em ditongo",
        faz: "Paroxítona terminada em ditongo oral leva acento: história, água, série, imóveis, jóquei.",
      },
      {
        termo: "Paroxítonas sem acento",
        faz: "Ditongo aberto ei e oi no meio da paroxítona perdeu o acento: ideia, plateia, assembleia, heroico, jiboia. Verbo terminado em -am também não leva: cantam, falam.",
        pista: "“Destróier” leva acento porque termina em r. Item e itens não levam; hífen leva, hifens não. Prefixos como hiper, super, mini, anti e semi ficam sem acento.",
      },
      {
        termo: "Proparoxítonas",
        faz: "Todas levam acento: lâmpada, médico, árvore, específico. Esta regra vence qualquer outra.",
      },
      {
        termo: "Proparoxítona aparente",
        faz: "Palavras como história e série podem ser lidas com hiato no fim (his-tó-ri-a). Em prova, trate como paroxítona terminada em ditongo crescente, salvo aviso no enunciado.",
        pista: "Terminada em ditongo decrescente (amáveis, jóquei) é sempre paroxítona. No fim da linha, não parta esse ditongo final.",
      },
      {
        parte: "8. Acento: hiato",
        termo: "Regra do hiato",
        faz: "I e U tônicos, sozinhos na sílaba ou com s, levam acento: saída, baú, juízes, açaí.",
        pista: "Não levam antes de nh (rainha), quando repetidos (xiita) nem em paroxítona depois de ditongo (feiura). Em oxítona depois de ditongo, o acento fica: tuiuiú.",
      },
      {
        termo: "Hiato sem acento",
        faz: "Se o i ou o u forma sílaba com outra letra que não seja s, não há acento: ca-ir, ju-iz, ra-iz, ru-im, a-in-da, sa-iu.",
        pista: "No plural, o i fica sozinho e o acento aparece: juízes, raízes.",
      },
      {
        termo: "Exceções do hiato",
        faz: "Sem acento: antes de nh (rainha, moinho, bainha), com letras repetidas (xiita, vadiice) e em paroxítona depois de ditongo decrescente (feiura, baiuca).",
        pista: "Em oxítona depois de ditongo, o acento fica: tuiuiú, teiú. Depois de ditongo crescente, o acento também fica.",
      },
      {
        termo: "Hiatos ee e oo",
        faz: "Perderam o acento: creem, deem, leem, veem, enjoo, voo, zoo, perdoo, abençoo.",
      },
      {
        parte: "9. Acento diferencial",
        termo: "Acentos que ficaram e que caíram",
        faz: "Ficaram: pôde, pôr, têm, vêm, mantêm, intervêm. Caíram: ideia, jiboia, heroico, voo, leem, veem, creem, para (verbo), pelo, polo, pera.",
        pista: "Ditongo aberto só leva acento em oxítona e monossílabo: herói, céu, papéis. Em paroxítona, não.",
      },
      {
        termo: "Pôde × pode; pôr × por",
        faz: "Pôde é passado (ontem ele pôde); pode é presente (hoje ele pode). Pôr é verbo (vou pôr); por é preposição (passou por aqui).",
      },
      {
        termo: "Ter e vir no plural",
        faz: "Ele tem, eles têm. Ele vem, eles vêm. Os derivados seguem: mantém/mantêm, contém/contêm, retém/retêm, detém/detêm, intervém/intervêm.",
        pista: "Compõem e dispõem não levam acento: vêm de pôr. “Também” leva acento pela regra da oxítona; “têm”, pelo diferencial: regras diferentes.",
      },
      {
        termo: "Acentos facultativos",
        faz: "Pode usar ou não: fôrma (molde) × forma; dêmos (presente do subjuntivo) × demos (passado).",
        pista: "O acento serve para deixar o sentido claro quando há dúvida.",
      },
      {
        parte: "10. Pronúncia que engana",
        termo: "Oxítonas que enganam",
        faz: "A força cai no fim: cateter, novel, recém, refém, ruim, sutil, ureter, mister.",
        pista: "Fala-se “ru-IM”, não “RU-im”.",
      },
      {
        termo: "Paroxítonas que enganam",
        faz: "A força cai na penúltima: rubrica, gratuito, fortuito, fluido, ibero, avaro, ciclope, filantropo, misantropo, pudico, simulacro, necropsia, maquinaria, inaudito, caracteres, âmbar, látex, acórdão.",
        pista: "Fala-se “gra-TUI-to”, não “gra-tu-I-to”.",
      },
      {
        termo: "Proparoxítonas que enganam",
        faz: "A força cai na antepenúltima: álcool, alcoólatra, aeródromo, álibi, âmago, amálgama, anátema, andrógino, antídoto, arquétipo, autóctone, condômino, crisântemo, êmbolo, epíteto, êxodo, ímprobo, ínclito, ínterim, protótipo, trânsfuga, vândalo, fac-símile.",
      },
      {
        termo: "Édito × edito",
        faz: "Édito (proparoxítona): ordem judicial publicada. Edito (paroxítona): parte da lei, decreto.",
      },
      {
        termo: "Dupla pronúncia",
        faz: "As duas formas valem: acrobata/acróbata, ambrosia/ambrósia, hieróglifo/hieroglifo, projétil/projetil, réptil/reptil, sóror/soror, zangão/zângão, ortoepia/ortoépia, homilia/homília, geodésia/geodesia.",
      },
      {
        parte: "11. Hífen: regra dos prefixos",
        termo: "Hífen com prefixo",
        faz: "Letras iguais se separam (micro-ondas, inter-regional). Letras diferentes se juntam (autoestrada, hipermercado). Antes de h, há hífen (super-homem).",
        pista: "Vogal antes de r ou s: a letra dobra (antissocial, contrarregra).",
      },
      {
        termo: "Prefixo: letras iguais",
        faz: "O prefixo termina com a mesma letra que começa a palavra: hífen. Micro-ondas, anti-inflamatório, arqui-inimigo, semi-internato, super-resistente, inter-relacionar.",
      },
      {
        termo: "Prefixo: letras diferentes",
        faz: "Letras diferentes: tudo junto. Autoestrada, autoanálise, extraoficial, hiperativo, hipersensível, interescolar.",
      },
      {
        termo: "Prefixo em vogal + r ou s",
        faz: "O r ou o s dobra e tudo fica junto: antissocial, minissaia, ultrassom, contrarregra, autorretrato.",
      },
      {
        termo: "Prefixo antes de h",
        faz: "Usa hífen: anti-higiênico, super-homem, pré-história, sobre-humano.",
        pista: "Des- e in- perdem o h e juntam: desumano, inábil. Subumano e sub-humano: as duas valem.",
      },
      {
        termo: "Não e quase",
        faz: "Usados como prefixo, ficam sem hífen: não fumante, não violência, quase morte.",
      },
      {
        termo: "Falsos prefixos",
        faz: "Bio, geo, hidro, eletro e parecidos seguem a mesma regra: hífen só antes de o ou h (bio-óleo, geo-história). Nos outros casos, juntam e dobram r e s: hidrossolúvel, biossegurança, geopolítica.",
      },
      {
        parte: "12. Hífen: prefixos especiais",
        termo: "Prefixos com regra própria",
        faz: "Co- não usa hífen: coautor, coobrigado. Ex-, vice-, recém-, sem-, além-, aquém-, pós-, pré- e pró- tônicos usam sempre. Bem- usa quase sempre; mal- usa antes de vogal e h.",
        pista: "Sub- pede hífen antes de b, h e r: sub-base, sub-humano, sub-reitor.",
      },
      {
        termo: "Prefixo co-",
        faz: "Sempre junto, até antes de o e de h: cooperar, coobrigado, coorientador, coexistir, coerdeiro. Antes de r, dobra: corréu.",
      },
      {
        termo: "Bem e mal",
        faz: "Bem: hífen quase sempre (bem-vindo, bem-estar, bem-humorado), mas junta nos derivados de querer e fazer (benquerer, benquisto, benfeito, benfeitor). Mal: hífen antes de vogal e h (mal-estar, mal-educado, mal-humorado); junto antes de consoante (malcriado, malfeito).",
        pista: "No plural, só a última palavra varia: bem-estares, mal-entendidos.",
      },
      {
        termo: "Sempre com hífen",
        faz: "Ex-, vice-, recém-, sem-, além- e aquém- usam hífen sempre: ex-aluno, vice-diretor, recém-nascido, sem-terra, além-mar, aquém-mar.",
      },
      {
        parte: "13. Hífen: mais prefixos especiais",
        termo: "Pré, pró e pós",
        faz: "Com acento (tônicos), usam hífen: pré-escolar, pró-reitor, pós-graduação. Sem acento (átonos), juntam: preestabelecer, promover, pospor.",
      },
      {
        termo: "Sub, sob, ab, ad e ob",
        faz: "Usam hífen antes de r: sub-região, sub-reitor, sob-roda, ab-rogar, ob-rogar. Sub- usa também antes de b e h: sub-base, sub-humano.",
        pista: "Antes das outras letras, juntam: subsolo, subtítulo.",
      },
      {
        termo: "Circum e pan",
        faz: "Usam hífen antes de vogal, h, m e n: pan-americano, pan-africano, circum-navegação, circum-escolar.",
      },
      {
        parte: "14. Hífen nos compostos",
        termo: "Hífen nos compostos",
        faz: "Composto sem palavra de ligação mantém o hífen: guarda-chuva, segunda-feira, arco-íris. Com palavra de ligação, perde: pé de moleque, dia a dia, fim de semana. Os que perderam a ideia de composição se escrevem juntos: mandachuva, paraquedas, girassol, pontapé.",
        pista: "Com ligação, o hífen fica só nos nomes de plantas e animais (bem-te-vi, erva-doce) e em poucos consagrados: cor-de-rosa, água-de-colônia, mais-que-perfeito, pé-de-meia.",
      },
      {
        termo: "Composto sem ligação",
        faz: "Usa hífen: guarda-chuva, arco-íris, boa-fé, vaga-lume, segunda-feira, homem-bomba, força-tarefa. Palavras repetidas também: corre-corre, pega-pega.",
      },
      {
        termo: "Composto com ligação",
        faz: "Fica sem hífen: mão de obra, dia a dia, fim de semana, pé de moleque, ponto e vírgula, cara de pau.",
        pista: "Exceções com hífen: cor-de-rosa, água-de-colônia, mais-que-perfeito, pé-de-meia, arco-da-velha, gota-d'água, ao deus-dará, à queima-roupa e as plantas e os animais (bem-te-vi, erva-doce, pimenta-do-reino, bico-de-papagaio).",
      },
      {
        termo: "Encadeamento",
        faz: "O hífen também liga palavras que formam um trajeto ou uma relação: o percurso casa-trabalho, a relação causa-efeito.",
      },
      {
        termo: "Derivação × composição",
        faz: "Derivação: o radical ganha prefixo ou sufixo (in + feliz = infeliz; feliz + mente = felizmente). Composição: juntam-se dois radicais (guarda-chuva, planalto).",
        pista: "Radical é a parte que carrega o sentido: “feliz” em “infelizmente”.",
      },
      {
        termo: "Aglutinação × justaposição",
        faz: "Aglutinação: as palavras se fundem e perdem som (planalto = plano + alto; lobisomem; embora). Justaposição: juntam sem perder som (girassol, passatempo, pontapé).",
      },
      {
        parte: "15. Letras: família e ç",
        termo: "A derivada segue a primitiva",
        faz: "A família da palavra mantém a letra: análise → analisar; pesquisa → pesquisar; loja → lojista; cheio → encher.",
        pista: "Na dúvida, procure a palavra de origem.",
      },
      {
        termo: "Quando usar ç",
        faz: "-ção nas palavras ligadas a -to, -tor e -tivo e nos nomes de ação: exceção (exceto), redação (redator), intuição (intuitivo), educação. Família de ter: -tenção (manutenção, retenção, detenção, contenção).",
        pista: "Verbo de palavra terminada em -ce leva ç: alcance → alcançar; lance → lançar.",
      },
      {
        termo: "Depois de ditongo",
        faz: "Som de s depois de ditongo: ç (eleição, feição). Som de z depois de ditongo: s (coisa, lousa, causa).",
      },
      {
        parte: "16. Letras: s, ss e sc",
        termo: "S de -nder e -ertir",
        faz: "Verbos em -nder e -ndir dão s: pretender → pretensão, defender → defesa, despender → despesa, expandir → expansão, fundir → fusão. Verbos em -erter, -ertir e -ergir também: converter → conversão, divertir → diversão, imergir → imersão, aspergir → aspersão.",
      },
      {
        termo: "S de -pelir e -correr",
        faz: "-pelir vira -puls: expelir → expulsão, impelir → impulso, compelir → compulsório. -correr vira -curs: concorrer → concurso, discorrer → discurso, percorrer → percurso.",
      },
      {
        termo: "Quando usar ss",
        faz: "-ceder → -cess (exceder → excesso, conceder → concessão, anteceder → antecessor). -primir → -press (imprimir → impressão, comprimir → compressa). -gredir → -gress (agredir → agressão, progredir → progresso). -meter → -miss ou -mess (comprometer → compromisso, prometer → promessa, remeter → remessa, intrometer → intromissão).",
        pista: "Exceção lembra exceto: por isso leva ç.",
      },
      {
        termo: "O dígrafo sc",
        faz: "Grafias para guardar: acréscimo, adolescente, ascensão, consciência, crescer, descer, discernimento, discente, disciplina, fascínio, imprescindível, nascer, obsceno, oscilar, plebiscito, recrudescer, reminiscência, rescisão, ressuscitar, suscitar, transcender.",
        pista: "Na conjugação, vira sç antes de a e o: nasço, nasça, cresço, cresça, desço, desça.",
      },
      {
        parte: "17. Letras: s ou z",
        termo: "Sufixos com s",
        faz: "-oso e -osa (gostoso, ardiloso), -ase, -ese, -ise e -ose (crase, tese, análise, glicose) e -isa de feminino (poetisa) levam s.",
        pista: "Exceções com z: gozo, gaze, deslize, baliza, coriza.",
      },
      {
        termo: "Pôr, querer e usar",
        faz: "Levam s em todas as formas: pus, pusemos, puseram, pusermos; quis, quisesse, quiseram; usasse, usassem.",
      },
      {
        termo: "-ês/-esa × -ez/-eza",
        faz: "-ês e -esa indicam origem ou título: camponês, burguesa, marquês, duquesa, princesa. -ez e -eza formam substantivo a partir de adjetivo: limpo → limpeza, belo → beleza, lúcido → lucidez, embriaguez.",
      },
      {
        termo: "-isar × -izar",
        faz: "Se a palavra de origem tem s, use -isar: análise → analisar, paralisia → paralisar, pesquisa → pesquisar, aviso → avisar. Se não tem, use -izar: economia → economizar, terror → aterrorizar, frágil → fragilizar, real → realizar.",
        pista: "Exceções com z: catequizar, sintetizar, hipnotizar, batizar.",
      },
      {
        termo: "-sinho × -zinho",
        faz: "Se a palavra já tem s no fim do radical, use -sinho: casa → casinha, mesa → mesinha, lápis → lapisinho. Se não tem, use -zinho: mulher → mulherzinha, avião → aviãozinho, café → cafezinho, árvore → arvorezinha, pincel → pincelzinho.",
      },
      {
        parte: "18. Letras: g, j, x e ch",
        termo: "Quando usar j",
        faz: "Verbos em -jar mantêm o j: viajar → que eles viajem; arranjar → arranje; trajar → traje. Família com j: loja → lojista, gorja → gorjeta, canja → canjica. Palavras de origem indígena, africana ou popular: jiboia, jiló, pajé, jeca. Também: ojeriza.",
      },
      {
        termo: "Quando usar g",
        faz: "Terminações -ágio, -égio, -ígio, -ógio e -úgio: pedágio, colégio, prestígio, relógio, refúgio. Substantivos em -gem: viagem, ferrugem, garagem.",
        pista: "Exceções com j: pajem, lambujem.",
      },
      {
        termo: "Viagem × viajem",
        faz: "Viagem, com g, é substantivo: a viagem foi longa. Viajem, com j, é verbo: espero que eles viajem cedo.",
      },
      {
        termo: "Quando usar x",
        faz: "Depois de en- e de me-: enxergar, enxurrada, enxada, enxerto, mexer, mexerica. Depois de ditongo: ameixa, deixar, peixe, feixe, queixa.",
        pista: "Exceções com ch: encher e família (de cheio: enchente), encharcar (de charco), enchiqueirar (de chiqueiro), mecha, enchova, recauchutar, guache.",
      },
      {
        parte: "19. Grafias que caem",
        termo: "Grafias que caem em prova",
        faz: "Espontâneo, simplesmente, empecilho, privilégio, supérfluo, ascensão, subsídio (o s soa como s), ardiloso, desprezo, desprezível, suspensão, restrição, presunção, umedecer, úmido, desfalecer, aparecer, decrescer, prevalecer.",
      },
      {
        termo: "Consertar × concertar; coser × cozer",
        faz: "Consertar é reparar (consertar o carro). Concertar é combinar, harmonizar (concertar um acordo). Coser é costurar. Cozer é cozinhar.",
      },
      {
        parte: "20. Maiúsculas",
        termo: "Maiúscula: nomes próprios",
        faz: "Nomes de pessoas, lugares, órgãos e instituições, inclusive os compostos: Polícia Rodoviária Federal, Ministério da Justiça, Pró-Reitoria de Ensino. Logradouros: Rua da Paz, Praça das Flores.",
        pista: "Nome comum tratado como ser único ou personificado também vai com maiúscula: o Estado, a Nação, a Morte. Nome de marca já é nome próprio.",
      },
      {
        termo: "Maiúscula: tratamento e datas",
        faz: "Pronomes de tratamento e suas abreviaturas: Vossa Excelência (V. Exa.), Vossa Senhoria (V. Sa.). Datas oficiais, festas e épocas: Sete de Setembro, Natal, Dia das Mães, Idade Média.",
      },
      {
        termo: "Maiúscula: títulos e saberes",
        faz: "Em títulos de obras, as palavras principais vão com maiúscula; artigos, preposições e conjunções no meio ficam em minúscula: “Guia de Trânsito para a Estrada”. Ramos do saber e disciplinas: a Ética, a Matemática, o Direito.",
      },
      {
        termo: "Pontos cardeais",
        faz: "Maiúscula quando nomeiam região: o Nordeste, o Sul do país. Minúscula quando indicam direção: de norte a sul, vento leste, zona leste.",
      },
      {
        termo: "Começo de frase e dois-pontos",
        faz: "Começo de período e de citação: maiúscula. Depois de dois-pontos, sem citação: minúscula.",
      },
      {
        parte: "21. Siglas e abreviações",
        termo: "Siglas: maiúsculas ou não",
        faz: "Até 3 letras: todas maiúsculas (PM, TV, CPF). Mais de 3 letras lidas uma a uma: maiúsculas (INSS, BNDES). Lidas como palavra: só a inicial maiúscula (Detran, Ibama).",
        pista: "Algumas misturam por tradição: CNPq.",
      },
      {
        termo: "Siglas: plural e pontos",
        faz: "Plural com s minúsculo e sem apóstrofo: PDFs, CPFs, ONGs. Sem ponto entre as letras nem no fim.",
        pista: "Algumas viraram palavra comum: aids, jipe, laser, radar, óvni. E geram derivados: aidético.",
      },
      {
        termo: "Abreviações",
        faz: "Primeira sílaba + primeira letra da seguinte + ponto, mantendo o acento: gram. (gramática), gên. (gênero), créd. (crédito), lóg. (lógica).",
        pista: "Se a segunda sílaba começa com duas consoantes, as duas entram: pess. (pessoa), constr. (construção), secr. (secretário). Exceções consagradas: a. C., apto., cia., pág. ou p.",
      },
      {
        parte: "22. Expressões mais cobradas",
        termo: "Expressões problemáticas",
        faz: "Por que: pergunta ou “pelo qual”. Por quê: fim de frase. Porque: explicação. Porquê: substantivo. Mal × mau: bem × bom. Há: tempo passado. A: futuro ou distância. Onde: lugar parado. Aonde: movimento.",
        pista: "Acerca de = sobre. Há cerca de = faz aproximadamente.",
      },
      {
        termo: "Mal × mau",
        faz: "Mal é o contrário de bem (dormiu mal), pode significar “logo que” (mal chegou, saiu) e pode ser substantivo (um mal, uma doença). Mau é o contrário de bom (mau motorista, mau humor).",
        pista: "Troque por bem ou bom: se couber “bem”, é mal; se couber “bom”, é mau.",
      },
      {
        termo: "Há × a",
        faz: "Há: tempo passado (há dez anos) ou sentido de existir (há vagas). A: tempo futuro (daqui a dez dias) ou distância (a dois quilômetros).",
        pista: "“Há dez anos atrás” repete a ideia: use “há dez anos” ou “dez anos atrás”.",
      },
      {
        termo: "Os quatro porquês",
        faz: "Por que: em pergunta, direta ou indireta (por que saiu?; não sei por que saiu), e no sentido de “pelo qual” (a estrada por que passei). Por quê: antes de ponto ou pausa forte (saiu por quê?). Porque: causa ou explicação (saiu porque choveu). Porquê: substantivo, com artigo ou outro determinante (o porquê da multa).",
      },
      {
        termo: "Onde × aonde",
        faz: "Onde: lugar parado, ideia de “em” (onde você mora?). Aonde: movimento, ideia de “a” (aonde você vai?).",
        pista: "Onde não serve para tempo: diga “no momento em que”, não “no momento onde”.",
      },
      {
        parte: "23. Expressões: pares parecidos",
        termo: "Mas × mais; a fim × afim; a par × ao par",
        faz: "Mas: ideia contrária (porém). Mais: quantidade, contrário de menos. A fim de: finalidade (estuda a fim de passar). Afim: parecido, com afinidade (áreas afins). A par: informado (estou a par do caso). Ao par: mesmo valor (câmbio ao par).",
      },
      {
        termo: "Acerca de e parecidas",
        faz: "Acerca de: sobre, a respeito de. A cerca: a cerca do terreno. Há cerca de: faz mais ou menos ou existem mais ou menos (há cerca de dez anos). A cerca de: a mais ou menos (a cerca de dez metros).",
      },
      {
        termo: "Tampouco, trás e traz",
        faz: "Tampouco: também não. Tão pouco: muito pouco. Trás: lugar, atrás (por trás, para trás). Traz: verbo trazer (ele traz o documento).",
      },
      {
        termo: "Cessão, sessão e seção",
        faz: "Cessão: ato de ceder (cessão de direitos). Sessão: reunião ou tempo de um evento (sessão do júri, sessão de cinema). Seção: divisão, parte (seção de esportes).",
      },
      {
        termo: "Iminente × eminente",
        faz: "Iminente: prestes a acontecer (perigo iminente). Eminente: importante, elevado (um eminente jurista).",
      },
      {
        parte: "24. Expressões: sentido e direção",
        termo: "Ao invés de × em vez de",
        faz: "Ao invés de: ao contrário de (subiu ao invés de descer). Em vez de: no lugar de (pediu suco em vez de café).",
        pista: "Em vez de serve em qualquer caso; ao invés de, só com ideias opostas.",
      },
      {
        termo: "De mais × demais",
        faz: "De mais: contrário de “de menos” (não vi nada de mais). Demais: excesso (comeu demais) ou “os outros” (os demais saíram).",
      },
      {
        termo: "Ao encontro de × de encontro a",
        faz: "Ao encontro de: a favor, na mesma direção (a proposta veio ao encontro do que queríamos). De encontro a: contra, choque (o carro foi de encontro ao muro).",
      },
      {
        termo: "Senão × se não",
        faz: "Senão: do contrário (estude, senão vai reprovar), mas sim, a não ser, exceto. Também é substantivo: um senão (um defeito). Se não: “caso não” (se não chover, viajo) ou “se” + não (perguntou se não vinha).",
        pista: "Com verbo subentendido, as duas formas valem: difícil, senão impossível; difícil, se não impossível.",
      },
      {
        termo: "Abaixo, debaixo e embaixo",
        faz: "Juntos quando são advérbios: abaixo, debaixo de, embaixo de. Separados quando a preposição vem antes de “baixo”: de cima a baixo, de baixo para cima, por baixo.",
      },
      {
        termo: "Sob × sobre; a partir de",
        faz: "Sob: embaixo de (sob a ponte, sob essa perspectiva). Sobre: em cima de ou a respeito de (falou sobre trânsito). “A partir de” se escreve sempre separado.",
      },
      {
        parte: "25. Verbos e Acordo",
        termo: "Verbos derivados",
        faz: "Seguem o verbo de origem: ter → tiveram, detiveram, mantiveram; pôr → puseram, propuseram, compuseram; vir → vieram, intervieram.",
        pista: "Por isso é “ele interveio”, como “ele veio”; nunca “interviu”.",
      },
      {
        termo: "Trema",
        faz: "Foi abolido. O u continua soando, só sem o sinal: frequente, linguiça, aguentar, tranquilo.",
        pista: "Fica apenas em nomes próprios estrangeiros e nas palavras derivadas deles.",
      },
      {
        termo: "Verbos -guar, -quar e -quir",
        faz: "Têm duas pronúncias. Força no a ou no i: com acento (enxáguo, enxágue, delínquo). Força no u: sem acento (enxaguo, enxague, delinquo).",
        pista: "Arguir e redarguir perderam o acento: ele argui, eles arguem.",
      },
      {
        termo: "O que o Acordo mudou",
        faz: "Tirou o trema; tirou a maioria dos acentos diferenciais (para, pelo, polo, pera); tirou o acento do ditongo aberto em paroxítona (ideia); tirou o acento de ee e oo (leem, voo); tirou o acento do i e u depois de ditongo em paroxítona (feiura).",
      },
    ],
    cuidado:
      "Palavras de tonicidade diferente só dividem a mesma regra no caso do hiato: “juízes” (paroxítona) e “açaí” (oxítona). Terminar igual não basta: “anéis” é oxítona e “imóveis” é paroxítona. No hífen, olhe só a última letra do prefixo e a primeira da palavra: iguais separam, diferentes juntam, r e s dobram.",
  },
  questoes: [
    {
      topico: "Fonemas e dígrafos",
      subassunto: "Contagem de letras e fonemas",
      dificuldade: 4,
      raciocinio: "Separar o que é dígrafo (um som) do que é encontro de dois sons, palavra por palavra.",
      enunciado:
        "Um boletim de ocorrência traz as palavras “guincho”, “exceção”, “queixa”, “tombamento” e “carro”. Considerando a pronúncia padrão, assinale a análise correta da relação entre letras e fonemas.",
      alternativas: [
        "“exceção” tem sete letras e sete fonemas, porque “xc” é encontro consonantal.",
        "“tombamento” tem dez letras e nove fonemas, porque só “en” nasaliza a vogal.",
        "“guincho” tem sete letras e quatro fonemas, porque reúne três dígrafos.",
        "“queixa” tem seis letras e seis fonemas, porque “qu” conserva o som do “u”.",
        "“carro” tem cinco letras e cinco fonemas, porque “rr” representa dois sons.",
      ],
      correta: 2,
      explicacao:
        "Em “guincho” há três dígrafos: “gu” (o u não soa), “in” (vogal nasal) e “ch”. As sete letras viram quatro sons: /g/, /ĩ/, /x/ e /u/.",
      explicacaoErradas:
        "“xc” em “exceção” é dígrafo, com som de s, então são seis fonemas. “tombamento” tem dois dígrafos nasais, “om” e “en”: oito fonemas. Em “queixa”, o “u” de “qu” não soa: cinco fonemas. “rr” é dígrafo: “carro” tem quatro fonemas.",
      pegadinha:
        "Achar que m e n depois de vogal sempre têm som próprio. Antes de outra consoante, eles só nasalizam a vogal e formam dígrafo.",
      conhecimento:
        "Dígrafo é uma dupla de letras com um som só. Cada dígrafo faz a palavra ter um fonema a menos do que letras.",
    },
    {
      topico: "Acentuação gráfica",
      subassunto: "Regra do hiato em tonicidades diferentes",
      dificuldade: 5,
      raciocinio: "Classificar cada palavra pela tonicidade e pela terminação antes de comparar as regras.",
      enunciado:
        "Em relatórios de uma equipe de fiscalização aparecem as duplas de palavras abaixo. Assinale a dupla em que as duas palavras recebem acento pela mesma regra.",
      alternativas: [
        "“anéis” e “imóveis”",
        "“também” e “hífen”",
        "“júri” e “juízo”",
        "“refém” e “têm”",
        "“Piauí” e “saída”",
      ],
      correta: 4,
      explicacao:
        "“Piauí” e “saída” têm i tônico em hiato. A regra do hiato vale para oxítonas e paroxítonas, por isso as duas se ligam a ela mesmo com tonicidades diferentes.",
      explicacaoErradas:
        "“anéis” é oxítona com ditongo aberto; “imóveis” é paroxítona terminada em ditongo. “também” é oxítona em “em”; “hífen” é paroxítona em n. “júri” é paroxítona em i; “juízo” segue o hiato. “refém” é oxítona; “têm” tem acento diferencial de plural.",
      pegadinha:
        "Comparar só o fim da palavra. “anéis” e “imóveis” terminam em “eis”, mas a força da voz cai em lugares diferentes.",
      conhecimento:
        "Tonicidades diferentes indicam regras diferentes. A exceção é a regra do hiato, que alcança oxítonas e paroxítonas. “Piauí” mantém o acento, mesmo depois de ditongo, por ser oxítona.",
    },
    {
      topico: "Acentuação gráfica",
      subassunto: "Acentos mantidos e abolidos pela ortografia atual",
      dificuldade: 5,
      raciocinio: "Conferir cada verbo no singular e no plural e lembrar dos acentos que caíram.",
      enunciado:
        "Assinale a frase, retirada de um relatório de operação, que está inteiramente de acordo com a ortografia oficial quanto à acentuação.",
      alternativas: [
        "As equipes que intervêm na pista veem os riscos, e ninguém pôde sair antes do fim.",
        "O radar detém os dados da via, e os postos também detém os registros da semana.",
        "O condutor não crê na multa, e os passageiros crêem que houve erro de leitura.",
        "O heróico resgate na serra durou horas e terminou sem nenhuma vítima em estado grave.",
        "O agente pára o veículo no acostamento e pede os documentos do condutor e do carro.",
      ],
      correta: 0,
      explicacao:
        "“intervêm” está no plural, com circunflexo; “veem” perdeu o acento na ortografia atual; “pôde”, no passado, mantém o acento que o distingue de “pode”.",
      explicacaoErradas:
        "“os postos detém” pede o plural “detêm”. “crêem” perdeu o acento: “creem”. “heróico” é paroxítona com ditongo aberto, sem acento: “heroico”. “pára” perdeu o acento: “para”.",
      pegadinha:
        "“têm” e “vêm” continuam com circunflexo, mas “veem” e “creem” não. A dupla “ee” é outro caso: perdeu o acento.",
      conhecimento:
        "Derivados de ter e vir seguem a marca de número: singular com agudo (detém, intervém), plural com circunflexo (detêm, intervêm).",
    },
    {
      topico: "Emprego do hífen",
      subassunto: "Prefixos com regra própria e compostos",
      dificuldade: 5,
      raciocinio: "Testar cada palavra pela regra do prefixo, sem confiar na aparência.",
      enunciado: "Assinale a sequência em que todas as palavras estão grafadas de acordo com a ortografia oficial.",
      alternativas: [
        "cooperado, sub-secretaria, pan-asiático, mandachuva, malcriado",
        "coobrigado, sub-base, pan-americano, paraquedas, mal-humorado",
        "co-obrigado, sub-reitor, pan-africano, girassol, bem-vindo",
        "coautor, sub-raça, panamericano, pontapé, bem-estar",
        "coerdeiro, sub-bibliotecário, pan-helênico, para-quedas, mal-estar",
      ],
      correta: 1,
      explicacao:
        "“co” nunca usa hífen, mesmo diante de o (“coobrigado”). “sub” pede hífen antes de b. “pan” pede hífen antes de vogal. “paraquedas” perdeu o hífen. “mal” pede hífen antes de h.",
      explicacaoErradas:
        "“sub-secretaria” não existe: “subsecretaria”, porque “sub” só pede hífen antes de b, h e r. “co-obrigado” contraria a regra do “co”. “panamericano” deveria ter hífen. “para-quedas” é a grafia antiga.",
      pegadinha:
        "Aplicar a regra de “letras iguais se separam” ao “co”. Ele é a exceção: junta-se sempre, até com outro o.",
      conhecimento:
        "“sub” segue regra própria: hífen antes de b, h e r. “paraquedas”, “paraquedista”, “mandachuva” e “pontapé” se escrevem juntos porque perderam a noção de composição.",
    },
    {
      topico: "Expressões problemáticas",
      subassunto: "Porquês, há e a, mal e mau, onde e aonde",
      dificuldade: 4,
      raciocinio: "Trocar cada expressão pelo sinônimo que a regra prevê e ver se a frase continua certa.",
      enunciado: "Assinale a frase em que todas as expressões estão empregadas de acordo com a norma-padrão.",
      alternativas: [
        "A equipe sabe o porque da mudança e irá, daqui a dois dias, ao local onde houve o acidente.",
        "O motorista agiu mau ao sair do posto, porque havia óleo na pista e o trecho estava molhado.",
        "Aonde fica o posto em que a ocorrência foi registrada há cerca de três horas nesta manhã?",
        "Ninguém explicou por que o radar falhou; há cerca de dois anos, o aparelho já dava erro.",
        "A nota trata a cerca das mudanças na escala e não diz quando elas entram em vigor na região.",
      ],
      correta: 3,
      explicacao:
        "“por que” equivale a “por qual motivo” na pergunta indireta, e “há cerca de” significa “faz aproximadamente”, indicando tempo passado.",
      explicacaoErradas:
        "“o porque” está substantivado e pede “o porquê”. “agiu mau” pede o advérbio “mal”, o contrário de “bem”. “Aonde fica” não tem movimento e pede “Onde”. “a cerca das mudanças” significa “sobre” e pede “acerca das”.",
      pegadinha:
        "Achar que “por que” só aparece em frase com ponto de interrogação. A pergunta indireta também usa a forma separada.",
      conhecimento:
        "“Aonde” pede verbo de movimento com a preposição a (ir a, chegar a). Sem movimento, usa-se “onde”.",
    },
    {
      topico: "Emprego das letras",
      subassunto: "Grafias que mais caem em prova",
      dificuldade: 4,
      raciocinio: "Ler cada palavra sílaba por sílaba e lembrar da família dela.",
      enunciado: "Assinale a frase de relatório escrita sem nenhum desvio de grafia.",
      alternativas: [
        "Pedimos que os condutores viagem de dia, pois a obra causa lentidão e muitos desvios.",
        "A entidade beneficiente doou coletes, e a ascensão do novo chefe do posto foi rápida.",
        "O condutor quis recorrer, mas a excessão prevista na norma não alcançava aquele caso.",
        "A extensão da fila foi o maior impecilho à vistoria feita na manhã daquele feriado.",
        "A paralisação da via exigiu análise do trecho, e a equipe pôs os cones sem hesitar.",
      ],
      correta: 4,
      explicacao:
        "“paralisação” vem de “paralisar” (com s), “análise” e “pôs” se escrevem com s, e “hesitar”, com h, significa “ficar em dúvida”.",
      explicacaoErradas:
        "“viagem” é substantivo; o verbo, aqui, é “viajem”, com j. “beneficiente” não existe: “beneficente”. “excessão” não existe: “exceção”. “impecilho” não existe: “empecilho”.",
      pegadinha:
        "“viagem” e “viajem” soam iguais. A troca do g pelo j marca a diferença entre o nome e o verbo “viajar”.",
      conhecimento:
        "A família da palavra orienta a letra: “analisar” vem de “análise” e “paralisar” vem de “paralisia”, por isso os dois têm s, e “viajar” mantém o j em todas as formas.",
    },
  ],
};

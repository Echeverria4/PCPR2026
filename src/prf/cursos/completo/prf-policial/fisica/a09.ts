import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "fisica-09",
  resumo: {
    ideia:
      "Grandeza escalar precisa só de número e unidade. Grandeza vetorial precisa também de direção e sentido, por isso a soma depende do ângulo. São 21 blocos: o que é um vetor; escalares e vetoriais; soma: regra do paralelogramo; soma: regra do polígono; módulo da resultante; decomposição; equilíbrio com várias forças; vetores unitários i e j; vetor vezes número; diferença de vetores; notação científica; ordem de grandeza; algarismos significativos; contas com significativos; análise dimensional; homogeneidade e conferência de fórmulas; SI: grandezas e unidades de base; unidades derivadas; prefixos e escrita das unidades; unidades fora do SI e conversões; leituras de prova.",
    itens: [
      {
        parte: "1. O que é um vetor",
        termo: "Vetor",
        faz: "Desenho (seta) usado para representar uma grandeza vetorial.",
        pista: "Na matemática é um segmento de reta orientado; na física, serve para mostrar força, velocidade etc.",
      },
      {
        termo: "Três características",
        faz: "Módulo (tamanho, o valor), direção (a reta onde está) e sentido (para onde a seta aponta).",
      },
      {
        termo: "Reta suporte",
        faz: "É a reta sobre a qual a seta está. Ela dá a direção do vetor.",
      },
      {
        termo: "Origem e extremidade",
        faz: "Origem é o começo da seta; extremidade é a ponta. A ponta mostra o sentido.",
      },
      {
        termo: "Direção × sentido",
        faz: "Direção: horizontal, vertical, norte-sul… Sentido: para a direita, para cima, para o norte… Uma direção tem dois sentidos.",
      },
      {
        termo: "Vetores iguais",
        faz: "Só são iguais se tiverem o mesmo módulo, a mesma direção e o mesmo sentido.",
      },
      {
        parte: "2. Escalares e vetoriais",
        termo: "Escalares",
        faz: "Massa, tempo, temperatura, energia e trabalho.",
        pista: "Ficam bem definidas só com número e unidade. Também: densidade, volume, potência, pressão, carga elétrica, distância percorrida.",
      },
      {
        termo: "Vetoriais",
        faz: "Força, velocidade, aceleração, impulso e quantidade de movimento.",
        pista: "Precisam de número, unidade, direção e sentido. Também: deslocamento, peso, campo elétrico, campo magnético, torque.",
      },
      {
        termo: "Teste rápido",
        faz: "Pergunte: “só o número basta?”. Massa de 70 kg: basta (escalar). Andar 10 m: falta dizer para onde (vetorial).",
      },
      {
        termo: "Deslocamento × distância",
        faz: "Deslocamento é vetor (do ponto inicial ao final, em linha reta). Distância percorrida é escalar (o caminho todo).",
      },
      {
        termo: "Torque e centro de massa",
        faz: "Torque (momento de uma força) é vetorial. A posição do centro de massa também é tratada como vetor, por ser medida a partir de uma origem.",
      },
      {
        termo: "Trabalho é escalar",
        faz: "Mesmo vindo de uma força (vetor), o trabalho e a energia são escalares.",
      },
      {
        parte: "3. Soma: regra do paralelogramo",
        termo: "Resultante",
        faz: "Fica entre a diferença e a soma dos módulos.",
        pista: "Resultante é o vetor que substitui todos os outros juntos (a soma vetorial).",
      },
      {
        termo: "Regra do paralelogramo",
        faz: "Serve para somar DOIS vetores. 1) Junte as origens. 2) Trace paralelas a cada vetor, formando um paralelogramo. 3) A resultante vai da origem comum até o canto oposto.",
      },
      {
        termo: "Ângulo da fórmula",
        faz: "É o ângulo entre os dois vetores quando estão com as origens juntas.",
      },
      {
        parte: "4. Soma: regra do polígono",
        termo: "Regra do polígono",
        faz: "Serve para somar vários vetores. Ponha a origem de cada vetor na ponta do anterior; a resultante vai da origem do primeiro até a ponta do último.",
      },
      {
        termo: "Polígono fechado",
        faz: "Se a ponta do último vetor cai exatamente na origem do primeiro, a resultante é zero.",
        pista: "Só vale se todos seguem “ponta com origem”. Um vetor virado ao contrário quebra a regra.",
      },
      {
        termo: "Ida e volta ao mesmo ponto",
        faz: "Quem sai de um ponto e volta a ele tem deslocamento total zero: a soma dos vetores deslocamento (A→B, B→C, C→A) é nula.",
      },
      {
        termo: "Vetor fora da sequência",
        faz: "Se um vetor do desenho aponta ao contrário da sequência, ele entra com sinal de menos na equação (ex.: a + b − c = 0).",
      },
      {
        termo: "Três vetores iguais com soma zero",
        faz: "Precisam formar um triângulo fechado (120° entre eles, com origens juntas). Dois opostos na mesma direção se anulam, mas o terceiro sobra.",
      },
      {
        parte: "5. Módulo da resultante",
        termo: "Soma com ângulo",
        faz: "R² = a² + b² + 2·a·b·cos θ.",
        pista: "A 90°, vira Pitágoras.",
      },
      {
        termo: "Mesmo sentido (0°)",
        faz: "R = a + b. É a maior resultante possível.",
      },
      {
        termo: "Sentidos opostos (180°)",
        faz: "R = |a − b|. É a menor resultante possível.",
      },
      {
        termo: "Perpendiculares (90°)",
        faz: "R² = a² + b² (Pitágoras).",
      },
      {
        termo: "Exemplo de resultantes",
        faz: "Forças de 6 N e 8 N: a 0°, 14 N; a 180°, 2 N; a 90°, 10 N. Qualquer outro ângulo dá entre 2 N e 14 N.",
      },
      {
        termo: "Achar o lado que falta",
        faz: "Perpendiculares com resultante de 50 N e uma força de 30 N: a outra é √(50² − 30²) = 40 N.",
      },
      {
        termo: "Iguais a 60° e a 120°",
        faz: "Dois vetores iguais a F: a 60°, R = F·√3; a 120°, R = F.",
      },
      {
        parte: "6. Decomposição",
        termo: "Decomposição",
        faz: "Fx = F·cos θ e Fy = F·sen θ, com θ medido a partir do eixo x.",
        pista: "Trocar um vetor por dois (componentes) que, somados, dão o mesmo efeito.",
      },
      {
        termo: "Cosseno ou seno",
        faz: "A componente no lado junto ao ângulo leva cosseno; a do lado oposto ao ângulo leva seno.",
        pista: "Se o ângulo for medido a partir do eixo y, as funções se invertem.",
      },
      {
        termo: "Exemplo de decomposição",
        faz: "Força de 100 N a 30° da horizontal: Fx = 100 · 0,87 = 87 N e Fy = 100 · 0,5 = 50 N.",
      },
      {
        termo: "Plano inclinado",
        faz: "O peso se decompõe ao longo da rampa (P·sen θ) e contra a rampa (P·cos θ). Ex.: P = 100 N e 30°: 50 N ao longo e cerca de 87 N contra a rampa.",
      },
      {
        termo: "Por que decompor",
        faz: "Com mais de dois vetores, decompor tudo em x e y e somar cada eixo é o caminho mais seguro.",
      },
      {
        parte: "7. Equilíbrio com várias forças",
        termo: "Resultante nula",
        faz: "Equilíbrio = soma das forças zero. Na prática: soma em x = 0 e soma em y = 0.",
      },
      {
        termo: "Três cordas num dinamômetro",
        faz: "Três forças de 200 N: uma na vertical e duas a 60° dela, uma de cada lado. As horizontais se cancelam; a vertical total é 200 + 2 · 200 · cos 60° = 400 N.",
      },
      {
        termo: "Razão entre forças em equilíbrio",
        faz: "Força F a um ângulo θ da horizontal equilibrada por F1 (horizontal) e F2 (vertical): F1 = F·cos θ e F2 = F·sen θ. Com 37° (cos 0,8; sen 0,6): F1 ÷ F2 = 0,8 ÷ 0,6 ≈ 1,33.",
      },
      {
        termo: "Duas iguais a 120°",
        faz: "Duas forças de 25 N com 120° entre si: resultante de 25 N. Para equilibrar, a terceira também tem 25 N, no sentido oposto.",
      },
      {
        termo: "Três iguais a 120°",
        faz: "Três forças de mesmo valor, com 120° entre cada uma: a soma é zero.",
      },
      {
        parte: "8. Vetores unitários i e j",
        termo: "Versores i e j",
        faz: "i é um vetor de tamanho 1 no eixo x; j, de tamanho 1 no eixo y. Todo vetor no plano vira “a·i + b·j”.",
      },
      {
        termo: "Somar por componentes",
        faz: "Soma-se i com i e j com j. Ex.: (2i + 4j) + (3i − j) = 5i + 3j.",
      },
      {
        termo: "Módulo pelas componentes",
        faz: "|a·i + b·j| = √(a² + b²). Ex.: 3i + 4j tem módulo 5.",
      },
      {
        termo: "Conferir igualdades",
        faz: "Escreva cada vetor da figura em i e j e teste cada alternativa. Ex.: A = 4j e D = 2i dão A + D = 2i + 4j; a alternativa certa é a que tem um vetor igual a 2i + 4j.",
      },
      {
        parte: "9. Vetor vezes número",
        termo: "Direção não muda",
        faz: "Multiplicar um vetor por um número nunca muda a direção. Pode mudar só o módulo e o sentido.",
      },
      {
        termo: "Número maior que 1",
        faz: "O módulo aumenta. Ex.: a = 5; 3·a tem módulo 15, mesmo sentido.",
      },
      {
        termo: "Número entre 0 e 1",
        faz: "O módulo diminui. Ex.: ½·a tem módulo 2,5, mesmo sentido.",
      },
      {
        termo: "Número negativo",
        faz: "O sentido se inverte. Ex.: −2·a tem módulo 10 e sentido oposto; −½·a tem módulo 2,5 e sentido oposto.",
      },
      {
        termo: "Vetor oposto",
        faz: "−a = a multiplicado por −1: mesmo módulo, mesma direção, sentido contrário.",
      },
      {
        parte: "10. Diferença de vetores",
        termo: "Subtrair é somar o oposto",
        faz: "a − b = a + (−b). Vira o vetor b ao contrário e soma.",
      },
      {
        termo: "Módulo da diferença",
        faz: "|a − b|² = a² + b² − 2·a·b·cos θ. Na soma o sinal do meio é +; na diferença é −.",
      },
      {
        termo: "Exemplo da diferença",
        faz: "a = 6 e b = 8 a 60°: soma = √(36 + 64 + 48) ≈ 12,2; diferença = √(36 + 64 − 48) ≈ 7,2. A 90°, as duas dão 10.",
      },
      {
        termo: "Variação de velocidade",
        faz: "Δv = v final − v inicial é uma diferença de vetores. Por isso, em curva com velocidade de valor constante, Δv não é zero.",
      },
      {
        parte: "11. Notação científica",
        termo: "Forma da notação científica",
        faz: "Número = x · 10ⁿ, com x de 1 até menos de 10 (um algarismo antes da vírgula).",
      },
      {
        termo: "Vírgula para a esquerda",
        faz: "Cada casa andada para a esquerda soma 1 no expoente. Ex.: 380.000.000 m = 3,8 · 10⁸ m.",
      },
      {
        termo: "Vírgula para a direita",
        faz: "Cada casa andada para a direita tira 1 do expoente. Ex.: 0,00072 s = 7,2 · 10⁻⁴ s.",
      },
      {
        termo: "Contas com potências de 10",
        faz: "Multiplicar: soma os expoentes. Dividir: subtrai. Ex.: 10¹² ÷ 10⁴ = 10⁸.",
      },
      {
        parte: "12. Ordem de grandeza",
        termo: "Ordem de grandeza",
        faz: "É a potência de 10 mais próxima do valor.",
      },
      {
        termo: "Regra do 3,16",
        faz: "Escreva em notação científica (x · 10ⁿ). Se x for menor que 3,16 (√10), a ordem é 10ⁿ; se for 3,16 ou mais, é 10ⁿ⁺¹.",
      },
      {
        termo: "Exemplos de ordem",
        faz: "63.000 = 6,3 · 10⁴: ordem 10⁵. 0,0021 = 2,1 · 10⁻³: ordem 10⁻³.",
      },
      {
        termo: "Estimar contagens",
        faz: "Quantas vezes algo acontece = tempo total ÷ tempo de uma vez. Ex.: 70 anos ≈ 2,2 · 10⁹ s; com uma batida do coração por segundo, a ordem é 10⁹ batidas.",
      },
      {
        termo: "Comparar na mesma unidade",
        faz: "Antes de dividir dois tempos (ou duas distâncias), passe os dois para a mesma unidade.",
        pista: "1 ano ≈ 3,15 · 10⁷ s.",
      },
      {
        parte: "13. Algarismos significativos",
        termo: "Algarismos significativos",
        faz: "São os algarismos certos de uma medida mais UM algarismo duvidoso (o último, estimado).",
      },
      {
        termo: "Só um duvidoso",
        faz: "Não se escreve mais de um algarismo estimado: seria dúvida em cima de dúvida.",
      },
      {
        termo: "Régua e precisão",
        faz: "Régua marcada em milímetros: medida de 27,46 cm tem 2, 7 e 4 certos e o 6 duvidoso (4 significativos). Régua só em centímetros: uma casa estimada (ex.: 13,5 cm, 3 significativos).",
      },
      {
        termo: "Mais significativos, mais precisão",
        faz: "Instrumento mais preciso dá medida com mais algarismos significativos.",
      },
      {
        termo: "Zeros à esquerda",
        faz: "Não contam: 0,0040 tem 2 significativos (4 e o zero final). Zeros depois do primeiro algarismo diferente de zero contam.",
      },
      {
        termo: "Mudar a unidade não muda a conta",
        faz: "13,5 cm = 135 mm = 0,135 m: sempre 3 significativos.",
      },
      {
        parte: "14. Contas com significativos",
        termo: "Soma e subtração",
        faz: "O resultado fica com o MENOR número de casas depois da vírgula entre as parcelas. Ex.: 12,6 cm + 3,47 cm = 16,07 → 16,1 cm.",
      },
      {
        termo: "Multiplicação e divisão",
        faz: "O resultado fica com o MENOR número de algarismos significativos entre os fatores. Ex.: 4,2 × 1,53 = 6,426 → 6,4.",
        pista: "Manda a medida mais “pobre” em significativos.",
      },
      {
        termo: "Arredondar",
        faz: "Se o primeiro algarismo descartado for 5 ou mais, soma 1 no anterior. Ex.: 16,07 → 16,1; 6,426 → 6,4.",
      },
      {
        termo: "Quando usar as regras",
        faz: "Em prova, só quando o enunciado pede a resposta “em algarismos significativos”.",
      },
      {
        parte: "15. Análise dimensional",
        termo: "Análise dimensional",
        faz: "Reduz uma grandeza às unidades de base para conferir fórmulas.",
        pista: "Escreve-se a grandeza só com as letras das grandezas fundamentais.",
      },
      {
        termo: "Letras das fundamentais",
        faz: "Massa: M. Comprimento: L. Tempo: T. Temperatura: θ. Corrente elétrica: I.",
      },
      {
        termo: "Como fazer",
        faz: "Lembre UMA fórmula que tenha a grandeza e troque cada termo pela sua dimensão. Números puros (½, 2, π) não têm dimensão.",
      },
      {
        termo: "Velocidade e aceleração",
        faz: "Velocidade = L ÷ T = LT⁻¹ (m/s). Aceleração = LT⁻² (m/s²).",
      },
      {
        termo: "Força",
        faz: "F = m·a: MLT⁻² (kg·m/s² = N).",
      },
      {
        termo: "Energia e trabalho",
        faz: "Ec = m·v²/2: ML²T⁻² (kg·m²/s² = J). Torque tem a mesma dimensão.",
      },
      {
        termo: "Potência",
        faz: "Energia ÷ tempo: ML²T⁻³ (W).",
      },
      {
        termo: "Pressão",
        faz: "Força ÷ área: MLT⁻² ÷ L² = ML⁻¹T⁻² (kg/(m·s²) = N/m² = Pa).",
      },
      {
        termo: "Impulso e quantidade de movimento",
        faz: "MLT⁻¹ (kg·m/s = N·s).",
      },
      {
        termo: "Densidade e frequência",
        faz: "Densidade = massa ÷ volume: ML⁻³ (kg/m³). Frequência = 1 ÷ tempo: T⁻¹ (Hz).",
      },
      {
        termo: "Calor específico",
        faz: "c = Q ÷ (m·Δθ): ML²T⁻² ÷ (M·θ) = L²T⁻²θ⁻¹.",
      },
      {
        termo: "Resistência elétrica",
        faz: "Pela potência P = R·i²: R = ML²T⁻³ ÷ I² = ML²T⁻³I⁻².",
      },
      {
        termo: "Da dimensão para a unidade",
        faz: "Troque M por kg, L por m, T por s. Ex.: ML⁻¹T⁻² vira kg·m⁻¹·s⁻² = Pa.",
      },
      {
        parte: "16. Homogeneidade e conferência de fórmulas",
        termo: "Homogeneidade dimensional",
        faz: "Numa equação, os dois lados e todas as parcelas somadas têm a mesma dimensão. Não se soma metro com quilograma.",
      },
      {
        termo: "Achar a dimensão de constantes",
        faz: "Energia E = a + b·t: [a] = ML²T⁻² (igual a E); [b]·T = ML²T⁻², logo [b] = ML²T⁻³.",
      },
      {
        termo: "Exemplo da posição",
        faz: "s = A + B·t + C·t²: [A] = L, [B] = LT⁻¹ (velocidade) e [C] = LT⁻² (aceleração).",
      },
      {
        termo: "Necessária, não suficiente",
        faz: "Fórmula com dimensões certas ainda pode estar errada: a análise não enxerga números puros. Ex.: Ec = m·v² tem dimensão de energia, mas o certo é m·v²/2.",
      },
      {
        termo: "Pressão × volume",
        faz: "Pa · m³ = (N/m²) · m³ = N·m = J. Pressão vezes volume dá energia; pressão vezes deslocamento NÃO (dá N/m).",
      },
      {
        termo: "Massa × peso",
        faz: "Têm dimensões diferentes: massa é M; peso é força, MLT⁻².",
      },
      {
        parte: "17. SI: grandezas e unidades de base",
        termo: "Unidades de base do SI",
        faz: "Metro, quilograma, segundo, ampere, kelvin, mol e candela.",
        pista: "São sete. Todas as outras unidades saem delas.",
      },
      {
        termo: "As sete com símbolo",
        faz: "Comprimento: metro (m). Massa: quilograma (kg). Tempo: segundo (s). Corrente elétrica: ampere (A). Temperatura termodinâmica: kelvin (K). Quantidade de matéria: mol (mol). Intensidade luminosa: candela (cd).",
      },
      {
        termo: "Base da mecânica",
        faz: "Na mecânica bastam três: massa, comprimento e tempo (kg, m, s). Força NÃO é grandeza de base.",
      },
      {
        termo: "Pegadinhas de base",
        faz: "Grama não é a base (é o quilograma). Celsius e Fahrenheit não são a base da temperatura (é o kelvin). Lux não é a base da luz (é a candela). Quilômetro, hora e litro não são unidades de base.",
      },
      {
        termo: "Massa é fundamental",
        faz: "Mesmo podendo ser calculada por densidade × volume, a massa é grandeza de base (M, kg).",
      },
      {
        termo: "Massa não depende da gravidade",
        faz: "A massa é a mesma em qualquer lugar. O peso (m·g) muda com a gravidade.",
      },
      {
        parte: "18. Unidades derivadas",
        termo: "Unidades derivadas",
        faz: "Newton, joule e watt saem da combinação das unidades de base.",
        pista: "Algumas ganharam nome de cientistas para ficar mais curtas.",
      },
      {
        termo: "Newton (N)",
        faz: "Força: 1 N = 1 kg·m/s². Ex.: 4 kg com 3 m/s² dá 12 kg·m/s² = 12 N.",
      },
      {
        termo: "Joule (J)",
        faz: "Energia e trabalho: 1 J = 1 N·m = 1 kg·m²/s².",
      },
      {
        termo: "Watt (W)",
        faz: "Potência: 1 W = 1 J/s.",
      },
      {
        termo: "Pascal (Pa)",
        faz: "Pressão: 1 Pa = 1 N/m² = 1 kg/(m·s²).",
      },
      {
        termo: "Hertz (Hz)",
        faz: "Frequência: 1 Hz = 1 por segundo (s⁻¹).",
      },
      {
        termo: "Coulomb e volt",
        faz: "Carga: 1 C = 1 A·s. Tensão (ddp): 1 V = 1 J/C = 1 N·m/C.",
      },
      {
        termo: "Tesla (T)",
        faz: "Campo magnético: pela força no fio (F = B·i·L), 1 T = 1 N/(A·m).",
      },
      {
        termo: "Massa específica",
        faz: "Massa ÷ volume, em kg/m³. Não é massa ÷ área.",
      },
      {
        termo: "Velocidade não é de base",
        faz: "Velocidade (m/s), aceleração (m/s²), pressão (Pa), energia (J) e força (N) são derivadas.",
      },
      {
        parte: "19. Prefixos e escrita das unidades",
        termo: "Prefixos grandes",
        faz: "tera (T) = 10¹²; giga (G) = 10⁹; mega (M) = 10⁶; quilo (k) = 10³; hecto (h) = 10²; deca (da) = 10.",
      },
      {
        termo: "Prefixos pequenos",
        faz: "deci (d) = 10⁻¹; centi (c) = 10⁻²; mili (m) = 10⁻³; micro (µ) = 10⁻⁶; nano (n) = 10⁻⁹; pico (p) = 10⁻¹².",
      },
      {
        termo: "Como converter",
        faz: "Troque o prefixo pela potência de 10 e faça a conta. Ex.: 3,2 MPa = 3,2 · 10⁶ Pa = 3.200.000 Pa = 3.200 kPa.",
      },
      {
        termo: "Exemplos de prefixos",
        faz: "250 mA = 0,25 A. 500 cg = 5 g. 30 µm = 3 · 10⁻⁵ m. 7 Gm = 7 · 10⁹ m = 7 · 10⁶ km.",
      },
      {
        termo: "Maiúscula ou minúscula",
        faz: "M maiúsculo = mega (10⁶); m minúsculo = mili (10⁻³). Quilo é k minúsculo: km, kg, kPa.",
      },
      {
        termo: "Escrita do símbolo",
        faz: "Símbolo não vai para o plural nem leva ponto: 5 kg (não “5 kgs.”). Unidade com nome de pessoa tem símbolo maiúsculo (N, J, W, Pa), mas o nome é escrito com minúscula (newton, joule).",
      },
      {
        termo: "Áreas e volumes",
        faz: "O prefixo também é elevado: 1 m² = 10⁴ cm²; 1 m³ = 10⁶ cm³; 1 km² = 10⁶ m².",
      },
      {
        parte: "20. Unidades fora do SI e conversões",
        termo: "Unidades usuais",
        faz: "Fora do SI, mas comuns no dia a dia: minuto, hora, dia, litro, tonelada, km/h. Ex.: 90 min = 5.400 s.",
      },
      {
        termo: "Tempo",
        faz: "1 min = 60 s; 1 h = 3.600 s; 1 dia = 86.400 s. Ex.: 1 h 20 min = 3.600 + 1.200 = 4.800 s.",
      },
      {
        termo: "Volume",
        faz: "1 m³ = 1.000 L; 1 L = 1 dm³ = 1.000 cm³; 1 mL = 1 cm³. Ex.: 2.500 L = 2,5 m³.",
      },
      {
        termo: "Velocidade",
        faz: "km/h ÷ 3,6 = m/s; m/s × 3,6 = km/h. Ex.: 72 km/h = 20 m/s.",
      },
      {
        termo: "Fator de conversão",
        faz: "Multiplique por frações que valem 1 (ex.: 3.600 s / 1 h) até sobrar só a unidade desejada.",
      },
      {
        termo: "Polegada",
        faz: "1 pol ≈ 2,54 cm. Tela de TV em polegadas mede a DIAGONAL. Ex.: 40 pol ≈ 101,6 cm ≈ 1 m.",
      },
      {
        termo: "psi",
        faz: "Unidade de pressão do pneu: libra-força por polegada quadrada (lbf/pol²). Não é unidade do SI (a do SI é o Pa).",
      },
      {
        termo: "Outras unidades",
        faz: "1 kgf ≈ 9,8 N. 1 atm ≈ 1,0 · 10⁵ Pa. 1 cal ≈ 4,2 J. 1 kWh = 3,6 · 10⁶ J. 1 eV = 1,6 · 10⁻¹⁹ J.",
      },
      {
        termo: "Ano-luz é distância",
        faz: "Distância que a luz percorre em um ano: cerca de 9,46 · 10¹⁵ m. Não é unidade de tempo.",
      },
      {
        termo: "Sistema CGS",
        faz: "Usa centímetro, grama e segundo. Força em dina (1 dyn = 10⁻⁵ N) e energia em erg (1 erg = 10⁻⁷ J).",
      },
      {
        parte: "21. Leituras de prova",
        termo: "km não é velocidade",
        faz: "Placa com “km” indica distância; limite de velocidade vem em km/h. Confundir as duas grandezas é o erro.",
      },
      {
        termo: "Afirmações erradas comuns",
        faz: "“Força é grandeza de base”; “a massa é derivada”; “o grama é a unidade de base”; “joule = pressão × deslocamento”; “1 eV = 1,6 · 10⁻¹⁸ J”; “multiplicar vetor por número muda a direção”; “dimensão certa garante fórmula certa”.",
      },
      {
        termo: "Afirmações certas comuns",
        faz: "“Polígono fechado tem resultante zero”; “kg e m são unidades de base”; “mega = 10⁶”; “Pa = kg/(m·s²)”; “força = MLT⁻²”; “1 m³ = 1.000 L”; “1 h 15 min = 4.500 s”.",
      },
      {
        termo: "Resultante pode ser zero",
        faz: "A soma de vetores não nulos pode dar zero (opostos de mesmo módulo, ou polígono fechado). A resultante nem sempre é maior que cada vetor.",
      },
    ],
    cuidado:
      "Dois vetores só se somam direto quando têm a mesma direção. Com ângulo, use a fórmula. As unidades de base são sete (m, kg, s, A, K, mol, cd); força, velocidade e pressão são derivadas. Na soma de medidas vale o menor número de casas decimais; no produto, o menor número de significativos.",
  },
  questoes: [
    {
      topico: "Grandezas",
      subassunto: "Escalares e vetoriais",
      dificuldade: 4,
      raciocinio: "Pergunte se a grandeza precisa de direção e sentido.",
      enunciado: "Todas as grandezas abaixo são vetoriais em",
      alternativas: [
        "força, velocidade e impulso",
        "energia, trabalho e potência",
        "massa, tempo e temperatura",
        "massa, força e energia cinética",
        "tempo, velocidade e temperatura",
      ],
      correta: 0,
      explicacao: "Força, velocidade e impulso exigem direção e sentido.",
      explicacaoErradas:
        "“massa, tempo e temperatura” e “energia, trabalho e potência” só têm escalares. “massa, força e energia cinética” e “tempo, velocidade e temperatura” misturam os dois tipos.",
      pegadinha: "Achar que trabalho é vetorial por vir de uma força.",
      conhecimento: "Trabalho e energia são escalares.",
    },
    {
      topico: "Soma de vetores",
      subassunto: "Limites da resultante",
      dificuldade: 5,
      raciocinio: "A resultante fica entre a diferença e a soma.",
      enunciado: "Duas forças, de 6 N e de 8 N, agem sobre um corpo. Um valor impossível para a resultante é",
      alternativas: ["2 N", "7 N", "10 N", "14 N", "15 N"],
      correta: 4,
      explicacao: "A resultante vai de 8 − 6 = 2 N até 8 + 6 = 14 N.",
      explicacaoErradas:
        "“2 N” é o caso de sentidos opostos. “14 N” é o caso de mesmo sentido. “10 N” é o caso de forças perpendiculares. “7 N” é um valor intermediário possível.",
      pegadinha: "Achar que os limites não são possíveis.",
      conhecimento: "Os limites valem para ângulos de 180° e de 0°.",
    },
    {
      topico: "Soma de vetores",
      subassunto: "Ângulo de 60°",
      dificuldade: 5,
      raciocinio: "Use a lei dos cossenos, com cos 60° = 0,5.",
      enunciado: "Dois cabos puxam um veículo com 100 N cada um, formando 60° entre si. Usando √3 ≈ 1,73, a resultante é de",
      alternativas: ["200 N", "100 N", "141 N", "173 N", "50 N"],
      correta: 3,
      explicacao: "R² = 10.000 + 10.000 + 2 · 10.000 · 0,5 = 30.000. Logo, R = 100√3 ≈ 173 N.",
      explicacaoErradas:
        "“200 N” soma direto. “100 N” vale para 120°. “141 N” vale para 90°. “50 N” é a metade de uma força.",
      pegadinha: "Somar direto vetores com ângulo.",
      conhecimento: "Forças iguais a 120° dão resultante igual a cada uma.",
    },
    {
      topico: "Decomposição",
      subassunto: "Componentes",
      dificuldade: 4,
      raciocinio: "Cosseno para o eixo junto do ângulo, seno para o outro.",
      enunciado:
        "Um cabo puxa com 200 N, a 30° da horizontal. Com cos 30° = 0,87 e sen 30° = 0,5, as componentes horizontal e vertical são, nessa ordem,",
      alternativas: ["100 N e 174 N", "200 N e 0 N", "174 N e 100 N", "116 N e 100 N", "174 N e 200 N"],
      correta: 2,
      explicacao: "Fx = 200 · 0,87 = 174 N. Fy = 200 · 0,5 = 100 N.",
      explicacaoErradas:
        "“100 N e 174 N” troca as componentes. “200 N e 0 N” ignora o ângulo. “116 N e 100 N” usa a tangente. “174 N e 200 N” mantém a força inteira na vertical.",
      pegadinha: "Trocar seno e cosseno.",
      conhecimento: "A componente junto do ângulo usa o cosseno.",
    },
    {
      topico: "Análise dimensional",
      subassunto: "Potência",
      dificuldade: 5,
      raciocinio: "Potência é força vezes velocidade.",
      enunciado: "Nas unidades de base do SI, o watt corresponde a",
      alternativas: ["kg·m/s²", "kg·m²/s²", "kg·m/s", "kg·m²/s³", "kg/s²"],
      correta: 3,
      explicacao: "Newton é kg·m/s². Vezes m/s, dá kg·m²/s³.",
      explicacaoErradas:
        "“kg·m/s²” é o newton. “kg·m²/s²” é o joule. “kg·m/s” é a quantidade de movimento. “kg/s²” não é nenhuma dessas unidades.",
      pegadinha: "Parar no joule e esquecer de dividir pelo tempo.",
      conhecimento: "Watt é joule por segundo.",
    },
    {
      topico: "Sistema Internacional",
      subassunto: "Unidades derivadas",
      dificuldade: 4,
      raciocinio: "Unidade derivada é combinação de unidades de base.",
      enunciado: "Entre as unidades abaixo, a que é derivada no SI é o",
      alternativas: ["metro", "quilograma", "segundo", "kelvin", "newton"],
      correta: 4,
      explicacao: "O newton vem de kg·m/s². As outras são unidades de base.",
      explicacaoErradas:
        "“metro”, “quilograma”, “segundo” e “kelvin” estão entre as sete unidades de base.",
      pegadinha: "Achar que o quilograma é derivado por causa do prefixo.",
      conhecimento: "O quilograma é a unidade de base de massa, mesmo com prefixo.",
    },
  ],
};

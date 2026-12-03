import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-11",
  resumo: {
    ideia:
      "Segurança da informação protege dados por princípios básicos. Para cada ataque ou controle, pergunte qual princípio está em jogo. O que mais cai: CID, autenticidade e não repúdio, criptografia simétrica e assimétrica, hash, assinatura e certificado digital, ICP-Brasil e dois fatores. São 41 blocos: o que é segurança da informação; tríade CID; controles físicos e lógicos; termos básicos; ameaça × risco; confidencialidade; integridade; disponibilidade; princípios adicionais; autenticidade; irretratabilidade; ataques ao fluxo; criptologia; esteganografia; criptografia; criptografia simétrica; assimétrica: o par de chaves; assimétrica: sigilo e autoria; simétrica × assimétrica; criptografia híbrida; Kerckhoff e força bruta; algoritmos de criptografia; fatores de autenticação; senhas fortes; PIN e perguntas de segurança; biometria; smartcard, token e aplicativo; autenticação forte, MFA e 2FA; assinatura digital; hash; algoritmos de hash; hash na perícia; identificação, autenticação e autorização; classificação dos dados; certificado digital; usos do certificado; onde fica a chave privada; HTTPS, revogação e EV; ICP-Brasil; cadeia e teia de confiança; tipos de certificado.",
    itens: [
      {
        parte: "1. O que é segurança da informação",
        termo: "Segurança da informação",
        faz: "Protege a informação e os sistemas contra acesso, uso, divulgação, interrupção, alteração ou destruição sem autorização.",
        pista: "Vale para a informação em qualquer forma: papel, conversa, carta ou arquivo. Não é assunto só da área de tecnologia: as pessoas também seguem os princípios.",
      },
      {
        termo: "Norma ISO/IEC 27001",
        faz: "Define segurança da informação como preservar a confidencialidade, a integridade e a disponibilidade. Outras propriedades também podem entrar: autenticidade, responsabilidade, não repúdio e confiabilidade.",
      },
      {
        termo: "PNSI (Decreto 9.637/2018)",
        faz: "A Política Nacional de Segurança da Informação vale para a administração pública federal. Busca garantir a disponibilidade, a integridade, a confidencialidade e a autenticidade da informação.",
        pista: "Abrange segurança cibernética, defesa cibernética, segurança física e proteção dos dados da organização.",
      },
      {
        parte: "2. Tríade CID",
        termo: "Tríade CID",
        faz: "Confidencialidade, Integridade e Disponibilidade: os três princípios básicos. Não há hierarquia entre eles.",
        pista: "Se um deles é quebrado, houve um incidente de segurança.",
      },
      {
        termo: "CID na prática",
        faz: "Alcança-se com um conjunto de recursos: criptografia, autenticação de usuários, equipamentos redundantes, backup, antivírus e firewall.",
        pista: "Nenhum recurso sozinho basta. Antivírus atualizado não dispensa o firewall, e criptografia não dispensa antivírus nem backup. Firewall não confere login e senha nem remove vírus.",
      },
      {
        parte: "3. Controles físicos e lógicos",
        termo: "Controles físicos",
        faz: "Barram o acesso ao local e aos equipamentos: portas, trancas, paredes, blindagem, vigilantes, câmeras, alarmes, catracas, crachás, cadeados, salas-cofre, geradores e alarme de incêndio.",
      },
      {
        termo: "Controles lógicos",
        faz: "Barreiras técnicas no próprio sistema: senhas, firewall, listas de controle de acesso, criptografia, biometria no login e sistemas que detectam ou bloqueiam invasões (IDS e IPS).",
        pista: "Também são chamados de controles técnicos.",
      },
      {
        termo: "Físico ou lógico?",
        faz: "O que decide é o recurso protegido. Biometria que abre a porta da sala é controle físico; a que libera a entrada no sistema é lógico.",
        pista: "Errado dizer que físico é hardware e lógico é software. Controle feito no sistema operacional é lógico, e não físico.",
      },
      {
        termo: "Antes dos controles",
        faz: "Primeiro se avaliam os riscos; depois se escolhem os controles. A segurança vem de controles, políticas, processos, procedimentos, estrutura da organização e funções de software e hardware.",
        pista: "Treinar e conscientizar as pessoas é medida preventiva: elas são o elo mais fraco.",
      },
      {
        parte: "4. Termos básicos",
        termo: "Ativo e informação",
        faz: "Ativo é tudo que tem valor para a organização: informações, pessoas, serviços, programas, equipamentos e documentos em papel. A informação é um ativo e por isso precisa ser protegida.",
      },
      {
        termo: "Agente e vulnerabilidade",
        faz: "Agente é a fonte de um evento que pode prejudicar um ativo: um funcionário, um invasor, a natureza. Vulnerabilidade é a fragilidade do ativo que, explorada, leva a um incidente.",
      },
      {
        termo: "Ameaça e ataque",
        faz: "Ameaça é o agente externo que pode aproveitar a vulnerabilidade para quebrar a confidencialidade, a integridade ou a disponibilidade. Ataque é a exploração da vulnerabilidade pela ameaça para obter, alterar, destruir ou revelar informação sem autorização.",
      },
      {
        termo: "Evento, incidente e impacto",
        faz: "Evento é uma ocorrência que pode indicar violação da política ou falha de controle. Incidente é o resultado de um ataque que deu certo, com prejuízo. Impacto é o tamanho do dano causado pelo incidente.",
      },
      {
        parte: "5. Ameaça × risco",
        termo: "Ameaça × risco",
        faz: "Ameaça é o dano em potencial: pode acontecer ou não. Risco é a probabilidade de a ameaça explorar a vulnerabilidade, junto com o impacto que isso causaria.",
        pista: "Risco = chance de acontecer × tamanho do estrago.",
      },
      {
        termo: "Exemplo dos termos",
        faz: "Uma casa com a janela sem trava. A janela sem trava é a vulnerabilidade. O ladrão é a ameaça (o agente). Ele entrar é o ataque; levar a TV é o incidente; o prejuízo é o impacto. Morar numa rua com muitos furtos aumenta o risco.",
      },
      {
        parte: "6. Confidencialidade",
        termo: "Confidencialidade",
        faz: "Só quem tem permissão acessa a informação.",
        pista: "A informação fica disponível só para quem ela foi destinada. Vale em todas as fases: criação, envio, guarda e descarte.",
      },
      {
        termo: "Criptografia e sigilo",
        faz: "O meio principal da confidencialidade é a criptografia: ela embaralha os dados para que só quem tem a chave leia.",
        pista: "Errado dizer que confidencialidade exige criptografia assimétrica: há outros meios, como o controle de acesso. Confidencialidade não é confiabilidade.",
      },
      {
        termo: "Sigilo não prova autor",
        faz: "A confidencialidade não garante quem enviou a mensagem: isso é autenticidade.",
      },
      {
        parte: "7. Integridade",
        termo: "Integridade",
        faz: "A informação não é alterada sem autorização.",
        pista: "A informação fica correta, fiel e completa, do jeito que foi criada. Vale contra mudança proposital ou acidental e contra apagar sem autorização.",
      },
      {
        termo: "Integridade sem sigilo",
        faz: "Ler uma carta contra a luz quebra só a confidencialidade: o texto não mudou. Trocar uma palavra da carta quebra a integridade.",
        pista: "Mudar o formato do documento também fere a integridade. O hash é o meio típico de conferir a integridade.",
      },
      {
        termo: "Pegadinha da troca",
        faz: "“Só quem tem permissão acessa” é confidencialidade, e não integridade. “Não alterar o conteúdo” é integridade, e não confidencialidade.",
      },
      {
        parte: "8. Disponibilidade",
        termo: "Disponibilidade",
        faz: "A informação está acessível quando se precisa dela.",
        pista: "Acessível e utilizável por quem tem permissão. Usuário legítimo não tem acesso livre a tudo: depende do que lhe foi autorizado.",
      },
      {
        termo: "Meios da disponibilidade",
        faz: "Backup, redundância de equipamentos, nobreak, firewall e monitoramento. O ataque de negação de serviço (DoS) derruba a disponibilidade.",
        pista: "Guarde o backup em local seguro, em mídia separada do computador.",
      },
      {
        termo: "Pegadinha da disponibilidade",
        faz: "Pessoa sem permissão que mexe na informação e a altera quebra a confidencialidade e a integridade, e não a disponibilidade.",
      },
      {
        parte: "9. Princípios adicionais",
        termo: "Além da CID",
        faz: "Autenticidade e irretratabilidade (não repúdio) são os princípios adicionais mais cobrados.",
      },
      {
        termo: "Modelo de seis atributos",
        faz: "Um modelo mais amplo soma à CID a autenticidade, a posse (ou controle) e a utilidade.",
        pista: "Posse: num celular roubado, os dados podem estar intactos, mas o dono perdeu o controle deles. Utilidade: informação num formato que ninguém consegue ler não serve para nada.",
      },
      {
        parte: "10. Autenticidade",
        termo: "Autenticidade",
        faz: "Confirma quem é o autor ou a origem.",
        pista: "Garante que quem envia é quem diz ser. No dia a dia: firma reconhecida em cartório e o selo de conta verificada numa rede social.",
      },
      {
        termo: "Só quem envia",
        faz: "A autenticidade confirma a identidade de quem envia, e não de quem recebe. Questão que dizia “de quem envia e recebe” foi dada como errada.",
        pista: "Verificar a legitimidade de uma comunicação, de uma transação ou de um acesso também é autenticidade. Digitar a senha é uma verificação de autenticidade.",
      },
      {
        termo: "Dois tipos de autenticação",
        faz: "Autenticação da origem dos dados: sem conexão, confirma de onde veio a mensagem. Autenticação de entidade par: com conexão, confirma quem está do outro lado.",
      },
      {
        parte: "11. Irretratabilidade",
        termo: "Irretratabilidade",
        faz: "O autor não pode negar o que fez. Também se chama não repúdio.",
        pista: "Outro nome: irrefutabilidade. Também é um conceito jurídico. Em prova, é a impossibilidade de negar a autoria de uma mensagem.",
      },
      {
        termo: "Autenticidade + integridade",
        faz: "Autenticidade + integridade = irretratabilidade. Provado quem fez e que nada mudou, o autor não tem como negar.",
        pista: "Quem garante não repúdio garante autenticidade; o contrário não vale. Uma carta assinada à mão prova o autor, mas o conteúdo pode ter sido trocado.",
      },
      {
        parte: "12. Ataques ao fluxo",
        termo: "Quatro ataques ao fluxo",
        faz: "Interrupção fere a disponibilidade. Interceptação fere a confidencialidade. Modificação fere a integridade. Fabricação (mensagem falsa) fere a autenticidade.",
      },
      {
        termo: "Vírus e princípios",
        faz: "Um vírus que altera o arquivo fere a integridade e pode ferir até a autenticidade, porque os dados de autoria ficam dentro do arquivo.",
        pista: "Arquivo criptografado não fica protegido contra vírus. Receber um link com vírus não infecta: é preciso clicar e executar.",
      },
      {
        parte: "13. Criptologia",
        termo: "Criptologia",
        faz: "Ciência que reúne a criptografia (esconder o conteúdo) e a criptoanálise (quebrar o que foi escondido).",
        pista: "Para ocultar uma mensagem há dois caminhos: esteganografia ou criptografia.",
      },
      {
        termo: "Códigos e cifras",
        faz: "Código troca palavras ou trechos inteiros por outras palavras ou símbolos. Cifra é um algoritmo que mexe nas letras ou nos bits.",
      },
      {
        termo: "Substituição e transposição",
        faz: "Substituição troca os símbolos. Transposição muda a ordem deles.",
        pista: "São as duas operações básicas das cifras.",
      },
      {
        parte: "14. Esteganografia",
        termo: "Esteganografia",
        faz: "Oculta o fato de haver mensagem, guardando-a em uma foto, por exemplo.",
        pista: "Pode esconder em imagem, som, vídeo ou texto. Mudar poucos bits de cada pixel não aparece a olho nu. Exemplo antigo: escrever com suco de limão, que só aparece com calor.",
      },
      {
        termo: "Esteganografia × criptografia",
        faz: "A criptografia deixa a mensagem ilegível, mas todos veem que ela existe. A esteganografia esconde a própria existência da mensagem.",
        pista: "Esteganografia não é algoritmo simétrico e não tem relação com hash.",
      },
      {
        parte: "15. Criptografia",
        termo: "Criptografia",
        faz: "Transforma o texto claro em texto cifrado, ilegível, usando uma chave. Só quem tem a chave certa volta ao texto original.",
        pista: "É o mecanismo de embaralhamento que protege a confidencialidade de dados guardados ou enviados. Não perde informação: decifrar devolve o texto exato.",
      },
      {
        termo: "Três técnicas",
        faz: "Simétrica (uma chave), assimétrica (par de chaves) e híbrida (as duas juntas).",
      },
      {
        termo: "E-mail e disco cifrados",
        faz: "O e-mail passa por vários roteadores e servidores até chegar. Criptografar a mensagem impede que alguém no caminho a leia.",
        pista: "Linux e Windows não criptografam o disco por padrão: quem acha um HD perdido pode ler os dados. A criptografia de disco (BitLocker, no Windows) precisa ser ligada.",
      },
      {
        parte: "16. Criptografia simétrica",
        termo: "Chave simétrica",
        faz: "Uma só chave secreta cifra e decifra. Quem envia e quem recebe precisam ter a mesma chave.",
        pista: "Também chamada de chave secreta, única, compartilhada, privada ou convencional. Errado dizer que a simétrica usa duas chaves.",
      },
      {
        termo: "Cifra de deslocamento",
        faz: "Cada letra anda três casas no alfabeto: A vira D, B vira E. O número 3 é a chave. É uma substituição simétrica bem antiga.",
      },
      {
        termo: "Problema da simétrica",
        faz: "Entregar a chave. Ela precisa ser combinada antes, por um caminho seguro. Quanto mais pessoas, mais chaves e mais risco.",
      },
      {
        termo: "O que a simétrica garante",
        faz: "Garante a confidencialidade. Pode ajudar na integridade e na autenticidade, mas não dá o não repúdio: as duas partes têm a mesma chave, e qualquer uma pode negar.",
        pista: "Algoritmos simétricos: DES, 3DES, AES, IDEA, RC4 e Blowfish.",
      },
      {
        parte: "17. Assimétrica: o par de chaves",
        termo: "Chave assimétrica",
        faz: "Cada pessoa tem um par: a chave pública, que todos podem ver, e a chave privada, que só o dono guarda. O que uma chave cifra, só a outra decifra.",
        pista: "Também chamada de criptografia de chave pública. Nem todas as chaves são secretas: a pública é divulgada. Errado dizer que as duas partes usam a mesma chave.",
      },
      {
        termo: "Analogia da conta",
        faz: "A chave pública é como o número da conta: todos podem saber, para depositar. A privada é a senha: só o dono sabe.",
      },
      {
        termo: "Analogia do cadeado",
        faz: "Quem quer receber distribui cadeados abertos (a chave pública). Qualquer um fecha a caixa com o cadeado, mas só o dono tem a chave que abre (a privada). A chave nunca viaja.",
      },
      {
        termo: "Algoritmos assimétricos",
        faz: "RSA, DSA, ECDSA e ElGamal. O Diffie-Hellman serve para combinar uma chave secreta por um canal inseguro.",
      },
      {
        parte: "18. Assimétrica: sigilo e autoria",
        termo: "Sigilo com chaves",
        faz: "Cifra-se com a chave pública do destinatário, e só a chave privada dele abre.",
      },
      {
        termo: "Autoria com chaves",
        faz: "Cifra-se com a própria chave privada. Qualquer um abre com a chave pública de quem enviou e, se abrir, sabe quem é o autor.",
        pista: "Aqui não há sigilo: qualquer pessoa com a chave pública lê.",
      },
      {
        termo: "O que a assimétrica garante",
        faz: "Pode dar sigilo, autenticidade e não repúdio, porque só o dono tem a chave privada.",
        pista: "Algoritmo de chave pública sozinho não garante a integridade: para isso entra o hash. A chave privada é de sigilo total, só do dono.",
      },
      {
        parte: "19. Simétrica × assimétrica",
        termo: "Velocidade",
        faz: "A simétrica é muito mais rápida e usa chaves menores. A assimétrica pode ser até cem vezes mais lenta.",
        pista: "Por isso a simétrica continua muito usada. Não há regra de que uma seja mais segura que a outra.",
      },
      {
        termo: "Quantas chaves",
        faz: "Com n pessoas, a assimétrica precisa de 2n chaves (um par para cada). A simétrica precisa de n(n−1)/2 (uma para cada dupla).",
        pista: "Exemplo com 10 pessoas: assimétrica, 20 chaves; simétrica, 45.",
      },
      {
        parte: "20. Criptografia híbrida",
        termo: "Híbrida",
        faz: "Junta as duas. A assimétrica serve só para trocar, com segurança, uma chave simétrica de sessão. Depois, a conversa toda é cifrada com essa chave simétrica, que é rápida.",
        pista: "É o que fazem o SSL e o TLS no HTTPS.",
      },
      {
        parte: "21. Kerckhoff e força bruta",
        termo: "Princípio de Kerckhoff",
        faz: "A segurança está na chave, e não no segredo do algoritmo. O algoritmo pode e deve ser público.",
        pista: "Deve-se supor que o atacante conhece o método. Algoritmo novo e secreto não é mais confiável por isso.",
      },
      {
        termo: "Três fatores da segurança",
        faz: "Força do algoritmo, sigilo da chave e tamanho da chave.",
      },
      {
        termo: "Computacionalmente seguro",
        faz: "Os sistemas atuais podem ser quebrados em teoria, mas não na prática. São seguros quando quebrar leva mais tempo que a vida útil da informação ou custa mais do que ela vale.",
        pista: "Nenhum é incondicionalmente seguro.",
      },
      {
        termo: "Força bruta",
        faz: "Testar todas as chaves possíveis. Em média, acha-se a certa depois de testar metade delas. Cada bit a mais na chave dobra o trabalho: chave de 256 bits é inviável de quebrar assim.",
        pista: "Senha de 5 dígitos: 100 mil combinações; de 6 dígitos: 1 milhão. Com 8 caracteres misturados (letras, números e símbolos): mais de 600 trilhões. Bloquear após várias tentativas e exigir senha complexa barram a força bruta.",
      },
      {
        parte: "22. Algoritmos de criptografia",
        termo: "DES e 3DES",
        faz: "DES: simétrico, chave de 56 bits, dos anos 70, hoje fraco. 3DES: aplica o DES três vezes (chave de 112 ou 168 bits); mais seguro que o DES, porém lento. Os dois são legados.",
      },
      {
        termo: "AES",
        faz: "Simétrico, chaves de 128, 192 ou 256 bits, forte e rápido. Substituiu o DES em 2001 e é o padrão atual.",
      },
      {
        termo: "IDEA, RC4 e Blowfish",
        faz: "Simétricos e rápidos. IDEA: chave de 128 bits, dos anos 90. RC4: chave de 40 a 2048 bits, usado em redes sem fio e no SSL/TLS antigo. Blowfish: chave de 32 a 448 bits. Hoje são legados.",
      },
      {
        termo: "RSA e Diffie-Hellman",
        faz: "RSA: assimétrico, chaves de 2048 a 4096 bits, forte e lento; cifra e assina. Diffie-Hellman: combina uma chave secreta por um canal inseguro.",
      },
      {
        parte: "23. Fatores de autenticação",
        termo: "Fatores de autenticação",
        faz: "O que você sabe, o que você tem e o que você é.",
        pista: "Múltiplos fatores exigem tipos diferentes. Senha e PIN são um fator só.",
      },
      {
        termo: "O que você sabe",
        faz: "Senha, PIN, código de acesso e pergunta de segurança. É o fator mais usado e o mais fraco.",
      },
      {
        termo: "O que você tem",
        faz: "Token, smartcard, celular, aplicativo autenticador e certificado digital.",
      },
      {
        termo: "O que você é",
        faz: "Biometria: digital, face, íris, retina, voz, veias da mão, DNA e até o jeito de digitar.",
      },
      {
        parte: "24. Senhas fortes",
        termo: "Senha forte",
        faz: "Longa (12 a 14 caracteres ou mais), com letras maiúsculas e minúsculas, números e símbolos. Sem palavras comuns, sequências ou dados pessoais.",
        pista: "Uma frase-senha (várias palavras juntas) é longa e fácil de lembrar.",
      },
      {
        termo: "Bons hábitos com senhas",
        faz: "Não repetir a mesma senha em vários serviços, usar um gerenciador de senhas, ligar a verificação em duas etapas e trocar a senha se houver suspeita de vazamento.",
      },
      {
        parte: "25. PIN e perguntas de segurança",
        termo: "PIN",
        faz: "Número de identificação pessoal: senha curta, só de números, usada no caixa eletrônico e no celular.",
        pista: "Cartão com chip + PIN são dois fatores: algo que se tem e algo que se sabe.",
      },
      {
        termo: "Perguntas de segurança",
        faz: "São frágeis: muitas respostas se descobrem nas redes sociais, são genéricas ou podem ser escritas de vários jeitos. Nunca devem ser o único método.",
      },
      {
        parte: "26. Biometria",
        termo: "Biometria",
        faz: "Bio = vida; metria = medida. Reconhece a pessoa por uma característica do corpo ou do comportamento. Garante a autenticidade.",
        pista: "Não é só impressão digital: há face, íris, retina, voz e outras. Impede que outra pessoa entre com login e senha roubados.",
      },
      {
        termo: "Erros da biometria",
        faz: "Falso positivo (FPIR): o sistema aceita um impostor. Falso negativo (FNIR): o sistema rejeita a pessoa certa.",
      },
      {
        parte: "27. Smartcard, token e aplicativo",
        termo: "Smartcard",
        faz: "Cartão com chip que guarda dados criptografados, certificados e chaves. Precisa de leitora. É difícil de clonar.",
        pista: "Smartcard + PIN = dois fatores. Serve para assinar documentos, abrir portas (crachá com chip) e entrar na rede. Com certificado digital, reduz as fraudes, mas não as elimina.",
      },
      {
        termo: "Token",
        faz: "Gera ou guarda o código do segundo fator. Físico: chaveiro ou cartão com visor que troca o código a cada 30 segundos, ou um dispositivo USB. Digital: um aplicativo.",
      },
      {
        termo: "Aplicativo autenticador",
        faz: "Gera uma senha de uso único (OTP) que muda a cada poucos segundos. Funciona sem internet e se configura lendo um QR Code.",
      },
      {
        termo: "TOTP e HOTP",
        faz: "TOTP: o código muda com o tempo, a cada 30 ou 60 segundos. HOTP: muda a cada uso, por um contador.",
        pista: "Código por SMS ou e-mail é menos seguro: pode ser interceptado ou desviado com a clonagem do chip.",
      },
      {
        parte: "28. Autenticação forte, MFA e 2FA",
        termo: "Autenticação forte",
        faz: "Usa dois ou mais fatores de tipos diferentes. Exemplo: senha (sabe) + código do celular (tem).",
      },
      {
        termo: "MFA e 2FA",
        faz: "MFA (múltiplos fatores) usa dois ou mais fatores. 2FA usa exatamente dois.",
        pista: "A rigor, toda autenticação forte é MFA, mas nem toda MFA é forte. Em prova, em regra, os termos são tratados como sinônimos.",
      },
      {
        termo: "Exemplos de dois fatores",
        faz: "Senha + código do aplicativo. Biometria + smartcard. Caixa eletrônico: cartão + senha ou digital.",
      },
      {
        termo: "Pegadinhas do 2FA",
        faz: "Não há ordem obrigatória entre os fatores, e a biometria não é obrigatória. Senha + pergunta de segurança, ou várias senhas complexas, não é MFA: é o mesmo fator repetido.",
        pista: "MFA reduz muito o risco e está disponível também para usuários comuns. Ajuda a cumprir normas de proteção de dados, como a LGPD.",
      },
      {
        parte: "29. Assinatura digital",
        termo: "Assinatura digital",
        faz: "Hash cifrado com a chave privada do emissor. Dá integridade, autenticidade e não repúdio.",
        pista: "Não dá sigilo. Tem o mesmo valor de uma assinatura à mão; com certificado ICP-Brasil, tem pleno valor jurídico.",
      },
      {
        termo: "Como se assina",
        faz: "1) O emissor calcula o hash da mensagem. 2) Cifra esse hash com a chave privada dele: isso é a assinatura. 3) Envia a mensagem, legível, junto com a assinatura.",
      },
      {
        termo: "Como se confere",
        faz: "1) O receptor calcula de novo o hash da mensagem recebida. 2) Decifra a assinatura com a chave pública do emissor. 3) Compara os dois hashes: iguais quer dizer mensagem íntegra, autor confirmado e sem como negar.",
        pista: "Qualquer pessoa com a chave pública do emissor confere a assinatura. Se o documento for alterado, a assinatura deixa de valer.",
      },
      {
        termo: "Assinar com a chave errada",
        faz: "Assina-se com a chave privada. Documento “assinado” com a chave pública do remetente falha na conferência.",
        pista: "Para ter sigilo e assinatura juntos: assina-se com a privada do emissor e cifra-se com a pública do destinatário.",
      },
      {
        termo: "Requisitos da assinatura",
        faz: "Deve ser fácil de produzir, de reconhecer e de conferir; guardável em meio digital; única para cada mensagem; e feita só com o que é exclusivo do emissor.",
        pista: "Serviços da assinatura: autenticação de entidade par e irretratabilidade. Não tem relação com disponibilidade nem com controle de acesso.",
      },
      {
        parte: "30. Hash",
        termo: "Hash",
        faz: "Resume qualquer arquivo num código de tamanho fixo (MD5, SHA-1, SHA-256). Se um só caractere mudar, o hash muda todo: serve para conferir a integridade.",
        pista: "É de mão única: não dá para voltar ao original. Por isso hash não garante sigilo.",
      },
      {
        termo: "Características do hash",
        faz: "Entrada de qualquer tamanho, saída sempre do mesmo tamanho. A mesma entrada dá sempre o mesmo hash. Também é chamado de função resumo.",
        pista: "O hash não cifra nada sozinho. Na assinatura digital, o que se cifra é o hash.",
      },
      {
        termo: "Colisão",
        faz: "Duas entradas diferentes que dão o mesmo hash. Quanto maior a saída, mais rara a colisão. Hoje, o mínimo aceitável é 128 bits.",
      },
      {
        termo: "Parecido com o dígito verificador",
        faz: "Como o dígito verificador do CPF ou do boleto: um número curto, calculado a partir do resto, que denuncia qualquer mudança.",
      },
      {
        termo: "Senha guardada como hash",
        faz: "Sites sérios não guardam a senha, e sim o hash dela. No login, calculam o hash do que foi digitado e comparam os dois.",
      },
      {
        parte: "31. Algoritmos de hash",
        termo: "MD5",
        faz: "Hash de 128 bits (16 bytes), de 1991. Já tem colisões conhecidas: não serve mais para segurança.",
        pista: "Ainda é usado para conferir se um arquivo baixado chegou inteiro e em sistemas antigos.",
      },
      {
        termo: "SHA-1",
        faz: "Hash de 160 bits (20 bytes), de 1995. Obsoleto: também tem colisões, e os navegadores o bloqueiam.",
      },
      {
        termo: "SHA-2 e SHA-3",
        faz: "O SHA-2 inclui o SHA-256 (256 bits, 32 bytes) e o SHA-512. São seguros, sem colisão prática. O SHA-3 também é recomendado.",
        pista: "Usos do SHA-256: blockchain e criptomoedas, certificados SSL/TLS, assinaturas digitais e guarda de senhas. Pede mais processamento.",
      },
      {
        parte: "32. Hash na perícia",
        termo: "Imagem forense",
        faz: "Cópia bit a bit de um disco ou celular apreendido. Calcula-se o hash do original e o da cópia: se forem iguais, a cópia é perfeita.",
        pista: "Na cadeia de custódia, o hash é conferido em cada etapa: prova que a evidência não foi alterada.",
      },
      {
        parte: "33. Identificação, autenticação e autorização",
        termo: "Identificação",
        faz: "Dizer quem é: login, matrícula ou e-mail. Sozinha, dá pouca segurança.",
      },
      {
        termo: "Autenticação",
        faz: "Provar que é mesmo quem diz ser: senha, biometria ou dois fatores.",
        pista: "Identificar e autenticar são pré-requisitos para liberar o acesso ao sistema.",
      },
      {
        termo: "Autorização",
        faz: "Definir o que a pessoa pode fazer depois de entrar: as permissões. Vem sempre depois da autenticação.",
      },
      {
        parte: "34. Classificação dos dados",
        termo: "Público e interno",
        faz: "Público: acesso livre, como o site e os comunicados; backup simples basta. Interno: procedimentos, organogramas e manuais; só para quem é da organização, com login.",
      },
      {
        termo: "Confidencial e restrito",
        faz: "Confidencial: dados pessoais, contratos e relatórios financeiros; acesso limitado, criptografia e registro de quem acessou. Restrito: segredos industriais, chaves de criptografia e dados estratégicos; só o mínimo de pessoas, criptografia forte e auditoria.",
        pista: "A classificação parte da CID e ajuda a cumprir a LGPD e a ISO/IEC 27001.",
      },
      {
        parte: "35. Certificado digital",
        termo: "Por que existe o certificado",
        faz: "Um golpista pode mandar a chave pública dele dizendo que é de outra pessoa. O certificado resolve: uma terceira parte confiável, a Autoridade Certificadora (AC), garante de quem é aquela chave pública.",
        pista: "A AC funciona como um cartório digital.",
      },
      {
        termo: "Certificado digital",
        faz: "Documento eletrônico, assinado pela AC, que liga uma pessoa, empresa, servidor ou equipamento à sua chave pública. Funciona como uma identidade virtual.",
        pista: "Liga a entidade a um par de chaves, e não à AC. Pegadinha: “arquivo com os dados de identidade” é o certificado, e não a assinatura digital.",
      },
      {
        termo: "O que tem no certificado",
        faz: "Nome e dados do titular, chave pública do titular, validade, versão, número de série, nome e assinatura digital da AC e o algoritmo usado.",
        pista: "Nunca tem a chave privada. O padrão usado é o X.509 versão 3, com campos obrigatórios e opcionais.",
      },
      {
        termo: "Como a AC assina",
        faz: "A AC calcula o hash dos dados do certificado e o cifra com a chave privada dela. Por isso, já se disse em prova que o certificado é o resumo de uma chave pública cifrado com a chave privada da AC.",
      },
      {
        parte: "36. Usos do certificado",
        termo: "Para que serve o certificado",
        faz: "Assinar documentos e e-mails, autenticar a pessoa em sistemas e sites e cifrar dados. Qualquer um pode consultar a chave pública do titular.",
        pista: "Há certificado para assinar (autenticidade, integridade e não repúdio) e para cifrar (sigilo). Com certificados se obtém tudo isso, mas não necessariamente tudo ao mesmo tempo.",
      },
      {
        termo: "Onde se usa",
        faz: "No processo judicial eletrônico, advogados, juízes e servidores assinam com certificado. Programas de e-mail modernos assinam mensagens. Sites de bancos e do governo podem exigir certificado na área restrita.",
        pista: "Um certificado pode identificar uma pessoa ou um servidor (site). Certificado de e-mail não é uma assinatura escrita à mão anexada à mensagem.",
      },
      {
        termo: "Assinatura × certificado",
        faz: "A assinatura prova a autoria e a integridade de um documento e depende de um certificado. O certificado liga a chave pública a alguém, é emitido pela AC e serve para autenticar e assinar.",
      },
      {
        parte: "37. Onde fica a chave privada",
        termo: "Guarda da chave privada",
        faz: "No próprio computador (menos seguro), num token USB ou num smartcard.",
        pista: "O token guarda o certificado e a chave privada, protegidos por uma senha. A pessoa decora só a senha do token.",
      },
      {
        parte: "38. HTTPS, revogação e EV",
        termo: "HTTPS e certificado",
        faz: "HTTPS = HTTP + SSL/TLS. O certificado do site prova a identidade do servidor, e não a do usuário. O navegador traz uma lista de ACs confiáveis.",
        pista: "O cadeado mostra certificado válido e conexão criptografada; não prova que o site é honesto. Certificado não confiável gera aviso do navegador.",
      },
      {
        termo: "LCR",
        faz: "Lista de Certificados Revogados. A AC publica de tempos em tempos, com o número de série e a data de revogação de cada certificado cancelado antes do prazo.",
        pista: "Um motivo para revogar antes do prazo: o certificado da própria AC que o emitiu foi comprometido.",
      },
      {
        termo: "Certificado EV",
        faz: "De validação estendida: exige mais conferências da empresa antes da emissão. Navegadores antigos mostravam uma barra verde para ele.",
      },
      {
        parte: "39. ICP-Brasil",
        termo: "ICP",
        faz: "Infraestrutura de Chaves Públicas (PKI, em inglês): técnicas, práticas, organização, equipamentos, programas, pessoas, políticas e procedimentos que cuidam da vida dos certificados, da emissão à revogação.",
        pista: "Garante autenticidade, integridade e validade jurídica.",
      },
      {
        termo: "AC-Raiz",
        faz: "A primeira da cadeia; no Brasil, é o ITI. Segue as normas do Comitê Gestor, emite e revoga os certificados das ACs do nível de baixo, publica a sua LCR, fiscaliza e audita ACs e ARs e credencia quem participa.",
        pista: "Não emite certificado para o usuário final e não guarda a chave privada de ninguém.",
      },
      {
        termo: "AC",
        faz: "Autoridade Certificadora, pública ou privada. Emite, assina, renova, revoga e gerencia os certificados de pessoas, empresas e equipamentos. Confere se o titular tem a chave privada do par e publica a sua LCR.",
        pista: "Segue a sua Declaração de Práticas de Certificação (DPC). Órgãos do governo podem ser AC.",
      },
      {
        termo: "AR",
        faz: "Autoridade de Registro: o balcão entre o usuário e a AC. Recebe os pedidos, confere a identidade (em regra, presencialmente), encaminha à AC e guarda os registros.",
        pista: "A AR não emite certificado: quem emite é a AC.",
      },
      {
        parte: "40. Cadeia e teia de confiança",
        termo: "Caminho de certificação",
        faz: "A AC-Raiz assina o certificado da AC intermediária, que assina o do usuário ou do site. O certificado da raiz é autoassinado.",
        pista: "No navegador, dá para ver a cadeia clicando no cadeado e abrindo o certificado.",
      },
      {
        termo: "Teia de confiança",
        faz: "Modelo sem hierarquia: qualquer pessoa assina o certificado de outra, e a confiança passa de um para outro. Não tem custo.",
        pista: "Na ICP, que é hierárquica, se a raiz falhar, toda a cadeia é afetada.",
      },
      {
        parte: "41. Tipos de certificado",
        termo: "Tipo A e tipo S",
        faz: "A, de assinatura: identidade na web, e-mail, VPN e assinatura de documentos. S, de sigilo: cifrar documentos, bancos de dados e mensagens.",
        pista: "Há ainda o tipo T, de carimbo do tempo, que registra data e hora.",
      },
      {
        termo: "A1 e A3",
        faz: "A1/S1: chaves geradas por software, guardadas no computador ou em pendrive, validade de até 1 ano. A3/S3: chaves geradas em hardware, guardadas em smartcard ou token, validade de até 5 anos.",
      },
      {
        termo: "A2 e A4",
        faz: "A2/S2: software, guardado em smartcard ou token, até 2 anos. A4/S4: hardware, smartcard ou token, chaves maiores (2048 ou 4096 bits), até 6 anos.",
        pista: "A1, A2 e A3 usam chaves RSA de 1024 ou 2048 bits.",
      },
    ],
    cuidado:
      "Assinatura digital não dá sigilo. A mensagem assinada continua legível, se não for cifrada. Outras pegadinhas: hash não é criptografia e não dá sigilo; a simétrica usa uma chave só e não dá não repúdio; para sigilo, usa-se a chave pública do destinatário; para assinar, a privada do emissor; a AR não emite certificado, e a AC-Raiz não emite para o usuário final; o certificado nunca contém a chave privada; senha + PIN é um fator só; criptografia sozinha não basta; cadeado é conexão cifrada, e não site honesto; autenticidade confirma quem envia, e não quem recebe.",
  },
  questoes: [
    {
      topico: "Princípios",
      subassunto: "Integridade",
      dificuldade: 4,
      raciocinio: "Dado alterado sem autorização fere a integridade.",
      enunciado:
        "Um invasor alterou o valor de uma multa no banco de dados, sem tirar o sistema do ar e sem divulgar nada. O princípio diretamente atingido foi a",
      alternativas: [
        "disponibilidade, pois o dado ficou fora do alcance",
        "confidencialidade, pois o valor da multa era público",
        "irretratabilidade, pois o sistema seguiu no ar",
        "integridade, pois o dado foi alterado sem permissão",
        "autenticidade, pois o site continuou com o mesmo nome",
      ],
      correta: 3,
      explicacao: "Alterar a informação sem autorização atinge a integridade.",
      explicacaoErradas:
        "“disponibilidade” exigiria o sistema fora do ar. “confidencialidade” exigiria acesso indevido a dado sigiloso, que o caso não traz. “irretratabilidade” trata de negar autoria. “autenticidade” trata da origem.",
      pegadinha: "Marcar confidencialidade só porque houve invasão.",
      conhecimento: "Fora do ar: disponibilidade. Alterado: integridade. Vazado: confidencialidade.",
    },
    {
      topico: "Autenticação",
      subassunto: "Múltiplos fatores",
      dificuldade: 5,
      raciocinio: "Contar tipos de fator, e não a quantidade de etapas.",
      enunciado: "Representa autenticação com dois fatores de fato o uso de",
      alternativas: [
        "senha e PIN, pois são duas informações que a pessoa sabe",
        "senha e pergunta secreta, pois são dois conhecimentos dela",
        "senha e token físico, pois une o que se sabe ao que se tem",
        "digital e íris, pois são duas partes do corpo da própria pessoa",
        "crachá e cartão, pois são dois objetos em poder da pessoa",
      ],
      correta: 2,
      explicacao: "Senha é algo que se sabe, e token é algo que se tem. São dois tipos diferentes.",
      explicacaoErradas:
        "“senha e PIN” e “senha e pergunta secreta” são do mesmo tipo: o que se sabe. “digital e íris” são do mesmo tipo: o que se é. “crachá e cartão” são do mesmo tipo: o que se tem.",
      pegadinha: "Contar duas etapas como dois fatores.",
      conhecimento: "Só há múltiplos fatores com tipos diferentes.",
    },
    {
      topico: "Criptografia",
      subassunto: "Assinatura digital",
      dificuldade: 5,
      raciocinio: "Assina-se com a própria chave privada, e ela não esconde o conteúdo.",
      enunciado: "Um documento recebe assinatura digital. Esse mecanismo",
      alternativas: [
        "garante o sigilo, pois cifra o conteúdo com a chave pública",
        "garante o sigilo e usa a chave privada do destinatário",
        "garante a disponibilidade, pois guarda cópia em um servidor",
        "dispensa o hash, pois a chave cifra o documento por inteiro",
        "garante integridade e autoria, mas não garante sigilo",
      ],
      correta: 4,
      explicacao: "O hash é cifrado com a chave privada do emissor. Isso dá integridade, autenticidade e não repúdio.",
      explicacaoErradas:
        "“garante o sigilo” aparece duas vezes e erra nas duas: quem precisa de sigilo cifra o conteúdo. “garante a disponibilidade” não é função da assinatura. “dispensa o hash” erra: o que se cifra é o hash.",
      pegadinha: "Confundir assinar com cifrar.",
      conhecimento: "Assinar: chave privada do emissor. Cifrar para sigilo: chave pública do destinatário.",
    },
    {
      topico: "Criptografia",
      subassunto: "Sigilo com chave pública",
      dificuldade: 5,
      raciocinio: "Só o destinatário deve abrir, então a chave final é a dele.",
      enunciado:
        "Com criptografia assimétrica, Paulo quer enviar a Rita um arquivo que só ela possa abrir. Paulo deve cifrar o arquivo com a chave",
      alternativas: [
        "privada dele, e Rita abre com a própria chave pública",
        "pública dele, e Rita abre com a chave privada de Paulo",
        "pública de Rita, e ela abre com a própria chave privada",
        "privada de Rita, que ela envia a Paulo antes da troca",
        "privada dele, e Rita abre com a chave privada de Rita mesmo",
      ],
      correta: 2,
      explicacao: "O que é cifrado com a chave pública de Rita só abre com a chave privada de Rita.",
      explicacaoErradas:
        "“privada dele” descreve a lógica da assinatura. “pública dele” exigiria entregar a chave privada de Paulo. “privada de Rita” erra: chave privada não é compartilhada.",
      pegadinha: "Usar a chave privada do emissor, que serve para assinar.",
      conhecimento: "Chave privada nunca sai das mãos do dono.",
    },
    {
      topico: "Criptografia",
      subassunto: "Esteganografia",
      dificuldade: 4,
      raciocinio: "O objetivo é que ninguém perceba a mensagem.",
      enunciado:
        "Um grupo escondeu um texto dentro dos pixels de uma foto comum, de modo que a imagem parecesse normal. A técnica usada foi a",
      alternativas: [
        "criptoanálise, que oculta a mensagem dentro da imagem",
        "esteganografia, que oculta a existência da mensagem",
        "transposição, que troca as letras por outros símbolos",
        "substituição, que muda a ordem das letras do texto",
        "assinatura digital, que torna o texto legível só ao dono",
      ],
      correta: 1,
      explicacao: "A esteganografia esconde a existência da mensagem em outro conteúdo.",
      explicacaoErradas:
        "“criptoanálise” busca quebrar cifras. “transposição” muda a ordem das letras. “substituição” troca as letras. “assinatura digital” não torna o texto secreto.",
      pegadinha: "Trocar esteganografia por criptografia. Uma esconde a mensagem, a outra a torna ilegível.",
      conhecimento: "Criptografia: mensagem visível, mas ilegível. Esteganografia: mensagem invisível.",
    },
    {
      topico: "Criptografia",
      subassunto: "Substituição e transposição",
      dificuldade: 4,
      raciocinio: "As mesmas letras, em outra ordem.",
      enunciado: "A palavra RADAR foi cifrada como DARRA, com as mesmas letras em outra posição. Trata-se de cifra de",
      alternativas: [
        "substituição",
        "esteganografia",
        "assinatura",
        "transposição",
        "codificação",
      ],
      correta: 3,
      explicacao: "A transposição mantém as letras e muda a posição delas.",
      explicacaoErradas:
        "“substituição” trocaria as letras por outros símbolos. “esteganografia” ocultaria a mensagem. “assinatura” não é tipo de cifra. “codificação” troca palavras inteiras por códigos.",
      pegadinha: "Marcar substituição sem conferir que as letras são as mesmas.",
      conhecimento: "Mesmas letras em outra ordem: transposição.",
    },
  ],
};

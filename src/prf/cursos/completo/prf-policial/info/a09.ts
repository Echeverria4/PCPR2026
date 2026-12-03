import type { AulaEscrita } from "../../tipos";

export const AULA: AulaEscrita = {
  aula: "info-09",
  resumo: {
    ideia:
      "O navegador é o programa cliente que pede as páginas aos servidores e as mostra. O que mais cai: partes da URL, navegação privativa, cache, cookies, recursos de cada navegador e atalhos. São 28 blocos: o que é o navegador; web, hipertexto, HTTP e HTML; URL; partes extras da URL; domínios e FTP; guias: abrir, fixar e agrupar; barras do navegador; página inicial e downloads; histórico; navegação privativa; imprimir, tela cheia e pop-up; rastreamento e Não rastrear; cookies; cache; plug-ins, extensões e complementos; filtros de segurança; Edge: origem e Chromium; Edge: senhas e rastreamento; Edge: outros recursos; Chrome: origem e Sync; Chrome: senhas e sandbox; Chrome: outros recursos; Internet Explorer: história; Internet Explorer: Opções da Internet; Firefox; endereços de configuração; atalhos comuns; atalhos que mudam.",
    itens: [
      {
        parte: "1. O que é o navegador",
        termo: "Navegador",
        faz: "Programa (browser) que acessa e mostra páginas da web. Ele lê o código da página (HTML, CSS e JavaScript) e o transforma na tela que a pessoa vê.",
        pista: "“To browse” quer dizer procurar, folhear. O navegador é a ponte entre a pessoa e o conteúdo.",
      },
      {
        termo: "Cliente e servidor",
        faz: "O navegador é o cliente: ele pede a página. O servidor web guarda a página e responde ao pedido.",
        pista: "Por isso o navegador também é chamado de cliente web ou cliente HTTP.",
      },
      {
        termo: "Navegadores mais conhecidos",
        faz: "Ativos: Edge, Chrome, Chromium, Firefox, Opera e Safari. Descontinuados: Internet Explorer e Netscape Navigator.",
        pista: "Os que mais caem em prova: Internet Explorer, Firefox, Chrome e Edge.",
      },
      {
        termo: "O que o navegador não faz",
        faz: "Não envia e-mail sozinho: ele só abre o webmail, e quem entrega a mensagem é o servidor de e-mail. Não é editor de texto, gerenciador de arquivos nem antivírus.",
        pista: "Abre também arquivos .htm ou .html guardados no próprio computador.",
      },
      {
        parte: "2. Web, hipertexto, HTTP e HTML",
        termo: "Web (WWW)",
        faz: "Sistema de documentos ligados entre si por links. Os documentos são hipermídia: misturam texto, imagem, som e vídeo.",
      },
      {
        termo: "Hipertexto e hiperlink",
        faz: "Hipertexto é o texto que leva a outros textos, com leitura fora de ordem. Hiperlink é a ligação que faz esse salto.",
      },
      {
        termo: "HTTP e HTML",
        faz: "HTTP é o protocolo que transporta a página. HTML é a linguagem em que ela é escrita.",
        pista: "O HTTP surgiu em 1990, quando as páginas eram só texto. A aparência da página é definida pelo próprio código dela (HTML e CSS); o navegador só interpreta.",
      },
      {
        termo: "HTTPS e cadeado",
        faz: "Mostram que a conexão é criptografada. Não provam que o site é honesto.",
        pista: "Quem criptografa é o HTTPS, e não o HTTP. O HTTPS também não é protocolo de transferência de arquivos. Cadeado não quer dizer intranet.",
      },
      {
        parte: "3. URL",
        termo: "URL",
        faz: "É o endereço do recurso: protocolo, domínio e caminho.",
        pista: "Em https://www.gov.br/prf, https é o protocolo, www.gov.br é o domínio e /prf é o caminho.",
      },
      {
        termo: "Forma da URL",
        faz: "protocolo://domínio-ou-IP:porta/caminho/recurso. Só o protocolo e o domínio são obrigatórios; porta, caminho e recurso são opcionais.",
        pista: "Depois do protocolo vêm dois-pontos e duas barras (http://). Questão com http:/: ou thtp:// está errada.",
      },
      {
        termo: "Porta e www",
        faz: "A porta padrão do HTTPS é a 443 e pode ser omitida. O prefixo www também pode ser omitido.",
      },
      {
        termo: "URL × domínio",
        faz: "Trocou o recurso, trocou a URL. O domínio continua o mesmo.",
      },
      {
        parte: "4. Partes extras da URL",
        termo: "Forma completa",
        faz: "protocolo://usuário@domínio:porta/caminho/recurso?consulta#fragmento.",
        pista: "O nome de usuário antes do @ serve para se identificar no servidor.",
      },
      {
        termo: "Consulta (query)",
        faz: "Começa com ?. Leva pares chave=valor, separados por &. Passa dados ao site: busca, filtro, número da página, formulário.",
      },
      {
        termo: "Fragmento",
        faz: "Começa com #. Leva direto a uma parte da página.",
      },
      {
        termo: "Parâmetros utm",
        faz: "Marcas de propaganda na consulta: utm_source (de onde veio), utm_medium (o meio; cpc = anúncio pago), utm_campaign (a campanha), utm_term (a palavra-chave) e utm_content (qual versão do anúncio).",
      },
      {
        parte: "5. Domínios e FTP",
        termo: "Nome de domínio",
        faz: "É único no mundo. A ICANN coordena os domínios no mundo todo; no Brasil, quem registra é o Registro.br.",
      },
      {
        termo: "Domínio .br",
        faz: "Cada país tem a sua terminação; a do Brasil é .br. Ela indica onde o domínio foi registrado, e não onde o site está hospedado.",
        pista: "Há subcategorias: .com.br (comercial), .org.br (organização sem fins lucrativos). Algumas pedem documentos para registrar.",
      },
      {
        termo: "FTP",
        faz: "Protocolo de transferência de arquivos. Está quase sem uso, e os navegadores atuais tiraram o suporte a ele.",
        pista: "Questões antigas dizem que o navegador abre FTP e HTTP. Era verdade na época.",
      },
      {
        parte: "6. Guias: abrir, fixar e agrupar",
        termo: "Barra de guias",
        faz: "Faixa no alto que deixa abrir várias páginas numa só janela. O limite de guias depende da memória do computador.",
        pista: "Uma janela tem várias guias, e não o contrário. O Firefox chama a guia de “separador”.",
      },
      {
        termo: "Abrir link em nova guia",
        faz: "Clicar no link segurando o Ctrl abre a página numa guia nova, sem sair da atual.",
      },
      {
        termo: "Fixar guia",
        faz: "Botão direito na guia > Fixar. Ela fica pequena, presa à esquerda. “Liberar guia” desfaz.",
        pista: "Dos quatro navegadores que mais caem, só o Internet Explorer não fixa guia.",
      },
      {
        termo: "Agrupar guias",
        faz: "Botão direito > Adicionar guia ao novo grupo. O grupo ganha nome e cor, pode ser recolhido ou expandido, desagrupado ou fechado de uma vez.",
        pista: "Chrome (desde 2021) e Edge têm. Firefox só com extensão; Internet Explorer não tem. Serve para separar pesquisas e projetos.",
      },
      {
        parte: "7. Barras do navegador",
        termo: "Barras de navegação, endereço e pesquisa",
        faz: "Navegação: voltar, avançar e atualizar. Endereço: onde se digita a URL, e onde também dá para pesquisar direto. Pesquisa: busca no buscador escolhido, que pode ser trocado.",
        pista: "Algumas questões chamam as três juntas de “barra de navegação”.",
      },
      {
        termo: "Voltar e avançar",
        faz: "Voltar leva à página anterior. Depois de voltar, avançar leva de novo à página de onde se saiu.",
      },
      {
        termo: "Barra de menus",
        faz: "Arquivo, Editar, Exibir e outros. No Firefox e no Internet Explorer fica escondida: a tecla Alt mostra. Chrome e Edge não têm.",
      },
      {
        termo: "Favoritos",
        faz: "Lista de endereços preferidos, salvos pela própria pessoa para abrir sem digitar. Ícone de estrela; organiza em pastas.",
        pista: "O favorito guarda só o link, e não uma cópia da página para ver sem internet.",
      },
      {
        termo: "Barra de status",
        faz: "Fica embaixo. Hoje só aparece ao passar o mouse sobre um link e mostra o endereço dele.",
      },
      {
        termo: "Ponteiro do mouse",
        faz: "A mãozinha mostra que o item é um link. A barra vertical aparece sobre texto. A seta é o normal. A ampulheta ou o círculo girando mostram que o programa está ocupado.",
      },
      {
        termo: "Tipos de menu",
        faz: "Barra de navegação é fixa e organiza links na horizontal ou na vertical. Menu suspenso (drop-down) abre ao passar o mouse ou clicar. Menu pop-up abre por clique ou atalho, solto na tela.",
        pista: "Guias dentro de uma página nem sempre abrem página nova: podem só trocar a parte mostrada.",
      },
      {
        parte: "8. Página inicial e downloads",
        termo: "Página inicial × página de inicialização",
        faz: "Página inicial é a que abre no botão da casinha (Alt+Home). Página de inicialização é a que abre junto com o navegador; podem ser várias, cada uma numa guia.",
        pista: "Chrome e Edge separam as duas configurações. Homepage é o mesmo que página inicial.",
      },
      {
        termo: "Downloads",
        faz: "Ctrl+J mostra os arquivos baixados. Dá para pausar, cancelar, ver a lista e trocar a pasta de destino.",
        pista: "Pasta padrão: C:\\Usuários\\<nome>\\Downloads no Windows; /home/<nome>/Downloads no Linux.",
      },
      {
        parte: "9. Histórico",
        termo: "Histórico",
        faz: "Lista dos sites visitados, em geral por data (Ctrl+H). Dá para apagar um site, apagar tudo, pesquisar e até impedir que seja gravado.",
        pista: "O que se abre na janela privativa não entra no histórico.",
      },
      {
        termo: "Apagar o histórico",
        faz: "Ctrl+Shift+Del abre a limpeza dos dados de navegação. Apagar só tira o registro: não bloqueia o site para visitas futuras.",
        pista: "Apagar o histórico de downloads tira a lista, mas os arquivos baixados continuam no computador.",
      },
      {
        termo: "Histórico × favoritos × downloads",
        faz: "Histórico registra o que foi visitado. Favoritos guardam o que a pessoa escolheu salvar. Downloads são arquivos numa pasta do computador.",
      },
      {
        parte: "10. Navegação privativa",
        termo: "Navegação privativa",
        faz: "Não guarda histórico, cookies e dados de formulário depois que a janela é fechada.",
        pista: "Downloads e favoritos continuam salvos, e o provedor ainda vê o acesso.",
      },
      {
        termo: "Para quem é anônima",
        faz: "Só para o navegador. O site visitado, o provedor e a rede da empresa ainda veem o acesso. O site ainda grava cookies, que somem ao fechar a janela.",
        pista: "Serve bem em computador compartilhado. É opcional e dá para abrir várias janelas privativas.",
      },
      {
        termo: "Nomes e atalhos da privativa",
        faz: "Chrome: janela anônima. Firefox: janela privativa. Edge e Internet Explorer: InPrivate. Atalho: Ctrl+Shift+N no Chrome e no Edge; Ctrl+Shift+P no Firefox e no Internet Explorer.",
      },
      {
        parte: "11. Imprimir, tela cheia e pop-up",
        termo: "Imprimir e salvar em PDF",
        faz: "Ctrl+P abre a impressão. Dá para imprimir um trecho, páginas soltas (separadas por vírgula ou ponto e vírgula) ou um intervalo (com hífen). Para virar PDF, escolhe-se a impressora “salvar como PDF”.",
      },
      {
        termo: "Tela cheia",
        faz: "F11 liga e desliga a tela cheia.",
      },
      {
        termo: "Bloqueador de pop-up",
        faz: "Impede que se abram janelas novas sozinhas, em geral de propaganda. Vem ligado por padrão.",
        pista: "Ele barra janelas, e não guias. Alguns sites ainda conseguem driblá-lo.",
      },
      {
        parte: "12. Rastreamento e Não rastrear",
        termo: "Proteção contra rastreamento",
        faz: "Impede que os sites mandem dados da sua visita a outras empresas.",
        pista: "Todos os navegadores têm “Não rastrear”. Todos, menos o Chrome, têm também proteção contra rastreamento; no Chrome, só com extensão.",
      },
      {
        termo: "Não rastrear (Do Not Track)",
        faz: "É só um pedido enviado aos sites. Muitos sites ignoram o pedido.",
      },
      {
        termo: "Proteção do Firefox",
        faz: "Um escudo na barra de endereço mostra o que foi bloqueado. Por padrão bloqueia rastreadores de redes sociais, cookies que seguem a pessoa entre sites, rastreadores nas janelas privativas, mineradores de criptomoeda e coletores de impressão digital do navegador.",
      },
      {
        parte: "13. Cookies",
        termo: "Cookies",
        faz: "Pequenos arquivos de texto que guardam preferências e dados de sessão.",
        pista: "Quem manda o cookie é o site; ele fica guardado no computador. Exemplos: idioma, login, carrinho de compras.",
      },
      {
        termo: "Regras do cookie",
        faz: "Vale de minutos a anos. Cada site só lê o cookie que ele mesmo gravou.",
        pista: "Cookie não é vírus nem spam e não lê arquivos do computador: só guarda dados da navegação.",
      },
      {
        termo: "Cookie de sessão × persistente",
        faz: "De sessão: fica na memória, não tem validade e some ao fechar o navegador. Persistente: fica no disco e tem data para vencer.",
      },
      {
        termo: "Bloquear cookies",
        faz: "Dá para bloquear todos ou escolher site por site. Alguns sites param de funcionar direito sem cookies.",
        pista: "Cookies também servem para rastrear a pessoa e mostrar anúncios. Usos: técnico, personalizar, medir visitas e publicidade.",
      },
      {
        parte: "14. Cache",
        termo: "Cache",
        faz: "Cópias locais de partes das páginas, para abrir mais rápido.",
        pista: "Guarda imagens, HTML, JavaScript e CSS no computador. Não confundir com a memória cache do processador, que é peça do computador.",
      },
      {
        termo: "Cache × cookies",
        faz: "Cache guarda conteúdo da página, só no computador, ocupa mais espaço e em geral é limpo pela pessoa. Cookie guarda preferências e sessão, ocupa pouco e vence sozinho.",
      },
      {
        parte: "15. Plug-ins, extensões e complementos",
        termo: "Plug-in",
        faz: "Programa externo instalado para o navegador fazer o que não faz sozinho, como rodar Java ou abrir certos arquivos. Está quase sem uso.",
        pista: "Questão antiga dizia que, sem plug-in, o navegador não abria PDF. Hoje os navegadores já abrem.",
      },
      {
        termo: "Extensão",
        faz: "Pequeno programa que acrescenta funções ao navegador, instalado pela loja do próprio navegador.",
        pista: "Nem plug-in nem extensão se instala sozinho: a pessoa precisa aceitar. Também dá para desativá-los.",
      },
      {
        termo: "Complementos do Firefox",
        faz: "No Firefox, “complementos” juntam extensões, temas e plug-ins. Tema muda as cores e a aparência do navegador.",
      },
      {
        parte: "16. Filtros de segurança",
        termo: "Filtro contra golpes e vírus",
        faz: "Analisa a página suspeita, compara com listas de sites de golpe (phishing) e de vírus e confere os arquivos baixados.",
      },
      {
        termo: "SmartScreen",
        faz: "Nome do filtro no Internet Explorer e no Edge. Avisa sobre site de golpe e bloqueia download arriscado.",
      },
      {
        termo: "Proteção contra XSS",
        faz: "XSS (cross-site scripting) é o ataque que põe um código malicioso para rodar no navegador. O navegador barra esse código.",
      },
      {
        parte: "17. Edge: origem e Chromium",
        termo: "Edge",
        faz: "Navegador lançado em 2015 para substituir o Internet Explorer. É o padrão do Windows 10 em diante e abre PDF sem programa extra.",
        pista: "Não usa ActiveX. Já veio com assistente de voz integrado.",
      },
      {
        termo: "Edge no Chromium",
        faz: "Desde 2020, o Edge usa o Chromium, projeto de navegador de código aberto que também é a base do Chrome. Por isso aceita as extensões do Chrome e roda até no Linux.",
      },
      {
        termo: "Modo Internet Explorer",
        faz: "Recurso do Edge que abre sites antigos, feitos só para o Internet Explorer.",
      },
      {
        parte: "18. Edge: senhas e rastreamento",
        termo: "Gerenciador de senhas do Edge",
        faz: "Guarda as senhas criptografadas, preenche sozinho, sincroniza com a conta e sugere senha forte. O check-up de senhas avisa as fracas, repetidas ou vazadas.",
        pista: "Em computador compartilhado, dá para desligar: Configurações > Perfis > Senhas > “Oferecer para salvar senhas”.",
      },
      {
        termo: "Prevenção de rastreamento do Edge",
        faz: "Três níveis. Básico: barra só rastreadores perigosos. Equilibrado (o padrão): barra rastreadores de sites que a pessoa não visitou. Restrito: barra quase todos e pode quebrar sites.",
        pista: "Também barra cookies de terceiros e a coleta da impressão digital do navegador, e mostra um relatório. Lado ruim: sites e logins que dependem desses cookies podem falhar.",
      },
      {
        parte: "19. Edge: outros recursos",
        termo: "VPN do Edge",
        faz: "O Edge Secure Network é uma VPN gratuita, já dentro do navegador, com limite mensal de dados.",
      },
      {
        termo: "Modo de eficiência",
        faz: "Poupa processador, memória e bateria. Pode baixar a qualidade dos vídeos; nunca melhora.",
      },
      {
        termo: "Leitura em voz alta e leitura avançada",
        faz: "Leitura em voz alta lê o texto da página. Leitura avançada tira anúncios e arruma o texto para ler melhor.",
        pista: "O Edge se atualiza sozinho.",
      },
      {
        parte: "20. Chrome: origem e Sync",
        termo: "Chrome",
        faz: "Lançado em 2008, leve e simples. Virou o navegador mais usado. Ganha versão nova com muita frequência.",
        pista: "Navegador não é buscador: o Chrome abre páginas; o site de busca é só uma página que ele abre.",
      },
      {
        termo: "Chrome Sync",
        faz: "Guarda na conta Google os favoritos, o histórico, as guias abertas, as senhas, os formulários, os pagamentos e as extensões. Tudo aparece em qualquer aparelho com a mesma conta.",
        pista: "Não é automático: é preciso entrar na conta e ligar a sincronização. Ajuda a recuperar os dados ao trocar de aparelho. Já caiu em prova da PRF.",
      },
      {
        parte: "21. Chrome: senhas e sandbox",
        termo: "Senhas no Chrome",
        faz: "O gerenciador salva as senhas na conta, cria senha forte e preenche sozinho. Para mostrar uma senha, pede a confirmação de quem é a pessoa. Exporta as senhas em arquivo CSV.",
        pista: "A verificação de senhas avisa senha fraca, repetida ou vazada, mas não troca a senha sozinha.",
      },
      {
        termo: "Sandbox",
        faz: "Cada guia roda isolada, como um processo separado. Se uma trava, as outras seguem. Código malicioso fica preso na guia e some quando ela é fechada.",
        pista: "Plug-in que roda fora da sandbox pode mexer no computador. O Chrome foi o primeiro a usar; depois vieram Firefox e Internet Explorer.",
      },
      {
        parte: "22. Chrome: outros recursos",
        termo: "Navegação segura e alerta de site falso",
        faz: "O Chrome avisa quando o site parece golpe. No modo reforçado, manda endereços e amostras para análise em tempo real.",
      },
      {
        termo: "Perfis e economia de memória",
        faz: "Perfis separam pessoas ou trabalho e lazer no mesmo navegador. A economia de memória libera as guias paradas.",
      },
      {
        termo: "Tradução",
        faz: "Já vem no navegador: botão direito > “Traduzir para o português”.",
      },
      {
        termo: "Marcadores e importação",
        faz: "No Chrome, favoritos se chamam marcadores. Dá para importar favoritos e configurações de outro navegador.",
      },
      {
        termo: "Limpar dados no Chrome",
        faz: "Por padrão, não apaga o histórico de pesquisa guardado na conta nem as extensões.",
        pista: "Arrastar o PDF baixado para a área de trabalho cria uma cópia dele.",
      },
      {
        termo: "Ferramentas do desenvolvedor",
        faz: "Ctrl+Shift+I abre as ferramentas que mostram o código da página.",
      },
      {
        parte: "23. Internet Explorer: história",
        termo: "Internet Explorer",
        faz: "Lançado em 1995, vinha junto com o Windows e chegou a ser usado por quase todo mundo. Perdeu espaço para o Firefox (2004) e o Chrome (2008) e foi descontinuado em 2016: era lento e inseguro.",
        pista: "Código fechado (proprietário). Descontinuado quer dizer sem versões novas; por isso ainda cai em prova. O IE 10 veio com o Windows 8 e depois chegou ao Windows 7.",
      },
      {
        termo: "Filtragem ActiveX",
        faz: "Bloqueia os controles ActiveX: pequenos programas que davam animações, vídeos e barras às páginas, mas eram inseguros. A tecnologia acabou junto com o Internet Explorer.",
        pista: "O ActiveX também funcionava em programas de escritório, e não só no navegador.",
      },
      {
        termo: "Realce de domínio",
        faz: "Mostra o domínio em preto e o resto da URL em cinza. Ajuda a notar site falso com endereço parecido com o de um banco.",
      },
      {
        termo: "Modo de compatibilidade",
        faz: "Abre um site como se fosse numa versão mais antiga do Internet Explorer. Resolve página com imagem sumida, menu fora do lugar ou texto embaralhado.",
      },
      {
        termo: "Supervisor de conteúdo",
        faz: "Controla que tipos de conteúdo o computador pode acessar. Só mostra o que atende à classificação escolhida.",
      },
      {
        termo: "Feeds RSS",
        faz: "Recebe as atualizações de vários sites num só lugar.",
      },
      {
        parte: "24. Internet Explorer: Opções da Internet",
        termo: "Opções da Internet",
        faz: "Ficam no menu Ferramentas (a engrenagem). Na guia Geral: página inicial, guias, histórico, aparência, cores, idiomas e fontes. Na guia Segurança: zonas e o nível de segurança de cada uma. Na guia Privacidade: bloqueador de pop-up.",
        pista: "Também se escolhe ali a pasta dos arquivos temporários. “Gerenciar Complementos” e o bloqueador de pop-up também ficam no menu Ferramentas; o InPrivate fica em Ferramentas > Segurança.",
      },
      {
        termo: "Ícones do Internet Explorer",
        faz: "Engrenagem: ferramentas. Casa: página inicial. Estrela: favoritos, feeds e histórico. Cadeado: certificado do site. Globo: zona de segurança.",
        pista: "Cadeado aberto ou aviso de “não seguro”: não digite cartão nem dados pessoais.",
      },
      {
        termo: "Outros detalhes do Internet Explorer",
        faz: "A versão aparece em Ferramentas > Sobre o Internet Explorer. F7 liga a navegação por cursor. O navegador funciona igual em rede com fio ou sem fio.",
        pista: "Digitar shell:cookies no Windows abre a pasta escondida dos cookies, dentro de AppData. Em questões antigas, a pasta padrão para salvar era Meus Documentos.",
      },
      {
        parte: "25. Firefox",
        termo: "Firefox",
        faz: "Navegador de código aberto, feito em boa parte por voluntários, lançado em 2004. Roda em Windows, Linux, macOS e Android e aceita complementos.",
      },
      {
        termo: "Firefox Sync",
        faz: "Sincroniza favoritos, histórico, preferências, senhas, formulários, complementos e abas abertas em qualquer aparelho. Os dados ficam criptografados.",
        pista: "Não sincroniza músicas nem fotos.",
      },
      {
        termo: "Senha principal",
        faz: "Antiga senha mestra. Protege as senhas salvas no Firefox. Vem desligada e, ligada, é pedida uma vez a cada sessão.",
      },
      {
        termo: "Alerta de vazamento",
        faz: "O Firefox avisa se a senha ou o e-mail da pessoa apareceu num vazamento de dados. O gerenciador de senhas sugere senha forte.",
      },
      {
        termo: "Outros recursos do Firefox",
        faz: "Histórico num painel lateral (Ctrl+H), temas de cores e corretor ortográfico nas caixas de texto de mais de uma linha, com um dicionário para cada idioma.",
      },
      {
        parte: "26. Endereços de configuração",
        termo: "Configuração pela barra de endereço",
        faz: "Edge: edge://settings (com /privacy, /appearance, /downloads, /profiles e outros). Chrome: chrome://settings, chrome://history, chrome://downloads, chrome://bookmarks, chrome://extensions e chrome://version. Firefox: about:preferences (com #privacy, #search, #sync e outros).",
        pista: "No Firefox, o menu de três traços também leva às configurações.",
      },
      {
        parte: "27. Atalhos comuns",
        termo: "Atalhos de consulta",
        faz: "Ctrl+H: histórico. Ctrl+J: downloads. Ctrl+D: favoritar a página.",
        pista: "Ctrl+F acha uma palavra na página; Ctrl+G vai para a próxima. Ctrl+E ou Ctrl+K vai para a pesquisa.",
      },
      {
        termo: "Atalhos de guia",
        faz: "Ctrl+T: nova guia. Ctrl+W: fecha a guia. Ctrl+Shift+T: reabre a guia fechada.",
        pista: "Ctrl+F4 também fecha a guia. Ctrl+Shift+W fecha todas. Ctrl+Tab passa para a próxima. Ctrl+Shift+T não funciona na janela anônima.",
      },
      {
        termo: "Atalhos de janela",
        faz: "Ctrl+N: nova janela. Ctrl+P: imprimir. Ctrl+Shift+Del: limpar os dados de navegação.",
      },
      {
        termo: "Outros atalhos",
        faz: "F5: atualiza. F11: tela cheia. Alt+Home: vai à página inicial.",
        pista: "Ctrl+R também atualiza. F6 seleciona a barra de endereço. F1 abre a ajuda. Ctrl+Enter completa com www. e .com. Ctrl+A seleciona tudo.",
      },
      {
        parte: "28. Atalhos que mudam",
        termo: "Privativa: N ou P",
        faz: "Ctrl+Shift+N: Chrome e Edge. Ctrl+Shift+P: Firefox e Internet Explorer.",
      },
      {
        termo: "Atalhos próprios",
        faz: "Edge e Chrome: Ctrl+Shift+K duplica a guia. Internet Explorer: Ctrl+K duplica a guia, Ctrl+I abre os favoritos e Ctrl+G, os feeds. Firefox no Linux: Ctrl+Shift+Y abre os downloads.",
        pista: "No Internet Explorer 8, favoritar era Alt+C; nas versões novas, Ctrl+D. F3 também abre a busca na página.",
      },
    ],
    cuidado:
      "Privativa protege contra quem usa o mesmo computador depois. Ela não deixa ninguém anônimo na rede. Outras pegadinhas: favorito guarda só o link; apagar o histórico não bloqueia o site nem apaga os arquivos baixados; o bloqueador barra janelas, e não guias; o Chrome não tem proteção contra rastreamento sem extensão; plug-in e extensão não se instalam sozinhos; cadeado é conexão criptografada, e não site honesto; uma janela tem várias guias, e não o contrário; o Chrome é navegador, e não buscador.",
  },
  questoes: [
    {
      topico: "Endereços",
      subassunto: "Partes da URL",
      dificuldade: 4,
      raciocinio: "Protocolo vem antes das barras, domínio depois, caminho no final.",
      enunciado: "Em https://www.gov.br/prf/servicos, os trechos https, www.gov.br e /prf/servicos são, nessa ordem,",
      alternativas: [
        "domínio, protocolo e caminho",
        "caminho, domínio e protocolo",
        "protocolo, domínio e caminho",
        "protocolo, caminho e domínio",
        "servidor, protocolo e arquivo",
      ],
      correta: 2,
      explicacao: "https é o protocolo, www.gov.br é o domínio, e /prf/servicos é o caminho dentro do site.",
      explicacaoErradas:
        "“domínio, protocolo e caminho” e “caminho, domínio e protocolo” trocam a função do https. “protocolo, caminho e domínio” inverte os dois últimos. “servidor, protocolo e arquivo” chama o https de servidor.",
      pegadinha: "Achar que tudo depois de https é domínio.",
      conhecimento: "O domínio termina na primeira barra depois das duas barras do protocolo.",
    },
    {
      topico: "Privacidade",
      subassunto: "Navegação privativa",
      dificuldade: 5,
      raciocinio: "A proteção vale para o computador, e não para a rede.",
      enunciado:
        "Em uma janela privativa, um agente acessou um site, baixou um PDF e adicionou o site aos favoritos. Depois, fechou a janela. Nesse caso,",
      alternativas: [
        "o PDF e o favorito somem, e o provedor deixa de ver o acesso",
        "o acesso fica no histórico, mas o PDF é apagado do computador",
        "o favorito some, mas o PDF fica, e o site não vê o endereço IP",
        "o PDF e o favorito ficam, e o provedor ainda pode ver o acesso",
        "nada fica salvo, e nem o site nem o provedor veem o acesso feito",
      ],
      correta: 3,
      explicacao: "O modo privativo não guarda histórico local. Arquivos baixados e favoritos permanecem, e a rede segue vendo o tráfego.",
      explicacaoErradas:
        "“o PDF e o favorito somem” erra nos dois e na visão do provedor. “o acesso fica no histórico” inverte o efeito do modo. “o site não vê o endereço IP” erra: o site precisa dele para responder. “nada fica salvo” ignora o arquivo baixado.",
      pegadinha: "Tratar a navegação privativa como anonimato.",
      conhecimento: "O modo privativo limpa rastros locais, mas não esconde o tráfego.",
    },
    {
      topico: "Privacidade",
      subassunto: "Cache e cookies",
      dificuldade: 4,
      raciocinio: "Um acelera a página, o outro lembra de você.",
      enunciado:
        "Ao voltar a um portal, as imagens abrem mais rápido e o site lembra do idioma escolhido. Esses dois efeitos vêm, nessa ordem,",
      alternativas: [
        "dos cookies e do cache do navegador",
        "do histórico e dos favoritos salvos",
        "do cache e dos cookies do navegador",
        "do DNS e do protocolo HTTP da página",
        "dos favoritos e do histórico da sessão",
      ],
      correta: 2,
      explicacao: "O cache guarda cópias locais para abrir mais rápido. Os cookies guardam preferências e dados de sessão.",
      explicacaoErradas:
        "“dos cookies e do cache” inverte a ordem. “do histórico e dos favoritos” e “dos favoritos e do histórico” não guardam imagens nem preferências. “do DNS e do protocolo HTTP” trata de endereço e de transporte.",
      pegadinha: "Inverter os termos. Cookie é texto pequeno, e não cópia da página.",
      conhecimento: "Limpar cookies pode encerrar sessões abertas nos sites.",
    },
    {
      topico: "Atalhos",
      subassunto: "Teclas de consulta",
      dificuldade: 4,
      raciocinio: "H de histórico. J de downloads. D de favoritar.",
      enunciado: "No Chrome e no Edge, os atalhos que abrem o histórico, abrem os downloads e favoritam a página são, nessa ordem,",
      alternativas: [
        "Ctrl+J, Ctrl+H e Ctrl+D",
        "Ctrl+D, Ctrl+J e Ctrl+H",
        "Ctrl+H, Ctrl+D e Ctrl+J",
        "Ctrl+T, Ctrl+J e Ctrl+D",
        "Ctrl+H, Ctrl+J e Ctrl+D",
      ],
      correta: 4,
      explicacao: "Ctrl+H abre o histórico, Ctrl+J abre os downloads, e Ctrl+D favorita a página.",
      explicacaoErradas:
        "“Ctrl+J, Ctrl+H e Ctrl+D” inverte os dois primeiros. “Ctrl+D, Ctrl+J e Ctrl+H” inverte o primeiro e o último. “Ctrl+H, Ctrl+D e Ctrl+J” inverte os dois últimos. “Ctrl+T, Ctrl+J e Ctrl+D” começa com nova guia.",
      pegadinha: "Trocar Ctrl+J e Ctrl+D, porque os dois guardam algo.",
      conhecimento: "Downloads: Ctrl+J. Favoritos: Ctrl+D.",
    },
    {
      topico: "Atalhos",
      subassunto: "Reabrir guia",
      dificuldade: 4,
      raciocinio: "T abre guia. Com Shift, ela volta.",
      enunciado: "Uma guia com um formulário de consulta foi fechada por engano. Para reabri-la, o atalho adequado é",
      alternativas: ["Ctrl+T", "Ctrl+W", "Ctrl+Shift+T", "Ctrl+Shift+N", "Alt+Home"],
      correta: 2,
      explicacao: "Ctrl+Shift+T reabre a última guia fechada.",
      explicacaoErradas:
        "“Ctrl+T” abre guia nova e vazia. “Ctrl+W” fecha a guia atual. “Ctrl+Shift+N” abre uma janela privativa no Chrome e no Edge. “Alt+Home” vai à página inicial.",
      pegadinha: "Marcar Ctrl+T, que abre uma guia em branco.",
      conhecimento: "O atalho pode ser repetido para reabrir guias anteriores.",
    },
    {
      topico: "Segurança na navegação",
      subassunto: "HTTPS e cadeado",
      dificuldade: 5,
      raciocinio: "Criptografia protege o caminho, e não a intenção do site.",
      enunciado:
        "Um servidor recebe um link para pagar uma multa, e a página abre com cadeado e HTTPS. Sobre esse sinal, é correto afirmar que",
      alternativas: [
        "prova que o site pertence a um órgão público do governo federal",
        "impede que o site receba dados pessoais informados pelo usuário",
        "garante que o conteúdo da página foi conferido pelo navegador",
        "indica conexão criptografada, mas o site ainda pode ser falso",
        "dispensa a conferência do endereço, pois o golpe fica bloqueado",
      ],
      correta: 3,
      explicacao: "O HTTPS criptografa a comunicação entre navegador e site. Um site falso também pode usar HTTPS.",
      explicacaoErradas:
        "“prova que o site pertence” erra: o cadeado não diz quem é o dono legítimo. “impede que o site receba dados” erra: os dados chegam ao site. “conteúdo conferido” erra: o navegador não atesta o conteúdo. “dispensa a conferência” é o erro que o golpe explora.",
      pegadinha: "Ler o cadeado como selo de confiança.",
      conhecimento: "Sempre confira o domínio, além do cadeado.",
    },
  ],
};

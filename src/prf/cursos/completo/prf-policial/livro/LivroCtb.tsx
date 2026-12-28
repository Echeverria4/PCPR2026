import { Fragment, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { RotuloAula } from "../../rotuloAula";
import { MAPA_DO_CAPITULO } from "./mapas";
import { LIVROS, capitulosProntos, carregarCapitulos, chaveLido, livroPorId, type InfoLivro } from "./livros";
import { alternarLido, lerProgresso, salvarModoMemoria, salvarNotas, type ProgressoLivro } from "./progresso";
import { RESOLUCOES, type ResolucaoContran } from "./resolucoes";
import type { CapituloCtb, IdLivro, ItemCapitulo, ParteArtigo, TelaLivro } from "./tipos";
import { Barra, diaCurto, plural } from "../mapas/Poster";
import PosterMapa from "../mapas/PosterMapa";
import { GRUPOS } from "../grupos";
import { nomeAula } from "../../../../aulas/rotulos";
import { Emoji, TextoEmoji } from "../../../../../icones/Emoji";
import type { PropsLivro } from "../../tipos";
import { MUDANCAS_LEI, mudancasDoLivro, rotuloArtigo, type MudancaLei } from "./radarLeis";
import "./leiNoTexto.css";

/** Toda aula do curso, com a matéria dela: um capítulo de qualquer livro pode apontar para qualquer matéria. */
const AULAS = new Map(GRUPOS.flatMap((g) => g.aulas.map((a) => [a.id, { info: a, grupo: g.id }] as const)));
/** Aulas que ainda não têm mapa mental: nelas o botão do mapa some. */
const SEM_MAPA = new Set(["penal-14"]);
const IDS_RESOLUCOES = new Set(RESOLUCOES.map((r) => r.id));
/** Cada livro na cor da matéria dele. */
const MATERIA_DO_LIVRO: Record<IdLivro, string> = { ctb: "transito", cf: "con", cp: "penal", cpp: "proc" };

/** Mudança feita a partir deste ano ganha o selo 🆕: as provas anteriores ainda não podiam cobrar. */
const NOVO_DESDE = 2023;
const MAX_RESULTADOS = 40;

const nomeCapitulo = (c: CapituloCtb, livro: IdLivro) =>
  livro !== "ctb" || c.numero.startsWith("Anexo") ? c.numero : `Capítulo ${c.numero}`;

/** O nome com a parte maior da lei na frente quando ele sozinho fica ambíguo: "Parte Geral · Título V · Capítulo I". */
function ondeCapitulo(c: CapituloCtb, livro: IdLivro): string {
  const nome = nomeCapitulo(c, livro);
  const topo = c.grupo?.split(" — ")[0].split(" · ")[0];
  return topo && !nome.startsWith(topo) ? `${topo} · ${nome}` : nome;
}

const tituloCapitulo = (c: CapituloCtb, livro: IdLivro) =>
  c.numero === c.titulo ? c.titulo : `${ondeCapitulo(c, livro)} · ${c.titulo}`;

/** Ano da mudança mais recente nas notas, se for de NOVO_DESDE para cá. "Vide" e MP que perdeu a vigência não contam. */
function anoNovo(notas?: string[]): number | null {
  let ano: number | null = null;
  for (const nota of notas ?? []) {
    if (/vig[eê]ncia encerrada/i.test(nota) || /^\s*vide\b/i.test(nota)) continue;
    const m = /(?:Lei|Medida Provis[óo]ria|Emenda Constitucional)\b[^()]*?,\s*de\s*(\d{4})/.exec(nota);
    const a = m ? Number(m[1]) : 0;
    if (a >= NOVO_DESDE && (ano === null || a > ano)) ano = a;
  }
  return ano;
}

/** Sem acento e em minúsculas, com o mesmo tamanho do texto: assim a posição achada serve para marcar o original. */
function normalizar(s: string): string {
  const rapido = s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  if (rapido.length === s.length) return rapido;
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    out += c.length === 1 ? c : s[i];
  }
  return out;
}

const slug = (s: string) => normalizar(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ancoraDoTermo = (r: string) => `termo-${slug(r)}`;
const rotuloDoArtigo = (r: string) => r.replace(/\.$/, "");

/** Um artigo ou um termo do Anexo, pronto para a busca. */
interface Entrada {
  cap: CapituloCtb;
  ancora: string;
  rotulo: string;
  /** Nome do crime (ou rubrica) do artigo, quando a lei dá um. */
  nome?: string;
  partes: string[];
  normais: string[];
  /** Ano da mudança mais recente (de NOVO_DESDE para cá), com o índice da parte. */
  novo: { ano: number; parte: number } | null;
}

function montarIndice(caps: CapituloCtb[]): Entrada[] {
  const lista: Entrada[] = [];
  for (const cap of caps) {
    for (const item of cap.itens) {
      if (item.k === "art") {
        const partes = item.p.map((p, i) => (i === 0 ? `${item.r} ${p.t}` : `${p.r ?? ""} ${p.t}`.trim()));
        let novo: Entrada["novo"] = null;
        item.p.forEach((p, i) => {
          const ano = anoNovo(p.n);
          if (ano && (!novo || ano > novo.ano)) novo = { ano, parte: i };
        });
        // O nome do crime também se busca ("homicídio simples"); vai no fim para não mexer no índice das partes.
        if (item.epi) partes.push(item.epi);
        lista.push({
          cap,
          ancora: item.id,
          rotulo: rotuloDoArtigo(item.r),
          nome: item.epi,
          partes,
          normais: partes.map(normalizar),
          novo,
        });
      } else if (item.k === "termo") {
        const partes = [`${item.r}: ${item.t || "(Revogado)"}`];
        const ano = anoNovo(item.n);
        lista.push({
          cap,
          ancora: ancoraDoTermo(item.r),
          rotulo: item.r,
          partes,
          normais: partes.map(normalizar),
          novo: ano ? { ano, parte: 0 } : null,
        });
      }
    }
  }
  return lista;
}

/** "art. 165", "art 67-A", "139-a" ou só "165": o artigo pedido, se existir (na CF, o do texto principal, não o do ADCT). */
function artigoPedido(busca: string, indice: Entrada[]): Entrada | null {
  const m = /^(?:art(?:igo)?s?\.?\s*)?(\d{1,3})\s*[ºo°]?\s*(?:-?\s*([a-z]{1,2}))?\.?$/.exec(normalizar(busca.trim()));
  if (!m) return null;
  const id = `art-${Number(m[1])}${m[2] ? `-${m[2]}` : ""}`;
  return indice.find((e) => e.ancora === id) ?? null;
}

interface Resultado {
  entrada: Entrada;
  trecho: ReactNode;
}

/** Trecho de até ~200 letras em volta da primeira palavra achada, com as palavras buscadas marcadas. */
function trechoMarcado(original: string, normal: string, palavras: string[]): ReactNode {
  const achadas = palavras.map((p) => normal.indexOf(p)).filter((i) => i >= 0);
  const pos = achadas.length ? Math.min(...achadas) : 0;
  let ini = Math.max(0, pos - 70);
  let fim = Math.min(original.length, pos + 150);
  if (ini > 0) ini = original.indexOf(" ", ini) + 1 || ini;
  if (fim < original.length) fim = original.lastIndexOf(" ", fim) > pos ? original.lastIndexOf(" ", fim) : fim;
  const janela = normal.slice(ini, fim);
  const marcas: [number, number][] = [];
  for (const p of palavras) {
    for (let i = janela.indexOf(p); i >= 0; i = janela.indexOf(p, i + p.length)) marcas.push([i, i + p.length]);
  }
  marcas.sort((a, b) => a[0] - b[0]);
  const pedacos: ReactNode[] = [];
  let cursor = 0;
  marcas.forEach(([a, b], k) => {
    if (a < cursor) return;
    pedacos.push(original.slice(ini + cursor, ini + a));
    pedacos.push(<mark key={k}>{original.slice(ini + a, ini + b)}</mark>);
    cursor = b;
  });
  pedacos.push(original.slice(ini + cursor, fim));
  return (
    <>
      {ini > 0 && "…"}
      {pedacos}
      {fim < original.length && "…"}
    </>
  );
}

function buscar(busca: string, indice: Entrada[]): { total: number; itens: Resultado[] } {
  const palavras = normalizar(busca).split(/\s+/).filter((p) => p.length >= 2);
  if (palavras.length === 0 || normalizar(busca).trim().length < 3) return { total: 0, itens: [] };
  const achados = indice.filter((e) => {
    const tudo = e.normais.join("\n");
    return palavras.every((p) => tudo.includes(p));
  });
  const itens = achados.slice(0, MAX_RESULTADOS).map((entrada) => {
    // A parte que tem mais palavras da busca vira o trecho.
    let melhor = 0;
    let pontos = -1;
    entrada.normais.forEach((n, i) => {
      const p = palavras.filter((w) => n.includes(w)).length;
      if (p > pontos) {
        pontos = p;
        melhor = i;
      }
    });
    const presentes = palavras.filter((w) => entrada.normais[melhor].includes(w));
    return { entrada, trecho: trechoMarcado(entrada.partes[melhor], entrada.normais[melhor], presentes) };
  });
  return { total: achados.length, itens };
}

/** Quantas partes do livro já foram marcadas como lidas (o CTB guarda o id puro; os outros, com a sigla na frente). */
function contarLidos(info: InfoLivro, lidos: Record<string, string>): number {
  const chaves = Object.keys(lidos);
  const n =
    info.id === "ctb"
      ? chaves.filter((k) => !k.includes(":") && !IDS_RESOLUCOES.has(k)).length
      : chaves.filter((k) => k.startsWith(`${info.id}:`)).length;
  return Math.min(n, info.total);
}

const unidadeLida = (livro: IdLivro): [string, string] =>
  livro === "ctb" ? ["capítulo lido", "capítulos lidos"] : ["parte lida", "partes lidas"];

const corDoLivro = (livro: IdLivro) =>
  ({ "--cor-materia": GRUPOS.find((g) => g.id === MATERIA_DO_LIVRO[livro])?.cor ?? "var(--ouro)" }) as CSSProperties;

/**
 * A aba (e a seção da Central) Livros da lei: estante com o CTB, a CF, o CP e o CPP → lista do livro com busca →
 * capítulo com o texto da lei (no CTB, também com mapa por capítulo e as resoluções do CONTRAN).
 */
export default function LivroCtb(props: PropsLivro) {
  const { tela, onTela } = props;
  const [progresso, setProgresso] = useState<ProgressoLivro>(() => lerProgresso());
  // A busca fica aqui em cima para continuar na tela quando a pessoa volta de um capítulo; troca de livro zera.
  const [busca, setBusca] = useState("");
  const [soNovos, setSoNovos] = useState(false);
  const livroId: IdLivro | null =
    tela.tipo === "estante" ? null : tela.tipo === "resolucao" ? "ctb" : (tela.livro ?? "ctb");
  const [livroDaBusca, setLivroDaBusca] = useState<IdLivro | null>(livroId);
  if (livroId && livroId !== livroDaBusca) {
    setLivroDaBusca(livroId);
    setBusca("");
    setSoNovos(false);
  }

  if (tela.tipo === "resolucao") {
    const posRes = RESOLUCOES.findIndex((r) => r.id === tela.id);
    if (posRes >= 0) {
      const res = RESOLUCOES[posRes];
      return (
        <TelaResolucao
          key={res.id}
          res={res}
          posicao={posRes}
          progresso={progresso}
          onProgresso={setProgresso}
          onTela={onTela}
          onAbrirMapa={props.onAbrirMapa}
          onAbrirAula={props.onAbrirAula}
          onQuestoes={props.onQuestoes}
          questoesDaAula={props.questoesDaAula}
        />
      );
    }
  }

  if (!livroId) return <Estante progresso={progresso} onTela={onTela} />;

  const info = livroPorId(livroId);
  return (
    <LivroAberto
      key={info.id}
      {...props}
      info={info}
      progresso={progresso}
      onProgresso={setProgresso}
      busca={busca}
      onBusca={setBusca}
      soNovos={soNovos}
      onSoNovos={setSoNovos}
    />
  );
}

/** A estante: um cartão por livro, com o quanto já foi lido (sem baixar o texto das leis). */
function Estante({ progresso, onTela }: { progresso: ProgressoLivro; onTela: (t: TelaLivro) => void }) {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="prf-livro prf-livro-estante-tela" data-livro-estante>
      <h2 className="secao-titulo">
        <Emoji e="📖" /> Livros da lei
      </h2>
      <p className="conteudo-intro">
        As leis que mais caem na prova, inteiras e com o texto oficial. Escolha um livro: dentro dele dá para buscar
        qualquer palavra ou artigo e marcar o que você já leu.
      </p>
      <div className="materias-grid prf-livro-estante">
        {LIVROS.map((l) => {
          const feitos = contarLidos(l, progresso.lidos);
          const [um, varios] = unidadeLida(l.id);
          return (
            <button
              key={l.id}
              className="materia-card prf-mapa-materia prf-livro-capa"
              data-livro-abrir={l.id}
              style={corDoLivro(l.id)}
              onClick={() => onTela({ tipo: "inicio", livro: l.id })}
            >
              <span className="prf-mapa-materia-topo">
                <span className="prf-mapa-materia-emoji" aria-hidden="true">
                  <Emoji e={l.emoji} />
                </span>
                <span className="prf-livro-capa-nomes">
                  <span className="prf-livro-capa-sigla">{l.sigla}</span>
                  <span className="prf-mapa-materia-nome">{l.nome}</span>
                </span>
              </span>
              <span className="prf-livro-capa-resumo">{l.resumo}</span>
              <span className="prf-mapa-materia-meta">
                <span>
                  {feitos} de {plural(l.total, um, varios)}
                </span>
              </span>
              <span className="prf-mapa-materia-barra" aria-hidden="true">
                <span style={{ width: `${(feitos / l.total) * 100}%` }} />
              </span>
            </button>
          );
        })}
      </div>
      <NovidadesLei onTela={onTela} />
      <p className="prf-mapa-aviso">
        O texto de cada lei é o oficial, sem cortes, conferido no Planalto; o que foi revogado ou vetado aparece marcado.
        O que você marca como lido fica guardado só neste navegador.
      </p>
    </div>
  );
}

const LIVRO_DA_MUDANCA = new Set<string>(["ctb", "cf", "cp", "cpp"]);

/** Radar de leis (28/12/26): as últimas mudanças de lei achadas pela revisão diária, com link para o artigo e a fonte oficial. */
function NovidadesLei({ onTela }: { onTela: (t: TelaLivro) => void }) {
  const [todas, setTodas] = useState(false);
  if (!MUDANCAS_LEI.length) return null;
  const lista = todas ? MUDANCAS_LEI : MUDANCAS_LEI.slice(0, 5);
  return (
    <section className="lei-novidades" data-lei-novidades>
      <h3 className="secao-titulo">
        <Emoji e="🆕" /> Novidades na lei
      </h3>
      <p className="conteudo-intro">Mudanças recentes nas leis do curso. O que muda no gabarito das questões é conferido pela revisão.</p>
      <ul>
        {lista.map((m) => {
          const primeiro = m.artigos.find((a) => m.caps?.[a]);
          return (
            <li key={m.id}>
              <span className="lei-novidades-topo">
                <strong>{m.norma}</strong>
                <span className="lei-novidades-data">
                  {m.nome_lei} · {m.data}
                </span>
              </span>
              <span className="lei-novidades-resumo"> {m.resumo}</span>
              {m.vigencia && <span className="lei-novidades-data"> Vigência: {m.vigencia}.</span>}
              <span className="lei-novidades-acoes">
                {primeiro && LIVRO_DA_MUDANCA.has(m.lei) && (
                  <button onClick={() => onTela({ tipo: "capitulo", livro: m.lei as IdLivro, id: m.caps![primeiro], art: primeiro })}>
                    Ver {rotuloArtigo(primeiro)} no livro
                  </button>
                )}
                <a href={m.url} target="_blank" rel="noreferrer">
                  Texto oficial
                </a>
              </span>
            </li>
          );
        })}
      </ul>
      {MUDANCAS_LEI.length > 5 && (
        <button className="botao prf-mapa-botao" onClick={() => setTodas(!todas)}>
          {todas ? "Mostrar só as últimas" : `Ver todas (${MUDANCAS_LEI.length})`}
        </button>
      )}
    </section>
  );
}

/** Faixa acima do artigo que mudou por lei recente. */
function ArtigoMudou({ ms }: { ms: MudancaLei[] }) {
  const pendente = ms.some((m) => m.livro_pendente);
  return (
    <p className="lei-mudou" data-lei-mudou>
      <Emoji e="🆕" /> <strong>Este artigo mudou:</strong>{" "}
      {ms.map((m, i) => (
        <Fragment key={m.id}>
          {i > 0 && "; "}
          <a href={m.url} target="_blank" rel="noreferrer">
            {m.norma}
          </a>
          , de {m.data}
        </Fragment>
      ))}
      .{" "}
      {pendente
        ? "O texto abaixo ainda é o anterior: confira a redação nova no texto oficial."
        : "O texto abaixo já está com a redação nova."}
    </p>
  );
}

interface LivroAbertoProps extends PropsLivro {
  info: InfoLivro;
  progresso: ProgressoLivro;
  onProgresso: (p: ProgressoLivro) => void;
  busca: string;
  onBusca: (b: string) => void;
  soNovos: boolean;
  onSoNovos: (ligado: boolean) => void;
}

/** Um livro aberto: baixa o texto da lei (uma vez só) e mostra a lista ou o capítulo pedido. */
function LivroAberto(props: LivroAbertoProps) {
  const { info, tela, progresso, onProgresso, onTela } = props;
  const [caps, setCaps] = useState<CapituloCtb[] | undefined>(() => capitulosProntos(info.id));
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useEffect(() => {
    if (caps) return;
    let vivo = true;
    carregarCapitulos(info).then(
      (c) => {
        if (vivo) setCaps(c);
      },
      () => {
        if (vivo) setErro(true);
      },
    );
    return () => {
      vivo = false;
    };
  }, [caps, info, tentativa]);

  if (!caps) {
    if (!erro) return <div className="vazio">Carregando a lei…</div>;
    return (
      <div className="vazio">
        <p>Não deu para abrir o livro agora. Confira a internet e tente de novo.</p>
        <button
          className="botao prf-mapa-botao"
          onClick={() => {
            setErro(false);
            setTentativa((t) => t + 1);
          }}
        >
          Tentar de novo
        </button>
      </div>
    );
  }

  const capitulo = tela.tipo === "capitulo" ? caps.find((c) => c.id === tela.id) : undefined;
  if (capitulo && tela.tipo === "capitulo") {
    return (
      <TelaCapitulo
        key={capitulo.id}
        info={info}
        caps={caps}
        capitulo={capitulo}
        posicao={caps.indexOf(capitulo)}
        ancora={tela.art}
        progresso={progresso}
        onProgresso={onProgresso}
        onTela={onTela}
        onAbrirMapa={props.onAbrirMapa}
        onAbrirAula={props.onAbrirAula}
        onQuestoes={props.onQuestoes}
        questoesDaAula={props.questoesDaAula}
      />
    );
  }

  return (
    <TelaInicio
      info={info}
      caps={caps}
      secao={tela.tipo === "inicio" ? tela.secao : undefined}
      progresso={progresso}
      busca={props.busca}
      onBusca={props.onBusca}
      soNovos={props.soNovos}
      onSoNovos={props.onSoNovos}
      onTela={onTela}
    />
  );
}

interface TelaInicioProps {
  info: InfoLivro;
  caps: CapituloCtb[];
  secao?: "resolucoes";
  progresso: ProgressoLivro;
  busca: string;
  onBusca: (b: string) => void;
  soNovos: boolean;
  onSoNovos: (ligado: boolean) => void;
  onTela: (t: TelaLivro) => void;
}

function TelaInicio({ info, caps, secao, progresso, busca, onBusca, soNovos, onSoNovos, onTela }: TelaInicioProps) {
  const livro = info.id;
  const ctb = livro === "ctb";
  const indice = useMemo(() => montarIndice(caps), [caps]);
  const novos = useMemo(() => indice.filter((e) => e.novo), [indice]);
  const pedido = useMemo(() => (busca.trim() ? artigoPedido(busca, indice) : null), [busca, indice]);
  const resultado = useMemo(() => buscar(busca, indice), [busca, indice]);
  // Os capítulos seguidos da mesma parte da lei (Título, Livro, Parte) ficam juntos, debaixo do nome dela.
  const blocos = useMemo(() => {
    const lista: { grupo?: string; caps: CapituloCtb[] }[] = [];
    for (const c of caps) {
      const ultimo = lista[lista.length - 1];
      if (ultimo && ultimo.grupo === c.grupo) ultimo.caps.push(c);
      else lista.push({ grupo: c.grupo, caps: [c] });
    }
    return lista;
  }, [caps]);

  // Voltando de uma resolução, a lista abre nas resoluções; senão, do alto.
  useEffect(() => {
    const alvo = secao === "resolucoes" ? document.getElementById("prf-livro-resolucoes") : null;
    if (alvo) alvo.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0 });
  }, [secao]);

  const lidoEm = (c: CapituloCtb) => progresso.lidos[chaveLido(livro, c.id)];
  const resLidas = ctb ? RESOLUCOES.filter((r) => progresso.lidos[r.id]).length : 0;
  const lidos = caps.filter((c) => lidoEm(c)).length;
  const tudoLido = lidos === caps.length;
  const [um, varios] = unidadeLida(livro);
  // O próximo capítulo não lido; com tudo lido, o que foi lido há mais tempo.
  const seguinte =
    caps.find((c) => !lidoEm(c)) ?? [...caps].sort((a, b) => lidoEm(a).localeCompare(lidoEm(b)))[0];
  const buscando = busca.trim().length > 0;

  const abrir = (e: Entrada) => onTela({ tipo: "capitulo", livro, id: e.cap.id, art: e.ancora });

  return (
    <div className="prf-livro" data-livro-aberto={livro}>
      <button className="botao prf-mapa-botao" data-livro-estante-voltar onClick={() => onTela({ tipo: "estante" })}>
        ← Livros
      </button>
      <h2 className="secao-titulo conteudo-materia-titulo prf-livro-titulo" style={corDoLivro(livro)}>
        <Emoji e={info.emoji} /> {ctb ? "Livro do CTB" : info.nome}
      </h2>
      <p className="conteudo-intro">{info.intro}</p>
      <p className="prf-livro-fonte">
        {info.fonte}{" "}
        <a href={info.url} target="_blank" rel="noopener noreferrer">
          Abrir no Planalto ↗
        </a>
      </p>

      <section className="prf-mapa-painel" aria-label="Seu progresso no livro">
        <p className="prf-mapa-conta">
          <strong>{lidos}</strong> de {plural(caps.length, um, varios)}
        </p>
        <Barra feitos={lidos} total={caps.length} rotulo={`${varios[0].toUpperCase()}${varios.slice(1)} no ${info.sigla}`} />
        <button
          className="botao botao-ouro prf-mapa-botao"
          data-livro-continuar
          onClick={() => onTela({ tipo: "capitulo", livro, id: seguinte.id })}
        >
          <TextoEmoji texto={tudoLido ? "🔁 Reler o mais antigo" : lidos > 0 ? "▶ Continuar" : "▶ Começar"} />:{" "}
          {tituloCapitulo(seguinte, livro)}
        </button>
      </section>

      <div className="prf-livro-buscar" role="search">
        <label className="prf-livro-buscar-rotulo" htmlFor="prf-livro-busca">
          <Emoji e="🔍" /> Buscar {ctb ? "na lei" : `no ${info.sigla}`}
        </label>
        <input
          id="prf-livro-busca"
          className="prf-livro-busca"
          type="search"
          value={busca}
          placeholder={info.exemplo}
          autoComplete="off"
          onChange={(e) => {
            onBusca(e.target.value);
            if (e.target.value) onSoNovos(false);
          }}
        />
        <button
          className="prf-mapa-modo prf-livro-novos-botao"
          aria-pressed={soNovos}
          data-livro-novos
          onClick={() => {
            onSoNovos(!soNovos);
            onBusca("");
          }}
        >
          <Emoji e="🆕" /> Mudou desde {NOVO_DESDE} · {novos.length}
        </button>
      </div>

      {buscando && (
        <section className="prf-livro-resultados" aria-live="polite" data-livro-resultados>
          {pedido && (
            <button className="prf-livro-pedido" onClick={() => abrir(pedido)} data-livro-pedido={pedido.ancora}>
              <span aria-hidden="true">
                <Emoji e="➡️" />
              </span>{" "}
              Ir para o <strong>{pedido.rotulo}</strong> · {tituloCapitulo(pedido.cap, livro)}
            </button>
          )}
          <p className="prf-livro-conta">
            {resultado.total === 0
              ? busca.trim().length < 3
                ? "Digite pelo menos 3 letras."
                : "Nada encontrado. Tente outra palavra ou só o número do artigo."
              : resultado.total > MAX_RESULTADOS
                ? `${resultado.total} trechos; mostrando os ${MAX_RESULTADOS} primeiros, na ordem da lei.`
                : plural(resultado.total, "trecho encontrado", "trechos encontrados")}
          </p>
          <ListaEntradas itens={resultado.itens} livro={livro} onAbrir={abrir} />
          <button className="botao prf-mapa-botao" onClick={() => onBusca("")}>
            Limpar a busca
          </button>
        </section>
      )}

      {!buscando && soNovos && (
        <section className="prf-livro-resultados" data-livro-resultados>
          <p className="prf-livro-conta">
            {plural(novos.length, "artigo ou termo mudou", "artigos e termos mudaram")} de {NOVO_DESDE} para cá. As
            provas anteriores não cobravam essas versões: vale ler com calma.
          </p>
          <ListaEntradas
            itens={novos.map((e) => ({ entrada: e, trecho: e.partes[e.novo?.parte ?? 0] }))}
            livro={livro}
            onAbrir={abrir}
          />
        </section>
      )}

      {!buscando &&
        !soNovos &&
        blocos.map((b, k) => (
          <Fragment key={k}>
            {b.grupo && <h3 className="prf-livro-grupo">{b.grupo}</h3>}
            <ol className="prf-mapa-lista prf-livro-capitulos">
              {b.caps.map((c) => {
                const mapa = ctb ? MAPA_DO_CAPITULO[c.id] : undefined;
                const quando = lidoEm(c);
                const artigos = c.itens.filter((i) => i.k === "art").length;
                const termos = c.itens.filter((i) => i.k === "termo").length;
                return (
                  <li key={c.id}>
                    <button
                      className="prf-mapa-item"
                      data-livro-capitulo={c.id}
                      onClick={() => onTela({ tipo: "capitulo", livro, id: c.id })}
                    >
                      <span className="prf-mapa-item-icone" aria-hidden="true">
                        <Emoji e={mapa?.centro.emoji ?? info.emoji} />
                      </span>
                      <span className="prf-mapa-item-corpo">
                        {c.numero !== c.titulo && <span className="prf-mapa-item-aula">{nomeCapitulo(c, livro)}</span>}
                        <span className="prf-mapa-item-titulo">{c.titulo}</span>
                        <span className="prf-mapa-item-meta">
                          <span className={`prf-mapa-selo ${quando ? "prf-mapa-selo-ok" : ""}`}>
                            {quando ? `✓ Lido em ${diaCurto(quando)}` : "Novo"}
                          </span>
                          {mapa?.centro.sub && <span>{mapa.centro.sub}</span>}
                          <span>
                            {termos
                              ? plural(termos, "termo", "termos")
                              : artigos
                                ? plural(artigos, "artigo", "artigos")
                                : "Texto de abertura"}
                          </span>
                          {!ctb && c.aula && <span className="prf-livro-tem-aula">Tem aula no curso</span>}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Fragment>
        ))}

      {ctb && !buscando && !soNovos && (
        <section id="prf-livro-resolucoes" className="prf-livro-resolucoes" aria-labelledby="prf-livro-res-titulo">
          <h2 id="prf-livro-res-titulo" className="prf-livro-res-titulo">
            <Emoji e="⚖️" /> Resoluções do CONTRAN
          </h2>
          <p className="prf-livro-res-intro">
            As resoluções que completam o CTB nas aulas de Legislação de Trânsito, cada uma com um mapa mental, os trechos
            principais do texto oficial e o link para lê-la inteira. <strong>{resLidas}</strong> de{" "}
            {plural(RESOLUCOES.length, "lida", "lidas")}.
          </p>
          <ol className="prf-mapa-lista prf-livro-capitulos">
            {RESOLUCOES.map((r) => {
              const quando = progresso.lidos[r.id];
              return (
                <li key={r.id}>
                  <button className="prf-mapa-item" data-livro-resolucao={r.id} onClick={() => onTela({ tipo: "resolucao", id: r.id })}>
                    <span className="prf-mapa-item-icone" aria-hidden="true">
                      <Emoji e={r.emoji} />
                    </span>
                    <span className="prf-mapa-item-corpo">
                      <span className="prf-mapa-item-aula">Resolução {r.numero}</span>
                      <span className="prf-mapa-item-titulo">{r.tema}</span>
                      <span className="prf-mapa-item-meta">
                        <span className={`prf-mapa-selo ${quando ? "prf-mapa-selo-ok" : ""}`}>
                          {quando ? `✓ Lida em ${diaCurto(quando)}` : "Nova"}
                        </span>
                        <span>de {r.data}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <p className="prf-mapa-aviso">
        {ctb
          ? "O texto da lei é o oficial, sem cortes; o que foi revogado ou vetado aparece marcado. Nas resoluções, os trechos são cópia do texto oficial e o texto inteiro fica no gov.br. Os mapas foram escritos para este app. O que você marca como lido fica guardado só neste navegador."
          : "O texto da lei é o oficial, sem cortes; o que foi revogado ou vetado aparece marcado, e as notas de alteração mostram de onde veio cada mudança. O que você marca como lido fica guardado só neste navegador."}
      </p>
    </div>
  );
}

function ListaEntradas({ itens, livro, onAbrir }: { itens: Resultado[]; livro: IdLivro; onAbrir: (e: Entrada) => void }) {
  return (
    <ol className="prf-livro-lista">
      {itens.map(({ entrada, trecho }) => (
        <li key={entrada.ancora}>
          <button className="prf-livro-resultado" data-livro-ir={entrada.ancora} onClick={() => onAbrir(entrada)}>
            <span className="prf-livro-resultado-topo">
              <strong>{entrada.rotulo}</strong>
              {entrada.nome && <span className="prf-livro-resultado-nome">{entrada.nome}</span>}
              <span>{ondeCapitulo(entrada.cap, livro)}</span>
              {entrada.novo && <ChipNovo ano={entrada.novo.ano} />}
            </span>
            <span className="prf-livro-resultado-texto">{trecho}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

function ChipNovo({ ano }: { ano: number }) {
  return (
    <span className="prf-livro-novo" title={`Mudou em ${ano}`}>
      <Emoji e="🆕" /> {ano}
    </span>
  );
}

interface TelaCapituloProps {
  info: InfoLivro;
  caps: CapituloCtb[];
  capitulo: CapituloCtb;
  posicao: number;
  ancora?: string;
  progresso: ProgressoLivro;
  onProgresso: (p: ProgressoLivro) => void;
  onTela: (t: TelaLivro) => void;
  onAbrirMapa: (aula: string) => void;
  onAbrirAula: (aula: string, grupo: string) => void;
  onQuestoes: (aula: string) => void;
  questoesDaAula?: (aula: string) => number;
}

function TelaCapitulo(props: TelaCapituloProps) {
  const { info, caps, capitulo, posicao, ancora, progresso, onProgresso, onTela } = props;
  const livro = info.id;
  const ctb = livro === "ctb";
  const mapa = ctb ? MAPA_DO_CAPITULO[capitulo.id] : undefined;
  const anterior = caps[posicao - 1];
  const proximo = caps[posicao + 1];
  const chave = chaveLido(livro, capitulo.id);
  const lidoEm = progresso.lidos[chave];
  const [destaque, setDestaque] = useState<string | null>(null);
  const mudados = useMemo(() => mudancasDoLivro(livro), [livro]);

  function rolarPara(alvo: string, suave: boolean) {
    const el = document.getElementById(`ctb-${alvo}`);
    if (!el) return;
    el.scrollIntoView({ block: "start", behavior: suave ? "smooth" : "auto" });
    setDestaque(alvo);
  }

  // Chegando por uma busca, rola até o artigo; senão, começa do alto.
  useEffect(() => {
    if (ancora) rolarPara(ancora, false);
    else window.scrollTo({ top: 0 });
  }, [ancora]);

  useEffect(() => {
    if (!destaque) return;
    const t = window.setTimeout(() => setDestaque(null), 2600);
    return () => window.clearTimeout(t);
  }, [destaque]);

  useSetas(anterior?.id, proximo?.id, "capitulo", livro, onTela);

  const pontos = capitulo.itens.flatMap((i): { valor: string; rotulo: string }[] =>
    i.k === "art"
      ? [{ valor: i.id, rotulo: i.epi ? `${rotuloDoArtigo(i.r)} · ${i.epi}` : rotuloDoArtigo(i.r) }]
      : i.k === "termo"
        ? [{ valor: ancoraDoTermo(i.r), rotulo: i.r }]
        : [],
  );
  const onde = ondeCapitulo(capitulo, livro);

  return (
    <article className="prf-mapa-tela prf-livro-tela" data-livro-tela={capitulo.id} data-livro={livro}>
      <div className="prf-mapa-topo">
        <button className="botao prf-mapa-botao" onClick={() => onTela({ tipo: "inicio", livro })}>
          ← {ctb ? "Capítulos" : `Índice do ${info.sigla}`}
        </button>
        <span className="prf-mapa-posicao">
          {posicao + 1} de {caps.length}
        </span>
      </div>

      {mapa && (
        <PosterMapa
          mapa={mapa}
          kickerEmoji="📖"
          kicker={`Livro do CTB · ${nomeCapitulo(capitulo, livro)}`}
          memoria={progresso.memoria}
          onModo={(ligado) => onProgresso(salvarModoMemoria(ligado))}
        />
      )}

      {capitulo.aula && (
        <Ligacoes
          aula={capitulo.aula}
          onAbrirMapa={props.onAbrirMapa}
          onAbrirAula={props.onAbrirAula}
          onQuestoes={props.onQuestoes}
          questoesDaAula={props.questoesDaAula}
        />
      )}

      <section className="prf-livro-lei" aria-labelledby="prf-livro-lei-titulo">
        <header className="prf-livro-lei-topo">
          {!ctb && (
            <p className="prf-livro-kicker">
              <Emoji e={info.emoji} /> {info.nome}
              {capitulo.grupo && ` · ${capitulo.grupo}`}
            </p>
          )}
          <h2 id="prf-livro-lei-titulo" className="prf-livro-lei-titulo">
            {capitulo.numero !== capitulo.titulo && <span className="prf-livro-lei-numero">{onde}</span>}
            {capitulo.titulo}
          </h2>
          <div className="prf-livro-lei-ferramentas">
            {pontos.length > 0 && (
              <label className="prf-livro-pular">
                <span>Ir para</span>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) rolarPara(e.target.value, true);
                  }}
                >
                  <option value="">{capitulo.itens.some((i) => i.k === "termo") ? "um termo…" : "um artigo…"}</option>
                  {pontos.map((p) => (
                    <option key={p.valor} value={p.valor}>
                      {p.rotulo}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <button
              className="prf-mapa-modo prf-livro-notas-botao"
              aria-pressed={progresso.notas}
              data-livro-notas
              onClick={() => onProgresso(salvarNotas(!progresso.notas))}
            >
              <Emoji e="📝" /> Notas de alteração
            </button>
          </div>
          <p className="prf-livro-legenda">
            <ChipNovo ano={NOVO_DESDE} /> marca o trecho que mudou de {NOVO_DESDE} para cá (mostra o ano da mudança).
          </p>
        </header>

        <div className="prf-livro-texto">
          {capitulo.itens.map((item, i) => (
            <Fragment key={i}>
              {item.k === "art" && mudados.has(item.id) && <ArtigoMudou ms={mudados.get(item.id)!} />}
              <ItemLei item={item} notas={progresso.notas} destaque={destaque} />
            </Fragment>
          ))}
        </div>
      </section>

      <div className="prf-mapa-acoes">
        <button
          className={`botao prf-mapa-botao ${lidoEm ? "prf-mapa-feito" : "botao-ouro"}`}
          aria-pressed={Boolean(lidoEm)}
          data-livro-lido
          onClick={() => onProgresso(alternarLido(chave))}
        >
          {lidoEm ? "✓ Lido · desmarcar" : ctb ? "✓ Li este capítulo" : "✓ Li esta parte"}
        </button>
      </div>

      <nav className="prf-mapa-nav" aria-label="Outras partes do livro">
        <button
          className="botao prf-mapa-botao"
          disabled={!anterior}
          onClick={() => anterior && onTela({ tipo: "capitulo", livro, id: anterior.id })}
        >
          ← Anterior
        </button>
        <button
          className={`botao prf-mapa-botao ${lidoEm && proximo ? "botao-ouro" : ""}`}
          disabled={!proximo}
          onClick={() => proximo && onTela({ tipo: "capitulo", livro, id: proximo.id })}
        >
          Próximo →
        </button>
      </nav>
    </article>
  );
}

/** Setas do teclado passam de capítulo (ou de resolução), como os botões do fim da tela. */
function useSetas(
  anterior: string | undefined,
  proximo: string | undefined,
  tipo: "capitulo" | "resolucao",
  livro: IdLivro | undefined,
  onTela: (t: TelaLivro) => void,
) {
  useEffect(() => {
    const ir = (id: string): TelaLivro => (tipo === "resolucao" ? { tipo, id } : { tipo, livro, id });
    function tecla(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const alvo = e.target as HTMLElement | null;
      if (alvo && /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName)) return;
      if (e.key === "ArrowLeft" && anterior) onTela(ir(anterior));
      if (e.key === "ArrowRight" && proximo) onTela(ir(proximo));
    }
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [anterior, proximo, tipo, livro, onTela]);
}

interface LigacoesProps {
  aula: string;
  onAbrirMapa: (aula: string) => void;
  onAbrirAula: (aula: string, grupo: string) => void;
  onQuestoes: (aula: string) => void;
  questoesDaAula?: (aula: string) => number;
}

/** Botões para o mapa, as questões e a aula do curso que tratam do mesmo assunto. */
function Ligacoes({ aula, onAbrirMapa, onAbrirAula, onQuestoes, questoesDaAula }: LigacoesProps) {
  const botaoAula = useContext(RotuloAula);
  const achada = AULAS.get(aula);
  const grupo = achada?.grupo ?? aula.replace(/-\d+$/, "");
  const questoes = questoesDaAula ? questoesDaAula(aula) : 1;
  return (
    <div className="prf-mapa-acoes prf-livro-ligacoes">
      {!SEM_MAPA.has(aula) && (
        <button className="botao prf-mapa-botao" data-livro-mapa onClick={() => onAbrirMapa(aula)}>
          <Emoji e="🧠" /> Mapa da aula
        </button>
      )}
      {questoes > 0 && (
        <button className="botao prf-mapa-botao" data-livro-questoes onClick={() => onQuestoes(aula)}>
          <Emoji e="🎯" /> {questoesDaAula ? `Questões da aula · ${questoes}` : "Questões da aula"}
        </button>
      )}
      <button className="botao prf-mapa-botao" data-livro-aula onClick={() => onAbrirAula(aula, grupo)}>
        <Emoji e={botaoAula.emoji} /> {botaoAula.texto}
      </button>
      {achada && (
        <p className="prf-livro-aula">
          Aula do curso: <TextoEmoji texto={nomeAula(achada.info)} />
        </p>
      )}
    </div>
  );
}

interface TelaResolucaoProps {
  res: ResolucaoContran;
  posicao: number;
  progresso: ProgressoLivro;
  onProgresso: (p: ProgressoLivro) => void;
  onTela: (t: TelaLivro) => void;
  onAbrirMapa: (aula: string) => void;
  onAbrirAula: (aula: string, grupo: string) => void;
  onQuestoes: (aula: string) => void;
  questoesDaAula?: (aula: string) => number;
}

/** Uma resolução do CONTRAN: mapa, do que ela trata, os trechos principais (texto oficial) e o link do gov.br. */
function TelaResolucao(props: TelaResolucaoProps) {
  const { res, posicao, progresso, onProgresso, onTela } = props;
  const anterior = RESOLUCOES[posicao - 1];
  const proximo = RESOLUCOES[posicao + 1];
  const lidoEm = progresso.lidos[res.id];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  useSetas(anterior?.id, proximo?.id, "resolucao", undefined, onTela);

  return (
    <article className="prf-mapa-tela prf-livro-tela" data-livro-tela={res.id}>
      <div className="prf-mapa-topo">
        <button className="botao prf-mapa-botao" onClick={() => onTela({ tipo: "inicio", livro: "ctb", secao: "resolucoes" })}>
          ← Resoluções
        </button>
        <span className="prf-mapa-posicao">
          {posicao + 1} de {RESOLUCOES.length}
        </span>
      </div>

      <PosterMapa
        mapa={res.mapa}
        kickerEmoji="⚖️"
        kicker="Livro do CTB · Resoluções do CONTRAN"
        memoria={progresso.memoria}
        onModo={(ligado) => onProgresso(salvarModoMemoria(ligado))}
      />

      <Ligacoes
        aula={res.aula}
        onAbrirMapa={props.onAbrirMapa}
        onAbrirAula={props.onAbrirAula}
        onQuestoes={props.onQuestoes}
        questoesDaAula={props.questoesDaAula}
      />

      <section className="prf-livro-lei prf-livro-sobre" aria-labelledby="prf-livro-sobre-titulo" data-livro-sobre>
        <header className="prf-livro-lei-topo">
          <h2 id="prf-livro-sobre-titulo" className="prf-livro-lei-titulo">
            <span className="prf-livro-lei-numero">Resolução Contran nº {res.numero}</span>
            {res.tema}
          </h2>
          <p className="prf-livro-sobre-resumo">{res.resumo}</p>
          <dl className="prf-livro-fatos">
            <div>
              <dt>Data</dt>
              <dd>{res.data}</dd>
            </div>
            {res.revogou && (
              <div>
                <dt>Revogou</dt>
                <dd>{res.revogou}</dd>
              </div>
            )}
            {res.alteracoes && (
              <div>
                <dt>Mudanças</dt>
                <dd>{res.alteracoes}</dd>
              </div>
            )}
          </dl>
          {res.mapaDaAula && (
            <p className="prf-livro-legenda">
              Esta resolução já é o assunto de uma aula do curso: o mapa acima é o mesmo da aba Mapas.
            </p>
          )}
          <a className="botao prf-mapa-botao prf-livro-govbr" href={res.link} target="_blank" rel="noopener noreferrer" data-livro-govbr>
            Ler a resolução inteira no gov.br ↗
          </a>
        </header>

        {res.pontos.length > 0 && (
          <div className="prf-livro-texto" data-livro-trechos>
            <h3 className="prf-livro-secao">Trechos principais do texto oficial</h3>
            <p className="prf-livro-legenda">Cópia do texto da resolução; […] marca um corte.</p>
            {res.pontos.map((p) => (
              <section key={p.r} className="prf-livro-art">
                <p className="prf-livro-parte prf-livro-caput">
                  <strong className="prf-livro-rotulo-art">{p.r}</strong> {p.t}
                </p>
              </section>
            ))}
          </div>
        )}
      </section>

      <div className="prf-mapa-acoes">
        <button
          className={`botao prf-mapa-botao ${lidoEm ? "prf-mapa-feito" : "botao-ouro"}`}
          aria-pressed={Boolean(lidoEm)}
          data-livro-lido
          onClick={() => onProgresso(alternarLido(res.id))}
        >
          {lidoEm ? "✓ Lida · desmarcar" : "✓ Li esta resolução"}
        </button>
      </div>

      <nav className="prf-mapa-nav" aria-label="Outras resoluções">
        <button
          className="botao prf-mapa-botao"
          disabled={!anterior}
          onClick={() => anterior && onTela({ tipo: "resolucao", id: anterior.id })}
        >
          ← Anterior
        </button>
        <button
          className={`botao prf-mapa-botao ${lidoEm && proximo ? "botao-ouro" : ""}`}
          disabled={!proximo}
          onClick={() => proximo && onTela({ tipo: "resolucao", id: proximo.id })}
        >
          Próxima →
        </button>
      </nav>
    </article>
  );
}

function Notas({ n }: { n?: string[] }) {
  if (!n?.length) return null;
  return <span className="prf-livro-nota">({n.join("; ")})</span>;
}

/** Separador entre o rótulo e o texto, como na lei: "I – texto", "Infração – grave", "a) texto", "§ 1º texto". */
const separador = (p: ParteArtigo) => (p.k === "inc" || p.k === "pena" ? " – " : " ");

function Parte({ parte, rotuloArt, notas }: { parte: ParteArtigo; rotuloArt?: string; notas: boolean }) {
  const fora = parte.rev || parte.vet;
  const ano = anoNovo(parte.n);
  const corpo = parte.t || (parte.rev ? "(Revogado)" : "");
  return (
    <p className={`prf-livro-parte prf-livro-${parte.k} ${fora ? "prf-livro-fora" : ""}`}>
      {rotuloArt && <strong className="prf-livro-rotulo-art">{rotuloArt}</strong>}
      {rotuloArt && " "}
      {parte.r && (
        <>
          <strong className="prf-livro-rotulo">{parte.r}</strong>
          {separador(parte)}
        </>
      )}
      {corpo}
      {ano && (
        <>
          {" "}
          <ChipNovo ano={ano} />
        </>
      )}
      {notas && (
        <>
          {" "}
          <Notas n={parte.n} />
        </>
      )}
    </p>
  );
}

/** Um item da lei (artigo, termo, seção). Exportado para a janela do artigo citado na explicação (LeiNoTexto, 28/12/26). */
export function ItemLei({ item, notas, destaque }: { item: ItemCapitulo; notas: boolean; destaque: string | null }) {
  if (item.k === "secao") return <h3 className="prf-livro-secao">{item.t}</h3>;
  if (item.k === "txt") return <p className="prf-livro-intro">{item.t}</p>;

  if (item.k === "termo") {
    const ancora = ancoraDoTermo(item.r);
    const ano = anoNovo(item.n);
    return (
      <div
        id={`ctb-${ancora}`}
        className={`prf-livro-termo ${item.rev ? "prf-livro-fora" : ""} ${destaque === ancora ? "prf-livro-destaque" : ""}`}
      >
        <strong className="prf-livro-rotulo">{item.r}</strong> – {item.t || "(Revogado)"}
        {ano && (
          <>
            {" "}
            <ChipNovo ano={ano} />
          </>
        )}
        {notas && (
          <>
            {" "}
            <Notas n={item.n} />
          </>
        )}
      </div>
    );
  }

  // Artigo inteiro revogado ou vetado: uma linha só, apagada.
  const todoFora = item.p.every((p) => p.rev || p.vet);
  const partes = todoFora ? item.p.slice(0, 1) : item.p;
  // As linhas de pena (Infração, Penalidade, Medida administrativa) seguidas vão juntas num quadro.
  const blocos: { pena: boolean; partes: { parte: ParteArtigo; i: number }[] }[] = [];
  partes.forEach((parte, i) => {
    const pena = parte.k === "pena";
    const ultimo = blocos[blocos.length - 1];
    if (ultimo && ultimo.pena && pena) ultimo.partes.push({ parte, i });
    else blocos.push({ pena, partes: [{ parte, i }] });
  });

  return (
    <section
      id={`ctb-${item.id}`}
      className={`prf-livro-art ${todoFora ? "prf-livro-art-fora" : ""} ${destaque === item.id ? "prf-livro-destaque" : ""}`}
    >
      {/* O nome do crime (no Código Penal) vem acima do artigo, como na lei. */}
      {item.epi && !todoFora && <p className="prf-livro-parte prf-livro-epi">{item.epi}</p>}
      {blocos.map((b, k) => {
        const linhas = b.partes.map(({ parte, i }) => (
          <Parte key={i} parte={parte} rotuloArt={i === 0 ? item.r : undefined} notas={notas} />
        ));
        return b.pena ? (
          <div key={k} className="prf-livro-penas">
            {linhas}
          </div>
        ) : (
          <Fragment key={k}>{linhas}</Fragment>
        );
      })}
    </section>
  );
}

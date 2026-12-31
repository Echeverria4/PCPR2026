import { useEffect, useState } from "react";
import armasNacionais from "../assets/armas-nacionais.png";
import bbLogo from "../assets/bb-logo.png";
import inssLogo from "../assets/inss-logo.png";
import msBrasao from "../assets/ms-brasao.png";
import paranaBrasao from "../assets/parana-brasao.png";
import pcamBrasao from "../assets/pcam-brasao.png";
import pfBrasao from "../assets/pf-brasao.png";
import ppfBrasao from "../assets/ppf-brasao.png";
import prfBrasao from "../assets/prf-brasao.png";
import receitaLogo from "../assets/receita-logo.png";
import { Emoji } from "../icones/Emoji";
import {
  BLOCOS,
  FASES,
  RADAR,
  RADAR_OCULTOS,
  RADAR_ATUALIZADO,
  RADAR_CONFERIDO,
  linkNoticias,
  textoConferido,
  type CargoRadar,
  type MateriaRadar,
  type ConcursoRadar,
  type Noticia,
} from "./radar";

/*
 * Radar de concursos (pedido de 26/12/26), única coisa na aba Concursos 2027: os concursos acompanhados, em blocos de
 * prioridade, com a situação e as notícias de cada um. Os dados ficam em radar.json, que a revisão diária atualiza
 * sozinha; as manchetes "Na imprensa agora" vêm ao vivo de /api/noticias.
 */

/**
 * Brasão de cada instituição (Wikimedia Commons, domínio público ou CC0). Sem emblema próprio achado: a PPPR usa o
 * brasão do Paraná, a PPMS o de Mato Grosso do Sul, a Polícia Científica e os órgãos do Paraná (TJ, MP, DPE, TCE e Fazenda) o do Paraná e o TRT e o TRF as Armas Nacionais (como a Justiça da União).
 */
const BRASAO: Record<string, string> = {
  pppr: paranaBrasao,
  prf: prfBrasao,
  ppms: msBrasao,
  ppf: ppfBrasao,
  pf: pfBrasao,
  trtpr: armasNacionais,
  trf4: armasNacionais,
  inss: inssLogo,
  bb: bbLogo,
  prfadm: prfBrasao,
  pfadm: pfBrasao,
  pcam: pcamBrasao,
  pcipr: paranaBrasao,
  receita: receitaLogo,
  tjpr: paranaBrasao,
  mppr: paranaBrasao,
  dpepr: paranaBrasao,
  tcepr: paranaBrasao,
  sefazpr: paranaBrasao,
};

/** Manchete vinda de /api/noticias: título, site, data (ISO) e link. */
interface Manchete {
  t: string;
  s: string;
  d: string;
  u: string;
}

const DIA = 86_400_000;

function normaliza(s: string): string {
  return ` ${s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `;
}

/** A manchete fala deste concurso? Marca = palavra inteira; "exige" = pedaço de palavra. */
function eDoConcurso(c: ConcursoRadar, titulo: string): boolean {
  const n = normaliza(titulo);
  if (!c.marcas.some((m) => n.includes(normaliza(m)))) return false;
  return !c.exige || c.exige.some((e) => n.includes(e));
}

/** Busca as manchetes de todos os concursos numa chamada só; se falhar (sem internet, prévia local), fica sem. */
function useManchetes(): Record<string, Manchete[]> | null {
  const [dados, setDados] = useState<Record<string, Manchete[]> | null>(null);
  useEffect(() => {
    const ctl = new AbortController();
    const buscas = [...new Set(RADAR.map((c) => c.busca))];
    const qs = buscas.map((b) => `q=${encodeURIComponent(b)}`).join("&");
    fetch(`/api/noticias?${qs}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { itens?: Record<string, Manchete[]> } | null) => {
        if (j && j.itens && typeof j.itens === "object") setDados(j.itens);
      })
      .catch(() => undefined);
    return () => ctl.abort();
  }, []);
  return dados;
}

function manchetesDe(c: ConcursoRadar, todas: Record<string, Manchete[]> | null, max: number): Manchete[] {
  if (!todas) return [];
  const jaTem = new Set(c.noticias.map((n) => normaliza(n.texto)));
  return (todas[c.busca] ?? []).filter((m) => eDoConcurso(c, m.t) && !jaTem.has(normaliza(m.t))).slice(0, max);
}

function mudouHaPouco(c: ConcursoRadar): boolean {
  if (!c.mudou) return false;
  const t = Date.parse(`${c.mudou}T12:00:00`);
  return Number.isFinite(t) && Date.now() - t < 7 * DIA;
}

export default function RadarConcursos() {
  const manchetes = useManchetes();
  const conferido = textoConferido(RADAR_CONFERIDO);
  const mudanca = textoConferido(RADAR_ATUALIZADO) ?? RADAR_ATUALIZADO;
  return (
    <>
      <section className="cx-card rd-topo">
        <h2 className="cx-card-titulo">
          <Emoji e="📡" /> Radar de concursos
        </h2>
        <p>
          {RADAR.length} concursos acompanhados. O sistema confere as notícias todo dia e atualiza sozinho quando algo
          muda. Para incluir ou tirar um concurso, é só pedir no chat.
        </p>
        <p className="rd-conferido">
          {conferido && (
            <>
              <Emoji e="✅" /> Última conferência: <b>{conferido}</b> ·{" "}
            </>
          )}
          Última mudança: <b>{mudanca}</b>
        </p>
        {RADAR_OCULTOS.length > 0 && (
          <p className="rd-ocultos">
            <Emoji e="📅" /> Escondidos até sair concurso novo: {RADAR_OCULTOS.map((c) => c.curto).join(", ")}. O
            sistema continua conferindo e o cartão volta sozinho.
          </p>
        )}
      </section>

      {BLOCOS.map((b) => {
        const lista = RADAR.filter((c) => c.bloco === b.id);
        if (lista.length === 0) return null;
        const destaque = b.id === "agora";
        return (
          <section key={b.id} className="rd-bloco" aria-labelledby={`rd-${b.id}`}>
            <h2 id={`rd-${b.id}`} className="cq-subtitulo">
              <Emoji e={b.icone} /> {b.titulo}
            </h2>
            <p className="cq-texto-fraco">{b.texto}</p>
            <div className={destaque ? "cq-concursos rd-dois" : "cq-concursos"}>
              {lista.map((c) => (
                <Cartao key={c.id} c={c} destaque={destaque} manchetes={manchetesDe(c, manchetes, destaque ? 3 : 2)} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

function Cartao({ c, destaque, manchetes }: { c: ConcursoRadar; destaque: boolean; manchetes: Manchete[] }) {
  const fase = FASES[c.fase];
  const brasao = BRASAO[c.id];
  const [primeira, ...resto] = c.noticias;
  const extra = (
    <>
      {c.detalhes && c.detalhes.length > 0 && (
        <ul className="rd-detalhes">
          {c.detalhes.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
      <p className="rd-prf">
        <strong>Pela PRF 2:</strong> {c.prf}
      </p>
    </>
  );
  const imprensa = manchetes.length > 0 && <NaImprensa lista={manchetes} />;
  return (
    <section className={destaque ? "cq-concurso rd-cartao rd-destaque" : "cq-concurso rd-cartao"}>
      <div className="rd-cabeca">
        {brasao && <img className="rd-brasao" src={brasao} alt="" aria-hidden="true" loading="lazy" />}
        <div className="rd-cabeca-texto">
          <h3>
            <span className="cq-sigla">{c.curto}</span> {c.nome}
            {mudouHaPouco(c) && <span className="rd-novo">Novo</span>}
          </h3>
          <p className="rd-fase">
            <Emoji e={fase.icone} /> {fase.rotulo}
          </p>
        </div>
      </div>
      <p className="cq-previsao">{c.previsao}</p>
      <p className="rd-situacao">{c.situacao}</p>
      {c.cargos && c.cargos.length > 0 && <Cargos lista={c.cargos} nota={c.cargosNota} />}
      {c.materias && c.materias.length > 0 && <Materias grupos={c.materias} nota={c.materiasNota} />}
      {destaque ? (
        <>
          <Noticias lista={c.noticias} />
          {imprensa}
          {extra}
        </>
      ) : (
        <>
          {primeira && <Noticias lista={[primeira]} />}
          {imprensa}
          <details className="rd-mais">
            <summary>
              Mais sobre o concurso
              {resto.length > 0 && ` · +${resto.length} ${resto.length === 1 ? "notícia" : "notícias"}`}
            </summary>
            {resto.length > 0 && <Noticias lista={resto} />}
            {extra}
          </details>
        </>
      )}
      <p className="cq-acoes rd-acoes">
        <a className="cx-link" href={linkNoticias(c)} target="_blank" rel="noopener noreferrer">
          Buscar notícias novas ↗
        </a>
      </p>
    </section>
  );
}

/** Botão que abre os cargos do concurso com o salário inicial, as vagas e o requisito de cada um. */
function Cargos({ lista, nota }: { lista: CargoRadar[]; nota?: string }) {
  return (
    <details className="rd-cargos">
      <summary>
        <Emoji e="💼" /> Cargos e salários
        <span className="rd-cargos-qtd">
          {lista.length} {lista.length === 1 ? "cargo" : "cargos"}
        </span>
      </summary>
      <ul className="rd-cargos-lista">
        {lista.map((g) => (
          <li key={g.cargo}>
            <span className="rd-cargo-nome">{g.cargo}</span>
            <span className="rd-cargo-sal">{g.salario}</span>
            {(g.vagas || g.obs) && (
              <span className="rd-cargo-obs">
                {g.vagas && <strong>Vagas: {g.vagas}</strong>}
                {g.vagas && g.obs && " · "}
                {g.obs}
              </span>
            )}
          </li>
        ))}
      </ul>
      {nota && <p className="rd-cargos-nota">{nota}</p>}
    </details>
  );
}

/** Quantas matérias diferentes a prova objetiva tem (sem repetir as que aparecem em mais de um cargo). */
function contarMaterias(grupos: MateriaRadar[]): number {
  const nomes = new Set<string>();
  for (const g of grupos) {
    if (g.extra) continue;
    for (const item of g.itens) nomes.add(item.replace(/\s*\([^)]*\)\s*$/, "").toLowerCase());
  }
  return nomes.size;
}

/** Botão que abre as matérias da prova do último edital, grupo por grupo. */
function Materias({ grupos, nota }: { grupos: MateriaRadar[]; nota?: string }) {
  const qtd = contarMaterias(grupos);
  return (
    <details className="rd-cargos rd-materias">
      <summary>
        <Emoji e="📚" /> Matérias da prova
        <span className="rd-cargos-qtd">
          {qtd} {qtd === 1 ? "matéria" : "matérias"}
        </span>
      </summary>
      <div className="rd-materias-grupos">
        {grupos.map((g) => (
          <section key={g.grupo} className={g.extra ? "rd-materias-grupo rd-materias-extra" : "rd-materias-grupo"}>
            <h4>{g.grupo}</h4>
            <ul className="rd-materias-itens">
              {g.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      {nota && <p className="rd-cargos-nota">{nota}</p>}
    </details>
  );
}

function Noticias({ lista }: { lista: Noticia[] }) {
  return (
    <ul className="rd-noticias">
      {lista.map((n) => (
        <li key={n.url + n.texto}>
          <Emoji e="📰" />{" "}
          {n.quando && <span className="rd-quando">{n.quando} · </span>}
          {n.texto}{" "}
          <a href={n.url} target="_blank" rel="noopener noreferrer" className="rd-fonte">
            {n.fonte} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Manchetes ao vivo da imprensa (só o título e o site; o texto é de quem publicou). */
function NaImprensa({ lista }: { lista: Manchete[] }) {
  return (
    <div className="rd-imprensa">
      <p className="rd-imprensa-titulo">
        <Emoji e="📢" /> Na imprensa agora
      </p>
      <ul className="rd-noticias">
        {lista.map((m) => {
          const t = Date.parse(m.d);
          const data = Number.isFinite(t)
            ? new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })
            : "";
          const recente = Number.isFinite(t) && Date.now() - t < 3 * DIA;
          return (
            <li key={m.u}>
              {recente && <span className="rd-novo rd-novo-p">novo</span>}
              {data && <span className="rd-quando">{data} · </span>}
              <a href={m.u} target="_blank" rel="noopener noreferrer" className="rd-manchete">
                {m.t}
              </a>{" "}
              <span className="rd-site">{m.s}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

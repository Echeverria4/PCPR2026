import { Emoji } from "../icones/Emoji";
import { BLOCOS, FASES, RADAR, RADAR_ATUALIZADO, linkNoticias, type ConcursoRadar, type Noticia } from "./radar";

/*
 * Radar de concursos (pedido de 26/12/26), no topo da aba Concursos 2027: os concursos acompanhados, em blocos de
 * prioridade, com a situação e as notícias de cada um. Os dados ficam em radar.ts; o botão de cada cartão abre a
 * busca de notícias novas fora do app.
 */

export default function RadarConcursos({ onQuadro }: { onQuadro: () => void }) {
  return (
    <>
      <section className="cx-card rd-topo">
        <h2 className="cx-card-titulo">
          <Emoji e="📡" /> Radar de concursos
        </h2>
        <p>
          {RADAR.length} concursos acompanhados, com notícias atualizadas em {RADAR_ATUALIZADO}. Para incluir, tirar ou
          atualizar um concurso, é só pedir no chat.
        </p>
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
                <Cartao key={c.id} c={c} destaque={destaque} onQuadro={onQuadro} />
              ))}
            </div>
          </section>
        );
      })}
    </>
  );
}

function Cartao({ c, destaque, onQuadro }: { c: ConcursoRadar; destaque: boolean; onQuadro: () => void }) {
  const fase = FASES[c.fase];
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
  return (
    <section className={destaque ? "cq-concurso rd-cartao rd-destaque" : "cq-concurso rd-cartao"}>
      <h3>
        <span className="cq-sigla">{c.curto}</span> {c.nome}
      </h3>
      <p className="rd-fase">
        <Emoji e={fase.icone} /> {fase.rotulo}
      </p>
      <p className="cq-previsao">{c.previsao}</p>
      <p className="rd-situacao">{c.situacao}</p>
      {destaque ? (
        <>
          <Noticias lista={c.noticias} />
          {extra}
        </>
      ) : (
        <>
          {primeira && <Noticias lista={[primeira]} />}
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
        {c.quadro && (
          <button type="button" className="cx-link" onClick={onQuadro}>
            Matérias em comum ↓
          </button>
        )}
      </p>
    </section>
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

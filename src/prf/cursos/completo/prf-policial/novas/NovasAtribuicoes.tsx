import { useEffect } from "react";
import { Emoji } from "../../../../../icones/Emoji";
import { ResumoRapido } from "../../../../aulas/AulasCurso";
import type { PropsNovas } from "../../tipos";
import { TEMAS_REFORCADOS } from "../temas";
import { AULA_NOVAS, IDEIA_NOVAS, PARTES, TROCAS_NOVAS, type ParteNova } from "./conteudo";
import { LEIS } from "./leis";

const plural = (n: number) => `${n} ${n === 1 ? "questão" : "questões"}`;

const VIAS = [
  { id: "rodovias", emoji: "🛣️", nome: "Rodovias", antes: true },
  { id: "ferrovias", emoji: "🚆", nome: "Ferrovias", antes: false },
  { id: "hidrovias", emoji: "🚢", nome: "Hidrovias", antes: false },
];

/** Aba "Novas atribuições": o que a Emenda 142/2026 deu à PRF, com as leis e o treino de cada parte. */
export default function NovasAtribuicoes({ parte, onParte, quantas, onTreinar, onAbrirAula }: PropsNovas) {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [parte]);
  const i = PARTES.findIndex((p) => p.id === parte);
  if (i >= 0)
    return (
      <Parte
        p={PARTES[i]}
        anterior={PARTES[i - 1]}
        proxima={PARTES[i + 1]}
        onParte={onParte}
        quantas={quantas}
        onTreinar={onTreinar}
      />
    );

  const total = quantas(AULA_NOVAS);
  return (
    <div className="prf-novas">
      <h2 className="secao-titulo">Novas atribuições da PRF</h2>
      <p className="conteudo-intro">{IDEIA_NOVAS}</p>

      <section className="prf-novas-vias" aria-label="Antes e agora">
        {VIAS.map((v) => (
          <button key={v.id} type="button" className={`prf-novas-via via-${v.id}`} onClick={() => onParte(v.id)}>
            <span className="prf-novas-via-emoji" aria-hidden="true">
              <Emoji e={v.emoji} />
            </span>
            <span className="prf-novas-via-nome">{v.nome} federais</span>
            <span className={`prf-novas-selo ${v.antes ? "" : "nova"}`}>{v.antes ? "Já era da PRF" : "Novidade"}</span>
            <span className="prf-novas-trilho" aria-hidden="true" />
          </button>
        ))}
      </section>

      {total > 0 && (
        <button type="button" className="botao botao-ouro prf-novas-treino" onClick={() => onTreinar(AULA_NOVAS)}>
          Treinar tudo · {plural(total)} no banco
        </button>
      )}

      <h3 className="secao-titulo prf-novas-sub">Estude por partes</h3>
      <div className="materias-grid">
        {PARTES.map((p, n) => {
          const q = quantas(AULA_NOVAS, p.topicos);
          return (
            <button key={p.id} type="button" className="materia-card" onClick={() => onParte(p.id)}>
              <span className="materia-nome">
                <Emoji e={p.emoji} /> {n + 1}. {p.titulo}
              </span>
              <span className="materia-meta">{p.ideia}</span>
              <span className="materia-meta">
                {p.itens.length} pontos · {p.leis.length} {p.leis.length === 1 ? "lei" : "leis"}
                {q > 0 ? ` · ${plural(q)}` : ""}
              </span>
            </button>
          );
        })}
      </div>

      <h3 className="secao-titulo prf-novas-sub">Frases que a prova pode torcer</h3>
      <p className="conteudo-intro">Leia a frase, pense no que está errado e toque para ver a correção.</p>
      <div className="prf-novas-trocas">
        {TROCAS_NOVAS.map((t) => (
          <details key={t.errada} className="prf-novas-troca">
            <summary>{t.errada}</summary>
            <p>{t.certa}</p>
          </details>
        ))}
      </div>

      <h3 className="secao-titulo prf-novas-sub">Temas com lugar garantido</h3>
      <p className="conteudo-intro">Todo simulado da PRF já separa estes itens. Para caber nos 120, as outras matérias cederam 13 itens da divisão de 2021.</p>
      <div className="prf-novas-temas">
        {TEMAS_REFORCADOS.map((t) => {
          const q = quantas(t.aula);
          return (
            <article key={t.id} className="prf-novas-tema">
              <h4>
                <Emoji e={t.emoji} /> {t.nome}
              </h4>
              <p className="prf-novas-regra">{t.regra}</p>
              <p>{t.explicacao}</p>
              <div className="prf-novas-acoes">
                <button type="button" className="botao" onClick={() => onAbrirAula(t.aula)}>
                  Ver o resumo
                </button>
                {q > 0 && (
                  <button type="button" className="botao botao-ouro" onClick={() => onTreinar(t.aula)}>
                    Treinar · {plural(q)}
                  </button>
                )}
              </div>
              <p className="prf-novas-fontes">
                {t.fontes.map((f) => (
                  <a key={f.link} href={f.link} target="_blank" rel="noopener noreferrer">
                    {f.nome} ↗
                  </a>
                ))}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface PropsParte extends Omit<PropsNovas, "parte" | "onAbrirAula"> {
  p: ParteNova;
  anterior?: ParteNova;
  proxima?: ParteNova;
}

function Parte({ p, anterior, proxima, onParte, quantas, onTreinar }: PropsParte) {
  const q = quantas(AULA_NOVAS, p.topicos);
  return (
    <div className="prf-novas">
      <button type="button" className="botao" onClick={() => onParte(null)}>
        ← Todas as partes
      </button>
      <h2 className="secao-titulo conteudo-materia-titulo">
        <Emoji e={p.emoji} /> {p.titulo}
      </h2>
      <ResumoRapido resumo={{ ideia: p.ideia, itens: p.itens, cuidado: p.cuidado }} />

      {q > 0 && (
        <button
          type="button"
          className="botao botao-ouro prf-novas-treino"
          onClick={() => onTreinar(AULA_NOVAS, p.topicos)}
        >
          Treinar este assunto · {plural(q)}
        </button>
      )}

      <h3 className="secao-titulo prf-novas-sub">A lei como está escrita</h3>
      <div className="prf-novas-leis">
        {p.leis.map((id) => (
          <details key={id} className="prf-resumo-aula prf-novas-lei">
            <summary>{LEIS[id].nome}</summary>
            <div className="prf-novas-lei-texto">
              {LEIS[id].texto.map((t, k) => (
                <p key={k} className={/^(Art\.|CTB)/.test(t) ? "artigo" : /^(§|Parágrafo)/.test(t) ? "paragrafo" : "inciso"}>
                  {t}
                </p>
              ))}
              <a href={LEIS[id].link} target="_blank" rel="noopener noreferrer">
                Abrir a lei inteira no Planalto ↗
              </a>
            </div>
          </details>
        ))}
      </div>

      <nav className="prf-novas-nav" aria-label="Outras partes">
        {anterior ? (
          <button type="button" className="botao" onClick={() => onParte(anterior.id)}>
            ← {anterior.titulo}
          </button>
        ) : (
          <span />
        )}
        {proxima && (
          <button type="button" className="botao" onClick={() => onParte(proxima.id)}>
            {proxima.titulo} →
          </button>
        )}
      </nav>
    </div>
  );
}

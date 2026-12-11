import type { CSSProperties } from "react";
import { Emoji, TextoEmoji } from "../../icones/Emoji";
import type { TelaAulas } from "./AulasCurso";
import { gruposAtuais } from "./catalogo";
import { alternaMaisTarde, useEstudo, type MaisTarde } from "./estudo";
import { corDoGrupo, iconeGrupo, tituloAula } from "./rotulos";
import type { AulaCurso, GrupoCurso } from "./tipos";

/*
 * A aba "Mais tarde" (11/12/26): os vídeos que o aluno não entendeu e guardou para rever, separados por matéria.
 * Guardar conta o vídeo como visto, para o cronograma seguir; aqui ele volta a assistir no dia de revisão.
 */

interface Item {
  id: string;
  nome: string;
  aula: AulaCurso;
  m: MaisTarde;
}

const quando = (ms: number) =>
  new Date(ms).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const nomeDaAula = (a: AulaCurso) => (a.n && a.nome ? `${a.tipo ?? "Aula"} ${a.n}: ${a.nome}` : tituloAula(a));

export default function MaisTardeCurso({ onAbrir }: { onAbrir: (tela: TelaAulas) => void }) {
  const estudo = useEstudo();
  // Na ordem do curso: matéria, aula e vídeo, para rever na sequência em que foi ensinado.
  const materias: { grupo: GrupoCurso; itens: Item[] }[] = [];
  for (const grupo of gruposAtuais()) {
    const itens: Item[] = [];
    for (const aula of grupo.aulas)
      for (const b of aula.blocos) {
        const m = estudo.maisTarde[b.id];
        if (m) itens.push({ id: b.id, nome: b.nome, aula, m });
      }
    if (itens.length > 0) materias.push({ grupo, itens });
  }
  const total = materias.reduce((s, x) => s + x.itens.length, 0);

  return (
    <div className="prf-aulas">
      <div className="prf-aulas-tela">
        <section className="prf-tarde" aria-label="Assistir mais tarde">
          <h2 className="prf-tarde-titulo">
            <TextoEmoji texto="⏰ Assistir mais tarde" />
            {total > 0 && (
              <span className="prf-tarde-conta">
                {total} {total === 1 ? "vídeo" : "vídeos"} em {materias.length}{" "}
                {materias.length === 1 ? "matéria" : "matérias"}
              </span>
            )}
          </h2>
          {total > 0 ? (
            <p className="prf-tarde-dica">
              Os vídeos que ficaram difíceis. O cronograma segue normal; no dia de revisão, assista de novo com calma e,
              quando entender, toque em “Já revi”.
            </p>
          ) : (
            <p className="prf-tarde-dica">
              Nenhum vídeo guardado. Na aula, embaixo do vídeo que ficou difícil, toque em “⏰ Assistir mais tarde”: ele
              conta como visto, o cronograma segue, e o vídeo aparece aqui, na matéria dele.
            </p>
          )}
        </section>

        {materias.map(({ grupo, itens }) => (
          <section
            key={grupo.id}
            className="prf-tarde prf-tarde-materia"
            style={{ "--cor-materia": corDoGrupo(grupo.id) } as CSSProperties}
            aria-label={grupo.nome}
          >
            <h3 className="prf-tarde-titulo">
              <span className="prf-grupo-icone prf-icone-mini" aria-hidden="true">
                <Emoji e={iconeGrupo(grupo.id)} />
              </span>
              {grupo.nome}
              <span className="prf-tarde-conta">
                {itens.length} {itens.length === 1 ? "vídeo" : "vídeos"}
              </span>
            </h3>
            <ul className="prf-tarde-lista">
              {itens.map(({ id, nome, aula, m }) => (
                <li key={id} className="prf-tarde-item">
                  <span className="prf-tarde-sobre">
                    <span className="prf-tarde-aula">{nomeDaAula(aula)}</span>
                    <span className="prf-tarde-nome">{nome}</span>
                    <span className="prf-tarde-quando">guardado em {quando(m.em)}</span>
                  </span>
                  <span className="prf-tarde-acoes">
                    <button
                      type="button"
                      className="botao botao-ouro"
                      onClick={() => onAbrir({ grupo: grupo.id, aula: aula.id, bloco: id })}
                    >
                      ▶ Assistir
                    </button>
                    <button type="button" className="botao" onClick={() => alternaMaisTarde(id, m)}>
                      ✓ Já revi
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

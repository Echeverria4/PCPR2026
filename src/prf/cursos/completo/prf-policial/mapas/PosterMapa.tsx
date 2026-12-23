import { useState, type ReactNode } from "react";
import { Arvore, Estrada, Nota } from "./Poster";
import DiagramaSnt, { MAPAS_COM_DIAGRAMA_SNT } from "./DiagramaSnt";
import FormulasAula from "../../../../aulas/resumos/FormulasAula";
import { Emoji } from "../../../../../icones/Emoji";
import type { Formula } from "../../../../aulas/resumos/tipos";
import type { MapaAula } from "./tipos";

interface PosterMapaProps {
  mapa: MapaAula;
  /** Linha pequena acima do título (matéria e aula, ou capítulo do Livro). */
  kicker: ReactNode;
  kickerEmoji: string;
  /** Texto que aparece ao parar o mouse sobre a linha pequena. */
  kickerTitulo?: string;
  /** Fórmulas da aula (só nas matérias de exatas). */
  formulas?: Formula[];
  memoria: boolean;
  onModo: (ligado: boolean) => void;
}

/**
 * O pôster do mapa mental com os botões Ver tudo / Modo memória.
 * Usado na aba Mapas Mentais e no alto dos capítulos e resoluções do Livro do CTB (23/12/26).
 */
export default function PosterMapa({ mapa, kicker, kickerEmoji, kickerTitulo, formulas, memoria, onModo }: PosterMapaProps) {
  // No modo memória, o que a pessoa já abriu: "r0", "r1"… para os ramos, "f0", "f1"… para as fórmulas, "macete" e "cuidado" para as notas.
  const [abertos, setAbertos] = useState<Set<string>>(() => new Set());

  function alternar(chave: string) {
    setAbertos((atual) => {
      const novo = new Set(atual);
      if (novo.has(chave)) novo.delete(chave);
      else novo.add(chave);
      return novo;
    });
  }

  function trocarModo(ligado: boolean) {
    setAbertos(new Set());
    onModo(ligado);
  }

  const ramosAbertos = mapa.ramos.filter((_, i) => abertos.has(`r${i}`)).length;

  return (
    <>
      <div className="prf-mapa-modos" role="group" aria-label="Como ver o mapa">
        <button className="prf-mapa-modo" aria-pressed={!memoria} onClick={() => trocarModo(false)}>
          <Emoji e="👀" /> Ver tudo
        </button>
        <button className="prf-mapa-modo" aria-pressed={memoria} onClick={() => trocarModo(true)}>
          <Emoji e="🧠" /> Modo memória
        </button>
      </div>
      {memoria && (
        <div className="prf-mapa-dica">
          <p>Tente lembrar o que tem em cada ramo. Depois toque nele para conferir.</p>
          <span className="prf-mapa-abertos" aria-live="polite">
            Ramos abertos: {ramosAbertos} de {mapa.ramos.length}
          </span>
          {abertos.size > 0 && (
            <button className="botao prf-mapa-botao" onClick={() => setAbertos(new Set())}>
              <Emoji e="🔁" /> Esconder de novo
            </button>
          )}
        </div>
      )}

      <div className="prf-mapa-poster">
        <header className="prf-mapa-faixa">
          <div className="prf-mapa-faixa-texto">
            <p className="prf-mapa-faixa-kicker" title={kickerTitulo}>
              <span aria-hidden="true">
                <Emoji e={kickerEmoji} />
              </span>{" "}
              {kicker}
            </p>
            <h2 className="prf-mapa-faixa-titulo">{mapa.centro.titulo}</h2>
            {mapa.centro.sub && <p className="prf-mapa-faixa-sub">{mapa.centro.sub}</p>}
          </div>
          <span className="prf-mapa-faixa-icone" aria-hidden="true">
            <Emoji e={mapa.centro.emoji} />
          </span>
        </header>

        <Arvore mapa={mapa} memoria={memoria} abertos={abertos} onAlternar={alternar} />

        {formulas && (
          <FormulasAula formulas={formulas} nivel={3} memoria={memoria} abertos={abertos} onAlternar={alternar} />
        )}

        {MAPAS_COM_DIAGRAMA_SNT.has(mapa.aula) && (
          <DiagramaSnt memoria={memoria} abertos={abertos} onAlternar={alternar} />
        )}

        <div className="prf-mapa-notas">
          <Nota
            tipo="macete"
            titulo="💡 Macete"
            texto={mapa.macete}
            escondida={memoria && !abertos.has("macete")}
            onAlternar={memoria ? () => alternar("macete") : undefined}
          />
          <Nota
            tipo="cuidado"
            titulo="⚠️ Pegadinha"
            texto={mapa.cuidado}
            escondida={memoria && !abertos.has("cuidado")}
            onAlternar={memoria ? () => alternar("cuidado") : undefined}
          />
        </div>

        <Estrada />
      </div>
    </>
  );
}

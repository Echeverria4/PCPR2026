import { Emoji } from "../../../../../icones/Emoji";
import { mudancasDaQuestao } from "./radarLeis";
import "./leiNoTexto.css";

/** Aviso na explicação de questão que cita um artigo que mudou e ainda não foi conferida pela fila (radar de leis). */
export default function AvisoLei({ id }: { id: string }) {
  const ms = mudancasDaQuestao(id);
  if (!ms.length) return null;
  return (
    <div className="lei-aviso" role="note" data-aviso-lei>
      <Emoji e="⚠️" />{" "}
      <span>
        <strong>A lei mudou depois desta questão.</strong>{" "}
        {ms.map((m, i) => (
          <span key={m.id}>
            {i > 0 && "; "}
            <a href={m.url} target="_blank" rel="noreferrer">
              {m.norma}
            </a>
            , de {m.data}
          </span>
        ))}
        . A correção já está na fila; até lá, confira o texto novo antes de confiar no gabarito.
      </span>
    </div>
  );
}

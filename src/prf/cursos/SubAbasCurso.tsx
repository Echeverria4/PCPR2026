import { TextoEmoji } from "../../icones/Emoji";
import type { AbaCurso } from "./LayoutCurso";

/**
 * Seletor no topo de uma aba que junta outras (pedido de 28/12/26, "vamos economizar espaço"):
 * Semana + Cronograma, e Resumos + Mapas mentais + Cartões de lei. Cada parte continua sendo uma tela própria.
 */
export default function SubAbasCurso({
  itens,
  ativa,
  onTrocar,
}: {
  itens: { id: AbaCurso; rotulo: string }[];
  ativa: AbaCurso;
  onTrocar: (aba: AbaCurso) => void;
}) {
  if (itens.length < 2) return null;
  return (
    <div className="prf-subabas" role="tablist">
      {itens.map((i) => (
        <button
          key={i.id}
          type="button"
          role="tab"
          aria-selected={i.id === ativa}
          className={i.id === ativa ? "ativa" : undefined}
          onClick={() => onTrocar(i.id)}
        >
          <TextoEmoji texto={i.rotulo} />
        </button>
      ))}
    </div>
  );
}

import { Fragment, lazy, Suspense, useMemo, useState } from "react";
import { acharCitacoes, type Citacao } from "./citacoes";
import "./leiNoTexto.css";

/** A janela só baixa no primeiro toque num artigo (ela traz o texto da lei). */
const ArtigoJanela = lazy(() => import("./ArtigoJanela"));

interface Props {
  texto: string;
  /** Matéria da questão: dá a lei do "art. N" sem nome de lei (Trânsito → CTB…). */
  materia?: string;
  /** Enunciado da questão: se ele fala de outra norma, o "art. N" solto fica sem link. */
  contexto?: string;
}

/**
 * Texto de explicação com os artigos citados virando link (28/12/26): o toque abre o artigo numa janela por cima da
 * questão, sem sair do treino, e de lá dá para abrir o Livro da lei em outra aba.
 */
export default function LeiNoTexto({ texto, materia, contexto }: Props) {
  const pedacos = useMemo(() => acharCitacoes(texto, materia, contexto), [texto, materia, contexto]);
  const [aberta, setAberta] = useState<Citacao | null>(null);
  if (pedacos.length === 1 && typeof pedacos[0] === "string") return <>{texto}</>;
  return (
    <>
      {pedacos.map((p, i) =>
        typeof p === "string" ? (
          <Fragment key={i}>{p}</Fragment>
        ) : (
          <button
            key={i}
            type="button"
            className="lei-link"
            title={`Ver o ${p.rotulo} no Livro da lei`}
            onClick={(e) => {
              e.stopPropagation();
              setAberta(p);
            }}
          >
            {p.texto}
          </button>
        ),
      )}
      {aberta && (
        <Suspense fallback={null}>
          <ArtigoJanela citacao={aberta} onFechar={() => setAberta(null)} />
        </Suspense>
      )}
    </>
  );
}

import { useEffect, useState, type CSSProperties } from "react";
import { ResumoRapido, type TelaAulas } from "../../aulas/AulasCurso";
import type { ResumoAula } from "../../aulas/resumos/tipos";
import { nomeAula } from "../../aulas/rotulos";
import type { GrupoCurso } from "../../aulas/tipos";

interface ResumosCursoProps {
  /** As matérias com aulas de estudo, na ordem do curso. */
  materias: GrupoCurso[];
  resumos: Record<string, ResumoAula>;
  /** Sem ele, o resumo não mostra o botão da aula (curso cujas aulas em vídeo são outras). */
  onAbrirAula?: (tela: TelaAulas) => void;
  /** Matéria e resumo abertos ao entrar na aba (vindo dos mapas, do livro ou de um módulo). */
  foco?: TelaAulas;
  /** Questões de fixação da aula, para o curso que não as mostra na aba Aulas. */
  questoes?: { quantas: (aula: string) => number; onFixar: (aula: string) => void };
}

/** A aba Resumos: os mesmos resumos do fim das aulas, por matéria, para revisar sem abrir aula por aula. */
export default function ResumosCurso({ materias, resumos, onAbrirAula, foco, questoes }: ResumosCursoProps) {
  const [aberta, setAberta] = useState<string | null>(foco?.grupo ?? null);
  const materia = materias.find((m) => m.id === aberta);

  // O resumo pedido já vem aberto; a rolagem espera a troca de aba subir a página.
  useEffect(() => {
    if (!foco?.aula) return;
    const t = window.setTimeout(
      () => document.getElementById(`resumo-${foco.aula}`)?.scrollIntoView({ block: "start" }),
      50,
    );
    return () => window.clearTimeout(t);
  }, [foco]);

  if (!materia) {
    return (
      <>
        <h2 className="secao-titulo">Resumos por matéria</h2>
        <p className="conteudo-intro">
          Um resumo curto de cada aula, escrito para este app. Use para revisar antes ou entre as sessões de treino.
        </p>
        <div className="materias-grid">
          {materias.map((m) => {
            const qtd = m.aulas.filter((a) => resumos[a.id]).length;
            return (
              <button
                key={m.id}
                className="materia-card"
                style={{ "--cor-materia": m.cor } as CSSProperties}
                onClick={() => setAberta(m.id)}
                disabled={qtd === 0}
              >
                <div className="materia-nome">{m.nome}</div>
                <div className="materia-meta">
                  <span>{m.aulas.length} aulas</span>
                  <span>{qtd > 0 ? `${qtd} resumos` : "em preparação"}</span>
                </div>
              </button>
            );
          })}
        </div>
      </>
    );
  }

  const comResumo = materia.aulas.filter((a) => resumos[a.id]);
  return (
    <>
      <button className="botao" onClick={() => setAberta(null)}>
        ← Matérias
      </button>
      <h2 className="secao-titulo conteudo-materia-titulo" style={{ "--cor-materia": materia.cor } as CSSProperties}>
        {materia.nome}
      </h2>
      <div className="prf-resumos-lista">
        {comResumo.map((a) => (
          <details key={a.id} id={`resumo-${a.id}`} className="prf-resumo-aula" open={a.id === foco?.aula || undefined}>
            <summary>{nomeAula(a)}</summary>
            <ResumoRapido resumo={resumos[a.id]} />
            {onAbrirAula && (
              <button className="botao" onClick={() => onAbrirAula({ grupo: materia.id, aula: a.id })}>
                Abrir a aula
              </button>
            )}
            {questoes && questoes.quantas(a.id) > 0 && (
              <button className="botao botao-ouro" onClick={() => questoes.onFixar(a.id)}>
                Questões desta aula ({questoes.quantas(a.id)})
              </button>
            )}
          </details>
        ))}
      </div>
    </>
  );
}

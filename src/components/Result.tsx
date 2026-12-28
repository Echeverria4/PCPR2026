import { SUBJECT_MAP } from "../data/subjects";
import type { QuizSessionResult, SubjectId } from "../lib/types";

interface ResultProps<M extends string> {
  resultado: QuizSessionResult<M>;
  onVoltarHome: () => void;
  onRevisarErros: () => void;
  /** Nome de cada matéria do curso (sem isso, as da PCPR). */
  nomes?: Record<M, string>;
  /** Quantas destas você já tinha respondido antes (ficaram fora da contagem e do percentual geral). */
  repetidas?: number;
  /** Formato Cebraspe: mostra a nota líquida (certas − erradas) e as em branco. */
  cebraspe?: boolean;
}

export default function Result<M extends string = SubjectId>({
  resultado,
  onVoltarHome,
  onRevisarErros,
  nomes,
  repetidas = 0,
  cebraspe = false,
}: ResultProps<M>) {
  const percentual = resultado.total > 0 ? Math.round((resultado.acertos / resultado.total) * 100) : 0;
  const erros = resultado.respostas.filter((r) => !r.acertou).length;
  const emBranco = resultado.emBranco?.length ?? 0;
  const liquida = resultado.acertos - erros;

  const porMateria = new Map<M, { total: number; acertos: number }>();
  for (const r of resultado.respostas) {
    const cur = porMateria.get(r.materia) ?? { total: 0, acertos: 0 };
    cur.total += 1;
    if (r.acertou) cur.acertos += 1;
    porMateria.set(r.materia, cur);
  }

  return (
    <div>
      <div className="resultado-hero">
        {cebraspe ? (
          <>
            <div className="resultado-numero">{liquida}</div>
            <div className="resultado-legenda">
              {Math.abs(liquida) === 1 ? "ponto líquido" : "pontos líquidos"} em {resultado.total + emBranco}{" "}
              {resultado.total + emBranco === 1 ? "item" : "itens"}
            </div>
            <div className="resultado-cebraspe-conta">
              ✓ {resultado.acertos} {resultado.acertos === 1 ? "certa" : "certas"} − ✗ {erros}{" "}
              {erros === 1 ? "errada" : "erradas"} = {liquida} · ○ {emBranco} em branco
            </div>
            <div className="resultado-legenda">
              Como na prova: cada errada anula uma certa; em branco vale zero.
              {resultado.total > 0 && ` Acerto entre as respondidas: ${percentual}%.`}
            </div>
          </>
        ) : (
          <>
            <div className="resultado-numero">
              {resultado.acertos} / {resultado.total}
            </div>
            <div className="resultado-legenda">
              {percentual}% de acerto nesta sessão · {erros} questão(ões) para revisar
            </div>
          </>
        )}
        {repetidas > 0 && (
          <div className="resultado-repetidas">
            🔁 {repetidas === 1 ? "1 destas você já tinha respondido antes" : `${repetidas} destas você já tinha respondido antes`}:
            {repetidas === 1 ? " ficou fora" : " ficaram fora"} da sua contagem e do seu percentual geral.
          </div>
        )}
      </div>

      <h2 className="secao-titulo">Desempenho por matéria</h2>
      <table className="resultado-tabela">
        <thead>
          <tr>
            <th>Matéria</th>
            <th>Acertos</th>
            <th>Aproveitamento</th>
          </tr>
        </thead>
        <tbody>
          {Array.from(porMateria.entries()).map(([materia, v]) => (
            <tr key={materia}>
              <td>{(nomes ? nomes[materia] : SUBJECT_MAP[materia as SubjectId]?.nome) ?? materia}</td>
              <td>
                {v.acertos} / {v.total}
              </td>
              <td>{Math.round((v.acertos / v.total) * 100)}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="resultado-acoes">
        <button className="botao botao-ouro" onClick={onVoltarHome}>
          Voltar ao início
        </button>
        {erros + emBranco > 0 && (
          <button className="botao" onClick={onRevisarErros}>
            {cebraspe && emBranco > 0
              ? erros > 0
                ? "Revisar erradas e em branco agora"
                : "Revisar as em branco agora"
              : "Revisar questões erradas agora"}
          </button>
        )}
      </div>
    </div>
  );
}

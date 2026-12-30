import { useMemo, useState } from "react";
import type { QuestaoCurso } from "../prf/cursos/completo/tipos";

/**
 * Desempenho por conteúdo (29/12/26): o acerto de cada conteúdo (aula ou tema do banco) dentro de cada matéria, para
 * achar o ponto fraco depois de um intensivo de questões. Conta a 1ª resposta de cada questão, como o resto do curso:
 * refazer uma questão não muda o percentual. Com menos de 5 feitas o conteúdo ainda não é medido.
 */

export interface ConteudoDesempenho {
  aula: string;
  nome: string;
  questoes: QuestaoCurso[];
}

export interface MateriaDesempenho {
  id: string;
  nome: string;
  questoes: QuestaoCurso[];
  conteudos: ConteudoDesempenho[];
}

const MIN_FEITAS = 5;
/** Abaixo disso é ponto fraco (o mesmo corte do quadro Pendente, no Início). */
const FRACO = 70;
const BOM = 85;

type Faixa = "fraco" | "atencao" | "bom" | "poucas" | "nada";

interface Linha {
  aula: string;
  nome: string;
  materia: string;
  total: number;
  feitas: number;
  certas: number;
  pct: number | null;
  faixa: Faixa;
  questoes: QuestaoCurso[];
}

const SELO: Record<Faixa, { icone: string; texto: string }> = {
  fraco: { icone: "✗", texto: "Ponto fraco" },
  atencao: { icone: "!", texto: "Atenção" },
  bom: { icone: "✓", texto: "Bom" },
  poucas: { icone: "•", texto: "Poucas feitas" },
  nada: { icone: "○", texto: "Não começado" },
};

const n = (v: number) => v.toLocaleString("pt-BR");

function faixaDe(feitas: number, pct: number): Faixa {
  if (feitas === 0) return "nada";
  if (feitas < MIN_FEITAS) return "poucas";
  if (pct < FRACO) return "fraco";
  if (pct < BOM) return "atencao";
  return "bom";
}

function contar(questoes: QuestaoCurso[], ultima: Map<string, boolean>) {
  let feitas = 0;
  let certas = 0;
  for (const q of questoes) {
    const u = ultima.get(q.id);
    if (u === undefined) continue;
    feitas++;
    if (u) certas++;
  }
  return { feitas, certas, pct: feitas > 0 ? Math.round((certas / feitas) * 100) : null };
}

/** Medidos do pior para o melhor; depois os com poucas feitas e os nunca feitos, na ordem das aulas. */
function ordenar(linhas: Linha[]): Linha[] {
  const medido = (l: Linha) => l.faixa !== "poucas" && l.faixa !== "nada";
  const medidos = linhas.filter(medido);
  const resto = linhas.filter((l) => !medido(l));
  medidos.sort((a, b) => (a.pct ?? 0) - (b.pct ?? 0) || b.feitas - a.feitas);
  return [...medidos, ...resto];
}

// Matérias abertas: continuam abertas ao voltar de um treino (o painel some enquanto o treino roda).
const abertas = new Set<string>();

function Item({ l, comMateria, onTreinar }: { l: Linha; comMateria?: boolean; onTreinar: (q: QuestaoCurso[]) => void }) {
  const selo = SELO[l.faixa];
  const faltam = l.total - l.feitas;
  const qtd = Math.min(20, l.total);
  return (
    <li className={`cx-desemp-item cx-desemp-${l.faixa}`}>
      <div className="cx-desemp-topo">
        <span className="cx-desemp-nome">
          {comMateria && <span className="cx-desemp-onde">{l.materia}</span>}
          {l.nome}
        </span>
        <span className="cx-desemp-pct">{l.pct === null ? "—" : `${l.pct}%`}</span>
      </div>
      <div className="cx-desemp-trilho" aria-hidden="true">
        {l.pct !== null && <span style={{ width: `${Math.max(l.pct, 2)}%` }} />}
      </div>
      <div className="cx-desemp-base">
        <span className="cx-desemp-selo">
          <span aria-hidden="true">{selo.icone}</span> {selo.texto}
        </span>
        <span className="cx-desemp-conta">
          {l.feitas === 0
            ? `nenhuma feita · ${n(l.total)} no banco`
            : l.faixa === "poucas"
              ? `acertou ${n(l.certas)} de ${n(l.feitas)} · faça mais ${MIN_FEITAS - l.feitas} para medir`
              : `acertou ${n(l.certas)} de ${n(l.feitas)}${faltam > 0 ? ` · ${n(faltam)} ainda não feitas` : " · todas feitas"}`}
        </span>
        <button
          type="button"
          className="botao cx-desemp-treinar"
          onClick={() => onTreinar(l.questoes)}
          aria-label={`Treinar ${qtd} questões de ${l.nome}`}
        >
          Treinar {qtd} →
        </button>
      </div>
    </li>
  );
}

export default function DesempenhoConteudos({
  materias,
  ultima,
  onTreinar,
}: {
  materias: MateriaDesempenho[];
  /** Questão → acertou na 1ª resposta. */
  ultima: Map<string, boolean>;
  onTreinar: (questoes: QuestaoCurso[]) => void;
}) {
  const [, setTrocas] = useState(0);

  const dados = useMemo(
    () =>
      materias.map((m) => {
        const linhas = m.conteudos.map((c): Linha => {
          const { feitas, certas, pct } = contar(c.questoes, ultima);
          return {
            aula: c.aula,
            nome: c.nome,
            materia: m.nome,
            total: c.questoes.length,
            feitas,
            certas,
            pct,
            faixa: faixaDe(feitas, pct ?? 0),
            questoes: c.questoes,
          };
        });
        const geral = contar(m.questoes, ultima);
        return {
          id: m.id,
          nome: m.nome,
          total: m.questoes.length,
          ...geral,
          fracos: linhas.filter((l) => l.faixa === "fraco").length,
          linhas: ordenar(linhas),
        };
      }),
    [materias, ultima],
  );

  const piores = useMemo(
    () =>
      dados
        .flatMap((m) => m.linhas.filter((l) => l.faixa === "fraco"))
        .sort((a, b) => (a.pct ?? 0) - (b.pct ?? 0) || b.feitas - a.feitas)
        .slice(0, 5),
    [dados],
  );

  return (
    <div className="cx-desemp">
      <section className="cx-desemp-piores" aria-labelledby="cx-desemp-piores-titulo">
        <h3 id="cx-desemp-piores-titulo">Os pontos mais fracos agora</h3>
        {piores.length > 0 ? (
          <ul className="cx-desemp-lista">
            {piores.map((l) => (
              <Item key={l.aula} l={l} comMateria onTreinar={onTreinar} />
            ))}
          </ul>
        ) : (
          <p className="cx-desemp-vazio">
            Nenhum conteúdo abaixo de {FRACO}% por enquanto. Um conteúdo só é medido depois de {MIN_FEITAS} questões
            feitas nele.
          </p>
        )}
      </section>

      <h3 className="cx-desemp-titulo">Por matéria</h3>
      <ul className="cx-desemp-materias">
        {dados.map((m) => (
          <li key={m.id}>
            <details
              className="cx-desemp-materia"
              open={abertas.has(m.id)}
              onToggle={(e) => {
                if (e.currentTarget.open) abertas.add(m.id);
                else abertas.delete(m.id);
                setTrocas((t) => t + 1);
              }}
            >
              <summary>
                <span className="cx-desemp-mnome">{m.nome}</span>
                <span className="cx-desemp-pct">{m.pct === null ? "—" : `${m.pct}%`}</span>
                <span className="cx-desemp-trilho" aria-hidden="true">
                  {m.pct !== null && <span style={{ width: `${Math.max(m.pct, 2)}%` }} />}
                </span>
                <span className="cx-desemp-mconta">
                  {m.feitas === 0 ? `nenhuma feita · ${n(m.total)} no banco` : `${n(m.feitas)} de ${n(m.total)} feitas`}
                  {m.fracos > 0 && (
                    <span className="cx-desemp-mfracos">
                      {" "}
                      · {m.fracos} {m.fracos === 1 ? "ponto fraco" : "pontos fracos"}
                    </span>
                  )}
                </span>
              </summary>
              <ul className="cx-desemp-lista">
                {m.linhas.map((l) => (
                  <Item key={l.aula} l={l} onTreinar={onTreinar} />
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ul>

      <p className="cx-desemp-legenda">
        <strong>✗ Ponto fraco</strong>: abaixo de {FRACO}% · <strong>! Atenção</strong>: de {FRACO}% a {BOM - 1}% ·{" "}
        <strong>✓ Bom</strong>: {BOM}% ou mais. Conta a primeira resposta de cada questão, então refazer uma questão
        não muda o percentual; as questões novas, sim. No formato da prova cada errada anula uma certa: {FRACO}% de
        acerto vira {FRACO * 2 - 100}% de nota líquida.
      </p>
    </div>
  );
}

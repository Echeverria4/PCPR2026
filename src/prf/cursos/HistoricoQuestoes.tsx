import { useMemo, useState } from "react";
import type { QuestaoCurso, TentativaCurso } from "./completo/tipos";
import LeiNoTexto from "./completo/prf-policial/livro/LeiNoTexto";
import AvisoLei from "./completo/prf-policial/livro/AvisoLei";

/*
 * Histórico das questões na aba Semana (pedido de 12/12/26): números do período, evolução por dia/semana/mês
 * (acertos e erros, em colunas e em linhas de respondidas × erradas), teia de aranha do acerto por matéria e barras horizontais com o percentual de cada uma.
 */

interface Props {
  tentativas: TentativaCurso[];
  /** Nome de cada matéria das questões, na ordem do curso. */
  nomes: Record<string, string>;
  /** Banco do curso: abre as questões respondidas de cada matéria para revisar. */
  questao?: Map<string, QuestaoCurso>;
  onTreinar?: (materias: string[]) => void;
}

type Periodo = 1 | 7 | 15 | 30 | 0;
export type Grao = "dia" | "semana" | "mes";

const PERIODOS: { n: Periodo; rotulo: string }[] = [
  { n: 1, rotulo: "Hoje" },
  { n: 7, rotulo: "7 dias" },
  { n: 15, rotulo: "15 dias" },
  { n: 30, rotulo: "30 dias" },
  { n: 0, rotulo: "Desde o início" },
];
export const GRAOS: { g: Grao; rotulo: string }[] = [
  { g: "dia", rotulo: "Dia" },
  { g: "semana", rotulo: "Semana" },
  { g: "mes", rotulo: "Mês" },
];

export const DIA = 24 * 60 * 60 * 1000;
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** Siglas da teia, como no painel de estatísticas; sem entrada, a sigla sai do nome. */
const SIGLAS: Record<string, string> = {
  pt: "PORT",
  rlm: "RLM",
  info: "INFO",
  fisica: "FÍS",
  etica: "ÉTICA",
  geopolitica: "GEO",
  espanhol: "ESP",
  ingles: "ING",
  transito: "TRÂN",
  ctb: "CTB",
  "adm-a": "ADM A",
  "adm-b": "ADM B",
  carreira: "CARR",
  con: "CONST",
  penal: "PENAL",
  proc: "PROC",
  especial: "LPE",
  dh: "DH",
  eca: "ECA",
  discursivas: "DISC",
};

function sigla(id: string, nome: string): string {
  if (SIGLAS[id]) return SIGLAS[id];
  const palavras = nome.split(/[\s·-]+/).filter((p) => p.length > 2);
  if (palavras.length > 1) return palavras.map((p) => p[0]).join("").slice(0, 4).toUpperCase();
  return nome.slice(0, 4).toUpperCase();
}

const pct = (parte: number, todo: number) => (todo > 0 ? Math.round((parte / todo) * 100) : 0);
const milhar = (n: number) => n.toLocaleString("pt-BR");
export const meiaNoite = (ms: number) => new Date(ms).setHours(0, 0, 0, 0);

/** Começo do período (dia, segunda-feira ou dia 1) em que cai o instante. */
export function inicioDo(ms: number, g: Grao): number {
  const d = new Date(meiaNoite(ms));
  if (g === "semana") d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  if (g === "mes") d.setDate(1);
  return d.getTime();
}

export function seguinte(ms: number, g: Grao): number {
  const d = new Date(ms);
  if (g === "dia") d.setDate(d.getDate() + 1);
  else if (g === "semana") d.setDate(d.getDate() + 7);
  else d.setMonth(d.getMonth() + 1);
  return d.getTime();
}

export function rotuloDe(ms: number, g: Grao, longo = false): string {
  const d = new Date(ms);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  if (g === "mes") return longo ? `${MESES[d.getMonth()]}/${String(d.getFullYear()).slice(2)}` : `${mm}/${String(d.getFullYear()).slice(2)}`;
  if (g === "semana" && longo) {
    const fim = new Date(ms + 6 * DIA);
    return `semana de ${dd}/${mm} a ${String(fim.getDate()).padStart(2, "0")}/${String(fim.getMonth() + 1).padStart(2, "0")}`;
  }
  return `${dd}/${mm}`;
}

interface Ponto {
  ms: number;
  acertos: number;
  erros: number;
}

interface Linha {
  id: string;
  nome: string;
  sigla: string;
  acertos: number;
  total: number;
}

export default function HistoricoQuestoes({ tentativas, nomes, questao, onTreinar }: Props) {
  const [periodo, setPeriodo] = useState<Periodo>(0);
  const [grao, setGrao] = useState<Grao | null>(null);
  const [foco, setFoco] = useState<number | null>(null);
  const [aberta, setAberta] = useState<string | null>(null);
  const hoje = meiaNoite(Date.now());

  const lista = useMemo(() => {
    const desde = periodo === 0 ? -Infinity : hoje - (periodo - 1) * DIA;
    return tentativas
      .map((t) => ({ t, ms: Date.parse(t.respondidaEm) }))
      .filter(({ ms }) => ms >= desde)
      .sort((a, b) => a.ms - b.ms);
  }, [tentativas, periodo, hoje]);

  const acertos = lista.filter(({ t }) => t.acertou).length;
  const total = lista.length;
  const erros = total - acertos;

  // Agrupamento automático: dia até um mês de histórico, semana até seis meses, depois mês.
  const primeiro = total > 0 ? lista[0].ms : hoje;
  const dias = Math.round((hoje - meiaNoite(primeiro)) / DIA) + 1;
  const g: Grao = grao ?? (periodo !== 0 || dias <= 31 ? "dia" : dias <= 183 ? "semana" : "mes");

  const pontos = useMemo(() => {
    if (total === 0) return [] as Ponto[];
    const comeco = periodo === 0 ? inicioDo(primeiro, g) : inicioDo(hoje - (periodo - 1) * DIA, g);
    const r: Ponto[] = [];
    const indice = new Map<number, Ponto>();
    for (let ms = comeco; ms <= hoje; ms = seguinte(ms, g)) {
      const p = { ms, acertos: 0, erros: 0 };
      r.push(p);
      indice.set(ms, p);
    }
    for (const { t, ms } of lista) {
      const p = indice.get(inicioDo(ms, g));
      if (!p) continue;
      if (t.acertou) p.acertos++;
      else p.erros++;
    }
    return r;
  }, [lista, total, periodo, primeiro, g, hoje]);

  const linhas = useMemo(() => {
    const por = new Map<string, Linha>();
    for (const { t } of lista) {
      const nome = nomes[t.materia] ?? t.materia;
      const l = por.get(t.materia) ?? { id: t.materia, nome, sigla: sigla(t.materia, nome), acertos: 0, total: 0 };
      l.total++;
      if (t.acertou) l.acertos++;
      por.set(t.materia, l);
    }
    const ordem = Object.keys(nomes);
    const pos = (id: string) => (ordem.includes(id) ? ordem.indexOf(id) : ordem.length);
    return [...por.values()].sort((a, b) => pos(a.id) - pos(b.id) || a.nome.localeCompare(b.nome));
  }, [lista, nomes]);

  const maior = Math.max(1, ...pontos.map((p) => p.acertos + p.erros));
  const escala = topoEscala(maior);
  const marcado = foco !== null && pontos[foco] ? pontos[foco] : pontos[pontos.length - 1];
  const passoRotulo = Math.max(1, Math.ceil(pontos.length / 8));

  return (
    <section className="prf-acomp-bloco hq" aria-label="Histórico das questões">
      <div className="hq-topo">
        <div>
          <h3 className="prf-acomp-bloco-titulo">Histórico das questões</h3>
          <p className="prf-acomp-sub">Todas as questões respondidas, no período escolhido.</p>
        </div>
        <div className="hq-filtro" role="group" aria-label="Período">
          {PERIODOS.map((p) => (
            <button
              key={p.n}
              type="button"
              className={`hq-chip${periodo === p.n ? " hq-chip-on" : ""}`}
              aria-pressed={periodo === p.n}
              onClick={() => {
                setPeriodo(p.n);
                setGrao(null);
                setFoco(null);
              }}
            >
              {p.rotulo}
            </button>
          ))}
        </div>
      </div>

      <dl className="hq-numeros">
        <div>
          <dt>Questões resolvidas</dt>
          <dd>{milhar(total)}</dd>
        </div>
        <div>
          <dt>Taxa de acerto</dt>
          <dd className="hq-ouro">{total > 0 ? `${pct(acertos, total)}%` : "—"}</dd>
        </div>
        <div>
          <dt>Acertos</dt>
          <dd className="hq-verde">{milhar(acertos)}</dd>
        </div>
        <div>
          <dt>Erros</dt>
          <dd className="hq-vermelho">{milhar(erros)}</dd>
        </div>
      </dl>

      {total === 0 ? (
        <p className="prf-acomp-vazio">Nenhuma questão neste período. Resolva questões no treino e o histórico aparece aqui.</p>
      ) : (
        <>
          <div className="hq-grade">
            <div className="hq-cartao hq-cartao-largo">
              <div className="hq-cartao-topo">
                <div>
                  <h4>Questões resolvidas por {g === "mes" ? "mês" : g}</h4>
                  <p>Evolução da prática no período selecionado</p>
                </div>
                <div className="hq-filtro hq-filtro-peq" role="group" aria-label="Agrupar por">
                  {GRAOS.map((x) => (
                    <button
                      key={x.g}
                      type="button"
                      className={`hq-chip${g === x.g ? " hq-chip-on" : ""}`}
                      aria-pressed={g === x.g}
                      onClick={() => {
                        setGrao(x.g);
                        setFoco(null);
                      }}
                    >
                      {x.rotulo}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="hq-legenda" aria-hidden="true">
                <li>
                  <span className="hq-mark hq-mark-verde" /> Acertos
                </li>
                <li>
                  <span className="hq-mark hq-mark-vermelho" /> Erros
                </li>
              </ul>
              {marcado && (
                <p className="hq-leitura" aria-live="polite">
                  <strong>{rotuloDe(marcado.ms, g, true)}</strong>: {marcado.acertos + marcado.erros} questões ·{" "}
                  <span className="hq-verde">{marcado.acertos} acertos</span> ·{" "}
                  <span className="hq-vermelho">{marcado.erros} erros</span>
                  {marcado.acertos + marcado.erros > 0 && ` · ${pct(marcado.acertos, marcado.acertos + marcado.erros)}%`}
                </p>
              )}
              <div className="hq-colunas-area">
                <div className="hq-eixo" aria-hidden="true">
                  <span>{escala}</span>
                  <span>{Math.round(escala / 2)}</span>
                  <span>0</span>
                </div>
                <div className="hq-colunas" onMouseLeave={() => setFoco(null)}>
                  {pontos.map((p, i) => {
                    const n = p.acertos + p.erros;
                    return (
                      <button
                        key={p.ms}
                        type="button"
                        className={`hq-col${marcado === p ? " hq-col-on" : ""}`}
                        onMouseEnter={() => setFoco(i)}
                        onFocus={() => setFoco(i)}
                        onClick={() => setFoco(i)}
                        aria-label={`${rotuloDe(p.ms, g, true)}: ${n} questões, ${p.acertos} acertos, ${p.erros} erros`}
                      >
                        <span className="hq-pilha" style={{ height: `${(n / escala) * 100}%` }}>
                          {p.erros > 0 && <span className="hq-seg hq-seg-erro" style={{ flexGrow: p.erros }} />}
                          {p.acertos > 0 && <span className="hq-seg hq-seg-acerto" style={{ flexGrow: p.acertos }} />}
                        </span>
                        <span className="hq-x">{i % passoRotulo === 0 || i === pontos.length - 1 ? rotuloDe(p.ms, g) : ""}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="hq-cartao">
              <div className="hq-cartao-topo">
                <div>
                  <h4>Distribuição</h4>
                  <p>Acertos e erros no período selecionado</p>
                </div>
              </div>
              <Rosca acertos={acertos} total={total} />
            </div>
          </div>

          <div className="hq-cartao">
            <div className="hq-cartao-topo">
              <div>
                <h4>Respondidas e erradas por {g === "mes" ? "mês" : g}</h4>
                <p>O espaço entre as duas linhas são os acertos</p>
              </div>
            </div>
            <ul className="hq-legenda" aria-hidden="true">
              <li>
                <span className="hq-mark hq-mark-verde" /> Respondidas
              </li>
              <li>
                <span className="hq-mark hq-mark-vermelho" /> Erradas
              </li>
            </ul>
            {marcado && (
              <p className="hq-leitura" aria-live="polite">
                <strong>{rotuloDe(marcado.ms, g, true)}</strong>:{" "}
                <span className="hq-verde">{marcado.acertos + marcado.erros} respondidas</span> ·{" "}
                <span className="hq-vermelho">{marcado.erros} erradas</span>
                {marcado.acertos + marcado.erros > 0 && ` (${pct(marcado.erros, marcado.acertos + marcado.erros)}% de erro)`}
              </p>
            )}
            <Linhas pontos={pontos} g={g} escala={escala} foco={foco} setFoco={setFoco} passoRotulo={passoRotulo} />
          </div>

          <div className="hq-grade hq-grade-2">
            <div className="hq-cartao">
              <div className="hq-cartao-topo">
                <div>
                  <h4>Afinidade por matéria</h4>
                  <p>% de acerto em cada matéria (0 a 100)</p>
                </div>
              </div>
              {linhas.length >= 3 ? (
                <Teia linhas={linhas} />
              ) : (
                <p className="prf-acomp-vazio">A teia aparece com questões de pelo menos 3 matérias no período.</p>
              )}
            </div>

            <div className="hq-cartao hq-cartao-largo">
              <div className="hq-cartao-topo">
                <div>
                  <h4>Desempenho por matéria</h4>
                  <p>Toque no + para ver as questões respondidas e revisar</p>
                </div>
              </div>
              <ul className="hq-materias">
                {linhas.map((l) => {
                  const p = pct(l.acertos, l.total);
                  return (
                    <li key={l.id} className={aberta === l.id ? "hq-mat-on" : undefined}>
                      <button
                        type="button"
                        className="hq-mat-linha"
                        aria-expanded={aberta === l.id}
                        onClick={() => setAberta(aberta === l.id ? null : l.id)}
                        title={aberta === l.id ? "Fechar as questões" : "Ver as questões respondidas"}
                      >
                        <span className="hq-mat-mais" aria-hidden="true">
                          {aberta === l.id ? "−" : "+"}
                        </span>
                        <span className="hq-mat-nome">{l.nome}</span>
                        <span className="hq-mat-n">{milhar(l.total)}</span>
                        <span className="hq-mat-barra" aria-hidden="true">
                          {l.acertos > 0 && <span className="hq-seg-acerto" style={{ flexGrow: l.acertos }} />}
                          {l.total - l.acertos > 0 && <span className="hq-seg-erro" style={{ flexGrow: l.total - l.acertos }} />}
                        </span>
                        <span className="hq-mat-pct">
                          <b className="hq-verde">{p}%</b> ({l.acertos}) <b className="hq-vermelho">{100 - p}%</b> (
                          {l.total - l.acertos})
                        </span>
                      </button>
                      {aberta === l.id && (
                        <Respondidas
                          lista={lista.filter(({ t }) => t.materia === l.id)}
                          questao={questao}
                          onTreinar={onTreinar ? () => onTreinar([l.id]) : undefined}
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

/** Curva suave que nunca passa dos pontos (monotônica), para não inventar valor abaixo de zero entre dois dias. */
function curva(xs: number[], ys: number[]): string {
  const n = xs.length;
  if (n === 0) return "";
  if (n === 1) return `M${xs[0]},${ys[0]}`;
  const sec = xs.slice(1).map((x, i) => (ys[i + 1] - ys[i]) / (x - xs[i]));
  const t = xs.map((_, i) => {
    if (i === 0) return sec[0];
    if (i === n - 1) return sec[n - 2];
    const a = sec[i - 1];
    const b = sec[i];
    return a * b <= 0 ? 0 : (Math.sign(a) + Math.sign(b)) * Math.min(Math.abs(a), Math.abs(b), Math.abs(a + b) / 4);
  });
  let d = `M${xs[0]},${ys[0]}`;
  for (let i = 0; i < n - 1; i++) {
    const dx = (xs[i + 1] - xs[i]) / 3;
    d += `C${xs[i] + dx},${ys[i] + dx * t[i]} ${xs[i + 1] - dx},${ys[i + 1] - dx * t[i + 1]} ${xs[i + 1]},${ys[i + 1]}`;
  }
  return d;
}

const LARG = 1000;
const ALT = 200;

/** Gráfico de linhas (pedido de 13/12/26): total respondido (verde) e erradas (vermelho), com área por baixo. */
function Linhas({
  pontos,
  g,
  escala,
  foco,
  setFoco,
  passoRotulo,
}: {
  pontos: Ponto[];
  g: Grao;
  escala: number;
  foco: number | null;
  setFoco: (i: number | null) => void;
  passoRotulo: number;
}) {
  const n = pontos.length;
  const xs = pontos.map((_, i) => ((i + 0.5) / n) * LARG);
  const y = (v: number) => ALT - (v / escala) * ALT;
  const total = curva(xs, pontos.map((p) => y(p.acertos + p.erros)));
  const erro = curva(xs, pontos.map((p) => y(p.erros)));
  const fecha = n > 1 ? `L${xs[n - 1]},${ALT} L${xs[0]},${ALT} Z` : "";
  const f = foco !== null && pontos[foco] ? foco : null;
  const esq = (i: number) => `${((i + 0.5) / n) * 100}%`;
  const alto = (v: number) => `${(v / escala) * 100}%`;
  return (
    <div className="hq-colunas-area">
      <div className="hq-eixo" aria-hidden="true">
        <span>{escala}</span>
        <span>{Math.round(escala / 2)}</span>
        <span>0</span>
      </div>
      <div className="hq-linhas">
        <div className="hq-linhas-plot">
          <svg viewBox={`0 0 ${LARG} ${ALT}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="hq-grad-total" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" className="hq-stop-verde" stopOpacity="0.32" />
                <stop offset="1" className="hq-stop-verde" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hq-grad-erro" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" className="hq-stop-vermelho" stopOpacity="0.32" />
                <stop offset="1" className="hq-stop-vermelho" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="0.5" x2={LARG} y2="0.5" className="hq-linhas-grade" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1={ALT / 2} x2={LARG} y2={ALT / 2} className="hq-linhas-grade" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1={ALT - 0.5} x2={LARG} y2={ALT - 0.5} className="hq-linhas-base" vectorEffect="non-scaling-stroke" />
            {fecha && <path d={total + fecha} fill="url(#hq-grad-total)" />}
            {fecha && <path d={erro + fecha} fill="url(#hq-grad-erro)" />}
            <path d={total} className="hq-linha hq-linha-total" vectorEffect="non-scaling-stroke" />
            <path d={erro} className="hq-linha hq-linha-erro" vectorEffect="non-scaling-stroke" />
          </svg>
          {(f !== null || n === 1) &&
            (() => {
              const i = f ?? 0;
              const p = pontos[i];
              return (
                <>
                  <span className="hq-linhas-mira" style={{ left: esq(i) }} />
                  <span className="hq-linhas-ponto hq-linhas-ponto-total" style={{ left: esq(i), bottom: alto(p.acertos + p.erros) }} />
                  <span className="hq-linhas-ponto hq-linhas-ponto-erro" style={{ left: esq(i), bottom: alto(p.erros) }} />
                </>
              );
            })()}
          <div className="hq-linhas-alvos" onMouseLeave={() => setFoco(null)}>
            {pontos.map((p, i) => (
              <button
                key={p.ms}
                type="button"
                onMouseEnter={() => setFoco(i)}
                onFocus={() => setFoco(i)}
                onClick={() => setFoco(i)}
                aria-label={`${rotuloDe(p.ms, g, true)}: ${p.acertos + p.erros} respondidas, ${p.erros} erradas`}
              />
            ))}
          </div>
        </div>
        <div className="hq-linhas-x" aria-hidden="true">
          {pontos.map((p, i) => (
            <span key={p.ms} className={f === i ? "hq-linhas-x-on" : undefined}>
              {i % passoRotulo === 0 || i === n - 1 ? rotuloDe(p.ms, g) : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Topo redondo do eixo: 5, 10, 20, 25, 50, 100… */
export function topoEscala(n: number): number {
  const base = 10 ** Math.floor(Math.log10(n));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * base >= n) return m * base;
  return 10 * base;
}

function Rosca({ acertos, total }: { acertos: number; total: number }) {
  const r = 52;
  const volta = 2 * Math.PI * r;
  const parte = total > 0 ? acertos / total : 0;
  // 2px de folga entre os dois arcos.
  const folga = total > 0 && acertos > 0 && acertos < total ? 3 : 0;
  const verde = Math.max(0, parte * volta - folga);
  const vermelho = Math.max(0, (1 - parte) * volta - folga);
  return (
    <figure className="hq-rosca">
      <svg viewBox="0 0 140 140" role="img" aria-label={`${pct(acertos, total)}% de acerto: ${acertos} acertos e ${total - acertos} erros`}>
        <g transform="rotate(-90 70 70)" fill="none" strokeWidth="16">
          <circle cx="70" cy="70" r={r} stroke="var(--vermelho)" strokeDasharray={`${vermelho} ${volta}`} strokeDashoffset={-(parte * volta)} />
          <circle cx="70" cy="70" r={r} stroke="var(--verde)" strokeDasharray={`${verde} ${volta}`} />
        </g>
        <text x="70" y="68" textAnchor="middle" className="hq-rosca-valor">
          {pct(acertos, total)}%
        </text>
        <text x="70" y="88" textAnchor="middle" className="hq-rosca-rot">
          de acerto
        </text>
      </svg>
      <figcaption>
        <span>
          <span className="hq-mark hq-mark-verde" /> Acertos {milhar(acertos)}
        </span>
        <span>
          <span className="hq-mark hq-mark-vermelho" /> Erros {milhar(total - acertos)}
        </span>
      </figcaption>
    </figure>
  );
}

function Teia({ linhas }: { linhas: Linha[] }) {
  const [foco, setFoco] = useState<string | null>(null);
  const c = 170;
  const raio = 110;
  const n = linhas.length;
  const ang = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const ponto = (i: number, v: number) => [c + Math.cos(ang(i)) * raio * v, c + Math.sin(ang(i)) * raio * v] as const;
  const anel = (v: number) => linhas.map((_, i) => ponto(i, v).join(",")).join(" ");
  const forma = linhas.map((l, i) => ponto(i, l.acertos / l.total).join(",")).join(" ");
  const marcada = linhas.find((l) => l.id === foco);
  return (
    <figure className="hq-teia">
      <svg viewBox="0 0 340 340" role="img" aria-label="Teia de aranha com o percentual de acerto por matéria">
        {[0.25, 0.5, 0.75, 1].map((v) => (
          <polygon key={v} points={anel(v)} className="hq-teia-anel" />
        ))}
        {linhas.map((l, i) => {
          const [x, y] = ponto(i, 1);
          return <line key={l.id} x1={c} y1={c} x2={x} y2={y} className="hq-teia-raio" />;
        })}
        {[25, 50, 75, 100].map((v) => (
          <text key={v} x={c + 3} y={c - (raio * v) / 100 + 10} className="hq-teia-escala">
            {v}
          </text>
        ))}
        <polygon points={forma} className="hq-teia-forma" />
        {linhas.map((l, i) => {
          const [x, y] = ponto(i, l.acertos / l.total);
          return (
            <circle
              key={l.id}
              cx={x}
              cy={y}
              r={foco === l.id ? 6 : 4}
              className="hq-teia-ponto"
              tabIndex={0}
              onMouseEnter={() => setFoco(l.id)}
              onMouseLeave={() => setFoco(null)}
              onFocus={() => setFoco(l.id)}
              onBlur={() => setFoco(null)}
            >
              <title>{`${l.nome}: ${pct(l.acertos, l.total)}% (${l.acertos} de ${l.total})`}</title>
            </circle>
          );
        })}
        {linhas.map((l, i) => {
          const [x, y] = ponto(i, 1.2);
          const cos = Math.cos(ang(i));
          const ancora = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
          return (
            <text
              key={l.id}
              x={x}
              y={y + 4}
              textAnchor={ancora}
              className={`hq-teia-rot${foco === l.id ? " hq-teia-rot-on" : ""}`}
              onMouseEnter={() => setFoco(l.id)}
              onMouseLeave={() => setFoco(null)}
            >
              {l.sigla}
            </text>
          );
        })}
      </svg>
      <figcaption className="hq-leitura">
        {marcada
          ? `${marcada.nome}: ${pct(marcada.acertos, marcada.total)}% de acerto (${marcada.acertos} de ${marcada.total})`
          : "Passe o dedo ou o mouse num ponto para ver a matéria."}
      </figcaption>
    </figure>
  );
}

const POR_VEZ = 20;

/** As questões respondidas de uma matéria, da mais recente para a mais antiga, com gabarito e explicação. */
function Respondidas({
  lista,
  questao,
  onTreinar,
}: {
  lista: { t: TentativaCurso; ms: number }[];
  questao?: Map<string, QuestaoCurso>;
  onTreinar?: () => void;
}) {
  const [filtro, setFiltro] = useState<"todas" | "erradas" | "certas">("todas");
  const [quantas, setQuantas] = useState(POR_VEZ);
  const erradas = lista.filter(({ t }) => !t.acertou).length;
  const itens = lista
    .filter(({ t }) => filtro === "todas" || (filtro === "erradas" ? !t.acertou : t.acertou))
    .slice()
    .reverse();
  return (
    <div className="hq-resp">
      <div className="hq-resp-topo">
        <div className="hq-filtro hq-filtro-peq" role="group" aria-label="Quais questões">
          {(
            [
              ["todas", `Todas (${lista.length})`],
              ["erradas", `Erradas (${erradas})`],
              ["certas", `Certas (${lista.length - erradas})`],
            ] as const
          ).map(([f, rotulo]) => (
            <button
              key={f}
              type="button"
              className={`hq-chip${filtro === f ? " hq-chip-on" : ""}`}
              aria-pressed={filtro === f}
              onClick={() => {
                setFiltro(f);
                setQuantas(POR_VEZ);
              }}
            >
              {rotulo}
            </button>
          ))}
        </div>
        {onTreinar && (
          <button type="button" className="botao" onClick={onTreinar}>
            Treinar esta matéria
          </button>
        )}
      </div>
      {itens.length === 0 ? (
        <p className="prf-acomp-vazio">Nenhuma questão aqui.</p>
      ) : (
        <ol className="hq-resp-lista">
          {itens.slice(0, quantas).map(({ t, ms }) => {
            const q = questao?.get(t.questionId);
            return (
              <li key={`${t.questionId}-${ms}`}>
                <details>
                  <summary>
                    <span className={`hq-resp-sit ${t.acertou ? "hq-verde" : "hq-vermelho"}`}>
                      {t.acertou ? "✓ Certa" : "✗ Errada"}
                    </span>
                    <span className="hq-resp-data">{rotuloDe(ms, "dia")}</span>
                    <span className="hq-resp-enun">{q ? q.enunciado : "Questão que saiu do banco."}</span>
                  </summary>
                  {q && (
                    <div className="hq-resp-corpo">
                      <p className="hq-resp-texto">{q.enunciado}</p>
                      <ol className="hq-resp-alts" type={q.alternativas.length === 2 ? "1" : "A"}>
                        {q.alternativas.map((a, i) => (
                          <li key={i} className={i === q.correta ? "hq-resp-certa" : undefined}>
                            {a}
                            {i === q.correta && <b> · gabarito</b>}
                          </li>
                        ))}
                      </ol>
                      <AvisoLei id={q.id} />
                      <p className="hq-resp-expl">
                        <LeiNoTexto texto={q.explicacao} materia={q.materia} contexto={q.enunciado} />
                      </p>
                      {q.explicacaoErradas && (
                        <p className="hq-resp-expl">
                          <LeiNoTexto texto={q.explicacaoErradas} materia={q.materia} contexto={q.enunciado} />
                        </p>
                      )}
                    </div>
                  )}
                </details>
              </li>
            );
          })}
        </ol>
      )}
      {itens.length > quantas && (
        <button type="button" className="botao hq-resp-mais" onClick={() => setQuantas(quantas + POR_VEZ)}>
          Mostrar mais {Math.min(POR_VEZ, itens.length - quantas)}
        </button>
      )}
    </div>
  );
}

import { useMemo, useState } from "react";
import { curto } from "../aulas/estudo";
import { DIA, GRAOS, type Grao, inicioDo, meiaNoite, rotuloDe } from "./HistoricoQuestoes";

/*
 * Histórico do tempo de estudo na aba Semana (pedido de 12/12/26): em vez de olhar semana por semana, todos os dias
 * desde o primeiro estudo, com a meta de cada dia.
 * Desde 13/12/26 o gráfico mostra a porcentagem da meta: toda meta vale 100%, seja de 1h30 ou de 6h. Na semana e no mês,
 * vale a média dos dias que tinham meta (cada dia pesa igual).
 */

export interface DiaHistorico {
  dia: number;
  ms: number;
  meta: number;
}

type Periodo = 7 | 15 | 30 | 0;

const PERIODOS: { n: Periodo; rotulo: string }[] = [
  { n: 7, rotulo: "7 dias" },
  { n: 15, rotulo: "15 dias" },
  { n: 30, rotulo: "30 dias" },
  { n: 0, rotulo: "Desde o início" },
];


interface Barra {
  ms: number;
  tempo: number;
  meta: number;
  /** Soma das porcentagens dos dias com meta e quantos eram, para a média. */
  somaPct: number;
  diasMeta: number;
}

/** Porcentagem da meta da barra: média dos dias com meta; sem meta, não há porcentagem. */
const pctDe = (b: Barra) => (b.diasMeta > 0 ? Math.round(b.somaPct / b.diasMeta) : null);

export default function HistoricoEstudo({ dias }: { dias: DiaHistorico[] }) {
  const [periodo, setPeriodo] = useState<Periodo>(0);
  const [grao, setGrao] = useState<Grao | null>(null);
  const [foco, setFoco] = useState<number | null>(null);
  const hoje = meiaNoite(Date.now());

  const lista = useMemo(
    () => (periodo === 0 ? dias : dias.filter((d) => d.dia >= hoje - (periodo - 1) * DIA)),
    [dias, periodo, hoje],
  );
  const tempo = lista.reduce((a, d) => a + d.ms, 0);
  const comEstudo = lista.filter((d) => d.ms > 0).length;
  const comMeta = lista.filter((d) => d.meta > 0);
  const batidas = comMeta.filter((d) => d.ms >= d.meta).length;
  const mediaMeta = comMeta.length > 0 ? Math.round(comMeta.reduce((a, d) => a + (d.ms / d.meta) * 100, 0) / comMeta.length) : null;

  const g: Grao = grao ?? (lista.length <= 31 ? "dia" : lista.length <= 183 ? "semana" : "mes");
  const barras = useMemo(() => {
    const r: Barra[] = [];
    const indice = new Map<number, Barra>();
    for (const d of lista) {
      const ini = inicioDo(d.dia, g);
      let b = indice.get(ini);
      if (!b) {
        b = { ms: ini, tempo: 0, meta: 0, somaPct: 0, diasMeta: 0 };
        indice.set(ini, b);
        r.push(b);
      }
      b.tempo += d.ms;
      b.meta += d.meta;
      if (d.meta > 0) {
        b.somaPct += (d.ms / d.meta) * 100;
        b.diasMeta += 1;
      }
    }
    return r;
  }, [lista, g]);

  // Eixo em porcentagem: no mínimo até 100% (a meta); acima disso, de 50 em 50.
  const escala = Math.max(100, Math.ceil(Math.max(0, ...barras.map((b) => pctDe(b) ?? 0)) / 50) * 50);
  const marcada = foco !== null && barras[foco] ? barras[foco] : barras[barras.length - 1];
  const passoRotulo = Math.max(1, Math.ceil(barras.length / 8));

  return (
    <section className="prf-acomp-bloco hq" aria-label="Histórico do tempo de estudo">
      <div className="hq-topo">
        <div>
          <h3 className="prf-acomp-bloco-titulo">Tempo de estudo</h3>
          <p className="prf-acomp-sub">Horas líquidas do cronômetro e quanto da meta de cada dia foi cumprido.</p>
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
          <dt>Horas líquidas</dt>
          <dd>{curto(tempo)}</dd>
        </div>
        <div>
          <dt>Média da meta</dt>
          <dd className="hq-ouro">{mediaMeta !== null ? `${mediaMeta}%` : "—"}</dd>
        </div>
        <div>
          <dt>Dias com estudo</dt>
          <dd>
            {comEstudo} <small>de {lista.length}</small>
          </dd>
        </div>
        <div>
          <dt>Dias com a meta batida</dt>
          <dd className="hq-verde">
            {batidas} <small>de {comMeta.length}</small>
          </dd>
        </div>
      </dl>

      {tempo === 0 ? (
        <p className="prf-acomp-vazio">Nenhum estudo cronometrado neste período. Ligue o cronômetro nas aulas: tudo aparece aqui.</p>
      ) : (
        <div className="hq-cartao">
          <div className="hq-cartao-topo">
            <div>
              <h4>Meta atingida por {g === "mes" ? "mês" : g}</h4>
              <p>Toda meta vale 100%: o quanto dela foi cumprido{g === "dia" ? "" : " (média dos dias)"}</p>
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
              <span className="hq-mark hq-mark-ouro" /> % da meta
            </li>
            <li>
              <span className="hq-mark-meta" /> Meta (100%)
            </li>
          </ul>
          {marcada && (
            <p className="hq-leitura" aria-live="polite">
              <strong>{rotuloDe(marcada.ms, g, true)}</strong>:{" "}
              {pctDe(marcada) !== null
                ? `${pctDe(marcada)}% da meta · ${curto(marcada.tempo)} de ${curto(marcada.meta)}`
                : `${curto(marcada.tempo)} · sem meta`}
            </p>
          )}
          <div className="hq-colunas-area">
            <div className="hq-eixo" aria-hidden="true">
              <span>{escala}%</span>
              <span>{escala / 2}%</span>
              <span>0</span>
            </div>
            <div className="hq-colunas" onMouseLeave={() => setFoco(null)}>
              {barras.map((b, i) => (
                <button
                  key={b.ms}
                  type="button"
                  className={`hq-col${marcada === b ? " hq-col-on" : ""}`}
                  onMouseEnter={() => setFoco(i)}
                  onFocus={() => setFoco(i)}
                  onClick={() => setFoco(i)}
                  aria-label={`${rotuloDe(b.ms, g, true)}: ${pctDe(b) !== null ? `${pctDe(b)}% da meta` : "sem meta"}, ${curto(b.tempo)}`}
                >
                  <span className="hq-col-corpo">
                    <span className="hq-pilha" style={{ height: `${((pctDe(b) ?? 0) / escala) * 100}%` }}>
                      {(pctDe(b) ?? 0) > 0 && <span className="hq-seg hq-seg-ouro" style={{ flexGrow: 1 }} />}
                    </span>
                    {b.meta > 0 && <span className="hq-meta-linha" style={{ bottom: `${(100 / escala) * 100}%` }} />}
                  </span>
                  <span className="hq-x">{i % passoRotulo === 0 || i === barras.length - 1 ? rotuloDe(b.ms, g) : ""}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/** Do primeiro dia de estudo até hoje, um item por dia (sem estudo, 7 dias). */
export function diasDesde(primeiro: number | null, hoje: number): number {
  if (primeiro === null) return 7;
  return Math.max(1, Math.round((meiaNoite(hoje) - meiaNoite(primeiro)) / DIA) + 1);
}


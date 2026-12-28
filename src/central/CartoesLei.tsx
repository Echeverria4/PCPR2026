import { useEffect, useMemo, useState } from "react";
import { Emoji } from "../icones/Emoji";
import CONTAGEM from "../prf/cursos/completo/prf-policial/cartoes/contagem.json";
import "./cartoes.css";

/**
 * Cartões de lei seca (28/12/26): sessões curtas de 10 cartões no celular. A frente faz uma pergunta direta (prazo, pena,
 * valor, competência…); um toque mostra o verso. "Sabia" sobe o cartão de caixa e ele volta mais tarde; "Não sabia"
 * volta para a primeira caixa e aparece de novo no fim da mesma sessão. Os cartões vêm da fila (gerar_lc.py), feitos a
 * partir dos resumos das aulas da PRF 2; o progresso fica só neste aparelho. Sem cronômetro, a pedido do usuário.
 */
interface Cartao {
  id: string;
  f: string;
  v: string;
  s?: string;
  t: string;
}
type AulaInfo = { nome: string; n: number };
type Contagem = Record<string, { nome: string; aulas: Record<string, AulaInfo> }>;
type Caixas = Record<string, { c: number; d: string }>;
type NaSessao = Cartao & { aula: string; m: string };

const CONT = CONTAGEM as unknown as Contagem;
const ARQUIVOS = import.meta.glob<{ default: Record<string, Cartao[]> }>([
  "../prf/cursos/completo/prf-policial/cartoes/*.json",
  "!../prf/cursos/completo/prf-policial/cartoes/contagem.json",
]);
const CHAVE = "prf:cartoes:v1";
const POR_SESSAO = 10;
const DIAS = [0, 1, 3, 7, 15, 30]; // caixa 1 volta amanhã; caixa 5, em um mês
const TIPOS: Record<string, string> = {
  prazo: "Prazo", pena: "Pena", valor: "Valor", pontos: "Pontos", quorum: "Quórum", idade: "Idade",
  competencia: "Competência", requisito: "Requisito", proibicao: "Proibição", excecao: "Exceção", conceito: "Conceito", numero: "Número",
};

const hoje = () => new Date().toLocaleDateString("sv-SE");
function somaDias(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv-SE");
}
function lerCaixas(): Caixas {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

async function carregar(materias: string[]): Promise<NaSessao[]> {
  const todos: NaSessao[] = [];
  for (const m of materias) {
    const ler = Object.entries(ARQUIVOS).find(([k]) => k.endsWith(`/${m}.json`))?.[1];
    if (!ler) continue;
    const dados = (await ler()).default;
    for (const [aula, lista] of Object.entries(dados)) for (const c of lista) todos.push({ ...c, aula, m });
  }
  return todos;
}

/** Primeiro os que venceram (caixa mais baixa antes), depois os nunca vistos; cada grupo embaralhado. */
function escolher(todos: NaSessao[], caixas: Caixas): NaSessao[] {
  const d = hoje();
  const mistura = <T,>(l: T[]) => l.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const vencidos = mistura(todos.filter((c) => caixas[c.id] && caixas[c.id].d <= d)).sort((a, b) => caixas[a.id].c - caixas[b.id].c);
  const novos = mistura(todos.filter((c) => !caixas[c.id]));
  return [...vencidos, ...novos].slice(0, POR_SESSAO);
}

export default function CartoesLei() {
  const materias = useMemo(() => Object.entries(CONT).filter(([, x]) => Object.keys(x.aulas).length), []);
  const [escolha, setEscolha] = useState<string>("todas");
  const [caixas, setCaixas] = useState<Caixas>(lerCaixas);
  const [fila, setFila] = useState<NaSessao[] | null>(null);
  const [pos, setPos] = useState(0);
  const [virado, setVirado] = useState(false);
  const [placar, setPlacar] = useState({ sabia: 0, nao: 0 });
  const [repetidos, setRepetidos] = useState<Set<string>>(new Set());
  const [carregando, setCarregando] = useState(false);
  const [semNada, setSemNada] = useState(false);

  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(caixas));
  }, [caixas]);

  const total = materias.reduce((n, [, x]) => n + Object.values(x.aulas).reduce((s, a) => s + a.n, 0), 0);
  const d = hoje();
  const vencem = (m?: string) =>
    Object.entries(caixas).filter(([id, x]) => x.d <= d && (!m || materias.some(([mm, info]) => mm === m && id.split("~")[0] in info.aulas))).length;

  async function comecar() {
    setCarregando(true);
    setSemNada(false);
    const todos = await carregar(escolha === "todas" ? materias.map(([m]) => m) : [escolha]);
    const lista = escolher(todos, caixas);
    setCarregando(false);
    if (!lista.length) {
      setSemNada(true);
      return;
    }
    setFila(lista);
    setPos(0);
    setVirado(false);
    setPlacar({ sabia: 0, nao: 0 });
    setRepetidos(new Set());
  }

  function responder(sabia: boolean) {
    if (!fila) return;
    const c = fila[pos];
    const repeticao = repetidos.has(c.id);
    if (!repeticao) {
      setPlacar((p) => (sabia ? { ...p, sabia: p.sabia + 1 } : { ...p, nao: p.nao + 1 }));
      setCaixas((cx) => {
        const caixa = sabia ? Math.min(5, (cx[c.id]?.c ?? 0) + 1) : 1;
        return { ...cx, [c.id]: { c: caixa, d: somaDias(DIAS[caixa]) } };
      });
    }
    let nova = fila;
    if (!sabia && !repeticao) {
      nova = [...fila, c]; // volta uma vez no fim desta sessão
      setRepetidos((r) => new Set(r).add(c.id));
    }
    setFila(nova);
    setPos(pos + 1);
    setVirado(false);
  }

  if (!total) {
    return (
      <div className="cx-card lc-vazio">
        <p>
          <Emoji e="⚡" /> Os cartões de lei seca estão sendo feitos a partir dos resumos das aulas. Volte em breve: eles
          aparecem aqui sozinhos, matéria por matéria.
        </p>
      </div>
    );
  }

  if (fila && pos < fila.length) {
    const c = fila[pos];
    const info = CONT[c.m];
    return (
      <div className="lc-sessao">
        <div className="lc-barra" aria-hidden>
          <span style={{ width: `${(pos / fila.length) * 100}%` }} />
        </div>
        <p className="lc-onde">
          {pos + 1} de {fila.length} · {info?.nome} · {info?.aulas[c.aula]?.nome}
          {fila.slice(0, pos).some((x) => x.id === c.id) ? " · de novo" : ""}
        </p>
        <button
          type="button"
          className={virado ? "lc-cartao lc-virado" : "lc-cartao"}
          onClick={() => setVirado(true)}
          aria-label={virado ? undefined : "Mostrar a resposta"}
        >
          <span className="lc-tipo">{TIPOS[c.t] ?? "Conceito"}</span>
          <span className="lc-frente">{c.f}</span>
          {virado ? (
            <>
              <span className="lc-verso">{c.v}</span>
              {c.s && <span className="lc-fonte">{c.s}</span>}
            </>
          ) : (
            <span className="lc-dica">Pense na resposta e toque para ver</span>
          )}
        </button>
        {virado && (
          <div className="lc-acoes">
            <button type="button" className="lc-nao" onClick={() => responder(false)}>
              <Emoji e="🔁" /> Não sabia
            </button>
            <button type="button" className="lc-sim" onClick={() => responder(true)}>
              <Emoji e="✅" /> Sabia
            </button>
          </div>
        )}
        <button type="button" className="cx-link lc-sair" onClick={() => setFila(null)}>
          Parar a sessão
        </button>
      </div>
    );
  }

  return (
    <div className="lc-inicio">
      {fila && (
        <div className="cx-card lc-fim">
          <p className="lc-fim-titulo">
            <Emoji e="⚡" /> Sessão feita: {placar.sabia} sabia, {placar.nao} não sabia.
          </p>
          <p>Os que você sabia voltam daqui a alguns dias; os outros voltam amanhã.</p>
        </div>
      )}
      <p className="cx-intro">
        Perguntas curtas de lei seca: prazos, penas, valores, competências e exceções. Leia, tente lembrar e toque para
        ver a resposta. São {POR_SESSAO} cartões por vez.
      </p>
      <div className="lc-materias" role="radiogroup" aria-label="Matéria">
        <button type="button" role="radio" aria-checked={escolha === "todas"} onClick={() => setEscolha("todas")}>
          Todas as matérias <small>{total} cartões</small>
        </button>
        {materias.map(([m, info]) => {
          const n = Object.values(info.aulas).reduce((s, a) => s + a.n, 0);
          const v = vencem(m);
          return (
            <button key={m} type="button" role="radio" aria-checked={escolha === m} onClick={() => setEscolha(m)}>
              {info.nome}{" "}
              <small>
                {n} cartões{v ? ` · ${v} para hoje` : ""}
              </small>
            </button>
          );
        })}
      </div>
      <button type="button" className="lc-comecar" onClick={comecar} disabled={carregando}>
        {carregando ? "Carregando…" : fila ? `Mais ${POR_SESSAO} cartões` : `Começar (${POR_SESSAO} cartões)`}
      </button>
      {semNada && <p className="cx-vazio">Nada para hoje nesta matéria: você já viu todos e nenhum venceu. Escolha outra.</p>}
      {vencem() > 0 && <p className="lc-nota">{vencem()} cartões vencem hoje para revisar.</p>}
    </div>
  );
}

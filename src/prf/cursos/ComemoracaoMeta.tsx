import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CHAVE_SOM, Particulas, Som } from "../../components/FimDoSimulado";
import { Emoji } from "../../icones/Emoji";
import { idCatalogoAtual } from "../aulas/catalogo";
import { curto, useAgora, useEstudo } from "../aulas/estudo";
import { metaDeHoje, sequenciaDeMetas, useMeta, type MetaHoje, type SequenciaMetas } from "../aulas/meta";

/** Dia (meia-noite, em ms) da última meta comemorada em cada curso. */
const chaveComemorada = (curso: string) => `curso:${curso}:metaComemorada:v1`;
/** Sem localStorage, a comemoração vale uma vez por dia nesta aba. */
const jaNestaAba = new Set<string>();

function jaComemorou(curso: string, dia: number): boolean {
  if (jaNestaAba.has(`${curso}:${dia}`)) return true;
  try {
    return localStorage.getItem(chaveComemorada(curso)) === String(dia);
  } catch {
    return false;
  }
}

function marcarComemorada(curso: string, dia: number) {
  jaNestaAba.add(`${curso}:${dia}`);
  try {
    localStorage.setItem(chaveComemorada(curso), String(dia));
  } catch {
    // armazenamento indisponível: vale o registro desta aba
  }
}

/** Frases do fim da festa: uma por dia, em rodízio. */
const FRASES = [
  "Constância é o que aprova. Amanhã tem mais.",
  "Mais um dia no alvo. A vaga se constrói assim.",
  "Você cumpriu o combinado com você mesmo.",
  "Um dia de cada vez, e hoje foi seu.",
  "Quem estuda todo dia chega mais forte na prova.",
];

const TITULO = "Meta batida!";

/** Linha do tempo da festa, em ms (o CSS usa os mesmos tempos). */
const T_CARGA = 150;
const T_ALVO = 1400;

interface Festa {
  hoje: MetaHoje;
  seq: SequenciaMetas;
}

/** Fica de olho na meta do curso aberto: no momento em que ela é batida, comemora uma vez no dia. */
export default function ComemoracaoMeta() {
  const estudo = useEstudo();
  const meta = useMeta();
  const a = estudo.ativo;
  const agora = useAgora(a !== null && a.desde !== null);
  // Lidos juntos na renderização: o curso e o estado dele são sempre do mesmo catálogo.
  const curso = idCatalogoAtual();
  const hoje = metaDeHoje(estudo, meta, agora);
  const [festa, setFesta] = useState<Festa | null>(null);

  useEffect(() => {
    if (!curso || festa || !hoje.batida || jaComemorou(curso, hoje.dia)) return;
    marcarComemorada(curso, hoje.dia);
    setFesta({ hoje, seq: sequenciaDeMetas(estudo, meta, agora) });
  }, [curso, festa, hoje, estudo, meta, agora]);

  return festa ? <FestaDaMeta hoje={festa.hoje} seq={festa.seq} onFechar={() => setFesta(null)} /> : null;
}

/** Curva da carga do anel (igual à do CSS): começa devagar e acelera até bater no alvo. */
const acelera = (t: number) => t * t * (1.6 - 0.6 * t);

function FestaDaMeta({ hoje, seq, onFechar }: { hoje: MetaHoje; seq: SequenciaMetas; onFechar: () => void }) {
  const [reduzido] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [mudo, setMudo] = useState(() => {
    try {
      return localStorage.getItem(CHAVE_SOM) === "0";
    } catch {
      return false;
    }
  });
  const somRef = useRef<Som | null>(null);
  if (somRef.current === null) somRef.current = new Som(mudo);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);
  const anelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const contadorRef = useRef<HTMLSpanElement>(null);
  const fecharRef = useRef(onFechar);
  fecharRef.current = onFechar;

  // 1) o anel enche contando o tempo de hoje, com tiques subindo de tom; 2) bate no alvo: impacto, ondas,
  // faíscas do centro e canhões; 3) fanfarra, chuva e fogos enquanto o título e os números aparecem.
  useEffect(() => {
    const som = somRef.current!;
    const fx = canvasRef.current && !reduzido ? new Particulas(canvasRef.current) : null;
    // Raios e brilho saem do centro do anel, onde quer que ele fique na tela.
    const medir = () => {
      fx?.medir();
      const r = anelRef.current?.getBoundingClientRect();
      if (r) {
        overlayRef.current?.style.setProperty("--cx", `${Math.round(r.left + r.width / 2)}px`);
        overlayRef.current?.style.setProperty("--cy", `${Math.round(r.top + r.height / 2)}px`);
      }
    };
    medir();
    window.addEventListener("resize", medir);
    const timers: number[] = [];
    const em = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    let raf = 0;

    if (reduzido) {
      em(120, () => som.tocar("fanfarra"));
    } else {
      em(T_CARGA, () => som.tocar("whoosh"));
      [0.18, 0.4, 0.58, 0.72, 0.83, 0.92].forEach((f, i) =>
        em(T_CARGA + (T_ALVO - T_CARGA) * Math.sqrt(f), () => som.tocar("tick", i / 5)),
      );
      const inicio = performance.now() + T_CARGA;
      const contar = (t: number) => {
        const f = Math.min(1, Math.max(0, (t - inicio) / (T_ALVO - T_CARGA)));
        if (contadorRef.current) contadorRef.current.textContent = curto(hoje.ms * acelera(f));
        if (f < 1) raf = requestAnimationFrame(contar);
      };
      raf = requestAnimationFrame(contar);

      em(T_ALVO, () => {
        som.tocar("impacto", 1);
        const r = anelRef.current?.getBoundingClientRect();
        if (fx && r) fx.faiscas(r.left + r.width / 2, r.top + r.height / 2, 120, ["#f2c14e", "#fff1b8", "#ffd56b", "#ffffff"]);
        fx?.canhoes();
      });
      em(T_ALVO + 80, () => som.tocar("fanfarra"));
      em(T_ALVO + 150, () => fx?.chuva(4200));
      if (fx) [1900, 2500, 3200, 4000, 4900].forEach((ms) => em(ms, () => fx.fogos()));
      if (seq.atual >= 2) em(2450, () => som.tocar("estrela", 2));
    }

    const anterior = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botaoRef.current?.focus({ preventScroll: true });
    const tecla = (e: KeyboardEvent) => {
      som.destravar();
      if (e.key === "Escape") {
        e.preventDefault();
        fecharRef.current();
      } else if (e.key === "Tab") {
        // Só dois botões no diálogo: o foco não sai dele.
        const itens = Array.from(document.querySelectorAll<HTMLButtonElement>(".cm-overlay button"));
        const i = itens.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        itens[(i + (e.shiftKey ? itens.length - 1 : 1)) % itens.length]?.focus();
      }
    };
    document.addEventListener("keydown", tecla);

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", medir);
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = overflow;
      fx?.parar();
      som.fechar();
      if (anterior && document.contains(anterior)) anterior.focus({ preventScroll: true });
    };
  }, [reduzido, hoje.ms, seq.atual]);

  const alternarSom = () => {
    const novo = !mudo;
    setMudo(novo);
    somRef.current?.setMudo(novo);
    if (!novo) somRef.current?.destravar();
    try {
      localStorage.setItem(CHAVE_SOM, novo ? "0" : "1");
    } catch {
      /* armazenamento indisponível: só não lembra a escolha */
    }
  };

  const frase = FRASES[Math.floor(hoje.dia / 86_400_000) % FRASES.length];
  const passou = hoje.ms - hoje.meta;
  const recorde = seq.atual >= 3 && seq.atual === seq.recorde;
  let sequencia: ReactNode = null;
  if (seq.atual >= 2) {
    sequencia = (
      <>
        <b>{seq.atual} dias seguidos</b> batendo a meta{recorde && <span className="cm-recorde"> · novo recorde!</span>}
      </>
    );
  } else if (seq.recorde > 1) {
    sequencia = (
      <>
        Sequência nova começou hoje. Seu recorde: <b>{seq.recorde} dias</b>.
      </>
    );
  } else {
    sequencia = <>Primeiro dia da sequência. Amanhã vira 2!</>;
  }

  return createPortal(
    <div
      ref={overlayRef}
      className={`fds-overlay fds-ok cm-overlay${reduzido ? " cm-parado" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cm-titulo"
      aria-describedby="cm-sub"
      onPointerDown={() => somRef.current?.destravar()}
    >
      <div className="fds-fundo" aria-hidden="true" />
      <div className="cm-raios-caixa" aria-hidden="true">
        <div className="cm-raios" />
      </div>
      <div className="cm-brilho" aria-hidden="true" />
      <canvas ref={canvasRef} className="fds-canvas" aria-hidden="true" />
      <div className="fds-flash cm-flash" aria-hidden="true" />

      <div className="fds-topo">
        <button
          type="button"
          className="fds-icone"
          onClick={alternarSom}
          aria-pressed={!mudo}
          aria-label={mudo ? "Ligar o som" : "Desligar o som"}
          title={mudo ? "Ligar o som" : "Desligar o som"}
        >
          {mudo ? "🔇" : "🔊"}
        </button>
      </div>

      <div className="cm-conteudo">
        <div ref={anelRef} className="cm-anel" aria-hidden="true">
          <svg className="cm-anel-svg" viewBox="0 0 160 160">
            <circle className="cm-anel-trilho" cx="80" cy="80" r="68" />
            <circle className="cm-anel-carga" cx="80" cy="80" r="68" pathLength={100} />
          </svg>
          <span className="cm-onda" />
          <span className="cm-onda cm-onda-2" />
          <span className="cm-onda cm-onda-3" />
          <span ref={contadorRef} className="cm-contador">
            {curto(reduzido ? hoje.ms : 0)}
          </span>
          <div className="cm-alvo">
            <Emoji e="🎯" />
          </div>
        </div>
        <p className="cm-kicker">Meta de hoje</p>
        <h2 id="cm-titulo" className="cm-titulo" aria-label={TITULO}>
          {Array.from(TITULO).map((c, i) => (
            <span key={i} className="cm-letra" style={{ "--i": i } as CSSProperties} aria-hidden="true">
              {c === " " ? "\u00a0" : c}
            </span>
          ))}
        </h2>
        <p id="cm-sub" className="cm-sub">
          Você estudou <b>{curto(hoje.ms)}</b> hoje.
          <br />A meta era <b>{curto(hoje.meta)}</b>
          {passou >= 5 * 60_000 && passou >= hoje.meta * 0.1 ? (
            <>
              {" "}
              e você passou <b>{curto(passou)}</b> dela.
            </>
          ) : (
            "."
          )}
        </p>
        <p className="cm-sequencia">
          <Emoji e="🔥" /> <span>{sequencia}</span>
        </p>
        <p className="cm-frase">{frase}</p>
        <button ref={botaoRef} type="button" className="cm-botao" onClick={onFechar}>
          Continuar estudando
        </button>
      </div>
    </div>,
    document.body,
  );
}

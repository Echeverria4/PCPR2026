import { useEffect, useMemo, useRef, useState } from "react";
import type { ItemResumo } from "./resumos/tipos";

/**
 * Botão "Ouvir o resumo" (28/12/26): lê o resumo com a voz do próprio aparelho (Web Speech API), sem arquivo de áudio
 * e sem internet. Fala em pedaços curtos (o Chrome corta frase longa) e avisa qual item está lendo, para a tela
 * destacar. "Pausar" para e guarda o pedaço; no Android o pause() do navegador falha, então "Continuar" refala dali.
 */
export interface TrechoFala {
  texto: string;
  /** Item destacado enquanto este trecho é lido (0 = ideia da aula; -1 = nenhum). */
  alvo: number;
}

const VELOCIDADES = [1, 1.25, 1.5, 0.85];
const CHAVE_VEL = "prf:voz:vel";

export const temVoz = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

const ponto = (s: string) => {
  const t = s.trim();
  return /[.!?:;…]$/.test(t) ? t : `${t}.`;
};

/** O resumo em trechos de fala, na ordem da tela: ideia (alvo 0), itens (alvo i + 1) e cuidado (alvo n + 1). */
export function trechosDoResumo(r: { ideia: string; itens: ItemResumo[]; cuidado?: string }): TrechoFala[] {
  const t: TrechoFala[] = [{ texto: ponto(r.ideia), alvo: 0 }];
  r.itens.forEach((it, i) => {
    if (it.parte) t.push({ texto: ponto(it.parte), alvo: i + 1 });
    const partes = [ponto(it.termo), ponto(it.faz)];
    if (it.entenda) partes.push(`Entenda: ${ponto(it.entenda)}`);
    if (it.pista) partes.push(`Como identificar: ${ponto(it.pista)}`);
    t.push({ texto: partes.join(" "), alvo: i + 1 });
  });
  if (r.cuidado) t.push({ texto: `Cuidado: ${ponto(r.cuidado)}`, alvo: r.itens.length + 1 });
  return t;
}

/** Abreviações de lei viram palavras faladas ("art. 165, § 1º" → "artigo 165, parágrafo 1º"). */
export function textoParaFala(s: string): string {
  return s
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/\barts\.\s*/gi, "artigos ")
    .replace(/\bart\.\s*/gi, "artigo ")
    .replace(/§§\s*/g, "parágrafos ")
    .replace(/§\s*/g, "parágrafo ")
    .replace(/\bincs?\.\s*/gi, "inciso ")
    .replace(/\bn\.?\s?[º°]\s*/gi, "número ")
    .replace(/\bc\/c\b/gi, "combinado com")
    .replace(/\bkm\/h\b/gi, "quilômetros por hora")
    .replace(/\bCPP\b/g, "Código de Processo Penal")
    .replace(/\bCTB\b/g, "Código de Trânsito")
    .replace(/\bCP\b/g, "Código Penal")
    .replace(/\bCF\b/g, "Constituição")
    .replace(/\s*(→|⇒)\s*/g, ", ")
    .replace(/\s*≠\s*/g, " diferente de ")
    .replace(/\s*≥\s*/g, " maior ou igual a ")
    .replace(/\s*≤\s*/g, " menor ou igual a ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Corta em frases de até ~220 letras (frase longa demais o navegador para no meio). */
function picar(texto: string): string[] {
  const frases = texto.split(/(?<=[.!?;:])\s+/);
  const saida: string[] = [];
  let atual = "";
  for (const f of frases) {
    if (atual && (atual + " " + f).length > 220) {
      saida.push(atual);
      atual = f;
    } else atual = atual ? `${atual} ${f}` : f;
  }
  if (atual) saida.push(atual);
  return saida.flatMap((s) => (s.length <= 260 ? [s] : s.split(/(?<=,)\s+/)));
}

function escolherVoz(): SpeechSynthesisVoice | undefined {
  const todas = window.speechSynthesis.getVoices();
  const br = todas.filter((v) => /^pt[-_]BR/i.test(v.lang));
  for (const p of [/natural|neural|online/i, /google/i, /francisca|thalita|luciana|antonio|felipe/i]) {
    const v = br.find((x) => p.test(x.name));
    if (v) return v;
  }
  return br[0] ?? todas.find((v) => /^pt/i.test(v.lang));
}

type Estado = "parado" | "lendo" | "pausado";

// Só um resumo fala por vez (a lista de Resumos tem um botão por aula): quem começa pausa o anterior.
let dono: { pausar: () => void } | null = null;

export default function OuvirResumo({ trechos, onAlvo }: { trechos: TrechoFala[]; onAlvo: (alvo: number) => void }) {
  const [estado, setEstado] = useState<Estado>("parado");
  const [vel, setVel] = useState(() => {
    const v = Number(typeof localStorage !== "undefined" ? localStorage.getItem(CHAVE_VEL) : 1);
    return VELOCIDADES.includes(v) ? v : 1;
  });
  const pedacos = useMemo(
    () => trechos.flatMap((t) => picar(textoParaFala(t.texto)).map((texto) => ({ texto, alvo: t.alvo }))).filter((p) => p.texto),
    [trechos],
  );
  const pos = useRef(0);
  const vez = useRef(0); // cada início ou parada troca a vez: fim de fala antiga (cancelada) não avança nada
  const velRef = useRef(vel);
  const alvoRef = useRef(onAlvo);
  alvoRef.current = onAlvo;

  const eu = useRef({ pausar: () => {} });
  eu.current.pausar = () => {
    vez.current++;
    setEstado((e) => (e === "lendo" ? "pausado" : e));
    alvoRef.current(-1);
  };

  const falar = (i: number) => {
    const s = window.speechSynthesis;
    if (dono && dono !== eu.current) dono.pausar();
    dono = eu.current;
    const minha = ++vez.current;
    s.cancel();
    if (i >= pedacos.length) {
      pos.current = 0;
      setEstado("parado");
      alvoRef.current(-1);
      return;
    }
    pos.current = i;
    const u = new SpeechSynthesisUtterance(pedacos[i].texto);
    u.lang = "pt-BR";
    const voz = escolherVoz();
    if (voz) u.voice = voz;
    u.rate = velRef.current;
    u.onend = () => {
      if (vez.current === minha) falar(i + 1);
    };
    u.onerror = (e) => {
      if (vez.current !== minha || e.error === "interrupted" || e.error === "canceled") return;
      vez.current++;
      setEstado("parado");
      alvoRef.current(-1);
    };
    alvoRef.current(pedacos[i].alvo);
    setEstado("lendo");
    s.speak(u);
  };

  const parar = (zerar: boolean) => {
    vez.current++;
    if (dono === eu.current) window.speechSynthesis.cancel();
    if (zerar) {
      pos.current = 0;
      alvoRef.current(-1);
    }
    setEstado(zerar ? "parado" : "pausado");
  };

  // As vozes chegam depois no Chrome; pedir a lista cedo faz a escolha acertar a voz brasileira na 1ª fala.
  useEffect(() => {
    if (!temVoz()) return;
    window.speechSynthesis.getVoices();
    const meu = eu.current;
    return () => {
      vez.current++;
      if (dono === meu) {
        dono = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Resumo trocado (outra aula): começa do início.
  useEffect(() => {
    pos.current = 0;
  }, [pedacos]);

  if (!temVoz() || pedacos.length === 0) return null;

  const trocarVel = () => {
    const nova = VELOCIDADES[(VELOCIDADES.indexOf(vel) + 1) % VELOCIDADES.length];
    velRef.current = nova;
    setVel(nova);
    try {
      localStorage.setItem(CHAVE_VEL, String(nova));
    } catch {
      /* sem espaço: vale só agora */
    }
    if (estado === "lendo") falar(pos.current);
  };

  return (
    <div className="prf-ouvir" role="group" aria-label="Ouvir o resumo">
      {estado === "lendo" ? (
        <button type="button" onClick={() => parar(false)}>
          ⏸ Pausar
        </button>
      ) : (
        <button type="button" onClick={() => falar(pos.current)} title="Lê o resumo com a voz do seu aparelho">
          ▶ {estado === "pausado" ? "Continuar" : "Ouvir o resumo"}
        </button>
      )}
      {estado !== "parado" && (
        <button type="button" onClick={() => parar(true)}>
          ■ Parar
        </button>
      )}
      <button type="button" className="prf-ouvir-vel" onClick={trocarVel} aria-label={`Velocidade da voz: ${String(vel).replace(".", ",")} vez`}>
        {String(vel).replace(".", ",")}×
      </button>
    </div>
  );
}

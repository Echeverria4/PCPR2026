import { useEffect, useRef, useState } from "react";
import { Emoji } from "../../../../../../icones/Emoji";
import type { PropsModulo } from "../../../tipos";
import { TEXTOS } from "./textos";
import type { TextoLeitura } from "./tipos";

/**
 * Módulo "Textos para ler em espanhol" (30/12/26): textos curtos e originais sobre temas da PRF, do nível 1 (frases
 * curtas) ao 3 (tamanho e jeito de prova). Cada texto: parágrafo por parágrafo com a tradução escondida, palavras do
 * texto (com os falsos amigos), voz do aparelho em espanhol e 5 itens de Certo ou Errado no fim.
 */

type Nivel = TextoLeitura["nivel"];
type Resposta = boolean | "branco";
type Tela = { t: "inicio" } | { t: "texto"; id: string } | { t: "itens"; id: string };
interface Feito {
  certas: number;
  erradas: number;
  branco: number;
  quando: string;
}

const NIVEIS: { n: Nivel; nome: string; texto: string }[] = [
  { n: 1, nome: "Começo", texto: "Textos curtos, frases simples" },
  { n: 2, nome: "Médio", texto: "Um pouco maiores, com mais ligações entre as ideias" },
  { n: 3, nome: "Nível de prova", texto: "Tamanho e jeito do texto da prova" },
];

const CHAVE = "prf:leituras-es:v1";
const CHAVE_VEL = "prf:voz-es:devagar";

function lerFeitos(): Record<string, Feito> {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? "{}") as Record<string, Feito>;
  } catch {
    return {};
  }
}

function gravarFeito(id: string, f: Feito) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ ...lerFeitos(), [id]: f }));
  } catch {
    /* sem espaço: vale só agora */
  }
}

const textoPorId = (id: string) => TEXTOS.find((t) => t.id === id);
const contaPalavras = (t: TextoLeitura) => t.paragrafos.reduce((s, p) => s + p.es.split(/\s+/).filter(Boolean).length, 0);
const nota = (f: Feito) => f.certas - f.erradas;

/* ---------- Voz em espanhol ---------- */

const temVoz = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

function vozEspanhol(): SpeechSynthesisVoice | undefined {
  const es = window.speechSynthesis.getVoices().filter((v) => /^es([-_]|$)/i.test(v.lang));
  for (const p of [/natural|neural|online/i, /google/i]) {
    const v = es.find((x) => p.test(x.name));
    if (v) return v;
  }
  return es[0];
}

/** Frases de até ~220 letras: frase longa demais o navegador corta no meio. */
function picar(texto: string): string[] {
  const saida: string[] = [];
  let atual = "";
  for (const f of texto.split(/(?<=[.!?;:])\s+/)) {
    if (atual && (atual + " " + f).length > 220) {
      saida.push(atual);
      atual = f;
    } else atual = atual ? `${atual} ${f}` : f;
  }
  if (atual) saida.push(atual);
  return saida;
}

/** Lê um parágrafo (ou o texto todo, seguindo de um parágrafo para o outro) com a voz do aparelho. */
function useFala(paragrafos: string[]) {
  const [atual, setAtual] = useState<number | null>(null);
  const [tudo, setTudo] = useState(false);
  const [semVozEs, setSemVozEs] = useState(false);
  const [devagar, setDevagar] = useState(() => {
    try {
      return localStorage.getItem(CHAVE_VEL) === "1";
    } catch {
      return false;
    }
  });
  const vez = useRef(0);
  const devagarRef = useRef(devagar);
  devagarRef.current = devagar;

  useEffect(() => {
    if (!temVoz()) return;
    const s = window.speechSynthesis;
    const confere = () => {
      if (s.getVoices().length) setSemVozEs(!vozEspanhol());
    };
    confere();
    s.addEventListener("voiceschanged", confere);
    return () => {
      s.removeEventListener("voiceschanged", confere);
      vez.current++;
      s.cancel();
    };
  }, []);

  const parar = () => {
    vez.current++;
    window.speechSynthesis.cancel();
    setAtual(null);
    setTudo(false);
  };

  const falar = (i: number, seguir: boolean) => {
    const s = window.speechSynthesis;
    const minha = ++vez.current;
    s.cancel();
    if (i >= paragrafos.length) {
      setAtual(null);
      setTudo(false);
      return;
    }
    const pedacos = picar(paragrafos[i]);
    let k = 0;
    const proximo = () => {
      if (vez.current !== minha) return;
      if (k >= pedacos.length) {
        if (seguir) falar(i + 1, true);
        else {
          setAtual(null);
          setTudo(false);
        }
        return;
      }
      const u = new SpeechSynthesisUtterance(pedacos[k++]);
      u.lang = "es-ES";
      const v = vozEspanhol();
      if (v) u.voice = v;
      u.rate = devagarRef.current ? 0.7 : 0.9;
      u.onend = proximo;
      u.onerror = (e) => {
        if (vez.current !== minha || e.error === "interrupted" || e.error === "canceled") return;
        vez.current++;
        setAtual(null);
        setTudo(false);
      };
      s.speak(u);
    };
    setAtual(i);
    setTudo(seguir);
    proximo();
  };

  const trocarVel = () => {
    const novo = !devagar;
    setDevagar(novo);
    try {
      localStorage.setItem(CHAVE_VEL, novo ? "1" : "0");
    } catch {
      /* vale só agora */
    }
  };

  return { atual, tudo, falar, parar, devagar, trocarVel, semVozEs, pode: temVoz() };
}

/* ---------- Módulo ---------- */

export default function ModuloLeituras({ onVoltar }: PropsModulo) {
  const [tela, setTela] = useState<Tela>({ t: "inicio" });
  const [feitos, setFeitos] = useState<Record<string, Feito>>(lerFeitos);

  const ir = (t: Tela) => {
    setTela(t);
    window.scrollTo({ top: 0 });
  };
  const concluir = (id: string, f: Feito) => {
    gravarFeito(id, f);
    setFeitos(lerFeitos());
  };

  const texto = tela.t === "inicio" ? undefined : textoPorId(tela.id);

  return (
    <div className="prf-aulas-tela prf-inf prf-le">
      <nav className="prf-aulas-nav">
        {tela.t === "inicio" || !texto ? (
          <button className="prf-voltar" onClick={onVoltar}>
            ← Voltar às aulas
          </button>
        ) : tela.t === "itens" ? (
          <button className="prf-voltar" onClick={() => ir({ t: "texto", id: texto.id })}>
            ← Voltar ao texto
          </button>
        ) : (
          <button className="prf-voltar" onClick={() => ir({ t: "inicio" })}>
            ← Todos os textos
          </button>
        )}
      </nav>
      {(tela.t === "inicio" || !texto) && <Inicio feitos={feitos} ir={ir} />}
      {tela.t === "texto" && texto && <Leitura key={texto.id} texto={texto} feito={feitos[texto.id]} ir={ir} />}
      {tela.t === "itens" && texto && <Itens key={texto.id} texto={texto} ir={ir} concluir={concluir} feitos={feitos} />}
    </div>
  );
}

/* ---------- Início: lista por nível ---------- */

function Inicio({ feitos, ir }: { feitos: Record<string, Feito>; ir: (t: Tela) => void }) {
  const lidos = TEXTOS.filter((t) => feitos[t.id]).length;
  return (
    <>
      <header className="prf-inf-cabeca">
        <span className="prf-inf-cabeca-icone" aria-hidden="true">
          <Emoji e="📖" />
        </span>
        <div className="prf-inf-cabeca-texto">
          <p className="prf-inf-olho">Módulo · Espanhol</p>
          <h2 className="prf-inf-titulo">Textos para ler em espanhol</h2>
          <p className="prf-inf-sub">
            Textos curtos sobre trânsito e segurança, para acostumar o olho com a língua. Comece pelo nível 1 e suba
            aos poucos.
          </p>
        </div>
      </header>

      <section className="prf-inf-bloco">
        <h3 className="prf-inf-bloco-titulo">Como usar</h3>
        <ol className="prf-le-passos">
          <li>Leia um parágrafo em espanhol, sem pressa.</li>
          <li>
            Travou? Toque em <strong>Ver em português</strong>.
          </li>
          <li>No fim, responda 5 itens de Certo ou Errado, como na prova.</li>
        </ol>
        <p className="prf-le-placar">
          {lidos} de {TEXTOS.length} textos feitos
        </p>
      </section>

      {NIVEIS.map(({ n, nome, texto }) => {
        const lista = TEXTOS.filter((t) => t.nivel === n);
        if (!lista.length) return null;
        return (
          <section key={n} className={`prf-le-nivel prf-le-n${n}`}>
            <h3 className="prf-le-nivel-titulo">
              <span className="prf-le-nivel-num">Nível {n}</span> {nome}
            </h3>
            <p className="prf-le-nivel-texto">{texto}</p>
            <div className="prf-le-lista">
              {lista.map((t) => {
                const f = feitos[t.id];
                return (
                  <button key={t.id} className="prf-le-card" onClick={() => ir({ t: "texto", id: t.id })}>
                    <span className="prf-le-card-titulo" lang="es">
                      {t.titulo}
                    </span>
                    <span className="prf-le-card-pt">{t.tituloPt}</span>
                    <span className="prf-le-card-meta">
                      {contaPalavras(t)} palavras
                      {f ? (
                        <strong className="prf-le-feito">
                          {" "}
                          · ✓ Feito · {f.certas} de {t.itens.length}
                        </strong>
                      ) : (
                        " · Ler →"
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="prf-le-rodape">
        Terminou o nível 3? Os textos da prova de 2021 estão em Treino → Provas anteriores.
      </p>
    </>
  );
}

/* ---------- Leitura do texto ---------- */

function Leitura({ texto, feito, ir }: { texto: TextoLeitura; feito?: Feito; ir: (t: Tela) => void }) {
  const [abertos, setAbertos] = useState<Set<number>>(new Set());
  const fala = useFala(texto.paragrafos.map((p) => p.es));
  const todos = abertos.size === texto.paragrafos.length;
  const falsos = texto.palavras.filter((p) => p.falso);
  const comuns = texto.palavras.filter((p) => !p.falso);

  const alternar = (i: number) =>
    setAbertos((a) => {
      const novo = new Set(a);
      if (novo.has(i)) novo.delete(i);
      else novo.add(i);
      return novo;
    });

  return (
    <>
      <header className="prf-inf-lista-cabeca">
        <p className="prf-inf-olho">
          Nível {texto.nivel} · {NIVEIS[texto.nivel - 1].nome} · {contaPalavras(texto)} palavras
        </p>
        <h2 className="prf-inf-titulo" lang="es">
          {texto.titulo}
        </h2>
        <p className="prf-inf-sub">{texto.tituloPt}</p>
      </header>

      <div className="prf-le-ferramentas">
        {fala.pode && (
          <>
            {fala.tudo ? (
              <button className="prf-le-botao prf-le-botao-forte" onClick={fala.parar}>
                ⏸ Parar
              </button>
            ) : (
              <button className="prf-le-botao prf-le-botao-forte" onClick={() => fala.falar(0, true)}>
                ▶ Ouvir o texto em espanhol
              </button>
            )}
            <button className="prf-le-botao" aria-pressed={fala.devagar} onClick={fala.trocarVel}>
              🐢 Devagar
            </button>
          </>
        )}
        <button className="prf-le-botao" onClick={() => setAbertos(todos ? new Set() : new Set(texto.paragrafos.map((_, i) => i)))}>
          {todos ? "Esconder as traduções" : "Ver todas as traduções"}
        </button>
      </div>
      {fala.pode && fala.semVozEs && (
        <p className="prf-le-aviso">Seu aparelho não tem voz em espanhol instalada: a leitura pode sair com sotaque.</p>
      )}

      <div className="prf-le-texto">
        {texto.paragrafos.map((p, i) => (
          <div key={i} className={`prf-le-par${fala.atual === i ? " prf-le-falando" : ""}`}>
            <p className="prf-le-es" lang="es">
              {p.es}
            </p>
            {abertos.has(i) && <p className="prf-le-pt">{p.pt}</p>}
            <div className="prf-le-par-botoes">
              <button className="prf-le-mini" aria-expanded={abertos.has(i)} onClick={() => alternar(i)}>
                {abertos.has(i) ? "Esconder o português" : "Ver em português"}
              </button>
              {fala.pode && (
                <button
                  className="prf-le-mini"
                  onClick={() => (fala.atual === i && !fala.tudo ? fala.parar() : fala.falar(i, false))}
                >
                  {fala.atual === i && !fala.tudo ? "⏸ Parar" : "🔊 Ouvir"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <section className="prf-inf-bloco">
        <h3 className="prf-inf-bloco-titulo">Palavras do texto</h3>
        {falsos.length > 0 && (
          <>
            <p className="prf-le-sub">⚠️ Falsos amigos: parecem português, mas querem dizer outra coisa.</p>
            <ul className="prf-le-palavras">
              {falsos.map((w) => (
                <li key={w.es} className="prf-le-falso">
                  <span className="prf-le-pal-es" lang="es">
                    {w.es}
                  </span>
                  <span className="prf-le-pal-pt">= {w.pt}</span>
                  {w.nota && <span className="prf-le-pal-nota">{w.nota}</span>}
                </li>
              ))}
            </ul>
          </>
        )}
        {comuns.length > 0 && (
          <ul className="prf-le-palavras">
            {comuns.map((w) => (
              <li key={w.es}>
                <span className="prf-le-pal-es" lang="es">
                  {w.es}
                </span>
                <span className="prf-le-pal-pt">= {w.pt}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="prf-le-fim">
        <button
          className="botao botao-ouro"
          onClick={() => {
            fala.parar();
            ir({ t: "itens", id: texto.id });
          }}
        >
          {feito ? "Refazer os 5 itens →" : "Responder os 5 itens →"}
        </button>
        {feito && (
          <span className="prf-le-ultima">
            Última vez: {feito.certas} certas, {feito.erradas} erradas · nota {nota(feito)}
          </span>
        )}
      </div>
    </>
  );
}

/* ---------- Itens de Certo ou Errado ---------- */

function Itens({
  texto,
  ir,
  concluir,
  feitos,
}: {
  texto: TextoLeitura;
  ir: (t: Tela) => void;
  concluir: (id: string, f: Feito) => void;
  feitos: Record<string, Feito>;
}) {
  const [pos, setPos] = useState(0);
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const total = texto.itens.length;

  if (pos >= total) {
    const certas = texto.itens.filter((it, i) => respostas[i] === it.certo).length;
    const branco = respostas.filter((r) => r === "branco").length;
    const erradas = total - certas - branco;
    const seguinte = TEXTOS.find((t) => t.id !== texto.id && !feitos[t.id]);
    return (
      <>
        <header className="prf-inf-lista-cabeca">
          <h2 className="prf-inf-titulo">Resultado</h2>
          <p className="prf-inf-sub" lang="es">
            {texto.titulo}
          </p>
        </header>
        <section className="prf-inf-bloco prf-le-resultado">
          <p className="prf-le-nota">
            {certas} de {total} certas
          </p>
          <p>
            {erradas} {erradas === 1 ? "errada" : "erradas"} · {branco} em branco · nota líquida {certas - erradas}
          </p>
          <p className="prf-le-sub">Na prova, cada erro anula um acerto. Em branco não soma nem tira.</p>
        </section>
        <div className="prf-inf-vazio-botoes">
          {seguinte && (
            <button className="botao botao-ouro" onClick={() => ir({ t: "texto", id: seguinte.id })}>
              Próximo texto →
            </button>
          )}
          <button className="botao" onClick={() => ir({ t: "texto", id: texto.id })}>
            Reler o texto
          </button>
          <button className="botao" onClick={() => ir({ t: "inicio" })}>
            Todos os textos
          </button>
        </div>
      </>
    );
  }

  const it = texto.itens[pos];
  const r = respostas[pos];
  const respondeu = r !== undefined;
  const acertou = r === it.certo;

  const responder = (v: Resposta) => setRespostas((a) => {
    const novas = [...a];
    novas[pos] = v;
    return novas;
  });
  const avancar = () => {
    if (pos + 1 >= total) {
      const certas = texto.itens.filter((x, i) => respostas[i] === x.certo).length;
      const branco = respostas.filter((x) => x === "branco").length;
      const d = new Date();
      const quando = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      concluir(texto.id, { certas, erradas: total - certas - branco, branco, quando });
    }
    setPos(pos + 1);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <header className="prf-inf-lista-cabeca">
        <h2 className="prf-inf-titulo">Certo ou Errado?</h2>
        <p className="prf-inf-sub">Julgue o item de acordo com o texto.</p>
        <div className="prf-inf-progresso">
          <span className="prf-medidor" aria-hidden="true">
            <span style={{ width: `${(pos / total) * 100}%` }} />
          </span>
          <span>
            {pos + 1} de {total}
          </span>
        </div>
      </header>

      <details className="prf-le-ver-texto">
        <summary>Ver o texto em espanhol</summary>
        {texto.paragrafos.map((p, i) => (
          <p key={i} lang="es">
            {p.es}
          </p>
        ))}
      </details>

      <div className="prf-inf-teste-card">
        <p className="prf-inf-teste-texto">{it.texto}</p>
      </div>
      <div className="prf-inf-opcoes">
        {[true, false].map((v) => {
          const certa = respondeu && v === it.certo;
          const errada = respondeu && r === v && v !== it.certo;
          return (
            <button
              key={String(v)}
              className={`prf-inf-opcao${certa ? " prf-inf-certa" : ""}${errada ? " prf-inf-errada" : ""}`}
              disabled={respondeu}
              onClick={() => responder(v)}
            >
              {v ? "Certo" : "Errado"}
              {certa && " ✓"}
              {errada && " ✗"}
            </button>
          );
        })}
      </div>
      {!respondeu && (
        <button className="prf-le-branco" onClick={() => responder("branco")}>
          Deixar em branco
        </button>
      )}
      {respondeu && (
        <div className={`prf-inf-retorno ${acertou ? "prf-inf-retorno-ok" : "prf-inf-retorno-erro"}`} role="status">
          <strong>
            {acertou ? "✓ Acertou!" : r === "branco" ? `Em branco. O item está ${it.certo ? "certo" : "errado"}.` : `✗ O item está ${it.certo ? "certo" : "errado"}.`}
          </strong>
          <p>{it.explicacao}</p>
          <button className="botao botao-ouro" onClick={avancar}>
            {pos + 1 < total ? "Próximo →" : "Ver o resultado"}
          </button>
        </div>
      )}
    </>
  );
}

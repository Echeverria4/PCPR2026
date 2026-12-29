import { useEffect, useMemo, useState } from "react";
import type { Confianca, QuizMode } from "../lib/types";
import { ROTULO_CONFIANCA } from "../data/retaFinal";
import type { ProgressoCurso } from "../prf/cursos/completo/armazenamento";
import { EVENTO_FAVORITAS, type FavoritasCurso } from "../prf/cursos/completo/favoritas";
import { DADOS } from "../prf/cursos/completo/prf-policial/index";
import type { QuestaoCurso } from "../prf/cursos/completo/tipos";
import LeiNoTexto from "../prf/cursos/completo/prf-policial/livro/LeiNoTexto";
import AvisoLei from "../prf/cursos/completo/prf-policial/livro/AvisoLei";

/**
 * Histórico de questões (28/12/26): toda questão já respondida, da mais recente para a mais antiga, com a última
 * resposta (certa, errada ou em branco). Ao abrir, mostra o enunciado, o gabarito, o que foi marcado e o comentário.
 * Lê o progresso da PRF Policial (fim da aula, Treino e simulado gravam ali). Em Certo/Errado, o que foi marcado sai
 * do acerto: acertou = o gabarito; errou = o outro.
 * Com soFavoritas (29/12/26, aba Favoritas): só as questões com estrela, na ordem em que foram favoritadas, inclusive as
 * ainda não respondidas, e o botão de treinar só elas.
 */

type Resultado = "certa" | "errada" | "branco";
type Filtro = "todas" | Resultado;

interface Evento {
  resultado: Resultado;
  em: string;
  modo?: QuizMode;
  confianca?: Confianca;
}

interface ItemHistorico {
  q: QuestaoCurso;
  /** Do mais antigo para o mais novo. */
  eventos: Evento[];
  /** null: favorita ainda não respondida. */
  ultimo: Evento | null;
}

const POR_VEZ = 30;
const ICONE: Record<Resultado, string> = { certa: "✓", errada: "✗", branco: "○" };
const ROTULO: Record<Resultado, string> = { certa: "Certa", errada: "Errada", branco: "Em branco" };

const semAcento = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function diaDe(iso: string): string {
  const d = new Date(iso);
  const hoje = new Date();
  const ontem = new Date();
  ontem.setDate(hoje.getDate() - 1);
  if (d.toDateString() === hoje.toDateString()) return "Hoje";
  if (d.toDateString() === ontem.toDateString()) return "Ontem";
  return d.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit" });
}

const hora = (iso: string) => new Date(iso).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
const diaCurto = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });

function montar(progresso: ProgressoCurso): { itens: ItemHistorico[]; foraDoBanco: number } {
  const porId = new Map(DADOS.banco.questoes.map((q) => [q.id, q]));
  const eventos = new Map<string, Evento[]>();
  const juntar = (id: string, e: Evento) => eventos.set(id, [...(eventos.get(id) ?? []), e]);
  for (const t of progresso.todasAsRespostas()) {
    juntar(t.questionId, { resultado: t.acertou ? "certa" : "errada", em: t.respondidaEm, modo: t.modo, confianca: t.confianca });
  }
  for (const b of progresso.emBrancoHistorico()) juntar(b.questionId, { resultado: "branco", em: b.respondidaEm });

  const itens: ItemHistorico[] = [];
  let foraDoBanco = 0;
  for (const [id, lista] of eventos) {
    const q = porId.get(id);
    if (!q) {
      foraDoBanco++;
      continue;
    }
    lista.sort((a, b) => Date.parse(a.em) - Date.parse(b.em));
    itens.push({ q, eventos: lista, ultimo: lista[lista.length - 1] });
  }
  const quando = (it: ItemHistorico) => (it.ultimo ? Date.parse(it.ultimo.em) : 0);
  itens.sort((a, b) => quando(b) - quando(a));
  return { itens, foraDoBanco };
}

function marcada(q: QuestaoCurso, r: Resultado): string | null {
  if (r === "branco" || q.alternativas.length !== 2) return null;
  return q.alternativas[r === "certa" ? q.correta : 1 - q.correta];
}

function Estrela({ id, favoritas }: { id: string; favoritas: FavoritasCurso }) {
  const ativa = favoritas.tem(id);
  return (
    <div className="cx-hist-fav-linha">
      <button
        type="button"
        className={`questao-favorita ${ativa ? "questao-favorita-ativa" : ""}`}
        aria-pressed={ativa}
        onClick={() => favoritas.alternar(id)}
      >
        {ativa ? "★ Favorita (toque para tirar)" : "☆ Favoritar"}
      </button>
    </div>
  );
}

function Detalhe({ item, favoritas }: { item: ItemHistorico; favoritas: FavoritasCurso }) {
  const { q, ultimo, eventos } = item;
  const certoErrado = q.alternativas.length === 2;
  const gabarito = certoErrado ? q.alternativas[q.correta] : `${"ABCDE"[q.correta]}) ${q.alternativas[q.correta]}`;
  const voce = ultimo ? marcada(q, ultimo.resultado) : null;
  return (
    <div className="cx-hist-detalhe">
      <Estrela id={q.id} favoritas={favoritas} />
      <p className="questao-enunciado">{q.enunciado}</p>
      {!certoErrado && (
        <ol className="cx-hist-alts" type="A">
          {q.alternativas.map((a, i) => (
            <li key={i} className={i === q.correta ? "cx-hist-alt-certa" : undefined}>
              {a}
            </li>
          ))}
        </ol>
      )}
      <p className={`cx-hist-resposta cx-hist-${ultimo?.resultado ?? "nunca"}`}>
        <strong>Gabarito: {gabarito}.</strong>{" "}
        {!ultimo
          ? "Você ainda não respondeu esta questão."
          : ultimo.resultado === "branco"
          ? "Você deixou em branco."
          : voce
            ? `Você marcou ${voce} (${ultimo.resultado === "certa" ? "acertou" : "errou"}).`
            : `Você ${ultimo.resultado === "certa" ? "acertou" : "errou"}.`}
        {ultimo?.confianca && ` Confiança: ${ROTULO_CONFIANCA[ultimo.confianca]}.`}
      </p>
      {eventos.length > 1 && (
        <p className="cx-hist-vezes">
          Suas respostas ({eventos.length} vezes):{" "}
          {eventos.map((e, i) => (
            <span key={i} className={`cx-hist-marca cx-hist-${e.resultado}`} title={`${ROTULO[e.resultado]} em ${diaCurto(e.em)}`}>
              {ICONE[e.resultado]} {diaCurto(e.em)}
            </span>
          ))}
        </p>
      )}
      <div className="explicacao">
        <AvisoLei id={q.id} />
        <LeiNoTexto texto={q.explicacao} materia={q.materia} contexto={q.enunciado} />
        {q.explicacaoErradas && (
          <p className="explicacao-erradas">
            <strong>Por que as outras estão erradas:</strong>{" "}
            <LeiNoTexto texto={q.explicacaoErradas} materia={q.materia} contexto={q.enunciado} />
          </p>
        )}
        {(q.pegadinha || q.conhecimento || q.subassunto || q.raciocinio) && (
          <div className="explicacao-extra">
            {q.subassunto && (
              <p>
                <strong>Assunto:</strong> {q.topico} › {q.subassunto}
              </p>
            )}
            {q.raciocinio && (
              <p>
                <strong>Raciocínio exigido:</strong> {q.raciocinio}
              </p>
            )}
            {q.pegadinha && (
              <p>
                <strong>Armadilha:</strong> {q.pegadinha}
              </p>
            )}
            {q.conhecimento && (
              <p>
                <strong>O que precisava estar consolidado:</strong> {q.conhecimento}
              </p>
            )}
          </div>
        )}
        {q.prova && (
          <p className="explicacao-prova">
            {q.fonte}. Gabarito oficial {q.prova.gabaritoStatus}: {q.prova.gabaritoOficial}.
            {q.prova.equivalentes.length > 0 && ` Nos outros cadernos: ${q.prova.equivalentes.join("; ")}.`}
          </p>
        )}
      </div>
    </div>
  );
}

function Linha({
  item,
  nomes,
  favoritas,
  favorita,
  comDia,
}: {
  item: ItemHistorico;
  nomes: Record<string, string>;
  favoritas: FavoritasCurso;
  favorita: boolean;
  /** Lista sem os grupos por dia (aba Favoritas): mostra o dia da última resposta no lugar da hora. */
  comDia?: boolean;
}) {
  const [aberta, setAberta] = useState(false);
  const { q, ultimo } = item;
  return (
    <li className={`cx-hist-item cx-hist-${ultimo?.resultado ?? "nunca"}`}>
      <details onToggle={(e) => setAberta(e.currentTarget.open)}>
        <summary>
          <span className="cx-hist-icone" aria-label={ultimo ? ROTULO[ultimo.resultado] : "Ainda não respondida"}>
            {ultimo ? ICONE[ultimo.resultado] : "•"}
          </span>
          <span className="cx-hist-texto">
            <span className="cx-hist-onde">
              {favorita && (
                <span className="cx-hist-estrela" aria-label="Favorita">
                  ★{" "}
                </span>
              )}
              {nomes[q.materia] ?? q.materia} · {q.topico}
              {ultimo?.modo === "simulado" && " · no simulado"}
            </span>
            <span className="cx-hist-enunciado">{q.enunciado}</span>
          </span>
          <span className="cx-hist-hora">{!ultimo ? "nova" : comDia ? diaCurto(ultimo.em) : hora(ultimo.em)}</span>
        </summary>
        {aberta && <Detalhe item={item} favoritas={favoritas} />}
      </details>
    </li>
  );
}

export default function HistoricoQuestoes({
  progresso,
  favoritas,
  nomes,
  rodada,
  soFavoritas = false,
  onTreinar,
}: {
  progresso: ProgressoCurso;
  favoritas: FavoritasCurso;
  nomes: Record<string, string>;
  /** Muda a cada treino que termina, para reler o progresso. */
  rodada: number;
  soFavoritas?: boolean;
  /** Treina uma lista de questões (aba Favoritas). */
  onTreinar?: (ids: string[]) => void;
}) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const historico = useMemo(() => montar(progresso), [progresso, rodada]);
  const [trocas, setTrocas] = useState(0);
  useEffect(() => {
    const reler = () => setTrocas((n) => n + 1);
    window.addEventListener(EVENTO_FAVORITAS, reler);
    return () => window.removeEventListener(EVENTO_FAVORITAS, reler);
  }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const listaFav = useMemo(() => favoritas.lista(), [favoritas, trocas, rodada]);
  const idsFav = useMemo(() => new Set(listaFav.map((f) => f.id)), [listaFav]);
  const { itens, foraDoBanco } = useMemo(() => {
    if (!soFavoritas) return historico;
    const doHistorico = new Map(historico.itens.map((it) => [it.q.id, it]));
    const porId = new Map(DADOS.banco.questoes.map((q) => [q.id, q]));
    const lista: ItemHistorico[] = [];
    let fora = 0;
    for (const f of listaFav) {
      const it = doHistorico.get(f.id);
      const q = it?.q ?? porId.get(f.id);
      if (!q) fora++;
      else lista.push(it ?? { q, eventos: [], ultimo: null });
    }
    return { itens: lista, foraDoBanco: fora };
  }, [soFavoritas, historico, listaFav]);
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [materia, setMateria] = useState("");
  const [busca, setBusca] = useState("");
  const [mostrar, setMostrar] = useState(POR_VEZ);

  const conta = useMemo(() => {
    const c: Record<Filtro, number> = { todas: 0, certa: 0, errada: 0, branco: 0 };
    for (const it of itens) {
      if (materia && (nomes[it.q.materia] ?? it.q.materia) !== materia) continue;
      c.todas++;
      if (it.ultimo) c[it.ultimo.resultado]++;
    }
    return c;
  }, [itens, materia, nomes]);

  const materiasPresentes = useMemo(
    () => [...new Set(itens.map((it) => nomes[it.q.materia] ?? it.q.materia))].sort((a, b) => a.localeCompare(b, "pt-BR")),
    [itens, nomes],
  );

  const filtrados = useMemo(() => {
    const termo = semAcento(busca.trim());
    return itens.filter(
      (it) =>
        (soFavoritas || filtro === "todas" || it.ultimo?.resultado === filtro) &&
        (!materia || (nomes[it.q.materia] ?? it.q.materia) === materia) &&
        (!termo || semAcento(`${it.q.enunciado} ${it.q.topico}`).includes(termo)),
    );
  }, [itens, filtro, materia, busca, nomes]);

  if (itens.length === 0) {
    return (
      <p className="cx-vazio">
        {soFavoritas
          ? "Você ainda não tem favoritas. Toque em ☆ Favoritar numa questão (no fim da aula, no Treino, no simulado ou no Histórico) e ela fica guardada aqui."
          : "Você ainda não respondeu nenhuma questão. Elas aparecem aqui assim que você responder."}
      </p>
    );
  }

  const visiveis = filtrados.slice(0, mostrar);
  const grupos: { dia: string; itens: ItemHistorico[] }[] = [];
  for (const it of visiveis) {
    const dia = soFavoritas || !it.ultimo ? "" : diaDe(it.ultimo.em);
    const ultimoGrupo = grupos[grupos.length - 1];
    if (ultimoGrupo?.dia === dia) ultimoGrupo.itens.push(it);
    else grupos.push({ dia, itens: [it] });
  }

  const FILTROS: { id: Filtro; rotulo: string }[] = [
    { id: "todas", rotulo: "Todas" },
    { id: "certa", rotulo: "✓ Certas" },
    { id: "errada", rotulo: "✗ Erradas" },
    { id: "branco", rotulo: "○ Em branco" },
  ];

  return (
    <div className="cx-hist">
      {!soFavoritas && (
      <ul className="cx-chips" aria-label="Mostrar">
        {FILTROS.map((f) => (
          <li key={f.id}>
            <button
              type="button"
              aria-pressed={filtro === f.id}
              onClick={() => {
                setFiltro(f.id);
                setMostrar(POR_VEZ);
              }}
            >
              {f.rotulo} <span className="cx-chip-n">{conta[f.id]}</span>
            </button>
          </li>
        ))}
      </ul>
      )}

      <div className="cx-hist-campos">
        <label className="cx-campo">
          <span className="cx-campo-rotulo">Matéria</span>
          <select
            value={materia}
            onChange={(e) => {
              setMateria(e.target.value);
              setMostrar(POR_VEZ);
            }}
          >
            <option value="">Todas as matérias</option>
            {materiasPresentes.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className="cx-campo">
          <span className="cx-campo-rotulo">Procurar</span>
          <input
            type="search"
            value={busca}
            placeholder="Palavra do enunciado ou do assunto"
            onChange={(e) => {
              setBusca(e.target.value);
              setMostrar(POR_VEZ);
            }}
          />
        </label>
      </div>

      {soFavoritas ? (
        <>
          <p className="cx-hist-nota">
            {filtrados.length === 1 ? "1 favorita" : `${filtrados.length} favoritas`}, da mais nova para a mais antiga.
            Toque numa questão para ver o gabarito e o comentário.
          </p>
          {onTreinar && filtrados.length > 0 && (
            <button
              type="button"
              className="botao botao-ouro cx-treino-iniciar"
              onClick={() => onTreinar(filtrados.map((it) => it.q.id))}
            >
              Treinar {filtrados.length === 1 ? "esta favorita" : `as ${filtrados.length} favoritas`} →
            </button>
          )}
        </>
      ) : (
        <p className="cx-hist-nota">
          Vale a última resposta de cada questão. Toque numa questão para ver o gabarito e o comentário.
        </p>
      )}

      {filtrados.length === 0 && <p className="cx-vazio">Nenhuma questão com esses filtros.</p>}

      {grupos.map((g) => (
        <section key={g.dia || "lista"} className="cx-hist-dia">
          {g.dia && <h3 className="cx-hist-dia-titulo">{g.dia}</h3>}
          <ul className="cx-hist-lista">
            {g.itens.map((it) => (
              <Linha
                key={it.q.id}
                item={it}
                nomes={nomes}
                favoritas={favoritas}
                favorita={idsFav.has(it.q.id)}
                comDia={soFavoritas}
              />
            ))}
          </ul>
        </section>
      ))}

      {filtrados.length > mostrar && (
        <button type="button" className="botao cx-hist-mais" onClick={() => setMostrar((m) => m + POR_VEZ)}>
          Mostrar mais ({filtrados.length - mostrar} restantes)
        </button>
      )}

      {foraDoBanco > 0 && (
        <p className="cx-hist-nota">
          {soFavoritas
            ? foraDoBanco === 1
              ? "1 favorita saiu do banco e não aparece aqui."
              : `${foraDoBanco} favoritas saíram do banco e não aparecem aqui.`
            : foraDoBanco === 1
              ? "1 questão respondida antes saiu do banco e não aparece aqui."
              : `${foraDoBanco} questões respondidas antes saíram do banco e não aparecem aqui.`}
        </p>
      )}
    </div>
  );
}

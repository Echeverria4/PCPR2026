import { useMemo, useState, type CSSProperties } from "react";
import { TOTAIS_TEMAS_POL } from "../../../banco/totaisTemas";
import { TextoEmoji } from "../../../icones/Emoji";
import { useAgora, useEstudo } from "../../aulas/estudo";
import { corDoGrupo, nomeAula } from "../../aulas/rotulos";
import type { AulaCurso, GrupoCurso } from "../../aulas/tipos";
import { feitasNaSemana, lerProgresso as lerRedacao } from "../completo/prf-policial/redacao/progresso";
import { ultimaResposta } from "../completo/sessoes";
import type { QuestaoCurso, TentativaCurso } from "../completo/tipos";
import { DIA_CURTO, NOME_DIA, chaveDia, indiceDia, meiaNoite, type Destino } from "./plano";
import {
  DIAS_RITMO,
  LIMITE_ERRADAS,
  METADE_DIA,
  QUESTOES_DIA,
  estadoTrilha,
  gravarTrilha,
  lerTrilha,
  materiaDaVez,
  montarBlocos,
  previsaoPorRitmo,
  ritmo,
  tarefasDoDia,
  type Bloco,
  type DefBloco,
  type Guardado,
  type Tarefa,
  type TipoTarefa,
} from "./trilha";

/*
 * Trilha das videoaulas da PRF 2 (31/12/26): o cronograma do curso segue os blocos de vídeo na ordem do estudante.
 * Mostra o progresso igual ao da aba Aulas, o que fazer hoje (vídeos e questões; sábado redação; domingo erradas e
 * foco) e onde focar, pelo acerto de cada conteúdo.
 */

interface Props {
  /** Catálogo das aulas da PRF 2. */
  grupos: GrupoCurso[];
  /** Matérias do conteúdo (banco): dão o nome de cada conteúdo no "Onde focar". */
  gruposConteudo: GrupoCurso[];
  questoes: QuestaoCurso[];
  /** Questões do fim de cada aula em vídeo (ids do banco). */
  fixacao?: Record<string, string[]>;
  daLista: (ids: string[]) => QuestaoCurso[];
  tentativas: TentativaCurso[];
  erradas: number;
  onIr: (destino: Destino, grupo: string | null, aula?: AulaCurso) => boolean | void;
  /** Abre um treino com a lista; false = lista vazia. */
  onTreinar: (lista: QuestaoCurso[], quantidade: number) => boolean;
  /** Refaz as erradas mais recentes, até o limite; false = fila vazia. */
  onErradas: (limite: number) => boolean;
  onNovas: () => void;
  onPlanoLivre: () => void;
}

/** Cada conteúdo é medido depois de tantas respostas, pela nota líquida (certas − erradas), em % das respostas. */
const MIN_FEITAS = 10;
const FRACO = 40;
const BOM = 70;

const NOME_TEMA = new Map(TOTAIS_TEMAS_POL.flatMap((m) => m.temas.map((t) => [t.aula, t.nome] as const)));
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);
const largura = (p: number): CSSProperties => ({ width: `${p}%` });
const dataCurta = (ms: number) => new Date(ms).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
const liquida = (feitas: number, certas: number) => certas - (feitas - certas);
const n1 = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

function doBloco(def: DefBloco, q: QuestaoCurso) {
  return (
    def.materias.includes(q.materia) &&
    (!def.soConteudo || def.soConteudo.includes(q.aula)) &&
    !def.foraConteudo?.includes(q.aula)
  );
}

function contar(lista: QuestaoCurso[], ultima: Map<string, boolean>) {
  let feitas = 0;
  let certas = 0;
  for (const q of lista) {
    const u = ultima.get(q.id);
    if (u === undefined) continue;
    feitas++;
    if (u) certas++;
  }
  return { feitas, certas };
}

interface Foco {
  aula: string;
  nome: string;
  materia: string;
  feitas: number;
  certas: number;
  p: number;
  questoes: QuestaoCurso[];
}

const ROTULO_TAREFA: Record<TipoTarefa, string> = {
  videos: "🎬",
  questoes: "🎯",
  redacao: "✍️",
  erros: "🔁",
  foco: "📍",
};

const SEMANA = [
  { icones: "🎬🎯", texto: "vídeos e questões" },
  { icones: "✍️", texto: "redação" },
  { icones: "🔁📍", texto: "erradas e foco" },
];

export default function TrilhaCurso({
  grupos,
  gruposConteudo,
  questoes,
  fixacao,
  daLista,
  tentativas,
  erradas,
  onIr,
  onTreinar,
  onErradas,
  onNovas,
  onPlanoLivre,
}: Props) {
  const estudo = useEstudo();
  const agora = useAgora(estudo.ativo !== null && estudo.ativo.desde !== null);
  const [guardado, setGuardado] = useState<Guardado>(() => lerTrilha());
  const [aviso, setAviso] = useState<string | null>(null);

  const vistos = useMemo(() => new Set(estudo.vistos), [estudo.vistos]);
  const lidas = useMemo(() => new Set(guardado.lidas), [guardado.lidas]);
  const blocos = useMemo(() => montarBlocos(grupos), [grupos]);
  const est = useMemo(() => estadoTrilha(blocos, vistos, lidas), [blocos, vistos, lidas]);
  const ultima = useMemo(() => ultimaResposta(tentativas), [tentativas]);
  const porBloco = useMemo(() => blocos.map((b) => questoes.filter((q) => doBloco(b.def, q))), [blocos, questoes]);

  const hoje = meiaNoite(agora);
  const d = indiceDia(agora);
  const diaChave = chaveDia(agora);
  const porDia = useMemo(() => ritmo(blocos, estudo.vistosEm, agora), [blocos, estudo.vistosEm, agora]);
  const previsao = useMemo(() => previsaoPorRitmo(blocos, est, porDia, agora), [blocos, est, porDia, agora]);
  const vistosHoje = useMemo(
    () => blocos.reduce((s, b) => s + b.aulas.reduce((t, x) => t + x.aula.blocos.filter((p) => (estudo.vistosEm[p.id] ?? 0) >= hoje).length, 0), 0),
    [blocos, estudo.vistosEm, hoje],
  );
  // eslint-disable-next-line react-hooks/exhaustive-deps -- a redação é lida de novo a cada dia (e ao voltar para a aba)
  const redacaoFeita = useMemo(() => feitasNaSemana(lerRedacao(), new Date(agora)).length > 0, [diaChave]);

  // Nome de cada conteúdo do banco: "Matéria · Aula n · tema".
  const nomes = useMemo(() => {
    const m = new Map<string, { nome: string; materia: string }>();
    for (const g of gruposConteudo)
      for (const a of g.aulas) {
        const tema = NOME_TEMA.get(a.id) ?? a.nome.replace(/\s*…\s*$/, "").trim();
        m.set(a.id, { nome: `Aula ${a.n}${tema ? ` · ${tema}` : ""}`, materia: g.nome });
      }
    return m;
  }, [gruposConteudo]);

  // Onde focar: conteúdos da trilha com 10+ respostas, da menor nota líquida para a maior.
  const focos = useMemo(() => {
    const porAula = new Map<string, QuestaoCurso[]>();
    for (const lista of porBloco) for (const q of lista) porAula.set(q.aula, [...(porAula.get(q.aula) ?? []), q]);
    const out: Foco[] = [];
    for (const [aula, lista] of porAula) {
      const { feitas, certas } = contar(lista, ultima);
      if (feitas < MIN_FEITAS) continue;
      const p = pct(liquida(feitas, certas), feitas);
      if (p >= BOM) continue;
      const nome = nomes.get(aula);
      out.push({ aula, nome: nome?.nome ?? aula, materia: nome?.materia ?? "", feitas, certas, p, questoes: lista });
    }
    return out.sort((a, b) => a.p - b.p || b.feitas - a.feitas).slice(0, 3);
  }, [porBloco, ultima, nomes]);

  const atual = est.atual >= 0 ? blocos[est.atual] : null;
  const pAtual = est.atual >= 0 ? est.progresso[est.atual] : null;
  const vez = materiaDaVez(est, agora);
  // Questões do bloco atual: as do fim de cada aula já terminada nele (só o conteúdo visto).
  const listaBloco = useMemo(() => {
    if (!pAtual || !fixacao) return [];
    return daLista([...new Set(pAtual.aulasFeitas.flatMap((a) => fixacao[a.id] ?? []))]);
  }, [pAtual, fixacao, daLista]);
  const listaVez = vez !== null ? porBloco[vez] : [];
  const temAulas = !!atual && !atual.def.novas && !!pAtual && pAtual.aulasFeitas.length > 0;

  const tarefas = tarefasDoDia(d, blocos, est, agora);
  const feitosHoje = new Set(guardado.feitos[diaChave] ?? []);
  const feita = (t: Tarefa) => feitosHoje.has(t.id) || (t.id === "redacao" && redacaoFeita);
  const quantasFeitas = tarefas.filter(feita).length;

  const discursiva = useMemo(() => {
    const g = grupos.find((x) => x.id === "discursiva");
    if (!g) return null;
    const aulas = g.aulas.filter((a) => a.blocos.length > 0);
    const total = aulas.reduce((s, a) => s + a.blocos.length, 0);
    const feitos = aulas.reduce((s, a) => s + a.blocos.filter((p) => vistos.has(p.id)).length, 0);
    const proxima = aulas.find((a) => a.blocos.some((p) => !vistos.has(p.id)));
    return total > 0 && feitos < total ? { total, feitos, proxima } : null;
  }, [grupos, vistos]);

  function salvar(t: Guardado) {
    setGuardado(t);
    gravarTrilha(t);
  }

  function marcar(id: TipoTarefa) {
    const s = new Set(guardado.feitos[diaChave] ?? []);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    salvar({ ...guardado, feitos: { ...guardado.feitos, [diaChave]: [...s] } });
  }

  function alternarLida(id: string) {
    const s = new Set(guardado.lidas);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    salvar({ ...guardado, lidas: [...s] });
  }

  function treinar(lista: QuestaoCurso[], vazio: string, quantidade = QUESTOES_DIA) {
    setAviso(null);
    if (!onTreinar(lista, quantidade)) setAviso(vazio);
  }

  function refazerErradas() {
    setAviso(null);
    if (erradas === 0 || !onErradas(LIMITE_ERRADAS)) setAviso("Nenhuma questão errada para refazer agora.");
  }

  function ir(destino: Destino, grupo: string | null, aula?: AulaCurso) {
    setAviso(null);
    if (onIr(destino, grupo, aula) === false) setAviso("Não há o que abrir aqui agora.");
  }

  function abrirVideos(b: Bloco | null) {
    if (!b) return;
    if (b.def.novas) return onNovas();
    const p = est.progresso[blocos.indexOf(b)];
    const x = p.proxima ?? b.aulas[0];
    if (x) ir("aula", x.grupo, x.aula);
  }

  function botoesDaTarefa(t: Tarefa) {
    switch (t.id) {
      case "videos":
        return atual?.def.novas ? (
          <>
            <button type="button" className="botao botao-ouro prf-cronog-ir" onClick={onNovas}>
              <TextoEmoji texto="🚆 Abrir Novas atribuições" />
            </button>
            <button type="button" className="botao prf-cronog-ir" onClick={() => alternarLida(atual.def.id)}>
              ✓ Já li tudo
            </button>
          </>
        ) : (
          <button type="button" className="botao botao-ouro prf-cronog-ir" onClick={() => abrirVideos(atual)}>
            <TextoEmoji texto="🎬 Abrir a aula" />
          </button>
        );
      case "questoes":
        return temAulas && vez !== null ? (
          <>
            <button
              type="button"
              className="botao prf-cronog-ir"
              onClick={() => treinar(listaBloco, "Sem questões nas aulas vistas deste bloco.", METADE_DIA)}
            >
              <TextoEmoji texto={`🎯 ${METADE_DIA} de ${atual!.def.nome}`} />
            </button>
            <button
              type="button"
              className="botao prf-cronog-ir"
              onClick={() => treinar(listaVez, "Sem questões nesta matéria.", METADE_DIA)}
            >
              <TextoEmoji texto={`🎯 ${METADE_DIA} de ${blocos[vez].def.nome}`} />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="botao prf-cronog-ir"
            onClick={() => treinar(vez !== null ? listaVez : listaBloco, "Termine uma aula para liberar as questões dela.")}
          >
            <TextoEmoji texto={`🎯 Fazer ${QUESTOES_DIA} questões`} />
          </button>
        );
      case "redacao":
        return (
          <button type="button" className="botao botao-ouro prf-cronog-ir" onClick={() => ir("redacao", null)}>
            <TextoEmoji texto="✍️ Abrir a Redação" />
          </button>
        );
      case "erros":
        return (
          <button
            type="button"
            className="botao botao-ouro prf-cronog-ir"
            onClick={refazerErradas}
          >
            <TextoEmoji
              texto={erradas > LIMITE_ERRADAS ? `🔁 Refazer ${LIMITE_ERRADAS} de ${erradas}` : `🔁 Refazer as erradas (${erradas})`}
            />
          </button>
        );
      case "foco":
        return (
          <button
            type="button"
            className="botao prf-cronog-ir"
            onClick={() =>
              treinar(focos[0]?.questoes ?? [], "Ainda não há ponto fraco medido: faça as questões diárias primeiro.")
            }
          >
            <TextoEmoji texto={focos[0] ? `📍 Treinar: ${focos[0].nome}` : "📍 Treinar o foco"} />
          </button>
        );
    }
  }

  const proximoBloco = est.atual >= 0 ? blocos.slice(est.atual + 1).find((_, i) => !est.progresso[est.atual + 1 + i].completo) : null;

  return (
    <div className="prf-cronog prf-trilha">
      <header className="prf-cronog-cabeca">
        <div>
          <p className="prf-cronog-olho">Cronograma · trilha das videoaulas</p>
          <h2 className="prf-cronog-titulo">Uma matéria de cada vez</h2>
          <p className="prf-cronog-sub">
            {atual ? (
              <>
                Bloco <strong>{est.atual + 1}</strong> de {blocos.length} ·{" "}
                <strong>{est.feitos.length}</strong> {est.feitos.length === 1 ? "matéria terminada" : "matérias terminadas"}.
                O bloco anda quando você marca os vídeos como vistos na aba Aulas.
              </>
            ) : (
              <>Todas as videoaulas da trilha foram vistas. Agora é questões, revisão e redação.</>
            )}
          </p>
        </div>
      </header>

      {aviso && (
        <p className="prf-cronog-aviso" role="status">
          {aviso}
        </p>
      )}

      {atual && pAtual && (
        <section className="prf-trilha-agora" style={{ "--cor-materia": corDoGrupo(atual.def.grupos[0] ?? "especial") } as CSSProperties}>
          <p className="prf-cronog-olho">Bloco da vez</p>
          <h3 className="prf-trilha-agora-nome">
            <TextoEmoji texto={`${atual.icone} ${atual.def.nome}`} />
          </h3>
          {atual.def.novas ? (
            <p className="prf-cronog-linha">Sem videoaula: o estudo é a aba Novas atribuições. Ao terminar, marque “Já li tudo”.</p>
          ) : (
            <div className="prf-materia-progresso prf-trilha-medidor">
              <span className="prf-medidor" aria-hidden="true">
                <span style={largura(pct(pAtual.feitos, pAtual.total))} />
              </span>
              <span>
                <strong>{pAtual.feitos}</strong> de {pAtual.total} {pAtual.palavra} · {pct(pAtual.feitos, pAtual.total)}%
                {" · "}
                {pAtual.total - pAtual.feitos} para terminar
              </span>
            </div>
          )}
          {pAtual.proxima && <p className="prf-cronog-linha">Próxima: {nomeAula(pAtual.proxima.aula)}</p>}
          {porDia !== null && previsao.get(atual.def.id) !== undefined && (
            <p className="prf-trilha-ritmo">
              Seu ritmo nos últimos {DIAS_RITMO} dias: {n1(porDia)} por dia. Se ele se mantiver, este bloco termina em{" "}
              <strong>{dataCurta(previsao.get(atual.def.id)!)}</strong>.
            </p>
          )}
          {proximoBloco && (
            <p className="prf-trilha-depois">
              Depois: <TextoEmoji texto={`${proximoBloco.icone} ${proximoBloco.def.nome}`} />
            </p>
          )}
        </section>
      )}

      <section className="prf-cronog-hoje" aria-label="Hoje">
        <div className="prf-cronog-hoje-topo">
          <p className="prf-cronog-olho">
            Hoje · {NOME_DIA[d]}, {dataCurta(agora)}
          </p>
          {vistosHoje > 0 && <span className="prf-cronog-tempo">{vistosHoje} vistos hoje</span>}
        </div>
        <ul className="prf-cronog-lista">
          {tarefas.map((t) => {
            const ok = feita(t);
            return (
              <li key={t.id} className={ok ? "prf-cronog-feito" : ""}>
                <label className="prf-cronog-check">
                  <input
                    type="checkbox"
                    checked={ok}
                    disabled={t.id === "redacao" && redacaoFeita}
                    onChange={() => marcar(t.id)}
                  />
                  <span className="prf-cronog-min">
                    <TextoEmoji texto={ROTULO_TAREFA[t.id]} />
                  </span>
                  <span className="prf-cronog-texto">
                    <strong>{t.titulo}</strong>
                    <span className="prf-trilha-tarefa-texto">
                      {t.id === "redacao" && redacaoFeita ? "Feita nesta semana ✓" : t.texto}
                    </span>
                  </span>
                </label>
                <div className="prf-cronog-botoes">{botoesDaTarefa(t)}</div>
                {t.id === "redacao" && discursiva && (
                  <p className="prf-trilha-extra">
                    Antes de escrever, veja 1 aula de Discursiva: {discursiva.feitos} de {discursiva.total} vídeos vistos.{" "}
                    <button
                      type="button"
                      className="prf-player-fim-link"
                      onClick={() => ir("aula", "discursiva", discursiva.proxima)}
                    >
                      Abrir →
                    </button>
                  </p>
                )}
                {t.id === "foco" && focos[0] && (
                  <p className="prf-trilha-extra">
                    {focos[0].materia}: {focos[0].certas} certas e {focos[0].feitas - focos[0].certas} erradas, nota líquida{" "}
                    {liquida(focos[0].feitas, focos[0].certas)} em {focos[0].feitas}.
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="prf-cronog-progresso" aria-live="polite">
          {quantasFeitas === tarefas.length ? "✓ Tudo feito hoje. Bom trabalho!" : `${quantasFeitas} de ${tarefas.length} feitas`}
        </p>
        <ol className="prf-trilha-semana" aria-label="A semana">
          {DIA_CURTO.map((nome, i) => {
            const s = SEMANA[i < 5 ? 0 : i === 5 ? 1 : 2];
            return (
              <li key={nome} className={i === d ? "prf-trilha-semana-hoje" : ""} aria-label={`${NOME_DIA[i]}: ${s.texto}`}>
                <span className="prf-trilha-semana-dia">{nome}</span>
                <span aria-hidden="true">
                  <TextoEmoji texto={s.icones} />
                </span>
              </li>
            );
          })}
        </ol>
        <p className="prf-cronog-nota">
          <TextoEmoji texto={`🎬 vídeos · 🎯 ${METADE_DIA} + ${METADE_DIA} questões · ✍️ redação · 🔁 erradas · 📍 foco`} />
        </p>
      </section>

      <section className="prf-cronog-bloco" aria-label="Onde focar">
        <h3 className="prf-cronog-bloco-titulo">
          <TextoEmoji texto="📍 Onde focar" />
        </h3>
        {focos.length > 0 ? (
          <ul className="prf-trilha-focos">
            {focos.map((f) => (
              <li key={f.aula} className={f.p < FRACO ? "prf-trilha-fraco" : "prf-trilha-atencao"}>
                <div>
                  <span className="prf-trilha-foco-materia">{f.materia}</span>
                  <span className="prf-trilha-foco-nome">{f.nome}</span>
                  <span className="prf-trilha-foco-pct">
                    {f.p < FRACO ? "✗ Ponto fraco" : "! Atenção"} · {f.certas} certas, {f.feitas - f.certas} erradas · nota líquida{" "}
                    {liquida(f.feitas, f.certas)} em {f.feitas}
                  </span>
                </div>
                <button type="button" className="botao prf-cronog-ir" onClick={() => treinar(f.questoes, "Sem questões neste conteúdo.")}>
                  Treinar {QUESTOES_DIA}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="prf-cronog-linha">
            Nenhum ponto fraco medido ainda. O app mede cada conteúdo depois de {MIN_FEITAS} respostas: siga as questões
            diárias.
          </p>
        )}
      </section>

      <section className="prf-cronog-bloco" aria-label="Trilha das videoaulas">
        <h3 className="prf-cronog-bloco-titulo">
          <TextoEmoji texto="🎬 Trilha das videoaulas" />
        </h3>
        <ol className="prf-trilha-lista">
          {blocos.map((b, i) => {
            const p = est.progresso[i];
            const agoraEste = i === est.atual;
            const { feitas, certas } = p.completo ? contar(porBloco[i], ultima) : { feitas: 0, certas: 0 };
            const fim = previsao.get(b.def.id);
            return (
              <li
                key={b.def.id}
                className={`prf-trilha-item${p.completo ? " prf-trilha-ok" : ""}${agoraEste ? " prf-trilha-vez" : ""}`}
                style={{ "--cor-materia": corDoGrupo(b.def.grupos[0] ?? "especial") } as CSSProperties}
              >
                <div className="prf-trilha-item-topo">
                  <span className="prf-trilha-num">{p.completo ? "✓" : i + 1}</span>
                  <span className="prf-trilha-item-nome">
                    <TextoEmoji texto={`${b.icone} ${b.def.nome}`} />
                  </span>
                  <span className="prf-trilha-estado">{p.completo ? "Terminada" : agoraEste ? "▶ Agora" : "Na fila"}</span>
                </div>
                {b.def.novas ? (
                  <div className="prf-trilha-item-linha">
                    <span>Sem videoaula: leitura da aba Novas atribuições.</span>
                    <label className="prf-trilha-lida">
                      <input type="checkbox" checked={p.completo} onChange={() => alternarLida(b.def.id)} /> Já li
                    </label>
                    <button type="button" className="prf-player-fim-link" onClick={onNovas}>
                      Abrir →
                    </button>
                  </div>
                ) : (
                  <div className="prf-materia-progresso prf-trilha-medidor">
                    <span className="prf-medidor" aria-hidden="true">
                      <span style={largura(pct(p.feitos, p.total))} />
                    </span>
                    <span>
                      {p.feitos} de {p.total} {p.palavra}
                      {!p.completo && fim !== undefined ? ` · nesse ritmo, até ${dataCurta(fim)}` : ""}
                    </span>
                  </div>
                )}
                {p.completo && (
                  <div className="prf-trilha-item-linha">
                    <span>
                      {feitas >= MIN_FEITAS
                        ? `Nota líquida: ${liquida(feitas, certas)} em ${feitas} respondidas (${certas} certas)`
                        : `Questões: ${feitas} feitas de ${porBloco[i].length}`}
                      {i === vez ? " · questões de hoje" : ""}
                    </span>
                    <button
                      type="button"
                      className="prf-player-fim-link"
                      onClick={() => treinar(porBloco[i], "Sem questões nesta matéria.")}
                    >
                      Treinar {QUESTOES_DIA} →
                    </button>
                  </div>
                )}
                {agoraEste && !b.def.novas && (
                  <button type="button" className="prf-player-fim-link prf-trilha-continuar" onClick={() => abrirVideos(b)}>
                    Continuar os vídeos →
                  </button>
                )}
              </li>
            );
          })}
        </ol>
        {porDia === null && (
          <p className="prf-cronog-nota">
            A data de fim de cada bloco aparece quando houver vídeos marcados nos últimos {DIAS_RITMO} dias.
          </p>
        )}
      </section>

      <section className="prf-cronog-bloco prf-trilha-guias" aria-label="Como fazer">
        <h3 className="prf-cronog-bloco-titulo">
          <TextoEmoji texto="🧭 Como fazer" />
        </h3>
        <details>
          <summary>
            <TextoEmoji texto="🎬 Videoaulas (segunda a sexta)" />
          </summary>
          <ol>
            <li>Abra a próxima aula pelo botão: ela já vem na ordem.</li>
            <li>Veja o vídeo. Não entendeu? Guarde em ⏰ Mais tarde e siga.</li>
            <li>Leia o resumo da aula.</li>
            <li>Faça as questões do fim da aula.</li>
            <li>Marque o vídeo como visto: é isso que faz a trilha andar.</li>
          </ol>
        </details>
        <details>
          <summary>
            <TextoEmoji texto="🎯 Questões diárias" />
          </summary>
          <ol>
            <li>
              {METADE_DIA} do bloco atual (só das aulas que você já viu) e {METADE_DIA} da matéria terminada da vez (ela muda a
              cada dia).
            </li>
            <li>Pode fazer em duas vezes: uma parte de {METADE_DIA}, uma pausa, a outra parte.</li>
            <li>Leia o item até o fim antes de responder.</li>
            <li>Na dúvida de verdade, deixe em branco: na prova, um erro anula um acerto.</li>
            <li>Errou? Leia a explicação na hora.</li>
            <li>A questão pegou você? Marque com ⭐ para rever.</li>
          </ol>
        </details>
        <details>
          <summary>
            <TextoEmoji texto="✍️ Redação (sábado)" />
          </summary>
          <ol>
            <li>Ainda há aula de Discursiva por ver? Assista a uma antes de escrever.</li>
            <li>Abra a aba Redação e pegue o próximo tema.</li>
            <li>Siga os 5 passos: planeje, escreva, compare com o modelo, repertório e conectivos, sua nota.</li>
            <li>Escreva à mão, com caneta preta, em até 30 linhas (mire em 25 a 30).</li>
            <li>Anote no caderno um erro seu para não repetir.</li>
          </ol>
        </details>
        <details>
          <summary>
            <TextoEmoji texto="🔁 Erradas (domingo)" />
          </summary>
          <ol>
            <li>
              Abra “Refazer as erradas”: vêm até {LIMITE_ERRADAS}, das mais recentes. As outras ficam para o próximo domingo.
            </li>
            <li>Antes de ver a explicação, tente lembrar por que errou.</li>
            <li>Leia a explicação com calma.</li>
            <li>Errou de novo? Marque com ⭐ e escreva no caderno uma regra de uma linha.</li>
            <li>Termine com o Foco da semana.</li>
          </ol>
        </details>
        <details>
          <summary>
            <TextoEmoji texto="📍 Como o app escolhe o foco" />
          </summary>
          <ol>
            <li>Cada conteúdo é medido depois de {MIN_FEITAS} respostas (vale a sua última resposta; em branco não conta).</li>
            <li>A conta é a da prova: nota líquida = certas − erradas.</li>
            <li>
              Nota líquida abaixo de {FRACO}% das respostas: ponto fraco. De {FRACO}% a {BOM - 1}%: atenção. Exemplo: 7 certas e
              3 erradas = nota 4 em 10 ({FRACO}%).
            </li>
            <li>Treine o primeiro da lista: é o de menor nota.</li>
          </ol>
        </details>
      </section>

      <footer className="prf-trilha-rodape">
        <p className="prf-cronog-nota">
          O Nivelamento fica fora da fila (é opcional). A Discursiva anda junto com a redação de sábado.
        </p>
        <button
          type="button"
          className="botao"
          onClick={() => {
            salvar({ ...guardado, ligada: false });
            onPlanoLivre();
          }}
        >
          Usar o plano semanal livre
        </button>
      </footer>
    </div>
  );
}

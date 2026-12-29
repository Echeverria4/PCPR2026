import { useEffect, useRef, useState, type ReactNode } from "react";
import type { AttemptRecord, Confianca, Question, QuizMode, SubjectId } from "../lib/types";
import type { CursoId } from "../data/cursos";
import { atualizarConfianca, recordAttempt } from "../lib/storage";
import { formatarSegundos } from "../lib/format";
import { ROTULO_CONFIANCA } from "../data/retaFinal";
import { ROTULO_MODO, ROTULO_NIVEL } from "../lib/quizEngine";
import Alternativa from "./Alternativa";
import LeiNoTexto from "../prf/cursos/completo/prf-policial/livro/LeiNoTexto";
import AvisoLei from "../prf/cursos/completo/prf-policial/livro/AvisoLei";

const LETRAS = ["A", "B", "C", "D", "E"];
/** Itens de julgamento (Cebraspe): duas opções, Certo e Errado. */
const LETRAS_CE = ["C", "E"];

/** Onde o quiz grava as respostas: cada curso tem o seu armazenamento. */
export interface GravacaoQuiz<M extends string> {
  registrar: (registro: AttemptRecord<M>) => void | Promise<void>;
  atualizarConfianca: (questionId: string, respondidaEm: string, confianca: Confianca | undefined) => void;
  /** Formato Cebraspe: questão deixada em branco entra na fila de revisão (sem contar como tentativa). */
  emBranco?: (questionId: string) => void;
}

const GRAVACAO_PCPR: GravacaoQuiz<SubjectId> = { registrar: recordAttempt, atualizarConfianca };

/**
 * Selo das questões de prova real no curso da PRF: o último concurso (FUNCAB, 2014), o de 2012 (Cespe/UnB),
 * a prova da PF 2025 (Cebraspe), o CNU 2025 (FGV) e as originais da FGV. Aparece antes da resposta e só diz de onde a questão veio.
 * Prova de outro concurso usada no treino (ex.: DETRAN-AL 2026) traz o título pronto em prova.selo.
 */
function seloProvaPrf(q: Pick<Question<string>, "origem" | "prova" | "compartilhada">) {
  const p = q.origem === "prova" ? q.prova : undefined;
  if (p?.selo) {
    return {
      classe: "questao-selo-outra",
      titulo: p.selo,
      detalhe: `${p.caderno} · prova de ${p.aplicadaEm} · item ${p.numero}`,
    };
  }
  if (p?.banca === "FUNCAB" && q.compartilhada) {
    // Em outro curso, "último concurso" engana: diz qual foi.
    return {
      classe: "questao-selo-prf2014",
      titulo: "Concurso PRF ADM 2014 (FUNCAB)",
      detalhe: `Agente Administrativo · ${p.caderno}, questão ${p.numero}`,
    };
  }
  if (p?.banca === "Cebraspe") {
    return {
      classe: "questao-selo-pf2025",
      titulo: "Concurso PF 2025 (Cebraspe)",
      detalhe: `Agente Administrativo · item ${p.numero}${p.compatibilidade === "C" ? " · fora do programa da PRF" : ""}`,
    };
  }
  if (p?.banca === "FUNCAB") {
    return {
      classe: "questao-selo-prf2014",
      titulo: "Último concurso da PRF",
      detalhe: `Prova de 2014 (FUNCAB) · ${p.caderno}, questão ${p.numero}`,
    };
  }
  if (p?.banca === "Cespe/UnB") {
    return {
      classe: "questao-selo-prf2012",
      titulo: "Concurso PRF 2012 (Cespe/UnB)",
      detalhe: `Agente Administrativo · prova de ${p.aplicadaEm} · item ${p.numero}`,
    };
  }
  if (p?.banca === "FGV" && p.prova.startsWith("CNU 2025")) {
    return {
      classe: "questao-selo-cnu2025",
      titulo: "CNU 2025 (FGV)",
      detalhe: `Bloco 9 · nível intermediário · prova de ${p.aplicadaEm} · questão ${p.numero}`,
    };
  }
  if (p?.banca === "FGV") {
    return {
      classe: "questao-selo-fgv",
      titulo: "Questão original da FGV",
      detalhe: `${p.prova} · ${p.caderno}, questão ${p.numero}`,
    };
  }
  return null;
}

interface QuizProps<M extends string> {
  questions: Question<M>[];
  modo: QuizMode;
  /** emBranco: ids deixados em branco (só no formato Cebraspe). */
  onFinalizar: (respostas: AttemptRecord<M>[], extra?: { emBranco: string[] }) => void;
  onSair: () => void;
  /** Sem isso, grava no armazenamento da PCPR. */
  gravacao?: GravacaoQuiz<M>;
  /** Curso das questões (decide o selo de prova; sem isso, PCPR). */
  curso?: CursoId;
  /** Treino retomado: respostas já dadas, na ordem de questions; o quiz segue da próxima. */
  respostasIniciais?: AttemptRecord<M>[];
  /** Chamado a cada resposta (e troca de confiança), para salvar o andamento. */
  onProgresso?: (respostas: AttemptRecord<M>[]) => void;
  /** Camada em volta do enunciado e das alternativas (a caneta da PRF). Sem isso, a tela fica como sempre. */
  envolverQuestao?: (questaoId: string, conteudo: ReactNode) => ReactNode;
  /** Questões que você já tinha respondido antes desta sessão: ganham um aviso de que não entram no percentual. */
  jaRespondidas?: ReadonlySet<string>;
  /**
   * Formato da prova Cebraspe: placar com nota líquida (cada errada anula uma certa) e botão "Deixar em branco"
   * (vale zero e não grava tentativa). Sem isso, a tela fica como sempre.
   */
  cebraspe?: boolean;
  /** Estrela de favoritar a questão (29/12/26). Sem isso, a tela fica como sempre. */
  favorita?: { tem: (id: string) => boolean; alternar: (id: string) => void };
}

export default function Quiz<M extends string = SubjectId>({
  questions,
  modo,
  onFinalizar,
  onSair,
  gravacao,
  curso,
  respostasIniciais,
  onProgresso,
  envolverQuestao,
  jaRespondidas,
  cebraspe = false,
  favorita,
}: QuizProps<M>) {
  const grava = gravacao ?? (GRAVACAO_PCPR as unknown as GravacaoQuiz<M>);
  const envolver = envolverQuestao ?? ((_id: string, conteudo: ReactNode) => conteudo);
  const [indice, setIndice] = useState(() => respostasIniciais?.length ?? 0);
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [respostas, setRespostas] = useState<AttemptRecord<M>[]>(() => respostasIniciais ?? []);
  const [segundosQuestao, setSegundosQuestao] = useState(0);
  const inicioQuestaoRef = useRef(Date.now());
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [tempoRespostaMs, setTempoRespostaMs] = useState<number | null>(null);
  const [confianca, setConfianca] = useState<Confianca | undefined>(undefined);
  /** Alternativas riscadas pelo usuário na questão atual (só visual, some ao responder). */
  const [eliminadas, setEliminadas] = useState<number[]>([]);
  const registroRef = useRef<AttemptRecord<M> | null>(null);
  /** Questões deixadas em branco nesta sessão (formato Cebraspe). */
  const [emBranco, setEmBranco] = useState<string[]>([]);
  /** Só para redesenhar a estrela depois de trocar (a lista de favoritas mora fora do quiz). */
  const [, setTrocasFavorita] = useState(0);
  const onProgressoRef = useRef(onProgresso);

  useEffect(() => {
    onProgressoRef.current = onProgresso;
  });

  useEffect(() => {
    onProgressoRef.current?.(respostas);
  }, [respostas]);

  const questao = questions[indice];
  const ultimaQuestao = indice === questions.length - 1;

  // Cronômetro da questão atual: começa ao entrar na questão, congela ao responder
  // (ver escolher()), reinicia na próxima questão. Sair do quiz (Encerrar, ou o fim
  // natural do simulado) desmonta este componente, o que já limpa o interval sozinho.
  useEffect(() => {
    inicioQuestaoRef.current = Date.now();
    setSegundosQuestao(0);
    intervalRef.current = setInterval(() => {
      setSegundosQuestao(Math.round((Date.now() - inicioQuestaoRef.current) / 1000));
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [indice]);

  if (!questao) {
    return (
      <div className="vazio">
        <p>Nenhuma questão disponível para este modo ainda.</p>
        <button className="botao" onClick={onSair}>
          Voltar ao início
        </button>
      </div>
    );
  }

  const selo = curso === "prf-adm" || questao.compartilhada || questao.prova?.selo ? seloProvaPrf(questao) : null;
  const certoErrado = questao.alternativas.length === 2;
  const letras = certoErrado ? LETRAS_CE : LETRAS;
  /** selecionada === -1: a questão ficou em branco. */
  const branco = selecionada === -1;
  const certas = respostas.filter((r) => r.acertou).length;
  const erradas = respostas.length - certas;
  const liquida = certas - erradas;

  function escolher(idx: number) {
    if (selecionada !== null) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    const tempoMs = Date.now() - inicioQuestaoRef.current;
    setTempoRespostaMs(tempoMs);
    setSelecionada(idx);
    const acertou = idx === questao.correta;
    const registro: AttemptRecord<M> = {
      questionId: questao.id,
      materia: questao.materia,
      acertou,
      respondidaEm: new Date().toISOString(),
      tempoMs,
      modo,
      confianca,
    };
    registroRef.current = registro;
    setRespostas((prev) => [...prev, registro]);
    void grava.registrar(registro);
  }

  function deixarEmBranco() {
    if (selecionada !== null) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setTempoRespostaMs(null);
    setSelecionada(-1);
    setEmBranco((prev) => [...prev, questao.id]);
    grava.emBranco?.(questao.id);
  }

  // A confiança vale mais marcada antes de clicar na resposta, mas pode ser ajustada até a próxima questão.
  function marcarConfianca(c: Confianca) {
    const nova = confianca === c ? undefined : c;
    setConfianca(nova);
    const r = registroRef.current;
    if (selecionada === null || !r) return;
    grava.atualizarConfianca(r.questionId, r.respondidaEm, nova);
    registroRef.current = { ...r, confianca: nova };
    setRespostas((prev) =>
      prev.map((x) => (x.questionId === r.questionId && x.respondidaEm === r.respondidaEm ? { ...x, confianca: nova } : x)),
    );
  }

  function alternarRiscada(idx: number) {
    setEliminadas((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  }

  function avancar() {
    if (ultimaQuestao) {
      onFinalizar(respostas, cebraspe ? { emBranco } : undefined);
      return;
    }
    setIndice((i) => i + 1);
    setSelecionada(null);
    setTempoRespostaMs(null);
    setConfianca(undefined);
    setEliminadas([]);
    registroRef.current = null;
  }

  return (
    <div>
      <div className="quiz-header">
        <span>{ROTULO_MODO[modo]}</span>
        <span className={`quiz-cronometro ${selecionada !== null ? "quiz-cronometro-parado" : ""}`}>
          ⏱ {formatarSegundos(segundosQuestao)}
        </span>
        <span>
          Questão {indice + 1} de {questions.length}
        </span>
      </div>
      <div className="progresso-barra">
        <div
          className="progresso-fill"
          style={{ width: `${((indice + (selecionada !== null ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>
      {cebraspe && (
        <div className="quiz-placar-cebraspe" aria-live="polite">
          <span>
            Nota líquida: <strong>{liquida}</strong>
          </span>
          <span className="quiz-placar-detalhe">
            ✓ {certas} {certas === 1 ? "certa" : "certas"} · ✗ {erradas} {erradas === 1 ? "errada" : "erradas"} · ○ {emBranco.length} em branco
          </span>
          <span className="quiz-placar-regra">Cada errada anula uma certa. Em branco vale zero.</span>
        </div>
      )}

      <div className="questao-card">
        {selo && (
          <div className={`questao-selo ${selo.classe}`}>
            <strong>{selo.titulo}</strong>
            <span>{selo.detalhe}</span>
          </div>
        )}
        {jaRespondidas?.has(questao.id) && (
          <div className="questao-repetida">
            🔁 <strong>Você já respondeu esta questão.</strong> Esta resposta não entra na sua contagem nem no seu
            percentual.
          </div>
        )}
        <div className="questao-tags">
          <span className="questao-tag">{questao.topico}</span>
          {questao.compartilhada && (
            <span className="questao-tag questao-tag-fonte" title="Questão do banco de outro curso, no mesmo assunto desta aula.">
              📚 {questao.compartilhada}
            </span>
          )}
          {questao.fonte && !selo &&<span className="questao-tag questao-tag-fonte">{questao.fonte}</span>}
          {questao.origem === "inedita" && (
            <span
              className="questao-tag questao-tag-fonte"
              title="Escrita para o app, no padrão de cobrança da prova PCPR 2026. Não é questão da FGV nem de outra banca."
            >
              Questão autoral (inédita)
            </span>
          )}
          {questao.dificuldade && (
            <span className="questao-tag questao-tag-nivel">
              Nível {questao.dificuldade} · {ROTULO_NIVEL[questao.dificuldade]}
            </span>
          )}
          {favorita && (
            <button
              type="button"
              className={`questao-favorita ${favorita.tem(questao.id) ? "questao-favorita-ativa" : ""}`}
              aria-pressed={favorita.tem(questao.id)}
              title="As favoritas ficam em Questões › Favoritas, para rever e treinar de novo"
              onClick={() => {
                favorita.alternar(questao.id);
                setTrocasFavorita((n) => n + 1);
              }}
            >
              {favorita.tem(questao.id) ? "★ Favorita" : "☆ Favoritar"}
            </button>
          )}
        </div>
        {envolver(
          questao.id,
          <>
            <p className="questao-enunciado">{questao.enunciado}</p>

            <div className="alternativas">
              {questao.alternativas.map((alt, idx) => {
                let classe = "";
                if (selecionada !== null) {
                  if (idx === questao.correta) classe = "correta";
                  else if (idx === selecionada) classe = "errada";
                }
                return (
                  <Alternativa
                    key={idx}
                    letra={letras[idx]}
                    texto={alt}
                    classe={classe}
                    disabled={selecionada !== null}
                    eliminada={eliminadas.includes(idx)}
                    onEscolher={() => escolher(idx)}
                    onRiscar={selecionada === null ? () => alternarRiscada(idx) : undefined}
                  />
                );
              })}
            </div>
          </>,
        )}

        <div className="confianca-linha">
          <span className="confianca-rotulo">
            {selecionada === null ? "Confiança (marque antes de responder):" : "Confiança:"}
          </span>
          {(Object.keys(ROTULO_CONFIANCA) as Confianca[]).map((c) => (
            <button
              key={c}
              className={`confianca-chip confianca-${c} ${confianca === c ? "confianca-ativa" : ""}`}
              onClick={() => marcarConfianca(c)}
            >
              {ROTULO_CONFIANCA[c]}
            </button>
          ))}
        </div>

        {selecionada !== null && (
          <div className="explicacao">
            <AvisoLei id={questao.id} />
            <strong>
              {branco
                ? "Em branco (vale zero). "
                : selecionada === questao.correta
                  ? cebraspe
                    ? "Correto (+1 ponto). "
                    : "Correto. "
                  : cebraspe
                    ? "Incorreto (−1 ponto: anula uma certa). "
                    : "Incorreto. "}
            </strong>
            {(questao.prova || questao.dificuldade) && (
              <strong>
                Gabarito: {certoErrado ? questao.alternativas[questao.correta] : LETRAS[questao.correta]}
                {questao.prova &&
                  ` (oficial ${questao.prova.gabaritoStatus} ${questao.prova.banca === "Cespe/UnB" ? "do" : "da"} ${questao.prova.banca}: ${questao.prova.gabaritoOficial}). `}
                {!questao.prova && ". "}
              </strong>
            )}
            <LeiNoTexto texto={questao.explicacao} materia={questao.materia} contexto={questao.enunciado} />
            {questao.explicacaoErradas && (
              <p className="explicacao-erradas">
                <strong>Por que as outras estão erradas:</strong>{" "}
                <LeiNoTexto texto={questao.explicacaoErradas} materia={questao.materia} contexto={questao.enunciado} />
              </p>
            )}
            {(questao.pegadinha || questao.conhecimento || questao.subassunto) && (
              <div className="explicacao-extra">
                {questao.subassunto && (
                  <p>
                    <strong>Assunto:</strong> {questao.topico} › {questao.subassunto}
                  </p>
                )}
                {questao.raciocinio && (
                  <p>
                    <strong>Raciocínio exigido:</strong> {questao.raciocinio}
                  </p>
                )}
                {questao.pegadinha && (
                  <p>
                    <strong>Armadilha:</strong> {questao.pegadinha}
                  </p>
                )}
                {questao.conhecimento && (
                  <p>
                    <strong>O que precisava estar consolidado:</strong> {questao.conhecimento}
                  </p>
                )}
              </div>
            )}
            {questao.prova && (
              <p className="explicacao-prova">
                {questao.fonte}.
                {questao.prova.equivalentes.length > 0 &&
                  ` Nos outros cadernos: ${questao.prova.equivalentes.join("; ")}.`}
                {questao.prova.pendencia && ` ${questao.prova.pendencia}`}
              </p>
            )}
            {(branco ? Boolean(grava.emBranco) : selecionada !== questao.correta) && (curso === "prf-adm" || curso === "prf-policial") && questao.prova?.compatibilidade !== "C" && (
              <p className="explicacao-revisao">
                Registrado para revisão: {questao.topico}
                {questao.subassunto && ` › ${questao.subassunto}`}. A questão entrou na fila de revisão dos errados.
              </p>
            )}
            {tempoRespostaMs !== null && (
              <div className="questao-tempo-resposta">
                ⏱ Respondida em {formatarSegundos(tempoRespostaMs / 1000)}
              </div>
            )}
          </div>
        )}

        <div className="quiz-acoes">
          <button
            className="botao"
            onClick={onSair}
            style={{ marginRight: "auto" }}
            title={onProgresso ? "Sair; o andamento fica salvo para continuar depois na tela inicial" : undefined}
          >
            Encerrar
          </button>
          {cebraspe && selecionada === null && (
            <button className="botao" onClick={deixarEmBranco} title="Na prova, deixar em branco não ganha nem perde ponto">
              Deixar em branco
            </button>
          )}
          {selecionada !== null && (
            <button className="botao botao-ouro" onClick={avancar}>
              {ultimaQuestao ? "Ver resultado" : "Próxima questão →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

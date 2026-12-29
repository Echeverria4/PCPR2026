// Tópicos unificados (mínimo de 20 questões por conteúdo, 17/12/26): o mesmo conteúdo tinha nomes diferentes
// ("Termos da oração", "Análise sintática"...). Aqui cada conteúdo tem um nome só e a lista dos ids que são dele.
// Sintaxe vai por lista de ids; as outras matérias, pelas regras de conteudos.ts. Só muda o nome do tópico mostrado; o item continua igual.
import type { QuestaoCurso } from "../tipos";
import { conteudoDe } from "./conteudos";

const ITENS: Record<string, string> = {
  "Frase, oração e período":
    "ce-cmp-pmpr-pm-pt-a01-07-1 ce-cmp-pmpr-pm-pt-a01-07-2 ce-cmp-pmpr-pm-pt-a07-08-1 ce-cmp-pmpr-pm-pt-a07-09-1 ce-pol-pt-08-08-1 ce-pol-pt-08-08-2 fx-pt-08-01 fx-pt-08-04 fx-nivelamento-06-08 cmp-adm-prf-pt-pf25-i015",
  "Sujeito":
    "pol-pcdf21-cb-cb-i15 pol-pmal21-2-cb-i9 pol-pmal21-2-cb-i15 pol-detranal26-cb1-i10 ce-pol-pt-07-01-2 ce-pol-pt-07-02-1 ce-pol-pt-07-02-2 ce-pol-pt-07-03-1 ce-pol-pt-07-03-2 env-sint-01 env-sint-02 env-sint-03 env-sint-06 env-sint-08 env-sint-09 env-sint-11 env-sint-14 env-sint-17 env-sint-18 env-sint-20 cmp-adm-prf-pt-pf25-i017 cmp-adm-prf-pt-prf12-i010 ce-cmp-adm-prf-pt-024-1 ce-cmp-adm-prf-pt-024-2 ce-cmp-pmpr-pm-pt-a07-01-1 ce-cmp-pmpr-pm-pt-a07-01-2 ce-cmp-pmpr-pm-pt-a07-02-1 ce-cmp-pmpr-pm-pt-a07-06-2 ce-cmp-pmpr-pm-pt-a07-10-1 ce-cmp-pmpr-pm-pt-a07-10-2",
  "Predicado e predicativo":
    "pol-pmal21-2-cb-i23 pol-pcpe23-esc-esp-i29s1 pol-detranal26-cb1-i6 ce-pol-pt-07-05-1 ce-pol-pt-07-05-2 env-sint-12 env-sint-15 fx-pt-08-02 ce-cmp-pmpr-pm-pt-a07-03-1 ce-cmp-pmpr-pm-pt-a07-03-2 ce-cmp-pmpr-pm-pt-a07-04-1 ce-cmp-pmpr-pm-pt-a07-04-2 ce-cmp-pcpr-pt-049-1 ce-cmp-adm-prf-pt-prf14-q08-2",
  "Objeto direto e indireto":
    "pol-pmal21-1-cb-i17 ce-pol-pt-07-06-1 ce-pol-pt-07-06-2 fx-pt-08-03 env-sint-10 env-sint-19 ce-cmp-pmpr-pm-pt-a08-03-1",
  "Complemento nominal e adjunto adnominal":
    "pol-pmto20-p-cb-i13s1 pol-pmto20-p-cb-i13s2 ce-pol-pt-07-04-1 ce-pol-pt-07-04-2 ce-cmp-adm-prf-pt-055-1 ce-cmp-adm-prf-pt-055-2 ce-cmp-pmpr-pm-pt-a08-01-1 ce-cmp-pmpr-pm-pt-a08-01-2 ce-cmp-pmpr-pm-pt-a08-02-1 ce-cmp-pmpr-pm-pt-a08-02-2 cmp-adm-prf-pt-pf25-i007 pol-prova-pf21-i018",
  "Adjunto adverbial e agente da passiva":
    "pol-pmto20-p-cb-i14s1 pol-pmto20-p-cb-i14s2 pol-pcal21-ag-cb-i16 cmp-adm-prf-pt-prf14-q08 ce-cmp-adm-prf-pt-prf14-q08-1 ce-cmp-pmpr-pm-pt-a08-03-2 ce-cmp-pmpr-pm-pt-a08-07-1 ce-cmp-pmpr-pm-pt-a08-07-2 ce-cmp-pmpr-pm-pt-a08-10-1 ce-cmp-pmpr-pm-pt-a08-10-2 env-sint-07",
  "Aposto e vocativo":
    "pol-pcal21-ag-cb-i10 pol-pmal21-1-cb-i9 pol-detranal26-cb1-i11 ce-pol-pt-07-07-1 ce-pol-pt-07-07-2 fx-pt-08-05 fx-pt-08-06 ce-cmp-pmpr-pm-pt-a07-05-1 ce-cmp-pmpr-pm-pt-a07-05-2",
  "Orações adjetivas":
    "pol-detranal26-cb4-i7 pol-detranal26-cb8-i11 ce-pol-pt-08-01-1 ce-pol-pt-08-01-2 ce-pol-pt-08-03-1 ce-pol-pt-08-03-2 fx-pt-08-07 cmp-adm-prf-pt-prf14-q11 ce-cmp-adm-prf-pt-prf14-q11-1 ce-cmp-adm-prf-pt-025-1 ce-cmp-pmpr-pm-pt-a09-04-1 ce-cmp-pmpr-pm-pt-a09-04-2 ce-cmp-pmpr-pm-pt-a09-05-1 ce-cmp-pmpr-pm-pt-a09-05-2 pol-pmma26-p-cb-i7",
  "Orações substantivas":
    "fx-pt-08-08 fx-pt-08-09 ce-pol-pt-08-02-1 ce-pol-pt-08-02-2 ce-cmp-adm-prf-pt-048-1 ce-cmp-adm-prf-pt-048-2 ce-cmp-adm-prf-pt-pcpr26-q02-1 ce-cmp-pcpr-pt-055-1 ce-cmp-pmpr-pm-pt-a09-02-1 ce-cmp-pmpr-pm-pt-a09-02-2 ce-cmp-pmpr-pm-pt-a09-03-1 ce-cmp-pmpr-pm-pt-a09-03-2 ce-cmp-pmpr-pm-pt-a09-08-1 ce-cmp-pmpr-pm-pt-a09-08-2 ce-cmp-pmpr-pm-pt-a09-10-1 ce-cmp-pmpr-pm-pt-a09-10-2 ce-cmp-pmpr-pm-pt-a07-06-1",
  "Orações adverbiais":
    "fx-pt-08-11 ce-pol-pt-08-07-1 ce-pol-pt-08-07-2 pol-pcdf21-cb-cb-i17 pol-pmsc23-p-cb-i36s1 pol-pcpe23-ag-esp-i27s1 pol-pcpe23-ag-esp-i27s2 pol-pmto20-p-cb-i7s1 pol-pmto20-p-cb-i7s2 ce-cmp-pcpr-pt-055-2 ce-cmp-pcpr-pt-056-2 ce-cmp-pmpr-pm-pt-a09-06-1 ce-cmp-pmpr-pm-pt-a09-07-1 ce-cmp-pmpr-pm-pt-a09-07-2 pol-depen20-p-cb-i11 fx-pt-07-05 fx-pt-07-09 pol-pmsc23-p-cb-i36s2 pol-pmsc23-p-cb-i38s1 ce-cmp-pcpr-pt-009-1",
  "Orações reduzidas":
    "ce-pol-pt-08-04-1 ce-pol-pt-08-04-2 ce-pol-pt-05-06-1 ce-pol-pt-05-06-2 fx-pt-08-12 cmp-adm-prf-pt-prf12-i015 pol-pmal21-2-cb-i13",
  "Orações coordenadas":
    "fx-pt-08-10 cmp-adm-prf-pt-cnu25-q06 ce-cmp-adm-prf-pt-cnu25-q06-1 ce-cmp-adm-prf-pt-cnu25-q06-2 ce-cmp-pmpr-pm-pt-a09-01-1 ce-cmp-pmpr-pm-pt-a09-01-2 ce-cmp-pmpr-pm-pt-a09-09-1 ce-cmp-pmpr-pm-pt-a09-09-2",
};

const NOMES_SINTAXE = new Set(Object.keys(ITENS));

/** Itens de Português que caíam em "Período composto e orações" sem ser dele (auditoria de 23/12/26): só muda o nome mostrado. */
const FORA_SINTAXE: Record<string, string> = {
  "ce-cmp-pmpr-pm-pt-a08-08-1": "Vírgula",
  "ce-cmp-pmpr-pm-pt-a08-08-2": "Vírgula",
  "ce-cmp-pmpr-pm-pt-a09-06-2": "Conjunções subordinativas",
  "pol-pmal21-1-cb-i21": "Reescrita de frases",
  "pol-pmsc23-p-cb-i38s2": "Reescrita de frases",
  "ce-cmp-pmpr-pm-pt-a07-07-1": "Reescrita de frases",
  "ce-cmp-pmpr-pm-pt-a03-10-1": "Reescrita de frases",
};

const TOPICO = new Map([
  ...Object.entries(ITENS).flatMap(([topico, ids]) => ids.split(" ").map((id) => [id, topico] as const)),
  ...Object.entries(FORA_SINTAXE),
]);

/** Aulas com os conteúdos já certos na origem (novas atribuições, racismo e violência contra a mulher). */
const PRONTAS = /^(dh-1[01]|especial-15)$/;

/** Itens das provas inteiras (provas/aulas.ts) e do mínimo por conteúdo (mn-*): o conteúdo já vem escolhido. */
const PROVA_INTEIRA = /^(pol-prova|mn)-/;

/** Itens de prova nas aulas prontas que vieram com um nome solto de conteúdo. */
const NOME_CERTO: Record<string, string> = {
  "Atribuições policiais federais": "Quem faz o quê na segurança pública",
  "Injúria racial": "Crimes de racismo e injúria racial",
  "Afastamento do agressor": "Lei Maria da Penha",
  "Crimes de racismo": "Crimes de racismo e injúria racial",
  "Medida protetiva": "Lei Maria da Penha",
  "Violência doméstica": "Lei Maria da Penha",
};

export function comTopicoUnico(q: QuestaoCurso): QuestaoCurso {
  const aula = q.aula ?? "";
  const pronto = PRONTAS.test(aula) || PROVA_INTEIRA.test(q.id) || (q.materia === "pt" && NOMES_SINTAXE.has(q.topico));
  const topico = TOPICO.get(q.id) ?? (pronto ? NOME_CERTO[q.topico] : conteudoDe(q.materia, aula, q.topico, q.subassunto ?? ""));
  // O nome antigo não se perde: vira o detalhe quando o item não tem um.
  return topico && topico !== q.topico ? { ...q, topico, subassunto: q.subassunto || q.topico } : q;
}

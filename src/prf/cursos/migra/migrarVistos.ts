import type { GrupoCurso } from "../../aulas/tipos";

/**
 * Em 04/12/26 o curso da PRF Policial foi reorganizado no Drive: os vídeos e PDFs ganharam ids novos e muitas
 * lições viraram PDFs por seção. Os blocos marcados como vistos guardavam os ids antigos; esta migração roda uma
 * vez por aparelho e leva o progresso de cada aula para os blocos novos da mesma aula.
 *
 * - aula vista por inteiro continua inteira;
 * - aula vista em parte fica com a mesma proporção, marcando os primeiros blocos novos;
 * - as datas em que os blocos foram marcados passam para os blocos novos, na ordem.
 */
const MARCA = "migra-vistos-drive-2026-12:v1";
const CURSOS = ["prf-policial", "prf-policial-2"] as const;
const chaveEstudo = (curso: string) => `curso:${curso}:estudo:v1`;

interface Vistos {
  vistos: string[];
  vistosEm: Record<string, number>;
}

function lerEstudo(curso: string): (Vistos & Record<string, unknown>) | null {
  let e: Partial<Vistos> | null;
  try {
    e = JSON.parse(localStorage.getItem(chaveEstudo(curso)) ?? "null") as Partial<Vistos> | null;
  } catch {
    return null; // dado salvo estragado: não migra esse curso, mas o app abre normal
  }
  if (!e || typeof e !== "object" || !Array.isArray(e.vistos)) return null;
  return {
    ...e,
    vistos: e.vistos.filter((x): x is string => typeof x === "string"),
    vistosEm: e.vistosEm && typeof e.vistosEm === "object" ? e.vistosEm : {},
  };
}

/** Só olha o aparelho (sem baixar nada): true se há blocos vistos de antes da reorganização para levar. */
export function precisaMigrarVistos(): boolean {
  try {
    if (localStorage.getItem(MARCA)) return false;
    const algum = CURSOS.some((c) => (lerEstudo(c)?.vistos.length ?? 0) > 0);
    if (!algum) localStorage.setItem(MARCA, "1");
    return algum;
  } catch {
    return false;
  }
}

/** Leva os vistos de uma aula antiga para os blocos novos; tira os ids que não existem mais. */
export function migrarEstado<T extends Vistos>(e: T, antigos: Record<string, string[]>, grupos: GrupoCurso[]): T {
  const novos = new Map<string, string[]>();
  const existem = new Set<string>();
  for (const g of grupos)
    for (const a of g.aulas) {
      novos.set(
        a.id,
        a.blocos.map((b) => b.id),
      );
      for (const b of a.blocos) existem.add(b.id);
    }
  const vistos = new Set(e.vistos);
  const vistosEm = { ...e.vistosEm };
  const sairam = new Set<string>();
  for (const [aula, velhos] of Object.entries(antigos)) {
    for (const v of velhos) if (!existem.has(v)) sairam.add(v);
    const ids = novos.get(aula) ?? [];
    const vistosVelhos = velhos.filter((v) => vistos.has(v) && !existem.has(v));
    if (vistosVelhos.length === 0 || ids.length === 0) continue;
    const vistosAntes = velhos.filter((v) => vistos.has(v)).length;
    const quantos =
      vistosAntes === velhos.length
        ? ids.length
        : Math.min(ids.length, Math.max(1, Math.round((vistosAntes * ids.length) / velhos.length)));
    const datas = vistosVelhos
      .map((v) => e.vistosEm[v])
      .filter((d): d is number => typeof d === "number")
      .sort((a, b) => a - b);
    ids.slice(0, quantos).forEach((id, i) => {
      if (vistos.has(id)) return;
      vistos.add(id);
      if (datas.length > 0) vistosEm[id] = datas[Math.min(i, datas.length - 1)];
    });
  }
  for (const v of sairam) {
    vistos.delete(v);
    delete vistosEm[v];
  }
  return { ...e, vistos: [...vistos], vistosEm };
}

/** Baixa os dados (uma vez só) e migra o estudo da PRF Policial e da PRF Policial 2 neste aparelho. */
export async function migrarVistos(): Promise<void> {
  const [{ ANTIGOS }, p1, p2] = await Promise.all([
    import("./vistos-2026-12"),
    import("../dados/prf-policial"),
    import("../dados/prf-policial-2"),
  ]);
  const grupos: Record<(typeof CURSOS)[number], GrupoCurso[]> = { "prf-policial": p1.GRUPOS, "prf-policial-2": p2.GRUPOS };
  for (const curso of CURSOS) {
    const e = lerEstudo(curso);
    if (!e || e.vistos.length === 0) continue;
    localStorage.setItem(chaveEstudo(curso), JSON.stringify(migrarEstado(e, ANTIGOS[curso] ?? {}, grupos[curso])));
  }
  localStorage.setItem(MARCA, "1");
}

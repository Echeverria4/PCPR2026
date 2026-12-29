/**
 * Questões favoritas (29/12/26): a estrela na questão (fim da aula e Treino) e no Histórico. Ficam neste aparelho, na
 * chave curso:<id>:favoritas:v1, da mais nova para a mais antiga. A aba Questões › Favoritas lista e treina.
 */
export interface Favorita {
  id: string;
  /** Quando foi favoritada (ISO). */
  em: string;
}

export interface FavoritasCurso {
  lista: () => Favorita[];
  tem: (id: string) => boolean;
  /** Põe ou tira a estrela; devolve se ficou favorita. */
  alternar: (id: string) => boolean;
}

/** Disparado na janela a cada troca, para as telas abertas relerem. */
export const EVENTO_FAVORITAS = "favoritas:mudou";

const MAX = 2000;

export function favoritasDoCurso(curso: string): FavoritasCurso {
  const chave = `curso:${curso}:favoritas:v1`;

  function lista(): Favorita[] {
    try {
      const raw = localStorage.getItem(chave);
      const v = raw ? (JSON.parse(raw) as unknown) : [];
      return Array.isArray(v) ? (v as Favorita[]).filter((f) => f && typeof f.id === "string") : [];
    } catch {
      return [];
    }
  }

  function alternar(id: string): boolean {
    const atual = lista();
    const tinha = atual.some((f) => f.id === id);
    const nova = tinha ? atual.filter((f) => f.id !== id) : [{ id, em: new Date().toISOString() }, ...atual];
    try {
      localStorage.setItem(chave, JSON.stringify(nova.slice(0, MAX)));
    } catch {
      // sem armazenamento: a estrela só não fica salva
    }
    window.dispatchEvent(new Event(EVENTO_FAVORITAS));
    return !tinha;
  }

  return { lista, tem: (id) => lista().some((f) => f.id === id), alternar };
}

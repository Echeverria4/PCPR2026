import type { QuestaoCurso } from "../../tipos";
import { AULAS_DAS_PROVAS } from "./aulas";
import { CADERNOS } from "./cadernos";
import * as pf12 from "./pf2012";
import * as pf14 from "./pf2014";
import * as pf18 from "./pf2018";
import * as pf21 from "./pf2021";
import * as pf25 from "./pf2025";
import * as prf13 from "./prf2013";
import * as prf19 from "./prf2019";
import * as prf21 from "./prf2021";
import { montarItens } from "./tipos";

/**
 * Itens das provas inteiras da PRF e da PF no banco de treino (pedido de 17/12/26), cada um na aula e no conteúdo do assunto.
 * São os mesmos itens e os mesmos ids de "Provas anteriores"; aqui só muda o rótulo (matéria, aula e tópico do curso).
 */
const PROVAS = { prf21, prf19, pf25, pf21, pf18, prf13, pf14, pf12 };

const DESTINO = new Map<string, { aula: string; conteudo: string }>(AULAS_DAS_PROVAS.flatMap(([aula, conteudo, ids]) => ids.split(" ").map((id) => [`pol-prova-${id}`, { aula, conteudo }] as const)));

export const QUESTOES_PROVAS_PRF_PF: QuestaoCurso[] = (Object.keys(PROVAS) as (keyof typeof PROVAS)[]).flatMap((p) =>
  montarItens(CADERNOS[p], PROVAS[p].TEXTOS, PROVAS[p].BRUTO).flatMap(({ bloco: _bloco, idioma: _idioma, ...item }) => {
    const d = DESTINO.get(item.id);
    if (!d) return [];
    // O treino só mostra o aviso que está em `pendencia` (ver leiNova.ts).
    // "PRF 2021 — Policial Rodoviário Federal" vira o selo "Concurso PRF 2021 (Cebraspe)" e o cargo no detalhe.
    const [concurso, cargo] = CADERNOS[p].prova.split(" — ");
    const prova = item.prova && { ...item.prova, selo: `Concurso ${concurso} (${CADERNOS[p].banca})`, caderno: cargo, observacao: undefined, pendencia: item.prova.pendencia ?? item.prova.observacao };
    return [{ ...item, prova, materia: d.aula.replace(/-x?\d+$/, ""), aula: d.aula, topico: d.conteudo, subassunto: item.topico }];
  }),
);

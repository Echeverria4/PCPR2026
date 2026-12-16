// Arquivo gerado: não editar à mão (gerar_ce.py). Banco em Certo/Errado no estilo Cebraspe (pedido de 11/12/26).
import type { QuestaoCurso } from "../../tipos";
import { CE_PENAL } from "./penal";
import { CE_PT } from "./pt";
import { CE_TRANSITO } from "./transito";

export const QUESTOES_CE: QuestaoCurso[] = [...CE_PENAL, ...CE_PT, ...CE_TRANSITO];

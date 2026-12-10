import React from "react";
import ReactDOM from "react-dom/client";
import Raiz from "./Raiz";
import ProtecaoErros from "./ProtecaoErros";
import "./styles.css";
import { limpezasUnicas, separarRepetidas, zerarTransitoPrfPolicial } from "./prf/cursos/completo/armazenamento";
import { migrarVistos, precisaMigrarVistos } from "./prf/cursos/migra/migrarVistos";

limpezasUnicas();
// Só a primeira resposta de cada questão conta na quantidade e no percentual (pedido de 20/11/26).
separarRepetidas("prf-policial");
// Respostas de Legislação de Trânsito da PRF Policial zeradas (pedido de 21/11/26).
zerarTransitoPrfPolicial();

function iniciar() {
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
      <ProtecaoErros>
        <Raiz />
      </ProtecaoErros>
    </React.StrictMode>,
  );
}

// Drive da PRF Policial reorganizado em 04/12/26: os blocos vistos vão para os ids novos antes de as telas lerem.
if (precisaMigrarVistos()) void migrarVistos().catch(() => undefined).finally(iniciar);
else iniciar();

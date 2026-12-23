import { lazy, Suspense, useEffect, useState } from "react";
import Central from "./central/Central";
import type { EntradaCurso } from "./central/entrada";
import { CURSOS, cursoAbrivel, type CursoId } from "./data/cursos";
import { IconesNovos } from "./icones/Emoji";
import JanelaPdf, { pdfDaUrl } from "./prf/aulas/JanelaPdf";

// O curso da PRF só baixa quando é aberto: quem estuda para a PCPR não carrega o banco dele.
const AppPrf = lazy(() => import("./prf/AppPrf"));
// A PCPR (oculta na Central desde 13/12/26) também só baixa quando aberta: a Central abre mais leve.
const App = lazy(() => import("./App"));
// Os outros cursos têm só as aulas: não baixam o banco da PRF.
const AppCurso = lazy(() => import("./prf/cursos/AppCurso"));

/** O curso aberto fica na URL (?curso=…): recarregar mantém o curso e o voltar do navegador leva à central. */
function cursoDaUrl(): CursoId | null {
  return cursoAbrivel(new URLSearchParams(window.location.search).get("curso"));
}

function gravarNaUrl(curso: CursoId | null) {
  const url = new URL(window.location.href);
  if (curso) url.searchParams.set("curso", curso);
  else url.searchParams.delete("curso");
  window.history.pushState(null, "", url);
}

/** A janela à parte que mostra só um PDF da aula (para a segunda tela). */
const PDF_SOZINHO = pdfDaUrl();

export default function Raiz() {
  if (PDF_SOZINHO) return <JanelaPdf id={PDF_SOZINHO.id} nome={PDF_SOZINHO.nome} />;
  return <RaizCursos />;
}

function RaizCursos() {
  // A entrada (aba, aula, mapa) só vale para o curso aberto pela Central; recarregar abre o curso no início.
  const [{ curso, entrada }, setAberto] = useState<{ curso: CursoId | null; entrada?: EntradaCurso }>(() => ({
    curso: cursoDaUrl(),
  }));

  useEffect(() => {
    const aoNavegar = () => setAberto({ curso: cursoDaUrl() });
    window.addEventListener("popstate", aoNavegar);
    return () => window.removeEventListener("popstate", aoNavegar);
  }, []);

  // Sem curso aberto, o título é da Central (muda com a seção).
  useEffect(() => {
    if (!curso) return;
    document.title = curso === "pcpr2026" ? "Operação PCPR 2026" : (CURSOS.find((c) => c.id === curso)?.nome ?? "Central de Estudos");
  }, [curso]);

  function abrir(id: CursoId, novaEntrada?: EntradaCurso) {
    // Desde 13/12/26 a Central leva só para a PRF 2. A PRF Policial (curso 1) fica oculta e o conteúdo dela é o da
    // PRF 2: uma aula dela vira o resumo da mesma aula, porque as aulas em vídeo da PRF 2 são outras.
    if (id === "prf-policial") {
      id = "prf-policial-2";
      if (novaEntrada?.aba === "aulas") novaEntrada = { ...novaEntrada, aba: "resumos" };
    }
    gravarNaUrl(id);
    setAberto({ curso: id, entrada: novaEntrada });
  }

  function voltarParaCursos() {
    gravarNaUrl(null);
    setAberto({ curso: null });
  }

  if (curso === "pcpr2026")
    return (
      <Suspense fallback={<div className="vazio">Carregando o curso…</div>}>
        <App onTrocarCurso={voltarParaCursos} />
      </Suspense>
    );
  if (curso === "prf-adm")
    return (
      <Suspense fallback={<div className="vazio">Carregando o curso…</div>}>
        <AppPrf onTrocarCurso={voltarParaCursos} entrada={entrada} />
      </Suspense>
    );
  // Ícones 3D só nos cursos novos e na Central (a PRF ADM e a PCPR ficam como estão).
  if (curso)
    return (
      <IconesNovos>
        <Suspense fallback={<div className="vazio">Carregando o curso…</div>}>
          <AppCurso key={curso} curso={curso} onTrocarCurso={voltarParaCursos} entrada={entrada} />
        </Suspense>
      </IconesNovos>
    );
  return (
    <IconesNovos>
      <Central onAbrir={abrir} />
    </IconesNovos>
  );
}

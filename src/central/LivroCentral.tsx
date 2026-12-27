import { useEffect, useState } from "react";
import LivroCtb from "../prf/cursos/completo/prf-policial/livro/LivroCtb";
import { LIVROS } from "../prf/cursos/completo/prf-policial/livro/livros";
import type { IdLivro, TelaLivro } from "../prf/cursos/completo/prf-policial/livro/tipos";
import type { AbrirCurso, Secao } from "./Central";

/**
 * Livros da lei dentro da Central (19/11/26; estante com CTB, CF, CP e CPP desde 26/12/26): estante → lista do livro →
 * capítulo com o texto da lei. A tela fica na URL (?secao=livro&livro=…&cap=…&art=…), então o voltar do celular volta
 * do capítulo para a lista e da lista para a estante. Link antigo sem "livro" e com "cap" é do CTB. O lido e o modo
 * memória são os mesmos da aba do curso.
 */
function telaDaUrl(): TelaLivro {
  const p = new URLSearchParams(window.location.search);
  const res = p.get("res");
  if (res) return { tipo: "resolucao", id: res };
  const pedido = p.get("livro");
  const livro = LIVROS.find((l) => l.id === pedido)?.id as IdLivro | undefined;
  const cap = p.get("cap");
  if (!cap) return livro ? { tipo: "inicio", livro } : { tipo: "estante" };
  const art = p.get("art");
  const base = { tipo: "capitulo" as const, livro: livro ?? "ctb", id: cap };
  return art ? { ...base, art } : base;
}

function gravarTela(t: TelaLivro) {
  const url = new URL(window.location.href);
  for (const p of ["livro", "cap", "art", "res"]) url.searchParams.delete(p);
  if (t.tipo === "inicio" || t.tipo === "capitulo") url.searchParams.set("livro", t.livro ?? "ctb");
  if (t.tipo === "capitulo") {
    url.searchParams.set("cap", t.id);
    if (t.art) url.searchParams.set("art", t.art);
  }
  if (t.tipo === "resolucao") url.searchParams.set("res", t.id);
  window.history.pushState(null, "", url);
}

interface Props {
  onAbrir: AbrirCurso;
  onIr: (secao: Secao, extra?: Record<string, string>) => void;
}

export default function LivroCentral({ onAbrir, onIr }: Props) {
  const [tela, setTela] = useState<TelaLivro>(telaDaUrl);

  useEffect(() => {
    const aoNavegar = () => setTela(telaDaUrl());
    window.addEventListener("popstate", aoNavegar);
    return () => window.removeEventListener("popstate", aoNavegar);
  }, []);

  function irPara(t: TelaLivro) {
    gravarTela(t);
    setTela(t);
  }

  return (
    <div className="cx-hubs cx-livro">
      <div className="cx-mapas-curso cx-livro-curso">
        <LivroCtb
          tela={tela}
          onTela={irPara}
          onAbrirMapa={(aula) => onIr("mapas", { mapa: aula })}
          onAbrirAula={(aula, grupo) => onAbrir("prf-policial-2", { aba: "resumos", grupo, aula })}
          onQuestoes={(aula) => onAbrir("prf-policial-2", { aba: "livro", fixar: aula })}
        />
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Citacao } from "./citacoes";
import { ItemLei } from "./LivroCtb";
import { carregarCapitulos, livroPorId } from "./livros";
import type { CapituloCtb, ItemCapitulo } from "./tipos";

type ItemArtigo = Extract<ItemCapitulo, { k: "art" }>;

/**
 * Janela do artigo citado na explicação (28/12/26): mostra o artigo inteiro, do texto do Livro da lei, por cima da
 * questão. O "Abrir no Livro da lei" abre o capítulo em outra aba, para não perder o treino.
 */
export default function ArtigoJanela({ citacao, onFechar }: { citacao: Citacao; onFechar: () => void }) {
  const info = livroPorId(citacao.livro);
  // undefined: carregando; null: o artigo não está no livro.
  const [achado, setAchado] = useState<{ cap: CapituloCtb; item: ItemArtigo } | null | undefined>(undefined);
  const [erro, setErro] = useState(false);
  const fechar = useRef<HTMLButtonElement>(null);
  // O pai passa uma função nova a cada render (o treino pode re-renderizar com o relógio): a ref evita refazer o efeito.
  const aoFechar = useRef(onFechar);
  aoFechar.current = onFechar;

  useEffect(() => {
    let vivo = true;
    carregarCapitulos(info)
      .then((caps) => {
        if (!vivo) return;
        for (const cap of caps)
          for (const item of cap.itens)
            if (item.k === "art" && item.id === citacao.art) return setAchado({ cap, item });
        setAchado(null);
      })
      .catch(() => vivo && setErro(true));
    return () => {
      vivo = false;
    };
  }, [info, citacao.art]);

  // Esc fecha; as outras teclas não chegam aos atalhos do treino (responder, próxima) enquanto a janela está aberta.
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    fechar.current?.focus();
    const rolagem = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Tab") return;
      e.stopImmediatePropagation();
      if (e.key === "Escape") {
        e.preventDefault();
        aoFechar.current();
      }
    };
    window.addEventListener("keydown", aoTeclar, true);
    return () => {
      window.removeEventListener("keydown", aoTeclar, true);
      document.body.style.overflow = rolagem;
      antes?.focus?.();
    };
  }, []);

  const base = `${import.meta.env.BASE_URL}?secao=livro&livro=${info.id}`;
  const endereco = achado ? `${base}&cap=${encodeURIComponent(achado.cap.id)}&art=${encodeURIComponent(achado.item.id)}` : base;

  return createPortal(
    <div
      className="lei-janela-fundo"
      onClick={(e) => {
        e.stopPropagation();
        if (e.target === e.currentTarget) onFechar();
      }}
    >
      <div className="lei-janela" role="dialog" aria-modal="true" aria-labelledby="lei-janela-titulo">
        <header className="lei-janela-topo">
          <div>
            <p className="lei-janela-lei">
              {info.emoji} {info.nome}
            </p>
            <h2 id="lei-janela-titulo" className="lei-janela-titulo">
              {info.sigla}, {citacao.rotulo}
            </h2>
            {achado && (
              <p className="lei-janela-onde">
                {achado.cap.numero} · {achado.cap.titulo}
              </p>
            )}
          </div>
          <button ref={fechar} type="button" className="lei-janela-fechar" onClick={onFechar} aria-label="Fechar">
            ✕
          </button>
        </header>

        <div className="lei-janela-corpo">
          {erro ? (
            <p className="lei-janela-aviso">Não deu para carregar o texto da lei agora. Confira a internet e tente de novo.</p>
          ) : achado === undefined ? (
            <p className="lei-janela-aviso">Carregando o artigo…</p>
          ) : achado === null ? (
            <p className="lei-janela-aviso">
              Esse artigo não está no {info.sigla}. A explicação pode estar falando de outra lei. Abra o livro para procurar.
            </p>
          ) : (
            <ItemLei item={achado.item} notas={false} destaque={null} />
          )}
        </div>

        <footer className="lei-janela-pe">
          <a className="lei-janela-abrir" href={endereco} target="_blank" rel="noopener">
            📖 Abrir no Livro da lei
          </a>
          <button type="button" className="lei-janela-voltar" onClick={onFechar}>
            Voltar à questão
          </button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}

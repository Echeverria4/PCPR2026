import { useEffect, useState } from "react";

/**
 * Tela cheia do navegador (F11) ou da própria página. O F11 não avisa a página, então a janela é comparada com a
 * tela. A comparação só vale com mouse: no celular a janela costuma ocupar a tela toda, e o leitor sumiria com o
 * botão de voltar.
 */
function estaEmTelaCheia(): boolean {
  if (typeof window === "undefined") return false;
  if (document.fullscreenElement) return true;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
  if (window.matchMedia("(display-mode: fullscreen)").matches) return true;
  return Math.abs(window.innerWidth - screen.width) <= 2 && Math.abs(window.innerHeight - screen.height) <= 2;
}

/** true enquanto o navegador está em tela cheia; volta a false ao sair dela. */
export function useTelaCheia(): boolean {
  const [cheia, setCheia] = useState(estaEmTelaCheia);

  useEffect(() => {
    const confere = () => setCheia(estaEmTelaCheia());
    const modo = window.matchMedia("(display-mode: fullscreen)");
    window.addEventListener("resize", confere);
    document.addEventListener("fullscreenchange", confere);
    modo.addEventListener("change", confere);
    confere();
    return () => {
      window.removeEventListener("resize", confere);
      document.removeEventListener("fullscreenchange", confere);
      modo.removeEventListener("change", confere);
    };
  }, []);

  return cheia;
}

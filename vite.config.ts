import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Dados da PRF Policial (usados também pela PRF 2) em pedaços separados (23/12/26).
 * Antes era um arquivo só de 20 MB: qualquer questão nova mudava o arquivo inteiro e o aparelho baixava tudo de novo.
 * Agora cada matéria, cada parte da fixação, cada arquivo de C/E e cada prova do treino é um pedaço; numa atualização
 * só o que mudou é baixado, e os pedaços descem em paralelo. Os arquivos de dados não importam nada fora da própria
 * pasta (só tipos), então a divisão não cria dependência circular. Fórmulas, provas inteiras e leis novas ficam como
 * estão, porque outras telas também carregam esses arquivos.
 */
const DADOS_PRF = "/src/prf/cursos/completo/prf-policial/";
const MATERIAS_PRF = new Set([
  "adm-a", "adm-b", "carreira", "constitucional", "dh", "discursivas", "eca", "especial", "espanhol",
  "etica", "fisica", "geopolitica", "info", "ingles", "penal", "proc", "pt", "rlm", "transito",
]);

function pedacoPrf(id: string): string | undefined {
  const caminho = id.replace(/\\/g, "/");
  const i = caminho.indexOf(DADOS_PRF);
  if (i < 0 || caminho.includes("?")) return undefined;
  const resto = caminho.slice(i + DADOS_PRF.length);
  if (!resto.endsWith(".ts")) return undefined;
  const partes = resto.split("/");
  if (partes.length === 1) {
    if (resto === "explicacoesExatas.ts") return "prf-explicacoes";
    if (resto === "didaticaExatas.ts") return "prf-didatica";
    return undefined;
  }
  const [pasta, arquivo] = partes;
  if (arquivo === "formulas.ts") return undefined;
  if (pasta === "ce" || pasta === "fx" || pasta === "treino") {
    return partes.length === 2 && arquivo !== "index.ts" ? `prf-${pasta}-${arquivo.slice(0, -3)}` : undefined;
  }
  if (pasta === "novas") return arquivo === "conteudo.ts" ? "prf-novas-conteudo" : undefined;
  return MATERIAS_PRF.has(pasta) ? `prf-${pasta}` : undefined;
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: pedacoPrf,
      },
    },
  },
});

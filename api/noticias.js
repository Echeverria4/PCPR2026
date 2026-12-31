/*
 * Manchetes ao vivo para o radar de concursos (aba Concursos 2027 da Central, 26/12/26).
 *
 * GET /api/noticias?q=busca1&q=busca2...  →  { gerado, itens: { [busca]: [{ t, s, d, u }] } }
 *   t = título (sem o " - Site" do fim), s = site, d = data ISO, u = link.
 *
 * Lê o RSS do Google Notícias (últimos 30 dias) de cada busca, fica só com manchetes de concurso (edital, vagas,
 * banca...) e tira os cursinhos. O cartão do app ainda filtra pelas marcas de cada concurso (radar.json).
 * A resposta fica 3 h no cache da Vercel, então o Google é consultado poucas vezes por dia.
 */

export const config = { runtime: "edge", regions: ["gru1"] };

const MAX_BUSCAS = 30;
const MAX_TAM = 80;
const POR_BUSCA = 15;

/** Assunto de concurso: a manchete precisa ter um destes pedaços (sem acento, minúsculo). */
const ASSUNTO =
  /concurs|edital|vaga|banca|inscri|aprovad|nomea|convoca|posse|autoriz|gabarito|prova|selec|cargo|excedente|formacao|orcamento/;

/** Não é notícia: questão comentada, dica de estudo, simulado. */
const RUIDO = /voce acertaria|questao caiu|caiu no concurso|como estudar|o que estudar|o que cai|apostila|simulado|dicas? (de|para)|plano de estudo/;

/** Cursinhos ficam de fora (o app só usa essas casas como referência). */
const BLOQUEADOS = ["estrategia", "gran cursos", "grancursos", "ceisc", "alfacon", "qbstudy", "literalidade", "magistrar", "qconcursos", "focusconcursos", "focus concursos", "direcaoconcursos", "direcao concursos", "novaconcursos", "nova concursos", "degrau cultural", "degraucultural"];
/** Site de cursinho ("...cursos" no endereço), sem barrar portais de notícia ("...concursos"). */
const CURSINHO_HOST = /(?<!con)cursos/;
/** Manchete que só supõe ("deve", "pode", "previsão"...) não entra: regra "nada inventado" (30/12/26). */
const SUPOSICAO = /\b(deve|devem|devera|deverao|pode|podem|podera|poderao|previs\w*|preve|preveem|projeta|projetam|expectativa|estimativa|promete|em breve|cogita\w*|rumor\w*|aposta\w*)\b/;

function normaliza(s) {
  return s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function decodifica(s) {
  return s
    .replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&")
    .trim();
}

function campo(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`));
  return m ? decodifica(m[1]) : "";
}

function bloqueado(site, url) {
  const n = normaliza(`${site} ${url}`);
  return BLOQUEADOS.some((b) => n.includes(b)) || CURSINHO_HOST.test(String(url).toLowerCase());
}

async function buscaUma(q) {
  const url =
    "https://news.google.com/rss/search?q=" +
    encodeURIComponent(`${q} when:30d`) +
    "&hl=pt-BR&gl=BR&ceid=BR:pt-419";
  const r = await fetch(url, {
    headers: { "User-Agent": "RadarEstudosBot/1.0 (personal study app)" },
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const xml = await r.text();
  const vistos = new Set();
  const itens = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const bloco = m[1];
    const fonte = bloco.match(/<source(?:\s+url="([^"]*)")?[^>]*>([\s\S]*?)<\/source>/);
    const site = fonte ? decodifica(fonte[2]) : "";
    const siteUrl = fonte && fonte[1] ? fonte[1] : "";
    let titulo = campo(bloco, "title");
    if (site && titulo.endsWith(` - ${site}`)) titulo = titulo.slice(0, -(site.length + 3)).trim();
    else titulo = titulo.replace(/\s+-\s+[^-]{2,60}$/, "").trim();
    const link = campo(bloco, "link");
    const data = Date.parse(campo(bloco, "pubDate"));
    if (!titulo || !link.startsWith("https://") || !Number.isFinite(data)) continue;
    const chave = normaliza(titulo);
    if (vistos.has(chave) || !ASSUNTO.test(chave) || RUIDO.test(chave) || SUPOSICAO.test(chave) || bloqueado(site, siteUrl)) continue;
    vistos.add(chave);
    itens.push({ t: titulo.slice(0, 220), s: site.slice(0, 60), d: new Date(data).toISOString(), u: link });
  }
  itens.sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
  return itens.slice(0, POR_BUSCA);
}

export default async function handler(req) {
  if (req.method !== "GET") return new Response("Método não aceito", { status: 405 });
  const buscas = [
    ...new Set(
      new URL(req.url).searchParams
        .getAll("q")
        .map((q) => q.trim())
        .filter((q) => q.length > 1 && q.length <= MAX_TAM),
    ),
  ].slice(0, MAX_BUSCAS);
  if (buscas.length === 0) {
    return Response.json({ erro: "informe ao menos um q" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }
  const resultados = await Promise.allSettled(buscas.map(buscaUma));
  const itens = {};
  let ok = 0;
  resultados.forEach((r, i) => {
    if (r.status === "fulfilled") {
      ok++;
      itens[buscas[i]] = r.value;
    } else {
      itens[buscas[i]] = [];
    }
  });
  if (ok === 0) {
    return Response.json({ erro: "fonte indisponível" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json(
    { gerado: new Date().toISOString(), itens },
    { headers: { "Cache-Control": "public, max-age=900, s-maxage=10800, stale-while-revalidate=86400" } },
  );
}

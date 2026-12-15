// Regressão dos relatos #462/#463: garante que as correções de UI/i18n
// não somem numa edição futura. Uso: node scripts/testes-ui-462-463.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const css = ler("quartz/styles/custom.scss");
const ux = ler("quartz/components/scripts/uxNavegacao.inline.ts");
const tsx = ler("quartz/components/SolicitarAjuste.tsx");
const inline = ler("quartz/components/scripts/solicitarAjuste.inline.ts");
const ptbr = ler("quartz/i18n/locales/pt-BR.ts");
const pv = ler("Publicar-Wiki/sistemas/recursos/padrao-de-vida.md");

// #462
assert.match(css, /body:has\(\.search-container\.active\) \.solicitar-ajuste/);
assert.match(
  css,
  /body:has\(\.global-graph-outer\.active\) \.solicitar-ajuste/,
);
assert.match(css, /:root\[reader-mode="on"\] \.solicitar-ajuste/);
assert.match(css, /\.sidebar\.right \{\s*padding-bottom: 5rem/);
assert.match(tsx, /data-solicitar-ajuste-fechar/);
assert.match(inline, /fecharX\?\.addEventListener\("click", fechar\)/);
assert.match(ux, /uxLimparClones/);
assert.match(ux, /removeAttribute\("id"\)/);
assert.match(ux, /contenedor\.hidden = !algumaVisivel/);
assert.match(
  css,
  /\.ux-filtro-busca,\s*\.ux-filtro-categoria \{\s*width: 100%/,
);
assert.match(css, /:root\[reader-mode="on"\] \.ui-sounds-toggle/);
// IDs do formulário existem uma vez na fonte
for (const id of ["solicitar-ajuste-imagem-url", "solicitar-ajuste-website"]) {
  assert.equal(tsx.split(`id="${id}"`).length - 1, 1, id);
}

// #463
assert.match(ux, /uxNormalizar/);
assert.match(css, /no-match:not\(\.ux-traduzido\)/);
assert.match(css, /\.breadcrumb-element p/);
assert.match(ux, /link\.textContent = "Início"/);
assert.match(ptbr, /itens nesta pasta/)
assert.match(ux, /itens nesta pasta/);
assert.doesNotMatch(ptbr, /items neste arquivo/);
assert.match(css, /white-space: nowrap/);
assert.doesNotMatch(css, /overflow-wrap: anywhere/);
assert.match(ux, /uxOcultarListagemDuplicada/);
assert.match(css, /Carregando gráfico…/);
assert.doesNotMatch(pv, /\| 14[^|]*\|[^|]*\|[^|]*\|\s*\|/);

// Contraste AA calculado (WCAG) dos pares citados no relato
function luminancia(hex) {
  const c = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((v) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}
function contraste(a, b) {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
assert.ok(contraste("#fcee09", "#0a0a0a") >= 4.5, "amarelo busca");
assert.ok(contraste("#00f0ff", "#0a0a0a") >= 4.5, "ciano busca");
assert.ok(contraste("#e3dd9e", "#0a0a0a") >= 4.5, "visitado escuro");
assert.ok(contraste("#496060", "#efece4") >= 4.5, "visitado claro");

console.log("testes-ui-462-463: OK");

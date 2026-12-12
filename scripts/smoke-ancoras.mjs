#!/usr/bin/env node
// Smoke test comportamental de âncoras dentro de grupos recolhidos.
//
// Uso:
//   node scripts/smoke-ancoras.mjs [base-url]
//
// base-url é opcional; padrão https://wiki-x-men-mcn.pages.dev
// Requer Node >= 22 (WebSocket e fetch nativos) e um Chrome/Chromium
// instalado. Aponte CHROME_BIN para o executável se ele não estiver no
// PATH. Sem dependência npm: fala CDP (Chrome DevTools Protocol) direto.
//
// Para cada caso, abre a URL com âncora em aba nova (carga fria) e afirma:
//   1. o alvo existe (getElementById do hash decodificado);
//   2. nenhum ancestral .callout está recolhido (sem .is-collapsed) e
//      nenhum ancestral <details> está fechado — o grupo expandiu;
//   3. o alvo foi rolado para dentro da viewport (bounding box visível).
// Sai != 0 se qualquer caso falhar.

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, existsSync, readFileSync, accessSync, constants } from "node:fs";
import { tmpdir, platform } from "node:os";
import { join, delimiter } from "node:path";

const base = (process.argv[2] || "https://wiki-x-men-mcn.pages.dev").replace(/\/$/, "");
if (base === "--help" || base === "-h") {
  console.log("uso: node scripts/smoke-ancoras.mjs [base-url]");
  process.exit(0);
}

const CASES = [
  {
    nome: "qualidade em callout recolhido",
    path: "/sistemas/qualidades/habilidades#memória-eidética",
  },
  {
    nome: "sistema em callout recolhido",
    path: "/sistemas/resolucao-de-cenas/intriga#compostura",
  },
  {
    nome: "span id no título do callout recolhido",
    path: "/sistemas/resolucao-de-cenas/intriga#manobras-de-intriga",
  },
  {
    // A transcrição/resumo da sessão vive em <details> recolhido; o alvo
    // é um heading dentro dele (mesmo mecanismo de expansão).
    nome: "sessão com bloco recolhido (<details>)",
    path: "/sessoes/s02e26#2-desenvolvimento-cronológico-e-conflitos",
  },
];

function findChrome() {
  if (process.env.CHROME_BIN) {
    // Definido explicitamente: respeita ou falha com mensagem clara.
    return existsSync(process.env.CHROME_BIN) ? process.env.CHROME_BIN : null;
  }
  const candidates = [
    "google-chrome", "google-chrome-stable", "chromium", "chromium-browser",
    "chrome", "/opt/meta-chromium/chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  ].filter(Boolean);
  for (const c of candidates) {
    if (c.includes("/") || c.includes("\\")) {
      if (existsSync(c)) return c;
    } else {
      for (const dir of (process.env.PATH || "").split(delimiter)) {
        const full = join(dir, c);
        try {
          accessSync(full, constants.X_OK);
          return full;
        } catch { /* segue procurando */ }
      }
    }
  }
  return null;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function launchChrome() {
  const bin = findChrome();
  if (!bin) throw new Error("Chrome/Chromium não encontrado (defina CHROME_BIN)");
  const userDataDir = mkdtempSync(join(tmpdir(), "smoke-ancoras-"));
  const args = [
    "--headless=new", "--disable-gpu", "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`, "--window-size=1280,900",
    "--no-first-run", "--disable-extensions",
  ];
  if (process.env.SMOKE_NO_SANDBOX || (process.getuid && process.getuid() === 0)) {
    args.push("--no-sandbox");
  }
  const proc = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
  let stderr = "";
  proc.on("error", (e) => { stderr += String(e); });
  proc.stderr.on("data", (d) => { stderr += d; });
  const portFile = join(userDataDir, "DevToolsActivePort");
  for (let i = 0; i < 100; i++) {
    if (existsSync(portFile)) {
      const [port, wsPath] = readFileSync(portFile, "utf8").trim().split("\n");
      return { proc, userDataDir, wsUrl: `ws://127.0.0.1:${port}${wsPath}` };
    }
    if (proc.exitCode !== null) break;
    await sleep(100);
  }
  proc.kill();
  throw new Error(`Chrome não subiu (${bin}): ${stderr.slice(-500)}`);
}

class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        for (const fn of this.listeners.get(msg.method) || []) fn(msg.params, msg.sessionId);
      }
    });
  }
  send(method, params = {}, sessionId) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }
  once(method, sessionId, timeoutMs = 30000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`timeout esperando ${method}`)), timeoutMs);
      const fn = (params, sid) => {
        if (sessionId && sid !== sessionId) return;
        clearTimeout(timer);
        const arr = this.listeners.get(method) || [];
        this.listeners.set(method, arr.filter((f) => f !== fn));
        resolve(params);
      };
      const arr = this.listeners.get(method) || [];
      arr.push(fn);
      this.listeners.set(method, arr);
    });
  }
}

const CHECK_EXPR = `(() => {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = document.getElementById(id);
  if (!el) return { ok: false, motivo: "alvo não encontrado: #" + id };
  const callouts = [];
  const details = [];
  for (let n = el; n; n = n.parentElement) {
    if (n.classList && n.classList.contains("callout")) {
      callouts.push(n.classList.contains("is-collapsed"));
    }
    if (n.tagName === "DETAILS") details.push(n.open);
  }
  const r = el.getBoundingClientRect();
  const naViewport = r.bottom > 0 && r.top < window.innerHeight && r.top >= -2;
  const expandido = !callouts.includes(true) && !details.includes(false);
  return {
    ok: expandido && naViewport,
    expandido, naViewport,
    calloutsRecolhidos: callouts.filter(Boolean).length,
    detailsFechados: details.filter((o) => !o).length,
    topo: Math.round(r.top), alturaViewport: window.innerHeight,
    scrollY: Math.round(window.scrollY),
  };
})()`;

async function runCase(cdp, testCase) {
  const url = base + encodeURI(testCase.path);
  const { targetId } = await cdp.send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.send("Target.attachToTarget", { targetId, flatten: true });
  try {
    await cdp.send("Page.enable", {}, sessionId);
    const loaded = cdp.once("Page.loadEventFired", sessionId);
    await cdp.send("Page.navigate", { url }, sessionId);
    await loaded;
    // O script de expansão/rolagem roda após a carga; espera assentar.
    let last = null;
    for (let i = 0; i < 40; i++) {
      const { result } = await cdp.send("Runtime.evaluate", {
        expression: CHECK_EXPR, returnByValue: true,
      }, sessionId);
      last = result.value;
      if (last && last.ok) break;
      await sleep(250);
    }
    return { url, ...last };
  } finally {
    await cdp.send("Target.closeTarget", { targetId }).catch(() => {});
  }
}

async function main() {
  console.log(`smoke de âncoras contra ${base} (${platform()})`);
  const { proc, userDataDir, wsUrl } = await launchChrome();
  let failures = 0;
  try {
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      ws.addEventListener("open", resolve, { once: true });
      ws.addEventListener("error", reject, { once: true });
    });
    const cdp = new Cdp(ws);
    for (const testCase of CASES) {
      try {
        const r = await runCase(cdp, testCase);
        if (r.ok) {
          console.log(`PASS ${testCase.nome}: ${r.url} ` +
            `(topo=${r.topo}px, viewport=${r.alturaViewport}px, scrollY=${r.scrollY})`);
        } else {
          failures++;
          console.log(`FAIL ${testCase.nome}: ${r.url} -> ${JSON.stringify(r)}`);
        }
      } catch (e) {
        failures++;
        console.log(`FAIL ${testCase.nome}: ${base}${testCase.path} -> ${e.message}`);
      }
    }
    ws.close();
  } finally {
    proc.kill();
    rmSync(userDataDir, { recursive: true, force: true });
  }
  console.log(failures ? `\nSMOKE FALHOU (${failures} caso(s))` : "\nSMOKE OK");
  process.exit(failures ? 1 : 0);
}

main().catch((e) => {
  console.error(`erro: ${e.message}`);
  process.exit(2);
});

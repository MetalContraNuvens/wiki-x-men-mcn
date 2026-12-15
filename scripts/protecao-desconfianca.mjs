// Runner da proteção `desconfiança` (#407), chamado pelo workflow
// .github/workflows/protecao-desconfianca.yaml (enquanto o token do conector
// não puder criar o workflow, o YAML pronto fica em
// docs/protecao-desconfianca.workflow.yaml — ver docs/canal-relatos-externos.md).
//
// Lê o payload do evento em GITHUB_EVENT_PATH, decide com a lógica pura de
// protecao-desconfianca-logica.mjs e age via API com o GITHUB_TOKEN do
// workflow (permissions: issues: write). Sem dependências: node >= 22.

import { readFileSync } from "node:fs"
import { decidir, LABEL, DONO } from "./protecao-desconfianca-logica.mjs"

const evento = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"))
const repo = process.env.GITHUB_REPOSITORY
const token = process.env.GITHUB_TOKEN
const numero = evento.issue?.number

async function api(metodo, caminho, corpo) {
  const resp = await fetch(`https://api.github.com${caminho}`, {
    method: metodo,
    headers: {
      authorization: `Bearer ${token}`,
      accept: "application/vnd.github+json",
      "content-type": "application/json",
      "user-agent": "protecao-desconfianca",
    },
    body: corpo ? JSON.stringify(corpo) : undefined,
  })
  if (!resp.ok) throw new Error(`${metodo} ${caminho} -> HTTP ${resp.status}`)
  return resp.status === 204 ? null : resp.json()
}

async function comentariosDaIssue() {
  const todos = []
  for (let pagina = 1; pagina <= 10; pagina++) {
    const lote = await api(
      "GET",
      `/repos/${repo}/issues/${numero}/comments?per_page=100&page=${pagina}`,
    )
    todos.push(...lote)
    if (lote.length < 100) break
  }
  return todos
}

async function comentar(texto) {
  await api("POST", `/repos/${repo}/issues/${numero}/comments`, { body: texto })
}

const comentarios = evento.action === "closed" ? await comentariosDaIssue() : []
const decisao = decidir(evento, comentarios)
console.log(`proteção desconfiança: ação=${decisao.acao} motivo=${decisao.motivo}`)

if (decisao.acao === "reabrir") {
  await api("PATCH", `/repos/${repo}/issues/${numero}`, { state: "open" })
  await api("POST", `/repos/${repo}/issues/${numero}/labels`, { labels: [LABEL] })
  await comentar(
    [
      "**Proteção `desconfiança` acionada: issue reaberta automaticamente.**",
      "",
      `Motivo: ${decisao.motivo}. Relatos externos não validados só são encerrados`,
      `com autorização humana explícita de @${DONO}, registrada nesta issue como`,
      `\`/autorizo-fechar #${numero}\`. Agentes podem investigar, comentar e propor`,
      "correções, mas não encerrar nem considerar o relato resolvido sem essa autorização.",
    ].join("\n"),
  )
} else if (decisao.acao === "repor-label") {
  await api("POST", `/repos/${repo}/issues/${numero}/labels`, { labels: [LABEL] })
  await comentar(
    [
      "**Proteção `desconfiança` acionada: label reposta automaticamente.**",
      "",
      `Motivo: ${decisao.motivo}. A proteção só sai por decisão de @${DONO}`,
      `(autorização de fechamento: \`/autorizo-fechar #${numero}\`).`,
    ].join("\n"),
  )
} else if (decisao.acao === "registrar-autorizacao") {
  await comentar(
    `Autorização de fechamento registrada (comentário de @${DONO} com \`/autorizo-fechar #${numero}\`). ` +
      "O fechamento desta issue está permitido; o histórico permanece nesta issue.",
  )
}

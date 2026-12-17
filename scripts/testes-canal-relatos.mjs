// Testes locais do canal de relatos externos (#407) — node puro, sem rede.
// Rodar: node scripts/testes-canal-relatos.mjs
// Cobre a Function (validação, honeypot, rate limit, injeção, falha, sem
// secret, duplicadas) e a lógica de proteção (reabrir, repor label,
// autorizado). O formulário/mobile é conferido no HTML ao vivo + CSS.

import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import {
  handleRequest,
  montarIssue,
  rateBuckets,
  dedupeEntries,
  LIMITS,
} from "../functions/api/solicitar-ajuste.js"
import { decidir } from "./protecao-desconfianca-logica.mjs"

let passaram = 0
const falhas = []
async function teste(nome, fn) {
  rateBuckets.clear()
  dedupeEntries.clear()
  try {
    await fn()
    passaram++
    console.log(`ok - ${nome}`)
  } catch (e) {
    falhas.push(nome)
    console.log(`FALHOU - ${nome}: ${e.message}`)
  }
}

const HOST = "wiki-x-men-mcn.pages.dev"
function req(payload, opts = {}) {
  return new Request(`https://${HOST}/api/solicitar-ajuste`, {
    method: opts.method ?? "POST",
    headers: {
      "content-type": opts.contentType ?? "application/json",
      origin: opts.origin ?? `https://${HOST}`,
      "cf-connecting-ip": opts.ip ?? "203.0.113.10",
    },
    body: opts.method === "GET" ? undefined : JSON.stringify(payload),
  })
}
const valido = {
  descricao: "O nome do personagem está grafado errado nesta página.",
  trecho: "trecho citado",
  url: `https://${HOST}/personagens/nala`,
  titulo: "Nala",
  slug: "personagens/nala",
  arquivo: "Publicar-Wiki/personagens/nala.md",
  website: "",
}
function fetchOk(registro, existentes = []) {
  return async (url, init) => {
    // verificação prévia (#568): listagem de issues recentes
    if (String(url).includes("/issues?")) {
      return new Response(JSON.stringify(existentes), { status: 200 })
    }
    registro.push({ url, init, corpo: JSON.parse(init.body) })
    return new Response(JSON.stringify({ number: 900 + registro.length }), { status: 201 })
  }
}
function issueRelato(number, descricao, opts = {}) {
  return {
    number,
    state: opts.state ?? "open",
    title: `[Relato externo] ${descricao.slice(0, 60)}`,
    labels: opts.protegida === false ? [] : [{ name: "desconfiança" }],
    body: [
      `<!-- relato-externo:id=00000000-0000-4000-8000-${String(number).padStart(12, "0")} -->`,
      "",
      "## Relato original (integral)",
      "",
      "```text",
      descricao,
      "```",
      "",
      "## Contexto",
      "",
      `- URL: ${opts.url ?? valido.url}`,
      `- Arquivo/slug: ${opts.slug ?? valido.arquivo}`,
    ].join("\n"),
  }
}
const env = { GITHUB_ISSUES_TOKEN: "token-de-teste-local", CF_PAGES_COMMIT_SHA: "abc123" }

await teste("1. submissão normal cria issue com label, marcador e contexto", async () => {
  const reg = []
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg) })
  assert.equal(resp.status, 201)
  const dados = await resp.json()
  assert.equal(dados.ok, true)
  assert.equal(dados.issueNumber, 901)
  assert.ok(dados.submissionId)
  assert.equal(reg.length, 1)
  assert.deepEqual(reg[0].corpo.labels, ["desconfiança"])
  assert.match(reg[0].corpo.title, /^\[Relato externo\] /)
  assert.match(reg[0].corpo.body, /<!-- relato-externo:id=[0-9a-f-]{36} -->/)
  assert.match(reg[0].corpo.body, /## Relato original \(integral\)/)
  assert.match(reg[0].corpo.body, /## Análise do Muse\n\nPendente/)
  assert.match(reg[0].corpo.body, /Aguardando revisão humana/)
  assert.match(reg[0].corpo.body, /abc123/)
  assert.match(reg[0].corpo.body, /## Verificação prévia de redundância e obsolescência/)
  assert.match(reg[0].corpo.body, /Nenhuma issue semelhante/)
})

await teste("2. descrição vazia/curta é rejeitada sem criar issue", async () => {
  const reg = []
  for (const descricao of ["", "   ", "curto"]) {
    const resp = await handleRequest(req({ ...valido, descricao }), env, { fetchFn: fetchOk(reg) })
    assert.equal(resp.status, 422)
  }
  assert.equal(reg.length, 0)
})

await teste("3. descrição longa e trecho longo são rejeitados", async () => {
  const reg = []
  const longa = await handleRequest(
    req({ ...valido, descricao: "x".repeat(LIMITS.descricaoMax + 1) }),
    env,
    { fetchFn: fetchOk(reg) },
  )
  assert.equal(longa.status, 422)
  const trechoLongo = await handleRequest(
    req({ ...valido, trecho: "y".repeat(LIMITS.trechoMax + 1) }),
    env,
    { fetchFn: fetchOk(reg) },
  )
  assert.equal(trechoLongo.status, 422)
  assert.equal(reg.length, 0)
})

await teste("4. HTML/script/menção/ref vão inertes em bloco de código", async () => {
  const reg = []
  const ataque =
    "<script>alert(1)</script> @MetalContraNuvens #407 ```\nfecha o bloco\n``` /autorizo-fechar #1"
  const resp = await handleRequest(req({ ...valido, descricao: ataque }), env, {
    fetchFn: fetchOk(reg),
  })
  assert.equal(resp.status, 201)
  const corpo = reg[0].corpo.body
  // fence maior que a maior sequência de backticks do relato (3) => 4
  assert.ok(corpo.includes("````text\n" + ataque + "\n````"), "relato integral dentro da fence")
  // título sem @ # < > backtick
  assert.ok(!/[@#<>`]/.test(reg[0].corpo.title.replace("[Relato externo] ", "")))
})

await teste("5a. honeypot preenchido: sucesso silencioso, nenhuma issue", async () => {
  const reg = []
  const resp = await handleRequest(req({ ...valido, website: "http://spam" }), env, {
    fetchFn: fetchOk(reg),
  })
  assert.equal(resp.status, 200)
  assert.equal((await resp.json()).issueNumber, null)
  assert.equal(reg.length, 0)
})

await teste("5b. rate limit por IP (hash) barra após o teto da janela", async () => {
  const reg = []
  for (let i = 0; i < LIMITS.rateMax; i++) {
    const r = await handleRequest(req({ ...valido, descricao: `${valido.descricao} (${i})` }), env, {
      fetchFn: fetchOk(reg),
    })
    assert.equal(r.status, 201)
  }
  const excedeu = await handleRequest(req({ ...valido, descricao: `${valido.descricao} (extra)` }), env, {
    fetchFn: fetchOk(reg),
  })
  assert.equal(excedeu.status, 429)
  assert.equal(reg.length, LIMITS.rateMax)
  // outro IP não é afetado; IP cru não fica guardado (só hash hex de 64)
  const outro = await handleRequest(req(valido, { ip: "198.51.100.7" }), env, {
    fetchFn: fetchOk(reg),
  })
  assert.equal(outro.status, 201)
  for (const chave of rateBuckets.keys()) assert.match(chave, /^[0-9a-f]{64}$/)
})

await teste("6. duplicata idêntica na janela: mesma issue, sem criar outra", async () => {
  const reg = []
  const a = await (await handleRequest(req(valido), env, { fetchFn: fetchOk(reg) })).json()
  const respB = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg) })
  const b = await respB.json()
  assert.equal(respB.status, 200)
  assert.equal(b.duplicada, true)
  assert.equal(b.issueNumber, a.issueNumber)
  assert.equal(b.submissionId, a.submissionId)
  assert.equal(reg.length, 1)
  // texto diferente na mesma página não é duplicata
  const c = await (
    await handleRequest(req({ ...valido, descricao: "Outro problema, texto diferente." }), env, {
      fetchFn: fetchOk(reg),
    })
  ).json()
  assert.notEqual(c.issueNumber, a.issueNumber)
  assert.equal(reg.length, 2)
})

await teste("6b. cinco envios paralelos idênticos = uma issue só (bug #418–#422)", async () => {
  const reg = []
  const respostas = await Promise.all(
    Array.from({ length: 5 }, () => handleRequest(req(valido), env, { fetchFn: fetchOk(reg) })),
  )
  const dados = await Promise.all(respostas.map((r) => r.json()))
  assert.equal(reg.length, 1)
  assert.ok(dados.every((d) => d.ok && d.issueNumber === dados[0].issueNumber))
  assert.equal(dados.filter((d) => d.duplicada).length, 4)
})

await teste("6c. mesmo relato depois da janela de idempotência cria issue nova", async () => {
  const reg = []
  const t0 = new Date("2026-12-15T12:00:00Z")
  const a = await (
    await handleRequest(req(valido), env, { fetchFn: fetchOk(reg), agora: () => t0 })
  ).json()
  const depois = new Date(t0.getTime() + LIMITS.dedupeWindowMs + 1000)
  const b = await (
    await handleRequest(req(valido), env, { fetchFn: fetchOk(reg), agora: () => depois })
  ).json()
  assert.notEqual(b.issueNumber, a.issueNumber)
  assert.equal(reg.length, 2)
})

await teste("6d. falha na criação libera a chave: retry idêntico funciona", async () => {
  const reg = []
  let falhar = true
  const fetchInstavel = async (url, init) => {
    if (String(url).includes("/issues?")) return new Response("[]", { status: 200 })
    if (falhar) return new Response("erro", { status: 500 })
    return fetchOk(reg)(url, init)
  }
  const r1 = await handleRequest(req(valido), env, { fetchFn: fetchInstavel })
  assert.equal(r1.status, 502)
  falhar = false
  const r2 = await handleRequest(req(valido), env, { fetchFn: fetchInstavel })
  assert.equal(r2.status, 201)
  assert.equal(reg.length, 1)
})

await teste("7. falha da API do GitHub: erro claro, sem retry que duplique", async () => {
  let chamadas = 0
  const fetchFalha = async (url) => {
    if (String(url).includes("/issues?")) return new Response("[]", { status: 200 })
    chamadas++
    return new Response("erro", { status: 500 })
  }
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchFalha })
  assert.equal(resp.status, 502)
  assert.match((await resp.json()).error, /não foi enviado/)
  assert.equal(chamadas, 1)
  const fetchRede = async (url) => {
    if (String(url).includes("/issues?")) return new Response("[]", { status: 200 })
    throw new Error("rede")
  }
  rateBuckets.clear()
  const resp2 = await handleRequest(req(valido), env, { fetchFn: fetchRede })
  assert.equal(resp2.status, 502)
})

await teste("8. sem secret: 503 claro e nenhuma chamada ao GitHub", async () => {
  const reg = []
  const resp = await handleRequest(req(valido), {}, { fetchFn: fetchOk(reg) })
  assert.equal(resp.status, 503)
  assert.match((await resp.json()).error, /não está configurado/)
  assert.equal(reg.length, 0)
})

await teste("9. método/origem/content-type errados são rejeitados", async () => {
  const reg = []
  assert.equal(
    (await handleRequest(req(valido, { method: "GET" }), env, { fetchFn: fetchOk(reg) })).status,
    405,
  )
  assert.equal(
    (await handleRequest(req(valido, { origin: "https://evil.example" }), env, { fetchFn: fetchOk(reg) }))
      .status,
    403,
  )
  assert.equal(
    (await handleRequest(req(valido, { contentType: "text/plain" }), env, { fetchFn: fetchOk(reg) }))
      .status,
    415,
  )
  assert.equal(reg.length, 0)
})

await teste("10. Turnstile configurado exige token válido", async () => {
  const envTs = { ...env, TURNSTILE_SECRET: "segredo-de-teste" }
  const fetchTs = (sucesso) => async (url, init) => {
    if (String(url).includes("/issues?")) return new Response("[]", { status: 200 })
    if (String(url).includes("siteverify")) {
      return new Response(JSON.stringify({ success: sucesso }), { status: 200 })
    }
    return new Response(JSON.stringify({ number: 777 }), { status: 201 })
  }
  const sem = await handleRequest(req(valido), envTs, { fetchFn: fetchTs(false) })
  assert.equal(sem.status, 403)
  rateBuckets.clear()
  const com = await handleRequest(req({ ...valido, turnstileToken: "tok" }), envTs, {
    fetchFn: fetchTs(true),
  })
  assert.equal(com.status, 201)
})

// --- Proteção de fechamento (lógica pura; o workflow executa a ação) ---
const issueProtegida = {
  number: 42,
  body: "<!-- relato-externo:id=123e4567-e89b-12d3-a456-426614174000 -->\nrelato",
  labels: [{ name: "desconfiança" }],
}

await teste("11. fechamento por agente/automação sem autorização => reabrir", async () => {
  for (const login of ["algum-agente", "outra-pessoa"]) {
    const d = decidir({ action: "closed", issue: issueProtegida, sender: { login } }, [])
    assert.equal(d.acao, "reabrir")
  }
  // autorização de outra pessoa ou para outra issue não vale
  const comentarios = [
    { user: { login: "algum-agente" }, body: "/autorizo-fechar #42" },
    { user: { login: "MetalContraNuvens" }, body: "/autorizo-fechar #41" },
  ]
  const d = decidir(
    { action: "closed", issue: issueProtegida, sender: { login: "algum-agente" } },
    comentarios,
  )
  assert.equal(d.acao, "reabrir")
  // só o marcador (label já removida) continua protegido
  const semLabel = { ...issueProtegida, labels: [] }
  assert.equal(
    decidir({ action: "closed", issue: semLabel, sender: { login: "x" } }, []).acao,
    "reabrir",
  )
})

await teste("12. remoção da label por não-autorizado => repor; pelo dono, ok", async () => {
  const evento = {
    action: "unlabeled",
    issue: issueProtegida,
    label: { name: "desconfiança" },
    sender: { login: "algum-agente" },
  }
  assert.equal(decidir(evento).acao, "repor-label")
  assert.equal(
    decidir({ ...evento, sender: { login: "MetalContraNuvens" } }).acao,
    "nenhuma",
  )
  assert.equal(decidir({ ...evento, label: { name: "outra" } }).acao, "nenhuma")
})

await teste("13. fechamento autorizado (dono ou /autorizo-fechar #N) é permitido", async () => {
  assert.equal(
    decidir(
      { action: "closed", issue: issueProtegida, sender: { login: "MetalContraNuvens" } },
      [],
    ).acao,
    "nenhuma",
  )
  const comentarios = [{ user: { login: "MetalContraNuvens" }, body: "ok, /autorizo-fechar #42" }]
  assert.equal(
    decidir({ action: "closed", issue: issueProtegida, sender: { login: "agente" } }, comentarios)
      .acao,
    "nenhuma",
  )
  // registro da autorização quando o dono comenta
  const reg = decidir({
    action: "created",
    issue: issueProtegida,
    comment: { body: "/autorizo-fechar #42" },
    sender: { login: "MetalContraNuvens" },
  })
  assert.equal(reg.acao, "registrar-autorizacao")
  // github-actions[bot] nunca autoriza nem dispara ação
  assert.equal(
    decidir({
      action: "created",
      issue: issueProtegida,
      comment: { body: "/autorizo-fechar #42" },
      sender: { login: "github-actions[bot]" },
    }).acao,
    "nenhuma",
  )
  // issue comum (sem marcador/label) fecha livremente
  assert.equal(
    decidir(
      { action: "closed", issue: { number: 7, body: "normal", labels: [] }, sender: { login: "x" } },
      [],
    ).acao,
    "nenhuma",
  )
})

await teste("14. montagem da issue preserva histórico/decisão e não vaza infra", async () => {
  const issue = montarIssue(
    { ...valido, tituloPagina: "Nala", enviadoEm: "2026-12-14T22:00:00.000Z" },
    "123e4567-e89b-12d3-a456-426614174000",
    "",
  )
  assert.match(issue.body, /## Histórico/)
  assert.match(issue.body, /## Decisão editorial/)
  assert.match(issue.body, /\(não disponível no ambiente\)/)
  assert.ok(!/token|secret|203\.0\.113/i.test(issue.body))
})

await teste("15. link de imagem https válido entra inerte na issue (#427)", async () => {
  const reg = []
  const imagemUrl = "https://exemplo.com/arte/nala.png?x=1"
  const resp = await handleRequest(req({ ...valido, imagemUrl }), env, { fetchFn: fetchOk(reg) })
  assert.equal(resp.status, 201)
  const corpo = reg[0].corpo.body
  assert.match(corpo, /### Link de imagem sugerido pelo visitante/)
  assert.ok(corpo.includes("```text\n" + imagemUrl + "\n```"), "URL em bloco de código, sem embed")
  assert.match(corpo, /o servidor não buscou a URL/)
  assert.ok(!corpo.includes("!["), "sem embed de imagem")
  // sem link: seção não aparece
  const reg2 = []
  await handleRequest(req(valido), env, { fetchFn: fetchOk(reg2) })
  assert.ok(!reg2[0].corpo.body.includes("Link de imagem sugerido"))
})

await teste("16. link de imagem inválido é rejeitado sem criar issue (#427)", async () => {
  const reg = []
  const invalidos = [
    "http://exemplo.com/a.png",
    "javascript:alert(1)",
    "data:image/png;base64,AAAA",
    "//exemplo.com/a.png",
    "não é url",
    "https://usuario:senha@exemplo.com/a.png",
    "https://exemplo.com/" + "a".repeat(LIMITS.imagemUrlMax),
    12345,
  ]
  for (const imagemUrl of invalidos) {
    const resp = await handleRequest(req({ ...valido, imagemUrl }), env, { fetchFn: fetchOk(reg) })
    assert.equal(resp.status, 422, String(imagemUrl))
    assert.match((await resp.json()).error, /link da imagem/)
  }
  assert.equal(reg.length, 0)
})

await teste("17. mesmo relato com link de imagem diferente não é duplicata (#427)", async () => {
  const reg = []
  const a = await (
    await handleRequest(req({ ...valido, imagemUrl: "https://exemplo.com/a.png" }), env, {
      fetchFn: fetchOk(reg),
    })
  ).json()
  const b = await (
    await handleRequest(req({ ...valido, imagemUrl: "https://exemplo.com/b.png" }), env, {
      fetchFn: fetchOk(reg),
    })
  ).json()
  assert.notEqual(b.issueNumber, a.issueNumber)
  assert.equal(reg.length, 2)
})

await teste("18. sucesso fecha o popup e avisa fora do diálogo; erro mantém aberto (#448)", async () => {
  const inline = await readFile(
    new URL("../quartz/components/scripts/solicitarAjuste.inline.ts", import.meta.url),
    "utf8",
  )
  const componente = await readFile(
    new URL("../quartz/components/SolicitarAjuste.tsx", import.meta.url),
    "utf8",
  )
  // aviso fora do <dialog>, com aria-live
  assert.match(componente, /data-solicitar-ajuste-aviso/)
  assert.ok(
    componente.indexOf("data-solicitar-ajuste-aviso") < componente.indexOf("<dialog\n"),
    "aviso fica fora do diálogo",
  )
  // sucesso: confirmação com número vai pro aviso e o diálogo fecha
  assert.match(inline, /aviso\.textContent = confirmacao/)
  assert.match(inline, /Solicitação registrada como #\$\{dados\.issueNumber\}/)
  const trechoSucesso = inline.slice(inline.indexOf("const confirmacao"))
  assert.ok(trechoSucesso.indexOf("aviso.hidden = false") < trechoSucesso.indexOf("fechar()"))
  // erro: mostrarErro não fecha o diálogo nem limpa o texto
  const trechoErro = inline.slice(
    inline.indexOf("const mostrarErro"),
    inline.indexOf("if (texto.length < DESCRICAO_MIN)"),
  )
  assert.ok(!trechoErro.includes("fechar()"))
  assert.ok(!inline.includes('status.classList.add("solicitar-ajuste-ok")'))
})


await teste("19. duplicata exata de protegida aberta: comentário nela, nenhuma issue nova (#568)", async () => {
  const reg = []
  const existentes = [issueRelato(567, valido.descricao)]
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg, existentes) })
  assert.equal(resp.status, 200)
  const dados = await resp.json()
  assert.equal(dados.issueNumber, 567)
  assert.equal(dados.duplicada, true)
  assert.equal(dados.registradaNaExistente, true)
  assert.equal(reg.length, 1, "só o comentário, nenhuma criação")
  assert.match(reg[0].url, /\/issues\/567\/comments$/)
  // relato integral e inertizado preservado no comentário, com contexto
  assert.ok(reg[0].corpo.body.includes("```text\n" + valido.descricao + "\n```"))
  assert.match(reg[0].corpo.body, /relato-externo:id=/)
  assert.match(reg[0].corpo.body, /duplicata exata/)
  // acento/caixa/pontuação diferentes ainda é exata após normalização
  const reg2 = []
  const resp2 = await handleRequest(
    req({ ...valido, descricao: "O NOME do personagem esta grafado errado nesta pagina!" }),
    env,
    { fetchFn: fetchOk(reg2, existentes) },
  )
  assert.equal((await resp2.json()).issueNumber, 567)
  assert.match(reg2[0].url, /\/issues\/567\/comments$/)
})

await teste("20. semelhante não exata: issue nova com referência cruzada (#568)", async () => {
  const reg = []
  const existentes = [
    issueRelato(560, "O nome do personagem está grafado errado na página da Nala também."),
  ]
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg, existentes) })
  assert.equal(resp.status, 201)
  const dados = await resp.json()
  assert.deepEqual(dados.semelhantes, [560])
  assert.equal(reg.length, 1)
  assert.match(reg[0].url, /\/issues$/)
  assert.match(reg[0].corpo.body, /#560 \(aberta, protegida, similaridade \d+%\) — possível redundância/)
  assert.match(reg[0].corpo.body, /Nada foi fundido, fechado ou desprotegido/)
})

await teste("21. duplicata de fechada ou de comum: issue nova com alerta, sem fundir (#568)", async () => {
  const reg = []
  const fechada = [issueRelato(497, valido.descricao, { state: "closed" })]
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg, fechada) })
  assert.equal(resp.status, 201)
  assert.match(reg[0].corpo.body, /#497 \(fechada, protegida, similaridade 100%\) — possível obsolescência ou regressão/)
  dedupeEntries.clear()
  const reg2 = []
  const comum = [issueRelato(550, valido.descricao, { protegida: false })]
  // issue comum sem marcador: corpo sem relato-externo não é protegida
  comum[0].body = comum[0].body.replace(/<!-- relato-externo:[^>]*-->\n/, "")
  const resp2 = await handleRequest(req(valido), env, { fetchFn: fetchOk(reg2, comum) })
  assert.equal(resp2.status, 201, "não anexa em issue comum nem a protege")
  assert.match(reg2[0].url, /\/issues$/)
  assert.match(reg2[0].corpo.body, /#550 \(aberta, comum, similaridade 100%\)/)
})

await teste("22. falha na verificação: nenhuma issue aberta sem verificar (#568)", async () => {
  const reg = []
  const fetchListaFalha = async (url, init) => {
    if (String(url).includes("/issues?")) return new Response("erro", { status: 500 })
    return fetchOk(reg)(url, init)
  }
  const resp = await handleRequest(req(valido), env, { fetchFn: fetchListaFalha })
  assert.equal(resp.status, 502)
  assert.match((await resp.json()).error, /verificar se já existe/)
  assert.equal(reg.length, 0)
  // comentário da duplicata exata falhando também não cria issue nova
  const reg2 = []
  const existentes = [issueRelato(567, valido.descricao)]
  const fetchComentarioFalha = async (url, init) => {
    if (String(url).includes("/issues?")) return new Response(JSON.stringify(existentes), { status: 200 })
    if (String(url).includes("/comments")) return new Response("erro", { status: 500 })
    return fetchOk(reg2)(url, init)
  }
  const resp2 = await handleRequest(req(valido), env, { fetchFn: fetchComentarioFalha })
  assert.equal(resp2.status, 502)
  assert.equal(reg2.length, 0)
})

console.log(`\n${passaram} passaram, ${falhas.length} falharam`)
if (falhas.length) process.exit(1)

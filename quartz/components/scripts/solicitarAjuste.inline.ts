// "Solicitar ajuste" (#407): abre o <dialog>, pré-preenche o trecho com a
// seleção atual, envia POST JSON para /api/solicitar-ajuste e mostra a
// confirmação com o número do registro (sem prometer implementação).
// Erro não apaga o texto digitado. Esc fecha (nativo do dialog), o foco vai
// para a descrição ao abrir e volta ao botão ao fechar.
//
// Turnstile opcional: preencher TURNSTILE_SITE_KEY (chave PÚBLICA) e cadastrar
// TURNSTILE_SECRET no Cloudflare Pages. Vazia = sem widget, sem token.

const TURNSTILE_SITE_KEY = ""
const DESCRICAO_MIN = 10
const DESCRICAO_MAX = 4000
const TRECHO_MAX = 1000

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  getResponse: (id?: string) => string
  reset: (id?: string) => void
}

function turnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile
}

function setupSolicitarAjuste() {
  const raiz = document.querySelector<HTMLElement>("[data-solicitar-ajuste]")
  if (!raiz || raiz.dataset.bound === "1") return
  raiz.dataset.bound = "1"

  const botao = raiz.querySelector<HTMLButtonElement>("[data-solicitar-ajuste-abrir]")
  const dialogo = raiz.querySelector<HTMLDialogElement>("[data-solicitar-ajuste-dialogo]")
  const form = raiz.querySelector<HTMLFormElement>("[data-solicitar-ajuste-form]")
  const descricao = raiz.querySelector<HTMLTextAreaElement>("[data-solicitar-ajuste-descricao]")
  const trecho = raiz.querySelector<HTMLTextAreaElement>("[data-solicitar-ajuste-trecho]")
  const website = raiz.querySelector<HTMLInputElement>("[data-solicitar-ajuste-website]")
  const status = raiz.querySelector<HTMLElement>("[data-solicitar-ajuste-status]")
  const contador = raiz.querySelector<HTMLElement>("#solicitar-ajuste-contador")
  const cancelar = raiz.querySelector<HTMLButtonElement>("[data-solicitar-ajuste-cancelar]")
  const enviar = raiz.querySelector<HTMLButtonElement>("[data-solicitar-ajuste-enviar]")
  const turnstileBox = raiz.querySelector<HTMLElement>("[data-solicitar-ajuste-turnstile]")
  if (!botao || !dialogo || !form || !descricao || !trecho || !status || !enviar) return

  let widgetId: string | undefined
  let enviando = false

  const atualizarContador = () => {
    if (contador) {
      contador.textContent = `${descricao.value.length} de ${DESCRICAO_MAX} caracteres (mínimo ${DESCRICAO_MIN})`
    }
  }
  descricao.addEventListener("input", atualizarContador)

  const garantirTurnstile = () => {
    if (!TURNSTILE_SITE_KEY || !turnstileBox || widgetId) return
    const renderizar = () => {
      const api = turnstileApi()
      if (api && !widgetId) widgetId = api.render(turnstileBox, { sitekey: TURNSTILE_SITE_KEY })
    }
    if (turnstileApi()) {
      renderizar()
      return
    }
    const s = document.createElement("script")
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    s.async = true
    s.onload = renderizar
    document.head.appendChild(s)
  }

  const abrir = () => {
    const selecao = window.getSelection()?.toString().trim() ?? ""
    if (selecao) trecho.value = selecao.slice(0, TRECHO_MAX)
    status.textContent = ""
    status.classList.remove("solicitar-ajuste-erro", "solicitar-ajuste-ok")
    atualizarContador()
    garantirTurnstile()
    if (typeof dialogo.showModal === "function") {
      if (!dialogo.open) dialogo.showModal()
    } else {
      dialogo.setAttribute("open", "")
    }
    descricao.focus()
  }

  const fechar = () => {
    if (dialogo.open) dialogo.close()
    else dialogo.removeAttribute("open")
    botao.focus()
  }

  botao.addEventListener("click", abrir)
  cancelar?.addEventListener("click", fechar)
  dialogo.addEventListener("cancel", () => {
    // Esc: o dialog fecha sozinho; só devolvemos o foco ao botão.
    window.setTimeout(() => botao.focus(), 0)
  })
  dialogo.addEventListener("click", (ev) => {
    if (ev.target === dialogo) fechar()
  })

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault()
    if (enviando) return
    const texto = descricao.value.trim()
    const mostrarErro = (msg: string) => {
      status.textContent = msg
      status.classList.add("solicitar-ajuste-erro")
      status.classList.remove("solicitar-ajuste-ok")
      descricao.focus()
    }
    if (texto.length < DESCRICAO_MIN) {
      mostrarErro(`Descreva o ajuste com pelo menos ${DESCRICAO_MIN} caracteres.`)
      return
    }
    if (texto.length > DESCRICAO_MAX) {
      mostrarErro(`A descrição passa do limite de ${DESCRICAO_MAX} caracteres.`)
      return
    }
    if (trecho.value.trim().length > TRECHO_MAX) {
      mostrarErro(`O trecho passa do limite de ${TRECHO_MAX} caracteres.`)
      return
    }

    enviando = true
    enviar.disabled = true
    enviar.textContent = "Enviando…"
    status.textContent = ""
    status.classList.remove("solicitar-ajuste-erro", "solicitar-ajuste-ok")
    try {
      const resp = await fetch("/api/solicitar-ajuste", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          descricao: texto,
          trecho: trecho.value.trim(),
          url: window.location.href,
          titulo: raiz.dataset.titulo || document.title,
          slug: document.body.dataset.slug || raiz.dataset.slug || "",
          arquivo: raiz.dataset.arquivo || "",
          website: website?.value ?? "",
          turnstileToken:
            TURNSTILE_SITE_KEY && widgetId ? (turnstileApi()?.getResponse(widgetId) ?? "") : "",
        }),
      })
      const dados = (await resp.json().catch(() => null)) as {
        ok?: boolean
        issueNumber?: number | null
        error?: string
      } | null
      if (!resp.ok || !dados?.ok) {
        // Erro claro, texto preservado para corrigir e reenviar.
        mostrarErro(dados?.error || "Não foi possível enviar agora. Seu texto foi mantido; tente de novo.")
        return
      }
      status.textContent = dados.issueNumber
        ? `Solicitação registrada como #${dados.issueNumber}. Obrigado — ela será revisada editorialmente; o registro não garante que o ajuste será feito.`
        : "Solicitação registrada. Obrigado — ela será revisada editorialmente; o registro não garante que o ajuste será feito."
      status.classList.add("solicitar-ajuste-ok")
      descricao.value = ""
      trecho.value = ""
      atualizarContador()
      if (TURNSTILE_SITE_KEY && widgetId) turnstileApi()?.reset(widgetId)
    } catch {
      mostrarErro("Falha de rede ao enviar. Seu texto foi mantido; tente de novo.")
    } finally {
      enviando = false
      enviar.disabled = false
      enviar.textContent = "Enviar solicitação"
    }
  })

  window.addCleanup?.(() => {
    raiz.dataset.bound = ""
  })
}

document.addEventListener("nav", setupSolicitarAjuste)
setupSolicitarAjuste()

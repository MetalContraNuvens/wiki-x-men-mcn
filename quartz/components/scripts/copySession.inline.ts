function fallbackCopy(text: string) {
  const textarea = document.createElement("textarea")
  textarea.value = text
  textarea.setAttribute("readonly", "")
  textarea.style.position = "fixed"
  textarea.style.top = "-1000px"
  textarea.style.left = "-1000px"
  textarea.style.opacity = "0"
  document.body.appendChild(textarea)
  textarea.select()
  textarea.setSelectionRange(0, textarea.value.length)
  const ok = document.execCommand("copy")
  textarea.remove()
  if (!ok) {
    throw new Error("Nao foi possivel copiar o texto")
  }
}

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch {
      // cai no fallback abaixo
    }
  }
  fallbackCopy(text)
}

function isSessionSlug(slug: string) {
  return /^sessoes\/[^/]+\/[^/]+$/.test(slug) && !slug.endsWith("/index")
}

function setupCopySession() {
  const container = document.querySelector<HTMLElement>("[data-copy-session]")
  if (!container) return

  const slug = document.body.dataset.slug ?? ""
  const isSession = isSessionSlug(slug)
  container.hidden = !isSession
  if (!isSession) return

  // Botão ao lado do título da sessão: título e botão numa linha só.
  const title = document.querySelector<HTMLElement>("h1.article-title")
  if (title && title.parentElement && !title.parentElement.classList.contains("copy-session-row")) {
    const row = document.createElement("div")
    row.className = "copy-session-row"
    title.parentElement.insertBefore(row, title)
    row.appendChild(title)
    row.appendChild(container)
  }

  const button = container.querySelector<HTMLButtonElement>("[data-copy-session-button]")
  if (!button) return

  const defaultLabel = "Copiar"
  let resetTimeout: number | undefined

  const onClick = async () => {
    const article = document.querySelector<HTMLElement>("article")
    if (!article) return
    // Grupos recolhidos (callouts da caixa azul e <details>): innerText
    // ignora conteúdo recolhido. Abre tudo para copiar o texto completo
    // (resumos, transcrição, citados) e restaura o estado depois.
    const collapsed = Array.from(article.querySelectorAll<HTMLElement>(".callout.is-collapsed"))
    collapsed.forEach((c) => c.classList.remove("is-collapsed"))
    const closedDetails = Array.from(article.querySelectorAll("details")).filter((d) => !d.open)
    closedDetails.forEach((d) => {
      d.open = true
    })
    // innerText: só texto — imagem fora, link entra pelo texto, sem URL.
    const rawText = article.innerText ?? ""
    collapsed.forEach((c) => c.classList.add("is-collapsed"))
    closedDetails.forEach((d) => {
      d.open = false
    })
    if (!rawText.trim()) return

    const lines = rawText.split(/\r?\n/)
    while (
      lines.length > 0 &&
      (lines[0].trim() === "" || /assistir à sessão no youtube/i.test(lines[0]))
    ) {
      lines.shift()
    }

    const titleText = title?.innerText?.trim() ?? ""
    if (titleText && (lines[0]?.trim() ?? "") !== titleText) {
      lines.unshift(titleText, "")
    }

    const text = lines.join("\n").trim()
    if (!text) return

    try {
      await copyText(text)
      button.textContent = "Copiado!"
      if (resetTimeout) window.clearTimeout(resetTimeout)
      resetTimeout = window.setTimeout(() => {
        button.textContent = defaultLabel
      }, 2000)
    } catch (error) {
      console.error(error)
    }
  }

  button.addEventListener("click", onClick)
  window.addCleanup?.(() => {
    button.removeEventListener("click", onClick)
    if (resetTimeout) window.clearTimeout(resetTimeout)
  })
}

document.addEventListener("nav", setupCopySession)
setupCopySession()

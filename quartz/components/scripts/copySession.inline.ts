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

function setupCopySession() {
  const container = document.querySelector<HTMLElement>("[data-copy-session]")
  if (!container) return

  const slug = document.body.dataset.slug ?? ""
  const isSession = slug.startsWith("sessões/") && slug !== "sessões/index"
  container.hidden = !isSession
  if (!isSession) return

  const button = container.querySelector<HTMLButtonElement>("[data-copy-session-button]")
  if (!button) return

  const defaultLabel = "Copiar sessão"
  let resetTimeout: number | undefined

  const onClick = async () => {
    const article = document.querySelector<HTMLElement>("article")
    // Seções colapsáveis (#51): innerText ignora <details> fechado.
    // Abre tudo para copiar o texto completo e restaura depois.
    const closedDetails = article
      ? Array.from(article.querySelectorAll("details")).filter((d) => !d.open)
      : []
    closedDetails.forEach((d) => {
      d.open = true
    })
    const rawText = article?.innerText ?? ""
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

    const title = document.querySelector<HTMLElement>("h1.article-title")?.innerText?.trim() ?? ""
    if (title && (lines[0]?.trim() ?? "") !== title) {
      lines.unshift(title, "")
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

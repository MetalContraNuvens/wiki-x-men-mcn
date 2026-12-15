/**
 * Novo padrão de colapsar (#51, retorno do Roque 2026-12-10): sem botão
 * textual "Expandir / recolher"; o título da seção é clicável e um ícone
 * (chevron) antes dele indica recolhido/expandido. Centralizado: vale para
 * todas as páginas, sem edição por página.
 *
 * - <details> precedido por um título (h1–h6) cujo <summary> é exatamente
 *   "Expandir / recolher": o título vira o controle (chevron antes do
 *   título, clique/Enter/Espaço abre e fecha); o <summary> redundante é
 *   escondido via CSS. É o caso das sessões (RESUMO COMPLETO, Transcrição)
 *   e de Dante/Sofia.
 * - <details> cujo <summary> já é o título (Phoenix, Lista de
 *   Desvantagens): o chevron vem do CSS (summary::before); nada a fazer
 *   aqui além de sincronizar o estado quando outro script abre/fecha.
 * - Callouts: o chevron vai para antes do título via CSS (custom.scss) e
 *   o título (<h2> da seção, #399) é operável por teclado — foco,
 *   Enter/Espaço alterna, aria-expanded sincronizado. Antes só o clique
 *   do mouse abria o grupo.
 */
function setupDetailsToggle() {
  const article = document.querySelector("article")
  if (!article) return

  const detailsList = Array.from(article.querySelectorAll("details")).filter(
    (d) => !d.classList.contains("note-properties") && !d.classList.contains("metadata-container"),
  )

  for (const details of detailsList) {
    const summary = details.querySelector(":scope > summary")
    const prev = details.previousElementSibling
    const isHeading = prev !== null && /^H[1-6]$/.test(prev.tagName)
    const isExpandButton = summary !== null && summary.textContent?.trim() === "Expandir / recolher"
    if (!isHeading || !isExpandButton || !(prev instanceof HTMLElement)) continue

    const heading = prev
    if (heading.dataset.detailsToggle) continue
    heading.dataset.detailsToggle = "true"
    details.classList.add("details-toggle--heading")
    heading.classList.add("details-toggle-heading")
    heading.setAttribute("role", "button")
    heading.setAttribute("tabindex", "0")

    const chevron = document.createElement("span")
    chevron.className = "details-toggle-chevron"
    chevron.setAttribute("aria-hidden", "true")
    chevron.textContent = "▸"
    heading.insertBefore(chevron, heading.firstChild)

    const sync = () => {
      heading.setAttribute("aria-expanded", details.open ? "true" : "false")
      heading.classList.toggle("is-open", details.open)
    }
    heading.addEventListener("click", (ev) => {
      // clique num link dentro do título (ex.: âncora do heading) não alterna
      if ((ev.target as HTMLElement).closest?.("a")) return
      details.open = !details.open
    })
    heading.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault()
        details.open = !details.open
      }
    })
    // sincroniza quando outro script abre/fecha (ExpandAnchor, Copiar sessão)
    details.addEventListener("toggle", sync)
    sync()
  }
}

function setupTableKeyboard() {
  // Tabela larga rola dentro do .table-container em telas estreitas;
  // focável, o teclado alcança o conteúdo fora da área visível (#399).
  // O contêiner é criado pelo plugin de página na renderização, por isso
  // o tabindex entra aqui e não no transformer.
  for (const container of Array.from(document.querySelectorAll(".table-container"))) {
    if (!container.hasAttribute("tabindex")) container.setAttribute("tabindex", "0")
  }
}

function setupCalloutKeyboard() {
  const article = document.querySelector("article")
  if (!article) return
  for (const callout of Array.from(article.querySelectorAll(".callout.is-collapsible"))) {
    const title = callout.querySelector(":scope > .callout-title") as HTMLElement | null
    if (!title || title.dataset.calloutKeyboard) continue
    title.dataset.calloutKeyboard = "true"
    title.setAttribute("tabindex", "0")
    const sync = () =>
      title.setAttribute(
        "aria-expanded",
        callout.classList.contains("is-collapsed") ? "false" : "true",
      )
    title.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault()
        // Reusa o handler de clique do plugin de callouts (alterna a classe
        // e a altura do conteúdo) em vez de duplicar a lógica aqui.
        title.click()
      }
    })
    // Sincroniza quando o estado muda por clique, teclado ou ExpandAnchor.
    new MutationObserver(sync).observe(callout, { attributes: true, attributeFilter: ["class"] })
    sync()
  }
}

document.addEventListener("nav", setupDetailsToggle)
document.addEventListener("nav", setupCalloutKeyboard)
document.addEventListener("nav", setupTableKeyboard)
setupDetailsToggle()
setupCalloutKeyboard()
setupTableKeyboard()

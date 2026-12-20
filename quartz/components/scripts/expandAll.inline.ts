/**
 * Botão Expandir/Recolher tudo (#605, checklist completo: episódios e
 * todas as outras páginas com colapsáveis — sistema etc.). Página sem
 * grupo colapsável fica sem botão (correção do Roque, 20/12/2026).
 * Age em todos os grupos colapsáveis da página: callouts da caixa azul
 * (.callout.is-collapsible) e <details>. Nota expandida comum
 * (.callout sem is-collapsible) fica fora. O rótulo reflete o estado
 * atual: havendo algo recolhido, o botão diz "Expandir"; tudo aberto,
 * diz "Recolher" — assim ele se corrige mesmo se o leitor abrir ou
 * fechar grupos um a um.
 */
function collapsibleCallouts(article: HTMLElement) {
  return Array.from(article.querySelectorAll<HTMLElement>(".callout.is-collapsible"))
}

function contentDetails(article: HTMLElement) {
  return Array.from(article.querySelectorAll("details")).filter(
    (d) => !d.classList.contains("note-properties") && !d.classList.contains("metadata-container"),
  )
}

function setupExpandAll() {
  const container = document.querySelector<HTMLElement>("[data-expand-all]")
  if (!container) return

  const article = document.querySelector<HTMLElement>("article")
  if (!article) {
    container.hidden = true
    const stale = container.querySelector<HTMLButtonElement>("[data-expand-all-button]")
    if (stale) stale.onclick = null
    return
  }

  const callouts = collapsibleCallouts(article)
  const details = contentDetails(article)
  if (callouts.length === 0 && details.length === 0) {
    container.hidden = true
    const stale = container.querySelector<HTMLButtonElement>("[data-expand-all-button]")
    if (stale) stale.onclick = null
    return
  }
  container.hidden = false

  // Ao lado do título, depois do botão Copiar quando ele existe: a linha
  // do título é a mesma que o CopySession monta (.copy-session-row).
  const title = document.querySelector<HTMLElement>("h1.article-title")
  const existingRow = document.querySelector<HTMLElement>(".copy-session-row")
  if (existingRow) {
    existingRow.appendChild(container)
  } else if (title && title.parentElement) {
    const row = document.createElement("div")
    row.className = "copy-session-row"
    title.parentElement.insertBefore(row, title)
    row.appendChild(title)
    row.appendChild(container)
  }

  const button = container.querySelector<HTMLButtonElement>("[data-expand-all-button]")
  if (!button) return

  const anyCollapsed = () =>
    collapsibleCallouts(article).some((c) => c.classList.contains("is-collapsed")) ||
    contentDetails(article).some((d) => !d.open)

  const refreshLabel = () => {
    const collapsed = anyCollapsed()
    button.textContent = collapsed ? "Expandir" : "Recolher"
    button.title = collapsed
      ? "Expandir todos os trechos recolhidos"
      : "Recolher todos os trechos expandidos"
    button.setAttribute("aria-expanded", collapsed ? "false" : "true")
  }

  const onClick = () => {
    const expand = anyCollapsed()
    collapsibleCallouts(article).forEach((c) => {
      c.classList.toggle("is-collapsed", !expand)
    })
    contentDetails(article).forEach((d) => {
      d.open = expand
    })
    refreshLabel()
  }

  refreshLabel()
  // Handler único e idempotente: setup roda no carregamento e de novo no
  // evento "nav" inicial do roteador SPA. Com addEventListener, os dois
  // registros alternavam em sequência no mesmo clique (expande + recolhe
  // = nada acontece, teste do Roque 20/12/2026). Atribuir onclick
  // substitui o handler anterior em vez de acumular.
  button.onclick = onClick
}

document.addEventListener("nav", setupExpandAll)
setupExpandAll()

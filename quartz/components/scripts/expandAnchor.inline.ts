/**
 * Expande automaticamente seções colapsadas ao navegar para uma âncora interna,
 * e rola até o alvo depois de expandir.
 * Ao clicar num link interno (ex.: #carismático) ou ao abrir uma URL com hash,
 * se o alvo estiver dentro de um callout recolhido ou de um <details> fechado,
 * a seção é expandida e a página rola até o destino, para ele ficar visível.
 * Sem a rolagem, o navegador (carga direta) ou o roteador SPA rola antes da
 * expansão, quando o alvo ainda está recolhido (altura 0), e a página termina
 * no lugar errado.
 */
function expandAncestorsForId(id: string) {
  if (!id) return
  let target: HTMLElement | null = null
  try {
    target = document.getElementById(decodeURIComponent(id))
  } catch {
    target = document.getElementById(id)
  }
  if (!target) return
  let el: HTMLElement | null = target
  while (el) {
    if (el.classList && el.classList.contains("callout") && el.classList.contains("is-collapsed")) {
      el.classList.remove("is-collapsed")
    }
    if (el.tagName === "DETAILS" && !(el as HTMLDetailsElement).open) {
      ;(el as HTMLDetailsElement).open = true
    }
    el = el.parentElement
  }
  // Rola até o alvo depois de expandir: na carga direta o navegador já rolou
  // quando o alvo estava recolhido, e na navegação SPA o roteador pode rolar
  // antes da expansão. Rolar aqui garante que a página termine no heading,
  // em todos os caminhos (carga direta, hashchange, nav e clique). Quando o
  // alvo já estava visível, é um no-op (mesmo destino da rolagem nativa).
  target.scrollIntoView()
}

function expandForCurrentHash() {
  const hash = window.location.hash
  if (!hash || hash.length < 2) return
  expandAncestorsForId(hash.slice(1))
}

function setupExpandAnchor() {
  // link direto / refresh com hash
  expandForCurrentHash()
  // voltar/avançar e navegação por hash
  window.addEventListener("hashchange", expandForCurrentHash)
  // clique em link interno com âncora: expande antes do navegador rolar
  document.addEventListener("click", (ev) => {
    const anchor = (ev.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null
    if (!anchor) return
    const href = anchor.getAttribute("href") ?? ""
    if (href.length < 2) return
    expandAncestorsForId(href.slice(1))
  })
}

document.addEventListener("nav", setupExpandAnchor)
setupExpandAnchor()

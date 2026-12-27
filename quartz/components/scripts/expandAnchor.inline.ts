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
  let decoded = id
  try {
    decoded = decodeURIComponent(id)
  } catch {
    // hash malformado: usa como veio
  }
  let target: HTMLElement | null = document.getElementById(decoded)
  if (!target) {
    // Âncora antiga (#399): ids gerados antes da limpeza traziam hífens
    // extras dos emojis (#-soltar-parte-de-armadura, #iniciativa-de-combate-,
    // #barra-de-lesões-vigor---1). Tenta a forma normalizada para o link
    // antigo continuar resolvendo.
    const normalizado = decoded.replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "")
    if (normalizado && normalizado !== decoded) {
      target = document.getElementById(normalizado)
    }
    if (!target) {
      // Id com seletor de variação do emoji (#699): "#ataque" deve achar o
      // h2 "🗡️ Ataque", cujo id gerado é "️-ataque".
      const alvo = decoded.replace(/\uFE0F/g, "").replace(/^-+/, "")
      target =
        Array.from(document.querySelectorAll<HTMLElement>("[id]")).find(
          (el) => el.id.replace(/\uFE0F/g, "").replace(/^-+/, "") === alvo,
        ) ?? null
    }
  }
  if (!target) return
  // Âncora de etapa (#699): o alvo é o h2 e o grupo colapsável é o irmão
  // seguinte — clicar em "Ataque" na tabela de intenções abre o grupo.
  const irmao = target.nextElementSibling as HTMLElement | null
  if (irmao?.classList.contains("callout") && irmao.classList.contains("is-collapsed")) {
    irmao.classList.remove("is-collapsed")
  }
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
  // antes da expansão. Rolagem instantânea (a suave do CSS disputava com a
  // animação de abertura do callout e parava no meio do caminho — #399) e
  // repetida após a expansão assentar, se o alvo ainda estiver fora da tela.
  // Margem acima do alvo: quando a âncora é um <span id> dentro do título
  // de um callout (grupo de era, #572), pousar rente ao span corta a barra
  // do grupo na borda superior da tela. Rolar para o alvo ficar abaixo da
  // margem mantém a barra inteira visível.
  const MARGEM_TOPO = 144
  const rolar = () => {
    const y = target.getBoundingClientRect().top + window.scrollY - MARGEM_TOPO
    window.scrollTo({ top: Math.max(0, y), behavior: "instant" as ScrollBehavior })
  }
  rolar()
  // Retentativas de assentamento: na primeira carga, imagem/fonte ainda
  // deslocam o layout depois da rolagem inicial e o pouso passa do título
  // (#572). Repetir por mais tempo, mas nunca disputar com o usuário: se
  // ele rolar manualmente, as retentativas param.
  let usuarioRolou = false
  const marcarRolagem = () => {
    usuarioRolou = true
  }
  window.addEventListener("wheel", marcarRolagem, { passive: true, once: true })
  window.addEventListener("touchmove", marcarRolagem, { passive: true, once: true })
  window.addEventListener("keydown", marcarRolagem, { once: true })
  for (const atraso of [150, 450, 1000, 2000, 3500]) {
    window.setTimeout(() => {
      if (usuarioRolou) return
      const r = target.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight || Math.abs(r.top - MARGEM_TOPO) > 16) rolar()
    }, atraso)
  }
}

function expandForCurrentHash() {
  const hash = window.location.hash
  if (!hash || hash.length < 2) return
  expandAncestorsForId(hash.slice(1))
}

let expandAnchorInstalado = false
function setupExpandAnchor() {
  expandForCurrentHash()
  if (expandAnchorInstalado) return
  expandAnchorInstalado = true
  // voltar/avançar e navegação por hash
  window.addEventListener("hashchange", expandForCurrentHash)
  // clique em link interno com âncora: expande antes do navegador rolar
  document.addEventListener("click", (ev) => {
    const anchor = (ev.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null
    if (!anchor) return
    const url = new URL(anchor.href, window.location.href)
    if (url.pathname !== window.location.pathname || url.hash.length < 2) return
    expandAncestorsForId(url.hash.slice(1))
  })
}

document.addEventListener("nav", setupExpandAnchor)
setupExpandAnchor()

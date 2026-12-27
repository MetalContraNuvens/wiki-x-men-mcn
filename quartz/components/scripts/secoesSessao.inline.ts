/**
 * Remonta as três caixas azuis da sessão (#724): no HTML servido,
 * Resumos, Transcrição e Personagens citados estão em fluxo contínuo
 * (h2[data-secao-sessao] seguido dos nós marcados com
 * data-secao-sessao-conteudo da mesma chave), para a extração de texto
 * para IAs ler tudo. Aqui cada seção volta a ser o callout recolhido
 * de sempre — mesmo DOM, mesmas classes, mesmo CSS — antes de
 * ExpandAll/ExpandAnchor/DetailsToggle rodarem. Sem JavaScript, a
 * página fica em fluxo contínuo, legível inteira.
 */
function envolverSecoesSessao() {
  const titulos = Array.from(
    document.querySelectorAll<HTMLElement>("article h2[data-secao-sessao]"),
  )
  for (const titulo of titulos) {
    if (titulo.parentElement?.classList.contains("callout")) continue
    const chave = titulo.dataset.secaoSessao
    if (!chave || !titulo.parentElement) continue

    const caixa = document.createElement("blockquote")
    caixa.className = "callout is-collapsible is-collapsed"
    caixa.setAttribute("data-callout", "note")
    caixa.setAttribute("data-secao-sessao-caixa", chave)
    const conteudo = document.createElement("div")
    conteudo.className = "callout-content"

    titulo.parentElement.insertBefore(caixa, titulo)
    caixa.appendChild(titulo)
    let no = caixa.nextSibling
    while (no) {
      const proximo = no.nextSibling
      if (no.nodeType === Node.ELEMENT_NODE) {
        if ((no as HTMLElement).dataset.secaoSessaoConteudo !== chave) break
      } else if (no.nodeType === Node.TEXT_NODE && (no.textContent ?? "").trim() !== "") {
        break
      }
      conteudo.appendChild(no)
      no = proximo
    }
    caixa.appendChild(conteudo)

    // Clique no título alterna a caixa. O handler do plugin de callouts
    // pode já estar ligado neste título (ele viaja com o nó) ou ligar
    // depois, na navegação SPA; para não alternar duas vezes (abre e
    // fecha no mesmo clique), só alternamos se ninguém alternou.
    titulo.addEventListener("click", (ev) => {
      if ((ev.target as HTMLElement).closest?.("a")) return
      const estavaRecolhida = caixa.classList.contains("is-collapsed")
      window.setTimeout(() => {
        if (caixa.classList.contains("is-collapsed") === estavaRecolhida) {
          caixa.classList.toggle("is-collapsed")
        }
      }, 0)
    })
  }
}

document.addEventListener("nav", envolverSecoesSessao)
envolverSecoesSessao()

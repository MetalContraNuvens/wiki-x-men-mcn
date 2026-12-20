import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/expandAll.inline"

/**
 * "Expandir/Recolher": botão pequeno e discreto ao lado do título (#605),
 * ao lado do "Copiar" nos episódios e sozinho nas demais páginas. Um
 * clique expande todos os grupos colapsados da página e o rótulo vira
 * "Recolher" (e vice-versa).
 * Escopo (Roque, 20/12/2026, #605): checklist completo — piloto no
 * S01E01, todos os episódios e todas as outras páginas com colapsáveis
 * (sistema etc.). Página sem grupo colapsável fica sem botão: a
 * visibilidade nasce da árvore da página (callout colapsável ou
 * <details> de conteúdo) e o script reconfirma no DOM.
 */
function hasCollapsible(node: any): boolean {
  if (!node || typeof node !== "object") return false
  if (node.type === "element") {
    const raw = node.properties?.className
    const classes: string[] = Array.isArray(raw) ? raw : String(raw ?? "").split(/\s+/)
    if (
      node.tagName === "details" &&
      !classes.includes("note-properties") &&
      !classes.includes("metadata-container")
    ) {
      return true
    }
    if (classes.includes("callout") && classes.includes("is-collapsible")) return true
  }
  return (node.children ?? []).some(hasCollapsible)
}

const ExpandAll: QuartzComponent = ({ tree }: QuartzComponentProps) => {
  return (
    <div class="expand-all" data-expand-all hidden={!hasCollapsible(tree)}>
      <button
        type="button"
        class="copy-session-button expand-all-button"
        data-expand-all-button
        title="Expandir todos os trechos recolhidos"
        aria-expanded="false"
      >
        Expandir
      </button>
    </div>
  )
}

ExpandAll.afterDOMLoaded = script

export default (() => ExpandAll) satisfies QuartzComponentConstructor

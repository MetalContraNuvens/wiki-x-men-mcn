import { QuartzTransformerPlugin } from "../types"

/**
 * Semântica e âncoras (#399), centralizado: vale para todas as páginas.
 *
 * 1. IDs de título limpos. O slugger (rehype-slug, via plugin GFM) apaga
 *    emojis mas deixa os hífens: "⚔ SOLTAR PARTE DE ARMADURA" vira
 *    "#-soltar-parte-de-armadura" e "Iniciativa de Combate 🚦" vira
 *    "#iniciativa-de-combate-". Aqui normalizamos id de título, hrefs
 *    internos com fragmento e as entradas do sumário (file.data.toc):
 *    sem hífen no início/fim e sem hífens repetidos. Acentos ficam
 *    (padrão da wiki: #carismático); fragmento percent-encoded
 *    (#navega%C3%A7%C3%A3o) é decodificado para a forma com acento.
 *    Links antigos com hífens extras continuam resolvendo: o script
 *    ExpandAnchor tenta a forma normalizada quando o id exato não existe.
 * 2. Título do callout vira <h2>: na wiki, callout recolhido é a seção
 *    (categorias de qualidades, blocos de Combate/Intriga) e os títulos
 *    dentro dele são <h3>/<h4>. Sem isso a hierarquia saltava do <h1>
 *    do título da página direto para <h3>.
 * (O contêiner de tabela focável por teclado entra via script
 * detailsToggle.inline.ts: o .table-container nasce na renderização.)
 */

type HastNode = {
  type: string
  tagName?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
  value?: string
}

export function normalizarAncora(fragmento: string): string {
  let id = fragmento
  try {
    id = decodeURIComponent(id)
  } catch {
    // fragmento malformado: mantém como está
  }
  return id.replace(/-{2,}/g, "-").replace(/^-+|-+$/g, "")
}

function classes(node: HastNode): string[] {
  const c = node.properties?.className
  if (Array.isArray(c)) return c.map(String)
  if (typeof c === "string") return c.split(/\s+/)
  return []
}

function walk(
  node: HastNode,
  fn: (node: HastNode, parent: HastNode | null) => void,
  parent: HastNode | null = null,
) {
  fn(node, parent)
  for (const child of node.children ?? []) walk(child, fn, node)
}

export const SemanticaEAncoras: QuartzTransformerPlugin = () => ({
  name: "SemanticaEAncoras",
  htmlPlugins() {
    return [
      () => (tree: HastNode, file: { data: Record<string, unknown> }) => {
        const idsUsados = new Set<string>()
        walk(tree, (node, parent) => {
          if (node.type !== "element" || !node.tagName) return
          const props = (node.properties ??= {})

          // 2. título do callout -> h2 da seção
          if (
            node.tagName === "div" &&
            classes(node).includes("callout-title") &&
            parent?.tagName === "blockquote" &&
            classes(parent).includes("callout")
          ) {
            node.tagName = "h2"
          }

          // 1a. id de título normalizado (com desempate em colisão)
          if (/^h[1-6]$/.test(node.tagName) && typeof props.id === "string" && props.id) {
            let id = normalizarAncora(props.id)
            if (id) {
              if (idsUsados.has(id)) {
                let n = 1
                while (idsUsados.has(`${id}-${n}`)) n++
                id = `${id}-${n}`
              }
              idsUsados.add(id)
              props.id = id
            }
          }

          // 1b. fragmento de link interno normalizado
          if (node.tagName === "a" && typeof props.href === "string") {
            const href = props.href
            const hash = href.indexOf("#")
            if (hash >= 0 && hash < href.length - 1 && !/^[a-z][a-z0-9+.-]*:/i.test(href)) {
              const fragmento = normalizarAncora(href.slice(hash + 1))
              if (fragmento) props.href = `${href.slice(0, hash + 1)}${fragmento}`
            }
          }
        })

        // 1c. sumário (gerado na fase markdown, com os ids antigos)
        const toc = file.data.toc as { slug?: unknown }[] | undefined
        if (Array.isArray(toc)) {
          for (const entrada of toc) {
            if (typeof entrada.slug === "string") {
              entrada.slug = normalizarAncora(entrada.slug)
            }
          }
        }
      },
    ]
  },
})

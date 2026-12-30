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
 * 3. Seções da sessão fora da caixa no HTML servido (#724): Resumos,
 *    Transcrição, Personagens citados e Corporações citadas são
 *    callouts irmãos; a
 *    extração de texto para IAs escolhe o maior bloco (a transcrição) e
 *    descarta os outros dois sem aviso. No HTML, as três seções saem da
 *    caixa e viram fluxo contínuo com <h2> real e id próprio
 *    (#resumos, #transcrição, #personagens-citados-nesta-sessão), que a
 *    extração lê inteiras. Para o humano, o script secoesSessao remonta
 *    as três caixas azuis recolhidas no navegador, na mesma ordem e com
 *    o mesmo conteúdo (cada nó de conteúdo leva
 *    data-secao-sessao-conteudo com a chave da seção). O markdown das
 *    sessões não muda: episódio novo já nasce coberto.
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

// #724: vale para todo episódio (sessoes/<temporada>/<episódio>, fora os
// índices), presente e futuro. Piloto provado na S01E11 ao vivo antes da
// varredura: extração completa com as três seções e nota metodológica.
const SLUG_EPISODIO = /^sessoes\/[^/]+\/[^/]+$/

const SECOES_SESSAO: Record<string, string> = {
  Resumos: "resumos",
  "Transcrição": "transcrição",
  "Personagens citados nesta sessão": "personagens-citados-nesta-sessão",
  "Corporações citadas nesta sessão": "corporações-citadas-nesta-sessão",
}

function textoDoNo(node: HastNode): string {
  if (node.type === "text") return node.value ?? ""
  return (node.children ?? []).map(textoDoNo).join("")
}

function desembrulharSecoesSessao(tree: HastNode, slug: string) {
  if (!SLUG_EPISODIO.test(slug) || slug.endsWith("/index")) return
  const filhos = tree.children ?? []
  const caixas: { indice: number; chave: string; titulo: HastNode; conteudo: HastNode[] }[] = []
  filhos.forEach((node, indice) => {
    if (node.type !== "element" || node.tagName !== "blockquote") return
    const classesNo = classes(node)
    if (!classesNo.includes("callout") || !classesNo.includes("is-collapsible")) return
    const titulo = (node.children ?? []).find(
      (c) => c.type === "element" && classes(c).includes("callout-title"),
    )
    const corpo = (node.children ?? []).find(
      (c) => c.type === "element" && classes(c).includes("callout-content"),
    )
    if (!titulo || !corpo) return
    const chave = SECOES_SESSAO[textoDoNo(titulo).trim()]
    if (!chave) return
    caixas.push({ indice, chave, titulo, conteudo: corpo.children ?? [] })
  })
  // Só desembrulha o molde completo e na ordem; página fora do molde
  // fica como está, sem meia-transformação.
  const chaves = caixas.map((c) => c.chave)
  if (chaves.join(",") !==
      "resumos,transcrição,personagens-citados-nesta-sessão,corporações-citadas-nesta-sessão") return
  const novosFilhos: HastNode[] = []
  filhos.forEach((node, indice) => {
    const caixa = caixas.find((c) => c.indice === indice)
    if (!caixa) {
      novosFilhos.push(node)
      return
    }
    caixa.titulo.tagName = "h2"
    const propsTitulo = (caixa.titulo.properties ??= {})
    propsTitulo.id = caixa.chave
    propsTitulo["data-secao-sessao"] = caixa.chave
    novosFilhos.push(caixa.titulo)
    for (const filho of caixa.conteudo) {
      if (filho.type === "element") {
        const props = (filho.properties ??= {})
        props["data-secao-sessao-conteudo"] = caixa.chave
      }
      novosFilhos.push(filho)
    }
  })
  tree.children = novosFilhos
}

export const SemanticaEAncoras: QuartzTransformerPlugin = () => ({
  name: "SemanticaEAncoras",
  htmlPlugins() {
    return [
      () => (tree: HastNode, file: { data: Record<string, unknown> }) => {
        desembrulharSecoesSessao(tree, typeof file.data.slug === "string" ? file.data.slug : "")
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

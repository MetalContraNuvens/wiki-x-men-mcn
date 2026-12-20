import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/expandAll.inline"

/**
 * "Expandir/Recolher": botão pequeno e discreto ao lado do título (#605),
 * ao lado do "Copiar" nos episódios. Um clique expande todos os grupos
 * colapsados da página e o rótulo vira "Recolher" (e vice-versa).
 * Escopo (Roque, 20/12/2026, #605): piloto no S01E01 aprovado; item 2
 * do checklist — todos os episódios (mesmo padrão de slug do Copiar).
 * Outras páginas com colapsáveis são o item 3, ainda pendente.
 */
const ExpandAll: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const isEpisode = /^sessoes\/[^/]+\/[^/]+$/.test(slug) && !slug.endsWith("/index")

  return (
    <div class="expand-all" data-expand-all hidden={!isEpisode}>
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

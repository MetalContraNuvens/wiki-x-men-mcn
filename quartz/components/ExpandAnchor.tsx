import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/expandAnchor.inline"

/**
 * Expande seções colapsadas ao navegar para uma âncora interna.
 * Componente centralizado (layout compartilhado): vale para todas as páginas
 * de conteúdo. Não renderiza nada visível; só instala o script global
 * (afterDOMLoaded). Vale para callouts recolhidos e para <details> fechados.
 */
const ExpandAnchor: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return <div class="expand-anchor" data-expand-anchor data-slug={slug} hidden aria-hidden="true" />
}

ExpandAnchor.afterDOMLoaded = script

export default (() => ExpandAnchor) satisfies QuartzComponentConstructor

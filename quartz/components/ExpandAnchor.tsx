import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/expandAnchor.inline"

/**
 * Expande seções colapsadas ao navegar para uma âncora interna.
 * Não renderiza nada visível; só instala o script global (afterDOMLoaded).
 * Vale para callouts recolhidos e para <details> fechados, em todas as páginas.
 */
const ExpandAnchor: QuartzComponent = (_props: QuartzComponentProps) => {
  return <div data-expand-anchor hidden aria-hidden="true" />
}

ExpandAnchor.afterDOMLoaded = script

export default (() => ExpandAnchor) satisfies QuartzComponentConstructor

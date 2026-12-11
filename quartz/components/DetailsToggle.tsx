import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/detailsToggle.inline"

/**
 * Novo padrão de colapsar (#51, retorno do Roque 2026-12-10): sem botão
 * textual "Expandir / recolher"; o título da seção é clicável e um ícone
 * (chevron) antes dele indica recolhido/expandido. Componente centralizado
 * (layout compartilhado): vale para todas as páginas de conteúdo. Não
 * renderiza nada visível; só instala o script global (afterDOMLoaded).
 * O chevron em si vem do CSS (custom.scss); callouts usam o mesmo padrão.
 */
const DetailsToggle: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return (
    <div class="details-toggle" data-details-toggle data-slug={slug} hidden aria-hidden="true" />
  )
}

DetailsToggle.afterDOMLoaded = script

export default (() => DetailsToggle) satisfies QuartzComponentConstructor

import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/simuladorTraje.inline"

/**
 * Simulador de Traje (#494): monta trajes por NT e qualidades e mostra o
 * PV exigido, o acúmulo entre trajes de mesmo custo e as perdas por traje
 * e por qualidade. Componente centralizado (layout compartilhado): vale
 * para todas as páginas, mas só age onde existe o título
 * #simulador-de-traje. Sem o script, a página explica a regra e linka as
 * fontes dos valores.
 */
const SimuladorTraje: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return (
    <div class="sim-traje-marker" data-simulador-traje-marker data-slug={slug} hidden aria-hidden="true" />
  )
}

SimuladorTraje.afterDOMLoaded = script

export default (() => SimuladorTraje) satisfies QuartzComponentConstructor

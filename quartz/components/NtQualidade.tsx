import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/ntQualidade.inline"

/**
 * Combobox "NT por qualidade" (#438): na seção Qualidade da página de
 * Trajes, injeta o seletor de qualidade antes da tabela "NT por qualidade"
 * e recalcula VA, Volume e PV de todos os NT ao trocar a seleção.
 * Componente centralizado (layout compartilhado): vale para todas as
 * páginas, mas só age onde existe o título #nt-por-qualidade. Sem o
 * script, a tabela do Markdown já mostra os valores de qualidade comum.
 */
const NtQualidade: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return (
    <div class="nt-qualidade" data-nt-qualidade-marker data-slug={slug} hidden aria-hidden="true" />
  )
}

NtQualidade.afterDOMLoaded = script

export default (() => NtQualidade) satisfies QuartzComponentConstructor

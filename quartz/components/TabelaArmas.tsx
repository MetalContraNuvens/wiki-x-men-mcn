import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/tabelaArmas.inline"

/**
 * Tabela dinâmica de Armas (#699): uma linha por arma, seletor de
 * especialidade por arma, seletor global de qualidade e filtro/ordenação.
 * Só age onde existe [data-tabela-armas]; sem o script, a página mostra a
 * tabela estática de qualidade Comum.
 */
const TabelaArmas: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return <div class="tabela-armas-marker" data-tabela-armas-marker data-slug={slug} hidden aria-hidden="true" />
}

TabelaArmas.afterDOMLoaded = script

export default (() => TabelaArmas) satisfies QuartzComponentConstructor

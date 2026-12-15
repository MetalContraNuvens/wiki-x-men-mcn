import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/uxNavegacao.inline"

/**
 * Melhorias de navegação (#398), centralizadas para todas as páginas:
 * busca insensível a acentos com estado vazio em português, controles do
 * Gráfico Global (fechar, legenda e filtro), Modo Leitor sem tooltip
 * travado e filtros internos em Glossário, Sessões e Lista de
 * Desvantagens. Não renderiza nada visível; só instala o script global
 * (afterDOMLoaded). O recolhimento das barras no Modo Leitor e os estilos
 * dos controles vivem em quartz/styles/custom.scss.
 */
const UxNavegacao: QuartzComponent = () => {
  return <div class="ux-navegacao" data-ux-navegacao hidden aria-hidden="true" />
}

UxNavegacao.afterDOMLoaded = script

export default (() => UxNavegacao) satisfies QuartzComponentConstructor

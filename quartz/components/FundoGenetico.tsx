import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/fundoGenetico.inline"

/**
 * Fundo vivo de código genético (#889, piloto aprovado pelo Roque):
 * colunas de letras A/C/G/T caindo devagar nas margens laterais, cabeça
 * brilhante em amarelo cyberpunk e rastro apagando até o fundo, atrás do
 * painel do artigo e nunca sobre o texto. O script cria e mantém um único
 * canvas fixo; este componente só marca a presença nas páginas off (a
 * camada em-on fica fora pelo isolamento em quartz.ts).
 */
const FundoGenetico: QuartzComponent = () => {
  return <div data-fundo-genetico hidden aria-hidden="true" />
}

FundoGenetico.afterDOMLoaded = script

export default (() => FundoGenetico) satisfies QuartzComponentConstructor

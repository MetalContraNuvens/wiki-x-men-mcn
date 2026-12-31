import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/fundoGenetico.inline"

/**
 * Fundo vivo de fitas de DNA (#889, piloto do Roque, ajustado em
 * 2026-12-31): fitas de dupla hélice caindo devagar, cabeça brilhante em
 * amarelo cyberpunk e rastro apagando até o fundo. Nas margens laterais
 * as fitas são mais vivas; atrás do texto principal vão distantes e bem
 * transparentes, e é essa camada que aparece no celular. No ajuste de
 * 2026-12-31 o número de fitas dobrou nas duas camadas e um scanner raro
 * (no máximo 2 por ciclo de 45s) marca um pedacinho de uma fita em
 * vermelho com o aviso "Gene X Detectado". O script cria e mantém um
 * único canvas fixo atrás do conteúdo; este componente só marca a
 * presença nas páginas off (a camada em-on fica fora pelo isolamento
 * em quartz.ts).
 */
const FundoGenetico: QuartzComponent = () => {
  return <div data-fundo-genetico hidden aria-hidden="true" />
}

FundoGenetico.afterDOMLoaded = script

export default (() => FundoGenetico) satisfies QuartzComponentConstructor

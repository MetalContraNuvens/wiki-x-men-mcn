import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/darkDefault.inline"

/**
 * "Tema padrão escuro": não renderiza nada; só injeta o script que define
 * `saved-theme="dark"` quando o visitante nunca escolheu um tema.
 * Ver `scripts/darkDefault.inline.ts`. Registrado de forma centralizada em
 * `quartz.ts`, junto com CopySession/ExpandAnchor — vale para todas as páginas.
 */
const DarkDefault: QuartzComponent = () => {
  return null
}

DarkDefault.beforeDOMLoaded = script

export default (() => DarkDefault) satisfies QuartzComponentConstructor

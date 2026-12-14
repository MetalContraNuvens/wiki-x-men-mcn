import { QuartzComponent, QuartzComponentConstructor } from "./types"
// @ts-ignore
import script from "./scripts/uiSounds.inline"

/**
 * Sons de UI (#402): ticks/confirmações sintetizados via WebAudio ao passar
 * e clicar em links e menus, nos dois temas. Nenhum áudio do jogo.
 * Renderiza o botão de mudo (persistente); o comportamento vive no script.
 */
const UiSounds: QuartzComponent = () => {
  return (
    <div class="ui-sounds" data-ui-sounds>
      <button
        type="button"
        class="ui-sounds-toggle"
        data-ui-sounds-toggle
        aria-pressed="false"
        aria-label="Silenciar sons da interface"
      >
        Som: ligado
      </button>
    </div>
  )
}

UiSounds.afterDOMLoaded = script

export default (() => UiSounds) satisfies QuartzComponentConstructor

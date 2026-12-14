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
      {/* Rajdhani (#402): fonte da interface do tema escuro; o <link> vive
          aqui porque @import no SCSS quebra o build do Quartz. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&display=swap"
      />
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

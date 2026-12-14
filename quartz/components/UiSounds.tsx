import { QuartzComponent, QuartzComponentConstructor } from "./types";
// @ts-ignore
import script from "./scripts/uiSounds.inline";

/**
 * Sons de UI (#402): ticks/confirmações sintetizados via WebAudio ao passar
 * e clicar em links e menus, nos dois temas. Nenhum áudio do jogo.
 * Renderiza o botão de mudo (persistente) como ícone; o script o posiciona
 * ao lado do lua/sol do alternador de tema e cuida do comportamento.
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
        aria-label="Som ligado"
        title="Som ligado"
      >
        <svg
          class="ui-sounds-icon-on"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9.5 9.5 0 0 1 0 13" />
        </svg>
        <svg
          class="ui-sounds-icon-off"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none" />
          <path d="m16 9 6 6" />
          <path d="m22 9-6 6" />
        </svg>
      </button>
    </div>
  );
};

UiSounds.afterDOMLoaded = script;

export default (() => UiSounds) satisfies QuartzComponentConstructor;

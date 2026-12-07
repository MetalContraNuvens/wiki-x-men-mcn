import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/copySession.inline"

/**
 * "Copiar sessão": botão que copia o texto do <article>.
 * Só aparece em páginas de sessão (slug começando com "sessões/"),
 * exceto a página de índice ("sessões/index").
 */
const CopySession: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const isSession = slug.startsWith("sessões/") && slug !== "sessões/index"

  return (
    <div class="copy-session" data-copy-session hidden={!isSession}>
      <button
        type="button"
        class="copy-session-button"
        data-copy-session-button
        aria-live="polite"
      >
        Copiar sessão
      </button>
    </div>
  )
}

CopySession.afterDOMLoaded = script

export default (() => CopySession) satisfies QuartzComponentConstructor

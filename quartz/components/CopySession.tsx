import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/copySession.inline"

/**
 * "Copiar": botão pequeno e discreto ao lado do título da sessão (#600).
 * Só aparece em página de episódio (slug "sessoes/<temporada>/<episódio>"),
 * fora os índices. O script posiciona o botão ao lado do título e copia
 * todo o texto da página, sem imagens nem URLs.
 */
const CopySession: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const isSession = /^sessoes\/[^/]+\/[^/]+$/.test(slug) && !slug.endsWith("/index")

  return (
    <div class="copy-session" data-copy-session hidden={!isSession}>
      <button
        type="button"
        class="copy-session-button"
        data-copy-session-button
        title="Copiar todo o texto da sessão"
        aria-live="polite"
      >
        Copiar
      </button>
    </div>
  )
}

CopySession.afterDOMLoaded = script

export default (() => CopySession) satisfies QuartzComponentConstructor

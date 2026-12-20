import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/expandAll.inline"

/**
 * "Expandir/Recolher": botão pequeno e discreto ao lado do título (#605),
 * ao lado do "Copiar" nos episódios. Um clique expande todos os grupos
 * colapsados da página e o rótulo vira "Recolher" (e vice-versa).
 * Piloto do Roque (20/12/2026): só no S01E01 por enquanto — a trava de
 * slug abaixo é o escopo do piloto; aprovando, ela sai e vale para todas.
 */
const PILOT_SLUG = "sessoes/1a-temporada/s01e01"

const ExpandAll: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const isPilot = slug === PILOT_SLUG

  return (
    <div class="expand-all" data-expand-all hidden={!isPilot}>
      <button
        type="button"
        class="copy-session-button expand-all-button"
        data-expand-all-button
        title="Expandir todos os trechos recolhidos"
        aria-expanded="false"
      >
        Expandir
      </button>
    </div>
  )
}

ExpandAll.afterDOMLoaded = script

export default (() => ExpandAll) satisfies QuartzComponentConstructor

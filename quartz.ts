import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { CopySession } from "./quartz/components"
import { QuartzComponent } from "./quartz/components/types"
import { PageTypeDispatcher } from "./quartz/plugins/pageTypes"

const config = await loadQuartzConfig()

// O layout do site é montado a partir de quartz.config.yaml (quando o arquivo
// existe, quartz.layout.ts é ignorado). Inserimos o botão "Copiar sessão" no
// beforeBody de todas as páginas: o próprio componente só aparece em slugs que
// começam com "sessões/".
const baseLayout = await loadQuartzLayout()

const withCopySession = (components: QuartzComponent[] | undefined): QuartzComponent[] => [
  ...(components ?? []),
  CopySession(),
]

export const layout = {
  ...baseLayout,
  defaults: {
    ...baseLayout.defaults,
    beforeBody: withCopySession(baseLayout.defaults.beforeBody),
  },
  byPageType: Object.fromEntries(
    Object.entries(baseLayout.byPageType).map(([pageType, pageLayout]) => [
      pageType,
      { ...pageLayout, beforeBody: withCopySession(pageLayout.beforeBody) },
    ]),
  ),
}

config.plugins.emitters = config.plugins.emitters.map((emitter) =>
  emitter.name === "PageTypeDispatcher"
    ? PageTypeDispatcher({
        defaults: layout.defaults,
        byPageType: layout.byPageType,
      })
    : emitter,
)

export default config

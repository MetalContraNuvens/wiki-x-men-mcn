import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { CopySession, ExpandAnchor } from "./quartz/components"
import { QuartzComponent } from "./quartz/components/types"
import { PageTypeDispatcher } from "./quartz/plugins/pageTypes"

const config = await loadQuartzConfig()

// O layout do site é montado a partir de quartz.config.yaml (quando o arquivo
// existe, quartz.layout.ts é ignorado). Inserimos no beforeBody de todas as
// páginas, de forma centralizada (um só registro, vale para todas):
// - "Copiar sessão": o próprio componente só aparece em slugs "sessões/".
// - ExpandAnchor: expande callouts recolhidos ao navegar para uma âncora.
const baseLayout = await loadQuartzLayout()

const withSharedBeforeBody = (components: QuartzComponent[] | undefined): QuartzComponent[] => [
  ...(components ?? []),
  CopySession(),
  ExpandAnchor(),
]

export const layout = {
  ...baseLayout,
  defaults: {
    ...baseLayout.defaults,
    beforeBody: withSharedBeforeBody(baseLayout.defaults.beforeBody),
  },
  byPageType: Object.fromEntries(
    Object.entries(baseLayout.byPageType).map(([pageType, pageLayout]) => [
      pageType,
      { ...pageLayout, beforeBody: withSharedBeforeBody(pageLayout.beforeBody) },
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

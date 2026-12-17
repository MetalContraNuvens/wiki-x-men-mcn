import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import {
  CopySession,
  DetailsToggle,
  ExpandAnchor,
  NtQualidade,
  SimuladorTraje,
  SolicitarAjuste,
  UiSounds,
  UxNavegacao,
} from "./quartz/components"
import DarkDefault from "./quartz/components/DarkDefault"
import { QuartzComponent } from "./quartz/components/types"
import { PageTypeDispatcher } from "./quartz/plugins/pageTypes"
import { SemanticaEAncoras } from "./quartz/plugins/transformers/semantica-e-ancoras"

const config = await loadQuartzConfig()

// O layout do site é montado a partir de quartz.config.yaml (quando o arquivo
// existe, quartz.layout.ts é ignorado). Inserimos no beforeBody de todas as
// páginas, de forma centralizada (um só registro, vale para todas):
// - "Copiar sessão": o próprio componente só aparece em slugs "sessões/".
// - ExpandAnchor: expande callouts recolhidos ao navegar para uma âncora.
// - DetailsToggle: novo padrão de colapsar (#51) — o título da seção é
//   clicável e um chevron antes dele indica recolhido/expandido.
// - UiSounds: sons de UI sintetizados (#402) + botão de mudo persistente.
// - SolicitarAjuste: canal público anônimo de solicitação de ajustes (#407).
// - UxNavegacao: busca sem acento, Gráfico Global, Modo Leitor e filtros (#398).
// - NtQualidade: combobox NT por qualidade na página de Trajes (#438).
// - SimuladorTraje: simulador de PV na página Simulador de Traje (#494).
const baseLayout = await loadQuartzLayout()

const withSharedBeforeBody = (components: QuartzComponent[] | undefined): QuartzComponent[] => [
  ...(components ?? []),
  CopySession(),
  ExpandAnchor(),
  DetailsToggle(),
  UiSounds(),
  SolicitarAjuste(),
  UxNavegacao(),
  NtQualidade(),
  SimuladorTraje(),
]

// DarkDefault vai no `right`, NÃO no `beforeBody`: os scripts `beforeDOMLoaded`
// são concatenados na ordem de coleta (`collectComponents`: head, header,
// beforeBody, pageBody, afterBody, left, right, footer) e o script do plugin
// de darkmode vive no `left` (grupo toolbar). No `right`, o IIFE do
// DarkDefault roda DEPOIS do IIFE do plugin e o padrão escuro vence.
// (No `beforeBody` ele rodava antes e o plugin sobrescrevia — verificado no
// build local: prescript tinha o override em 1º e o plugin em 2º.)
const withDarkDefaultRight = (components: QuartzComponent[] | undefined): QuartzComponent[] => [
  ...(components ?? []),
  DarkDefault(),
]

export const layout = {
  ...baseLayout,
  defaults: {
    ...baseLayout.defaults,
    beforeBody: withSharedBeforeBody(baseLayout.defaults.beforeBody),
    right: withDarkDefaultRight(baseLayout.defaults.right),
  },
  byPageType: Object.fromEntries(
    Object.entries(baseLayout.byPageType).map(([pageType, pageLayout]) => [
      pageType,
      {
        ...pageLayout,
        beforeBody: withSharedBeforeBody(pageLayout.beforeBody),
        right: withDarkDefaultRight(pageLayout.right),
      },
    ]),
  ),
}

// Transformer local (#399): ids de título limpos (sem hífens de emoji),
// título do callout como <h2> da seção e contêiner de tabela focável.
// Entra no fim da lista: roda depois do GFM (que gera os ids), do sumário
// (file.data.toc) e do crawl-links (hrefs já resolvidos), corrigindo os três.
config.plugins.transformers = [...config.plugins.transformers, SemanticaEAncoras()]

config.plugins.emitters = config.plugins.emitters.map((emitter) =>
  emitter.name === "PageTypeDispatcher"
    ? PageTypeDispatcher({
        defaults: layout.defaults,
        byPageType: layout.byPageType,
      })
    : emitter,
)

export default config

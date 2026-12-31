import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import {
  ConditionalRender,
  CopySession,
  SecoesSessao,
  DetailsToggle,
  ExpandAll,
  ExpandAnchor,
  NtQualidade,
  SimuladorTraje,
  TabelaArmas,
  FundoGenetico,
  SolicitarAjuste,
  UiSounds,
  UxNavegacao,
} from "./quartz/components"
import DarkDefault from "./quartz/components/DarkDefault"
import { componentRegistry } from "./quartz/components/registry"
import { QuartzComponent } from "./quartz/components/types"
import { PageTypeDispatcher } from "./quartz/plugins/pageTypes"
import { SemanticaEAncoras } from "./quartz/plugins/transformers/semantica-e-ancoras"

// Explorador em ordem lógica (#557): o menu da esquerda espelha a ordem dos
// links da página índice de cada pasta (a home, na raiz) — a ordem editorial
// que já existe nos índices — em vez da ordem alfabética. Ex.: em Recursos,
// Padrão de Vida → Sistema de Trajes → Qualidades e Defeitos de Traje →
// Simulador de Traje. Página fora do índice da pasta vai para o fim, em ordem
// alfabética (pastas antes de arquivos), como antes. Para mudar a ordem do
// menu, basta reordenar os links no índice da pasta.
//
// O registro é direto no componentRegistry, com a chave completa do pacote
// npm: é essa chave que o buildLayoutForEntries consulta
// (getOptionOverrides(extractPluginName(source))). O caminho documentado
// (ExternalPlugin.Explorer via ./.quartz/plugins) grava a chave
// "quartz-community__explorer" e o override seria ignorado em silêncio.
//
// mapFn/sortFn são serializadas com toString() e reconstruídas no navegador
// pelo plugin: precisam ser autossuficientes, sem fechar sobre variáveis
// deste arquivo. O mapFn roda antes do sortFn e anota em cada filho a
// posição do primeiro link do índice que aponta para ele.
type ExplorerNode = {
  slugSegment?: string
  slugSegments?: string[]
  displayName?: string
  isFolder: boolean
  data: { links?: string[] } | null
  children: ExplorerNode[]
  ordemLogica?: number
}

componentRegistry.setOptionOverrides("@quartz-community/explorer", {
  mapFn: (node: ExplorerNode) => {
    const links = node.data?.links
    if (!links || !node.children?.length) return node
    const pasta = (node.slugSegments ?? []).join("/")
    const posicao = new Map<string, number>()
    links.forEach((link, indice) => {
      const limpo = link.replace(/^\/+|\/+$/g, "").replace(/\/index$/, "")
      if (!limpo) return
      let resto: string | undefined
      if (!pasta) {
        resto = limpo
      } else if (limpo.startsWith(pasta + "/")) {
        resto = limpo.slice(pasta.length + 1)
      }
      if (!resto) return
      const segmento = resto.split("/")[0]
      if (segmento && !posicao.has(segmento)) posicao.set(segmento, indice)
    })
    for (const filho of node.children) {
      const pos = filho.slugSegment ? posicao.get(filho.slugSegment) : undefined
      if (pos !== undefined) filho.ordemLogica = pos
    }
    return node
  },
  sortFn: (a: ExplorerNode, b: ExplorerNode) => {
    const oa = a.ordemLogica
    const ob = b.ordemLogica
    if (oa !== undefined && ob !== undefined && oa !== ob) return oa - ob
    if (oa !== undefined && ob === undefined) return -1
    if (oa === undefined && ob !== undefined) return 1
    if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
    return (a.displayName ?? "").localeCompare(b.displayName ?? "", "pt-BR", {
      numeric: true,
      sensitivity: "base",
    })
  },
})

const config = await loadQuartzConfig()

// O layout do site é montado a partir de quartz.config.yaml (quando o arquivo
// existe, quartz.layout.ts é ignorado). Inserimos no beforeBody de todas as
// páginas, de forma centralizada (um só registro, vale para todas):
// - SecoesSessao: remonta as três caixas azuis da sessão (#724); primeiro
//   da lista, para as caixas existirem antes dos demais scripts.
// - "Copiar sessão": o próprio componente só aparece em slugs "sessões/".
// - ExpandAll: botão Expandir/Recolher tudo ao lado do título (#605, todas
//   as páginas com grupo colapsável; sem colapsável, sem botão).
// - ExpandAnchor: expande callouts recolhidos ao navegar para uma âncora.
// - DetailsToggle: novo padrão de colapsar (#51) — o título da seção é
//   clicável e um chevron antes dele indica recolhido/expandido.
// - UiSounds: sons de UI sintetizados (#402) + botão de mudo persistente.
// - SolicitarAjuste: canal público anônimo de solicitação de ajustes (#407).
// - UxNavegacao: busca sem acento, Gráfico Global, Modo Leitor e filtros (#398).
// - FundoGenetico: fundo vivo de código genético nas margens (#889).
// - NtQualidade: combobox NT por qualidade na página de Trajes (#438).
// - SimuladorTraje: simulador de PV na página Simulador de Traje (#494).
const baseLayout = await loadQuartzLayout()

const withSharedBeforeBody = (components: QuartzComponent[] | undefined): QuartzComponent[] => [
  ...(components ?? []),
  SecoesSessao(),
  CopySession(),
  ExpandAll(),
  ExpandAnchor(),
  DetailsToggle(),
  UiSounds(),
  SolicitarAjuste(),
  UxNavegacao(),
  NtQualidade(),
  SimuladorTraje(),
  TabelaArmas(),
  FundoGenetico(),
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

// Isolamento em-on (#648): página em-on (site de 1997 dentro do jogo) não
// renderiza NENHUM componente da wiki off — sidebar, busca, breadcrumb,
// grafo, backlinks, título/meta e controles somem do HTML servido, não só
// da tela via CSS. Antes o CSS escondia, mas o HTML bruto ainda trazia os
// backlinks com nomes off (Joane Aux no ViewVale, Bastien Valois nos Les
// Fantòmes), quebrando a regra "em on, só codinomes". O CSS continua como
// cinto de segurança visual; quem garante o isolamento é esta condição,
// valendo para toda página em-on presente e futura.
const foraDoEmOn = (component: QuartzComponent): QuartzComponent =>
  ConditionalRender({
    component,
    condition: ({ fileData }) => !(fileData.slug ?? "").startsWith("em-on/"),
  })

const semEmOn = (components: QuartzComponent[] | undefined): QuartzComponent[] =>
  (components ?? []).map(foraDoEmOn)

type LayoutSlots = {
  header?: QuartzComponent[]
  left?: QuartzComponent[]
  right?: QuartzComponent[]
  beforeBody?: QuartzComponent[]
  afterBody?: QuartzComponent[]
  footer?: QuartzComponent[]
}

const isolarEmOn = <T extends LayoutSlots>(pageLayout: T): T => ({
  ...pageLayout,
  header: semEmOn(pageLayout.header),
  left: semEmOn(pageLayout.left),
  right: semEmOn(pageLayout.right),
  beforeBody: semEmOn(pageLayout.beforeBody),
  afterBody: semEmOn(pageLayout.afterBody),
  footer: semEmOn(pageLayout.footer),
})

export const layout = {
  ...baseLayout,
  defaults: isolarEmOn({
    ...baseLayout.defaults,
    beforeBody: withSharedBeforeBody(baseLayout.defaults.beforeBody),
    right: withDarkDefaultRight(baseLayout.defaults.right),
  }),
  byPageType: Object.fromEntries(
    Object.entries(baseLayout.byPageType).map(([pageType, pageLayout]) => [
      pageType,
      isolarEmOn({
        ...pageLayout,
        beforeBody: withSharedBeforeBody(pageLayout.beforeBody),
        right: withDarkDefaultRight(pageLayout.right),
      }),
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

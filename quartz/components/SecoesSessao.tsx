import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
// @ts-ignore
import script from "./scripts/secoesSessao.inline"

/**
 * Remonta as três caixas azuis da sessão no navegador (#724). No HTML
 * servido, Resumos, Transcrição e Personagens citados vão em fluxo
 * contínuo com <h2> real (transformer SemanticaEAncoras), para a
 * extração de texto para IAs ler a página inteira em vez de só a
 * transcrição. Este componente só instala o script que recolhe as
 * seções de volta nas caixas para o humano; não renderiza nada visível.
 * Registrado primeiro no beforeBody: as caixas precisam existir antes
 * de ExpandAll, ExpandAnchor e DetailsToggle rodarem.
 */
const SecoesSessao: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  return <div class="secoes-sessao" data-secoes-sessao data-slug={slug} hidden aria-hidden="true" />
}

SecoesSessao.afterDOMLoaded = script

export default (() => SecoesSessao) satisfies QuartzComponentConstructor

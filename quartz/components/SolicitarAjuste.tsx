import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "./types";
// @ts-ignore
import script from "./scripts/solicitarAjuste.inline";

/**
 * "Solicitar ajuste" (#407): canal público anônimo em todas as páginas.
 * Botão discreto + <dialog> acessível; o comportamento vive no script inline
 * (solicitarAjuste.inline.ts), que captura URL/título/slug/arquivo daqui via
 * data-attributes e o trecho selecionado via window.getSelection().
 * Sem identificação pessoal. POST JSON para /api/solicitar-ajuste
 * (Pages Function em functions/api/solicitar-ajuste.js).
 */
const SolicitarAjuste: QuartzComponent = ({
  fileData,
}: QuartzComponentProps) => {
  const slug = fileData.slug ?? "";
  const arquivo = (fileData as { filePath?: string }).filePath ?? "";
  const titulo = fileData.frontmatter?.title ?? "";
  return (
    <div
      class="solicitar-ajuste"
      data-solicitar-ajuste
      data-slug={slug}
      data-arquivo={arquivo}
      data-titulo={titulo}
    >
      <button
        type="button"
        class="solicitar-ajuste-botao"
        data-solicitar-ajuste-abrir
        aria-haspopup="dialog"
      >
        Solicitar ajuste
      </button>
      <p
        class="solicitar-ajuste-aviso"
        data-solicitar-ajuste-aviso
        role="status"
        aria-live="polite"
        hidden
      ></p>
      <dialog
        class="solicitar-ajuste-dialogo"
        data-solicitar-ajuste-dialogo
        aria-labelledby="solicitar-ajuste-titulo"
        aria-describedby="solicitar-ajuste-descricao-ajuda"
      >
        <form method="dialog" data-solicitar-ajuste-form novalidate>
          <button
            type="button"
            class="solicitar-ajuste-fechar"
            data-solicitar-ajuste-fechar
            aria-label="Fechar"
          >
            ×
          </button>
          <h2 id="solicitar-ajuste-titulo">Solicitar ajuste nesta página</h2>
          <p
            id="solicitar-ajuste-descricao-ajuda"
            class="solicitar-ajuste-ajuda"
          >
            Viu um erro, inconsistência ou tem uma sugestão? Descreva abaixo. O
            envio é anônimo — nenhum dado pessoal é pedido — e gera um registro
            para revisão editorial. Enviar não garante que o ajuste será feito.
          </p>
          <label
            class="solicitar-ajuste-rotulo"
            for="solicitar-ajuste-descricao"
          >
            Descrição do ajuste (obrigatório)
          </label>
          <textarea
            id="solicitar-ajuste-descricao"
            data-solicitar-ajuste-descricao
            rows={6}
            minlength={10}
            maxlength={4000}
            required
            aria-describedby="solicitar-ajuste-contador"
          ></textarea>
          <p
            id="solicitar-ajuste-contador"
            class="solicitar-ajuste-contador"
            aria-live="polite"
          >
            0 de 4000 caracteres (mínimo 10)
          </p>
          <label class="solicitar-ajuste-rotulo" for="solicitar-ajuste-trecho">
            Trecho da página (opcional)
          </label>
          <textarea
            id="solicitar-ajuste-trecho"
            data-solicitar-ajuste-trecho
            rows={3}
            maxlength={1000}
          ></textarea>
          <label
            class="solicitar-ajuste-rotulo"
            for="solicitar-ajuste-imagem-url"
          >
            Link para imagem (opcional)
          </label>
          <input
            id="solicitar-ajuste-imagem-url"
            class="solicitar-ajuste-imagem-url"
            data-solicitar-ajuste-imagem-url
            type="url"
            inputmode="url"
            maxlength={500}
            placeholder="https://…"
            autocomplete="off"
            aria-describedby="solicitar-ajuste-imagem-ajuda"
          />
          <p id="solicitar-ajuste-imagem-ajuda" class="solicitar-ajuste-ajuda">
            Para sugerir uma arte ou mostrar um problema visual, cole o link
            público (https) da imagem. A imagem não é enviada nem baixada agora:
            o link fica registrado para a revisão editorial, que só baixa e
            publica se aprovar.
          </p>
          {/* Honeypot anti-robô: invisível, fora da ordem de tabulação. */}
          <div class="solicitar-ajuste-honeypot" aria-hidden="true">
            <label for="solicitar-ajuste-website">
              Não preencha este campo
            </label>
            <input
              id="solicitar-ajuste-website"
              data-solicitar-ajuste-website
              type="text"
              name="website"
              tabindex={-1}
              autocomplete="off"
            />
          </div>
          <div data-solicitar-ajuste-turnstile></div>
          <p
            class="solicitar-ajuste-status"
            data-solicitar-ajuste-status
            role="status"
            aria-live="polite"
          ></p>
          <div class="solicitar-ajuste-acoes">
            <button
              type="button"
              class="solicitar-ajuste-cancelar"
              data-solicitar-ajuste-cancelar
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="solicitar-ajuste-enviar"
              data-solicitar-ajuste-enviar
            >
              Enviar solicitação
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
};

SolicitarAjuste.afterDOMLoaded = script;

export default (() => SolicitarAjuste) satisfies QuartzComponentConstructor;

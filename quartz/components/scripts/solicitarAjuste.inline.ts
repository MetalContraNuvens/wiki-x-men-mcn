// "Solicitar ajuste" (#407): abre o <dialog>, pré-preenche o trecho com a
// seleção atual, envia POST JSON para /api/solicitar-ajuste e mostra a
// confirmação com o número do registro em aviso fora do diálogo, que fecha
// no sucesso (#448; sem prometer implementação).
// Erro não apaga o texto digitado. Esc fecha (nativo do dialog), o foco vai
// para a descrição ao abrir e volta ao botão ao fechar.
//
// Turnstile opcional: preencher TURNSTILE_SITE_KEY (chave PÚBLICA) e cadastrar
// TURNSTILE_SECRET no Cloudflare Pages. Vazia = sem widget, sem token.

const TURNSTILE_SITE_KEY = "";
const DESCRICAO_MIN = 10;
const DESCRICAO_MAX = 4000;
const TRECHO_MAX = 1000;
const IMAGEM_URL_MAX = 500;

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  getResponse: (id?: string) => string;
  reset: (id?: string) => void;
};

function turnstileApi(): TurnstileApi | undefined {
  return (window as unknown as { turnstile?: TurnstileApi }).turnstile;
}

function setupSolicitarAjuste() {
  const raiz = document.querySelector<HTMLElement>("[data-solicitar-ajuste]");
  if (!raiz || raiz.dataset.bound === "1") return;
  raiz.dataset.bound = "1";

  const botao = raiz.querySelector<HTMLButtonElement>(
    "[data-solicitar-ajuste-abrir]",
  );
  const dialogo = raiz.querySelector<HTMLDialogElement>(
    "[data-solicitar-ajuste-dialogo]",
  );
  const form = raiz.querySelector<HTMLFormElement>(
    "[data-solicitar-ajuste-form]",
  );
  const descricao = raiz.querySelector<HTMLTextAreaElement>(
    "[data-solicitar-ajuste-descricao]",
  );
  const trecho = raiz.querySelector<HTMLTextAreaElement>(
    "[data-solicitar-ajuste-trecho]",
  );
  const imagemUrl = raiz.querySelector<HTMLInputElement>(
    "[data-solicitar-ajuste-imagem-url]",
  );
  const website = raiz.querySelector<HTMLInputElement>(
    "[data-solicitar-ajuste-website]",
  );
  const status = raiz.querySelector<HTMLElement>(
    "[data-solicitar-ajuste-status]",
  );
  const aviso = raiz.querySelector<HTMLElement>(
    "[data-solicitar-ajuste-aviso]",
  );
  const contador = raiz.querySelector<HTMLElement>(
    "#solicitar-ajuste-contador",
  );
  const cancelar = raiz.querySelector<HTMLButtonElement>(
    "[data-solicitar-ajuste-cancelar]",
  );
  const fecharX = raiz.querySelector<HTMLButtonElement>(
    "[data-solicitar-ajuste-fechar]",
  );
  const enviar = raiz.querySelector<HTMLButtonElement>(
    "[data-solicitar-ajuste-enviar]",
  );
  const turnstileBox = raiz.querySelector<HTMLElement>(
    "[data-solicitar-ajuste-turnstile]",
  );
  if (
    !botao ||
    !dialogo ||
    !form ||
    !descricao ||
    !trecho ||
    !status ||
    !enviar
  )
    return;

  let widgetId: string | undefined;
  let enviando = false;
  let avisoTimer: number | undefined;

  const atualizarContador = () => {
    if (contador) {
      contador.textContent = `${descricao.value.length} de ${DESCRICAO_MAX} caracteres (mínimo ${DESCRICAO_MIN})`;
    }
  };
  descricao.addEventListener("input", atualizarContador);

  // Celular (#737): enquanto a página rola em largura móvel, o botão
  // flutuante esmaece para não cobrir o texto (classe no CSS); ~0,9s
  // depois que a rolagem para, ele volta opaco e alcançável. Fora do
  // móvel nada muda. Listener uma vez só, junto do restante do setup
  // guardado por dataset.bound (a raiz persiste na SPA).
  let rolagemTimer: number | undefined;
  window.addEventListener(
    "scroll",
    () => {
      if (!window.matchMedia("(max-width: 800px)").matches) return;
      raiz.classList.add("solicitar-ajuste-rolando");
      window.clearTimeout(rolagemTimer);
      rolagemTimer = window.setTimeout(() => {
        raiz.classList.remove("solicitar-ajuste-rolando");
      }, 900);
    },
    { passive: true },
  );

  const garantirTurnstile = () => {
    if (!TURNSTILE_SITE_KEY || !turnstileBox || widgetId) return;
    const renderizar = () => {
      const api = turnstileApi();
      if (api && !widgetId)
        widgetId = api.render(turnstileBox, { sitekey: TURNSTILE_SITE_KEY });
    };
    if (turnstileApi()) {
      renderizar();
      return;
    }
    const s = document.createElement("script");
    s.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = renderizar;
    document.head.appendChild(s);
  };

  const abrir = () => {
    const selecao = window.getSelection()?.toString().trim() ?? "";
    if (selecao) trecho.value = selecao.slice(0, TRECHO_MAX);
    status.textContent = "";
    status.classList.remove("solicitar-ajuste-erro", "solicitar-ajuste-ok");
    if (aviso) aviso.hidden = true;
    atualizarContador();
    garantirTurnstile();
    if (typeof dialogo.showModal === "function") {
      if (!dialogo.open) dialogo.showModal();
    } else {
      dialogo.setAttribute("open", "");
    }
    descricao.focus();
  };

  const fechar = () => {
    if (dialogo.open) dialogo.close();
    else dialogo.removeAttribute("open");
    botao.focus();
  };

  botao.addEventListener("click", abrir);
  cancelar?.addEventListener("click", fechar);
  fecharX?.addEventListener("click", fechar);
  dialogo.addEventListener("cancel", () => {
    // Esc: o dialog fecha sozinho; só devolvemos o foco ao botão.
    window.setTimeout(() => botao.focus(), 0);
  });
  dialogo.addEventListener("click", (ev) => {
    if (ev.target === dialogo) fechar();
  });

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    // Trava dupla: variável do closure + marca no form (vale mesmo se algum
    // handler duplicado de versão antiga em cache ainda estiver ligado).
    if (enviando || form.dataset.enviando === "1") return;
    const texto = descricao.value.trim();
    const mostrarErro = (msg: string, foco: HTMLElement = descricao) => {
      status.textContent = msg;
      status.classList.add("solicitar-ajuste-erro");
      status.classList.remove("solicitar-ajuste-ok");
      foco.focus();
    };
    if (texto.length < DESCRICAO_MIN) {
      mostrarErro(
        `Descreva o ajuste com pelo menos ${DESCRICAO_MIN} caracteres.`,
      );
      return;
    }
    if (texto.length > DESCRICAO_MAX) {
      mostrarErro(
        `A descrição passa do limite de ${DESCRICAO_MAX} caracteres.`,
      );
      return;
    }
    if (trecho.value.trim().length > TRECHO_MAX) {
      mostrarErro(`O trecho passa do limite de ${TRECHO_MAX} caracteres.`);
      return;
    }
    const imagem = imagemUrl?.value.trim() ?? "";
    if (imagem) {
      let valida = imagem.length <= IMAGEM_URL_MAX;
      if (valida) {
        try {
          const u = new URL(imagem);
          valida = u.protocol === "https:" && !u.username && !u.password;
        } catch {
          valida = false;
        }
      }
      if (!valida) {
        mostrarErro(
          `O link da imagem precisa ser um endereço https válido, com até ${IMAGEM_URL_MAX} caracteres.`,
          imagemUrl ?? descricao,
        );
        return;
      }
    }

    enviando = true;
    form.dataset.enviando = "1";
    enviar.disabled = true;
    enviar.textContent = "Enviando…";
    status.textContent = "";
    status.classList.remove("solicitar-ajuste-erro", "solicitar-ajuste-ok");
    try {
      const resp = await fetch("/api/solicitar-ajuste", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          descricao: texto,
          trecho: trecho.value.trim(),
          imagemUrl: imagem,
          url: window.location.href,
          titulo: document.title, // raiz persiste na SPA; dataset ficaria da 1ª página
          slug: document.body.dataset.slug || raiz.dataset.slug || "",
          arquivo: raiz.dataset.arquivo || "",
          website: website?.value ?? "",
          turnstileToken:
            TURNSTILE_SITE_KEY && widgetId
              ? (turnstileApi()?.getResponse(widgetId) ?? "")
              : "",
        }),
      });
      const dados = (await resp.json().catch(() => null)) as {
        ok?: boolean;
        issueNumber?: number | null;
        error?: string;
      } | null;
      if (!resp.ok || !dados?.ok) {
        // Erro claro, texto preservado para corrigir e reenviar.
        mostrarErro(
          dados?.error ||
            "Não foi possível enviar agora. Seu texto foi mantido; tente de novo.",
        );
        return;
      }
      const confirmacao = dados.issueNumber
        ? `Solicitação registrada como #${dados.issueNumber}. Obrigado — ela será revisada editorialmente; o registro não garante que o ajuste será feito.`
        : "Solicitação registrada. Obrigado — ela será revisada editorialmente; o registro não garante que o ajuste será feito.";
      descricao.value = "";
      trecho.value = "";
      if (imagemUrl) imagemUrl.value = "";
      atualizarContador();
      if (TURNSTILE_SITE_KEY && widgetId) turnstileApi()?.reset(widgetId);
      // Sucesso (#448): fecha o popup e mostra a confirmação (com o número)
      // em aviso fora do diálogo, visível por alguns segundos.
      if (aviso) {
        aviso.textContent = confirmacao;
        aviso.hidden = false;
        window.clearTimeout(avisoTimer);
        avisoTimer = window.setTimeout(() => {
          aviso.hidden = true;
        }, 8000);
      }
      fechar();
    } catch {
      mostrarErro(
        "Falha de rede ao enviar. Seu texto foi mantido; tente de novo.",
      );
    } finally {
      enviando = false;
      form.dataset.enviando = "";
      enviar.disabled = false;
      enviar.textContent = "Enviar solicitação";
    }
  });

  // NÃO registrar addCleanup limpando dataset.bound: a raiz (beforeBody)
  // persiste entre navegações SPA e os listeners NÃO são removidos pelo
  // cleanup — limpar a marca fazia setupSolicitarAjuste() registrar um novo
  // handler de submit a cada "nav", e um único envio disparava N POSTs
  // paralelos (bug real: 5 issues idênticas #418–#422). Handler uma vez só;
  // se a raiz for substituída por um nó novo, ele nasce sem bound e liga.
}

document.addEventListener("nav", setupSolicitarAjuste);
setupSolicitarAjuste();

/**
 * Melhorias de navegação (#398): busca, Gráfico Global, Modo Leitor e
 * filtros em páginas extensas. Os plugins de busca/gráfico/leitor são
 * externos (@quartz-community/*); aqui só aprimoramos o DOM que eles
 * geram, sem duplicar o mecanismo deles:
 *
 * - Busca: quando o plugin não encontra nada, procuramos no índice de
 *   conteúdo ignorando acentos e cedilha ("faccoes" encontra "Facções")
 *   e mostramos os resultados no mesmo formato de cartão, com a
 *   pré-visualização do primeiro sem depender de hover. Sem resultado
 *   algum, a mensagem vazia fica em português e explicativa.
 * - Gráfico Global: botão de fechar visível (Escape e clique fora já
 *   funcionam no plugin e são mantidos), legenda das cores dos nós e
 *   busca interna que leva à página escolhida.
 * - Modo Leitor: remove o <title> do SVG (origem do tooltip travado) e
 *   anuncia o estado com aria-pressed. O recolhimento real das barras
 *   é CSS (custom.scss).
 * - Filtros: Glossário, Sessões e Lista de Desvantagens ganham busca
 *   interna (sem acento) + filtro por categoria/temporada, com
 *   contagem e estado vazio. Sessões ganha ainda filtro por
 *   personagem (jogador ou NPC) e papel (participante ou citado),
 *   lido das listas que cada episódio já traz (#669).
 */

interface UxPagina {
  title?: string;
  content?: string;
  tags?: string[];
}

let uxIndicePromise: Promise<Record<string, UxPagina>> | null = null;

function uxNormalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function uxIndice(): Promise<Record<string, UxPagina>> {
  if (!uxIndicePromise) {
    uxIndicePromise = (async () => {
      // O Quartz expõe o índice já carregado em `fetchData`; se não
      // estiver acessível, buscamos o mesmo JSON direto.
      const global_ = globalThis as unknown as {
        fetchData?: Promise<Record<string, UxPagina>>;
      };
      if (global_.fetchData) {
        try {
          return await global_.fetchData;
        } catch {
          // cai para a busca direta do índice abaixo
        }
      }
      const resposta = await fetch("/static/contentIndex.json");
      if (!resposta.ok) return {};
      return (await resposta.json()) as Record<string, UxPagina>;
    })().catch(() => ({}));
  }
  return uxIndicePromise;
}

function uxNavegar(slug: string) {
  const caminho = slug === "index" ? "/" : `/${slug.replace(/\/index$/, "")}`;
  const url = new URL(caminho, window.location.origin);
  const nav = (
    window as unknown as { spaNavigate?: (u: URL, voltar?: boolean) => unknown }
  ).spaNavigate;
  if (typeof nav === "function") void nav(url, false);
  else window.location.assign(url);
}

function uxTrecho(conteudo: string, termoNormalizado: string): string {
  const texto = conteudo.replace(/\s+/g, " ").trim();
  const posicao = uxNormalizar(texto).indexOf(termoNormalizado);
  if (posicao < 0) return texto.slice(0, 180);
  const inicio = Math.max(0, posicao - 60);
  const fim = Math.min(texto.length, posicao + termoNormalizado.length + 120);
  return `${inicio > 0 ? "…" : ""}${texto.slice(inicio, fim)}${fim < texto.length ? "…" : ""}`;
}

interface UxResultado {
  slug: string;
  titulo: string;
  trecho: string;
  pontos: number;
}

async function uxBuscarSemAcento(consulta: string): Promise<UxResultado[]> {
  const termos = uxNormalizar(consulta).split(/\s+/).filter(Boolean);
  if (termos.length === 0) return [];
  const indice = await uxIndice();
  const resultados: UxResultado[] = [];
  for (const [slug, pagina] of Object.entries(indice)) {
    const titulo = pagina.title ?? slug;
    const tituloNorm = uxNormalizar(titulo);
    const conteudoNorm = uxNormalizar(pagina.content ?? "");
    const tagsNorm = uxNormalizar((pagina.tags ?? []).join(" "));
    const tudo = `${tituloNorm} ${conteudoNorm} ${tagsNorm}`;
    if (!termos.every((termo) => tudo.includes(termo))) continue;
    let pontos = 0;
    for (const termo of termos) {
      if (tituloNorm.includes(termo)) pontos += 10;
      if (tagsNorm.includes(termo)) pontos += 3;
      if (conteudoNorm.includes(termo)) pontos += 1;
    }
    resultados.push({
      slug,
      titulo,
      trecho: uxTrecho(pagina.content ?? "", termos[0]),
      pontos,
    });
  }
  resultados.sort(
    (a, b) => b.pontos - a.pontos || a.titulo.localeCompare(b.titulo, "pt-BR"),
  );
  return resultados.slice(0, 8);
}

/* ------------------------------------------------------------------ */
/* Busca global                                                        */
/* ------------------------------------------------------------------ */

let uxBuscaInstalada = false;
let uxConsultaTratada = "";

async function uxTratarBusca() {
  const busca = document.querySelector(".search");
  if (!busca) return;
  const campo = busca.querySelector<HTMLInputElement>(
    ".search-bar, input[type='text']",
  );
  const resultados =
    busca.querySelector<HTMLElement>(".results-container") ??
    busca.querySelector<HTMLElement>("[role='listbox']");
  if (!campo || !resultados) return;
  const consulta = campo.value.trim();
  if (!consulta || consulta.startsWith("#")) return;
  const semResultado = resultados.querySelector(".result-card.no-match");
  const cartoes = resultados.querySelectorAll(".result-card:not(.no-match)");
  if (!semResultado && cartoes.length > 0) {
    // Pré-visualização do primeiro resultado sem depender de hover:
    // se o painel estiver vazio, fingimos o hover que o plugin escuta.
    const previa = busca.querySelector<HTMLElement>(".preview-container");
    if (previa && !previa.textContent?.trim()) {
      cartoes[0].dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    }
    return;
  }
  if (!semResultado || uxConsultaTratada === consulta) return;
  uxConsultaTratada = consulta;
  const achados = await uxBuscarSemAcento(consulta);
  // A consulta pode ter mudado enquanto buscávamos; o plugin já
  // redesenhou os resultados nesse caso e não devemos sobrescrever.
  if (campo.value.trim() !== consulta) return;
  if (achados.length === 0) {
    semResultado.classList.add("ux-traduzido");
    const titulo = semResultado.querySelector("h3") ?? semResultado;
    titulo.textContent = "Sem resultados.";
    semResultado.querySelectorAll("p").forEach((p) => p.remove());
    const dica = document.createElement("p");
    dica.className = "ux-sem-resultado-dica";
    dica.textContent = "Tente outro termo de busca, com ou sem acentos.";
    semResultado.appendChild(dica);
    // O texto da prévia vazia vive no CSS (custom.scss), condicionado
    // ao cartão sem resultado; aqui ele duplicava.
    return;
  }
  resultados.textContent = "";
  for (const achado of achados) {
    const cartao = document.createElement("button");
    cartao.type = "button";
    cartao.className = "result-card prompt-suggestion ux-resultado";
    cartao.id = achado.slug;
    const titulo = document.createElement("h3");
    titulo.textContent = achado.titulo;
    const trecho = document.createElement("p");
    trecho.className = "card-description";
    trecho.textContent = achado.trecho;
    cartao.append(titulo, trecho);
    cartao.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      uxNavegar(achado.slug);
    });
    resultados.appendChild(cartao);
  }
  const primeiro = resultados.querySelector(".result-card");
  if (primeiro) {
    primeiro.classList.add("focus");
    primeiro.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
  }
}

function uxAprimorarBusca() {
  if (uxBuscaInstalada) return;
  uxBuscaInstalada = true;
  let temporizador: ReturnType<typeof setTimeout> | null = null;
  const agendar = () => {
    if (temporizador) clearTimeout(temporizador);
    temporizador = setTimeout(() => void uxTratarBusca(), 30);
  };
  document.addEventListener("input", (ev) => {
    const alvo = ev.target as HTMLElement | null;
    if (alvo?.closest?.(".search")) {
      uxConsultaTratada = "";
      agendar();
    }
  });
  // O plugin cria o contêiner de resultados depois do nosso setup e o
  // redesenha a cada tecla: observamos o documento e tratamos quando
  // um cartão "sem resultado" aparece.
  new MutationObserver(() => {
    if (document.querySelector(".search .result-card.no-match")) agendar();
  }).observe(document.documentElement, { childList: true, subtree: true });
}

/* ------------------------------------------------------------------ */
/* Gráfico Global                                                      */
/* ------------------------------------------------------------------ */

const UX_LEGENDA_GRAFICO: Array<[string, string]> = [
  ["ux-legenda-atual", "Página atual"],
  ["ux-legenda-visitada", "Página visitada"],
  ["ux-legenda-tag", "Tag"],
  ["ux-legenda-demais", "Demais páginas"],
];

function uxAprimorarGrafico() {
  document
    .querySelectorAll<HTMLElement>(".global-graph-container, .graph-container")
    .forEach((container) => {
      try {
        const cfg = JSON.parse(container.dataset.cfg ?? "{}") as Record<
          string,
          unknown
        >;
        const global_ = container.classList.contains("global-graph-container");
        cfg.fontSize = global_ ? 0.85 : 0.7;
        cfg.opacityScale = global_ ? 3.2 : 2.2;
        container.dataset.cfg = JSON.stringify(cfg);
      } catch {
        // data-cfg ilegível: mantém o comportamento do plugin
      }
    });
  document
    .querySelectorAll<HTMLElement>(".global-graph-icon")
    .forEach((icone) => {
      icone.setAttribute("aria-label", "Gráfico Global");
      icone.setAttribute("title", "Gráfico Global");
    });

  document
    .querySelectorAll<HTMLElement>(".global-graph-outer")
    .forEach((modal) => {
      if (modal.hasAttribute("data-ux-grafico")) return;
      modal.setAttribute("data-ux-grafico", "");
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Gráfico Global");

      const fechar = document.createElement("button");
      fechar.type = "button";
      fechar.className = "ux-grafico-fechar";
      fechar.setAttribute("aria-label", "Fechar gráfico global");
      fechar.textContent = "×";
      fechar.addEventListener("click", () => modal.classList.remove("active"));
      modal.appendChild(fechar);

      const painel = document.createElement("div");
      painel.className = "ux-grafico-painel";
      // Cliques no painel não podem fechar o modal (o plugin fecha ao
      // clicar fora do contêiner do gráfico).
      painel.addEventListener("click", (ev) => ev.stopPropagation());
      painel.addEventListener("mousedown", (ev) => ev.stopPropagation());

      const rotulo = document.createElement("label");
      rotulo.className = "ux-grafico-rotulo";
      rotulo.textContent = "Buscar no gráfico";
      const campo = document.createElement("input");
      campo.type = "search";
      campo.className = "ux-grafico-busca";
      campo.placeholder = "Nome da página…";
      campo.setAttribute("aria-label", "Buscar página no gráfico global");
      rotulo.appendChild(campo);
      painel.appendChild(rotulo);

      const lista = document.createElement("ul");
      lista.className = "ux-grafico-resultados";
      painel.appendChild(lista);

      const legenda = document.createElement("ul");
      legenda.className = "ux-grafico-legenda";
      legenda.setAttribute("aria-label", "Legenda das cores dos nós");
      for (const [classe, texto] of UX_LEGENDA_GRAFICO) {
        const item = document.createElement("li");
        const ponto = document.createElement("span");
        ponto.className = `ux-legenda-ponto ${classe}`;
        ponto.setAttribute("aria-hidden", "true");
        item.append(ponto, document.createTextNode(texto));
        legenda.appendChild(item);
      }
      painel.appendChild(legenda);
      modal.appendChild(painel);

      let resultadosAtuais: UxResultado[] = [];
      const mostrar = async () => {
        const consulta = campo.value.trim();
        lista.textContent = "";
        resultadosAtuais = consulta ? await uxBuscarSemAcento(consulta) : [];
        if (campo.value.trim() !== consulta) return;
        if (consulta && resultadosAtuais.length === 0) {
          const item = document.createElement("li");
          item.className = "ux-grafico-vazio";
          item.textContent = "Nenhuma página encontrada.";
          lista.appendChild(item);
          return;
        }
        for (const resultado of resultadosAtuais) {
          const item = document.createElement("li");
          const botao = document.createElement("button");
          botao.type = "button";
          botao.className = "ux-grafico-resultado";
          botao.textContent = resultado.titulo;
          botao.addEventListener("click", () => {
            modal.classList.remove("active");
            uxNavegar(resultado.slug);
          });
          item.appendChild(botao);
          lista.appendChild(item);
        }
      };
      campo.addEventListener("input", () => void mostrar());
      campo.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && resultadosAtuais.length > 0) {
          ev.preventDefault();
          modal.classList.remove("active");
          uxNavegar(resultadosAtuais[0].slug);
        }
      });

      // Ao abrir, o foco vai para o botão de fechar (teclado); Escape e
      // clique fora continuam valendo pelo plugin, e reforçamos o Escape
      // aqui para fechar mesmo com o foco no campo de busca.
      const observador = new MutationObserver(() => {
        if (!modal.classList.contains("active")) return;
        fechar.focus();
        // Os rótulos só ganham opacidade num evento de zoom do plugin
        // (no zoom padrão eles ficam invisíveis). Um giro mínimo de
        // roda sobre o canvas dispara esse cálculo sem mudar o
        // enquadramento de forma perceptível.
        let tentativas = 0;
        const girar = setInterval(() => {
          tentativas++;
          const canvas = modal.querySelector("canvas");
          if (canvas) {
            const caixa = canvas.getBoundingClientRect();
            canvas.dispatchEvent(
              new WheelEvent("wheel", {
                deltaY: -10,
                clientX: caixa.left + caixa.width / 2,
                clientY: caixa.top + caixa.height / 2,
                bubbles: true,
                cancelable: true,
              }),
            );
            clearInterval(girar);
          } else if (tentativas > 20 || !modal.classList.contains("active")) {
            clearInterval(girar);
          }
        }, 250);
      });
      observador.observe(modal, {
        attributes: true,
        attributeFilter: ["class"],
      });
      modal.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") modal.classList.remove("active");
      });
    });
}

/* ------------------------------------------------------------------ */
/* Modo Leitor                                                         */
/* ------------------------------------------------------------------ */

function uxAprimorarModoLeitor() {
  document.querySelectorAll<HTMLElement>(".readermode").forEach((botao) => {
    // O tooltip vinha do <title> do SVG e ficava travado após o clique;
    // o nome acessível continua no aria-label do botão.
    botao.querySelectorAll("svg title").forEach((titulo) => titulo.remove());
    const sincronizar = () => {
      const ligado =
        document.documentElement.getAttribute("reader-mode") === "on";
      botao.setAttribute("aria-pressed", ligado ? "true" : "false");
      botao.setAttribute(
        "aria-label",
        ligado ? "Sair do modo leitor" : "Modo leitor",
      );
    };
    sincronizar();
    if (!botao.hasAttribute("data-ux-leitor")) {
      botao.setAttribute("data-ux-leitor", "");
      new MutationObserver(sincronizar).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["reader-mode"],
      });
    }
  });
}

/* ------------------------------------------------------------------ */
/* Filtros em páginas extensas                                         */
/* ------------------------------------------------------------------ */

interface UxItemFiltro {
  elementos: HTMLElement[];
  texto: string;
  categoria: string;
  slugSessao?: string;
  grupo?: HTMLElement | null;
}

/* Personagens de cada sessão (#669), lidos do índice de conteúdo:
 * a linha "Personagens: Nome (Jogador), ..." e a caixa "Personagens
 * citados nesta sessão" (NPCs que tiveram cena / NPCs apenas citados /
 * personagens de jogador citados). Participante = jogador na linha
 * Personagens ou NPC que teve cena; citado = apenas mencionado.
 * Variantes de grafia do mesmo nome seguem opções distintas, fiéis ao
 * que está escrito nos episódios. */
interface UxPersonagensSessao {
  jogadoresParticipantes: Set<string>;
  jogadoresCitados: Set<string>;
  npcsParticipantes: Set<string>;
  npcsCitados: Set<string>;
}

interface UxOpcaoPersonagem {
  valor: string;
  rotulo: string;
}

function uxListaNomes(linha: string | undefined): string[] {
  if (!linha) return [];
  return linha
    .split(",")
    .map((nome) => nome.trim().replace(/\.$/, ""))
    .filter((nome) => nome && uxNormalizar(nome) !== "nenhum");
}

async function uxPersonagensDasSessoes(): Promise<{
  porSessao: Map<string, UxPersonagensSessao>;
  jogadores: UxOpcaoPersonagem[];
  npcs: UxOpcaoPersonagem[];
}> {
  const indice = await uxIndice();
  const porSessao = new Map<string, UxPersonagensSessao>();
  const rotuloJogador = new Map<string, Map<string, number>>();
  const rotuloNpc = new Map<string, Map<string, number>>();
  const jogadorDoPersonagem = new Map<string, string>();
  const contar = (
    mapa: Map<string, Map<string, number>>,
    chave: string,
    rotulo: string,
  ) => {
    if (!mapa.has(chave)) mapa.set(chave, new Map());
    const contagens = mapa.get(chave)!;
    contagens.set(rotulo, (contagens.get(rotulo) ?? 0) + 1);
  };
  const episodios = Object.entries(indice).filter(([slug]) =>
    /^sessoes\/[12]a-temporada\/s0[12]e\d+$/.test(slug),
  );
  // Primeira passada: jogadores participantes, para mapear o nome do
  // personagem (como aparece na lista de citados) ao jogador.
  for (const [slug, pagina] of episodios) {
    const conteudo = pagina.content ?? "";
    const linha = conteudo.match(/Personagens:\s*([^\n]+)/)?.[1];
    const dados: UxPersonagensSessao = {
      jogadoresParticipantes: new Set(),
      jogadoresCitados: new Set(),
      npcsParticipantes: new Set(),
      npcsCitados: new Set(),
    };
    for (const entrada of uxListaNomes(linha)) {
      const partes = entrada.match(/^(.+?)\s*\(([^)]+)\)$/);
      const personagem = (partes?.[1] ?? entrada).trim();
      const jogador = (partes?.[2] ?? personagem).trim();
      const chave = uxNormalizar(jogador);
      dados.jogadoresParticipantes.add(chave);
      contar(rotuloJogador, chave, `${personagem} (${jogador})`);
      for (const apelido of personagem.split("/")) {
        jogadorDoPersonagem.set(
          uxNormalizar(apelido.trim().split(/\s+/)[0]),
          chave,
        );
      }
    }
    porSessao.set(slug, dados);
  }
  // Segunda passada: citados e NPCs.
  for (const [slug, pagina] of episodios) {
    const conteudo = pagina.content ?? "";
    const dados = porSessao.get(slug)!;
    const cena = conteudo.match(/NPCs que tiveram cena:\s*([^\n]+)/)?.[1];
    const citados = conteudo.match(/NPCs apenas citados:\s*([^\n]+)/)?.[1];
    const pjCitados = conteudo.match(
      /Personagens de jogador que não participaram mas foram citados:\s*([^\n]+)/,
    )?.[1];
    for (const nome of uxListaNomes(cena)) {
      const chave = uxNormalizar(nome);
      dados.npcsParticipantes.add(chave);
      contar(rotuloNpc, chave, nome);
    }
    for (const nome of uxListaNomes(citados)) {
      const chave = uxNormalizar(nome);
      dados.npcsCitados.add(chave);
      contar(rotuloNpc, chave, nome);
    }
    for (const nome of uxListaNomes(pjCitados)) {
      const chave =
        jogadorDoPersonagem.get(uxNormalizar(nome.split(/\s+/)[0])) ??
        uxNormalizar(nome);
      dados.jogadoresCitados.add(chave);
    }
  }
  const opcoes = (
    mapa: Map<string, Map<string, number>>,
    prefixo: string,
  ): UxOpcaoPersonagem[] =>
    [...mapa.entries()]
      .map(([chave, contagens]) => ({
        valor: `${prefixo}:${chave}`,
        rotulo: [...contagens.entries()].sort(
          (a, b) => b[1] - a[1] || a[0].length - b[0].length,
        )[0][0],
      }))
      .sort((a, b) => a.rotulo.localeCompare(b.rotulo, "pt-BR"));
  return {
    porSessao,
    jogadores: opcoes(rotuloJogador, "jogador"),
    npcs: opcoes(rotuloNpc, "npc"),
  };
}

const UX_PAGINAS_COM_FILTRO: Record<string, string> = {
  glossario: "glossario",
  "glossario/index": "glossario",
  sessoes: "sessoes/index",
  "sessoes/index": "sessoes/index",
  "sistemas/defeitos/lista-de-desvantagens":
    "sistemas/defeitos/lista-de-desvantagens",
  "sistemas/resolucao-de-cenas/combate":
    "sistemas/resolucao-de-cenas/combate",
  "sistemas/resolucao-de-cenas/armas": "sistemas/resolucao-de-cenas/armas",
  "sistemas/resolucao-de-cenas/intriga":
    "sistemas/resolucao-de-cenas/intriga",
};

function uxSlugPagina(): string {
  const doBody = document.body?.dataset.slug ?? "";
  if (UX_PAGINAS_COM_FILTRO[doBody]) return UX_PAGINAS_COM_FILTRO[doBody];
  const caminho = window.location.pathname.replace(/^\/+|\/+$/g, "");
  return UX_PAGINAS_COM_FILTRO[caminho] ?? doBody;
}

function uxColetarItens(artigo: HTMLElement, slug: string): UxItemFiltro[] {
  const itens: UxItemFiltro[] = [];
  if (slug === "sessoes/index") {
    artigo.querySelectorAll<HTMLElement>("table tbody tr").forEach((linha) => {
      const texto = linha.textContent ?? "";
      const temporada = texto.match(/S0([12])E/i);
      const href = linha.querySelector("a")?.getAttribute("href") ?? "";
      const slugSessao = href
        .replace(/^\/+|\/+$/g, "")
        .match(/sessoes\/[12]a-temporada\/s0[12]e\d+/)?.[0];
      itens.push({
        elementos: [linha],
        texto,
        categoria: temporada ? `Temporada ${temporada[1]}` : "Outras",
        slugSessao,
      });
    });
    return itens;
  }
  let categoria = "";
  if (slug === "glossario") {
    artigo.querySelectorAll<HTMLElement>("h2, ul, ol").forEach((el) => {
      if (el.tagName === "H2") {
        categoria = (el.textContent ?? "").trim();
        return;
      }
      if (
        categoria === "Navegação" ||
        el.closest("li") ||
        el.closest(".callout")
      )
        return;
      el.querySelectorAll<HTMLElement>(":scope > li").forEach((item) => {
        itens.push({
          elementos: [item],
          texto: item.textContent ?? "",
          categoria,
        });
      });
    });
    return itens;
  }
  // Lista de Desvantagens, Combate, Armas e Intriga (#699/#704): cada h3 é um item, com os irmãos seguintes
  // até o próximo h2/h3.
  artigo.querySelectorAll<HTMLElement>("h2, h3").forEach((el) => {
    if (el.tagName === "H2") {
      categoria = (el.textContent ?? "").trim();
      return;
    }
    const grupo = el.closest(".callout");
    const tituloGrupo = grupo
      ?.querySelector(".callout-title-inner, .callout-title")
      ?.textContent?.trim();
    const elementos = [el];
    let texto = el.textContent ?? "";
    let seguinte = el.nextElementSibling as HTMLElement | null;
    while (seguinte && !["H2", "H3"].includes(seguinte.tagName)) {
      elementos.push(seguinte);
      texto += ` ${seguinte.textContent ?? ""}`;
      seguinte = seguinte.nextElementSibling as HTMLElement | null;
    }
    itens.push({
      elementos,
      texto,
      categoria: tituloGrupo || categoria,
      grupo: grupo as HTMLElement | null,
    });
  });
  return itens;
}

function uxAprimorarFiltroPagina() {
  const slug = uxSlugPagina();
  if (!Object.values(UX_PAGINAS_COM_FILTRO).includes(slug)) return;
  const artigo = document.querySelector<HTMLElement>("article");
  if (!artigo || artigo.querySelector(".ux-filtro")) return;
  const itens = uxColetarItens(artigo, slug);
  if (itens.length === 0) return;
  const categorias = [
    ...new Set(itens.map((item) => item.categoria).filter(Boolean)),
  ];

  const barra = document.createElement("div");
  barra.className = "ux-filtro";
  barra.setAttribute("role", "search");

  const rotuloBusca = document.createElement("label");
  rotuloBusca.className = "ux-filtro-rotulo";
  rotuloBusca.textContent =
    slug === "sessoes/index" ? "Filtrar sessões" : "Filtrar nesta página";
  const campo = document.createElement("input");
  campo.type = "search";
  campo.className = "ux-filtro-busca";
  campo.placeholder = "Buscar (com ou sem acentos)…";
  rotuloBusca.appendChild(campo);

  const rotuloCategoria = document.createElement("label");
  rotuloCategoria.className = "ux-filtro-rotulo";
  rotuloCategoria.textContent =
    slug === "sessoes/index" ? "Temporada" : "Categoria";
  const seletor = document.createElement("select");
  seletor.className = "ux-filtro-categoria";
  const todas = document.createElement("option");
  todas.value = "";
  todas.textContent =
    slug === "sessoes/index" ? "Todas as temporadas" : "Todas as categorias";
  seletor.appendChild(todas);
  for (const categoria of categorias) {
    const opcao = document.createElement("option");
    opcao.value = categoria;
    opcao.textContent = categoria;
    seletor.appendChild(opcao);
  }
  rotuloCategoria.appendChild(seletor);

  // Sessões (#669): personagem (jogador ou NPC) + papel
  // (participante ou citado), combináveis com busca e temporada.
  const ehSessoes = slug === "sessoes/index";
  const rotuloPersonagem = document.createElement("label");
  rotuloPersonagem.className = "ux-filtro-rotulo";
  rotuloPersonagem.textContent = "Personagem";
  const seletorPersonagem = document.createElement("select");
  seletorPersonagem.className = "ux-filtro-categoria ux-filtro-personagem";
  const todosPersonagens = document.createElement("option");
  todosPersonagens.value = "";
  todosPersonagens.textContent = "Carregando personagens…";
  seletorPersonagem.appendChild(todosPersonagens);
  seletorPersonagem.disabled = true;
  rotuloPersonagem.appendChild(seletorPersonagem);

  const rotuloPapel = document.createElement("label");
  rotuloPapel.className = "ux-filtro-rotulo";
  rotuloPapel.textContent = "Papel";
  const seletorPapel = document.createElement("select");
  seletorPapel.className = "ux-filtro-categoria ux-filtro-papel";
  for (const [valor, rotulo] of [
    ["", "Participante ou citado"],
    ["participante", "Participante"],
    ["citado", "Apenas citado"],
  ]) {
    const opcao = document.createElement("option");
    opcao.value = valor;
    opcao.textContent = rotulo;
    seletorPapel.appendChild(opcao);
  }
  seletorPapel.disabled = true;
  rotuloPapel.appendChild(seletorPapel);

  let personagensPorSessao: Map<string, UxPersonagensSessao> | null = null;

  const limpar = document.createElement("button");
  limpar.type = "button";
  limpar.className = "ux-filtro-limpar";
  limpar.textContent = "Limpar";

  const contagem = document.createElement("p");
  contagem.className = "ux-filtro-contagem";
  contagem.setAttribute("aria-live", "polite");

  const vazio = document.createElement("p");
  vazio.className = "ux-filtro-vazio";
  vazio.textContent =
    "Nenhum item corresponde ao filtro. Limpe a busca ou escolha outra categoria.";
  vazio.hidden = true;

  if (ehSessoes)
    barra.append(
      rotuloBusca,
      rotuloCategoria,
      rotuloPersonagem,
      rotuloPapel,
      limpar,
      contagem,
    );
  else barra.append(rotuloBusca, rotuloCategoria, limpar, contagem);
  // Barra no topo do conteúdo, fora de grupo azul (#742: inserida
  // antes do primeiro h2, que pode morar dentro do primeiro grupo,
  // ela sumia junto quando nenhum item do grupo casava).
  const raizBarra =
    artigo.querySelector<HTMLElement>(".markdown-preview-view") ?? artigo;
  raizBarra.prepend(barra);
  barra.after(vazio);

  // Cabeçalhos de categoria somem quando nenhum item deles aparece
  // (e a seção de navegação do Glossário some durante a filtragem).
  const cabecalhos = Array.from(artigo.querySelectorAll<HTMLElement>("h2"));

  // Páginas de itens h3 (#717): grupo azul sem item visível some inteiro e
  // conteúdo órfão (antes do primeiro h3, fora de qualquer item) também,
  // senão o filtro conta certo mas a página continua cheia do que não casa.
  const ehPaginaH3 = !ehSessoes && slug !== "glossario";
  // Todos os callouts, inclusive os sem h3 (ex.: Fórmula de Dano no
  // Combate), senão caixa sem item nenhum nunca some.
  const grupos = ehPaginaH3
    ? Array.from(artigo.querySelectorAll<HTMLElement>(".callout"))
    : [];
  const elementosDeItens = new Set(itens.flatMap((item) => item.elementos));
  const orfaos: HTMLElement[] = [];
  if (ehPaginaH3) {
    // O filho direto do <article> é o contêiner único do markdown;
    // órfão é filho dele, nunca o contêiner (#742: esconder o
    // contêiner apagava a página inteira, filtro incluído).
    const raizConteudo =
      artigo.querySelector<HTMLElement>(".markdown-preview-view") ?? artigo;
    const candidatos = [
      ...Array.from(raizConteudo.children),
      ...Array.from(
        artigo.querySelectorAll<HTMLElement>(".callout-content"),
      ).flatMap((conteudo) => Array.from(conteudo.children)),
    ] as HTMLElement[];
    for (const el of candidatos) {
      if (
        el.hidden ||
        elementosDeItens.has(el) ||
        el.tagName === "H2" ||
        el.classList.contains("callout") ||
        el.classList.contains("ux-filtro") ||
        el.classList.contains("ux-filtro-vazio") ||
        el.contains(barra)
      )
        continue;
      orfaos.push(el);
    }
  }

  const aplicar = () => {
    const termo = uxNormalizar(campo.value.trim());
    const categoria = seletor.value;
    const personagem = ehSessoes ? seletorPersonagem.value : "";
    const papel = ehSessoes ? seletorPapel.value : "";
    let visiveis = 0;
    const categoriasVisiveis = new Set<string>();
    for (const item of itens) {
      let mostrarPersonagem = true;
      if (personagem) {
        const [tipo, chave] = personagem.split(/:(.*)/s).filter(Boolean);
        const dados = item.slugSessao
          ? personagensPorSessao?.get(item.slugSessao)
          : undefined;
        if (!dados) mostrarPersonagem = false;
        else if (tipo === "jogador") {
          mostrarPersonagem =
            papel === "participante"
              ? dados.jogadoresParticipantes.has(chave)
              : papel === "citado"
                ? dados.jogadoresCitados.has(chave)
                : dados.jogadoresParticipantes.has(chave) ||
                  dados.jogadoresCitados.has(chave);
        } else {
          mostrarPersonagem =
            papel === "participante"
              ? dados.npcsParticipantes.has(chave)
              : papel === "citado"
                ? dados.npcsCitados.has(chave)
                : dados.npcsParticipantes.has(chave) ||
                  dados.npcsCitados.has(chave);
        }
      }
      const mostrar =
        mostrarPersonagem &&
        (!categoria || item.categoria === categoria) &&
        (!termo ||
          uxNormalizar(`${item.texto} ${item.categoria}`).includes(termo));
      item.elementos.forEach((el) => {
        el.hidden = !mostrar;
      });
      if (mostrar) {
        visiveis++;
        categoriasVisiveis.add(item.categoria);
      }
    }
    const filtrando = Boolean(termo || categoria || personagem);
    // Combate (#699): etapas recolhidas em grupo azul abrem durante a
    // filtragem, senão o item achado fica escondido dentro do grupo.
    if (filtrando) {
      artigo
        .querySelectorAll<HTMLElement>(".callout.is-collapsible.is-collapsed")
        .forEach((grupo) => grupo.classList.remove("is-collapsed"));
    }
    for (const grupo of grupos) {
      grupo.hidden =
        filtrando &&
        !grupo.contains(barra) &&
        !itens.some(
          (item) =>
            !item.elementos[0].hidden && grupo.contains(item.elementos[0]),
        );
    }
    for (const orfao of orfaos) {
      orfao.hidden = filtrando;
    }
    for (const cabecalho of cabecalhos) {
      const nome = (cabecalho.textContent ?? "").trim();
      cabecalho.hidden = filtrando && !categoriasVisiveis.has(nome);
      // A lista logo após um cabeçalho escondido também some, para não
      // sobrar caixa vazia (ex.: Navegação do Glossário).
      const seguinte = cabecalho.nextElementSibling as HTMLElement | null;
      if (
        seguinte &&
        (seguinte.tagName === "UL" || seguinte.tagName === "OL")
      ) {
        seguinte.hidden = cabecalho.hidden;
      }
    }
    // Tabela sem nenhuma linha visível some inteira (cabeçalho órfão, #462).
    artigo.querySelectorAll<HTMLElement>("table").forEach((tabela) => {
      const linhas = tabela.querySelectorAll<HTMLElement>("tbody tr");
      if (linhas.length === 0) return;
      const algumaVisivel = Array.from(linhas).some((linha) => !linha.hidden);
      const contenedor =
        tabela.closest<HTMLElement>(".table-container") ?? tabela;
      // #717: tabela dentro de item escondido pelo filtro continua
      // escondida; esta lógica só esconde tabela sem linha visível e só
      // restaura a que ela mesma escondeu (marcada), nunca desfaz o
      // hidden posto pelo item.
      if (!algumaVisivel) {
        contenedor.hidden = true;
        contenedor.dataset.uxOcultaPelaTabela = "1";
      } else if (contenedor.dataset.uxOcultaPelaTabela) {
        contenedor.hidden = false;
        delete contenedor.dataset.uxOcultaPelaTabela;
      }
    });
    contagem.textContent = `${visiveis} de ${itens.length} itens`;
    vazio.hidden = visiveis > 0;
  };

  campo.addEventListener("input", aplicar);
  seletor.addEventListener("change", aplicar);
  seletorPersonagem.addEventListener("change", aplicar);
  seletorPapel.addEventListener("change", aplicar);
  limpar.addEventListener("click", () => {
    campo.value = "";
    seletor.value = "";
    seletorPersonagem.value = "";
    seletorPapel.value = "";
    aplicar();
    campo.focus();
  });
  aplicar();
  if (ehSessoes) {
    void uxPersonagensDasSessoes().then(({ porSessao, jogadores, npcs }) => {
      personagensPorSessao = porSessao;
      todosPersonagens.textContent = "Todos os personagens";
      for (const [rotuloGrupo, opcoes] of [
        ["Jogadores", jogadores],
        ["NPCs", npcs],
      ] as const) {
        const grupo = document.createElement("optgroup");
        grupo.label = rotuloGrupo;
        for (const opcao of opcoes) {
          const elemento = document.createElement("option");
          elemento.value = opcao.valor;
          elemento.textContent = opcao.rotulo;
          grupo.appendChild(elemento);
        }
        seletorPersonagem.appendChild(grupo);
      }
      seletorPersonagem.disabled = false;
      seletorPapel.disabled = false;
      aplicar();
    });
  }

}

/* ------------------------------------------------------------------ */

/* Breadcrumb do plugin externo vem com "Home" em inglês (#463);
   traduzimos o rótulo e o nome acessível sem tocar nos links. */
function uxTraduzirListagemPasta() {
  document.querySelectorAll<HTMLElement>(".page-listing > p").forEach((p) => {
    p.textContent = (p.textContent ?? "")
      .replace(/\bitems neste arquivo\b/g, "itens nesta pasta")
      .replace(/\bitem neste arquivo\b/g, "item nesta pasta");
  });
}

function uxTraduzirBreadcrumb() {
  document
    .querySelectorAll<HTMLElement>(".breadcrumb-container")
    .forEach((nav) => {
      nav.setAttribute("aria-label", "Trilha de navegação");
      nav
        .querySelectorAll<HTMLAnchorElement>(".breadcrumb-element a")
        .forEach((link) => {
          if ((link.textContent ?? "").trim() === "Home")
            link.textContent = "Início";
        });
    });
}

/* Prévia da busca e popover clonam HTML de outra página: sem limpar,
   o clone duplica IDs do documento (ex.: campos do Solicitar ajuste,
   #462) e injeta componentes interativos mortos na prévia. */
function uxLimparClones() {
  document
    .querySelectorAll<HTMLElement>(".preview-container, .popover-inner")
    .forEach((clone) => {
      clone
        .querySelectorAll(".solicitar-ajuste, .ui-sounds, .ux-filtro, dialog")
        .forEach((el) => el.remove());
      clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    });
}

/* Página de pasta com lista manual no artigo não precisa também da
   listagem automática do FolderPage (duplicação, #463). */
function uxOcultarListagemDuplicada() {
  const artigo = document.querySelector<HTMLElement>("article");
  const listagem = document.querySelector<HTMLElement>(".page-listing");
  if (!artigo || !listagem) return;
  const linksManuais = artigo.querySelectorAll(
    "ul a.internal, ol a.internal",
  ).length;
  if (linksManuais >= 3) listagem.hidden = true;
}

function uxConfigurar() {
  for (const etapa of [
    uxAprimorarBusca,
    uxAprimorarGrafico,
    uxAprimorarModoLeitor,
    uxAprimorarFiltroPagina,
    uxTraduzirBreadcrumb,
    uxTraduzirListagemPasta,
    uxLimparClones,
    uxOcultarListagemDuplicada,
  ]) {
    try {
      etapa();
    } catch {
      // uma etapa quebrada não pode impedir as demais
    }
  }
}

new MutationObserver(() => {
  uxLimparClones();
  uxTraduzirBreadcrumb();
}).observe(document.documentElement, { childList: true, subtree: true });

document.addEventListener("nav", () => {
  uxConfigurar();
  setTimeout(uxConfigurar, 350);
  setTimeout(uxConfigurar, 1200);
});
uxConfigurar();
setTimeout(uxConfigurar, 350);
setTimeout(uxConfigurar, 1200);


// Site em on sempre em aba nova (regra do Roque, 21/12/2026): link para
// /em-on/ nunca navega na mesma aba, nem pela navegação interna (SPA).
document.addEventListener(
  "click",
  (evento) => {
    const alvo = evento.target as HTMLElement | null
    const link = alvo?.closest?.("a[href]") as HTMLAnchorElement | null
    if (!link) return
    let url: URL
    try {
      url = new URL(link.href, window.location.href)
    } catch {
      return
    }
    if (url.origin !== window.location.origin) return
    if (!url.pathname.startsWith("/em-on/")) return
    evento.preventDefault()
    evento.stopPropagation()
    window.open(url.href, "_blank", "noopener")
  },
  true,
)

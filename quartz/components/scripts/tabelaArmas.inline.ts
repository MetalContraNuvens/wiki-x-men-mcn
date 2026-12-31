/** Tabela dinâmica de Armas (#699). */
type Arma = {
  nome: string;
  v: number;
  a: number;
  specs: string[];
  design: string;
};
const ARMAS: Arma[] = [
  { nome: "Punho", v: 0, a: 0, specs: ["Contusão"], design: "Natural" },
  { nome: "Cassetete", v: 0, a: 1, specs: ["Contusão"], design: "" },
  { nome: "Bastão", v: 0, a: 2, specs: ["Contusão"], design: "Def, Haste" },
  { nome: "Nunchaku", v: 0, a: 1, specs: ["Contusão"], design: "Maleável" },
  { nome: "Corrente", v: 2, a: 3, specs: ["Contusão"], design: "Maleável" },
  { nome: "Chicote", v: 0, a: 3, specs: ["Contusão"], design: "Maleável" },
  { nome: "Martelo", v: 0, a: 0, specs: ["Contusão"], design: "Denso" },
  { nome: "Marreta", v: 2, a: 1, specs: ["Contusão"], design: "Denso" },
  { nome: "Escudo", v: 1, a: 0, specs: ["Contusão"], design: "Def" },
  {
    nome: "Faca",
    v: 0,
    a: 0,
    specs: ["Corte", "Perfuração", "Arremesso"],
    design: "Ocultável",
  },
  {
    nome: "Garra",
    v: 0,
    a: 0,
    specs: ["Corte", "Perfuração"],
    design: "Natural",
  },
  {
    nome: "Chakram",
    v: 0,
    a: 0,
    specs: ["Corte", "Arremesso"],
    design: "Retorno",
  },
  { nome: "Kama", v: 0, a: 1, specs: ["Corte"], design: "Derrubar" },
  { nome: "Machadinha", v: 0, a: 0, specs: ["Corte", "Arremesso"], design: "" },
  { nome: "Machado", v: 2, a: 1, specs: ["Corte"], design: "" },
  { nome: "Sabre", v: 0, a: 1, specs: ["Corte"], design: "Acuidade" },
  {
    nome: "Wakizashi",
    v: 0,
    a: 1,
    specs: ["Corte", "Perfuração"],
    design: "Acuidade",
  },
  { nome: "Espada", v: 1, a: 1, specs: ["Corte", "Perfuração"], design: "" },
  {
    nome: "Katana",
    v: 0,
    a: 1,
    specs: ["Corte", "Perfuração"],
    design: "Acuidade",
  },
  {
    nome: "Tridente",
    v: 3,
    a: 2,
    specs: ["Perfuração", "Arremesso"],
    design: "Desarmar, Haste",
  },
  { nome: "Soco inglês", v: 0, a: 0, specs: ["Contusão"], design: "Mão livre" },
  { nome: "Manopla", v: 1, a: 0, specs: ["Contusão"], design: "Mão livre" },
  { nome: "Tonfa", v: 0, a: 1, specs: ["Contusão"], design: "Def" },
  { nome: "Pé de cabra", v: 1, a: 1, specs: ["Contusão"], design: "Denso" },
  {
    nome: "Estilete",
    v: 0,
    a: 0,
    specs: ["Perfuração", "Corte"],
    design: "Ocultável",
  },
  { nome: "Sai", v: 0, a: 0, specs: ["Perfuração"], design: "Desarmar, Def" },
  {
    nome: "Lança curta",
    v: 1,
    a: 2,
    specs: ["Perfuração", "Arremesso"],
    design: "Haste",
  },
  { nome: "Foice curta", v: 0, a: 1, specs: ["Corte"], design: "Derrubar" },
  { nome: "Shuriken", v: 0, a: 0, specs: ["Arremesso"], design: "Ocultável" },
  { nome: "Motosserra", v: 3, a: 1, specs: ["Corte"], design: "Denso" },
  {
    nome: "Leque de guerra",
    v: 0,
    a: 0,
    specs: ["Contusão"],
    design: "Def, Ocultável",
  },
];
const BASE: Record<
  string,
  {
    dna: number;
    cru: number;
    cri: number;
    pen: number;
    estV: number;
    t: number;
  }
> = {
  Contusão: { dna: 2, cru: 2, cri: 0, pen: 0, estV: 6, t: 0 },
  Perfuração: { dna: 3, cru: 0, cri: 6, pen: 12, estV: 3, t: 0 },
  Corte: { dna: 3, cru: -2, cri: 4, pen: 9, estV: 3, t: 0 },
  Arremesso: { dna: 3, cru: 2, cri: 6, pen: 6, estV: 0, t: 1 },
};
function categoriaMaos(arma: Arma): number {
  const a = arma.design.includes("Maleável") ? 0 : arma.a;
  if (arma.v === 0 && a === 0) return 1;
  if (a >= 2 || arma.v + a >= 3) return 2;
  return 1.5;
}
function calcular(arma: Arma, spec: string, q: number, maosSel: number) {
  const categoria = categoriaMaos(arma);
  const maos = categoria === 1.5 ? maosSel : categoria;
  const b = BASE[spec];
  const e = Math.max(1, arma.specs.filter((x) => x !== "Arremesso").length);
  let t = Math.max(0, e - 1 + b.t - (arma.v + arma.a === 0 ? 1 : 0));
  if (arma.specs.length === 1 && arma.specs[0] === "Arremesso") {
    t = Math.max(1, t);
  }
  const tExibido =
    t +
    (arma.design.includes("Maleável") ? 2 : 0) +
    (arma.design.includes("Exótica") ? 1 : 0);
  const vEf = arma.v + (arma.design.includes("Denso") ? 1 : 0);
  return {
    vFinal: Math.max(0, arma.v + (1 - q)),
    t: tExibido,
    maos: categoria,
    dna: b.dna + t + (q - 1) + (maos === 2 ? 2 : 0),
    cru:
      (b.cru + (2 * vEf - 2) + 2 * arma.a) /
      (arma.design.includes("Maleável") ? 2 : 1),
    cri: b.cri + 3 * t,
    pen: (b.pen * (q + 2)) / 3,
    est: spec === "Arremesso" ? 0 : (b.estV * vEf * (q + 1)) / 3,
    rap: 1 - arma.v - (arma.a >= 2 ? 1 : 0),
  };
}
const MANOBRAS: Record<string, string> = {
  Derrubar: "derrubar",
  Desarmar: "desarmar",
};
const designHtml = (d: string) =>
  !d
    ? ""
    : d
        .split(", ")
        .map((parte) => {
          const manobra = MANOBRAS[parte];
          if (manobra) return `<a href="../combate#${manobra}">${parte}</a>`;
          return `<a href="#design-especial">${parte}</a>`;
        })
        .join(", ");
const sinal = (n: number) => (n > 0 ? `+${n}` : `${n}`);
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function setupTabelaArmas() {
  const raiz = document.querySelector<HTMLElement>("[data-tabela-armas]");
  if (!raiz || raiz.dataset.tabelaArmasPronta) return;
  raiz.dataset.tabelaArmasPronta = "1";
  const estado = {
    q: 1,
    maos: 2,
    filtroMaos: "",
    busca: "",
    spec: "",
    ordem: "",
    specs: new Map<string, string>(),
  };
  ARMAS.forEach((a) => estado.specs.set(a.nome, a.specs[0]));

  const controles = document.createElement("div");
  controles.className = "ux-filtro tabela-armas-controles";
  controles.innerHTML = `
    <label class="ux-filtro-rotulo">Buscar arma
      <input type="search" class="ux-filtro-busca" data-ta-busca placeholder="Ex.: faca"></label>
    <label class="ux-filtro-rotulo">Especialidade
      <select class="ux-filtro-categoria" data-ta-spec>
        <option value="">Todas</option><option>Contusão</option><option>Corte</option>
        <option>Perfuração</option><option>Arremesso</option>
      </select></label>
    <label class="ux-filtro-rotulo">Ordenar por
      <select class="ux-filtro-categoria" data-ta-ordem>
        <option value="">Ordem da lista</option><option value="nome">Arma (A–Z)</option>
        <option value="v">Volume (maior)</option><option value="a">Alcance (maior)</option>
        <option value="t">Treinamento (maior)</option><option value="dna">DnA (maior)</option>
        <option value="cru">Cruel (maior)</option><option value="cri">Crítico (maior)</option>
        <option value="pen">Penetrante (maior)</option><option value="est">Estilhaçador (maior)</option>
        <option value="rap">Rápido (maior)</option><option value="design">Design (A–Z)</option>
      </select></label>
    <label class="ux-filtro-rotulo tabela-armas-qualidade">Qualidade (todas as armas)
      <select class="ux-filtro-categoria" data-ta-qualidade>
        <option value="0">Improvisada</option><option value="1" selected>Comum</option>
        <option value="2">Superior</option><option value="3">Extraordinária</option>
      </select></label>
    <label class="ux-filtro-rotulo">Empunhadura
      <select class="ux-filtro-categoria" data-ta-maos>
        <option value="2" selected>2 mãos nas de 1,5</option><option value="1">1 mão nas de 1,5</option>
      </select></label>
    <label class="ux-filtro-rotulo">Filtro de mãos
      <select class="ux-filtro-categoria" data-ta-filtro-maos>
        <option value="">Todas</option><option value="1">Só 1 mão</option>
        <option value="1.5">Só 1,5 mãos</option><option value="2">Só 2 mãos</option>
      </select></label>
    <button type="button" class="ux-filtro-limpar" data-ta-limpar>Limpar filtros</button>`;
  const tabela = document.createElement("table");
  tabela.className = "tabela-armas";
  tabela.innerHTML = `<thead><tr><th>Arma</th><th>Ataque</th><th>V/A/T</th><th>DnA</th><th>Cru</th><th>Crí</th><th>Pen</th><th>Est</th><th>Rap</th><th>Mãos</th><th>Design</th></tr></thead><tbody></tbody>`;
  const contagem = document.createElement("p");
  contagem.className = "ux-filtro-contagem";
  contagem.setAttribute("aria-live", "polite");
  raiz.replaceChildren(controles, tabela, contagem);
  const corpo = tabela.querySelector("tbody")!;

  const render = () => {
    let linhas = ARMAS.filter(
      (a) =>
        (!estado.busca || norm(a.nome).includes(norm(estado.busca))) &&
        (!estado.spec || a.specs.includes(estado.spec)) &&
        (!estado.filtroMaos ||
          categoriaMaos(a) === Number(estado.filtroMaos)),
    ).map((a) => {
      const spec =
        estado.spec && a.specs.includes(estado.spec)
          ? estado.spec
          : estado.specs.get(a.nome)!;
      return { a, spec, v: calcular(a, spec, estado.q, estado.maos) };
    });
    if (estado.ordem) {
      const chave = estado.ordem;
      const valor = (l: (typeof linhas)[number]): number | string =>
        chave === "nome"
          ? l.a.nome
          : chave === "design"
            ? l.a.design || "￿"
            : chave === "v"
              ? l.v.vFinal
              : chave === "a"
                ? l.a.a
                : l.v[
                    chave as "t" | "dna" | "cru" | "cri" | "pen" | "est" | "rap"
                  ];
      linhas.sort((x, y) => {
        const vx = valor(x),
          vy = valor(y);
        return (
          (typeof vx === "string"
            ? vx.localeCompare(vy as string, "pt-BR")
            : (vy as number) - vx) || x.a.nome.localeCompare(y.a.nome, "pt-BR")
        );
      });
    }
    corpo.replaceChildren(
      ...linhas.map(({ a, spec, v }) => {
        const tr = document.createElement("tr");
        const seletor =
          a.specs.length > 1
            ? `<select class="tabela-armas-spec" data-arma="${a.nome}" aria-label="Especialidade de ${a.nome}">${a.specs
                .map(
                  (s) =>
                    `<option${s === spec ? " selected" : ""}>${s}</option>`,
                )
                .join("")}</select>`
            : spec;
        tr.innerHTML = `<td><strong>${a.nome}</strong></td><td>${seletor}</td>
          <td>V${v.vFinal}/A${a.a}/T${v.t}</td><td>${v.dna}</td><td>${sinal(v.cru)}</td><td>${sinal(v.cri)}</td>
          <td>${sinal(v.pen)}</td><td>${sinal(v.est)}</td><td>${sinal(v.rap)}</td><td>${String(v.maos).replace(".", ",")}</td><td>${designHtml(a.design)}</td>`;
        return tr;
      }),
    );
    contagem.textContent = `${linhas.length} de ${ARMAS.length} armas`;
    corpo
      .querySelectorAll<HTMLSelectElement>(".tabela-armas-spec")
      .forEach((sel) => {
        sel.onchange = () => {
          estado.specs.set(sel.dataset.arma!, sel.value);
          render();
        };
      });
  };
  controles.querySelector<HTMLSelectElement>("[data-ta-qualidade]")!.onchange =
    (ev) => {
      estado.q = Number((ev.target as HTMLSelectElement).value);
      render();
    };
  controles.querySelector<HTMLSelectElement>("[data-ta-maos]")!.onchange = (
    ev,
  ) => {
    estado.maos = Number((ev.target as HTMLSelectElement).value);
    render();
  };
  controles.querySelector<HTMLSelectElement>(
    "[data-ta-filtro-maos]",
  )!.onchange = (ev) => {
    estado.filtroMaos = (ev.target as HTMLSelectElement).value;
    render();
  };
  controles.querySelector<HTMLInputElement>("[data-ta-busca]")!.oninput = (
    ev,
  ) => {
    estado.busca = (ev.target as HTMLInputElement).value.trim();
    render();
  };
  controles.querySelector<HTMLSelectElement>("[data-ta-spec]")!.onchange = (
    ev,
  ) => {
    estado.spec = (ev.target as HTMLSelectElement).value;
    render();
  };
  controles.querySelector<HTMLSelectElement>("[data-ta-ordem]")!.onchange = (
    ev,
  ) => {
    estado.ordem = (ev.target as HTMLSelectElement).value;
    render();
  };
  controles.querySelector<HTMLButtonElement>("[data-ta-limpar]")!.onclick =
    () => {
      estado.q = 1;
      estado.maos = 2;
      estado.filtroMaos = "";
      estado.busca = "";
      estado.spec = "";
      estado.ordem = "";
      ARMAS.forEach((a) => estado.specs.set(a.nome, a.specs[0]));
      controles.querySelector<HTMLInputElement>("[data-ta-busca]")!.value = "";
      controles.querySelector<HTMLSelectElement>("[data-ta-spec]")!.value = "";
      controles.querySelector<HTMLSelectElement>("[data-ta-ordem]")!.value = "";
      controles.querySelector<HTMLSelectElement>("[data-ta-qualidade]")!.value =
        "1";
      controles.querySelector<HTMLSelectElement>("[data-ta-maos]")!.value = "2";
      controles.querySelector<HTMLSelectElement>(
        "[data-ta-filtro-maos]",
      )!.value = "";
      render();
    };
  render();
}
document.addEventListener("nav", setupTabelaArmas);
setupTabelaArmas();

const LETRAS: Record<string, string> = {
  E: "E — Especialidades da arma (1 a 3): quantas especialidades ela permite usar; arma de puro arremesso tem E1 e piso T1.",
  Q: "Q — Qualidade da arma (0 Improvisada a 3 Extraordinária).",
  V: "V — Volume da arma: tamanho e massa, sem teto; a tabela é referência e a fórmula vale para qualquer V. Alimenta Cruel, Estilhaçador e Rápido.",
  A: "A — Alcance da arma (0 a 3): metros além do tamanho de quem usa.",
  T: "T — Treinamento do ataque: cada nível é −1B na rolagem, +1 DnA e +3 Crítico.",
  DnA: "DnA — dano que multiplica pelos Graus de Sucesso: DANO = (DnA × GS) + DnB.",
  DnB: "DnB — dano que soma direto: atributo do atacante, Cruel, Crítico e bônus da manobra.",
  Cru: "Cruel — piso de trauma do ataque, soma no DnB.",
  Crí: "Crítico — soma no DnB em acerto crítico (4+ Graus de Sucesso).",
  Pen: "Penetrante — reduz o VA efetivo do alvo no Ataque Preciso.",
  Est: "Estilhaçador — reduz o VA do alvo no Ataque Poderoso e soma contra a Durabilidade no Quebrar Objeto.",
  Rap: "Rápido — B por instância no ataque dividido; negativo é arma lenta.",
  VA: "VA — Valor de Armadura do alvo, reduzido pelo Penetrante.",
  DC: "DC — Defesa de Combate do alvo.",
  GS: "GS — Graus de Sucesso da rolagem acima da DC.",
  MOV: "MOV — Movimento do personagem.",
  TP: "TP — Tamanho e Porte: influencia o dano causado e o recebido.",
  NT: "NT — Nível Tecnológico.",
  PV: "PV — Pontos de Vida / valor do traje conforme a seção.",
  VP: "VP — Valor de Postura: a Influência só reduz a Compostura no que exceder o VP.",
  DI: "DI — Defesa de Intriga: Astúcia + Percepção + Status + situacional.",
  NEI: "NEI — Níveis de Efetividade da Intriga: absorvem a Influência excedente na derrota.",
};
function setupLetrasSistema() {
  const slug =
    document.querySelector<HTMLElement>("[data-tabela-armas-marker]")?.dataset
      .slug ?? "";
  if (!slug.endsWith("combate") && !slug.endsWith("armas") && !slug.endsWith("intriga"))
    return;
  const artigo = document.querySelector("article");
  if (!artigo || (artigo as HTMLElement).dataset.letrasSistema) return;
  (artigo as HTMLElement).dataset.letrasSistema = "1";
  const padrao =
    /\b(DnA|DnB|Cru|Crí|Pen|Est|Rap|VA|DC|MOV|GS|TP|NT|PV|VP|DI|NEI)\b|\b([EQVAT])(\d)\b|(?<=[\s(=+\-−×/])([EQVAT])(?=[\s,)=+\-−×/])/g;
  const walker = document.createTreeWalker(artigo, NodeFilter.SHOW_TEXT);
  const nos: Text[] = [];
  while (walker.nextNode()) {
    const no = walker.currentNode as Text;
    if (
      no.parentElement?.closest(
        "a, code, pre, select, option, script, style, .katex, h1, h2, h3",
      )
    )
      continue;
    if (padrao.test(no.data)) nos.push(no);
    padrao.lastIndex = 0;
  }
  nos.forEach((no) => {
    const frag = document.createDocumentFragment();
    let ultimo = 0;
    for (const m of no.data.matchAll(padrao)) {
      const letra = m[1] ?? m[2] ?? m[4];
      frag.append(no.data.slice(ultimo, m.index));
      const span = document.createElement("span");
      span.className = "letra-sistema";
      span.tabIndex = 0;
      span.dataset.tooltip = LETRAS[letra];
      span.textContent = m[0];
      frag.append(span);
      ultimo = m.index + m[0].length;
    }
    frag.append(no.data.slice(ultimo));
    no.replaceWith(frag);
  });
}
document.addEventListener("nav", setupLetrasSistema);
setupLetrasSistema();

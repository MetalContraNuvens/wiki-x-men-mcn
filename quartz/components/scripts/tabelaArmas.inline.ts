/** Tabela dinâmica de Armas (#699). */
type Arma = { nome: string; v: number; a: number; specs: string[]; design: string }
const ARMAS: Arma[] = [
  { nome: "Punho", v: 0, a: 0, specs: ["Contusão"], design: "Natural" },
  { nome: "Cassetete", v: 0, a: 1, specs: ["Contusão"], design: "Def" },
  { nome: "Bastão", v: 0, a: 2, specs: ["Contusão"], design: "Def" },
  { nome: "Nunchaku", v: 0, a: 1, specs: ["Contusão"], design: "Maleável" },
  { nome: "Corrente", v: 2, a: 3, specs: ["Contusão"], design: "Maleável" },
  { nome: "Chicote", v: 0, a: 3, specs: ["Contusão"], design: "Maleável" },
  { nome: "Martelo", v: 0, a: 0, specs: ["Contusão"], design: "Denso" },
  { nome: "Marreta", v: 2, a: 1, specs: ["Contusão"], design: "Denso" },
  { nome: "Escudo", v: 1, a: 0, specs: ["Contusão"], design: "Def" },
  { nome: "Faca", v: 0, a: 0, specs: ["Corte", "Perfuração", "Arremesso"], design: "" },
  { nome: "Garra", v: 0, a: 0, specs: ["Corte", "Perfuração"], design: "Natural" },
  { nome: "Chakram", v: 0, a: 0, specs: ["Corte", "Arremesso"], design: "" },
  { nome: "Kama", v: 0, a: 1, specs: ["Corte"], design: "" },
  { nome: "Machadinha", v: 0, a: 0, specs: ["Corte", "Arremesso"], design: "" },
  { nome: "Machado", v: 2, a: 1, specs: ["Corte"], design: "" },
  { nome: "Sabre", v: 0, a: 1, specs: ["Corte"], design: "" },
  { nome: "Wakizashi", v: 0, a: 1, specs: ["Corte", "Perfuração"], design: "" },
  { nome: "Espada", v: 1, a: 1, specs: ["Corte", "Perfuração"], design: "" },
  { nome: "Katana", v: 0, a: 1, specs: ["Corte", "Perfuração"], design: "" },
  { nome: "Tridente", v: 3, a: 2, specs: ["Perfuração", "Arremesso"], design: "" },
]
const BASE: Record<string, { dna: number; cru: number; cri: number; pen: number; estV: number; t: number }> = {
  "Contusão": { dna: 2, cru: 2, cri: 0, pen: 0, estV: 6, t: 0 },
  "Perfuração": { dna: 3, cru: 0, cri: 6, pen: 12, estV: 3, t: 0 },
  "Corte": { dna: 3, cru: -2, cri: 4, pen: 9, estV: 3, t: 0 },
  "Arremesso": { dna: 3, cru: 2, cri: 6, pen: 6, estV: 0, t: 1 },
}
function calcular(arma: Arma, spec: string, q: number) {
  const b = BASE[spec]
  const e = arma.specs.length
  let t = Math.max(0, e - 1 + b.t - (arma.v + arma.a === 0 && e === 1 ? 2 : 0))
  const tExibido = t + (arma.design === "Maleável" ? 2 : 0)
  const vEf = arma.v + (arma.design === "Denso" ? 1 : 0)
  return {
    t: tExibido,
    dna: b.dna + t + (q - 1) + (arma.a >= 1 ? 2 : 0),
    cru: b.cru + (2 * vEf - 2) + 2 * arma.a,
    cri: b.cri + 3 * t,
    pen: (b.pen * (q + 2)) / 3,
    est: spec === "Arremesso" ? 0 : (b.estV * vEf * (q + 1)) / 3,
    rap: 1 - arma.v - (arma.a >= 2 ? 1 : 0),
  }
}
const sinal = (n: number) => (n > 0 ? `+${n}` : `${n}`)
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

function setupTabelaArmas() {
  const raiz = document.querySelector<HTMLElement>("[data-tabela-armas]")
  if (!raiz || raiz.dataset.tabelaArmasPronta) return
  raiz.dataset.tabelaArmasPronta = "1"
  const estado = { q: 1, busca: "", spec: "", ordem: "", specs: new Map<string, string>() }
  ARMAS.forEach((a) => estado.specs.set(a.nome, a.specs[0]))

  const controles = document.createElement("div")
  controles.className = "ux-filtro tabela-armas-controles"
  controles.innerHTML = `
    <label class="ux-filtro-rotulo">Qualidade (todas as armas)
      <select class="ux-filtro-categoria" data-ta-qualidade>
        <option value="0">Improvisada</option><option value="1" selected>Comum</option>
        <option value="2">Superior</option><option value="3">Extraordinária</option>
      </select></label>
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
      </select></label>`
  const tabela = document.createElement("table")
  tabela.className = "tabela-armas"
  tabela.innerHTML = `<thead><tr><th>Arma</th><th>V/A</th><th>Ataque</th><th>DnA</th><th>Cru</th><th>Crí</th><th>Pen</th><th>Est</th><th>Rap</th><th>Design</th></tr></thead><tbody></tbody>`
  const contagem = document.createElement("p")
  contagem.className = "ux-filtro-contagem"
  contagem.setAttribute("aria-live", "polite")
  raiz.replaceChildren(controles, tabela, contagem)
  const corpo = tabela.querySelector("tbody")!

  const render = () => {
    let linhas = ARMAS.filter(
      (a) =>
        (!estado.busca || norm(a.nome).includes(norm(estado.busca))) &&
        (!estado.spec || a.specs.includes(estado.spec)),
    ).map((a) => {
      const spec = estado.spec && a.specs.includes(estado.spec) ? estado.spec : estado.specs.get(a.nome)!
      return { a, spec, v: calcular(a, spec, estado.q) }
    })
    if (estado.ordem) {
      const chave = estado.ordem
      const valor = (l: (typeof linhas)[number]): number | string =>
        chave === "nome" ? l.a.nome : chave === "design" ? l.a.design || "￿"
        : chave === "v" ? l.a.v : chave === "a" ? l.a.a
        : l.v[chave as "t" | "dna" | "cru" | "cri" | "pen" | "est" | "rap"]
      linhas.sort((x, y) => {
        const vx = valor(x), vy = valor(y)
        return (typeof vx === "string" ? vx.localeCompare(vy as string, "pt-BR") : (vy as number) - vx)
          || x.a.nome.localeCompare(y.a.nome, "pt-BR")
      })
    }
    corpo.replaceChildren(
      ...linhas.map(({ a, spec, v }) => {
        const tr = document.createElement("tr")
        const seletor =
          a.specs.length > 1
            ? `<select class="tabela-armas-spec" data-arma="${a.nome}" aria-label="Especialidade de ${a.nome}">${a.specs
                .map((s) => `<option${s === spec ? " selected" : ""}>${s}</option>`)
                .join("")}</select>`
            : spec
        tr.innerHTML = `<td><strong>${a.nome}</strong></td><td>V${a.v}/A${a.a}</td>
          <td>${seletor} T${v.t}</td><td>${v.dna}</td><td>${sinal(v.cru)}</td><td>${sinal(v.cri)}</td>
          <td>${sinal(v.pen)}</td><td>${sinal(v.est)}</td><td>${sinal(v.rap)}</td><td>${a.design}</td>`
        return tr
      }),
    )
    contagem.textContent = `${linhas.length} de ${ARMAS.length} armas`
    corpo.querySelectorAll<HTMLSelectElement>(".tabela-armas-spec").forEach((sel) => {
      sel.onchange = () => {
        estado.specs.set(sel.dataset.arma!, sel.value)
        render()
      }
    })
  }
  controles.querySelector<HTMLSelectElement>("[data-ta-qualidade]")!.onchange = (ev) => {
    estado.q = Number((ev.target as HTMLSelectElement).value)
    render()
  }
  controles.querySelector<HTMLInputElement>("[data-ta-busca]")!.oninput = (ev) => {
    estado.busca = (ev.target as HTMLInputElement).value.trim()
    render()
  }
  controles.querySelector<HTMLSelectElement>("[data-ta-spec]")!.onchange = (ev) => {
    estado.spec = (ev.target as HTMLSelectElement).value
    render()
  }
  controles.querySelector<HTMLSelectElement>("[data-ta-ordem]")!.onchange = (ev) => {
    estado.ordem = (ev.target as HTMLSelectElement).value
    render()
  }
  render()
}
document.addEventListener("nav", setupTabelaArmas)
setupTabelaArmas()

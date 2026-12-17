/**
 * Simulador de Traje (#494): monta um ou mais trajes por NT, qualidade do
 * traje e qualidades, e mostra o PV exigido, o acúmulo entre trajes de
 * mesmo custo e as perdas por traje e por qualidade conforme o PV do
 * personagem. Mesmas funções do espaço Calculadora do Sistema de Trajes.
 *
 * Valores da wiki conferidos ao vivo em 2026-12-16 nas páginas
 * "Sistema de Trajes" (NT 0–5 com PV 2–7; qualidade do traje ajusta o PV
 * requisito em −1/0/+1/+2) e "Qualidades e Defeitos de Traje" (PV mínimo
 * e requisito de NT de cada qualidade; Resistente a Tipo custa PV mínimo
 * 4 nas duas primeiras compras e +1 a cada duas compras seguintes).
 * Se a wiki mudar um valor, atualizar as constantes *_WIKI abaixo.
 *
 * Regra (Sistema de Trajes, "Traços" e "Vários trajes"): o custo de um
 * traje é o maior PV mínimo entre o NT já ajustado pela qualidade do
 * traje e as qualidades dele; para cada 2 trajes com o mesmo custo,
 * aumenta-se 1 de PV para sustentar os dois. Qualidade com PV mínimo
 * acima do PV do personagem se perde sozinha, sem derrubar o traje; o
 * traje só cai se o NT ajustado passar do PV do personagem ou se o
 * acúmulo entre trajes de mesmo custo não couber no PV.
 *
 * PV mínimo editado no painel "Valores da simulação" vale só para a
 * simulação, nunca é apresentado como regra aprovada e não altera a wiki.
 */

type QualidadeTraje = "improvisado" | "comum" | "superior" | "extraordinario"

interface QualidadeCatalogo {
  id: string
  nome: string
  grupo?: string
  pvWiki: number
  requisito: string
  ntMin?: number
  ntMax?: number
}

interface QualidadePersonalizada {
  nome: string
  pv: number
}

interface TrajeSim {
  id: number
  nome: string
  nt: number
  qualidade: QualidadeTraje
  qualidades: string[]
  comprasResistente: number
  personalizadas: QualidadePersonalizada[]
}

interface ValoresSim {
  ntPv: number[]
  ajuste: Record<QualidadeTraje, number>
  qualidadePv: Record<string, number>
}

const NT_NOMES_WIKI = ["Leve", "Acolchoado", "Reforçado", "Armadurado", "Blindado", "Pesado"]
const NT_PV_WIKI = [2, 3, 4, 5, 6, 7]

const QUALIDADES_TRAJE: Array<{ id: QualidadeTraje; nome: string; ajusteWiki: number }> = [
  { id: "improvisado", nome: "Improvisado", ajusteWiki: -1 },
  { id: "comum", nome: "Comum", ajusteWiki: 0 },
  { id: "superior", nome: "Superior", ajusteWiki: 1 },
  { id: "extraordinario", nome: "Extraordinário", ajusteWiki: 2 },
]

const CATALOGO_WIKI: QualidadeCatalogo[] = [
  { id: "camuflado", nome: "Camuflado", pvWiki: 2, requisito: "qualquer NT" },
  { id: "silencioso", nome: "Silencioso", pvWiki: 3, requisito: "NT 0 a 2", ntMax: 2 },
  { id: "intimidador", nome: "Intimidador", pvWiki: 5, requisito: "NT 2 ou mais", ntMin: 2 },
  {
    id: "mascara-cobertura-total",
    nome: "Cobertura total",
    grupo: "Máscara",
    pvWiki: 3,
    requisito: "qualquer NT",
  },
  { id: "mascara-androgino", nome: "Andrógino", grupo: "Máscara", pvWiki: 3, requisito: "qualquer NT" },
  {
    id: "mascara-modulador-de-voz",
    nome: "Modulador de voz",
    grupo: "Máscara",
    pvWiki: 5,
    requisito: "qualquer NT",
  },
  {
    id: "mascara-anti-escaneamento",
    nome: "Anti-Escaneamento",
    grupo: "Máscara",
    pvWiki: 6,
    requisito: "qualquer NT",
  },
  { id: "garras", nome: "Garras", pvWiki: 4, requisito: "NT 1 ou mais", ntMin: 1 },
  { id: "laminas-retrateis", nome: "Lâminas Retráteis", pvWiki: 4, requisito: "NT 1 ou mais", ntMin: 1 },
  { id: "escorregadio", nome: "Escorregadio", pvWiki: 3, requisito: "NT 2 ou menos", ntMax: 2 },
  { id: "mira-assistida", nome: "Mira Assistida", pvWiki: 5, requisito: "NT 2 ou mais", ntMin: 2 },
  {
    id: "visao-longinqua",
    nome: "Longínqua",
    grupo: "Visões Especiais",
    pvWiki: 4,
    requisito: "qualquer NT",
  },
  { id: "visao-noturna", nome: "Noturna", grupo: "Visões Especiais", pvWiki: 5, requisito: "qualquer NT" },
  {
    id: "visao-infravermelha",
    nome: "Infravermelha",
    grupo: "Visões Especiais",
    pvWiki: 5,
    requisito: "qualquer NT",
  },
  { id: "visao-raio-x", nome: "Raio X", grupo: "Visões Especiais", pvWiki: 6, requisito: "qualquer NT" },
  { id: "subcamada-de-protecao", nome: "Subcamada de Proteção", pvWiki: 4, requisito: "NT 2 a 4", ntMin: 2, ntMax: 4 },
  { id: "resistente-a-tipo", nome: "Resistente a [Tipo de Dano]", pvWiki: 4, requisito: "qualquer NT" },
]

function valoresDaWiki(): ValoresSim {
  return {
    ntPv: [...NT_PV_WIKI],
    ajuste: Object.fromEntries(QUALIDADES_TRAJE.map((q) => [q.id, q.ajusteWiki])) as Record<
      QualidadeTraje,
      number
    >,
    qualidadePv: Object.fromEntries(CATALOGO_WIKI.map((q) => [q.id, q.pvWiki])),
  }
}

/** PV mínimo do Resistente a Tipo: base nas duas primeiras compras, +1 a cada duas seguintes. */
function pvResistente(base: number, compras: number): number {
  return base + Math.floor(Math.max(0, compras - 1) / 2)
}

interface ItemQualidade {
  nome: string
  pv: number
  requisitoOk: boolean
  requisito: string
}

interface TrajeCalculado {
  traje: TrajeSim
  ntAjustado: number
  itens: ItemQualidade[]
  custo: number
  custoEfetivo: number
  estado: "sustentado" | "parcial" | "perdido-nt" | "perdido-acumulo"
}

function calcularTraje(traje: TrajeSim, valores: ValoresSim, pvPersonagem: number): TrajeCalculado {
  const ntAjustado = valores.ntPv[traje.nt] + valores.ajuste[traje.qualidade]
  const itens: ItemQualidade[] = []
  for (const id of traje.qualidades) {
    const cat = CATALOGO_WIKI.find((q) => q.id === id)
    if (!cat) continue
    const base = valores.qualidadePv[id] ?? cat.pvWiki
    itens.push({
      nome: cat.grupo ? `${cat.grupo}: ${cat.nome}` : cat.nome,
      pv: id === "resistente-a-tipo" ? pvResistente(base, traje.comprasResistente) : base,
      requisitoOk:
        (cat.ntMin === undefined || traje.nt >= cat.ntMin) &&
        (cat.ntMax === undefined || traje.nt <= cat.ntMax),
      requisito: cat.requisito,
    })
  }
  for (const p of traje.personalizadas) {
    itens.push({ nome: p.nome, pv: p.pv, requisitoOk: true, requisito: "personalizada" })
  }
  const custo = Math.max(ntAjustado, ...itens.map((i) => i.pv))
  const custoEfetivo = Math.max(ntAjustado, ...itens.filter((i) => i.pv <= pvPersonagem).map((i) => i.pv))
  return { traje, ntAjustado, itens, custo, custoEfetivo, estado: "sustentado" }
}

/** PV exigido para sustentar todos os trajes como montados, com o acúmulo por pares. */
function pvExigido(custos: number[]): { total: number; acumulo: number; pares: Array<[number, number]> } {
  if (custos.length === 0) return { total: 0, acumulo: 0, pares: [] }
  const contagem = new Map<number, number>()
  for (const c of custos) contagem.set(c, (contagem.get(c) ?? 0) + 1)
  const pares: Array<[number, number]> = []
  let acumulo = 0
  for (const [custo, n] of [...contagem.entries()].sort((a, b) => b[0] - a[0])) {
    const p = Math.floor(n / 2)
    if (p > 0) {
      pares.push([custo, p])
      acumulo += p
    }
  }
  return { total: Math.max(...custos) + acumulo, acumulo, pares }
}

/**
 * Quais trajes o PV do personagem sustenta. Qualidade acima do PV cai
 * sozinha (o custo efetivo do traje desce); traje com NT ajustado acima
 * do PV cai inteiro; entre os demais, mantêm-se os de maior custo
 * efetivo enquanto o acúmulo por pares couber no PV — empate mantém os
 * primeiros da lista, e qual excedente cai é escolha na mesa.
 */
function avaliar(trajes: TrajeSim[], valores: ValoresSim, pvPersonagem: number): TrajeCalculado[] {
  const calculados = trajes.map((t) => calcularTraje(t, valores, pvPersonagem))
  const candidatos = calculados
    .filter((c) => c.ntAjustado <= pvPersonagem)
    .sort((a, b) => b.custoEfetivo - a.custoEfetivo || a.traje.id - b.traje.id)
  const mantidos: TrajeCalculado[] = []
  for (const c of candidatos) {
    const tentativa = [...mantidos, c].map((m) => m.custoEfetivo)
    if (pvExigido(tentativa).total <= pvPersonagem) mantidos.push(c)
  }
  for (const c of calculados) {
    if (c.ntAjustado > pvPersonagem) c.estado = "perdido-nt"
    else if (!mantidos.includes(c)) c.estado = "perdido-acumulo"
    else if (c.itens.some((i) => i.pv > pvPersonagem)) c.estado = "parcial"
    else c.estado = "sustentado"
  }
  return calculados
}

function escapar(texto: string): string {
  return texto.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

let proximoId = 1
function novoTraje(parcial: Partial<TrajeSim> = {}): TrajeSim {
  const id = proximoId++
  return {
    id,
    nome: `Traje ${id}`,
    nt: 2,
    qualidade: "comum",
    qualidades: [],
    comprasResistente: 1,
    personalizadas: [],
    ...parcial,
  }
}

function setupSimuladorTraje() {
  const heading = document.getElementById("simulador-de-traje")
  if (!heading) return
  const article = heading.closest("article") ?? document
  if (article.querySelector("[data-simulador-traje]")) return

  let valores = valoresDaWiki()
  let pvPersonagem = 5
  let trajes: TrajeSim[] = [
    novoTraje({
      nome: "Traje de exemplo",
      nt: 2,
      qualidade: "comum",
      qualidades: ["mira-assistida", "mascara-anti-escaneamento"],
    }),
  ]
  let valoresAbertos = false
  const catalogosAbertos = new Set<number>()

  const raiz = document.createElement("section")
  raiz.className = "sim-traje"
  raiz.setAttribute("data-simulador-traje", "")
  heading.insertAdjacentElement("afterend", raiz)

  const seloEditado = (editado: boolean) =>
    editado ? ` <span class="sim-traje-selo">editado</span>` : ""

  function render() {
    const calculados = avaliar(trajes, valores, pvPersonagem)
    const exigido = pvExigido(calculados.map((c) => c.custo))
    const maiorCusto = calculados.length ? Math.max(...calculados.map((c) => c.custo)) : 0
    const detalheAcumulo = exigido.pares.length
      ? exigido.pares.map(([custo, p]) => `+${p} por ${p} par(es) de custo PV ${custo}`).join("; ")
      : "sem acúmulo (nenhum par de mesmo custo)"
    const sustentados = calculados.filter((c) => c.estado === "sustentado" || c.estado === "parcial")

    const cartoes = calculados
      .map((c) => {
        const t = c.traje
        const estadoTexto =
          c.estado === "sustentado"
            ? "Sustentado"
            : c.estado === "parcial"
              ? "Sustentado, com qualidade perdida"
              : c.estado === "perdido-nt"
                ? `Não sustentado: NT ajustado PV ${c.ntAjustado} acima do PV ${pvPersonagem}`
                : "Não sustentado: o acúmulo entre trajes de mesmo custo não cabe no PV"
        const opcoesNt = NT_NOMES_WIKI.map(
          (nome, nt) =>
            `<option value="${nt}"${nt === t.nt ? " selected" : ""}>NT ${nt} ${nome} — PV ${valores.ntPv[nt]}</option>`,
        ).join("")
        const opcoesQualidade = QUALIDADES_TRAJE.map(
          (q) =>
            `<option value="${q.id}"${q.id === t.qualidade ? " selected" : ""}>${q.nome} (PV ${valores.ajuste[q.id] >= 0 ? "+" : ""}${valores.ajuste[q.id]})</option>`,
        ).join("")
        const caixas = CATALOGO_WIKI.map((cat) => {
          const marcada = t.qualidades.includes(cat.id)
          const base = valores.qualidadePv[cat.id]
          const pv = cat.id === "resistente-a-tipo" ? pvResistente(base, t.comprasResistente) : base
          const requisitoOk =
            (cat.ntMin === undefined || t.nt >= cat.ntMin) &&
            (cat.ntMax === undefined || t.nt <= cat.ntMax)
          const compras =
            cat.id === "resistente-a-tipo" && marcada
              ? ` <label class="sim-traje-compras">compras <input type="number" min="1" max="20" value="${t.comprasResistente}" data-acao="compras-resistente" data-traje="${t.id}"></label>`
              : ""
          return `<li><label><input type="checkbox" data-acao="qualidade" data-traje="${t.id}" data-qualidade="${cat.id}"${marcada ? " checked" : ""}> ${cat.grupo ? `${cat.grupo}: ` : ""}${cat.nome} — PV mínimo ${pv}</label>${compras}${marcada && !requisitoOk ? ` <span class="sim-traje-aviso">requisito: ${cat.requisito}</span>` : ""}</li>`
        }).join("")
        const personalizadas = t.personalizadas
          .map(
            (p, i) =>
              `<li>${escapar(p.nome)} — PV mínimo ${p.pv} <button type="button" data-acao="remover-personalizada" data-traje="${t.id}" data-indice="${i}">remover</button></li>`,
          )
          .join("")
        const itensEstado = c.itens
          .map((i) => {
            const perdida =
              c.estado === "perdido-nt" || c.estado === "perdido-acumulo"
                ? "perdida com o traje"
                : i.pv > pvPersonagem
                  ? `perdida (PV mínimo ${i.pv} acima do PV ${pvPersonagem})`
                  : "sustentada"
            return `<li>${escapar(i.nome)} — PV mínimo ${i.pv}: <strong>${perdida}</strong>${i.requisitoOk ? "" : ` <span class="sim-traje-aviso">requisito: ${i.requisito}</span>`}</li>`
          })
          .join("")
        return `<article class="sim-traje-cartao sim-traje-${c.estado}">
          <header>
            <input class="sim-traje-nome" type="text" value="${escapar(t.nome)}" data-acao="nome" data-traje="${t.id}" aria-label="Nome do traje">
            <button type="button" data-acao="remover-traje" data-traje="${t.id}">Remover traje</button>
          </header>
          <div class="sim-traje-campos">
            <label>NT <select data-acao="nt" data-traje="${t.id}">${opcoesNt}</select></label>
            <label>Qualidade do traje <select data-acao="qualidade-traje" data-traje="${t.id}">${opcoesQualidade}</select></label>
          </div>
          <p class="sim-traje-custo">NT ajustado PV ${c.ntAjustado} · maior qualidade PV ${c.itens.length ? Math.max(...c.itens.map((i) => i.pv)) : "—"} · <strong>custo PV ${c.custo}</strong></p>
          <p class="sim-traje-estado"><strong>${estadoTexto}</strong></p>
          ${c.itens.length ? `<ul class="sim-traje-itens">${itensEstado}</ul>` : ""}
          <details class="sim-traje-catalogo" data-traje="${t.id}"${catalogosAbertos.has(t.id) ? " open" : ""}>
            <summary>Qualidades do traje</summary>
            <ul>${caixas}</ul>
            ${personalizadas ? `<ul>${personalizadas}</ul>` : ""}
            <div class="sim-traje-personalizada">
              <input type="text" placeholder="Qualidade personalizada" data-campo="nome-personalizada" data-traje="${t.id}">
              <input type="number" min="0" max="20" value="4" data-campo="pv-personalizada" data-traje="${t.id}" aria-label="PV mínimo da qualidade personalizada">
              <button type="button" data-acao="adicionar-personalizada" data-traje="${t.id}">Adicionar</button>
            </div>
            <p class="sim-traje-nota">A máscara básica da primeira compra de Máscara não tem PV mínimo publicado; entra como qualidade personalizada se a mesa definir um.</p>
          </details>
        </article>`
      })
      .join("")

    const linhasNt = NT_NOMES_WIKI.map(
      (nome, nt) =>
        `<label>NT ${nt} ${nome} <input type="number" min="0" max="20" value="${valores.ntPv[nt]}" data-valor="nt" data-indice="${nt}"> <span class="sim-traje-wiki">wiki: ${NT_PV_WIKI[nt]}</span>${seloEditado(valores.ntPv[nt] !== NT_PV_WIKI[nt])}</label>`,
    ).join("")
    const linhasAjuste = QUALIDADES_TRAJE.map(
      (q) =>
        `<label>${q.nome} <input type="number" min="-5" max="10" value="${valores.ajuste[q.id]}" data-valor="ajuste" data-indice="${q.id}"> <span class="sim-traje-wiki">wiki: ${q.ajusteWiki >= 0 ? "+" : ""}${q.ajusteWiki}</span>${seloEditado(valores.ajuste[q.id] !== q.ajusteWiki)}</label>`,
    ).join("")
    const linhasCatalogo = CATALOGO_WIKI.map(
      (cat) =>
        `<label>${cat.grupo ? `${cat.grupo}: ` : ""}${cat.nome} <input type="number" min="0" max="20" value="${valores.qualidadePv[cat.id]}" data-valor="qualidade" data-indice="${cat.id}"> <span class="sim-traje-wiki">wiki: ${cat.pvWiki}</span>${seloEditado(valores.qualidadePv[cat.id] !== cat.pvWiki)}</label>`,
    ).join("")

    raiz.innerHTML = `
      <div class="sim-traje-controles">
        <label class="sim-traje-pv">PV do personagem
          <button type="button" data-acao="pv-menos" aria-label="Diminuir PV">−</button>
          <input type="number" min="0" max="30" value="${pvPersonagem}" data-acao="pv-personagem">
          <button type="button" data-acao="pv-mais" aria-label="Aumentar PV">+</button>
        </label>
        <button type="button" data-acao="adicionar-traje">Adicionar traje</button>
        <button type="button" data-acao="exemplo-qualidade">Exemplo: PV 4 + qualidades 5 e 6</button>
        <button type="button" data-acao="exemplo-dois">Exemplo: dois trajes PV 7</button>
      </div>
      <div class="sim-traje-resumo" aria-live="polite">
        <p><strong>PV exigido para sustentar tudo como montado: ${exigido.total}</strong>
        (maior custo PV ${maiorCusto} + acúmulo ${exigido.acumulo}: ${detalheAcumulo}).</p>
        <p>Com PV ${pvPersonagem}: ${sustentados.length} de ${calculados.length} traje(s) sustentado(s)${calculados.some((c) => c.estado === "parcial") ? ", com perda de qualidade discriminada em cada cartão" : ""}.</p>
      </div>
      <div class="sim-traje-cartoes">${cartoes || "<p>Nenhum traje montado.</p>"}</div>
      <details class="sim-traje-valores"${valoresAbertos ? " open" : ""}>
        <summary>Valores da simulação (PV mínimo editável)</summary>
        <p class="sim-traje-nota">Editar um valor recalcula custo e perdas só nesta simulação. Valor editado não é regra aprovada e não altera a wiki; o valor publicado aparece ao lado de cada campo.</p>
        <h4>PV mínimo por NT</h4><div class="sim-traje-grade">${linhasNt}</div>
        <h4>Ajuste de PV pela qualidade do traje</h4><div class="sim-traje-grade">${linhasAjuste}</div>
        <h4>PV mínimo das qualidades</h4><div class="sim-traje-grade">${linhasCatalogo}</div>
        <button type="button" data-acao="restaurar-valores">Restaurar valores da wiki</button>
      </details>`
  }

  raiz.addEventListener("click", (evento) => {
    const alvo = (evento.target as HTMLElement).closest<HTMLElement>("[data-acao]")
    if (!alvo) return
    const acao = alvo.dataset.acao
    const id = Number(alvo.dataset.traje)
    if (acao === "pv-mais") pvPersonagem = Math.min(30, pvPersonagem + 1)
    else if (acao === "pv-menos") pvPersonagem = Math.max(0, pvPersonagem - 1)
    else if (acao === "adicionar-traje") trajes.push(novoTraje())
    else if (acao === "remover-traje") trajes = trajes.filter((t) => t.id !== id)
    else if (acao === "restaurar-valores") valores = valoresDaWiki()
    else if (acao === "exemplo-qualidade") {
      pvPersonagem = 5
      trajes = [
        novoTraje({
          nome: "Traje de exemplo",
          nt: 2,
          qualidade: "comum",
          qualidades: ["mira-assistida", "mascara-anti-escaneamento"],
        }),
      ]
    } else if (acao === "exemplo-dois") {
      pvPersonagem = 7
      trajes = [
        novoTraje({ nome: "Traje A", nt: 5, qualidade: "comum" }),
        novoTraje({ nome: "Traje B", nt: 5, qualidade: "comum" }),
      ]
    } else if (acao === "adicionar-personalizada") {
      const nome = raiz.querySelector<HTMLInputElement>(
        `[data-campo="nome-personalizada"][data-traje="${id}"]`,
      )?.value.trim()
      const pv = Number(
        raiz.querySelector<HTMLInputElement>(`[data-campo="pv-personalizada"][data-traje="${id}"]`)
          ?.value,
      )
      const traje = trajes.find((t) => t.id === id)
      if (traje && nome && !Number.isNaN(pv)) traje.personalizadas.push({ nome, pv })
      else return
    } else if (acao === "remover-personalizada") {
      const traje = trajes.find((t) => t.id === id)
      if (traje) traje.personalizadas.splice(Number(alvo.dataset.indice), 1)
    } else return
    render()
  })

  raiz.addEventListener("change", (evento) => {
    const alvo = evento.target as HTMLInputElement | HTMLSelectElement
    const acao = alvo.dataset.acao
    const id = Number(alvo.dataset.traje)
    const traje = trajes.find((t) => t.id === id)
    if (acao === "pv-personagem") pvPersonagem = Math.max(0, Math.min(30, Number(alvo.value) || 0))
    else if (acao === "nome" && traje) traje.nome = alvo.value
    else if (acao === "nt" && traje) traje.nt = Number(alvo.value)
    else if (acao === "qualidade-traje" && traje) traje.qualidade = alvo.value as QualidadeTraje
    else if (acao === "qualidade" && traje) {
      const qid = alvo.dataset.qualidade as string
      const marcada = (alvo as HTMLInputElement).checked
      traje.qualidades = marcada
        ? [...new Set([...traje.qualidades, qid])]
        : traje.qualidades.filter((q) => q !== qid)
    } else if (acao === "compras-resistente" && traje)
      traje.comprasResistente = Math.max(1, Math.min(20, Number(alvo.value) || 1))
    else if (alvo.dataset.valor) {
      const numero = Number(alvo.value)
      if (Number.isNaN(numero)) return
      if (alvo.dataset.valor === "nt") valores.ntPv[Number(alvo.dataset.indice)] = numero
      else if (alvo.dataset.valor === "ajuste")
        valores.ajuste[alvo.dataset.indice as QualidadeTraje] = numero
      else valores.qualidadePv[alvo.dataset.indice as string] = numero
      valoresAbertos = true
    } else return
    render()
  })

  raiz.addEventListener("toggle", (evento) => {
    const alvo = evento.target as HTMLElement
    if (alvo.classList?.contains("sim-traje-valores"))
      valoresAbertos = (alvo as HTMLDetailsElement).open
    if (alvo.classList?.contains("sim-traje-catalogo")) {
      const id = Number(alvo.dataset.traje)
      if ((alvo as HTMLDetailsElement).open) catalogosAbertos.add(id)
      else catalogosAbertos.delete(id)
    }
  }, true)

  render()
}

document.addEventListener("nav", setupSimuladorTraje)
setupSimuladorTraje()

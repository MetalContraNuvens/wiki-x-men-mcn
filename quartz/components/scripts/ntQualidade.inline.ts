/**
 * Tabela "NT por qualidade" (#438): combobox para selecionar a qualidade
 * do traje (improvisado, comum, superior ou extraordinário); ao selecionar,
 * a tabela — igual à tabela de NT — passa a mostrar todos os NT já com
 * VA, Volume e PV requisito modificados pela qualidade, conforme a tabela
 * de cálculo da seção Qualidade da página de Trajes:
 * improvisado −⅓ do VA, Volume +1, PV −1; comum sem modificação;
 * superior +⅓ do VA, Volume −1, PV +1; extraordinário +⅔ do VA,
 * Volume −2, PV +2. Volume nunca fica negativo (mínimo ZERO).
 * Os valores-base são lidos da própria tabela do Markdown (qualidade
 * comum), então corrigir a tabela corrige o cálculo junto.
 */
const MODIFICADORES_NT: Record<string, { va: number; volume: number; pv: number }> = {
  improvisado: { va: -1 / 3, volume: 1, pv: -1 },
  comum: { va: 0, volume: 0, pv: 0 },
  superior: { va: 1 / 3, volume: -1, pv: 1 },
  extraordinario: { va: 2 / 3, volume: -2, pv: 2 },
}

const QUALIDADES_NT: Array<[string, string]> = [
  ["improvisado", "Improvisado"],
  ["comum", "Comum"],
  ["superior", "Superior"],
  ["extraordinario", "Extraordinário"],
]

function setupNtQualidade() {
  const heading = document.getElementById("nt-por-qualidade")
  if (!heading) return
  const article = heading.closest("article") ?? document
  if (article.querySelector("[data-nt-qualidade]")) return

  const table = Array.from(article.querySelectorAll("table")).find(
    (t) => heading.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING,
  )
  if (!table) return

  const rows = Array.from(table.querySelectorAll("tbody tr"))
  const base = rows.map((row) => {
    const cells = row.querySelectorAll("td")
    return {
      cells,
      va: Number(cells[2]?.textContent?.trim()),
      volume: Number(cells[3]?.textContent?.trim()),
      pv: Number(cells[4]?.textContent?.trim()),
    }
  })
  if (base.length === 0 || base.some((r) => [r.va, r.volume, r.pv].some(Number.isNaN))) return

  const controle = document.createElement("label")
  controle.className = "nt-qualidade-controle"
  controle.textContent = "Qualidade do traje"

  const select = document.createElement("select")
  select.className = "nt-qualidade-select"
  select.setAttribute("data-nt-qualidade", "")
  for (const [valor, rotulo] of QUALIDADES_NT) {
    const option = document.createElement("option")
    option.value = valor
    option.textContent = rotulo
    option.selected = valor === "comum"
    select.appendChild(option)
  }
  controle.appendChild(select)

  const aplicar = () => {
    const mod = MODIFICADORES_NT[select.value] ?? MODIFICADORES_NT.comum
    for (const linha of base) {
      linha.cells[2].textContent = String(Math.round(linha.va * (1 + mod.va)))
      linha.cells[3].textContent = String(Math.max(0, linha.volume + mod.volume))
      linha.cells[4].textContent = String(linha.pv + mod.pv)
    }
  }
  select.addEventListener("change", aplicar)

  const container = table.closest(".table-container") ?? table
  container.parentNode?.insertBefore(controle, container)
  aplicar()
}

document.addEventListener("nav", setupNtQualidade)
setupNtQualidade()

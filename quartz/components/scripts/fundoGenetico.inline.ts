/**
 * Fundo vivo de código genético (#889): colunas de A/C/G/T caindo devagar
 * só nas margens laterais fora do #quartz-body, atrás do conteúdo e nunca
 * sobre o texto. Cabeça brilhante, rastro apagando até o fundo.
 *
 * Travas do piloto: só no tema escuro; prefers-reduced-motion desliga;
 * aba oculta pausa; margem estreita (celular) desliga; canvas sem clique
 * (pointer-events: none no CSS) e fora da árvore de acessibilidade, então
 * busca e extração de texto não veem o efeito. A cor vem da variável CSS
 * --fundo-genetico-cor (padrão: amarelo cyberpunk do tema), preparada
 * para uma cor por página depois, se o Roque aprovar no piloto.
 */
const BASES = "ACGT"
const CELULA = 18
const ESPACO_COLUNA = 28
const MARGEM_MINIMA = 64
const MAX_COLUNAS_POR_LADO = 6

type Coluna = {
  x: number
  cabeca: number
  velocidade: number
  rastro: number
  letras: string[]
}

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)")

let canvas: HTMLCanvasElement | null = null
let ctx: CanvasRenderingContext2D | null = null
let colunas: Coluna[] = []
let raf = 0
let ultimoQuadro = 0
let corRgb: [number, number, number] = [252, 238, 9]

function letra(): string {
  return BASES[Math.floor(Math.random() * BASES.length)]
}

function lerCor() {
  const valor = getComputedStyle(document.documentElement)
    .getPropertyValue("--fundo-genetico-cor")
    .trim()
  const hex = valor.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    const n = parseInt(hex[1], 16)
    corRgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
}

function margens(): { esquerda: number; direita: number } {
  const corpo = document.getElementById("quartz-body")
  if (!corpo) return { esquerda: 0, direita: 0 }
  const rect = corpo.getBoundingClientRect()
  return { esquerda: rect.left, direita: window.innerWidth - rect.right }
}

function montarColunas() {
  colunas = []
  const { esquerda, direita } = margens()
  const lados: Array<{ inicio: number; largura: number }> = [
    { inicio: 0, largura: esquerda },
    { inicio: window.innerWidth - direita, largura: direita },
  ]
  for (const lado of lados) {
    if (lado.largura < MARGEM_MINIMA) continue
    const total = Math.min(
      MAX_COLUNAS_POR_LADO,
      Math.floor((lado.largura - 16) / ESPACO_COLUNA),
    )
    for (let i = 0; i < total; i++) {
      const rastro = 12 + Math.floor(Math.random() * 10)
      colunas.push({
        x: lado.inicio + 14 + i * ESPACO_COLUNA,
        cabeca: Math.random() * window.innerHeight,
        velocidade: 26 + Math.random() * 30,
        rastro,
        letras: Array.from({ length: rastro }, letra),
      })
    }
  }
}

function ativo(): boolean {
  if (reduzMovimento.matches || document.hidden) return false
  if (document.documentElement.getAttribute("saved-theme") !== "dark") return false
  const { esquerda, direita } = margens()
  return esquerda >= MARGEM_MINIMA || direita >= MARGEM_MINIMA
}

function desenhar(agora: number) {
  raf = 0
  if (!canvas || !ctx || !ativo()) return
  // ~30 quadros por segundo bastam para queda lenta e poupam bateria.
  if (agora - ultimoQuadro < 33) {
    raf = requestAnimationFrame(desenhar)
    return
  }
  const dt = Math.min(0.1, (agora - ultimoQuadro) / 1000 || 0.033)
  ultimoQuadro = agora
  const altura = window.innerHeight
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = `14px "JetBrains Mono", ui-monospace, monospace`
  ctx.textAlign = "center"
  const [r, g, b] = corRgb
  for (const coluna of colunas) {
    const antes = Math.floor(coluna.cabeca / CELULA)
    coluna.cabeca += coluna.velocidade * dt
    if (Math.floor(coluna.cabeca / CELULA) !== antes) {
      coluna.letras.pop()
      coluna.letras.unshift(letra())
    }
    if (coluna.cabeca - coluna.rastro * CELULA > altura) {
      coluna.cabeca = -Math.random() * altura * 0.4
    }
    for (let i = 0; i < coluna.rastro; i++) {
      const y = coluna.cabeca - i * CELULA
      if (y < -CELULA || y > altura + CELULA) continue
      if (i === 0) {
        ctx.fillStyle = "rgba(254, 249, 195, 0.95)"
        ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.8)`
        ctx.shadowBlur = 8
      } else {
        const alfa = 0.55 * (1 - i / coluna.rastro)
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alfa.toFixed(3)})`
        ctx.shadowBlur = 0
      }
      ctx.fillText(coluna.letras[i], coluna.x, y)
    }
  }
  ctx.shadowBlur = 0
  raf = requestAnimationFrame(desenhar)
}

function sincronizar() {
  if (!canvas) {
    canvas = document.createElement("canvas")
    canvas.id = "fundo-genetico"
    canvas.setAttribute("aria-hidden", "true")
    ctx = canvas.getContext("2d")
  }
  if (!canvas.isConnected) document.body.appendChild(canvas)
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  lerCor()
  montarColunas()
  if (ativo()) {
    canvas.style.display = ""
    if (!raf) {
      ultimoQuadro = 0
      raf = requestAnimationFrame(desenhar)
    }
  } else {
    canvas.style.display = "none"
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
}

let iniciado = false
function iniciar() {
  if (iniciado) {
    sincronizar()
    return
  }
  iniciado = true
  sincronizar()
  window.addEventListener("resize", sincronizar)
  document.addEventListener("visibilitychange", sincronizar)
  document.addEventListener("nav", sincronizar)
  reduzMovimento.addEventListener?.("change", sincronizar)
  new MutationObserver(sincronizar).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["saved-theme"],
  })
}

iniciar()
document.addEventListener("nav", iniciar)

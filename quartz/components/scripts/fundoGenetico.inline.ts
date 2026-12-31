/**
 * Fundo vivo de fitas de DNA (#889, ajuste do Roque em 2026-12-31):
 * fitas de dupla hélice caindo devagar, cabeça brilhante em amarelo
 * cyberpunk e rastro apagando até o fundo, em duas camadas:
 *
 * - Margens laterais (desktop): fitas mais vivas, fora do #quartz-body.
 * - Atrás do texto principal: fitas distantes e bem transparentes, atrás
 *   do conteúdo (canvas com z-index abaixo da .page), sem competir com a
 *   leitura. É esta camada que aparece no celular, onde não há margem.
 *
 * Travas: só no tema escuro; prefers-reduced-motion desliga; aba oculta
 * pausa; canvas sem clique (pointer-events: none no CSS) e fora da árvore
 * de acessibilidade, então busca e extração de texto não veem o efeito.
 * A cor vem da variável CSS --fundo-genetico-cor (padrão: amarelo
 * cyberpunk do tema), preparada para uma cor por página depois.
 */
const MARGEM_MINIMA = 64
const MAX_FITAS_POR_LADO = 4
const PASSO = 7 // distância vertical entre pontos da hélice, em px

type Fita = {
  x: number
  cabeca: number
  velocidade: number
  comprimento: number // em px, da cabeça até o fim do rastro
  largura: number // amplitude da hélice, em px
  fase: number
  giro: number // velocidade de rotação da hélice
  alfa: number // opacidade máxima da camada
  brilho: boolean // cabeça com glow (camada das margens)
}

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)")

let canvas: HTMLCanvasElement | null = null
let ctx: CanvasRenderingContext2D | null = null
let fitas: Fita[] = []
let raf = 0
let ultimoQuadro = 0
let corRgb: [number, number, number] = [252, 238, 9]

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

function novaFita(parcial: Partial<Fita>): Fita {
  return {
    x: 0,
    cabeca: Math.random() * window.innerHeight,
    velocidade: 22 + Math.random() * 26,
    comprimento: 220 + Math.random() * 180,
    largura: 7,
    fase: Math.random() * Math.PI * 2,
    giro: 0.9 + Math.random() * 0.7,
    alfa: 0.5,
    brilho: false,
    ...parcial,
  }
}

function montarFitas() {
  fitas = []
  const larguraTela = window.innerWidth
  const { esquerda, direita } = margens()

  // Camada distante, atrás do texto: poucas fitas largas, lentas e bem
  // transparentes, espalhadas pela tela inteira. No celular é a única
  // camada e continua sutil (alfa máximo baixo, sem glow).
  const totalFundo = larguraTela < 700 ? 3 : 5
  for (let i = 0; i < totalFundo; i++) {
    fitas.push(
      novaFita({
        x: ((i + 0.5) / totalFundo) * larguraTela + (Math.random() * 60 - 30),
        velocidade: 12 + Math.random() * 12,
        comprimento: 320 + Math.random() * 220,
        largura: 13 + Math.random() * 6,
        alfa: 0.1,
      }),
    )
  }

  // Camada das margens: fitas estreitas e vivas, só onde há margem.
  const lados: Array<{ inicio: number; largura: number }> = [
    { inicio: 0, largura: esquerda },
    { inicio: larguraTela - direita, largura: direita },
  ]
  for (const lado of lados) {
    if (lado.largura < MARGEM_MINIMA) continue
    const total = Math.min(MAX_FITAS_POR_LADO, Math.floor(lado.largura / 44))
    for (let i = 0; i < total; i++) {
      fitas.push(
        novaFita({
          x: lado.inicio + ((i + 0.5) / total) * lado.largura,
          alfa: 0.55,
          brilho: true,
        }),
      )
    }
  }
}

function ativo(): boolean {
  if (reduzMovimento.matches || document.hidden) return false
  return document.documentElement.getAttribute("saved-theme") === "dark"
}

function desenharFita(fita: Fita, agora: number, dt: number) {
  if (!ctx) return
  const altura = window.innerHeight
  fita.cabeca += fita.velocidade * dt
  if (fita.cabeca - fita.comprimento > altura) {
    fita.cabeca = -Math.random() * altura * 0.35
  }
  const [r, g, b] = corRgb
  const tempo = agora / 1000
  const pontos = Math.floor(fita.comprimento / PASSO)
  for (let i = 0; i <= pontos; i++) {
    const y = fita.cabeca - i * PASSO
    if (y < -PASSO || y > altura + PASSO) continue
    const fracao = i / pontos // 0 na cabeça, 1 no fim do rastro
    const alfa = fita.alfa * (1 - fracao) * (1 - fracao)
    if (alfa < 0.004) continue
    // Dupla hélice: dois fios em fases opostas, ligados por degraus.
    const angulo = fita.fase + tempo * fita.giro + y * 0.045
    const dx = Math.sin(angulo) * fita.largura
    const profundidade = (Math.cos(angulo) + 1) / 2 // 0 atrás, 1 na frente
    if (i === 0 && fita.brilho) {
      ctx.fillStyle = "rgba(254, 249, 195, 0.95)"
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.85)`
      ctx.shadowBlur = 10
    } else {
      ctx.shadowBlur = 0
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alfa.toFixed(3)})`
    }
    // Degrau entre os fios, mais fraco que os fios.
    if (i % 3 === 0 && Math.abs(dx) > 2) {
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alfa * 0.45).toFixed(3)})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(fita.x - dx, y)
      ctx.lineTo(fita.x + dx, y)
      ctx.stroke()
    }
    const raio = fita.brilho ? 1.9 : 2.4
    ctx.beginPath()
    ctx.arc(fita.x + dx, y, raio * (0.55 + profundidade * 0.6), 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(fita.x - dx, y, raio * (1.15 - profundidade * 0.6), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.shadowBlur = 0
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
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  for (const fita of fitas) desenharFita(fita, agora, dt)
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
  montarFitas()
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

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
 *
 * Ajuste do Roque em 2026-12-31 (#889): o dobro de fitas nas duas camadas
 * e um scanner detecta o gene X de tempos em tempos — um pedacinho de
 * uma fita fica vermelho (vermelho de alerta do tema, --cp-red), cercado
 * por cantos de escaner com linha de varredura e um aviso pequeno ao
 * lado, "Gene X Detectado". O ciclo do scanner é de 30s de animação
 * ativa, com 3 detecções garantidas por ciclo em cada camada, com
 * agendamentos independentes (pedido dele no mesmo dia): 3 nas fitas
 * laterais e outras 3 nas fitas atrás do texto — no PC até 6 por ciclo
 * somando as camadas, podendo ocasionalmente coincidir uma de cada; no
 * celular, 3 por ciclo na camada de trás. Dentro de cada camada, as
 * detecções são espaçadas de 8s a 12s, inclusive na virada de ciclo, e
 * nunca duas ao mesmo tempo. Cada evento dura 3s.
 */
const MARGEM_MINIMA = 64
const MAX_FITAS_POR_LADO = 8 // o dobro das 4 do piloto (#889)
const PASSO = 7 // distância vertical entre pontos da hélice, em px
const CICLO_SCANNER_S = 30 // ciclo de agendamento do scanner, em segundos
const EVENTOS_SCANNER_POR_CICLO = 3 // detecções garantidas por ciclo em cada camada (#889)
const DURACAO_SCANNER_S = 3
const SEGMENTO_SCANNER_PX = 42 // comprimento do pedacinho vermelho
const VERMELHO_ALERTA: [number, number, number] = [255, 0, 60] // --cp-red
const CIANO_SCANNER: [number, number, number] = [0, 240, 255] // --cp-cyan

type CamadaScanner = "lateral" | "fundo"

type Fita = {
  camada: CamadaScanner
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

type DestaqueScanner = {
  camada: CamadaScanner
  fita: Fita
  deslocamento: number // distância atrás da cabeça onde o segmento começa
  inicio: number // em segundos de animação ativa
}

const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)")

let canvas: HTMLCanvasElement | null = null
let ctx: CanvasRenderingContext2D | null = null
let fitas: Fita[] = []
let raf = 0
let ultimoQuadro = 0
let corRgb: [number, number, number] = [252, 238, 9]
// Relógio do scanner: só avança com a animação rodando (aba oculta ou
// movimento reduzido congelam o ciclo junto com as fitas).
let tempoAtivo = 0
let destaques: DestaqueScanner[] = []
// Um agendamento por camada, independentes entre si (#889): as 3
// detecções laterais não têm relação com as 3 de trás do texto. A
// defasagem inicial da camada de trás só evita que as duas nasçam
// sempre juntas ao abrir a página; depois disso cada uma segue o seu
// sorteio, e uma lateral pode ocasionalmente coincidir com uma de trás.
type AgendamentoScanner = { eventos: number[]; proximoCicloEm: number }
const DESLOCAMENTO_CAMADA_S: Record<CamadaScanner, number> = { lateral: 0, fundo: -3.5 }
const agendamentos: Record<CamadaScanner, AgendamentoScanner> = {
  lateral: { eventos: [], proximoCicloEm: -1 },
  fundo: { eventos: [], proximoCicloEm: -1 },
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

function novaFita(parcial: Partial<Fita>): Fita {
  return {
    camada: "fundo",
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
  // As fitas são remontadas (resize, navegação, tema): um destaque em
  // andamento apontaria para uma fita que não existe mais.
  destaques = []
  const larguraTela = window.innerWidth
  const { esquerda, direita } = margens()

  // Camada distante, atrás do texto: fitas largas, lentas e bem
  // transparentes, espalhadas pela tela inteira. No celular é a única
  // camada e continua sutil (alfa máximo baixo, sem glow). Contagem
  // dobrada em 2026-12-31: 6 no celular, 10 no PC (antes 3 e 5).
  const totalFundo = larguraTela < 700 ? 6 : 10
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
  // Densidade dobrada em 2026-12-31: uma fita a cada 22px de margem
  // (antes 44px), com teto de 8 por lado (antes 4).
  const lados: Array<{ inicio: number; largura: number }> = [
    { inicio: 0, largura: esquerda },
    { inicio: larguraTela - direita, largura: direita },
  ]
  for (const lado of lados) {
    if (lado.largura < MARGEM_MINIMA) continue
    const total = Math.min(MAX_FITAS_POR_LADO, Math.floor(lado.largura / 22))
    for (let i = 0; i < total; i++) {
      fitas.push(
        novaFita({
          camada: "lateral",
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

// Opacidade do destaque: entra em 0,3s, sai nos últimos 0,6s.
function envelopeScanner(destaque: DestaqueScanner): number {
  const decorrido = tempoAtivo - destaque.inicio
  const restante = DURACAO_SCANNER_S - decorrido
  return Math.max(0, Math.min(1, decorrido / 0.3, restante / 0.6))
}

function agendarCicloScanner(camada: CamadaScanner, inicioCiclo: number) {
  // 3 detecções garantidas por ciclo de 30s nesta camada, uma em cada
  // faixa de 10s do ciclo, com sorteio de ±1s dentro da faixa: na camada
  // lateral a primeira cai entre 4s e 6s do ciclo, na de trás entre 0,5s
  // e 2,5s (defasagem inicial), e o intervalo entre duas seguidas da
  // mesma camada fica sempre entre 8s e 12s — inclusive da última de um
  // ciclo para a primeira do seguinte, então não há rajada na virada nem
  // detecções simultâneas na mesma camada (o evento dura 3s).
  const agendamento = agendamentos[camada]
  const faixa = CICLO_SCANNER_S / EVENTOS_SCANNER_POR_CICLO // 10s por faixa
  for (let indice = 0; indice < EVENTOS_SCANNER_POR_CICLO; indice++) {
    agendamento.eventos.push(
      inicioCiclo +
        DESLOCAMENTO_CAMADA_S[camada] +
        faixa / 2 +
        indice * faixa +
        (Math.random() * 2 - 1),
    )
  }
  agendamento.eventos.sort((a, b) => a - b)
  agendamento.proximoCicloEm = inicioCiclo + CICLO_SCANNER_S
}

function tentarIniciarScanner(camada: CamadaScanner): boolean {
  const altura = window.innerHeight
  // Só fitas da própria camada: detecção lateral nunca migra para trás
  // do texto nem o contrário. Se nenhuma fita da camada estiver em
  // posição boa no instante agendado, a segunda passagem aceita uma
  // faixa vertical mais larga da mesma camada, para a detecção começar
  // na hora marcada em vez de atrasar e bagunçar a contagem do ciclo.
  const daCamada = fitas.filter((fita) => fita.camada === camada)
  const passagens: Array<{ topo: number; base: number }> = [
    { topo: 90, base: altura - 110 },
    { topo: 50, base: altura - 70 },
  ]
  for (const passagem of passagens) {
    const candidatas = [...daCamada]
    for (let i = candidatas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[candidatas[i], candidatas[j]] = [candidatas[j], candidatas[i]]
    }
    for (const fita of candidatas) {
      if (destaques.some((destaque) => destaque.fita === fita)) continue
      const maxDeslocamento = Math.min(150, fita.comprimento - SEGMENTO_SCANNER_PX - 30)
      if (maxDeslocamento < 35) continue
      for (let tentativa = 0; tentativa < 6; tentativa++) {
        const deslocamento = 35 + Math.random() * (maxDeslocamento - 35)
        const centroY = fita.cabeca - (deslocamento + SEGMENTO_SCANNER_PX / 2)
        const centroFinalY = centroY + fita.velocidade * DURACAO_SCANNER_S
        if (centroY > passagem.topo && centroY < passagem.base && centroFinalY < altura - 50) {
          destaques.push({ camada, fita, deslocamento, inicio: tempoAtivo })
          return true
        }
      }
    }
  }
  return false
}

function atualizarScanner(dt: number) {
  destaques = destaques.filter((destaque) => tempoAtivo - destaque.inicio < DURACAO_SCANNER_S)
  for (const camada of ["lateral", "fundo"] as CamadaScanner[]) {
    const agendamento = agendamentos[camada]
    if (!fitas.some((fita) => fita.camada === camada)) {
      // Sem fitas nesta camada (celular, sem margens): o agendamento
      // lateral simplesmente não aparece e não acumula — o relógio dele
      // congela junto, então ao surgir margem (redimensionar para PC) o
      // ciclo retoma de onde parou, sem rajada. Se ele ainda nem tinha
      // começado, começa quando a camada aparecer.
      if (agendamento.proximoCicloEm >= 0) {
        agendamento.eventos = agendamento.eventos.map((evento) => evento + dt)
        agendamento.proximoCicloEm += dt
      }
      destaques = destaques.filter((destaque) => destaque.camada !== camada)
      continue
    }
    if (agendamento.proximoCicloEm < 0) agendarCicloScanner(camada, tempoAtivo)
    if (tempoAtivo >= agendamento.proximoCicloEm) {
      agendarCicloScanner(camada, agendamento.proximoCicloEm)
    }
    while (agendamento.eventos.length && agendamento.eventos[0] <= tempoAtivo) {
      agendamento.eventos.shift()
      // Nunca dois destaques ao mesmo tempo na mesma camada: com o
      // espaçamento de 8s a 12s e duração de 3s isso não acontece no
      // caminho normal; se uma detecção atrasada encostar na seguinte,
      // ela espera a atual acabar em vez de ser descartada, para o ciclo
      // manter as 3 da camada. A outra camada não é afetada.
      const emAndamento = destaques.find((destaque) => destaque.camada === camada)
      if (emAndamento) {
        agendamento.eventos.push(emAndamento.inicio + DURACAO_SCANNER_S + 0.1)
        agendamento.eventos.sort((a, b) => a - b)
        break
      }
      // Sem fita elegível da camada no instante (todas fora da tela),
      // tenta de novo em 1,5s — continua contando para o mesmo ciclo e
      // não invade a outra camada.
      if (!tentarIniciarScanner(camada)) {
        agendamento.eventos.push(tempoAtivo + 1.5)
        agendamento.eventos.sort((a, b) => a - b)
        break
      }
    }
  }
}

function desenharFita(fita: Fita, agora: number, dt: number) {
  if (!ctx) return
  const altura = window.innerHeight
  fita.cabeca += fita.velocidade * dt
  if (fita.cabeca - fita.comprimento > altura) {
    fita.cabeca = -Math.random() * altura * 0.35
  }
  const [r, g, b] = corRgb
  const [vr, vg, vb] = VERMELHO_ALERTA
  const tempo = agora / 1000
  const pontos = Math.floor(fita.comprimento / PASSO)
  const destaque = destaques.find((item) => item.fita === fita)
  const envelope = destaque ? envelopeScanner(destaque) : 0
  for (let i = 0; i <= pontos; i++) {
    const y = fita.cabeca - i * PASSO
    if (y < -PASSO || y > altura + PASSO) continue
    const fracao = i / pontos // 0 na cabeça, 1 no fim do rastro
    const alfa = fita.alfa * (1 - fracao) * (1 - fracao)
    // Pedacinho detectado pelo scanner: fica vermelho e bem mais visível
    // que o resto da fita — inclusive na camada transparente do celular.
    const distancia = i * PASSO
    const noSegmento =
      destaque !== undefined &&
      envelope > 0 &&
      distancia >= destaque.deslocamento &&
      distancia <= destaque.deslocamento + SEGMENTO_SCANNER_PX
    if (alfa < 0.004 && !noSegmento) continue
    // Dupla hélice: dois fios em fases opostas, ligados por degraus.
    const angulo = fita.fase + tempo * fita.giro + y * 0.045
    const dx = Math.sin(angulo) * fita.largura
    const profundidade = (Math.cos(angulo) + 1) / 2 // 0 atrás, 1 na frente
    if (noSegmento) {
      const alfaVermelho = Math.max(alfa, 0.9 * envelope)
      ctx.fillStyle = `rgba(${vr}, ${vg}, ${vb}, ${alfaVermelho.toFixed(3)})`
      ctx.shadowColor = `rgba(${vr}, ${vg}, ${vb}, ${(0.8 * envelope).toFixed(3)})`
      ctx.shadowBlur = 8
    } else if (i === 0 && fita.brilho) {
      ctx.fillStyle = "rgba(254, 249, 195, 0.95)"
      ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.85)`
      ctx.shadowBlur = 10
    } else {
      ctx.shadowBlur = 0
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alfa.toFixed(3)})`
    }
    // Degrau entre os fios, mais fraco que os fios.
    if (i % 3 === 0 && Math.abs(dx) > 2) {
      ctx.strokeStyle = noSegmento
        ? `rgba(${vr}, ${vg}, ${vb}, ${(0.55 * envelope).toFixed(3)})`
        : `rgba(${r}, ${g}, ${b}, ${(alfa * 0.45).toFixed(3)})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(fita.x - dx, y)
      ctx.lineTo(fita.x + dx, y)
      ctx.stroke()
    }
    const raio = (fita.brilho ? 1.9 : 2.4) * (noSegmento ? 1.3 : 1)
    ctx.beginPath()
    ctx.arc(fita.x + dx, y, raio * (0.55 + profundidade * 0.6), 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(fita.x - dx, y, raio * (1.15 - profundidade * 0.6), 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.shadowBlur = 0
}

// Cantos de escaner, linha de varredura e o aviso pequeno ao lado do
// segmento vermelho. Tudo no mesmo canvas aria-hidden: não intercepta
// clique, não entra na busca nem na extração de texto e não é repetido
// para leitor de tela.
function desenharDestaqueScanner(destaque: DestaqueScanner) {
  if (!ctx) return
  const envelope = envelopeScanner(destaque)
  if (envelope <= 0) return
  const { fita } = destaque
  const centroY = fita.cabeca - (destaque.deslocamento + SEGMENTO_SCANNER_PX / 2)
  const meiaLargura = fita.largura + 14
  const meiaAltura = SEGMENTO_SCANNER_PX / 2 + 10
  const esquerda = fita.x - meiaLargura
  const direita = fita.x + meiaLargura
  const topo = centroY - meiaAltura
  const base = centroY + meiaAltura
  const canto = 9
  const [cr, cg, cb] = CIANO_SCANNER
  const [vr, vg, vb] = VERMELHO_ALERTA
  ctx.save()
  // Cantos do escaner, com pulso discreto.
  const pulso = 0.75 + 0.25 * Math.sin((tempoAtivo - destaque.inicio) * 6)
  ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(0.9 * envelope * pulso).toFixed(3)})`
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(esquerda, topo + canto)
  ctx.lineTo(esquerda, topo)
  ctx.lineTo(esquerda + canto, topo)
  ctx.moveTo(direita - canto, topo)
  ctx.lineTo(direita, topo)
  ctx.lineTo(direita, topo + canto)
  ctx.moveTo(direita, base - canto)
  ctx.lineTo(direita, base)
  ctx.lineTo(direita - canto, base)
  ctx.moveTo(esquerda + canto, base)
  ctx.lineTo(esquerda, base)
  ctx.lineTo(esquerda, base - canto)
  ctx.stroke()
  // Linha de varredura descendo dentro da moldura.
  const varreduraY = topo + (((tempoAtivo - destaque.inicio) * 34) % (meiaAltura * 2))
  ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(0.45 * envelope).toFixed(3)})`
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(esquerda + 2, varreduraY)
  ctx.lineTo(direita - 2, varreduraY)
  ctx.stroke()
  // Aviso pequeno ao lado, do lado que couber na tela.
  const texto = "Gene X Detectado"
  ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
  const larguraCaixa = ctx.measureText(texto).width + 22
  const alturaCaixa = 18
  let caixaX = direita + 8
  if (caixaX + larguraCaixa > window.innerWidth - 6) {
    caixaX = esquerda - 8 - larguraCaixa
  }
  caixaX = Math.max(6, Math.min(caixaX, window.innerWidth - larguraCaixa - 6))
  const caixaY = Math.max(
    6,
    Math.min(centroY - alturaCaixa / 2, window.innerHeight - alturaCaixa - 6),
  )
  // Fio ligando a moldura ao aviso.
  ctx.strokeStyle = `rgba(${vr}, ${vg}, ${vb}, ${(0.7 * envelope).toFixed(3)})`
  ctx.beginPath()
  ctx.moveTo(caixaX > fita.x ? direita : esquerda, centroY)
  ctx.lineTo(caixaX > fita.x ? caixaX : caixaX + larguraCaixa, caixaY + alturaCaixa / 2)
  ctx.stroke()
  ctx.fillStyle = `rgba(10, 0, 4, ${(0.82 * envelope).toFixed(3)})`
  ctx.fillRect(caixaX, caixaY, larguraCaixa, alturaCaixa)
  ctx.strokeRect(caixaX, caixaY, larguraCaixa, alturaCaixa)
  // Ponto de alerta + texto.
  ctx.fillStyle = `rgba(${vr}, ${vg}, ${vb}, ${envelope.toFixed(3)})`
  ctx.beginPath()
  ctx.arc(caixaX + 8, caixaY + alturaCaixa / 2, 2.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = `rgba(255, 179, 193, ${envelope.toFixed(3)})`
  ctx.textBaseline = "middle"
  ctx.fillText(texto, caixaX + 15, caixaY + alturaCaixa / 2 + 0.5)
  ctx.restore()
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
  tempoAtivo += dt
  atualizarScanner(dt)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  for (const fita of fitas) desenharFita(fita, agora, dt)
  for (const destaque of destaques) desenharDestaqueScanner(destaque)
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

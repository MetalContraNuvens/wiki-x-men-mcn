// Sons de UI (#402): sintetizados via WebAudio — nenhum áudio extraído de
// jogo entra no repo (sem licença de redistribuição). Cada evento tem uma
// síntese própria desenhada para se aproximar auditivamente da referência
// nomeada na especificação sonora da issue:
//   hover (mouse)          -> ui_menu_hover.wav
//   clique simples         -> ui_menu_mouse_click.wav
//   pressão de botão       -> ui_menu_onpress.wav
//   abrir painel/expansível -> ui_menu_open.wav
//   fechar                 -> ui_menu_close.wav
//   entrar de seção (SPA)  -> ui_menu_enter.wav
//   sair/voltar de seção   -> ui_menu_exit.wav
//   confirmação importante -> ui_main_menu_cc_confirmation.wav
// Política: nada toca antes da primeira interação; hover só de mouse (nunca
// por foco de teclado); um som por gesto, sem cascata na navegação SPA;
// volume discreto; mudo persistente nos dois temas (localStorage).

const MUTE_KEY = "ui-sounds-muted"
let audioCtx: AudioContext | null = null
let unlocked = false
let lastHoverAt = 0
let lastHoverTarget: Element | null = null
let lastSoundAt = 0

function isMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === "1"
  } catch {
    return false
  }
}

function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0")
  } catch {
    // sem storage: mudo vale só para a sessão
  }
}

function ensureContext(): AudioContext | null {
  if (!unlocked || isMuted()) return null
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    audioCtx = new Ctor()
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume()
  }
  return audioCtx
}

// Trava global anti-cascata: um gesto, um som. Eventos que disparam em
// sequência (clique + navegação SPA, abrir + foco) não empilham efeitos.
function claimSoundSlot(): boolean {
  const now = performance.now()
  if (now - lastSoundAt < 120) return false
  lastSoundAt = now
  return true
}

type ToneSpec = {
  type: OscillatorType
  from: number
  to: number
  durationMs: number
  gain: number
  delayMs?: number
  filterHz?: number
}

function tone(spec: ToneSpec) {
  const ctx = ensureContext()
  if (!ctx) return
  const start = ctx.currentTime + (spec.delayMs ?? 0) / 1000
  const dur = spec.durationMs / 1000
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = spec.type
  osc.frequency.setValueAtTime(spec.from, start)
  osc.frequency.exponentialRampToValueAtTime(Math.max(spec.to, 1), start + dur)
  gain.gain.setValueAtTime(spec.gain, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur)
  if (spec.filterHz) {
    const filter = ctx.createBiquadFilter()
    filter.type = "lowpass"
    filter.frequency.value = spec.filterHz
    osc.connect(filter).connect(gain).connect(ctx.destination)
  } else {
    osc.connect(gain).connect(ctx.destination)
  }
  osc.start(start)
  osc.stop(start + dur + 0.02)
}

// Ruído curto filtrado: o "clique" mecânico que acompanha vários efeitos.
function noiseClick(durationMs: number, gainPeak: number, filterHz: number, delayMs = 0) {
  const ctx = ensureContext()
  if (!ctx) return
  const start = ctx.currentTime + delayMs / 1000
  const dur = durationMs / 1000
  const buffer = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = "bandpass"
  filter.frequency.value = filterHz
  filter.Q.value = 1.2
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(gainPeak, start)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur)
  source.connect(filter).connect(gain).connect(ctx.destination)
  source.start(start)
}

// ui_menu_hover: tick agudo curtíssimo e discreto, quase só o ataque.
function hoverSound() {
  tone({ type: "square", from: 2100, to: 1750, durationMs: 30, gain: 0.008, filterHz: 5200 })
}

// ui_menu_mouse_click: clique mecânico seco com corpo curto descendente.
function clickSound() {
  if (!claimSoundSlot()) return
  noiseClick(18, 0.05, 3400)
  tone({ type: "square", from: 1500, to: 700, durationMs: 55, gain: 0.02, filterHz: 3800 })
}

// ui_menu_onpress: pressão mais grave e encorpada que o clique simples,
// para botões com ação distinta (busca, tema, gráfico, copiar).
function onpressSound() {
  if (!claimSoundSlot()) return
  noiseClick(24, 0.06, 2200)
  tone({ type: "triangle", from: 620, to: 300, durationMs: 90, gain: 0.045 })
  tone({ type: "square", from: 1240, to: 900, durationMs: 45, gain: 0.014, filterHz: 3600 })
}

// ui_menu_open: varredura ascendente curta, sensação de painel abrindo.
function openSound() {
  if (!claimSoundSlot()) return
  tone({ type: "sawtooth", from: 520, to: 1180, durationMs: 110, gain: 0.016, filterHz: 2600 })
  noiseClick(20, 0.03, 3000, 70)
}

// ui_menu_close: varredura descendente, espelho do abrir.
function closeSound() {
  if (!claimSoundSlot()) return
  tone({ type: "sawtooth", from: 1080, to: 460, durationMs: 100, gain: 0.015, filterHz: 2400 })
  noiseClick(18, 0.028, 2600, 60)
}

// ui_menu_enter: transição de entrada de seção — dois degraus ascendentes.
function enterSound() {
  if (!claimSoundSlot()) return
  tone({ type: "square", from: 880, to: 880, durationMs: 55, gain: 0.018, filterHz: 4200 })
  tone({
    type: "square",
    from: 1320,
    to: 1320,
    durationMs: 80,
    gain: 0.018,
    delayMs: 60,
    filterHz: 4200,
  })
}

// ui_menu_exit: degraus descendentes ao sair/voltar de seção.
function exitSound() {
  if (!claimSoundSlot()) return
  tone({ type: "square", from: 1170, to: 1170, durationMs: 55, gain: 0.016, filterHz: 4000 })
  tone({
    type: "square",
    from: 780,
    to: 780,
    durationMs: 85,
    gain: 0.016,
    delayMs: 60,
    filterHz: 4000,
  })
}

// ui_main_menu_cc_confirmation: confirmação de ação importante — acorde
// curto de duas notas com brilho, o efeito mais "cheio" do conjunto.
function confirmationSound() {
  if (!claimSoundSlot()) return
  tone({ type: "triangle", from: 1046, to: 1046, durationMs: 140, gain: 0.04 })
  tone({ type: "triangle", from: 1568, to: 1568, durationMs: 190, gain: 0.04, delayMs: 85 })
  tone({
    type: "sine",
    from: 3136,
    to: 3136,
    durationMs: 160,
    gain: 0.012,
    delayMs: 85,
  })
}

function isInteractive(el: Element | null): Element | null {
  if (!el) return null
  return el.closest("a, button, summary, .callout-title, [role='button'], input[type='checkbox']")
}

// Botões com ação distinta da navegação simples: pressão, não clique.
const ONPRESS_SELECTOR =
  ".darkmode, .search-button, .graph-button, .reader-mode, .clipboard-button, .toc-header, .explorer-toggle"

// Instalação idempotente (#456): o setup é chamado na carga direta E no
// "nav" inicial do roteador SPA (notifyNav), e de novo a cada navegação.
// Sem trava, cada chamada registrava um handler de clique no botão de
// mudo e o clique alternava duas vezes, anulando-se — o botão "não
// funcionava" na primeira página e voltava a funcionar após trocar de
// página. A trava NÃO pode depender do addCleanup da SPA: se este script
// roda antes do spa.inline.ts, window.addCleanup ainda não existe, o
// cleanup nunca é registrado e uma trava global nunca destravaria (o
// botão novo da página seguinte ficaria invisível, sem posicionamento).
// Por isso: listeners globais (document/window, que persistem entre
// navegações) instalam uma vez só; posicionamento, render e o handler do
// botão rodam a cada setup, com marca por elemento (dataset), como no
// SolicitarAjuste. Nó reaproveitado pelo morph já está marcado e
// posicionado; nó novo nasce sem marca e é ligado na hora.
let uiSoundsGlobalInstalado = false

function renderToggle(toggle: HTMLButtonElement) {
  const muted = isMuted()
  // Ícone ligado/desligado é alternado por CSS via aria-pressed.
  toggle.setAttribute("aria-pressed", muted ? "true" : "false")
  toggle.setAttribute("aria-label", muted ? "Som desligado" : "Som ligado")
  toggle.setAttribute("title", muted ? "Som desligado" : "Som ligado")
}

// O componente nasce no beforeBody (registro central em quartz.ts), mas o
// botão mora na toolbar, logo depois do lua/sol do alternador de tema:
// move o nó para um item flex irmão do .darkmode (reaproveitando o item
// se ele já existir de uma página anterior). Sem .darkmode na página, o
// botão fica onde nasceu (a classe só o torna visível).
function placeToggle(toggle: HTMLButtonElement) {
  if (toggle.parentElement?.classList.contains("ui-sounds-toolbar-item")) {
    toggle.classList.add("ui-sounds-toggle-toolbar")
    return
  }
  const existente = document.querySelector(".ui-sounds-toolbar-item")
  if (existente) {
    existente.append(toggle)
  } else {
    const anchor = document.querySelector(".darkmode")?.parentElement
    if (anchor) {
      const item = document.createElement("div")
      item.className = "ui-sounds-toolbar-item"
      item.style.cssText =
        "flex-grow: 0; flex-shrink: 1; flex-basis: auto; order: 0; align-self: center; justify-self: center;"
      anchor.after(item)
      item.append(toggle)
    }
  }
  toggle.classList.add("ui-sounds-toggle-toolbar")
}

function setupUiSounds() {
  const toggle = document.querySelector<HTMLButtonElement>("[data-ui-sounds-toggle]")
  if (toggle) {
    placeToggle(toggle)
    renderToggle(toggle)
    if (toggle.dataset.uiSoundsBound !== "1") {
      toggle.dataset.uiSoundsBound = "1"
      toggle.addEventListener("click", () => {
        unlocked = true
        setMuted(!isMuted())
        renderToggle(toggle)
        // Religar o som é a confirmação audível de que ele voltou.
        if (!isMuted()) confirmationSound()
      })
    }
  }
  if (uiSoundsGlobalInstalado) return
  uiSoundsGlobalInstalado = true

  const unlock = () => {
    unlocked = true
  }
  // Hover: só mouse de verdade. Foco de teclado nunca dispara hover, e
  // touch não tem hover. Trava anti-repetição ao atravessar menus.
  const onPointerOver = (event: PointerEvent) => {
    if (!unlocked || isMuted()) return
    if (event.pointerType !== "mouse") return
    const target = isInteractive(event.target as Element)
    if (!target || target === lastHoverTarget) return
    const now = performance.now()
    if (now - lastHoverAt < 110) return
    lastHoverAt = now
    lastHoverTarget = target
    hoverSound()
  }
  // Abrir/fechar expansíveis: details/callout decide pelo estado novo,
  // lido no próximo frame depois que o clique alternou o elemento.
  const expandableState = (target: Element): boolean | null => {
    const details = target.closest("details")
    if (details) return details.open
    const callout = target.closest(".callout")
    if (callout) return !callout.classList.contains("is-collapsed")
    const folder = target.closest(".folder-container, .explorer")
    if (folder) return null
    return null
  }
  const onClick = (event: MouseEvent) => {
    unlocked = true
    const target = isInteractive(event.target as Element)
    if (!target) return
    // O botão de mudo tem handler próprio; o nó pode ser outro a cada
    // navegação SPA, então a exclusão é pelo seletor, não pela referência.
    if (target.closest("[data-ui-sounds-toggle]")) return
    // Expansível: abrir/fechar tem efeito próprio, não clique genérico.
    if (target.matches("summary, .callout-title")) {
      requestAnimationFrame(() => {
        const open = expandableState(target)
        if (open === true) openSound()
        else if (open === false) closeSound()
        else clickSound()
      })
      return
    }
    // Botão com ação distinta: pressão. Copiar confirma a ação.
    if (target.closest(".clipboard-button")) {
      confirmationSound()
      return
    }
    if (target.closest(ONPRESS_SELECTOR)) {
      onpressSound()
      return
    }
    // Link interno com navegação SPA: entrar de seção substitui o clique
    // (um som por gesto, sem cascata clique+transição).
    const link = target.closest("a")
    if (link) {
      const href = link.getAttribute("href") ?? ""
      const internal =
        href !== "" &&
        !href.startsWith("#") &&
        !/^(https?:)?\/\//.test(href) &&
        link.target !== "_blank"
      if (internal) {
        enterSound()
        return
      }
    }
    clickSound()
  }
  // Voltar/avançar do navegador: sair de seção. A navegação SPA comum já
  // soou no clique (enter), então aqui nada dispara em cascata.
  const onPopState = () => {
    if (!unlocked || isMuted()) return
    exitSound()
  }
  document.addEventListener("pointerdown", unlock, { once: true })
  document.addEventListener("keydown", unlock, { once: true })
  document.addEventListener("pointerover", onPointerOver)
  document.addEventListener("click", onClick)
  window.addEventListener("popstate", onPopState)
  // Sem addCleanup de propósito (#456): estes listeners vivem em
  // document/window e valem para todas as páginas da sessão; removê-los
  // na navegação dependeria de o addCleanup existir na hora do setup.
}

document.addEventListener("nav", setupUiSounds)
setupUiSounds()

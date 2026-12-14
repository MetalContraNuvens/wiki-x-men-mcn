// Sons de UI (#402): sintetizados via WebAudio — nenhum áudio extraído de
// jogo. Política: nada toca antes da primeira interação do usuário; depois
// disso hover/clique em links e menus soam, com mudo persistente nos dois
// temas (localStorage). Volume baixo; hover com trava anti-repetição para
// não virar metralhadora ao atravessar menus.

const MUTE_KEY = "ui-sounds-muted";
let audioCtx: AudioContext | null = null;
let unlocked = false;
let lastHoverAt = 0;
let lastHoverTarget: Element | null = null;

function isMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

function setMuted(muted: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
  } catch {
    // sem storage: mudo vale só para a sessão
  }
}

function ensureContext(): AudioContext | null {
  if (!unlocked || isMuted()) return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

// Tick metálico curto: oscilador quadrado agudo com queda rápida de
// frequência e envelope curto — caráter de confirmação de menu, sem sample.
function blip(
  freqStart: number,
  freqEnd: number,
  durationMs: number,
  gainPeak: number,
) {
  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(freqEnd, 1),
    now + durationMs / 1000,
  );
  gain.gain.setValueAtTime(gainPeak, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationMs / 1000 + 0.02);
}

function hoverSound() {
  blip(1900, 1400, 45, 0.015);
}

function clickSound() {
  blip(2400, 900, 80, 0.035);
}

function isInteractive(el: Element | null): Element | null {
  if (!el) return null;
  return el.closest(
    "a, button, summary, .callout-title, [role='button'], input[type='checkbox']",
  );
}

function setupUiSounds() {
  const toggle = document.querySelector<HTMLButtonElement>(
    "[data-ui-sounds-toggle]",
  );
  const renderToggle = () => {
    if (!toggle) return;
    const muted = isMuted();
    // Ícone ligado/desligado é alternado por CSS via aria-pressed.
    toggle.setAttribute("aria-pressed", muted ? "true" : "false");
    toggle.setAttribute("aria-label", muted ? "Som desligado" : "Som ligado");
    toggle.setAttribute("title", muted ? "Som desligado" : "Som ligado");
  };
  // O componente nasce no beforeBody (registro central em quartz.ts), mas o
  // botão mora na toolbar, logo depois do lua/sol do alternador de tema:
  // move o nó para um item flex irmão do .darkmode. Sem .darkmode na
  // página, o botão fica onde nasceu (a classe só o torna visível).
  const placeToggle = () => {
    if (!toggle || toggle.classList.contains("ui-sounds-toggle-toolbar"))
      return;
    const darkmode = document.querySelector(".darkmode");
    const anchor = darkmode?.parentElement;
    if (anchor) {
      const item = document.createElement("div");
      item.className = "ui-sounds-toolbar-item";
      item.style.cssText =
        "flex-grow: 0; flex-shrink: 1; flex-basis: auto; order: 0; align-self: center; justify-self: center;";
      anchor.after(item);
      item.append(toggle);
    }
    toggle.classList.add("ui-sounds-toggle-toolbar");
  };
  placeToggle();
  renderToggle();

  const unlock = () => {
    unlocked = true;
  };
  const onPointerOver = (event: PointerEvent) => {
    if (!unlocked || isMuted()) return;
    if (event.pointerType === "touch") return;
    const target = isInteractive(event.target as Element);
    if (!target || target === lastHoverTarget) return;
    const now = performance.now();
    if (now - lastHoverAt < 90) return;
    lastHoverAt = now;
    lastHoverTarget = target;
    hoverSound();
  };
  const onClick = (event: MouseEvent) => {
    unlocked = true;
    const target = isInteractive(event.target as Element);
    if (!target) return;
    if (toggle && target === toggle) return;
    clickSound();
  };
  const onToggleClick = () => {
    unlocked = true;
    setMuted(!isMuted());
    renderToggle();
    if (!isMuted()) clickSound();
  };

  document.addEventListener("pointerdown", unlock, { once: true });
  document.addEventListener("keydown", unlock, { once: true });
  document.addEventListener("pointerover", onPointerOver);
  document.addEventListener("click", onClick);
  toggle?.addEventListener("click", onToggleClick);

  window.addCleanup?.(() => {
    document.removeEventListener("pointerover", onPointerOver);
    document.removeEventListener("click", onClick);
    toggle?.removeEventListener("click", onToggleClick);
  });
}

document.addEventListener("nav", setupUiSounds);
setupUiSounds();

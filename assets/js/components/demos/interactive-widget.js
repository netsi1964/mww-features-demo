/* ==========================================================================
   <mww-interactive-widget> — viewport interactive-widget, simulated
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "On-screen keyboard vs. layout",
    mode: "interactive-widget",
    show: "Show keyboard",
    hide: "Hide keyboard",
    placeholder: "Message…",
    send: "Send",
    keyboard: "keyboard",
    keyboardOpen: "keyboard is up",
    resize: "interactive-widget=resizes-content",
    visual: "interactive-widget=resizes-visual",
    overlay: "interactive-widget=overlays-content",
    verdictResize: "The layout viewport shrinks, so the composer stays visible.",
    verdictHidden: "The composer is behind the keyboard — your send button is gone.",
    note: "Chromium lets the meta tag decide. On other engines the keyboard behaviour is whatever the platform does; the demo is a simulation.",
    chat: "Harbour crew",
    messages: ["Tide is turning at 17:40", "Bring the long lens", "I'll be at the pier"],
  },
  da: {
    stage: "Tastatur vs. layout",
    mode: "interactive-widget",
    show: "Vis tastatur",
    hide: "Skjul tastatur",
    placeholder: "Besked…",
    send: "Send",
    keyboard: "tastatur",
    keyboardOpen: "tastaturet er fremme",
    resize: "interactive-widget=resizes-content",
    visual: "interactive-widget=resizes-visual",
    overlay: "interactive-widget=overlays-content",
    verdictResize: "Layout-viewporten krymper, så skrivefeltet bliver synligt.",
    verdictHidden: "Skrivefeltet ligger bag tastaturet — send-knappen er væk.",
    note: "Chromium lader meta-taggen bestemme. På andre motorer gør platformen, som den plejer; demoen er en simulation.",
    chat: "Havneholdet",
    messages: ["Vandet vender 17.40", "Tag den lange linse med", "Jeg står på molen"],
  },
  es: {
    stage: "Teclado vs. layout",
    mode: "interactive-widget",
    show: "Mostrar teclado",
    hide: "Ocultar teclado",
    placeholder: "Mensaje…",
    send: "Enviar",
    keyboard: "teclado",
    keyboardOpen: "el teclado está arriba",
    resize: "interactive-widget=resizes-content",
    visual: "interactive-widget=resizes-visual",
    overlay: "interactive-widget=overlays-content",
    verdictResize: "El viewport de layout se encoge, así que el compositor sigue visible.",
    verdictHidden: "El compositor está detrás del teclado: tu botón de enviar desapareció.",
    note: "Chromium deja decidir al meta. En otros motores el teclado hace lo que hace la plataforma; la demo es una simulación.",
    chat: "Tripulación",
    messages: ["La marea cambia a las 17:40", "Trae el objetivo largo", "Estaré en el muelle"],
  },
  ch: {
    stage: "软键盘 vs. 布局",
    mode: "interactive-widget",
    show: "显示键盘",
    hide: "隐藏键盘",
    placeholder: "消息…",
    send: "发送",
    keyboard: "键盘",
    keyboardOpen: "键盘弹起",
    resize: "interactive-widget=resizes-content",
    visual: "interactive-widget=resizes-visual",
    overlay: "interactive-widget=overlays-content",
    verdictResize: "布局视口缩小，输入框仍然可见。",
    verdictHidden: "输入框被键盘盖住——发送按钮不见了。",
    note: "Chromium 让 meta 决定。其他引擎按平台默认来；这个演示是模拟。",
    chat: "港口小队",
    messages: ["17:40 潮水转向", "带上长焦", "我在码头"],
  },
};

export class InteractiveWidgetDemo extends DemoElement {
  static demo = "interactiveWidget";
  static prefix = "iw";
  static defaults = { mode: "resizes-content" };
  static strings = STR;

  static css = `
    .iw-grid { display: grid; gap: .7rem; place-items: center; }
    @container lab (min-width: 44rem) { .iw-grid { grid-template-columns: minmax(0,16rem) minmax(0,1fr); align-items: start; } }

    .iw-phone { position: relative; width: 100%; max-width: 240px; aspect-ratio: 9 / 16; border-radius: 26px; border: 6px solid #1c2026; background: #0b0e13; overflow: hidden; box-shadow: 0 24px 50px -30px #000, 0 0 0 1px #2a313b; }
    .iw-app { position: absolute; inset: 0; display: grid; grid-template-rows: auto 1fr auto; transition: bottom var(--dur-2) var(--ease); bottom: 0; }
    .iw-head { padding: .55rem .6rem; border-bottom: 1px solid var(--line-soft); font-size: .62rem; color: var(--text); background: rgba(255,255,255,.03); }
    .iw-body { padding: .5rem .55rem; display: grid; gap: .3rem; align-content: start; overflow: hidden; }
    .iw-msg { max-width: 85%; padding: .3rem .45rem; border-radius: 8px; font-size: .58rem; line-height: 1.35; background: rgba(255,255,255,.06); color: var(--dim); justify-self: start; }
    .iw-msg:nth-child(2) { justify-self: end; background: rgba(201,255,74,.14); color: var(--text); }
    .iw-composer { display: flex; gap: .3rem; padding: .35rem; border-top: 1px solid var(--line-soft); background: rgba(0,0,0,.25); }
    .iw-input { flex: 1; min-width: 0; border: 1px solid var(--line); border-radius: 999px; background: var(--bg-2); padding: .28rem .55rem; font-size: .56rem; color: var(--faint); }
    .iw-send { border: 0; border-radius: 50%; width: 22px; height: 22px; background: var(--accent); color: var(--accent-ink); font-size: .5rem; display: grid; place-items: center; }
    .iw-kb { position: absolute; left: 0; right: 0; bottom: 0; height: 42%; background: #171d26; border-top: 1px solid var(--line-bright); transform: translateY(101%); transition: transform var(--dur-2) var(--ease-out); display: grid; grid-template-columns: repeat(9, 1fr); gap: 3px; padding: 6px; align-content: start; z-index: 3; }
    .iw-kb[data-open="true"] { transform: translateY(0); }
    .iw-kb i { height: 12px; border-radius: 3px; background: rgba(255,255,255,.09); }
    .iw-phone[data-mode="resizes-content"] .iw-app[data-kb="true"] { bottom: 42%; }

    .iw-side { display: grid; gap: .5rem; width: 100%; }
    .iw-verdict { padding: .55rem .65rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: var(--well); font-size: .72rem; line-height: 1.45; color: var(--dim); }
    .iw-verdict[data-ok="false"] { border-color: rgba(255,125,125,.32); background: rgba(255,125,125,.07); color: var(--red); }
    .iw-verdict[data-ok="true"] { border-color: rgba(95,224,140,.3); background: rgba(95,224,140,.06); color: var(--green); }
  `;

  controls() {
    return this.segmented({
      key: "mode",
      label: this.s("mode"),
      options: [
        { value: "resizes-content", label: "content" },
        { value: "resizes-visual", label: "visual" },
        { value: "overlays-content", label: "overlay" },
      ],
    });
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="iw-grid">
      <div class="iw-phone" data-phone data-mode="resizes-content">
        <div class="iw-app" data-app data-kb="false">
          <div class="iw-head">${esc(this.s("chat"))}</div>
          <div class="iw-body">${this.s("messages").map((m) => `<span class="iw-msg">${esc(m)}</span>`).join("")}</div>
          <div class="iw-composer">
            <span class="iw-input">${esc(this.s("placeholder"))}</span>
            <span class="iw-send">↑</span>
          </div>
        </div>
        <div class="iw-kb" data-kb-panel data-open="false">${'<i></i>'.repeat(27)}</div>
      </div>

      <div class="iw-side">
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="toggle">${esc(this.s("show"))}</button>
        </div>
        <div class="iw-verdict" data-verdict></div>
        <span class="mono-label" data-meta></span>
      </div>
    </div>`;
  }

  afterRender() {
    this._open = false;
    this.$('[data-action="toggle"]').addEventListener("click", () => this.toggle());
    this.paint();
  }

  toggle() {
    this._open = !this._open;
    this.applyKeyboard();
  }

  applyKeyboard() {
    this.$("[data-kb-panel]").dataset.open = String(this._open);
    this.$("[data-app]").dataset.kb = String(this._open);
    this.$('[data-action="toggle"]').textContent = this._open ? this.s("hide") : this.s("show");
    const safe = this.state.mode === "resizes-content" || !this._open;
    const verdict = this.$("[data-verdict]");
    verdict.dataset.ok = String(safe);
    verdict.textContent = safe ? this.s("verdictResize") : this.s("verdictHidden");
    this.$("[data-phone]").dataset.mode = this.state.mode;
    this.$("[data-meta]").textContent = `<meta name="viewport" content="…, ${this.state.mode}">`;
    this.setStatus(
      this.state.mode === "resizes-content"
        ? "resizes-content"
        : this._open
          ? this.s("verdictHidden")
          : this.state.mode,
      safe ? "ok" : "warn"
    );
  }

  paint() {
    this.applyKeyboard();
  }

  update() {
    this.applyKeyboard();
  }

  code() {
    return `<!-- the meta tag decides who wins -->
<meta name="viewport"
      content="width=device-width, initial-scale=1, ${this.state.mode}">

/* resizes-content   → the layout viewport shrinks
   resizes-visual    → only the visual viewport shrinks
   overlays-content  → the keyboard covers the page */

/* layouts that survive all three:
   - pin the composer with position: sticky inside a flex column
   - use 100dvh and let the keyboard change it
   - or listen to visualViewport.resize and translate */`;
  }
}

customElements.define("mww-interactive-widget", InteractiveWidgetDemo);
export const tag = "mww-interactive-widget";

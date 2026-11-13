/* ==========================================================================
   <mww-install-element> — the proposed declarative <install>
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Proposal · <install src>",
    installed: "Pretend it is already installed",
    markup: "Markup",
    install: "Install app",
    done: "Installed",
    proposal: "proposal",
    note: "The element would own the button, the prompt and the state. Because it is not shipped yet, the browser below is a stand-in.",
    states: "States",
    available: "available",
    pending: "installing…",
    unavailable: "unsupported",
    hint: "Toggle the switch to see the disabled state a real element would show.",
  },
  da: {
    stage: "Forslag · <install src>",
    installed: "Lad som om den er installeret",
    markup: "Markup",
    install: "Installer app",
    done: "Installeret",
    proposal: "forslag",
    note: "Elementet ville eje knappen, prompten og tilstanden. Da det ikke er udgivet, er browseren nedenfor en stand-in.",
    states: "Tilstande",
    available: "tilgængelig",
    pending: "installerer…",
    unavailable: "ikke understøttet",
    hint: "Slå kontakten til for at se den deaktiverede tilstand, et rigtigt element ville vise.",
  },
  es: {
    stage: "Propuesta · <install src>",
    installed: "Fingir que ya está instalada",
    markup: "Marcado",
    install: "Instalar app",
    done: "Instalada",
    proposal: "propuesta",
    note: "El elemento sería dueño del botón, del prompt y del estado. Como no está publicado, el navegador de abajo es un sustituto.",
    states: "Estados",
    available: "disponible",
    pending: "instalando…",
    unavailable: "no soportado",
    hint: "Activa el interruptor para ver el estado desactivado que mostraría un elemento real.",
  },
  ch: {
    stage: "提案 · <install src>",
    installed: "假装已经安装",
    markup: "标记",
    install: "安装应用",
    done: "已安装",
    proposal: "提案",
    note: "这个元素会自己负责按钮、提示和状态。因为还没发布，下面的浏览器只是替身。",
    states: "状态",
    available: "可用",
    pending: "安装中…",
    unavailable: "不支持",
    hint: "打开开关，看真实元素会显示的禁用状态。",
  },
};

export class InstallElementDemo extends DemoElement {
  static demo = "installElement";
  static prefix = "ie";
  static defaults = { installed: false };
  static strings = STR;

  static css = `
    .ie-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .ie-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }
    .ie-mock { border: 1px solid var(--line); border-radius: var(--r-3); background: var(--panel-a); padding: .8rem; display: grid; gap: .5rem; }
    .ie-bar { display: flex; align-items: center; gap: .5rem; }
    .ie-icon { width: 34px; height: 34px; border-radius: 9px; background: linear-gradient(150deg, #c9ff4a, #6db322); color: #0a0c0f; display: grid; place-items: center; font-weight: 700; }
    .ie-bar strong { font-size: .8rem; }
    .ie-bar span { display: block; font-family: var(--font-mono); font-size: .54rem; color: var(--faint); }
    .ie-install { margin-left: auto; appearance: none; border: 1px solid var(--line-bright); border-radius: var(--r-pill); background: rgba(255,255,255,.05); color: var(--text); padding: .4rem .7rem; font-size: .7rem; cursor: pointer; }
    .ie-install[data-done="true"] { background: rgba(95,224,140,.12); border-color: rgba(95,224,140,.35); color: var(--green); cursor: default; }
    .ie-states { display: flex; gap: .3rem; flex-wrap: wrap; }
  `;

  controls() {
    return `${this.toggle({ key: "installed", label: this.s("installed"), hint: this.s("hint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="ie-grid">
      <div class="ie-mock">
        <div class="ie-bar">
          <span class="ie-icon">F</span>
          <div><strong>Field Notes</strong><span>whatpwacando.today</span></div>
          <button class="ie-install" type="button" data-action="install">${esc(this.s("install"))}</button>
        </div>
        <div class="ie-states">
          <span class="badge" data-tone="warn">${esc(this.s("proposal"))}</span>
          <span class="badge" data-state>${esc(this.s("available"))}</span>
        </div>
        <span class="mono-label">${esc(this.s("states"))}</span>
        <code style="font-family:var(--font-mono);font-size:.6rem;color:var(--faint)">available · pending · installed · unsupported</code>
      </div>

      <div class="box">
        <h4 class="box-title">${esc(this.s("markup"))}</h4>
        <pre class="code" style="max-height:11rem;border:1px solid var(--line-soft);border-radius:8px"><code data-markup></code></pre>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="install"]').addEventListener("click", () => {
      if (this.state.installed) return;
      this.set("installed", true);
    });
    this.paint();
  }

  paint() {
    const btn = this.$('[data-action="install"]');
    if (!btn) return;
    btn.dataset.done = String(this.state.installed);
    btn.textContent = this.state.installed ? this.s("done") : this.s("install");
    btn.disabled = this.state.installed;
    this.$("[data-state]").textContent = this.state.installed ? this.s("done") : this.s("available");
    this.$("[data-markup]").textContent = `<install src="/manifest.json"></install>

<!-- the browser renders a button, asks for the
     install, and reflects the state: -->
<install src="/manifest.json" installed></install>`;
    this.setStatus(
      this.state.installed ? this.s("done") : this.s("proposal"),
      this.state.installed ? "ok" : "warn"
    );
  }

  update() {
    this.paint();
  }

  code() {
    return `<!-- the whole API, if the proposal lands -->
<install src="/manifest.json"></install>

<!-- installed becomes a reflected attribute -->
<install src="/manifest.json" installed></install>

/* what you would style */
install {
  display: inline-flex;
  border-radius: 999px;
}
install:not([installed]) { background: lime; color: black; }`;
  }
}

customElements.define("mww-install-element", InstallElementDemo);
export const tag = "mww-install-element";

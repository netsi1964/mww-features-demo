/* ==========================================================================
   <mww-declarative-shadow-dom> — template shadowrootmode
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Parsed → styled → alive",
    mode: "How the shadow root is created",
    declarative: "declarative",
    js: "attachShadow()",
    parsed: "shadow root present before any script",
    noFlash: "styles apply during parsing",
    slot: "slotted content works",
    yes: "yes",
    no: "no",
    markup: "The markup",
    note: "The top card is built by parsing HTML. The bottom one is upgraded by JavaScript. Both end up as the same component, but only the first is rendered before hydration.",
    hint: "Switch to attachShadow() to see the difference a script makes.",
    cardTitle: "Tide table",
    cardBody: "High water 17:40 · wind 4 m/s",
    slotText: "slotted from the light DOM",
    unsupported: "Declarative Shadow DOM is not supported here.",
  },
  da: {
    stage: "Parset → stylet → levende",
    mode: "Hvordan shadow root'en oprettes",
    declarative: "deklarativ",
    js: "attachShadow()",
    parsed: "shadow root findes før noget script",
    noFlash: "styles virker under parsing",
    slot: "slotted indhold virker",
    yes: "ja",
    no: "nej",
    markup: "Markupen",
    note: "Det øverste kort bygges ved at parse HTML. Det nederste opgraderes af JavaScript. Begge ender som samme komponent, men kun det første er renderet før hydration.",
    hint: "Skift til attachShadow() for at se forskellen et script gør.",
    cardTitle: "Vandstandstabel",
    cardBody: "Højvande 17.40 · vind 4 m/s",
    slotText: "slottet fra light DOM",
    unsupported: "Declarative Shadow DOM understøttes ikke her.",
  },
  es: {
    stage: "Parseado → con estilos → vivo",
    mode: "Cómo se crea el shadow root",
    declarative: "declarativo",
    js: "attachShadow()",
    parsed: "shadow root antes de cualquier script",
    noFlash: "los estilos aplican al parsear",
    slot: "el contenido slotted funciona",
    yes: "sí",
    no: "no",
    markup: "El marcado",
    note: "La tarjeta de arriba se construye parseando HTML. La de abajo la mejora JavaScript. Ambas acaban siendo el mismo componente, pero solo la primera está renderizada antes de la hidratación.",
    hint: "Cambia a attachShadow() para ver la diferencia que hace un script.",
    cardTitle: "Tabla de mareas",
    cardBody: "Pleamar 17:40 · viento 4 m/s",
    slotText: "slotted desde el light DOM",
    unsupported: "Declarative Shadow DOM no está disponible aquí.",
  },
  ch: {
    stage: "解析 → 带样式 → 可交互",
    mode: "shadow root 是怎么建的",
    declarative: "声明式",
    js: "attachShadow()",
    parsed: "任何脚本之前就有 shadow root",
    noFlash: "解析时就带上样式",
    slot: "slot 内容正常",
    yes: "是",
    no: "否",
    markup: "标记",
    note: "上面那张卡片是解析 HTML 建出来的，下面那张由 JavaScript 升级。最终是同一个组件，但只有第一张在水合之前就渲染好了。",
    hint: "切到 attachShadow()，看看脚本带来的差别。",
    cardTitle: "潮汐表",
    cardBody: "高潮 17:40 · 风速 4 m/s",
    slotText: "来自 light DOM 的 slot 内容",
    unsupported: "这里不支持声明式 Shadow DOM。",
  },
};

export class DeclarativeShadowDomDemo extends DemoElement {
  static demo = "declarativeShadowDom";
  static prefix = "dsd";
  static defaults = { mode: "declarative" };
  static strings = STR;

  static css = `
    .dsd-grid { display: grid; gap: .6rem; }
    @container lab (min-width: 44rem) { .dsd-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }
    .dsd-slot { min-height: 7.5rem; border: 1px dashed var(--line); border-radius: var(--r-2); display: grid; place-items: center; padding: .5rem; }
    .dsd-slot > * { width: 100%; }
    .dsd-facts { display: grid; gap: .2rem; margin-top: .4rem; }
    .dsd-fact { display: flex; justify-content: space-between; gap: .5rem; font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
    .dsd-fact b { color: var(--text); font-weight: 400; }
    .dsd-fact[data-ok="true"] b { color: var(--green); }
    .dsd-fact[data-ok="false"] b { color: var(--red); }
  `;

  controls() {
    return `${this.segmented({
      key: "mode",
      label: this.s("mode"),
      options: [
        { value: "declarative", label: this.s("declarative") },
        { value: "js", label: this.s("js") },
      ],
    })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="dsd-grid">
      <div class="stack">
        <span class="mono-label">${this.state.mode === "declarative" ? esc(this.s("declarative")) : esc(this.s("js"))}</span>
        <div class="dsd-slot" data-slot></div>
        <div class="dsd-facts">
          <div class="dsd-fact" data-fact="root"><span>${esc(this.s("parsed"))}</span><b>—</b></div>
          <div class="dsd-fact" data-fact="style"><span>${esc(this.s("noFlash"))}</span><b>—</b></div>
          <div class="dsd-fact" data-fact="slot"><span>${esc(this.s("slot"))}</span><b>—</b></div>
        </div>
      </div>
      <div class="stack">
        <span class="mono-label">${esc(this.s("markup"))}</span>
        <pre class="code" style="max-height:16rem;border:1px solid var(--line-soft);border-radius:8px"><code data-code></code></pre>
      </div>
    </div>`;
  }

  afterRender() {
    this.paint();
  }

  paint() {
    const slot = this.$("[data-slot]");
    const title = this.s("cardTitle");
    const body = this.s("cardBody");
    const slotText = this.s("slotText");

    const css = `<style>
      .card { border: 1px solid var(--line); border-radius: 12px; padding: .7rem; background: #141920; color: #f4f2ec; }
      .card strong { display: block; font-size: .82rem; }
      .card p { margin: .2rem 0 0; font-size: .68rem; color: #a8acb4; }
      .card small { display: block; margin-top: .4rem; font-family: ui-monospace, monospace; font-size: .55rem; color: #c9ff4a; }
    </style>`;

    if (this.state.mode === "declarative") {
      const html = `<div class="host">
        <template shadowrootmode="open">${css}
          <div class="card"><strong>${esc(title)}</strong><p>${esc(body)}</p><slot></slot></div>
        </template>
        <small>${esc(slotText)}</small>
      </div>`;
      // Chrome only parses declarative shadow DOM from setHTMLUnsafe()
      if (typeof slot.setHTMLUnsafe === "function") slot.setHTMLUnsafe(html);
      else slot.innerHTML = html;
      const host = slot.querySelector(".host");
      const root = host?.shadowRoot;
      this.setFact("root", Boolean(root));
      this.setFact("style", Boolean(root?.querySelector(".card")));
      this.setFact("slot", Boolean(root?.querySelector("slot")));
      this.$("[data-code]").textContent = `<div class="host">
  <template shadowrootmode="open">
    <style>…</style>
    <div class="card">
      <strong>${title}</strong>
      <p>${body}</p>
      <slot></slot>
    </div>
  </template>
  <small>${slotText}</small>
</div>`;
    } else {
      slot.innerHTML = `<div class="host"><small>${esc(slotText)}</small></div>`;
      const host = slot.querySelector(".host");
      host.attachShadow({ mode: "open" }).innerHTML = `${css}
        <div class="card"><strong>${esc(title)}</strong><p>${esc(body)}</p><slot></slot></div>`;
      this.setFact("root", Boolean(host.shadowRoot));
      this.setFact("style", Boolean(host.shadowRoot?.querySelector(".card")));
      this.setFact("slot", Boolean(host.shadowRoot?.querySelector("slot")));
      this.$("[data-code]").textContent = `const host = document.querySelector('.host');
host.attachShadow({ mode: 'open' }).innerHTML = \`
  <style>…</style>
  <div class="card">…</div>
\`;`;
    }

    this.setStatus(
      this.state.mode === "declarative" ? "shadowrootmode" : "attachShadow()",
      "ok"
    );
  }

  setFact(key, ok) {
    const row = this.$(`[data-fact="${key}"]`);
    if (!row) return;
    row.dataset.ok = String(ok);
    row.querySelector("b").textContent = ok ? this.s("yes") : this.s("no");
  }

  update() {
    this.paint();
  }

  code() {
    return `<!-- the browser parses this into a shadow root -->
<div class="host">
  <template shadowrootmode="open">
    <style>.card { … }</style>
    <div class="card">…</div>
  </template>
</div>

/* no attachShadow(), no FOUC, no JS to
   render it — only behaviour needs hydration */`;
  }
}

customElements.define("mww-declarative-shadow-dom", DeclarativeShadowDomDemo);
export const tag = "mww-declarative-shadow-dom";

/* ==========================================================================
   <mww-scroll-driven> — animation-timeline: scroll() and view()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Scroll position → animation",
    timeline: "Timeline",
    scroll: "scroll()",
    view: "view()",
    progress: "scroll progress",
    reveal: "cards reveal when they enter",
    css: "The CSS",
    supported: "scroll-driven animations",
    fallback: "scroll listener fallback",
    note: "The bar and the cards are driven by the browser's scroll position, not by a scroll handler on the main thread.",
    hint: "Scroll inside the frame — the animation follows, with no JavaScript doing the maths.",
    title: "Field notes",
    line: "The browser already knows where the scroll is. These keyframes read it directly.",
  },
  da: {
    stage: "Scrollposition → animation",
    timeline: "Timeline",
    scroll: "scroll()",
    view: "view()",
    progress: "scroll-fremdrift",
    reveal: "kort vises når de kommer ind",
    css: "CSS'en",
    supported: "scroll-drevne animationer",
    fallback: "scroll-lytter-fallback",
    note: "Bjælken og kortene styres af browserens scrollposition, ikke af en scroll-handler på main thread.",
    hint: "Scroll inde i rammen — animationen følger med, uden JavaScript der regner.",
    title: "Feltnoter",
    line: "Browseren ved allerede, hvor scrollen er. Keyframes læser den direkte.",
  },
  es: {
    stage: "Posición de scroll → animación",
    timeline: "Línea de tiempo",
    scroll: "scroll()",
    view: "view()",
    progress: "progreso del scroll",
    reveal: "las tarjetas aparecen al entrar",
    css: "El CSS",
    supported: "animaciones ligadas al scroll",
    fallback: "listener de scroll",
    note: "La barra y las tarjetas las mueve la posición de scroll del navegador, no un handler en el hilo principal.",
    hint: "Desplázate dentro del marco: la animación sigue sin JavaScript calculando.",
    title: "Notas de campo",
    line: "El navegador ya sabe dónde está el scroll. Estos keyframes lo leen directamente.",
  },
  ch: {
    stage: "滚动位置 → 动画",
    timeline: "时间线",
    scroll: "scroll()",
    view: "view()",
    progress: "滚动进度",
    reveal: "卡片进入时出现",
    css: "CSS",
    supported: "滚动驱动动画",
    fallback: "滚动监听回退",
    note: "进度条和卡片由浏览器的滚动位置驱动，而不是主线程上的滚动处理器。",
    hint: "在框里滚动——动画跟着走，没有 JavaScript 在算。",
    title: "田野笔记",
    line: "浏览器本来就知道滚到哪了。这些关键帧直接读它。",
  },
};

export class ScrollDrivenDemo extends DemoElement {
  static demo = "scrollDriven";
  static prefix = "sd";
  static defaults = { timeline: "view" };
  static strings = STR;

  static css = `
    .sd-frame { position: relative; border: 1px solid var(--line); border-radius: var(--r-2); background: #0e1218; overflow: hidden; }
    .sd-track { position: absolute; inset: 0 0 auto; height: 4px; background: var(--line-soft); z-index: 2; }
    .sd-bar { height: 100%; width: 100%; background: linear-gradient(90deg, var(--accent), var(--cyan)); transform-origin: 0 50%; scale: 0 1; }
    .sd-scroll { height: 15rem; overflow: auto; padding: 1rem .8rem; scrollbar-width: thin; }
    .sd-stack { display: grid; gap: .5rem; }
    .sd-card { border: 1px solid var(--line); border-radius: 10px; background: var(--panel-a); padding: .6rem .7rem; display: grid; gap: .2rem; }
    .sd-card strong { font-size: .74rem; }
    .sd-card p { margin: 0; font-size: .64rem; line-height: 1.5; color: var(--dim); }
    .sd-spacer { height: 3rem; }

    @supports (animation-timeline: view()) {
      .sd-bar {
        animation: sd-progress linear both;
        animation-timeline: scroll(nearest block);
      }
      .sd-card {
        animation: sd-in linear both;
        animation-timeline: view();
        animation-range: entry 10% cover 32%;
      }
      .sd-frame[data-timeline="scroll"] .sd-card { animation: none; }
    }
    @keyframes sd-progress { to { scale: 1 1; } }
    @keyframes sd-in {
      from { opacity: .15; translate: 0 18px; scale: .97; }
      to { opacity: 1; translate: 0 0; scale: 1; }
    }
  `;

  controls() {
    return this.segmented({
      key: "timeline",
      label: this.s("timeline"),
      options: [
        { value: "view", label: this.s("view") },
        { value: "scroll", label: this.s("scroll") },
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
    return `<div class="sd-frame" data-frame data-timeline="view">
      <div class="sd-track"><div class="sd-bar" data-bar></div></div>
      <div class="sd-scroll" data-scroll>
        <div class="sd-stack">
          ${Array.from({ length: 7 })
            .map(
              (_, i) =>
                `<div class="sd-card"><strong>${esc(this.s("title"))} ${i + 1}</strong><p>${esc(this.s("line"))}</p></div>`
            )
            .join("")}
          <div class="sd-spacer"></div>
        </div>
      </div>
    </div>
    <span class="mono-label">${esc(this.s("css"))}</span>
    <pre class="code" style="max-height:11rem;border:1px solid var(--line-soft);border-radius:8px"><code data-css></code></pre>`;
  }

  afterRender() {
    this._supported = CSS.supports("animation-timeline", "view()");
    this.$("[data-scroll]").addEventListener("scroll", () => this.fallbackBar(), { passive: true });
    this.paint();
  }

  fallbackBar() {
    if (this._supported) return;
    const scroller = this.$("[data-scroll]");
    const max = scroller.scrollHeight - scroller.clientHeight;
    const p = max > 0 ? scroller.scrollTop / max : 0;
    this.$("[data-bar]").style.scale = `${Math.max(0.001, p)} 1`;
  }

  paint() {
    this.$("[data-frame]").dataset.timeline = this.state.timeline;
    this.$("[data-css]").textContent = `.progress {
  animation: grow linear both;
  animation-timeline: scroll(nearest block);
}

.card {
  animation: fade-in linear both;
  animation-timeline: view();
  animation-range: entry 10% cover 32%;
}

/* ${this._supported ? "no JavaScript" : "this browser needs the fallback listener"} */`;
    this.setStatus(this._supported ? this.s("supported") : this.s("fallback"), this._supported ? "ok" : "warn");
  }

  update() {
    this.paint();
  }

  code() {
    return `/* tie the keyframes to a scroller */
.progress {
  animation: grow linear both;
  animation-timeline: scroll(nearest block);
}

@keyframes grow { to { scale: 1 1; } }

/* or to an element crossing the viewport */
.card {
  animation: fade-in linear both;
  animation-timeline: view();
  animation-range: entry 10% cover 32%;
}

/* runs off the main thread — no scroll listener */`;
  }
}

customElements.define("mww-scroll-driven", ScrollDrivenDemo);
export const tag = "mww-scroll-driven";

/* ==========================================================================
   <mww-mpa-transitions> — cross-document view transitions, simulated
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Page A → Page B",
    navigate: "Navigate",
    reset: "Reset",
    css: "Both documents need this",
    note: "Cross-document transitions do not need JavaScript. Put @view-transition in both documents, match the names, and the browser animates across a real navigation.",
    hint: "The two panels stand in for two separate documents; the shared card is the element carrying the name.",
    list: "Reports",
    detail: "Q3 report",
    back: "Back to reports",
    hero: "Q3 in review",
    supported: "supported",
    unsupported: "not supported here",
    shared: "view-transition-name: hero",
    speed: "Animation",
    arrived: "navigated to page B",
    resetDone: "back on page A",
  },
  da: {
    stage: "Side A → side B",
    navigate: "Naviger",
    reset: "Nulstil",
    css: "Begge dokumenter skal bruge dette",
    note: "Transitions på tværs af dokumenter kræver ikke JavaScript. Sæt @view-transition i begge dokumenter, match navnene, og browseren animerer over en rigtig navigation.",
    hint: "De to paneler forestiller to separate dokumenter; det delte kort er elementet med navnet.",
    list: "Rapporter",
    detail: "Q3-rapport",
    back: "Tilbage til rapporter",
    hero: "Q3 i review",
    supported: "understøttet",
    unsupported: "ikke understøttet her",
    shared: "view-transition-name: hero",
    speed: "Animation",
    arrived: "navigerede til side B",
    resetDone: "tilbage på side A",
  },
  es: {
    stage: "Página A → página B",
    navigate: "Navegar",
    reset: "Reiniciar",
    css: "Ambos documentos necesitan esto",
    note: "Las transiciones entre documentos no necesitan JavaScript. Pon @view-transition en ambos, haz coincidir los nombres y el navegador anima una navegación real.",
    hint: "Los dos paneles representan dos documentos; la tarjeta compartida es el elemento con el nombre.",
    list: "Informes",
    detail: "Informe Q3",
    back: "Volver a informes",
    hero: "Q3 en revisión",
    supported: "compatible",
    unsupported: "no compatible aquí",
    shared: "view-transition-name: hero",
    speed: "Animación",
    arrived: "navegó a la página B",
    resetDone: "de vuelta en la página A",
  },
  ch: {
    stage: "页面 A → 页面 B",
    navigate: "导航",
    reset: "重置",
    css: "两个文档都需要这段",
    note: "跨文档过渡不需要 JavaScript。两个文档都写 @view-transition，让名字对上，浏览器就会在真实导航上做动画。",
    hint: "两个面板代表两个独立文档；共享卡片就是带名字的那个元素。",
    list: "报告",
    detail: "Q3 报告",
    back: "返回报告列表",
    hero: "Q3 回顾",
    supported: "支持",
    unsupported: "这里不支持",
    shared: "view-transition-name: hero",
    speed: "动画时长",
    arrived: "已导航到页面 B",
    resetDone: "回到页面 A",
  },
};

export class MpaTransitionsDemo extends DemoElement {
  static demo = "mpaTransitions";
  static prefix = "mpa";
  static defaults = { speed: 480 };
  static strings = STR;

  static css = `
    .mp-stage { position: relative; display: grid; gap: .5rem; grid-template-columns: 1fr 1fr; }
    .mp-page { border: 1px solid var(--line); border-radius: var(--r-2); overflow: hidden; background: var(--panel-a); min-height: 12rem; display: grid; grid-template-rows: auto 1fr; }
    .mp-chrome { display: flex; align-items: center; gap: .25rem; padding: .3rem .4rem; border-bottom: 1px solid var(--line-soft); background: rgba(255,255,255,.03); }
    .mp-chrome i { width: 5px; height: 5px; border-radius: 50%; background: var(--line-bright); }
    .mp-chrome span { margin-left: .3rem; font-family: var(--font-mono); font-size: .48rem; color: var(--faint); }
    .mp-body { padding: .5rem; display: grid; gap: .3rem; align-content: start; }
    .mp-body b { font-size: .62rem; }
    .mp-slot { border: 1px dashed var(--line); border-radius: 6px; min-height: 2rem; font-family: var(--font-mono); font-size: .48rem; color: var(--faint); display: grid; place-items: center; text-align: center; padding: .2rem; }
    .mp-hero { position: absolute; left: 0; top: 0; border-radius: 8px; background: linear-gradient(140deg, rgba(201,255,74,.22), rgba(201,255,74,.04)); border: 1px solid rgba(201,255,74,.35); display: grid; place-content: center; text-align: center; font-size: .62rem; color: var(--text); pointer-events: none; z-index: 3; }
    .mp-hero span { font-family: var(--font-mono); font-size: .46rem; color: var(--accent); }
    .mp-actions { display: flex; flex-wrap: wrap; gap: .3rem; }
  `;

  controls() {
    return `${this.range({ key: "speed", label: this.s("speed"), min: 220, max: 900, step: 20, unit: " ms" })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="stack">
      <div class="mp-stage" data-stage>
        <div class="mp-page" data-page-a>
          <div class="mp-chrome"><i></i><i></i><i></i><span>${esc(this.s("list"))}</span></div>
          <div class="mp-body">
            ${Array.from({ length: 4 })
              .map((_, i) => `<span class="mp-slot">${esc(i === 0 ? this.s("detail") : "row " + (i + 2))}</span>`)
              .join("")}
          </div>
        </div>
        <div class="mp-page" data-page-b>
          <div class="mp-chrome"><i></i><i></i><i></i><span>${esc(this.s("detail"))}</span></div>
          <div class="mp-body">
            <span class="mp-slot" data-slot-b>${esc(this.s("hero"))}</span>
            <span class="mp-slot">${esc(this.s("back"))}</span>
            <span class="mp-slot">chart</span>
            <span class="mp-slot">table</span>
          </div>
        </div>
        <div class="mp-hero" data-hero><span>${esc(this.s("shared"))}</span>${esc(this.s("hero"))}</div>
      </div>
      <div class="mp-actions">
        <button class="btn accent tiny" type="button" data-action="go">${esc(this.s("navigate"))}</button>
        <button class="btn ghost tiny" type="button" data-action="reset">${esc(this.s("reset"))}</button>
        <span class="badge" data-support></span>
      </div>
      <pre class="code" style="max-height:9rem;border:1px solid var(--line-soft);border-radius:8px"><code data-css></code></pre>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="go"]').addEventListener("click", () => this.go());
    this.$('[data-action="reset"]').addEventListener("click", () => this.reset());
    const supported = typeof document.startViewTransition === "function";
    this.$("[data-support]").textContent = supported ? this.s("supported") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = supported ? "ok" : "warn";
    requestAnimationFrame(() => this.reset());
  }

  slotA() {
    return this.$("[data-page-a] .mp-slot");
  }

  reset() {
    const hero = this.$("[data-hero]");
    const slot = this.slotA();
    if (!hero || !slot) return;
    const stage = this.$("[data-stage]").getBoundingClientRect();
    const rect = slot.getBoundingClientRect();
    Object.assign(hero.style, {
      left: `${rect.left - stage.left}px`,
      top: `${rect.top - stage.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    });
    this.$("[data-page-b]").style.opacity = "0.35";
    this.setStatus(this.s("resetDone"), "");
  }

  go() {
    const hero = this.$("[data-hero]");
    const from = this.slotA().getBoundingClientRect();
    const target = this.$("[data-slot-b]").getBoundingClientRect();
    const stage = this.$("[data-stage]").getBoundingClientRect();
    this.$("[data-page-b]").style.opacity = "1";
    const x = target.left - stage.left;
    const y = target.top - stage.top;

    const finish = () => {
      Object.assign(hero.style, { left: `${x}px`, top: `${y}px`, width: `${target.width}px`, height: `${target.height}px` });
      this.setStatus(this.s("arrived"), "ok");
    };

    if (typeof hero.animate === "function") {
      const anim = hero.animate(
        [
          { left: `${from.left - stage.left}px`, top: `${from.top - stage.top}px`, width: `${from.width}px`, height: `${from.height}px` },
          { left: `${x}px`, top: `${y}px`, width: `${target.width}px`, height: `${target.height}px` },
        ],
        { duration: Math.max(120, this.state.speed), easing: "cubic-bezier(.16,1,.3,1)" }
      );
      anim.onfinish = finish;
    } else {
      finish();
    }
  }

  update() {
    this.reset();
    this.$("[data-css]").textContent = `/* page-a.html and page-b.html */
@view-transition {
  navigation: auto;
}

/* the element that travels */
.hero {
  view-transition-name: hero;
}

/* optional: tune it */
::view-transition-group(hero) {
  animation-duration: 480ms;
  animation-timing-function: cubic-bezier(.16, 1, .3, 1);
}`;
  }

  code() {
    return `/* both documents */
@view-transition { navigation: auto; }

/* the shared element, same name in both */
.hero { view-transition-name: hero; }

/* no JavaScript, no SPA, just a link */
<a href="/reports/q3">Q3 in review</a>`;
  }
}

customElements.define("mww-mpa-transitions", MpaTransitionsDemo);
export const tag = "mww-mpa-transitions";

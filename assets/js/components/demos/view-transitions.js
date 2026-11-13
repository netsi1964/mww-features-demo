/* ==========================================================================
   <mww-view-transitions> — same-document view transitions
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Grid ↔ list, animated",
    layout: "Layout",
    grid: "grid",
    list: "list",
    supported: "startViewTransition available",
    unsupported: "No View Transition API — the change is instant",
    note: "The whole demo is one call around a DOM change. The browser snapshots before and after and animates the difference.",
    click: "Switch layout",
    album: "Harbour lights",
    artist: "Netsi · 2026",
    duration: "Group animation",
    fast: "140 ms",
    normal: "450 ms",
  },
  da: {
    stage: "Grid ↔ liste, animeret",
    layout: "Layout",
    grid: "grid",
    list: "liste",
    supported: "startViewTransition tilgængelig",
    unsupported: "Ingen View Transition API — skiftet er instant",
    note: "Hele demoen er ét kald omkring en DOM-ændring. Browseren tager snapshots før og efter og animerer forskellen.",
    click: "Skift layout",
    album: "Harbour lights",
    artist: "Netsi · 2026",
    duration: "Gruppe-animation",
    fast: "140 ms",
    normal: "450 ms",
  },
  es: {
    stage: "Cuadrícula ↔ lista, animado",
    layout: "Diseño",
    grid: "cuadrícula",
    list: "lista",
    supported: "startViewTransition disponible",
    unsupported: "Sin View Transition API: el cambio es instantáneo",
    note: "Toda la demo es una llamada alrededor de un cambio del DOM. El navegador captura antes y después y anima la diferencia.",
    click: "Cambiar diseño",
    album: "Harbour lights",
    artist: "Netsi · 2026",
    duration: "Animación del grupo",
    fast: "140 ms",
    normal: "450 ms",
  },
  ch: {
    stage: "网格 ↔ 列表，带动画",
    layout: "布局",
    grid: "网格",
    list: "列表",
    supported: "startViewTransition 可用",
    unsupported: "没有 View Transition API——切换是瞬时的",
    note: "整个演示就是一次调用包住一个 DOM 改动。浏览器前后各拍快照，然后对差异做动画。",
    click: "切换布局",
    album: "Harbour lights",
    artist: "Netsi · 2026",
    duration: "组动画",
    fast: "140 ms",
    normal: "450 ms",
  },
};

const TRACKS = [
  { name: "Harbour lights", meta: "Netsi", hue: 88 },
  { name: "Night drive", meta: "Kyst", hue: 210 },
  { name: "Low tide", meta: "Mole", hue: 160 },
  { name: "Signal", meta: "Netsi", hue: 268 },
  { name: "Ferry", meta: "Havn", hue: 40 },
  { name: "Buoy", meta: "Kyst", hue: 320 },
];

export class ViewTransitionsDemo extends DemoElement {
  static demo = "viewTransitions";
  static prefix = "vt";
  static defaults = { layout: "grid" };
  static strings = STR;

  static css = `
    .vt-stage { display: grid; gap: .6rem; }
    .vt-grid { display: grid; gap: .45rem; grid-template-columns: repeat(3, minmax(0,1fr)); }
    .vt-grid[data-layout="list"] { grid-template-columns: minmax(0,1fr); }
    .vt-card { display: flex; align-items: center; gap: .5rem; padding: .45rem; border: 1px solid var(--line); border-radius: var(--r-2); background: var(--panel-a); min-width: 0; }
    .vt-art { width: 34px; height: 34px; flex: 0 0 auto; border-radius: 7px; background: linear-gradient(150deg, hsl(var(--h) 70% 55%), hsl(var(--h) 60% 32%)); }
    .vt-meta { min-width: 0; display: grid; line-height: 1.2; }
    .vt-meta b { font-size: .68rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .vt-meta span { font-family: var(--font-mono); font-size: .5rem; color: var(--faint); }
    .vt-grid[data-layout="list"] .vt-card { padding: .6rem .7rem; }
    .vt-grid[data-layout="list"] .vt-art { width: 44px; height: 44px; }
    .vt-grid[data-layout="list"] .vt-meta b { font-size: .8rem; }
  `;

  controls() {
    return this.segmented({
      key: "layout",
      label: this.s("layout"),
      options: [
        { value: "grid", label: this.s("grid") },
        { value: "list", label: this.s("list") },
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
    return `<div class="vt-stage">
      <div class="vt-grid" data-grid data-layout="grid">
        ${TRACKS.map(
          (t) =>
            `<div class="vt-card"><span class="vt-art" style="--h:${t.hue}"></span><span class="vt-meta"><b>${esc(t.name)}</b><span>${esc(t.meta)}</span></span></div>`
        ).join("")}
      </div>
      <div class="row">
        <button class="btn accent tiny" type="button" data-action="switch">${esc(this.s("click"))}</button>
        <span class="badge" data-support></span>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = typeof document.startViewTransition === "function";
    if (this._supported) this.style.viewTransitionName = "mww-vt";
    this.$('[data-action="switch"]').addEventListener("click", () =>
      this.set("layout", this.state.layout === "grid" ? "list" : "grid")
    );
    this.$("[data-support]").textContent = this._supported ? this.s("supported") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = this._supported ? "ok" : "warn";
    this.setStatus(
      this._supported ? this.s("supported") : this.s("unsupported"),
      this._supported ? "ok" : "warn"
    );
  }

  update() {
    const grid = this.$("[data-grid]");
    if (!grid) return;
    const apply = () => {
      grid.dataset.layout = this.state.layout;
    };
    if (this._supported) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  code() {
    return `/* one call around the change */
document.startViewTransition(() => {
  grid.dataset.layout = '${this.state.layout}';
});

/* the host carries a name, so it morphs as one box */
.vt-demo {
  view-transition-name: mww-vt;
}

/* tune the morph */
::view-transition-group(mww-vt) {
  animation-duration: ${this._supported ? "450ms" : "0ms"};
}

/* shared elements work the same way: give a card
   view-transition-name: card-3 in both states */`;
  }
}

customElements.define("mww-view-transitions", ViewTransitionsDemo);
export const tag = "mww-view-transitions";

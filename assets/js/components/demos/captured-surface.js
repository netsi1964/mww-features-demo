/* ==========================================================================
   <mww-captured-surface> — CaptureController zoom / wheel forwarding
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Shared tab → controls",
    zoom: "Zoom on the shared surface",
    start: "Share my screen",
    stop: "Stop",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Reset",
    supported: "CaptureController",
    simulated: "simulated",
    note: "The presenter gets zoom and scroll controls for the surface they share, while the viewer keeps control of their own screen.",
    hint: "The mock page below stands in for the shared tab; with a real capture, the controls act on it.",
    idle: "not sharing",
    sharing: "sharing",
    shared: "Acme · Q3 report",
  },
  da: {
    stage: "Delt fane → kontroller",
    zoom: "Zoom på den delte flade",
    start: "Del min skærm",
    stop: "Stop",
    zoomIn: "Zoom ind",
    zoomOut: "Zoom ud",
    reset: "Nulstil",
    supported: "CaptureController",
    simulated: "simuleret",
    note: "Præsentatoren får zoom- og scroll-kontroller til den flade, de deler, mens seeren beholder kontrollen over sin egen skærm.",
    hint: "Mock-siden nedenfor står for den delte fane; ved en rigtig deling virker kontrollerne på den.",
    idle: "deler ikke",
    sharing: "deler",
    shared: "Acme · Q3-rapport",
  },
  es: {
    stage: "Pestaña compartida → controles",
    zoom: "Zoom en la superficie compartida",
    start: "Compartir mi pantalla",
    stop: "Parar",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    reset: "Reiniciar",
    supported: "CaptureController",
    simulated: "simulado",
    note: "Quien presenta obtiene zoom y scroll para la superficie que comparte, mientras el espectador mantiene el control de su pantalla.",
    hint: "La página simulada de abajo representa la pestaña compartida; con una captura real, los controles actúan sobre ella.",
    idle: "sin compartir",
    sharing: "compartiendo",
    shared: "Acme · informe Q3",
  },
  ch: {
    stage: "共享标签页 → 控制",
    zoom: "共享表面的缩放",
    start: "共享我的屏幕",
    stop: "停止",
    zoomIn: "放大",
    zoomOut: "缩小",
    reset: "重置",
    supported: "CaptureController",
    simulated: "模拟",
    note: "演示者可以缩放和滚动自己共享的表面，观看者仍然掌控自己的屏幕。",
    hint: "下面的模拟页面代表被共享的标签页；真正捕获时，这些控件作用在它上面。",
    idle: "未共享",
    sharing: "共享中",
    shared: "Acme · Q3 报告",
  },
};

export class CapturedSurfaceDemo extends DemoElement {
  static demo = "capturedSurface";
  static prefix = "cs";
  static defaults = { zoom: 100 };
  static strings = STR;

  static css = `
    .cs-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .cs-grid { grid-template-columns: minmax(0,1fr) 12rem; } }
    .cs-window { border: 1px solid var(--line); border-radius: var(--r-2); overflow: hidden; background: #0e1218; }
    .cs-chrome { display: flex; align-items: center; gap: .3rem; padding: .35rem .45rem; border-bottom: 1px solid var(--line-soft); background: rgba(255,255,255,.04); }
    .cs-chrome i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-bright); }
    .cs-chrome span { margin-left: .3rem; font-family: var(--font-mono); font-size: .52rem; color: var(--faint); }
    .cs-scroll { height: 11rem; overflow: auto; scrollbar-width: thin; }
    .cs-page { padding: .7rem; display: grid; gap: .45rem; transform-origin: 50% 0; transition: scale var(--dur-2) var(--ease); }
    .cs-page[data-zoom] { scale: var(--s, 1); }
    .cs-page h4 { margin: 0; font-size: .8rem; }
    .cs-page p { margin: 0; font-size: .66rem; line-height: 1.55; color: var(--dim); }
    .cs-page i { display: block; height: 26px; border-radius: 6px; background: rgba(255,255,255,.05); border: 1px solid var(--line-soft); }
    .cs-controls { display: grid; gap: .4rem; align-content: start; }
    .cs-pct { font-family: var(--font-mono); font-size: 1.4rem; font-weight: 300; font-variant-numeric: tabular-nums; }
  `;

  controls() {
    return this.range({ key: "zoom", label: this.s("zoom"), min: 50, max: 200, step: 5, unit: "%" });
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="cs-grid">
      <div class="cs-window">
        <div class="cs-chrome"><i></i><i></i><i></i><span>${esc(this.s("shared"))}</span></div>
        <div class="cs-scroll" data-scroll>
          <div class="cs-page" data-page data-zoom="true" style="--s:1">
            <h4>${esc(this.s("shared"))}</h4>
            ${Array.from({ length: 6 })
              .map((_, i) => `<p>${i % 2 ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit." : "Ut enim ad minim veniam, quis nostrud exercitation."}</p><i></i>`)
              .join("")}
          </div>
        </div>
      </div>

      <div class="cs-controls">
        <span class="cs-pct" data-pct>100%</span>
        <div class="row">
          <button class="btn tiny" type="button" data-action="out">−</button>
          <button class="btn tiny" type="button" data-action="in">+</button>
          <button class="btn ghost tiny" type="button" data-action="reset">${esc(this.s("reset"))}</button>
        </div>
        <button class="btn accent tiny" type="button" data-action="share">${esc(this.s("start"))}</button>
        <span class="badge" data-support></span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = "CaptureController" in window && Boolean(navigator.mediaDevices?.getDisplayMedia);
    this.$("[data-support]").textContent = this._supported ? this.s("supported") : this.s("simulated");
    this.$("[data-support]").dataset.tone = this._supported ? "ok" : "warn";
    this.$('[data-action="in"]').addEventListener("click", () => this.zoomBy(10));
    this.$('[data-action="out"]').addEventListener("click", () => this.zoomBy(-10));
    this.$('[data-action="reset"]').addEventListener("click", () => this.set("zoom", 100));
    this.$('[data-action="share"]').addEventListener("click", () => this.share());
    this.paint();
  }

  paint() {
    const pct = this.state.zoom;
    this.$("[data-pct]").textContent = `${pct}%`;
    this.$("[data-page]").style.setProperty("--s", String(pct / 100));
    this.setStatus(this._controller ? this.s("sharing") : this.s("idle"), this._controller ? "ok" : "");
  }

  zoomBy(delta) {
    this.set("zoom", Math.max(50, Math.min(200, this.state.zoom + delta)));
    const c = this._controller;
    if (c) {
      try {
        if (delta > 0) c.increaseZoomLevel?.();
        else c.decreaseZoomLevel?.();
        this.logLine(this.$("[data-log]"), delta > 0 ? "increaseZoomLevel()" : "decreaseZoomLevel()", "ok");
      } catch {
        /* no active capture */
      }
    } else {
      this.logLine(this.$("[data-log]"), `zoom → ${this.state.zoom}% · ${this.s("simulated")}`, "info");
    }
  }

  async share() {
    if (!this._supported) {
      this.logLine(this.$("[data-log]"), this.s("simulated"), "warn");
      this.setStatus(this.s("simulated"), "warn");
      return;
    }
    try {
      const controller = new CaptureController();
      controller.setFocusBehavior("no-focus-change");
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, controller });
      this._controller = controller;
      this._stream = stream;
      this.logLine(this.$("[data-log]"), "getDisplayMedia({ controller })", "ok");
      stream.getVideoTracks()[0].addEventListener("ended", () => this.stop());
      this.paint();
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
    }
  }

  stop() {
    this._stream?.getTracks().forEach((t) => t.stop());
    this._stream = null;
    this._controller = null;
    this.paint();
  }

  destroy() {
    this.stop();
  }

  update() {
    this.paint();
  }

  code() {
    return `const controller = new CaptureController();
controller.setFocusBehavior('no-focus-change');

const stream = await navigator.mediaDevices.getDisplayMedia({
  video: true,
  controller,
});

// the presenter can now drive the shared surface
controller.increaseZoomLevel();
controller.decreaseZoomLevel();
controller.resetZoomLevel();
controller.getSupportedZoomLevels();

// forward wheel events from the captured surface
controller.forwardWheel(scroller);

// current level: ${this.state.zoom}%`;
  }
}

customElements.define("mww-captured-surface", CapturedSurfaceDemo);
export const tag = "mww-captured-surface";

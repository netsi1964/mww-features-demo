/* ==========================================================================
   <mww-window-controls> — Window Controls Overlay on a simulated desktop app
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Title bar → app chrome",
    overlay: "window-controls-overlay",
    height: "Title bar height",
    content: "Title bar content",
    search: "search field",
    tabs: "tabs",
    status: "status line",
    drag: "Draggable region",
    geometry: "titlebar area",
    log: "geometrychange",
    appName: "Acme Reports",
    placeholder: "Search reports…",
    statusText: "3 tabs · offline cache 98%",
    chevron: "Toggle overlay",
    note: "env(titlebar-area-*) gives you the rectangle between the traffic lights and the window controls. Everything below is simulated geometry, since a real overlay only exists in an installed PWA.",
    supported: "WCO API present in this browser",
    unsupported: "No WCO API here — geometry simulated",
    values: "values",
    dragHint: "drag here to move the window",
    simulated: "simulated",
    hintEnv: "The four env() values follow the window size and the title bar height.",
  },
  da: {
    stage: "Titellinje → app-chrome",
    overlay: "window-controls-overlay",
    height: "Titellinjens højde",
    content: "Indhold i titellinjen",
    search: "søgefelt",
    tabs: "faner",
    status: "statuslinje",
    drag: "Trækbart område",
    geometry: "titlebar-område",
    log: "geometrychange",
    appName: "Acme Reports",
    placeholder: "Søg i rapporter…",
    statusText: "3 faner · offline-cache 98%",
    chevron: "Skift overlay",
    note: "env(titlebar-area-*) giver dig rektanglet mellem vinduesknapperne og kontrolknapperne. Alt nedenfor er simuleret geometri, da et rigtigt overlay kun findes i en installeret PWA.",
    supported: "WCO-API findes i denne browser",
    unsupported: "Ingen WCO-API her — geometrien er simuleret",
    values: "værdier",
    dragHint: "træk her for at flytte vinduet",
    simulated: "simuleret",
    hintEnv: "De fire env()-værdier følger vinduesstørrelsen og titellinjens højde.",
  },
  es: {
    stage: "Barra de título → chrome de la app",
    overlay: "window-controls-overlay",
    height: "Altura de la barra",
    content: "Contenido de la barra",
    search: "buscador",
    tabs: "pestañas",
    status: "línea de estado",
    drag: "Región arrastrable",
    geometry: "área de título",
    log: "geometrychange",
    appName: "Acme Reports",
    placeholder: "Buscar informes…",
    statusText: "3 pestañas · caché offline 98%",
    chevron: "Alternar overlay",
    note: "env(titlebar-area-*) te da el rectángulo entre los botones de ventana y los controles. Todo es geometría simulada, porque un overlay real solo existe en una PWA instalada.",
    supported: "API WCO presente en este navegador",
    unsupported: "Sin API WCO aquí: geometría simulada",
    values: "valores",
    dragHint: "arrastra aquí para mover la ventana",
    simulated: "simulado",
    hintEnv: "Los cuatro valores env() siguen el tamaño de la ventana y la altura de la barra.",
  },
  ch: {
    stage: "标题栏 → 应用界面",
    overlay: "window-controls-overlay",
    height: "标题栏高度",
    content: "标题栏内容",
    search: "搜索框",
    tabs: "标签页",
    status: "状态行",
    drag: "可拖动区域",
    geometry: "标题栏区域",
    log: "geometrychange",
    appName: "Acme Reports",
    placeholder: "搜索报告…",
    statusText: "3 个标签 · 离线缓存 98%",
    chevron: "切换 overlay",
    note: "env(titlebar-area-*) 给出窗口按钮和控制按钮之间的矩形。下面都是模拟几何，因为真实 overlay 只存在于已安装的 PWA 中。",
    supported: "此浏览器有 WCO API",
    unsupported: "这里没有 WCO API——几何是模拟的",
    values: "取值",
    dragHint: "在这里拖动可移动窗口",
    simulated: "模拟",
    hintEnv: "四个 env() 取值随窗口尺寸和标题栏高度变化。",
  },
};

export class WindowControlsDemo extends DemoElement {
  static demo = "wco";
  static prefix = "wco";
  static defaults = {
    overlay: true,
    height: 38,
    content: "search",
    drag: true,
    width: 460,
  };
  static strings = STR;

  static css = `
    .wco-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .wco-grid { grid-template-columns: minmax(0,1fr) minmax(0,.8fr); } }

    .wco-frame { padding: .5rem 0; overflow-x: auto; }
    .wco-win { width: var(--win-w, 460px); max-width: 100%; margin: 0 auto; border-radius: 10px; overflow: hidden; border: 1px solid var(--line-bright); box-shadow: 0 30px 60px -34px #000, 0 0 0 1px rgba(0,0,0,.6); background: #0e1218; }
    .wco-bar { position: relative; display: flex; align-items: center; gap: .5rem; height: var(--bar-h, 38px); padding: 0 .55rem; background: linear-gradient(180deg, #1b212a, #141920); border-bottom: 1px solid #0a0d11; }
    .wco-lights { display: flex; gap: 5px; flex: 0 0 auto; }
    .wco-lights i { width: 9px; height: 9px; border-radius: 50%; display: block; }
    .wco-lights i:nth-child(1) { background: #ff5f57; }
    .wco-lights i:nth-child(2) { background: #febc2e; }
    .wco-lights i:nth-child(3) { background: #28c840; }
    .wco-title { position: absolute; inset: 0; display: grid; place-items: center; font-size: .66rem; color: var(--faint); pointer-events: none; }
    .wco-win[data-overlay="true"] .wco-title { display: none; }

    .wco-area { flex: 1; min-width: 0; height: 100%; display: flex; align-items: center; }
    .wco-win[data-overlay="false"] .wco-area { visibility: hidden; }
    .wco-search { width: 100%; display: flex; align-items: center; gap: .35rem; padding: .22rem .5rem; border-radius: 5px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.08); font-size: .6rem; color: var(--faint); }
    .wco-search svg { width: 10px; height: 10px; opacity: .6; }
    .wco-tabs { display: flex; gap: 3px; min-width: 0; overflow: hidden; }
    .wco-tabs i { font-style: normal; font-family: var(--font-mono); font-size: .52rem; padding: .18rem .4rem; border-radius: 4px; background: rgba(255,255,255,.05); color: var(--faint); white-space: nowrap; }
    .wco-tabs i:first-child { background: rgba(201,255,74,.14); color: var(--accent); }
    .wco-statusline { font-family: var(--font-mono); font-size: .52rem; color: var(--faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .wco-win[data-drag="true"] .wco-area { cursor: grab; }
    .wco-win[data-drag="true"] .wco-area:hover { background: rgba(201,255,74,.05); }

    .wco-controls { display: flex; align-items: center; gap: .35rem; flex: 0 0 auto; }
    .wco-chevron { appearance: none; border: 0; background: rgba(255,255,255,.07); color: var(--dim); width: 18px; height: 18px; border-radius: 4px; display: grid; place-items: center; cursor: pointer; font-size: .6rem; }
    .wco-chevron:hover { background: rgba(201,255,74,.2); color: var(--accent); }
    .wco-winbtns { display: flex; gap: 4px; font-family: var(--font-mono); font-size: .55rem; color: #4d5560; }
    .wco-winbtns span { width: 11px; height: 11px; border-radius: 2px; border: 1px solid #333b46; display: grid; place-items: center; line-height: 1; }

    .wco-body { display: grid; grid-template-columns: 62px minmax(0,1fr); min-height: 8.5rem; background: #0b0f14; }
    .wco-side { border-right: 1px solid #141a22; padding: .45rem .35rem; display: grid; gap: 4px; align-content: start; }
    .wco-side i { display: block; height: 6px; border-radius: 3px; background: rgba(255,255,255,.07); }
    .wco-side i:nth-child(2) { width: 70%; background: rgba(201,255,74,.22); }
    .wco-main { padding: .55rem .6rem; display: grid; gap: 5px; align-content: start; }
    .wco-main b { font-size: .62rem; color: var(--dim); font-weight: 500; }
    .wco-main i { display: block; height: 26px; border-radius: 5px; background: rgba(255,255,255,.045); border: 1px solid #151b23; }
    .wco-main i:nth-child(3) { width: 82%; }

    .wco-geo { display: grid; gap: .2rem; font-family: var(--font-mono); font-size: .6rem; }
    .wco-geo div { display: flex; justify-content: space-between; gap: .5rem; padding: .22rem .1rem; border-bottom: 1px solid var(--line-soft); color: var(--faint); }
    .wco-geo b { color: var(--accent); font-weight: 400; }
    .wco-drag-hint { font-family: var(--font-mono); font-size: .54rem; color: var(--faint); text-align: center; }
  `;

  controls() {
    return `
      ${this.toggle({ key: "overlay", label: this.s("overlay") })}
      ${this.range({ key: "height", label: this.s("height"), min: 22, max: 64, step: 1, unit: "px" })}
      ${this.select({
        key: "content",
        label: this.s("content"),
        options: [
          { value: "search", label: this.s("search") },
          { value: "tabs", label: this.s("tabs") },
          { value: "status", label: this.s("status") },
        ],
      })}
      ${this.range({ key: "width", label: "window width", min: 300, max: 560, step: 4, unit: "px" })}
      ${this.toggle({ key: "drag", label: this.s("drag") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="wco-grid">
        <div class="wco-frame">
          <div class="wco-win" data-win data-overlay="true" data-drag="true">
            <div class="wco-bar" data-bar>
              <div class="wco-lights" aria-hidden="true"><i></i><i></i><i></i></div>
              <span class="wco-title">${esc(this.s("appName"))}</span>
              <div class="wco-area" data-area></div>
              <div class="wco-controls">
                <button class="wco-chevron" type="button" data-action="toggle" aria-label="${esc(this.s("chevron"))}" title="${esc(this.s("chevron"))}">⌄</button>
                <div class="wco-winbtns" aria-hidden="true"><span>−</span><span>□</span><span>×</span></div>
              </div>
            </div>
            <div class="wco-body">
              <div class="wco-side" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
              <div class="wco-main" aria-hidden="true"><b>${esc(this.s("appName"))}</b><i></i><i></i><i></i></div>
            </div>
          </div>
          <p class="wco-drag-hint">${esc(this.s("dragHint"))}</p>
        </div>

        <div class="stack">
          <div class="box">
            <h4 class="box-title">${esc(this.s("geometry"))}</h4>
            <div class="wco-geo" data-geo></div>
          </div>
          <span class="badge" data-tone="${probe.wco() ? "ok" : "warn"}">${esc(
            probe.wco() ? this.s("supported") : this.s("unsupported")
          )}</span>
          <div class="log" data-log role="log"></div>
        </div>
      </div>`;
  }

  afterRender() {
    this.$('[data-action="toggle"]').addEventListener("click", () =>
      this.set("overlay", !this.state.overlay)
    );
    this.paint();
  }

  paint() {
    const s = this.state;
    const win = this.$("[data-win]");
    const area = this.$("[data-area]");
    if (!win) return;

    const winW = Math.min(s.width, this.$(".wco-frame").clientWidth || s.width);
    win.style.setProperty("--win-w", `${s.width}px`);
    win.style.setProperty("--bar-h", `${s.height}px`);
    win.dataset.overlay = String(s.overlay);
    win.dataset.drag = String(s.drag);

    area.innerHTML =
      s.content === "search"
        ? `<span class="wco-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>${esc(this.s("placeholder"))}</span>`
        : s.content === "tabs"
          ? `<span class="wco-tabs"><i>Overview</i><i>Q3</i><i>Forecast</i></span>`
          : `<span class="wco-statusline">${esc(this.s("statusText"))}</span>`;

    const geo = {
      x: 72,
      y: 0,
      width: Math.max(0, winW - 72 - 52),
      height: s.height,
    };
    this.$("[data-geo]").innerHTML = Object.entries(geo)
      .map(
        ([k, v]) =>
          `<div><span>env(titlebar-area-${k})</span><b>${Math.round(v)}px</b></div>`
      )
      .join("");

    this.setStatus(
      s.overlay ? `overlay · ${this.s("simulated")}` : "standard title bar",
      s.overlay ? "ok" : ""
    );

    if (this._lastGeo && JSON.stringify(this._lastGeo) !== JSON.stringify(geo)) {
      this.logLine(
        this.$("[data-log]"),
        `geometrychange → ${Math.round(geo.width)}×${Math.round(geo.height)} at ${geo.x},${geo.y}`,
        "info"
      );
    }
    this._lastGeo = geo;
  }

  update() {
    this.paint();
  }

  code() {
    return `/* manifest.json */
{
  "display_override": ["window-controls-overlay"]
}

/* the strip between the traffic lights and the window buttons */
.titlebar {
  position: fixed;
  left: env(titlebar-area-x, 0);
  top: env(titlebar-area-y, 0);
  width: env(titlebar-area-width, 0);
  height: env(titlebar-area-height, ${this.state.height}px);
  display: flex;
  align-items: center;
  gap: 8px;
  ${this.state.drag ? "window-drag: move;\n  -webkit-app-region: drag;" : "/* not draggable */"}
}

/* react when the user toggles the overlay or resizes */
navigator.windowControlsOverlay?.addEventListener('geometrychange', () => {
  const rect = navigator.windowControlsOverlay.getTitlebarAreaRect();
  document.body.classList.toggle(
    'compact',
    navigator.windowControlsOverlay.visible
  );
});`;
  }
}

customElements.define("mww-window-controls", WindowControlsDemo);
export const tag = "mww-window-controls";

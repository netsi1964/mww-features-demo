/* ==========================================================================
   <mww-element-capture> — restrictTo() on a screen capture track
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Screen share → one element",
    mode: "Capture",
    element: "just the card",
    screen: "the whole surface",
    start: "Share my screen",
    sim: "Simulate",
    stop: "Stop",
    preview: "Receiver preview",
    idle: "Nothing captured yet",
    started: "restrictTo(target) applied",
    simulated: "simulated capture",
    unsupported: "Element Capture is missing here — showing a simulation.",
    note: "The user picks a tab or window; the page then crops the stream to one element. What the receiver sees is exactly that element.",
    target: "Q3 dashboard",
    revenue: "Revenue",
    growth: "Growth",
    value: "1.24M",
    value2: "18%",
  },
  da: {
    stage: "Skærmdeling → ét element",
    mode: "Optagelse",
    element: "kun kortet",
    screen: "hele fladen",
    start: "Del min skærm",
    sim: "Simulér",
    stop: "Stop",
    preview: "Modtagerens visning",
    idle: "Intet optaget endnu",
    started: "restrictTo(target) anvendt",
    simulated: "simuleret optagelse",
    unsupported: "Element Capture mangler her — viser en simulation.",
    note: "Brugeren vælger en fane eller et vindue; siden beskærer derefter streamet til ét element. Modtageren ser præcis det element.",
    target: "Q3-dashboard",
    revenue: "Omsætning",
    growth: "Vækst",
    value: "1,24 mio.",
    value2: "18%",
  },
  es: {
    stage: "Compartir pantalla → un elemento",
    mode: "Captura",
    element: "solo la tarjeta",
    screen: "toda la superficie",
    start: "Compartir mi pantalla",
    sim: "Simular",
    stop: "Parar",
    preview: "Vista del receptor",
    idle: "Todavía no hay captura",
    started: "restrictTo(target) aplicado",
    simulated: "captura simulada",
    unsupported: "Falta Element Capture: se muestra una simulación.",
    note: "El usuario elige una pestaña o ventana; la página recorta el stream a un elemento. El receptor ve exactamente ese elemento.",
    target: "Panel Q3",
    revenue: "Ingresos",
    growth: "Crecimiento",
    value: "1,24 M",
    value2: "18%",
  },
  ch: {
    stage: "屏幕共享 → 单个元素",
    mode: "捕获",
    element: "只要卡片",
    screen: "整个表面",
    start: "共享我的屏幕",
    sim: "模拟",
    stop: "停止",
    preview: "接收方预览",
    idle: "还没有捕获",
    started: "已应用 restrictTo(target)",
    simulated: "模拟捕获",
    unsupported: "这里没有 Element Capture——展示模拟。",
    note: "用户选择标签页或窗口，页面随后把流裁到一个元素。接收方看到的就是那个元素。",
    target: "Q3 仪表盘",
    revenue: "收入",
    growth: "增长",
    value: "124 万",
    value2: "18%",
  },
};

export class ElementCaptureDemo extends DemoElement {
  static demo = "elementCapture";
  static prefix = "ec";
  static defaults = { mode: "element" };
  static strings = STR;

  static css = `
    .ec-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .ec-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }
    .ec-app { border: 1px solid var(--line); border-radius: var(--r-2); background: #0e1218; padding: .7rem; display: grid; gap: .5rem; }
    .ec-chrome { display: flex; gap: .25rem; align-items: center; }
    .ec-chrome i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-bright); }
    .ec-chrome span { margin-left: auto; font-family: var(--font-mono); font-size: .5rem; color: var(--faint); }
    .ec-card { position: relative; border: 1px solid rgba(201,255,74,.3); border-radius: 10px; background: linear-gradient(150deg, rgba(201,255,74,.12), rgba(255,255,255,.02)); padding: .7rem; }
    .ec-card strong { font-size: .8rem; display: block; }
    .ec-stats { display: flex; gap: 1.2rem; margin-top: .5rem; }
    .ec-stats div { display: grid; gap: .1rem; }
    .ec-stats b { font-size: 1.05rem; font-weight: 500; }
    .ec-stats span { font-family: var(--font-mono); font-size: .5rem; text-transform: uppercase; letter-spacing: .1em; color: var(--faint); }
    .ec-target { position: absolute; inset: -4px; border: 1px dashed var(--accent); border-radius: 12px; pointer-events: none; opacity: 0; }
    .ec-target[data-on="true"] { opacity: 1; }
    .ec-preview { position: relative; border: 1px solid var(--line); border-radius: var(--r-2); background: #07080a; overflow: hidden; min-height: 9rem; display: grid; place-items: center; }
    .ec-preview video { width: 100%; height: 100%; object-fit: cover; }
    .ec-preview[data-live="false"]::after { content: attr(data-label); color: var(--faint); font-family: var(--font-mono); font-size: .6rem; }
    .ec-preview[data-live="true"]::after { content: none; }
  `;

  controls() {
    return this.segmented({
      key: "mode",
      label: this.s("mode"),
      options: [
        { value: "element", label: this.s("element") },
        { value: "screen", label: this.s("screen") },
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
    return `<div class="ec-grid">
      <div class="ec-app">
        <div class="ec-chrome"><i></i><i></i><i></i><span>acme.example</span></div>
        <div class="ec-card" data-target>
          <strong>${esc(this.s("target"))}</strong>
          <div class="ec-stats">
            <div><b>${esc(this.s("value"))}</b><span>${esc(this.s("revenue"))}</span></div>
            <div><b>${esc(this.s("value2"))}</b><span>${esc(this.s("growth"))}</span></div>
          </div>
          <span class="ec-target" data-ring></span>
        </div>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="start">${esc(this.s("start"))}</button>
          <button class="btn ghost tiny" type="button" data-action="sim">${esc(this.s("sim"))}</button>
          <button class="btn ghost tiny" type="button" data-action="stop">${esc(this.s("stop"))}</button>
        </div>
      </div>

      <div class="stack">
        <span class="mono-label">${esc(this.s("preview"))}</span>
        <div class="ec-preview" data-preview data-live="false" data-label="${esc(this.s("idle"))}">
          <video data-video autoplay muted playsinline hidden></video>
        </div>
        <span class="badge" data-support></span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    const supported = Boolean(globalThis.BrowserCaptureMediaStreamTrack?.prototype?.restrictTo) && Boolean(navigator.mediaDevices?.getDisplayMedia);
    this._supported = supported;
    this.$("[data-support]").textContent = supported ? "BrowserCaptureMediaStreamTrack.restrictTo" : this.s("unsupported");
    this.$("[data-support]").dataset.tone = supported ? "ok" : "warn";
    this.$('[data-action="start"]').addEventListener("click", () => this.start());
    this.$('[data-action="sim"]').addEventListener("click", () => this.simulate());
    this.$('[data-action="stop"]').addEventListener("click", () => this.stop());
    this.paint();
  }

  destroy() {
    this.stop();
  }

  paint() {
    this.$("[data-ring]").dataset.on = String(this.state.mode === "element");
    this.setStatus(this.state.mode === "element" ? this.s("element") : this.s("screen"), "ok");
  }

  async start() {
    if (!this._supported) return this.simulate();
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      const track = stream.getVideoTracks()[0];
      if (this.state.mode === "element") {
        await track.restrictTo(this.$("[data-target]"));
        this.logLine(this.$("[data-log]"), "track.restrictTo(target)", "ok");
      } else {
        this.logLine(this.$("[data-log]"), "getDisplayMedia() → whole surface", "info");
      }
      const video = this.$("[data-video]");
      video.hidden = false;
      video.srcObject = stream;
      const preview = this.$("[data-preview]");
      preview.dataset.live = "true";
      preview.dataset.label = "";
      this._stream = stream;
      this.setStatus(this.s("started"), "ok");
      track.addEventListener("ended", () => this.stop());
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
      this.setStatus(this.s("idle"), "warn");
    }
  }

  simulate() {
    const preview = this.$("[data-preview]");
    preview.dataset.live = "true";
    preview.dataset.label = "";
    preview.innerHTML = `<div style="width:100%;height:100%;min-height:9rem;background:
      radial-gradient(80% 80% at 30% 20%, rgba(201,255,74,.24), transparent 60%),
      radial-gradient(70% 70% at 80% 80%, rgba(166,143,255,.25), transparent 60%),
      #0b0e13; display:grid; place-items:center; font-family:var(--font-mono); font-size:.6rem; color:#cfd5dd">
      ${esc(this.s("simulated"))}</div>`;
    this.logLine(this.$("[data-log]"), this.s("simulated"), "warn");
    this.setStatus(this.s("simulated"), "warn");
  }

  stop() {
    this._stream?.getTracks().forEach((t) => t.stop());
    this._stream = null;
    const video = this.$("[data-video]");
    if (video) {
      video.srcObject = null;
      video.hidden = true;
    }
    const preview = this.$("[data-preview]");
    if (preview) {
      preview.dataset.live = "false";
      preview.dataset.label = this.s("idle");
      preview.innerHTML = `<video data-video autoplay muted playsinline hidden></video>`;
    }
    this.setStatus(this.s("idle"), "");
  }

  update() {
    this.paint();
  }

  code() {
    return `// the user still picks the surface
const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
const [track] = stream.getVideoTracks();

${this.state.mode === "element"
  ? `// then crop it to one element
await track.restrictTo(document.querySelector('.dashboard'));`
  : `// or leave the whole surface visible`}

video.srcObject = stream;

/* the receiver now sees ${this.state.mode === "element" ? "only that element" : "the whole tab"},
   with no window chrome and no other tabs */`;
  }
}

customElements.define("mww-element-capture", ElementCaptureDemo);
export const tag = "mww-element-capture";

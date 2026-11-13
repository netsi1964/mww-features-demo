/* ==========================================================================
   <mww-pip> — Document Picture-in-Picture
   Opens a real always-on-top window filled with our own HTML.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Page → floating window",
    content: "Window content",
    clock: "clock",
    queue: "queue",
    copyStyles: "Copy page styles",
    open: "Open window",
    close: "Close window",
    opened: "PiP window open",
    closed: "PiP window closed",
    unsupported: "documentPictureInPicture is not available here — Chrome and Edge only.",
    blocked: "The window needs a click to open.",
    preview: "preview of the detached window",
    note: "The new window is a real Window object with its own document. Copy the styles you need, keep the DOM in sync, and always keep the page as the fallback.",
    nowPlaying: "Now playing",
    queueTitle: "Up next",
    track: "Harbour lights",
    artist: "Netsi",
    inWindow: "rendered inside the PiP document",
  },
  da: {
    stage: "Side → flydende vindue",
    content: "Vinduets indhold",
    clock: "ur",
    queue: "kø",
    copyStyles: "Kopiér sidens styles",
    open: "Åbn vindue",
    close: "Luk vindue",
    opened: "PiP-vinduet er åbent",
    closed: "PiP-vinduet er lukket",
    unsupported: "documentPictureInPicture findes ikke her — kun Chrome og Edge.",
    blocked: "Vinduet kræver et klik for at åbne.",
    preview: "forhåndsvisning af det løsrevne vindue",
    note: "Det nye vindue er et rigtigt Window-objekt med sit eget document. Kopiér de styles, du har brug for, hold DOM'en i sync, og hav altid siden som fallback.",
    nowPlaying: "Spiller nu",
    queueTitle: "Næste",
    track: "Harbour lights",
    artist: "Netsi",
    inWindow: "tegnet inde i PiP-dokumentet",
  },
  es: {
    stage: "Página → ventana flotante",
    content: "Contenido de la ventana",
    clock: "reloj",
    queue: "cola",
    copyStyles: "Copiar estilos de la página",
    open: "Abrir ventana",
    close: "Cerrar ventana",
    opened: "Ventana PiP abierta",
    closed: "Ventana PiP cerrada",
    unsupported: "documentPictureInPicture no está disponible aquí: solo Chrome y Edge.",
    blocked: "La ventana necesita un clic para abrirse.",
    preview: "vista previa de la ventana separada",
    note: "La ventana nueva es un objeto Window real con su propio documento. Copia los estilos que necesites, mantén el DOM sincronizado y deja siempre la página como alternativa.",
    nowPlaying: "Sonando",
    queueTitle: "A continuación",
    track: "Harbour lights",
    artist: "Netsi",
    inWindow: "renderizado dentro del documento PiP",
  },
  ch: {
    stage: "页面 → 浮动窗口",
    content: "窗口内容",
    clock: "时钟",
    queue: "队列",
    copyStyles: "复制页面样式",
    open: "打开窗口",
    close: "关闭窗口",
    opened: "画中画窗口已打开",
    closed: "画中画窗口已关闭",
    unsupported: "这里没有 documentPictureInPicture——仅 Chrome 和 Edge。",
    blocked: "窗口需要一次点击才能打开。",
    preview: "分离窗口的预览",
    note: "新窗口是真正的 Window 对象，有自己的 document。复制需要的样式，保持 DOM 同步，并始终把页面留作回退。",
    nowPlaying: "正在播放",
    queueTitle: "接下来",
    track: "Harbour lights",
    artist: "Netsi",
    inWindow: "在 PiP 文档中渲染",
  },
};

export class PipDemo extends DemoElement {
  static demo = "pip";
  static prefix = "pip";
  static defaults = { content: "clock", copyStyles: true };
  static strings = STR;

  static css = `
    .pip-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .pip-grid { grid-template-columns: minmax(0,1fr) minmax(0,.8fr); } }

    .pip-main { border: 1px solid var(--line); border-radius: var(--r-2); overflow: hidden; background: var(--bg-2); }
    .pip-chrome { display: flex; align-items: center; gap: .3rem; padding: .35rem .45rem; border-bottom: 1px solid var(--line-soft); background: rgba(255,255,255,.04); }
    .pip-chrome i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-bright); }
    .pip-chrome span { margin-left: .3rem; font-family: var(--font-mono); font-size: .52rem; color: var(--faint); }
    .pip-page { padding: .7rem; display: grid; gap: .5rem; }
    .pip-page p { margin: 0; font-size: .74rem; color: var(--dim); line-height: 1.5; }

    .pip-preview { position: relative; border: 1px solid var(--line-bright); border-radius: 10px; overflow: hidden; background: #10141a; padding: .6rem .7rem; box-shadow: var(--shadow-2); }
    .pip-preview-label { position: absolute; top: .35rem; right: .45rem; font-family: var(--font-mono); font-size: .48rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }
    .pip-clock { font-size: 2.1rem; font-weight: 300; letter-spacing: -.02em; font-variant-numeric: tabular-nums; line-height: 1; }
    .pip-date { font-family: var(--font-mono); font-size: .56rem; color: var(--faint); margin-top: .2rem; text-transform: uppercase; letter-spacing: .1em; }
    .pip-queue { display: grid; gap: .3rem; }
    .pip-queue strong { font-size: .62rem; font-weight: 500; color: var(--accent); font-family: var(--font-mono); letter-spacing: .08em; text-transform: uppercase; }
    .pip-track { display: flex; align-items: center; gap: .45rem; font-size: .7rem; color: var(--dim); }
    .pip-track b { width: 18px; height: 18px; border-radius: 5px; background: rgba(201,255,74,.18); color: var(--accent); display: grid; place-items: center; font-family: var(--font-mono); font-size: .55rem; }
    .pip-side { display: grid; gap: .5rem; align-content: start; }
    .pip-state { font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "content",
        label: this.s("content"),
        options: [
          { value: "clock", label: this.s("clock") },
          { value: "queue", label: this.s("queue") },
        ],
      })}
      ${this.toggle({ key: "copyStyles", label: this.s("copyStyles") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="pip-grid">
      <div class="pip-main">
        <div class="pip-chrome"><i></i><i></i><i></i><span>whatpwacando.today</span></div>
        <div class="pip-page">
          <p>${esc(this.s("note"))}</p>
          <div class="row">
            <button class="btn accent tiny" type="button" data-action="open">${esc(this.s("open"))}</button>
            <button class="btn ghost tiny" type="button" data-action="close">${esc(this.s("close"))}</button>
          </div>
          <span class="pip-state" data-state>${esc(this.s("closed"))}</span>
        </div>
      </div>

      <div class="pip-side">
        <div class="pip-preview" data-preview>
          <span class="pip-preview-label">${esc(this.s("preview"))}</span>
          <div data-body></div>
        </div>
        <span class="badge" data-support data-tone="${probe.documentPip() ? "ok" : "warn"}">${esc(
          probe.documentPip() ? "documentPictureInPicture" : this.s("unsupported")
        )}</span>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="open"]').addEventListener("click", () => this.open());
    this.$('[data-action="close"]').addEventListener("click", () => this.close());
    this.paint();
  }

  destroy() {
    this.close();
  }

  bodyHTML() {
    if (this.state.content === "queue") {
      return `<div class="pip-queue">
        <strong>${esc(this.s("queueTitle"))}</strong>
        <div class="pip-track"><b>1</b><span>${esc(this.s("track"))}</span></div>
        <div class="pip-track"><b>2</b><span>Night drive</span></div>
        <div class="pip-track"><b>3</b><span>Low tide</span></div>
      </div>`;
    }
    return `<div class="pip-clock" data-clock>--:--</div><div class="pip-date" data-date></div>`;
  }

  tick(root = this.shadowRoot) {
    const now = new Date();
    const clock = root.querySelector("[data-clock]");
    const date = root.querySelector("[data-date]");
    if (clock) clock.textContent = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
    if (date) {
      date.textContent = now.toLocaleDateString(undefined, {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
    }
  }

  paint() {
    this.$("[data-body]").innerHTML = this.bodyHTML();
    this.tick();
    if (this._timer) clearInterval(this._timer);
    this._timer = setInterval(() => this.tick(), 1000);
    this._cleanups.push(() => clearInterval(this._timer));
  }

  async open() {
    if (!probe.documentPip()) {
      this.logLine(this.$("[data-log]"), this.s("unsupported"), "warn");
      return;
    }
    try {
      const pip = await window.documentPictureInPicture.requestWindow({ width: 300, height: 190 });
      this._pip = pip;
      const doc = pip.document;
      doc.title = "Feature Lab";
      doc.body.innerHTML = `<div class="wrap">${this.bodyHTML()}</div>`;

      if (this.state.copyStyles) {
        try {
          const css = [...document.styleSheets]
            .flatMap((sheet) => {
              try {
                return [...sheet.cssRules].map((rule) => rule.cssText);
              } catch {
                return [];
              }
            })
            .join("\n");
          const style = doc.createElement("style");
          style.textContent = `${css}
            html, body { margin: 0; height: 100%; background: #0b0e13; color: #f4f2ec; font-family: ui-sans-serif, system-ui, sans-serif; }
            .wrap { padding: 16px; display: grid; gap: 8px; align-content: start; }
            .pip-clock { font-size: 42px; font-weight: 300; font-variant-numeric: tabular-nums; }
            .pip-date { font-family: ui-monospace, monospace; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #9aa1ab; }
            .pip-queue strong { font-size: 11px; letter-spacing: .1em; text-transform: uppercase; color: #c9ff4a; }
            .pip-track { display: flex; gap: 8px; font-size: 13px; color: #a8acb4; margin-top: 6px; }
            .pip-track b { width: 20px; height: 20px; border-radius: 5px; background: rgba(201,255,74,.18); color: #c9ff4a; display: grid; place-items: center; font-size: 11px; }`;
          doc.head.append(style);
        } catch {
          /* cross-origin sheet, skip */
        }
      }

      const tick = () => {
        const now = new Date();
        const clock = doc.querySelector("[data-clock]");
        const date = doc.querySelector("[data-date]");
        if (clock) clock.textContent = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
        if (date) {
          date.textContent = now.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
        }
      };
      tick();
      this._pipTimer = setInterval(tick, 1000);

      pip.addEventListener("pagehide", () => this.closed());
      this.$("[data-state]").textContent = this.s("opened");
      this.setStatus(this.s("opened"), "ok");
      this.logLine(this.$("[data-log]"), "requestWindow({ width: 300, height: 190 })", "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
      this.setStatus(this.s("blocked"), "warn");
    }
  }

  close() {
    if (this._pipTimer) clearInterval(this._pipTimer);
    this._pipTimer = null;
    try {
      this._pip?.close();
    } catch {
      /* already gone */
    }
    this._pip = null;
    this.closed();
  }

  closed() {
    if (this._pipTimer) clearInterval(this._pipTimer);
    this._pipTimer = null;
    const state = this.$("[data-state]");
    if (state) state.textContent = this.s("closed");
    this.setStatus(this.s("closed"), "");
  }

  update() {
    this.paint();
  }

  code() {
    return `// must be called from a user gesture
const pip = await documentPictureInPicture.requestWindow({
  width: ${this.state.content === "queue" ? 300 : 280},
  height: ${this.state.content === "queue" ? 200 : 160},
});

// it is a real window with its own document
pip.document.body.innerHTML = render${
      this.state.content === "queue" ? "Queue()" : "Clock()"
    };

${this.state.copyStyles
      ? `// copy the page's styles into the new document
const css = [...document.styleSheets]
  .flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText))
  .join('\\n');
const style = pip.document.createElement('style');
style.textContent = css;
pip.document.head.append(style);`
      : `// no styles copied: style the window's DOM inline instead
pip.document.body.style.background = '#0b0e13';`}

// keep it in sync, then clean up
const timer = setInterval(() => tick(pip.document), 1000);
pip.addEventListener('pagehide', () => clearInterval(timer));`;
  }
}

customElements.define("mww-pip", PipDemo);
export const tag = "mww-pip";

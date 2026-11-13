/* ==========================================================================
   <mww-patching> — Declarative Partial Updates
   A fake HTML stream that patches a page shell in a chosen order.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe, sleep } from "../../util.js";

const STR = {
  en: {
    stage: "Server stream → page shell",
    order: "Arrival order",
    topDown: "document order",
    contentFirst: "content first",
    bottomUp: "bottom-up",
    chunked: "list in chunks",
    speed: "Gap between chunks",
    skeletonToggle: "Skeleton placeholders",
    stream: "Stream",
    reset: "Reset",
    waiting: "waiting",
    streaming: "streaming…",
    done: "patched",
    byte: "{n} B",
    note: "The page is a single HTML response. Markers reserve the spots; templates can arrive in any order afterwards. Nothing below uses JavaScript to insert content — the animation only replays what the browser would do.",
    supported: "Live streaming APIs detected in this browser",
    unsupported: "Streaming APIs not available here — this is a replay",
    noscript: "without JavaScript, the markup alone does this",
  },
  da: {
    stage: "Server-stream → sideskald",
    order: "Ankomst-rækkefølge",
    topDown: "dokumentrækkefølge",
    contentFirst: "indhold først",
    bottomUp: "nedefra og op",
    chunked: "liste i bidder",
    speed: "Pause mellem bidder",
    skeletonToggle: "Skeleton-pladsholdere",
    stream: "Stream",
    reset: "Nulstil",
    waiting: "venter",
    streaming: "streamer…",
    done: "patchet",
    byte: "{n} B",
    note: "Siden er ét HTML-svar. Markører reserverer pladserne; templates kan ankomme i vilkårlig rækkefølge bagefter. Intet nedenfor bruger JavaScript til at indsætte indhold — animationen genafspiller bare, hvad browseren ville gøre.",
    supported: "Live streaming-API'er fundet i denne browser",
    unsupported: "Streaming-API'er er ikke tilgængelige her — dette er en genafspilning",
    noscript: "uden JavaScript klarer markupet det alene",
  },
  es: {
    stage: "Stream del servidor → shell",
    order: "Orden de llegada",
    topDown: "orden del documento",
    contentFirst: "contenido primero",
    bottomUp: "de abajo arriba",
    chunked: "lista por trozos",
    speed: "Pausa entre trozos",
    skeletonToggle: "Marcadores esqueleto",
    stream: "Emitir",
    reset: "Reiniciar",
    waiting: "esperando",
    streaming: "en streaming…",
    done: "parcheado",
    byte: "{n} B",
    note: "La página es una sola respuesta HTML. Los marcadores reservan los huecos; las plantillas pueden llegar en cualquier orden después. Nada de abajo usa JavaScript para insertar contenido: la animación solo repite lo que haría el navegador.",
    supported: "API de streaming detectadas en este navegador",
    unsupported: "Las API de streaming no están aquí: esto es una repetición",
    noscript: "sin JavaScript, el marcado solo hace esto",
  },
  ch: {
    stage: "服务器流 → 页面骨架",
    order: "到达顺序",
    topDown: "文档顺序",
    contentFirst: "内容优先",
    bottomUp: "自下而上",
    chunked: "列表分块",
    speed: "块之间的间隔",
    skeletonToggle: "骨架占位",
    stream: "开始流式",
    reset: "重置",
    waiting: "等待中",
    streaming: "流式传输…",
    done: "已补丁",
    byte: "{n} B",
    note: "整个页面就是一个 HTML 响应。标记点预留位置，模板随后可以按任意顺序到达。下面没有任何用 JavaScript 插入内容——动画只是重放浏览器会做的事。",
    supported: "此浏览器检测到流式 API",
    unsupported: "此浏览器没有流式 API——这是重放",
    noscript: "不用 JavaScript，光靠标记就能做到",
  },
};

const SLOTS = {
  header: {
    label: "header",
    html: `<header class="dp-h"><strong>Acme · Q3</strong><span class="badge" data-tone="accent">v2</span></header>`,
  },
  list: {
    label: "list",
    html: `<ul class="dp-list">
      <li><span>Invoices</span><b>128</b></li>
      <li><span>Expenses</span><b>64</b></li>
      <li><span>Forecast</span><b>91%</b></li>
      <li><span>Headcount</span><b>42</b></li>
      <li><span>Churn</span><b>1.8%</b></li>
    </ul>`,
  },
  footer: {
    label: "footer",
    html: `<footer class="dp-f">© 2026 Acme · patched, not hydrated</footer>`,
  },
};

export class PatchingDemo extends DemoElement {
  static demo = "patching";
  static prefix = "dp";
  static defaults = { order: "content-first", speed: 620, skeleton: true };
  static strings = STR;

  static css = `
    .dp-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .dp-grid { grid-template-columns: minmax(0,.9fr) minmax(0,1.1fr); } }

    .dp-stream { display: grid; gap: .25rem; align-content: start; }
    .dp-chunk { display: grid; grid-template-columns: 1.4rem minmax(0,1fr) auto; align-items: center; gap: .4rem; padding: .3rem .4rem; border-radius: 6px; border: 1px solid transparent; font-family: var(--font-mono); font-size: .62rem; color: var(--faint); transition: all var(--dur-2) var(--ease); }
    .dp-chunk b { font-weight: 500; color: var(--dim); }
    .dp-chunk[data-active="true"] { border-color: rgba(201,255,74,.4); background: rgba(201,255,74,.08); color: var(--accent); }
    .dp-chunk[data-active="true"] b { color: var(--text); }
    .dp-chunk[data-done="true"] { color: var(--green); }

    .dp-shell { position: relative; border: 1px solid var(--line); border-radius: var(--r-2); background: var(--bg-2); overflow: hidden; min-height: 13rem; }
    .dp-chrome { display: flex; gap: 3px; padding: .4rem .5rem; border-bottom: 1px solid var(--line-soft); background: rgba(255,255,255,.03); }
    .dp-chrome i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-bright); }
    .dp-page { display: grid; gap: .5rem; padding: .6rem; }
    .dp-slot { border-radius: 6px; min-height: 8px; transition: background var(--dur-2) var(--ease); }
    .dp-slot:empty { min-height: 2.2rem; border: 1px dashed var(--line); }
    .dp-h { display: flex; align-items: center; justify-content: space-between; padding: .45rem .55rem; border-radius: 6px; background: linear-gradient(120deg, rgba(201,255,74,.14), rgba(201,255,74,.03)); font-size: .74rem; }
    .dp-h span { font-family: var(--font-mono); font-size: .56rem; }
    .dp-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 1px; }
    .dp-list li { display: flex; justify-content: space-between; gap: .5rem; padding: .34rem .5rem; background: rgba(255,255,255,.03); font-size: .7rem; color: var(--dim); }
    .dp-list li:first-child { border-radius: 6px 6px 0 0; }
    .dp-list li:last-child { border-radius: 0 0 6px 6px; }
    .dp-list b { font-family: var(--font-mono); font-weight: 500; color: var(--text); }
    .dp-f { margin: 0; padding: .35rem .5rem; font-family: var(--font-mono); font-size: .56rem; color: var(--faint); border-top: 1px solid var(--line-soft); }
    .dp-skel { display: inline-flex; align-items: center; gap: .35rem; font-family: var(--font-mono); font-size: .58rem; color: var(--faint); padding: .3rem 0; }
    .dp-skel::before { content: ""; width: 44px; height: 5px; border-radius: 3px; background: repeating-linear-gradient(90deg, var(--line-bright) 0 6px, transparent 6px 12px); }
    .dp-caption { margin: 0; font-family: var(--font-mono); font-size: .56rem; color: var(--faint); text-align: center; }
  `;

  controls() {
    return `
      ${this.select({
        key: "order",
        label: this.s("order"),
        options: [
          { value: "content-first", label: this.s("contentFirst") },
          { value: "top-down", label: this.s("topDown") },
          { value: "bottom-up", label: this.s("bottomUp") },
          { value: "chunked", label: this.s("chunked") },
        ],
      })}
      ${this.range({ key: "speed", label: this.s("speed"), min: 180, max: 1400, step: 20, unit: " ms" })}
      ${this.toggle({ key: "skeleton", label: this.s("skeletonToggle") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="dp-grid">
        <div class="dp-stream" data-stream></div>
        <div class="dp-shell">
          <div class="dp-chrome" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="dp-page">
            <div class="dp-slot" data-slot="header"></div>
            <div class="dp-slot" data-slot="list"></div>
            <div class="dp-slot" data-slot="footer"></div>
          </div>
        </div>
      </div>
      <p class="dp-caption">${esc(this.s("noscript"))}</p>
      <div class="row">
        <button class="btn accent tiny" type="button" data-action="stream">${esc(this.s("stream"))}</button>
        <button class="btn ghost tiny" type="button" data-action="reset">${esc(this.s("reset"))}</button>
        <span class="spacer"></span>
        <span class="badge" data-tone="${probe.patching() ? "ok" : "warn"}">${esc(probe.patching() ? this.s("supported") : this.s("unsupported"))}</span>
      </div>
      <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    this.$('[data-action="stream"]').addEventListener("click", () => this.play());
    this.$('[data-action="reset"]').addEventListener("click", () => this.reset());
    this.reset();
  }

  reset() {
    this.clearTimers();
    this._playing = false;
    const skeleton = this.state.skeleton
      ? `<span class="dp-skel"><?start> Loading… <?end></span>`
      : "";
    this.$$("[data-slot]").forEach((slot) => {
      slot.innerHTML = skeleton;
    });
    this.renderStream();
    this.setStatus(this.s("waiting"), "");
    this.setBusy(false);
  }

  renderStream() {
    const steps = this.steps();
    this.$("[data-stream]").innerHTML = steps
      .map(
        (step, i) => `<div class="dp-chunk" data-step="${i}">
          <span>${String(i + 1).padStart(2, "0")}</span>
          <b>&lt;template for="${step.slot}"&gt;</b>
          <span>${this.s("byte", { n: step.bytes })}</span>
        </div>`
      )
      .join("");
  }

  steps() {
    const bytes = (html) => new Blob([html]).size;
    const h = { slot: "header", html: SLOTS.header.html, bytes: bytes(SLOTS.header.html) };
    const l = { slot: "list", html: SLOTS.list.html, bytes: bytes(SLOTS.list.html) };
    const f = { slot: "footer", html: SLOTS.footer.html, bytes: bytes(SLOTS.footer.html) };

    switch (this.state.order) {
      case "top-down":
        return [h, l, f];
      case "bottom-up":
        return [f, l, h];
      case "chunked": {
        const half = SLOTS.list.html.split("</li>");
        const first = half.slice(0, 3).join("</li>") + "</li></ul>";
        const second = `<ul class="dp-list">` + half.slice(3).join("</li>") + "</ul>";
        return [
          h,
          { slot: "list", html: first, bytes: bytes(first), chunk: "1/2" },
          { slot: "list", html: second, bytes: bytes(second), chunk: "2/2", append: true },
          f,
        ];
      }
      default:
        return [l, h, f];
    }
  }

  async play() {
    if (this._playing) return;
    this.reset();
    this._playing = true;
    this.setBusy(true);
    this.setStatus(this.s("streaming"), "info");
    const steps = this.steps();
    const gap = Math.max(120, this.state.speed);

    for (let i = 0; i < steps.length; i++) {
      await sleep(gap);
      if (!this._playing) return;
      const step = steps[i];
      const slot = this.$(`[data-slot="${step.slot}"]`);
      if (slot) {
        if (step.append) slot.insertAdjacentHTML("beforeend", step.html);
        else slot.innerHTML = step.html;
        slot.classList.remove("flash");
        void slot.offsetWidth;
        slot.classList.add("flash");
      }
      const row = this.$(`[data-step="${i}"]`);
      if (row) {
        row.dataset.active = "true";
        row.dataset.done = "true";
      }
      this.logLine(this.$("[data-log]"), `patched <template for="${step.slot}">`, "ok");
      this.setStatus(`${this.s("streaming")} ${i + 1}/${steps.length}`, "info");
    }

    this._playing = false;
    this.setBusy(false);
    this.setStatus(this.s("done"), "ok");
  }

  setBusy(busy) {
    const btn = this.$('[data-action="stream"]');
    if (btn) btn.disabled = busy;
  }

  update() {
    if (this._playing) return;
    this.reset();
  }

  code() {
    const steps = this.steps();
    const order = steps
      .map((s) => `<template for="${s.slot}"> … </template>`)
      .join("\n");
    return `<!-- the shell goes out first, with markers where content lands -->
<div class="page">
  <?marker name="header">
  <?start name="list">
    <p class="skeleton">Loading…</p>
  <?end>
  <?marker name="footer">
</div>

<!-- then, in any order, the templates arrive -->
${order}

<!-- SPA variant: keep markers in place and stream into them -->
const writer = document.body.streamAppendHTMLUnsafe().getWriter();
await writer.write(html);
await writer.close();

// note: the Unsafe variant is the one that preserves <template>
// and <?marker> instructions; streamAppendHTML() drops them`;
  }
}

customElements.define("mww-patching", PatchingDemo);
export const tag = "mww-patching";

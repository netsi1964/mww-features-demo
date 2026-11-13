/* ==========================================================================
   <mww-css-functions> — if(), @function and progress()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Value → condition → style",
    value: "Value",
    preview: "Preview",
    css: "The CSS behind it",
    progressState: "progress() maps 0–100 to 0–1",
    ifState: "if() picks the colour",
    functionState: "@function computes the radius",
    supported: "supported",
    missing: "fallback",
    note: "Each rule has a fallback first: custom properties keep the demo working while the new functions land in your browser.",
    caption: "same markup, three new functions",
  },
  da: {
    stage: "Værdi → betingelse → style",
    value: "Værdi",
    preview: "Forhåndsvisning",
    css: "CSS'en bag",
    progressState: "progress() mapper 0–100 til 0–1",
    ifState: "if() vælger farven",
    functionState: "@function beregner radius",
    supported: "understøttet",
    missing: "fallback",
    note: "Hver regel har en fallback først: custom properties holder demoen kørende, mens de nye funktioner lander i din browser.",
    caption: "samme markup, tre nye funktioner",
  },
  es: {
    stage: "Valor → condición → estilo",
    value: "Valor",
    preview: "Vista previa",
    css: "El CSS detrás",
    progressState: "progress() mapea 0–100 a 0–1",
    ifState: "if() elige el color",
    functionState: "@function calcula el radio",
    supported: "compatible",
    missing: "reserva",
    note: "Cada regla lleva primero un valor de reserva: las custom properties mantienen la demo viva mientras las funciones llegan a tu navegador.",
    caption: "el mismo marcado, tres funciones nuevas",
  },
  ch: {
    stage: "值 → 条件 → 样式",
    value: "值",
    preview: "预览",
    css: "背后的 CSS",
    progressState: "progress() 把 0–100 映射到 0–1",
    ifState: "if() 选颜色",
    functionState: "@function 算圆角",
    supported: "支持",
    missing: "回退",
    note: "每条规则前面都先写回退值：新函数进入你的浏览器之前，自定义属性让演示照常工作。",
    caption: "同一份标记，三个新函数",
  },
};

export class CssFunctionsDemo extends DemoElement {
  static demo = "cssFunctions";
  static prefix = "cf";
  static defaults = { value: 48 };
  static strings = STR;

  static css = `
    @function --round(--n) {
      result: calc(6px + var(--n) * 0.22px);
    }

    .cf-preview { display: grid; gap: .6rem; padding: .7rem; border: 1px solid var(--line); border-radius: var(--r-2); background: var(--panel-a); }
    .cf-bar { height: 18px; width: var(--w, 48%); width: calc(progress(var(--v), 0, 100) * 100%); background: var(--c, #a68fff); background: if(style(--v > 50): #c9ff4a; else: #a68fff); border-radius: var(--r, 14px); border-radius: --round(var(--v)); transition: width var(--dur-2) var(--ease), background var(--dur-2) var(--ease); }
    .cf-label { display: flex; justify-content: space-between; gap: .5rem; font-family: var(--font-mono); font-size: .58rem; color: var(--faint); }
    .cf-cap { margin: 0; font-size: .72rem; color: var(--dim); }
    .cf-badges { display: flex; flex-wrap: wrap; gap: .25rem; }
  `;

  controls() {
    return this.range({ key: "value", label: this.s("value"), min: 0, max: 100, step: 1 });
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="cf-preview" data-preview>
      <div class="cf-label"><span>${esc(this.s("value"))} <b data-out>48</b></span><span data-pct>48%</span></div>
      <div class="cf-bar" data-bar></div>
      <p class="cf-cap">${esc(this.s("caption"))}</p>
    </div>
    <div class="cf-badges" data-badges></div>
    <span class="mono-label">${esc(this.s("css"))}</span>
    <pre class="code" style="max-height:12rem;border:1px solid var(--line-soft);border-radius:8px"><code data-css></code></pre>`;
  }

  afterRender() {
    this.paint();
  }

  paint() {
    const v = this.state.value;
    const stage = this.$("[data-preview]");
    stage.style.setProperty("--v", String(v));
    stage.style.setProperty("--w", `${v}%`);
    stage.style.setProperty("--c", v > 50 ? "#c9ff4a" : "#a68fff");
    stage.style.setProperty("--r", `${6 + v * 0.22}px`);
    this.$("[data-bar]").style.setProperty("--v", String(v));
    this.$("[data-bar]").style.setProperty("--w", `${v}%`);
    this.$("[data-bar]").style.setProperty("--c", v > 50 ? "#c9ff4a" : "#a68fff");
    this.$("[data-bar]").style.setProperty("--r", `${6 + v * 0.22}px`);
    this.$("[data-out]").textContent = String(v);
    this.$("[data-pct]").textContent = `${v}%`;

    const checks = [
      { key: "progressState", ok: probe.cssProgress() },
      { key: "ifState", ok: probe.cssIf() },
      { key: "functionState", ok: probe.cssFunction() },
    ];
    this.$("[data-badges]").innerHTML = checks
      .map(
        (c) =>
          `<span class="badge" data-tone="${c.ok ? "ok" : "warn"}">${esc(this.s(c.key))} · ${esc(c.ok ? this.s("supported") : this.s("missing"))}</span>`
      )
      .join("");

    this.$("[data-css]").textContent = `.bar {
  /* fallback first */
  width: var(--w);
  width: calc(progress(var(--v), 0, 100) * 100%);

  background: var(--c);
  background: if(style(--v > 50): #c9ff4a; else: #a68fff);

  border-radius: var(--r);
  border-radius: --round(var(--v));
}

@function --round(--n) {
  result: calc(6px + var(--n) * 0.22px);
}`;
    this.setStatus(`${v} · ${v > 50 ? "if(true)" : "if(false)"}`, "ok");
  }

  update() {
    this.paint();
  }

  code() {
    return `/* conditional values */
.alert { color: if(media(width > 600px): lime; else: forestgreen); }

/* reusable functions */
@function --shade(--c) {
  result: color-mix(in oklch, var(--c) 70%, black);
}
.card { background: --shade(lime); }

/* range mapping without calc() algebra */
.bar { width: calc(progress(var(--v), 0, 100) * 100%); }

/* ${this.state.value} → width ${this.state.value}%, radius ${(6 + this.state.value * 0.22).toFixed(1)}px */`;
  }
}

customElements.define("mww-css-functions", CssFunctionsDemo);
export const tag = "mww-css-functions";

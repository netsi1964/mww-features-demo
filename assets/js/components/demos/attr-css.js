/* ==========================================================================
   <mww-attr-css> — attr() for real properties, with typed fallbacks
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Attributes → layout",
    size: "data-size",
    hue: "data-hue",
    angle: "data-angle",
    typed: "Typed syntax",
    typedHint: "type(<length>) / type(<angle>) — what the spec now asks for.",
    breakAttr: "Remove the attribute",
    breakHint: "Watch the fallback take over instead of collapsing the layout.",
    width: "Bar width",
    colour: "Colour",
    rotation: "Tile rotation",
    computed: "Computed",
    supported: "attr() on properties supported",
    unsupported: "Fallback mode — this browser ignores attr() here",
    note: "Everything below is styled from data attributes. Turn the typed syntax off to see the untyped form, and remove the attribute to watch the fallback value do its job.",
    caption: "no inline styles, no JS writing styles",
    chart: "Weekly activity",
    fallback: "fallback {value}",
    value: "{value}",
    modeTyped: "typed",
    modeLegacy: "untyped",
    broken: "attribute missing → fallback",
  },
  da: {
    stage: "Attributter → layout",
    size: "data-size",
    hue: "data-hue",
    angle: "data-angle",
    typed: "Typet syntaks",
    typedHint: "type(<length>) / type(<angle>) — det spec'en nu kræver.",
    breakAttr: "Fjern attributten",
    breakHint: "Se fallbacken tage over i stedet for at vælte layoutet.",
    width: "Bjælkebredde",
    colour: "Farve",
    rotation: "Flise-rotation",
    computed: "Beregnet",
    supported: "attr() på properties understøttet",
    unsupported: "Fallback-tilstand — denne browser ignorerer attr() her",
    note: "Alt nedenfor styles fra data-attributter. Slå den typede syntaks fra for at se den utypede form, og fjern attributten for at se fallbacken gøre sit arbejde.",
    caption: "ingen inline styles, ingen JS der skriver styles",
    chart: "Ugentlig aktivitet",
    fallback: "fallback {value}",
    value: "{value}",
    modeTyped: "typet",
    modeLegacy: "utypet",
    broken: "attribut mangler → fallback",
  },
  es: {
    stage: "Atributos → layout",
    size: "data-size",
    hue: "data-hue",
    angle: "data-angle",
    typed: "Sintaxis tipada",
    typedHint: "type(<length>) / type(<angle>): lo que pide ahora la especificación.",
    breakAttr: "Quitar el atributo",
    breakHint: "Mira cómo entra el valor de reserva en vez de romper el layout.",
    width: "Ancho de barra",
    colour: "Color",
    rotation: "Rotación",
    computed: "Calculado",
    supported: "attr() en propiedades compatible",
    unsupported: "Modo reserva: este navegador ignora attr() aquí",
    note: "Todo lo de abajo se estiliza desde atributos data. Desactiva la sintaxis tipada para ver la forma sin tipo y quita el atributo para ver actuar al valor de reserva.",
    caption: "sin estilos en línea, sin JS escribiendo estilos",
    chart: "Actividad semanal",
    fallback: "reserva {value}",
    value: "{value}",
    modeTyped: "tipada",
    modeLegacy: "sin tipo",
    broken: "falta el atributo → reserva",
  },
  ch: {
    stage: "属性 → 布局",
    size: "data-size",
    hue: "data-hue",
    angle: "data-angle",
    typed: "类型化语法",
    typedHint: "type(<length>) / type(<angle>)——规范现在要求这样写。",
    breakAttr: "移除属性",
    breakHint: "看回退值接手，而不是把布局弄塌。",
    width: "条形宽度",
    colour: "颜色",
    rotation: "方块旋转",
    computed: "计算值",
    supported: "属性上支持 attr()",
    unsupported: "回退模式——此浏览器在属性上忽略 attr()",
    note: "下面所有样式都来自 data 属性。关掉类型化语法看无类型形式，移除属性看回退值如何接管。",
    caption: "没有内联样式，没有 JS 写样式",
    chart: "每周活动",
    fallback: "回退 {value}",
    value: "{value}",
    modeTyped: "类型化",
    modeLegacy: "无类型",
    broken: "属性缺失 → 回退",
  },
};

const BARS = [
  { label: "Mon", size: 42, hue: 78 },
  { label: "Tue", size: 64, hue: 96 },
  { label: "Wed", size: 38, hue: 120 },
  { label: "Thu", size: 86, hue: 68 },
];

export class AttrCssDemo extends DemoElement {
  static demo = "attrCss";
  static prefix = "at";
  static codeLang = "css";
  static defaults = { size: 132, hue: 92, angle: -6, typed: true, breakAttr: false };
  static strings = STR;

  static css = `
    .at-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .at-grid { grid-template-columns: minmax(0,1.15fr) minmax(0,.85fr); } }

    .at-card { border: 1px solid var(--line); border-radius: var(--r-3); padding: .8rem; background: linear-gradient(170deg, rgba(255,255,255,.05), rgba(255,255,255,.012)); display: grid; gap: .7rem; }
    .at-card-head { display: flex; align-items: baseline; justify-content: space-between; gap: .5rem; }
    .at-card-head strong { font-size: .86rem; font-weight: 500; }
    .at-card-head span { font-family: var(--font-mono); font-size: .58rem; color: var(--accent); }

    .at-bar-row { display: grid; gap: .25rem; }
    .at-track { height: 26px; border-radius: 6px; background: rgba(255,255,255,.045); border: 1px solid var(--line-soft); padding: 3px; display: flex; align-items: center; }
    .at-bar { height: 100%; width: 45%; border-radius: 4px; background: hsl(92 84% 55%); transition: width var(--dur-3) var(--ease-out), background var(--dur-2) linear; min-width: 4px; }
    :host([data-typed="true"]) .at-bar { width: attr(data-size type(<length>), 45%); background: hsl(attr(data-hue type(<number>), 92) 84% 55%); }
    :host([data-typed="false"]) .at-bar { width: attr(data-size px, 45%); }

    .at-bars { display: flex; align-items: flex-end; gap: .35rem; height: 7.5rem; padding: .35rem .3rem 0; border-radius: var(--r-2); background: repeating-linear-gradient(180deg, rgba(255,255,255,.05) 0 1px, transparent 1px 25%); }
    .at-col { flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; gap: .2rem; min-width: 0; }
    .at-col i { display: block; height: 32%; border-radius: 3px 3px 0 0; background: hsl(92 84% 55%); transition: height var(--dur-3) var(--ease-out), background var(--dur-2) linear; }
    :host([data-typed="true"]) .at-col i { height: attr(data-size type(<percentage>), 32%); background: hsl(attr(data-hue type(<number>), 92) 84% 55%); }
    .at-col span { font-family: var(--font-mono); font-size: .48rem; color: var(--faint); text-align: center; }

    .at-tile-row { display: flex; align-items: center; gap: .7rem; }
    .at-tile { width: 54px; height: 54px; border-radius: 12px; background: linear-gradient(150deg, hsl(92 84% 58%), hsl(92 60% 38%)); box-shadow: 0 8px 22px -12px rgba(0,0,0,.9); display: grid; place-items: center; font-family: var(--font-mono); font-size: .6rem; color: #0a0c0f; font-weight: 600; transition: rotate var(--dur-3) var(--ease-out), background var(--dur-2) linear; }
    :host([data-typed="true"]) .at-tile { rotate: attr(data-angle type(<angle>), 0deg); background: linear-gradient(150deg, hsl(attr(data-hue type(<number>), 92) 84% 58%), hsl(attr(data-hue type(<number>), 92) 60% 34%)); }
    .at-tile-copy { font-size: .7rem; color: var(--dim); line-height: 1.45; }
    .at-tile-copy code { font-family: var(--font-mono); font-size: .6rem; color: var(--accent); }

    .at-readout { display: grid; gap: .3rem; align-content: start; }
    .at-row { display: flex; justify-content: space-between; gap: .5rem; font-family: var(--font-mono); font-size: .6rem; padding: .28rem .1rem; border-bottom: 1px solid var(--line-soft); color: var(--faint); }
    .at-row b { color: var(--text); font-weight: 400; }
    .at-state { font-family: var(--font-mono); font-size: .58rem; color: var(--faint); }
  `;

  controls() {
    return `
      ${this.range({ key: "size", label: this.s("size"), min: 30, max: 220, step: 1, unit: "px" })}
      ${this.range({ key: "hue", label: this.s("hue"), min: 0, max: 360, step: 1, unit: "°" })}
      ${this.range({ key: "angle", label: this.s("angle"), min: -20, max: 20, step: 1, unit: "deg" })}
      ${this.toggle({ key: "typed", label: this.s("typed"), hint: this.s("typedHint") })}
      ${this.toggle({ key: "breakAttr", label: this.s("breakAttr"), hint: this.s("breakHint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="at-grid">
        <div class="at-card">
          <div class="at-card-head">
            <strong>${esc(this.s("chart"))}</strong>
            <span>${esc(this.s("caption"))}</span>
          </div>

          <div class="at-bar-row">
            <div class="at-track"><div class="at-bar" data-bar data-size="132px"></div></div>
          </div>

          <div class="at-bars" data-bars>
            ${BARS.map(
              (b) =>
                `<div class="at-col"><i data-col data-pct="${b.size}" data-size="${b.size}%" data-hue="${b.hue}"></i><span>${esc(b.label)}</span></div>`
            ).join("")}
          </div>

          <div class="at-tile-row">
            <div class="at-tile" data-tile data-angle="-6deg">Aa</div>
            <div class="at-tile-copy">
              <code>attr(data-angle type(&lt;angle&gt;))</code><br>
              ${esc(this.s("rotation"))} · ${esc(this.s("colour"))}
            </div>
          </div>
        </div>

        <div class="stack">
          <div class="box">
            <h4 class="box-title">${esc(this.s("computed"))}</h4>
            <div class="at-readout" data-readout></div>
          </div>
          <span class="badge" data-support data-tone="${probe.attr() ? "ok" : "warn"}">${esc(
            probe.attr() ? this.s("supported") : this.s("unsupported")
          )}</span>
        </div>
      </div>`;
  }

  afterRender() {
    this.paint();
  }

  paint() {
    const s = this.state;
    const root = this.shadowRoot;
    const bar = this.$("[data-bar]");
    const tile = this.$("[data-tile]");

    // mode flags live on :host so the CSS can switch syntax
    this.dataset.typed = String(s.typed);
    this.dataset.broken = String(s.breakAttr);

    if (s.breakAttr) {
      bar.removeAttribute("data-size");
      tile.removeAttribute("data-angle");
      bar.removeAttribute("data-hue");
    } else {
      bar.setAttribute("data-size", `${s.size}px`);
      bar.setAttribute("data-hue", String(s.hue));
      tile.setAttribute("data-angle", `${s.angle}deg`);
      tile.setAttribute("data-hue", String(s.hue));
    }

    this.$$("[data-col]").forEach((col) => {
      if (!s.breakAttr) {
        col.setAttribute("data-size", `${col.dataset.pct}%`);
        col.setAttribute("data-size-hue", col.dataset.hue);
        col.setAttribute("data-hue", col.dataset.hue);
      } else {
        col.removeAttribute("data-size");
      }
    });

    // JS only mirrors the hue into a variable for the untyped/fallback path
    if (!probe.attr() || !s.typed) {
      root.host.style.setProperty("--hue", String(s.hue));
      bar.style.setProperty("--hue", String(s.hue));
    }

    // computed readout
    const styles = getComputedStyle(bar);
    const readout = this.$("[data-readout]");
    if (readout) {
      readout.innerHTML = `
        <div class="at-row"><span>${esc(this.s("width"))}</span><b>${esc(styles.width)}</b></div>
        <div class="at-row"><span>${esc(this.s("colour"))}</span><b>hsl(${s.hue} 84% 55%)</b></div>
        <div class="at-row"><span>${esc(this.s("rotation"))}</span><b>${s.breakAttr ? "0deg" : `${s.angle}deg`}</b></div>
        <div class="at-row"><span>syntax</span><b>${esc(s.typed ? this.s("modeTyped") : this.s("modeLegacy"))}</b></div>
        ${s.breakAttr ? `<div class="at-row"><span>${esc(this.s("broken"))}</span><b>${esc(this.s("fallback", { value: "45%" }))}</b></div>` : ""}`;
    }

    this.setStatus(
      s.breakAttr ? this.s("broken") : s.typed ? this.s("modeTyped") : this.s("modeLegacy"),
      s.breakAttr ? "warn" : probe.attr() ? "ok" : "warn"
    );
  }

  update() {
    this.paint();
  }

  code() {
    if (!this.state.typed) {
      return `/* the untyped form — not valid for real properties */
.chart-bar {
  width: attr(data-size px, 45%);
}

/* most engines ignore this for width,
   so the fallback (45%) is what you actually get */`;
    }
    return `/* registered, typed, and with a fallback */
.chart-bar {
  width: attr(data-size type(<length>), 45%);
  background: hsl(attr(data-hue type(<number>), 92) 84% 55%);
}

.activity-bar {
  height: attr(data-size type(<percentage>), 40%);
}

.tile {
  rotate: attr(data-angle type(<angle>), 0deg);
}

/* ${this.state.breakAttr ? "data-size is gone → 45% keeps the layout alive" : `data-size=${this.state.size} → the attribute drives the width`} */`;
  }
}

customElements.define("mww-attr-css", AttrCssDemo);
export const tag = "mww-attr-css";

/* ==========================================================================
   <mww-ios-statusbar> — the iOS 27 blur workaround, on a simulated phone
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, clamp } from "../../util.js";

const STR = {
  en: {
    stage: "Status bar · simulated iPhone",
    height: "Element height",
    width: "Element width",
    top: "Distance from top",
    color: "Colour",
    approach: "Approach",
    bodyBg: "body background",
    fixedEl: "fixed element",
    scroll: "Scroll the page",
    checks: "Requirements for a solid bar",
    c1: "at least 6px tall",
    c2: "at least 80% of the width",
    c3: "within 4px of the top",
    blur: "blur remains",
    solid: "solid status bar",
    whyFixed: "A fixed element near the top is the only approach that works.",
    whyBlur: "The blur stays: meet all three requirements with the fixed element.",
    note: "iOS 27 only reproduces on an installed PWA, so this phone is a simulation — but the thresholds are the ones from the issue. theme-color and apple-mobile-web-app-status-bar-style are ignored.",
    caption: "your element",
    content: "Installed PWA · no browser chrome",
    title: "Q3 in review",
    body: "Revenue is up 18% and the forecast finally stopped embarrassing us. Scroll and watch the top of the screen.",
    meta: "Added to Home Screen · works offline",
    simulated: "simulation",
  },
  da: {
    stage: "Statuslinje · simuleret iPhone",
    height: "Elementets højde",
    width: "Elementets bredde",
    top: "Afstand til toppen",
    color: "Farve",
    approach: "Metode",
    bodyBg: "body-baggrund",
    fixedEl: "fast element",
    scroll: "Scroll siden",
    checks: "Krav for en solid linje",
    c1: "mindst 6px høj",
    c2: "mindst 80% af bredden",
    c3: "inden for 4px af toppen",
    blur: "blur tilbage",
    solid: "solid statuslinje",
    whyFixed: "Et fast element nær toppen er den eneste metode, der virker.",
    whyBlur: "Bluren bliver: opfyld alle tre krav med det faste element.",
    note: "iOS 27 viser sig kun i en installeret PWA, så telefonen er en simulation — men grænserne er dem fra udgaven. theme-color og apple-mobile-web-app-status-bar-style ignoreres.",
    caption: "dit element",
    content: "Installeret PWA · ingen browser-chrome",
    title: "Q3 i review",
    body: "Omsætningen er op 18%, og prognosen holder endelig. Scroll og se toppen af skærmen.",
    meta: "Føjet til hjemmeskærmen · virker offline",
    simulated: "simulation",
  },
  es: {
    stage: "Barra de estado · iPhone simulado",
    height: "Altura del elemento",
    width: "Ancho del elemento",
    top: "Distancia al borde",
    color: "Color",
    approach: "Enfoque",
    bodyBg: "fondo del body",
    fixedEl: "elemento fijo",
    scroll: "Desplazar la página",
    checks: "Requisitos para una barra sólida",
    c1: "al menos 6px de alto",
    c2: "al menos el 80% del ancho",
    c3: "a 4px o menos del borde",
    blur: "el desenfoque sigue",
    solid: "barra sólida",
    whyFixed: "Un elemento fijo cerca del borde superior es el único enfoque que funciona.",
    whyBlur: "El desenfoque permanece: cumple los tres requisitos con el elemento fijo.",
    note: "iOS 27 solo se reproduce en una PWA instalada, así que este teléfono es una simulación, pero los umbrales son los de la edición. theme-color y apple-mobile-web-app-status-bar-style se ignoran.",
    caption: "tu elemento",
    content: "PWA instalada · sin chrome del navegador",
    title: "Q3 en revisión",
    body: "Los ingresos suben un 18% y la previsión por fin deja de dar vergüenza. Desplaza y mira la parte superior.",
    meta: "Añadida a inicio · funciona sin conexión",
    simulated: "simulación",
  },
  ch: {
    stage: "状态栏 · 模拟 iPhone",
    height: "元素高度",
    width: "元素宽度",
    top: "距顶部距离",
    color: "颜色",
    approach: "方案",
    bodyBg: "body 背景色",
    fixedEl: "固定元素",
    scroll: "滚动画布",
    checks: "纯色状态栏的条件",
    c1: "至少 6px 高",
    c2: "至少 80% 宽度",
    c3: "距顶部不超过 4px",
    blur: "仍有模糊",
    solid: "纯色状态栏",
    whyFixed: "靠近顶部的固定元素是唯一有效的办法。",
    whyBlur: "模糊还在：用固定元素同时满足三个条件。",
    note: "iOS 27 只在已安装的 PWA 里出现，所以这台手机是模拟——但阈值来自该期。theme-color 和 apple-mobile-web-app-status-bar-style 都被忽略。",
    caption: "你的元素",
    content: "已安装 PWA · 无浏览器工具栏",
    title: "Q3 回顾",
    body: "收入上涨 18%，预测终于不再难看。滚动一下，看看屏幕顶部。",
    meta: "已添加到主屏幕 · 离线可用",
    simulated: "模拟",
  },
};

const COLORS = [
  { value: "#0a0b0d", label: "ink", text: "#f4f2ec" },
  { value: "#c9ff4a", label: "lime", text: "#0a0c0f" },
  { value: "#f4f2ec", label: "paper", text: "#0a0b0d" },
];

export class IosStatusBarDemo extends DemoElement {
  static demo = "iosStatusBar";
  static prefix = "ios";
  static defaults = {
    height: 0,
    width: 100,
    top: 0,
    color: "#0a0b0d",
    approach: "body",
    scroll: false,
  };
  static strings = STR;

  static css = `
    .ios-wrap { display: grid; gap: .8rem; place-items: center; }
    @container lab (min-width: 44rem) { .ios-wrap { grid-template-columns: minmax(0,17rem) minmax(0,1fr); align-items: start; } }

    .ios-phone { position: relative; width: 100%; max-width: 250px; aspect-ratio: 9 / 16.5; border-radius: 30px; border: 6px solid #1c2026; background: #0b0e13; overflow: hidden; box-shadow: 0 30px 60px -30px #000, 0 0 0 1px #2a313b; }
    .ios-safe { position: absolute; inset: 0 0 auto; height: 30px; z-index: 4; background: transparent; transition: background var(--dur-3) var(--ease); }
    .ios-phone[data-solid="true"] .ios-safe { background: var(--sb-color); }
    .ios-blur { position: absolute; inset: 0 0 auto; height: var(--blur-h, 62px); z-index: 3; background: linear-gradient(180deg, rgba(20,25,33,.35), rgba(20,25,33,.05)); backdrop-filter: blur(16px) saturate(130%); -webkit-backdrop-filter: blur(16px) saturate(130%); mask-image: linear-gradient(180deg, #000 55%, transparent); transition: height var(--dur-3) var(--ease); }
    .ios-phone[data-solid="true"] .ios-blur { height: 0; }
    .ios-status { position: absolute; inset: 0 0 auto; height: 30px; z-index: 6; display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-family: var(--font-sans); font-size: .58rem; font-weight: 600; color: var(--text); }
    .ios-phone[data-solid="true"] .ios-status { color: var(--sb-text); }
    .ios-sys { display: inline-flex; align-items: center; gap: 3px; }
    .ios-sig { width: 12px; height: 7px; border-left: 1px solid currentColor; border-right: 1px solid currentColor; position: relative; opacity: .85; }
    .ios-sig::after { content: ""; position: absolute; inset: 2px 2px 0; background: currentColor; opacity: .5; }
    .ios-bat { width: 15px; height: 7px; border: 1px solid currentColor; border-radius: 2px; position: relative; opacity: .9; }
    .ios-bat::before { content: ""; position: absolute; inset: 1px 4px 1px 1px; background: currentColor; border-radius: 1px; }
    .ios-bat::after { content: ""; position: absolute; right: -3px; top: 2px; width: 2px; height: 3px; background: currentColor; border-radius: 0 1px 1px 0; }

    .ios-el { position: absolute; left: 50%; transform: translateX(-50%); top: var(--el-top, 0px); z-index: 5; height: var(--el-h, 0px); width: var(--el-w, 100%); background: var(--sb-color); transition: all var(--dur-3) var(--ease); outline: 1px dashed rgba(201,255,74,.75); outline-offset: 1px; }
    .ios-phone[data-solid="true"] .ios-el { outline-color: transparent; }
    .ios-el::after { content: attr(data-label); position: absolute; left: 4px; top: 100%; font-family: var(--font-mono); font-size: 7px; letter-spacing: .08em; text-transform: uppercase; color: rgba(201,255,74,.85); white-space: nowrap; opacity: 0; }
    .ios-phone[data-solid="false"] .ios-el::after { opacity: 1; }

    .ios-page { position: relative; z-index: 1; padding-top: 0; transition: transform var(--dur-3) var(--ease); }
    .ios-page[data-scrolled="true"] { transform: translateY(-58px); }
    .ios-hero { padding: 40px 14px 14px; background: linear-gradient(160deg, rgba(201,255,74,.16), rgba(166,143,255,.12) 60%, transparent); }
    .ios-hero strong { display: block; font-size: 1.05rem; letter-spacing: -.02em; line-height: 1.1; }
    .ios-hero span { display: block; font-family: var(--font-mono); font-size: .48rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); margin-bottom: .3rem; }
    .ios-body { padding: 0 14px 14px; font-size: .64rem; line-height: 1.55; color: var(--dim); }
    .ios-body p { margin: 0 0 .6rem; }
    .ios-cards { display: grid; gap: 5px; margin-top: .6rem; }
    .ios-cards i { display: block; height: 26px; border-radius: 7px; background: rgba(255,255,255,.06); border: 1px solid var(--line-soft); }
    .ios-cards i:nth-child(2) { width: 78%; }
    .ios-cards i:nth-child(3) { width: 88%; }
    .ios-meta { margin-top: .7rem; padding-top: .5rem; border-top: 1px solid var(--line-soft); font-family: var(--font-mono); font-size: .48rem; color: var(--faint); letter-spacing: .05em; }

    .ios-side { display: grid; gap: .6rem; width: 100%; }
    .ios-verdict { padding: .6rem .7rem; border-radius: var(--r-2); border: 1px solid var(--line-soft); background: rgba(0,0,0,.24); font-size: .76rem; line-height: 1.45; color: var(--dim); }
    .ios-verdict strong { display: block; font-size: .86rem; color: var(--text); margin-bottom: .15rem; }
    .ios-verdict[data-solid="true"] { border-color: rgba(95,224,140,.32); background: rgba(95,224,140,.06); }
    .ios-verdict[data-solid="true"] strong { color: var(--green); }
    .ios-verdict[data-solid="false"] { border-color: rgba(255,190,92,.28); background: rgba(255,190,92,.05); }
    .ios-verdict[data-solid="false"] strong { color: var(--amber); }
    .ios-check { display: grid; grid-template-columns: 1rem minmax(0,1fr) auto; gap: .4rem; align-items: center; padding: .22rem .1rem; font-family: var(--font-mono); font-size: .62rem; color: var(--faint); }
    .ios-check i { font-style: normal; }
    .ios-check[data-ok="true"] { color: var(--text); }
    .ios-check[data-ok="true"] i { color: var(--green); }
    .ios-check[data-ok="false"] i { color: var(--red); }
    .ios-check b { font-weight: 400; color: var(--faint); }
  `;

  controls() {
    return `
      ${this.range({ key: "height", label: this.s("height"), min: 0, max: 48, step: 1, unit: "px" })}
      ${this.range({ key: "width", label: this.s("width"), min: 40, max: 100, step: 1, unit: "%" })}
      ${this.range({ key: "top", label: this.s("top"), min: 0, max: 12, step: 1, unit: "px" })}
      ${this.select({
        key: "color",
        label: this.s("color"),
        options: COLORS.map((c) => ({ value: c.value, label: c.label })),
      })}
      ${this.segmented({
        key: "approach",
        label: this.s("approach"),
        options: [
          { value: "body", label: this.s("bodyBg") },
          { value: "fixed", label: this.s("fixedEl") },
        ],
      })}
      ${this.toggle({ key: "scroll", label: this.s("scroll") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    const color = COLORS.find((c) => c.value === this.state.color) || COLORS[0];
    return `
      <div class="ios-wrap">
        <div class="ios-phone" data-phone data-solid="false" style="--sb-color:${color.value};--sb-text:${color.text}">
          <div class="ios-safe"></div>
          <div class="ios-page" data-page>
            <div class="ios-hero">
              <span>${esc(this.s("content"))}</span>
              <strong>${esc(this.s("title"))}</strong>
            </div>
            <div class="ios-body">
              <p>${esc(this.s("body"))}</p>
              <div class="ios-cards"><i></i><i></i><i></i></div>
              <div class="ios-meta">${esc(this.s("meta"))}</div>
            </div>
          </div>
          <div class="ios-blur"></div>
          <div class="ios-el" data-el data-label="${esc(this.s("caption"))}"></div>
          <div class="ios-status">
            <span>9:41</span>
            <span class="ios-sys"><span class="ios-sig"></span><span class="ios-bat"></span></span>
          </div>
        </div>

        <div class="ios-side">
          <div class="ios-verdict" data-verdict></div>
          <div class="box">
            <h4 class="box-title">${esc(this.s("checks"))}</h4>
            <div data-checks></div>
          </div>
          <div class="row">
            <span class="badge" data-tone="accent">${esc(this.s("simulated"))}</span>
            <code style="font-family:var(--font-mono);font-size:.58rem;color:var(--faint)">height:${this.state.height}px · width:${this.state.width}% · top:${this.state.top}px</code>
          </div>
        </div>
      </div>`;
  }

  afterRender() {
    this.paint();
  }

  paint() {
    const s = this.state;
    const phone = this.$("[data-phone]");
    if (!phone) return;
    const el = this.$("[data-el]");
    const color = COLORS.find((c) => c.value === s.color) || COLORS[0];

    const h = s.approach === "fixed" ? s.height : 0;
    const w = s.approach === "fixed" ? s.width : 100;
    const t = s.approach === "fixed" ? s.top : 0;

    const checks = [
      { label: this.s("c1"), ok: h >= 6, value: `${h}px` },
      { label: this.s("c2"), ok: w >= 80, value: `${w}%` },
      { label: this.s("c3"), ok: t <= 4, value: `${t}px` },
    ];
    const solid = checks.every((c) => c.ok);

    phone.dataset.solid = String(solid);
    phone.style.setProperty("--sb-color", color.value);
    phone.style.setProperty("--sb-text", color.text);
    el.style.setProperty("--el-h", `${Math.max(0, h)}px`);
    el.style.setProperty("--el-w", `${w}%`);
    el.style.setProperty("--el-top", `${t}px`);

    this.$("[data-page]").dataset.scrolled = String(Boolean(s.scroll));

    this.$("[data-checks]").innerHTML = checks
      .map(
        (c) =>
          `<div class="ios-check" data-ok="${c.ok}"><i>${c.ok ? "✓" : "✕"}</i><span>${esc(c.label)}</span><b>${esc(c.value)}</b></div>`
      )
      .join("");

    const verdict = this.$("[data-verdict]");
    verdict.dataset.solid = String(solid);
    verdict.innerHTML = `<strong>${esc(solid ? this.s("solid") : this.s("blur"))}</strong>${
      s.approach === "body" ? esc(this.s("whyFixed")) : solid ? "" : esc(this.s("whyBlur"))
    }`;
    this.setStatus(solid ? this.s("solid") : this.s("blur"), solid ? "ok" : "warn");
  }

  update() {
    this.paint();
    const hint = this.$("code");
    if (hint) {
      hint.textContent = `height:${this.state.height}px · width:${this.state.width}% · top:${this.state.top}px`;
    }
  }

  code() {
    const s = this.state;
    const h = Math.max(s.height, 6);
    const w = clamp(s.width, 80, 100);
    return `/* what does not work on iOS 27 */
<meta name="theme-color" content="#ff0000">            /* ignored */
<meta name="apple-mobile-web-app-status-bar-style" content="black"> /* ignored */

body { background: ${s.color}; }   /* colours the bar, keeps the blur underneath */

/* what does work: a fixed element, at least 6px tall,
   at least 80% of the width, within 4px of the top */
.statusbar {
  position: fixed;
  top: ${Math.min(s.top, 4)}px;
  left: 50%;
  translate: -50% 0;
  width: ${w}%;
  height: ${h}px;
  background: ${s.color};
}

/* the bar takes this colour and stays solid while scrolling.
   a transparent bar without blur is still not possible. */`;
  }
}

customElements.define("mww-ios-statusbar", IosStatusBarDemo);
export const tag = "mww-ios-statusbar";

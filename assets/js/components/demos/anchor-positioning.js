/* ==========================================================================
   <mww-anchor-positioning> — anchor-name / position-anchor / position-area
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Anchor → floating card",
    area: "position-area",
    flip: "position-try-fallbacks",
    css: "The CSS",
    supported: "anchor positioning",
    fallback: "scripted fallback",
    note: "The card is glued to the button with CSS only. Where anchor positioning is missing, the demo measures the button and positions the card with JavaScript.",
    hint: "Move the scene by resizing the window — the card follows without a scroll listener.",
    buy: "Buy the print",
    tipTitle: "Ships tomorrow",
    tipBody: "Signed, numbered and packed in a tube.",
    details: "Details",
  },
  da: {
    stage: "Anker → flydende kort",
    area: "position-area",
    flip: "position-try-fallbacks",
    css: "CSS'en",
    supported: "anchor positioning",
    fallback: "scripted fallback",
    note: "Kortet er limet til knappen med ren CSS. Hvor anchor positioning mangler, måler demoen knappen og placerer kortet med JavaScript.",
    hint: "Flyt scenen ved at ændre vinduesstørrelsen — kortet følger uden en scroll-lytter.",
    buy: "Køb trykket",
    tipTitle: "Sendes i morgen",
    tipBody: "Signeret, nummereret og pakket i en rørpost.",
    details: "Detaljer",
  },
  es: {
    stage: "Ancla → tarjeta flotante",
    area: "position-area",
    flip: "position-try-fallbacks",
    css: "El CSS",
    supported: "anchor positioning",
    fallback: "posición por script",
    note: "La tarjeta está pegada al botón solo con CSS. Donde falta anchor positioning, la demo mide el botón y coloca la tarjeta con JavaScript.",
    hint: "Cambia el tamaño de la ventana: la tarjeta sigue sin listener de scroll.",
    buy: "Comprar la lámina",
    tipTitle: "Sale mañana",
    tipBody: "Firmada, numerada y enviada en un tubo.",
    details: "Detalles",
  },
  ch: {
    stage: "锚点 → 浮动卡片",
    area: "position-area",
    flip: "position-try-fallbacks",
    css: "CSS",
    supported: "anchor positioning",
    fallback: "脚本回退",
    note: "卡片只用 CSS 就粘在按钮上。缺少 anchor positioning 时，演示会测量按钮并用 JavaScript 定位。",
    hint: "改变窗口大小移动场景——卡片会跟着走，不需要滚动监听。",
    buy: "购买版画",
    tipTitle: "明天发货",
    tipBody: "签名、编号，卷筒包装寄出。",
    details: "详情",
  },
};

const AREAS = ["top", "bottom", "left", "right"];

export class AnchorPositioningDemo extends DemoElement {
  static demo = "anchorPositioning";
  static prefix = "ap";
  static defaults = { area: "top", flip: true };
  static strings = STR;

  static css = `
    .ap-scene { position: relative; display: grid; place-items: center; min-height: 17rem; border: 1px dashed var(--line); border-radius: var(--r-2); background:
      radial-gradient(60% 60% at 50% 40%, rgba(201,255,74,.05), transparent 70%),
      repeating-linear-gradient(0deg, transparent 0 31px, rgba(255,255,255,.03) 31px 32px); overflow: hidden; }

    .ap-anchor { anchor-name: --ap; position: relative; z-index: 2; }
    .ap-card {
      position: absolute;
      position-anchor: --ap;
      position-area: var(--ap-area, top);
      position-try-fallbacks: var(--ap-try, none);
      margin: .5rem;
      width: 12.5rem;
      border: 1px solid var(--line-bright);
      border-radius: var(--r-2);
      background: #171c24;
      color: var(--text);
      padding: .6rem .7rem;
      box-shadow: 0 18px 40px -22px #000;
      z-index: 3;
    }
    .ap-card strong { display: block; font-size: .78rem; margin-bottom: .15rem; }
    .ap-card p { margin: 0; font-size: .68rem; line-height: 1.45; color: var(--dim); }
    .ap-card .mono-label { margin-top: .4rem; display: block; }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "area",
        label: this.s("area"),
        options: AREAS.map((a) => ({ value: a, label: a })),
      })}
      ${this.toggle({ key: "flip", label: this.s("flip") })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="ap-scene" data-scene>
      <button class="btn accent ap-anchor" type="button" data-anchor>${esc(this.s("buy"))}</button>
      <div class="ap-card" data-card>
        <strong>${esc(this.s("tipTitle"))}</strong>
        <p>${esc(this.s("tipBody"))}</p>
        <span class="mono-label" data-mode></span>
      </div>
    </div>
    <span class="mono-label">${esc(this.s("css"))}</span>
    <pre class="code" style="max-height:12rem;border:1px solid var(--line-soft);border-radius:8px"><code data-css></code></pre>`;
  }

  afterRender() {
    this._supported = CSS.supports("position-area", "top");
    this.paint();
  }

  paint() {
    const scene = this.$("[data-scene]");
    const anchor = this.$("[data-anchor]");
    const card = this.$("[data-card]");
    if (!scene) return;

    scene.style.setProperty("--ap-area", this.state.area);
    scene.style.setProperty("--ap-try", this.state.flip ? "flip-block, flip-inline" : "none");

    if (this._supported) {
      card.style.left = "";
      card.style.top = "";
      card.style.insetInlineStart = "";
    } else {
      this.positionFallback();
    }

    this.$("[data-mode]").textContent = this._supported ? this.s("supported") : this.s("fallback");
    this.$("[data-css]").textContent = `.button  { anchor-name: --ap; }

.tooltip {
  position: absolute;
  position-anchor: --ap;
  position-area: ${this.state.area};${this.state.flip ? "\n  position-try-fallbacks: flip-block, flip-inline;" : ""}
}`;
    this.setStatus(this._supported ? this.s("supported") : this.s("fallback"), this._supported ? "ok" : "warn");
  }

  positionFallback() {
    const scene = this.$("[data-scene]").getBoundingClientRect();
    const anchor = this.$("[data-anchor]").getBoundingClientRect();
    const card = this.$("[data-card]");
    const w = 200;
    const h = card.offsetHeight || 90;
    let left = anchor.left - scene.left + anchor.width / 2 - w / 2;
    let top = anchor.top - scene.top + anchor.height / 2 - h / 2;
    if (this.state.area === "top") top = anchor.top - scene.top - h - 8;
    if (this.state.area === "bottom") top = anchor.bottom - scene.top + 8;
    if (this.state.area === "left") left = anchor.left - scene.left - w - 8;
    if (this.state.area === "right") left = anchor.right - scene.left + 8;
    Object.assign(card.style, {
      left: `${Math.max(8, Math.min(scene.width - w - 8, left))}px`,
      top: `${Math.max(8, Math.min(scene.height - h - 8, top))}px`,
    });
  }

  update() {
    this.paint();
  }

  code() {
    return `/* name the anchor */
.button { anchor-name: --ap; }

/* and place anything relative to it */
.tooltip {
  position: absolute;
  position-anchor: --ap;
  position-area: ${this.state.area};
${this.state.flip ? "  position-try-fallbacks: flip-block, flip-inline;\n" : ""}}

/* no measuring, no scroll or resize listeners,
   no portal, no layout thrash */`;
  }
}

customElements.define("mww-anchor-positioning", AnchorPositioningDemo);
export const tag = "mww-anchor-positioning";

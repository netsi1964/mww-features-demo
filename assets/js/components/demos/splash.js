/* ==========================================================================
   <mww-splash> — iOS startup images, generated
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Boot screen preview & links",
    color: "Background",
    name: "App name",
    ink: "ink",
    olive: "olive",
    paper: "paper",
    links: "Generated links",
    copy: "Copy the links",
    copied: "Links copied",
    note: "iOS does not read the splash screen from the manifest. Every device needs its own apple-touch-startup-image link with a matching media query.",
    hint: "Pick a colour that matches your app's first paint — then the hand-off is invisible.",
    booting: "booting…",
    size: "sizes",
    count: "{n} devices covered",
  },
  da: {
    stage: "Boot-skærm og links",
    color: "Baggrund",
    name: "Appnavn",
    ink: "blæk",
    olive: "oliven",
    paper: "papir",
    links: "Genererede links",
    copy: "Kopiér linkene",
    copied: "Links kopieret",
    note: "iOS læser ikke splashskærmen fra manifestet. Hver enhed skal have sit eget apple-touch-startup-image-link med et matchende media query.",
    hint: "Vælg en farve, der matcher appens første paint — så er overdragelsen usynlig.",
    booting: "starter…",
    size: "størrelser",
    count: "{n} enheder dækket",
  },
  es: {
    stage: "Pantalla de arranque y enlaces",
    color: "Fondo",
    name: "Nombre de la app",
    ink: "tinta",
    olive: "oliva",
    paper: "papel",
    links: "Enlaces generados",
    copy: "Copiar los enlaces",
    copied: "Enlaces copiados",
    note: "iOS no lee la pantalla de inicio del manifest. Cada dispositivo necesita su propio enlace apple-touch-startup-image con una media query que coincida.",
    hint: "Elige un color que coincida con el primer pintado: el traspaso se vuelve invisible.",
    booting: "arrancando…",
    size: "tamaños",
    count: "{n} dispositivos cubiertos",
  },
  ch: {
    stage: "启动画面预览与链接",
    color: "背景",
    name: "应用名",
    ink: "墨",
    olive: "橄榄",
    paper: "纸",
    links: "生成的链接",
    copy: "复制链接",
    copied: "链接已复制",
    note: "iOS 不从 manifest 读取启动图。每台设备都要有自己的 apple-touch-startup-image 链接和匹配的 media query。",
    hint: "选一个和应用首屏一致的颜色——交接就看不出来了。",
    booting: "启动中…",
    size: "尺寸",
    count: "覆盖 {n} 台设备",
  },
};

const COLORS = {
  ink: "#0b0e13",
  olive: "#2b3a12",
  paper: "#f2efe6",
};

const DEVICES = [
  { name: "iPhone 15 Pro Max", w: 430, h: 932, dpr: 3, file: "iphone-15-pro-max" },
  { name: "iPhone SE", w: 375, h: 667, dpr: 2, file: "iphone-se" },
  { name: "iPad Pro 12.9", w: 1024, h: 1366, dpr: 2, file: "ipad-pro-12" },
  { name: "iPhone 15", w: 393, h: 852, dpr: 3, file: "iphone-15" },
];

export class SplashDemo extends DemoElement {
  static demo = "splash";
  static prefix = "sp";
  static defaults = { color: "#0b0e13", name: "Acme" };
  static strings = STR;

  static css = `
    .sp-grid { display: grid; gap: .8rem; }
    @container lab (min-width: 44rem) { .sp-grid { grid-template-columns: minmax(0,14rem) minmax(0,1fr); align-items: start; } }

    .sp-phone { position: relative; width: 100%; max-width: 200px; aspect-ratio: 9 / 16; border-radius: 26px; border: 6px solid #1c2026; overflow: hidden; box-shadow: 0 24px 50px -30px #000, 0 0 0 1px #2a313b; display: grid; place-items: center; transition: background var(--dur-2) var(--ease); }
    .sp-boot { display: grid; justify-items: center; gap: .5rem; }
    .sp-icon { width: 54px; height: 54px; border-radius: 14px; background: linear-gradient(150deg, #c9ff4a, #6db322); color: #0a0c0f; display: grid; place-items: center; font-weight: 700; font-size: 1.2rem; }
    .sp-name { font-size: .8rem; font-weight: 600; letter-spacing: -.01em; }
    .sp-spin { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-top-color: transparent; animation: sp-spin 1s linear infinite; opacity: .45; }
    @keyframes sp-spin { to { rotate: 360deg; } }
    .sp-links { display: grid; gap: .35rem; }
    .sp-link { display: grid; gap: .1rem; padding: .4rem .5rem; border: 1px solid var(--line-soft); border-radius: 6px; background: #07080a; }
    .sp-link b { font-family: var(--font-mono); font-size: .56rem; color: var(--accent); font-weight: 500; }
    .sp-link code { font-family: var(--font-mono); font-size: .52rem; color: var(--faint); overflow-wrap: anywhere; }
  `;

  controls() {
    return `
      ${this.select({
        key: "color",
        label: this.s("color"),
        options: [
          { value: COLORS.ink, label: this.s("ink") },
          { value: COLORS.olive, label: this.s("olive") },
          { value: COLORS.paper, label: this.s("paper") },
        ],
      })}
      ${this.text({ key: "name", label: this.s("name") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="sp-grid">
      <div class="sp-phone" data-phone style="background:${this.state.color}">
        <div class="sp-boot" data-boot>
          <span class="sp-icon" data-icon>${esc((this.state.name || "A").slice(0, 1).toUpperCase())}</span>
          <span class="sp-name" data-boot-name>${esc(this.state.name || "Acme")}</span>
          <span class="sp-spin" aria-hidden="true"></span>
          <span class="mono-label" style="font-size:.5rem">${esc(this.s("booting"))}</span>
        </div>
      </div>

      <div class="stack">
        <div class="row">
          <span class="mono-label">${esc(this.s("links"))}</span>
          <button class="btn ghost tiny" type="button" data-action="copy" style="margin-left:auto">${esc(this.s("copy"))}</button>
        </div>
        <div class="sp-links" data-links></div>
        <span class="mono-label" data-count></span>
        <p class="field-hint">${esc(this.s("hint"))}</p>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="copy"]').addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(this.linksMarkup());
        this.toast(this.s("copied"));
      } catch {
        /* clipboard blocked */
      }
    });
    this.paint();
  }

  linksMarkup() {
    return DEVICES.map(
      (d) =>
        `<link rel="apple-touch-startup-image"\n      href="/splash/${d.file}.png"\n      media="(device-width: ${d.w}px) and (device-height: ${d.h}px) and (-webkit-device-pixel-ratio: ${d.dpr})">`
    ).join("\n");
  }

  paint() {
    const name = this.state.name || "Acme";
    this.$("[data-phone]").style.background = this.state.color;
    this.$("[data-phone]").style.color = this.state.color === COLORS.paper ? "#121417" : "#f4f2ec";
    this.$("[data-icon]").textContent = name.slice(0, 1).toUpperCase();
    this.$("[data-boot-name]").textContent = name;
    this.$("[data-boot]").style.color = this.state.color === COLORS.paper ? "#121417" : "#f4f2ec";

    const html = this.linksMarkup()
      .split("\n\n")
      .map(
        (block, i) =>
          `<div class="sp-link"><b>${esc(DEVICES[i].name)} · ${DEVICES[i].w}×${DEVICES[i].h} @${DEVICES[i].dpr}x</b><code>${esc(
            block.replace(/<\/?link[^>]*>/g, "").trim().replace(/\s+/g, " ")
          )}</code></div>`
      )
      .join("");
    this.$("[data-links]").innerHTML = html;
    this.$("[data-count]").textContent = this.s("count", { n: DEVICES.length });
    this.setStatus(`${DEVICES.length} · ${this.s("size")}`, "ok");
  }

  update() {
    this.paint();
  }

  code() {
    return `<!-- one per device, in <head> -->
${this.linksMarkup()}

/* generate the images with your background colour,
   your icon and the device's pixel size */
/* match the first paint exactly, or iOS will flash */`;
  }
}

customElements.define("mww-splash", SplashDemo);
export const tag = "mww-splash";

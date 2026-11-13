/* ==========================================================================
   <mww-bottom-sheet> — a modal <dialog> anchored to the bottom
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Share → bottom sheet",
    snap: "Snap point",
    half: "half",
    full: "full",
    open: "Share",
    title: "Share this report",
    copy: "Copy link",
    message: "Message",
    save: "Save offline",
    cancel: "Cancel",
    copied: "Link copied",
    note: "The sheet is a native <dialog> in the top layer: backdrop, Escape and focus trapping come for free. Only the position and the animation are CSS.",
    hint: "Try Escape and the backdrop — both close it without a line of JavaScript.",
    closed: "closed",
    opened: "open · showModal()",
  },
  da: {
    stage: "Del → bottom sheet",
    snap: "Snap-punkt",
    half: "halv",
    full: "fuld",
    open: "Del",
    title: "Del denne rapport",
    copy: "Kopiér link",
    message: "Besked",
    save: "Gem offline",
    cancel: "Annuller",
    copied: "Link kopieret",
    note: "Arket er en native <dialog> i top-layer: baggrundsslør, Escape og fokusfælde følger med. Kun placeringen og animationen er CSS.",
    hint: "Prøv Escape og baggrunden — begge lukker uden en linje JavaScript.",
    closed: "lukket",
    opened: "åben · showModal()",
  },
  es: {
    stage: "Compartir → bottom sheet",
    snap: "Punto de anclaje",
    half: "mitad",
    full: "completo",
    open: "Compartir",
    title: "Comparte este informe",
    copy: "Copiar enlace",
    message: "Mensaje",
    save: "Guardar offline",
    cancel: "Cancelar",
    copied: "Enlace copiado",
    note: "La hoja es un <dialog> nativo en la capa superior: fondo, Escape y trampa de foco vienen gratis. Solo la posición y la animación son CSS.",
    hint: "Prueba Escape y el fondo: ambos cierran sin una línea de JavaScript.",
    closed: "cerrado",
    opened: "abierto · showModal()",
  },
  ch: {
    stage: "分享 → 底部弹层",
    snap: "停靠高度",
    half: "一半",
    full: "全屏",
    open: "分享",
    title: "分享这份报告",
    copy: "复制链接",
    message: "发消息",
    save: "离线保存",
    cancel: "取消",
    copied: "链接已复制",
    note: "这个弹层是顶层里的原生 <dialog>：遮罩、Esc 和焦点陷阱都是免费的。只有位置和动画是 CSS。",
    hint: "试试 Esc 和遮罩——不用一行 JavaScript 都能关掉。",
    closed: "已关闭",
    opened: "打开 · showModal()",
  },
};

export class BottomSheetDemo extends DemoElement {
  static demo = "bottomSheet";
  static prefix = "bs";
  static defaults = { snap: "half" };
  static strings = STR;

  static css = `
    .bs-grid { display: grid; gap: .8rem; place-items: center; }
    @container lab (min-width: 42rem) { .bs-grid { grid-template-columns: minmax(0,16rem) minmax(0,1fr); align-items: start; } }

    .bs-phone { position: relative; width: 100%; max-width: 230px; aspect-ratio: 9 / 16; border-radius: 26px; border: 6px solid #1c2026; background: linear-gradient(170deg, #121a24, #0a0d12); overflow: hidden; box-shadow: 0 24px 50px -30px #000, 0 0 0 1px #2a313b; display: grid; place-items: center; }
    .bs-phone::before { content: ""; position: absolute; top: 7px; left: 50%; translate: -50% 0; width: 60px; height: 14px; border-radius: 8px; background: #05070a; }
    .bs-screen { display: grid; justify-items: center; gap: .8rem; padding: 1rem; }
    .bs-screen p { margin: 0; font-size: .66rem; line-height: 1.5; color: var(--faint); text-align: center; }

    dialog.bs-sheet {
      position: fixed;
      inset: auto 0 0 0;
      margin: 0 auto;
      width: min(100%, 30rem);
      max-height: var(--snap, 62%);
      padding: 0;
      border: 1px solid var(--line-bright);
      border-bottom: 0;
      border-radius: 20px 20px 0 0;
      background: #141920;
      color: var(--text);
      box-shadow: 0 -24px 60px -30px #000;
      overflow: hidden;
      opacity: 0;
      translate: 0 20px;
      transition: opacity .28s var(--ease), translate .28s var(--ease-out), display .28s allow-discrete, overlay .28s allow-discrete;
    }
    dialog.bs-sheet[open] { opacity: 1; translate: 0 0; }
    @starting-style {
      dialog.bs-sheet[open] { opacity: 0; translate: 0 100%; }
    }
    dialog.bs-sheet::backdrop { background: rgba(4, 5, 7, .6); opacity: 0; transition: opacity .28s var(--ease), display .28s allow-discrete, overlay .28s allow-discrete; }
    dialog.bs-sheet[open]::backdrop { opacity: 1; }
    @starting-style { dialog.bs-sheet[open]::backdrop { opacity: 0; } }

    .bs-handle { width: 36px; height: 4px; border-radius: 2px; background: var(--line-bright); margin: 8px auto 4px; }
    .bs-sheet h3 { margin: .3rem 1rem .7rem; font-size: .95rem; }
    .bs-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; padding: 0 1rem .6rem; }
    .bs-action { appearance: none; border: 1px solid var(--line); border-radius: 12px; background: rgba(255,255,255,.04); color: var(--dim); padding: .6rem .3rem; display: grid; justify-items: center; gap: .3rem; font-size: .6rem; cursor: pointer; }
    .bs-action svg { width: 18px; height: 18px; color: var(--accent); }
    .bs-action:hover { background: rgba(255,255,255,.09); color: var(--text); }
    .bs-cancel { display: block; width: calc(100% - 2rem); margin: 0 1rem 1rem; padding: .6rem; border: 0; border-radius: 12px; background: rgba(255,255,255,.06); color: var(--text); font-size: .72rem; cursor: pointer; }
  `;

  controls() {
    return this.segmented({
      key: "snap",
      label: this.s("snap"),
      options: [
        { value: "half", label: this.s("half") },
        { value: "full", label: this.s("full") },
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
    return `<div class="bs-grid">
      <div class="bs-phone">
        <div class="bs-screen">
          <p>${esc(this.s("hint"))}</p>
          <button class="btn accent" type="button" data-action="open">${esc(this.s("open"))}</button>
        </div>
      </div>
      <div class="stack">
        <span class="mono-label" data-state>${esc(this.s("closed"))}</span>
        <div class="log" data-log role="log"></div>
      </div>

      <dialog class="bs-sheet" data-sheet aria-label="${esc(this.s("title"))}">
        <div class="bs-handle" aria-hidden="true"></div>
        <h3>${esc(this.s("title"))}</h3>
        <div class="bs-actions">
          <button class="bs-action" type="button" data-choice="copy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 13a4 4 0 0 0 6 .5l2-2a4 4 0 0 0-6-6l-1 1" stroke-linecap="round"/><path d="M14 11a4 4 0 0 0-6-.5l-2 2a4 4 0 0 0 6 6l1-1" stroke-linecap="round"/></svg>
            ${esc(this.s("copy"))}
          </button>
          <button class="bs-action" type="button" data-choice="message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 5h16v11H9l-5 4V5Z" stroke-linejoin="round"/></svg>
            ${esc(this.s("message"))}
          </button>
          <button class="bs-action" type="button" data-choice="save">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 4h12v16l-6-4-6 4V4Z" stroke-linejoin="round"/></svg>
            ${esc(this.s("save"))}
          </button>
        </div>
        <button class="bs-cancel" type="button" data-choice="cancel">${esc(this.s("cancel"))}</button>
      </dialog>
    </div>`;
  }

  afterRender() {
    const sheet = this.$("[data-sheet]");
    this.$('[data-action="open"]').addEventListener("click", () => {
      sheet.showModal();
      this.$("[data-state]").textContent = this.s("opened");
      this.logLine(this.$("[data-log]"), "showModal()", "ok");
      this.setStatus(this.s("opened"), "ok");
    });
    sheet.addEventListener("close", () => {
      this.$("[data-state]").textContent = this.s("closed");
      this.logLine(this.$("[data-log]"), "close → " + sheet.returnValue, "info");
      this.setStatus(this.s("closed"), "");
    });
    sheet.addEventListener("click", (event) => {
      if (event.target === sheet) sheet.close("backdrop");
    });
    sheet.addEventListener("click", (event) => {
      const choice = event.target.closest("[data-choice]");
      if (!choice) return;
      const value = choice.dataset.choice;
      if (value === "copy") this.toast(this.s("copied"));
      sheet.close(value);
    });
    this.applySnap();
  }

  applySnap() {
    const sheet = this.$("[data-sheet]");
    if (sheet) sheet.style.setProperty("--snap", this.state.snap === "full" ? "94%" : "62%");
  }

  update() {
    this.applySnap();
  }

  code() {
    return `<!-- one element, top layer for free -->
<dialog class="sheet">…</dialog>

/* anchored to the bottom */
.sheet {
  position: fixed;
  inset: auto 0 0 0;
  margin: 0 auto;
  width: min(100%, 30rem);
  max-height: ${this.state.snap === "full" ? "94%" : "62%"};
  border-radius: 20px 20px 0 0;
  translate: 0 20px;
  opacity: 0;
  transition: opacity .28s, translate .28s,
              display .28s allow-discrete,
              overlay .28s allow-discrete;
}

.sheet[open] { translate: 0 0; opacity: 1; }

@starting-style {
  .sheet[open] { translate: 0 100%; opacity: 0; }
}

/* backdrop follows the same pattern */
.sheet::backdrop { opacity: 0; }
.sheet[open]::backdrop { opacity: 1; }`;
  }
}

customElements.define("mww-bottom-sheet", BottomSheetDemo);
export const tag = "mww-bottom-sheet";

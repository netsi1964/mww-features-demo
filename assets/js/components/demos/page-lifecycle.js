/* ==========================================================================
   <mww-page-lifecycle> — visibility, freeze and bfcache
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Where is the page right now?",
    timers: "Stop timers on pagehide",
    hide: "Hide",
    show: "Show",
    freeze: "Freeze",
    resume: "Resume",
    restore: "Restore from bfcache",
    active: "active",
    hidden: "hidden",
    frozen: "frozen",
    cached: "in bfcache",
    terminated: "terminated",
    counter: "timer ticks",
    note: "A page can be hidden, frozen, cached and restored. The chips follow the real events; the buttons simulate the ones the browser only fires at its own pace.",
    hint: "Switch to another tab and come back: visibilitychange is real and gets logged.",
    log: "events",
    persistedLabel: "persisted",
    yes: "yes",
    no: "no",
  },
  da: {
    stage: "Hvor er siden lige nu?",
    timers: "Stop timere ved pagehide",
    hide: "Skjul",
    show: "Vis",
    freeze: "Frys",
    resume: "Genoptag",
    restore: "Gendan fra bfcache",
    active: "aktiv",
    hidden: "skjult",
    frozen: "frosset",
    cached: "i bfcache",
    terminated: "afsluttet",
    counter: "timer-ticks",
    note: "En side kan være skjult, frosset, cachet og gendannet. Chipsene følger de rigtige events; knapperne simulerer dem, browseren kun udløser i sit eget tempo.",
    hint: "Skift til en anden fane og tilbage: visibilitychange er rigtigt og bliver logget.",
    log: "events",
    persistedLabel: "persisted",
    yes: "ja",
    no: "nej",
  },
  es: {
    stage: "¿Dónde está la página ahora?",
    timers: "Parar timers en pagehide",
    hide: "Ocultar",
    show: "Mostrar",
    freeze: "Congelar",
    resume: "Reanudar",
    restore: "Restaurar de bfcache",
    active: "activa",
    hidden: "oculta",
    frozen: "congelada",
    cached: "en bfcache",
    terminated: "terminada",
    counter: "ticks del timer",
    note: "Una página puede ocultarse, congelarse, guardarse en caché y restaurarse. Los chips siguen los eventos reales; los botones simulan los que el navegador lanza a su ritmo.",
    hint: "Cambia de pestaña y vuelve: visibilitychange es real y queda registrado.",
    log: "eventos",
    persistedLabel: "persisted",
    yes: "sí",
    no: "no",
  },
  ch: {
    stage: "页面现在在哪一步？",
    timers: "pagehide 时停掉定时器",
    hide: "隐藏",
    show: "显示",
    freeze: "冻结",
    resume: "恢复",
    restore: "从 bfcache 恢复",
    active: "活跃",
    hidden: "隐藏",
    frozen: "冻结",
    cached: "在 bfcache",
    terminated: "已终止",
    counter: "定时器 tick",
    note: "页面可以被隐藏、冻结、缓存再恢复。状态块跟随真实事件；按钮模拟浏览器按自己节奏触发的那些。",
    hint: "切到别的标签页再回来：visibilitychange 是真的，会被记录下来。",
    log: "事件",
    persistedLabel: "persisted",
    yes: "是",
    no: "否",
  },
};

const STATES = [
  ["active", "active"],
  ["hidden", "hidden"],
  ["frozen", "frozen"],
  ["cached", "cached"],
  ["terminated", "terminated"],
];

export class PageLifecycleDemo extends DemoElement {
  static demo = "pageLifecycle";
  static prefix = "pl";
  static defaults = { timers: true };
  static strings = STR;

  static css = `
    .pl-states { display: flex; flex-wrap: wrap; gap: .25rem; }
    .pl-chip { font-family: var(--font-mono); font-size: .56rem; letter-spacing: .06em; text-transform: uppercase; padding: .22rem .45rem; border-radius: 5px; border: 1px solid var(--line); color: var(--faint); }
    .pl-chip[data-on="true"] { color: var(--accent-ink); background: var(--accent); border-color: var(--accent); font-weight: 600; }
    .pl-counter { display: flex; align-items: baseline; gap: .4rem; }
    .pl-counter strong { font-size: 1.6rem; font-weight: 300; font-variant-numeric: tabular-nums; letter-spacing: -.02em; }
    .pl-counter span { font-family: var(--font-mono); font-size: .56rem; color: var(--faint); text-transform: uppercase; letter-spacing: .1em; }
    .pl-actions { display: flex; flex-wrap: wrap; gap: .3rem; }
  `;

  controls() {
    return `${this.toggle({ key: "timers", label: this.s("timers"), hint: this.s("hint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="stack">
      <div class="pl-states" data-states>
        ${STATES.map(([key]) => `<span class="pl-chip" data-state="${key}">${esc(this.s(key))}</span>`).join("")}
      </div>
      <div class="pl-counter"><strong data-count>0</strong><span>${esc(this.s("counter"))}</span></div>
      <div class="pl-actions">
        <button class="btn tiny" type="button" data-action="hide">${esc(this.s("hide"))}</button>
        <button class="btn tiny" type="button" data-action="freeze">${esc(this.s("freeze"))}</button>
        <button class="btn tiny" type="button" data-action="resume">${esc(this.s("resume"))}</button>
        <button class="btn ghost tiny" type="button" data-action="restore">${esc(this.s("restore"))}</button>
      </div>
      <div class="log" data-log role="log"></div>
    </div>`;
  }

  afterRender() {
    this._count = 0;
    this._state = "active";
    this._frozen = false;

    this._tick = setInterval(() => {
      if (this._frozen) return;
      this._count += 1;
      const el = this.$("[data-count]");
      if (el) el.textContent = String(this._count);
    }, 1000);

    const log = (name, detail = "") =>
      this.logLine(this.$("[data-log]"), `${name}${detail ? ` · ${detail}` : ""}`, "info");

    this._cleanups.push(() => clearInterval(this._tick));
    this._cleanups.push(() => {
      document.removeEventListener("visibilitychange", onVisibility);
      addEventListener("pageshow", onShow);
      addEventListener("pagehide", onHide);
      addEventListener("freeze", onFreeze);
      addEventListener("resume", onResume);
    });

    const onVisibility = () => log("visibilitychange", document.visibilityState);
    const onShow = (e) => log("pageshow", `${this.s("persistedLabel")}=${e.persisted ? this.s("yes") : this.s("no")}`);
    const onHide = (e) => {
      log("pagehide", `${this.s("persistedLabel")}=${e.persisted}`);
      if (this.state.timers) {
        clearInterval(this._tick);
        log("timers stopped");
      }
    };
    const onFreeze = () => log("freeze");
    const onResume = () => log("resume");

    document.addEventListener("visibilitychange", onVisibility);
    addEventListener("pageshow", onShow);
    addEventListener("pagehide", onHide);
    addEventListener("freeze", onFreeze);
    addEventListener("resume", onResume);

    for (const [action, state] of [
      ["hide", "hidden"],
      ["freeze", "frozen"],
      ["resume", "active"],
      ["restore", "cached"],
    ]) {
      this.$(`[data-action="${action}"]`).addEventListener("click", () => {
        this.setState(state);
        this.logLine(this.$("[data-log]"), `simulated → ${state}`, "warn");
      });
    }
    this.setState("active");
  }

  setState(state) {
    this._state = state;
    this._frozen = state === "frozen" || state === "terminated";
    this.$$("[data-state]").forEach((chip) => {
      chip.dataset.on = String(chip.dataset.state === state);
    });
    this.setStatus(this.s(state), state === "active" ? "ok" : state === "frozen" ? "warn" : "info");
  }

  update() {
    this.setState(this._state);
  }

  code() {
    return `// real events, in the order a browser can fire them
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') stopTimers();
  else resume();
});

addEventListener('pagehide', (event) => {
  // event.persisted === true → it goes into bfcache
  clearInterval(tick);
});

addEventListener('pageshow', (event) => {
  // fired on load *and* on a bfcache restore
  if (event.persisted) revalidate();
});

addEventListener('freeze', () => { /* stop everything */ });
addEventListener('resume', () => { /* catch up */ });

// ${this.state.timers ? "timers are stopped on pagehide" : "timers keep running on pagehide"}`;
  }
}

customElements.define("mww-page-lifecycle", PageLifecycleDemo);
export const tag = "mww-page-lifecycle";

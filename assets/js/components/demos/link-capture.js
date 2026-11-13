/* ==========================================================================
   <mww-link-capture> — launch_handler and scope in the manifest
   Tap a link, see which window opens.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Tap a link → which window opens?",
    mode: "launch_handler.client_mode",
    scope: "scope",
    inside: "Link target",
    inScope: "inside scope",
    outScope: "outside scope",
    message: "Message from a friend",
    messageBody: "Here is the report I mentioned:",
    open: "Open report",
    browser: "Browser tab",
    app: "Installed app",
    app2: "Installed app · new window",
    tap: "Tap the link",
    reset: "Reset",
    openedApp: "opened in the installed app — {mode}",
    openedBrowser: "opened in the browser — the URL is outside scope",
    openedNew: "opened a second app window — navigate-new",
    waiting: "waiting for a tap",
    note: "Scope decides whether a link is eligible; launch_handler decides what the app does with it. Both are manifest members, so the browser knows before the app starts.",
    hintScope: "Every route you want to capture must live under this path.",
    hintMode: "focus-existing: focus only. navigate-existing: focus and navigate. navigate-new: another window.",
    inScopeBadge: "eligible",
    outScopeBadge: "not eligible",
    pwa: "Acme Reports · installed",
    noPwa: "not installed",
  },
  da: {
    stage: "Tryk på et link → hvilket vindue åbner?",
    mode: "launch_handler.client_mode",
    scope: "scope",
    inside: "Linkets mål",
    inScope: "inden for scope",
    outScope: "uden for scope",
    message: "Besked fra en ven",
    messageBody: "Her er rapporten, jeg nævnte:",
    open: "Åbn rapport",
    browser: "Browserfane",
    app: "Installeret app",
    app2: "Installeret app · nyt vindue",
    tap: "Tryk på linket",
    reset: "Nulstil",
    openedApp: "åbnede i den installerede app — {mode}",
    openedBrowser: "åbnede i browseren — URL'en er uden for scope",
    openedNew: "åbnede et ekstra app-vindue — navigate-new",
    waiting: "venter på et tryk",
    note: "Scope afgør, om et link kan fanges; launch_handler afgør, hvad appen gør ved det. Begge er manifest-felter, så browseren ved det, før appen starter.",
    hintScope: "Alle ruter, du vil fange, skal ligge under denne sti.",
    hintMode: "focus-existing: kun fokus. navigate-existing: fokus og navigation. navigate-new: endnu et vindue.",
    inScopeBadge: "kan fanges",
    outScopeBadge: "kan ikke fanges",
    pwa: "Acme Reports · installeret",
    noPwa: "ikke installeret",
  },
  es: {
    stage: "Toca un enlace → ¿qué ventana se abre?",
    mode: "launch_handler.client_mode",
    scope: "scope",
    inside: "Destino del enlace",
    inScope: "dentro del scope",
    outScope: "fuera del scope",
    message: "Mensaje de un amigo",
    messageBody: "Aquí está el informe que te mencioné:",
    open: "Abrir informe",
    browser: "Pestaña del navegador",
    app: "App instalada",
    app2: "App instalada · ventana nueva",
    tap: "Toca el enlace",
    reset: "Reiniciar",
    openedApp: "se abrió en la app instalada — {mode}",
    openedBrowser: "se abrió en el navegador: la URL está fuera del scope",
    openedNew: "abrió una segunda ventana de la app — navigate-new",
    waiting: "esperando un toque",
    note: "El scope decide si un enlace es elegible; launch_handler decide qué hace la app con él. Ambos son miembros del manifest, así que el navegador lo sabe antes de arrancar la app.",
    hintScope: "Todas las rutas que quieras capturar deben colgar de esta ruta.",
    hintMode: "focus-existing: solo enfoca. navigate-existing: enfoca y navega. navigate-new: otra ventana.",
    inScopeBadge: "elegible",
    outScopeBadge: "no elegible",
    pwa: "Acme Reports · instalada",
    noPwa: "no instalada",
  },
  ch: {
    stage: "点链接 → 打开哪个窗口？",
    mode: "launch_handler.client_mode",
    scope: "scope",
    inside: "链接目标",
    inScope: "scope 内",
    outScope: "scope 外",
    message: "朋友的消息",
    messageBody: "这是我提到的报告：",
    open: "打开报告",
    browser: "浏览器标签页",
    app: "已安装应用",
    app2: "已安装应用 · 新窗口",
    tap: "点这个链接",
    reset: "重置",
    openedApp: "在已安装应用中打开——{mode}",
    openedBrowser: "在浏览器中打开——URL 在 scope 之外",
    openedNew: "又开了一个应用窗口——navigate-new",
    waiting: "等待点击",
    note: "scope 决定链接是否有资格被捕获；launch_handler 决定应用怎么处理它。两者都是 manifest 字段，所以浏览器在应用启动前就知道了。",
    hintScope: "想捕获的所有路由都必须在这条路径下面。",
    hintMode: "focus-existing：只聚焦。navigate-existing：聚焦并导航。navigate-new：再开一个窗口。",
    inScopeBadge: "可捕获",
    outScopeBadge: "不可捕获",
    pwa: "Acme Reports · 已安装",
    noPwa: "未安装",
  },
};

const MODES = ["focus-existing", "navigate-existing", "navigate-new", "auto"];

export class LinkCaptureDemo extends DemoElement {
  static demo = "linkCapture";
  static prefix = "lc";
  static defaults = { mode: "navigate-existing", scope: "/reports", inside: true };
  static strings = STR;

  static css = `
    .lc-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .lc-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }

    .lc-msg { border: 1px solid var(--line); border-radius: var(--r-2); background: var(--well); padding: .7rem; display: grid; gap: .45rem; }
    .lc-msg header { display: flex; align-items: center; gap: .4rem; font-family: var(--font-mono); font-size: .56rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }
    .lc-avatar { width: 18px; height: 18px; border-radius: 50%; background: linear-gradient(150deg, var(--violet), #4b3fa8); display: grid; place-items: center; color: #fff; font-size: 9px; font-weight: 700; }
    .lc-msg p { margin: 0; font-size: .74rem; color: var(--dim); }
    .lc-link { display: inline-flex; align-items: center; gap: .3rem; align-self: start; font-size: .74rem; color: var(--accent); text-decoration: underline; text-underline-offset: 3px; background: none; border: 0; padding: .1rem 0; cursor: pointer; }
    .lc-link:hover { color: var(--text); }
    .lc-url { font-family: var(--font-mono); font-size: .58rem; color: var(--faint); overflow-wrap: anywhere; }

    .lc-windows { display: grid; gap: .4rem; align-content: start; }
    .lc-win { border: 1px solid var(--line); border-radius: var(--r-2); overflow: hidden; opacity: .45; transition: opacity var(--dur-2) var(--ease), border-color var(--dur-2) var(--ease), transform var(--dur-2) var(--ease); }
    .lc-win[data-active="true"] { opacity: 1; border-color: color-mix(in oklab, var(--accent) 45%, var(--line)); transform: translateX(2px); }
    .lc-win[hidden] { display: none; }
    .lc-bar { display: flex; align-items: center; gap: .3rem; padding: .32rem .45rem; background: rgba(255,255,255,.04); border-bottom: 1px solid var(--line-soft); }
    .lc-bar i { width: 6px; height: 6px; border-radius: 50%; background: var(--line-bright); }
    .lc-bar span { margin-left: .3rem; font-family: var(--font-mono); font-size: .52rem; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }
    .lc-body { padding: .5rem .55rem; font-size: .68rem; color: var(--dim); min-height: 2.7rem; }
    .lc-body b { color: var(--text); font-weight: 500; }
    .lc-path { font-family: var(--font-mono); font-size: .56rem; color: var(--accent); }
    .lc-verdict { padding: .5rem .6rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: var(--well); font-size: .72rem; line-height: 1.45; color: var(--dim); }
  `;

  controls() {
    return `
      ${this.select({ key: "mode", label: this.s("mode"), options: MODES.map((m) => ({ value: m, label: m })) })}
      <span class="field-hint">${esc(this.s("hintMode"))}</span>
      ${this.text({ key: "scope", label: this.s("scope"), placeholder: "/reports" })}
      <span class="field-hint">${esc(this.s("hintScope"))}</span>
      ${this.segmented({
        key: "inside",
        label: this.s("inside"),
        options: [
          { value: "yes", label: this.s("inScope") },
          { value: "no", label: this.s("outScope") },
        ],
      })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="lc-grid">
      <div class="lc-msg">
        <header><span class="lc-avatar">M</span>${esc(this.s("message"))}</header>
        <p>${esc(this.s("messageBody"))}</p>
        <button class="lc-link" type="button" data-action="tap">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a4 4 0 0 0 6 .5l2-2a4 4 0 0 0-6-6l-1 1" stroke-linecap="round"/><path d="M14 11a4 4 0 0 0-6-.5l-2 2a4 4 0 0 0 6 6l1-1" stroke-linecap="round"/></svg>
          ${esc(this.s("open"))}
        </button>
        <span class="lc-url" data-url></span>
        <div class="row" style="margin-top:.2rem">
          <button class="btn accent tiny" type="button" data-action="tap">${esc(this.s("tap"))}</button>
          <button class="btn ghost tiny" type="button" data-action="reset">${esc(this.s("reset"))}</button>
        </div>
      </div>

      <div class="lc-windows">
        <div class="lc-win" data-win="app" data-active="false">
          <div class="lc-bar"><i></i><i></i><i></i><span>${esc(this.s("app"))}</span></div>
          <div class="lc-body"><b>${esc(this.s("pwa"))}</b><br><span class="lc-path" data-app-path>/</span></div>
        </div>
        <div class="lc-win" data-win="app2" data-active="false" hidden>
          <div class="lc-bar"><i></i><i></i><i></i><span>${esc(this.s("app2"))}</span></div>
          <div class="lc-body"><b>${esc(this.s("pwa"))}</b><br><span class="lc-path" data-app2-path>/</span></div>
        </div>
        <div class="lc-win" data-win="browser" data-active="false">
          <div class="lc-bar"><i></i><i></i><i></i><span>${esc(this.s("browser"))}</span></div>
          <div class="lc-body"><b>${esc(this.s("message"))}</b><br><span class="lc-path" data-browser-path>/</span></div>
        </div>
        <div class="lc-verdict" data-verdict>${esc(this.s("waiting"))}</div>
      </div>
    </div>`;
  }

  afterRender() {
    this.$$('[data-action="tap"]').forEach((b) => b.addEventListener("click", () => this.tap()));
    this.$('[data-action="reset"]').addEventListener("click", () => this.reset());
    this.reset();
  }

  path() {
    const scope = (this.state.scope || "/reports").trim().replace(/\/$/, "");
    return `${scope}/q3`;
  }

  reset() {
    this.$$("[data-win]").forEach((w) => (w.dataset.active = "false"));
    this.$('[data-win="app2"]').hidden = true;
    this.$("[data-verdict]").textContent = this.s("waiting");
    this.$("[data-url]").textContent = `https://acme.example${this.path()}`;
    this.$("[data-app-path]").textContent = this.path();
    this.$("[data-app2-path]").textContent = this.path();
    this.$("[data-browser-path]").textContent = this.path();
    this.setStatus(
      `${this.s(this.state.inside === "yes" ? "inScopeBadge" : "outScopeBadge")} · ${this.state.mode}`,
      this.state.inside === "yes" ? "ok" : "warn"
    );
  }

  tap() {
    const inside = this.state.inside === "yes";
    this.$$("[data-win]").forEach((w) => (w.dataset.active = "false"));
    this.$('[data-win="app2"]').hidden = true;

    let verdict = "";
    if (!inside) {
      this.$('[data-win="browser"]').dataset.active = "true";
      verdict = this.s("openedBrowser");
      this.setStatus(this.s("openedBrowser"), "warn");
    } else if (this.state.mode === "navigate-new") {
      this.$('[data-win="app2"]').hidden = false;
      this.$('[data-win="app2"]').dataset.active = "true";
      verdict = this.s("openedNew");
      this.setStatus(verdict, "ok");
    } else {
      this.$('[data-win="app"]').dataset.active = "true";
      verdict = this.s("openedApp", { mode: this.state.mode });
      this.setStatus(verdict, "ok");
    }
    this.$("[data-verdict]").textContent = verdict;
    this.logLine(document.querySelector("mww-link-capture") === this ? null : null, "", "");
  }

  update() {
    this.reset();
  }

  code() {
    const scope = (this.state.scope || "/reports").trim().replace(/\/$/, "");
    return `/* manifest.json */
{
  "start_url": "${scope}/",
  "scope": "${scope}/",
  "display": "standalone",
  "launch_handler": {
    "client_mode": "${this.state.mode}"
  },
  "handle_links": "preferred"
}

/* what the modes mean for an incoming link */
// focus-existing      → focus the app, leave the current page alone
// navigate-existing   → focus the app and navigate to the link
// navigate-new        → open the link in a second app window
// auto                → let the browser decide

/* links outside scope always stay in the browser:
   https://acme.example${scope}/q3   ${this.state.inside === "yes" ? "→ eligible" : "→ not eligible"}
   https://acme.example/blog/q3      → never captured */`;
  }
}

customElements.define("mww-link-capture", LinkCaptureDemo);
export const tag = "mww-link-capture";

/* ==========================================================================
   <mww-web-install> — navigator.install()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Install from another app",
    url: "Manifest URL",
    install: "Install",
    installed: "Installed",
    declined: "The user declined.",
    unsupported: "navigator.install() is not available — the flow is simulated.",
    note: "A store or launcher can install another web app with one call, from a user gesture. The promise tells you which of the three outcomes you got.",
    app: "Field Notes",
    appSub: "whatpwacando.today",
    appDesc: "Offline notes with local encryption and a very short list of features.",
    simulate: "simulated",
    live: "navigator.install",
    running: "asking the platform…",
    done: "installed — the app icon is on the home screen",
    hint: "Leave the URL empty to install this page.",
  },
  da: {
    stage: "Installer fra en anden app",
    url: "Manifest-URL",
    install: "Installer",
    installed: "Installeret",
    declined: "Brugeren afviste.",
    unsupported: "navigator.install() findes ikke — forløbet simuleres.",
    note: "En butik eller launcher kan installere en anden webapp med ét kald fra et brugerklik. Løftet fortæller, hvilket af de tre udfald du fik.",
    app: "Field Notes",
    appSub: "whatpwacando.today",
    appDesc: "Offline-noter med lokal kryptering og en meget kort featureliste.",
    simulate: "simuleret",
    live: "navigator.install",
    running: "spørger platformen…",
    done: "installeret — ikonet ligger på hjemmeskærmen",
    hint: "Lad URL'en stå tom for at installere denne side.",
  },
  es: {
    stage: "Instalar desde otra app",
    url: "URL del manifest",
    install: "Instalar",
    installed: "Instalada",
    declined: "El usuario lo rechazó.",
    unsupported: "navigator.install() no está disponible: el flujo se simula.",
    note: "Una tienda o un lanzador puede instalar otra web app con una llamada desde un gesto del usuario. La promesa dice cuál de los tres resultados obtuviste.",
    app: "Field Notes",
    appSub: "whatpwacando.today",
    appDesc: "Notas offline con cifrado local y una lista de funciones muy corta.",
    simulate: "simulado",
    live: "navigator.install",
    running: "preguntando a la plataforma…",
    done: "instalada: el icono está en la pantalla de inicio",
    hint: "Deja la URL vacía para instalar esta página.",
  },
  ch: {
    stage: "从另一个应用安装",
    url: "manifest URL",
    install: "安装",
    installed: "已安装",
    declined: "用户拒绝了。",
    unsupported: "这里没有 navigator.install()——流程为模拟。",
    note: "商店或启动器可以用一次调用、在用户手势里安装另一个 Web 应用。Promise 会告诉你三种结果中的哪一种。",
    app: "Field Notes",
    appSub: "whatpwacando.today",
    appDesc: "离线笔记，本地加密，功能列表短得可爱。",
    simulate: "模拟",
    live: "navigator.install",
    running: "正在询问平台…",
    done: "已安装——图标出现在主屏幕上",
    hint: "URL 留空就安装当前页面。",
  },
};

export class WebInstallDemo extends DemoElement {
  static demo = "webInstall";
  static prefix = "wi";
  static defaults = { url: "https://whatpwacando.today/manifest.json" };
  static strings = STR;

  static css = `
    .wi-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .wi-grid { grid-template-columns: minmax(0,1fr) minmax(0,.9fr); } }
    .wi-card { border: 1px solid var(--line); border-radius: var(--r-3); background: var(--panel-a); padding: .8rem; display: grid; gap: .6rem; }
    .wi-app { display: flex; align-items: center; gap: .6rem; }
    .wi-icon { width: 46px; height: 46px; border-radius: 12px; background: linear-gradient(150deg, #c9ff4a, #6db322); color: #0a0c0f; display: grid; place-items: center; font-weight: 700; font-size: 1.1rem; }
    .wi-app strong { display: block; font-size: .88rem; }
    .wi-app span { font-family: var(--font-mono); font-size: .56rem; color: var(--faint); }
    .wi-card p { margin: 0; font-size: .72rem; color: var(--dim); line-height: 1.5; }
    .wi-actions { display: flex; align-items: center; gap: .4rem; }
    .wi-state { font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
  `;

  controls() {
    return `${this.text({ key: "url", label: this.s("url"), placeholder: "https://…/manifest.json" })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="wi-grid">
      <div class="wi-card">
        <div class="wi-app">
          <span class="wi-icon">F</span>
          <div><strong>${esc(this.s("app"))}</strong><span>${esc(this.s("appSub"))}</span></div>
        </div>
        <p>${esc(this.s("appDesc"))}</p>
        <div class="wi-actions">
          <button class="btn accent tiny" type="button" data-action="install">${esc(this.s("install"))}</button>
          <span class="wi-state" data-state></span>
        </div>
      </div>
      <div class="stack">
        <span class="badge" data-support></span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="install"]').addEventListener("click", () => this.install());
    this.setStatus(
      typeof navigator.install === "function" ? this.s("live") : this.s("simulate"),
      typeof navigator.install === "function" ? "ok" : "warn"
    );
    this.$("[data-support]").textContent =
      typeof navigator.install === "function" ? this.s("live") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = typeof navigator.install === "function" ? "ok" : "warn";
  }

  async install() {
    const state = this.$("[data-state]");
    const url = (this.state.url || "").trim();
    state.textContent = this.s("running");
    this.logLine(this.$("[data-log]"), `navigator.install(${url ? `'${url}'` : ""})`, "info");

    if (typeof navigator.install === "function") {
      try {
        const result = await navigator.install(url || undefined);
        const outcome = result?.outcome || String(result);
        state.textContent = outcome;
        this.logLine(this.$("[data-log]"), `→ ${outcome}`, outcome === "installed" ? "ok" : "warn");
        this.setStatus(this.s("installed"), outcome === "installed" ? "ok" : "warn");
        return;
      } catch (error) {
        this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
      }
    }

    this.setTimeout(() => {
      state.textContent = this.s("installed");
      this.logLine(this.$("[data-log]"), this.s("done"), "ok");
      this.setStatus(this.s("installed"), "ok");
    }, 700);
  }

  code() {
    return `// from a click, in a store or a launcher
const result = await navigator.install(${
      this.state.url ? `'${this.state.url}'` : ""
    });

switch (result.outcome) {
  case 'installed':     showInstalled(); break;
  case 'userDeclined':  keepTheButton(); break;
  case 'notSupported':  offerTheBrowserInstead(); break;
}

// no argument installs the current app
await navigator.install();`;
  }
}

customElements.define("mww-web-install", WebInstallDemo);
export const tag = "mww-web-install";

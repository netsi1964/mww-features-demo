/* ==========================================================================
   <mww-install-element> — the declarative <install> element
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Browser-drawn install button",
    external: "Install another app",
    installed: "Pretend it is installed",
    check: "Check validity",
    result: "Simulate install result",
    success: "success",
    aborted: "aborted",
    invalid: "invalid-data",
    markup: "The markup",
    log: "events",
    safeguards: "Browser safeguards",
    s1: "cannot be fully transparent",
    s2: "label cannot be hidden",
    s3: "text must keep enough contrast",
    s4: "must be visible to be activated",
    valid: "isValid: true",
    notValid: "isValid: false",
    idle: "No install result yet.",
    eventSuccess: "installresult → success",
    eventAborted: "installresult → aborted",
    eventInvalid: "installresult → invalid-data",
    validation: "validationstatuschange → isValid",
    note: "The browser owns the button. Styling is limited on purpose, and the page only learns whether the install succeeded.",
    hint: "Turn the element transparent, hide its label or move it off-screen and it simply refuses to activate.",
    simulated: "simulation",
    live: "Chrome 158+",
  },
  da: {
    stage: "Browsertegnet installationsknap",
    external: "Installer en anden app",
    installed: "Lad som om den er installeret",
    check: "Tjek gyldighed",
    result: "Simulér installationsresultat",
    success: "success",
    aborted: "aborted",
    invalid: "invalid-data",
    markup: "Markupen",
    log: "events",
    safeguards: "Browserens værn",
    s1: "må ikke være helt gennemsigtig",
    s2: "teksten må ikke skjules",
    s3: "kontrasten skal være høj nok",
    s4: "skal være synlig for at kunne aktiveres",
    valid: "isValid: true",
    notValid: "isValid: false",
    idle: "Intet installationsresultat endnu.",
    eventSuccess: "installresult → success",
    eventAborted: "installresult → aborted",
    eventInvalid: "installresult → invalid-data",
    validation: "validationstatuschange → isValid",
    note: "Browseren ejer knappen. Styling er begrænset med vilje, og siden hører kun, om installationen lykkedes.",
    hint: "Gør elementet gennemsigtigt, skjul teksten eller flyt det ud af skærmen — så nægter det at aktivere.",
    simulated: "simulation",
    live: "Chrome 158+",
  },
  es: {
    stage: "Botón de instalación del navegador",
    external: "Instalar otra app",
    installed: "Fingir que está instalada",
    check: "Comprobar validez",
    result: "Simular resultado",
    success: "success",
    aborted: "aborted",
    invalid: "invalid-data",
    markup: "El marcado",
    log: "eventos",
    safeguards: "Protecciones del navegador",
    s1: "no puede ser totalmente transparente",
    s2: "la etiqueta no puede ocultarse",
    s3: "el texto debe mantener contraste",
    s4: "debe verse para poder activarse",
    valid: "isValid: true",
    notValid: "isValid: false",
    idle: "Todavía no hay resultado.",
    eventSuccess: "installresult → success",
    eventAborted: "installresult → aborted",
    eventInvalid: "installresult → invalid-data",
    validation: "validationstatuschange → isValid",
    note: "El botón es del navegador. El estilo está limitado a propósito, y la página solo sabe si la instalación funcionó.",
    hint: "Hazlo transparente, oculta la etiqueta o muévelo fuera de pantalla y se niega a activarse.",
    simulated: "simulación",
    live: "Chrome 158+",
  },
  ch: {
    stage: "浏览器绘制的安装按钮",
    external: "安装另一个应用",
    installed: "假装已经安装",
    check: "检查有效性",
    result: "模拟安装结果",
    success: "success",
    aborted: "aborted",
    invalid: "invalid-data",
    markup: "标记",
    log: "事件",
    safeguards: "浏览器保护",
    s1: "不能完全透明",
    s2: "标签不能被隐藏",
    s3: "文字对比度必须足够",
    s4: "必须可见才能激活",
    valid: "isValid: true",
    notValid: "isValid: false",
    idle: "还没有安装结果。",
    eventSuccess: "installresult → success",
    eventAborted: "installresult → aborted",
    eventInvalid: "installresult → invalid-data",
    validation: "validationstatuschange → isValid",
    note: "按钮归浏览器所有。样式被有意限制，页面只知道安装是否成功。",
    hint: "把它设成透明、藏起文字或移出屏幕，它就会拒绝激活。",
    simulated: "模拟",
    live: "Chrome 158+",
  },
};

export class InstallElementDemo extends DemoElement {
  static demo = "installElement";
  static prefix = "ie";
  static defaults = { external: false, installed: false };
  static strings = STR;

  static css = `
    .ie-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .ie-grid { grid-template-columns: minmax(0,1fr) minmax(0,.9fr); } }
    .ie-mock { border: 1px solid var(--line); border-radius: var(--r-3); background: var(--panel-a); padding: .8rem; display: grid; gap: .6rem; }
    .ie-bar { display: flex; align-items: center; gap: .5rem; }
    .ie-icon { width: 36px; height: 36px; border-radius: 9px; background: linear-gradient(150deg, #c9ff4a, #6db322); color: #0a0c0f; display: grid; place-items: center; font-weight: 700; }
    .ie-bar strong { font-size: .8rem; }
    .ie-bar span { display: block; font-family: var(--font-mono); font-size: .54rem; color: var(--faint); }
    .ie-install { margin-left: auto; }
    .ie-fake { appearance: none; border: 1px solid #c9ff4a; border-radius: 6px; background: #c9ff4a; color: #0a0c0f; font-size: .74rem; font-weight: 600; padding: .45rem .8rem; cursor: pointer; }
    .ie-fake[data-done="true"] { background: rgba(95,224,140,.12); border-color: rgba(95,224,140,.4); color: var(--green); cursor: default; }
    .ie-safeguards { display: grid; gap: .2rem; }
    .ie-safe { display: grid; grid-template-columns: 1rem 1fr; gap: .35rem; font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
    .ie-safe i { color: var(--green); font-style: normal; }
    .ie-state { font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
    .ie-out { margin: 0; padding: .5rem .6rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: #07080a; color: var(--dim); font-family: var(--font-mono); font-size: .6rem; min-height: 3.4rem; white-space: pre-wrap; }
  `;

  controls() {
    return `
      ${this.toggle({ key: "external", label: this.s("external") })}
      ${this.toggle({ key: "installed", label: this.s("installed"), hint: this.s("hint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="ie-grid">
      <div class="stack">
        <div class="ie-mock">
          <div class="ie-bar">
            <span class="ie-icon">F</span>
            <div><strong>Field Notes</strong><span>whatpwacando.today</span></div>
            <span class="ie-install" data-control></span>
          </div>
          <span class="ie-state" data-state></span>
          <div class="row">
            <button class="btn accent tiny" type="button" data-action="check">${esc(this.s("check"))}</button>
            <button class="btn tiny" type="button" data-action="success">${esc(this.s("success"))}</button>
            <button class="btn ghost tiny" type="button" data-action="aborted">${esc(this.s("aborted"))}</button>
            <button class="btn ghost tiny" type="button" data-action="invalid">${esc(this.s("invalid"))}</button>
          </div>
        </div>
        <div class="box">
          <h4 class="box-title">${esc(this.s("safeguards"))}</h4>
          <div class="ie-safeguards">
            ${["s1", "s2", "s3", "s4"].map((k) => `<span class="ie-safe"><i>✓</i><span>${esc(this.s(k))}</span></span>`).join("")}
          </div>
        </div>
      </div>

      <div class="stack">
        <span class="mono-label">${esc(this.s("markup"))}</span>
        <pre class="code" style="max-height:9rem;border:1px solid var(--line-soft);border-radius:8px"><code data-markup></code></pre>
        <span class="mono-label">${esc(this.s("log"))}</span>
        <pre class="ie-out" data-out>${esc(this.s("idle"))}</pre>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = Boolean(customElements.get("install")) || "HTMLInstallElement" in window;
    this.$('[data-action="check"]').addEventListener("click", () => this.check());
    this.$('[data-action="success"]').addEventListener("click", () => this.fire("success"));
    this.$('[data-action="aborted"]').addEventListener("click", () => this.fire("aborted"));
    this.$('[data-action="invalid"]').addEventListener("click", () => this.fire("invalid-data"));
    this.paint();
  }

  paint() {
    const control = this.$("[data-control]");
    const external = this.state.external;
    const installed = this.state.installed;

    if (this._supported && !external) {
      control.innerHTML = "";
      const el = document.createElement("install");
      el.textContent = "Install app";
      el.addEventListener("installresult", (e) => this.fire(e.result));
      el.addEventListener("validationstatuschange", () => this.check());
      control.append(el);
      this.$("[data-state]").textContent = `${this.s("live")} · ${el.isValid ? this.s("valid") : this.s("notValid")}`;
    } else {
      control.innerHTML = `<button class="ie-fake" type="button" data-done="${installed}">${
        installed ? "Installed" : "Install app"
      }</button>`;
      control.querySelector("button")?.addEventListener("click", () => {
        if (!installed) this.fire("success");
      });
      this.$("[data-state]").textContent = `${this.s("simulated")} · ${installed ? "installed" : "available"}`;
    }

    this.$("[data-markup]").textContent = external
      ? `<install
  manifest="https://whatpwacando.today/manifest.json"
  manifestid="https://whatpwacando.today/pwa-today">
  Install app
</install>`
      : `<install>Install app</install>`;

    this.setStatus(
      this._supported ? this.s("live") : this.s("simulated"),
      this._supported ? "ok" : "info"
    );
  }

  check() {
    const el = this.$("[data-control]").querySelector("install");
    const valid = el ? Boolean(el.isValid) : true;
    this.$("[data-state]").textContent = `${this.s("live")} · ${valid ? this.s("valid") : this.s("notValid")}`;
    this.logLine(this.$("[data-log]"), this.s("validation"), valid ? "ok" : "warn");
    this.$("[data-out]").textContent = `${this.s("validation")} → ${valid}`;
  }

  fire(result) {
    const map = {
      success: this.s("eventSuccess"),
      aborted: this.s("eventAborted"),
      "invalid-data": this.s("eventInvalid"),
    };
    const key = result === "invalid-data" ? "invalid-data" : result;
    this.logLine(this.$("[data-log]"), map[key] || `installresult → ${result}`, key === "success" ? "ok" : "warn");
    this.$("[data-out]").textContent = map[key] || `installresult → ${result}`;
    if (result === "success") this.set("installed", true);
  }

  update() {
    this.paint();
  }

  code() {
    return `<!-- this is the whole control -->
<install>Install app</install>

<!-- install an app on another origin -->
<install
  manifest="https://whatpwacando.today/manifest.json"
  manifestid="https://whatpwacando.today/pwa-today">
  Install app
</install>

el.addEventListener('installresult', (event) => {
  // 'success' | 'aborted' | 'invalid-data'
});

el.addEventListener('validationstatuschange', () => {
  // the browser decides: el.isValid
});`;
  }
}

customElements.define("mww-install-element", InstallElementDemo);
export const tag = "mww-install-element";

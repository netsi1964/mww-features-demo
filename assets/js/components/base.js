/* ==========================================================================
   DemoElement — the small base class every lab demo extends.

   It gives each demo a shadow root, a settings panel, a stage and a live code
   pane, plus declarative binding for the controls. Subclasses only implement
   controls(), stage(), update() and code().
   ========================================================================== */

import { esc, highlight, copyText, clamp } from "../util.js";
import { t as tGlobal } from "../i18n.js";
import { clearPrefix, onUrlChange, readPrefixed, writeParams } from "../query.js";

let SHARED_CSS = "";

/** The one stylesheet every demo adopts. Fetched once, at module scope. */
export const sharedStyles = fetch(new URL("../../css/components.css", import.meta.url))
  .then((res) => (res.ok ? res.text() : ""))
  .then((css) => {
    SHARED_CSS = css;
    return css;
  })
  .catch(() => "");

export function setSharedCSS(css) {
  SHARED_CSS = css;
}

const BASE_STRINGS = {
  en: {
    settings: "Settings",
    reset: "Reset",
    code: "Live code",
    copy: "Copy",
    copied: "Copied",
    simulated: "Simulated",
  },
  da: {
    settings: "Indstillinger",
    reset: "Nulstil",
    code: "Live-kode",
    copy: "Kopiér",
    copied: "Kopieret",
    simulated: "Simuleret",
  },
  es: {
    settings: "Ajustes",
    reset: "Restablecer",
    code: "Código en vivo",
    copy: "Copiar",
    copied: "Copiado",
    simulated: "Simulado",
  },
  ch: {
    settings: "设置",
    reset: "重置",
    code: "实时代码",
    copy: "复制",
    copied: "已复制",
    simulated: "模拟",
  },
};

export class DemoElement extends HTMLElement {
  static strings = {};
  static defaults = {};
  static css = "";
  static codeLang = "js";
  static demo = "";
  static prefix = "";

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._state = { ...this.constructor.defaults };
    this._timers = new Set();
    this._cleanups = [];
    this._ready = false;
  }

  /* -- lifecycle --------------------------------------------------------- */

  connectedCallback() {
    if (this._ready) return;
    this._ready = true;
    this.initState();
    this._offUrl = onUrlChange(() => {
      this.initState();
      this.rerender();
    });
    if (SHARED_CSS) this.render();
    else
      sharedStyles.then(
        () => this.render(),
        () => this.render()
      );
  }

  disconnectedCallback() {
    this._offUrl?.();
    this._timers.forEach((t) => clearTimeout(t));
    this._timers.clear();
    this._cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* noop */
      }
    });
    this._cleanups = [];
    this.destroy?.();
  }

  /* -- accessors --------------------------------------------------------- */

  get lang() {
    const l = this.getAttribute("lang") || "en";
    return ["en", "da", "es", "ch"].includes(l) ? l : "en";
  }

  get state() {
    return this._state;
  }

  get stateKey() {
    return this.constructor.prefix || this.constructor.demo || "demo";
  }

  /** Defaults, overlaid with whatever the query string says. */
  initState() {
    const defaults = this.constructor.defaults;
    const next = { ...defaults };
    for (const [key, raw] of Object.entries(readPrefixed(this.stateKey))) {
      if (!(key in defaults)) continue;
      const def = defaults[key];
      if (typeof def === "boolean") next[key] = raw === "1" || raw === "true";
      else if (typeof def === "number") {
        const n = Number(raw);
        if (Number.isFinite(n)) next[key] = clamp(n, -1e6, 1e6);
      } else next[key] = raw;
    }
    this._state = next;
  }

  persist(key, value) {
    const def = this.constructor.defaults[key];
    const param = `${this.stateKey}.${key}`;
    const serialized = typeof value === "boolean" ? (value ? "1" : "0") : value;
    writeParams({ [param]: value === def ? null : serialized });
  }

  rerender() {
    this.destroy?.();
    this.clearTimers();
    this._cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* noop */
      }
    });
    this._cleanups = [];
    this.render();
  }

  get demoId() {
    return this.constructor.demo;
  }

  $(sel) {
    return this.shadowRoot.querySelector(sel);
  }

  $$(sel) {
    return [...this.shadowRoot.querySelectorAll(sel)];
  }

  s(key, vars) {
    const own = this.constructor.strings;
    const str =
      own[this.lang]?.[key] ??
      own.en?.[key] ??
      BASE_STRINGS[this.lang]?.[key] ??
      BASE_STRINGS.en[key] ??
      key;
    return vars
      ? str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] === undefined ? m : vars[k]))
      : str;
  }

  setTimeout(fn, ms) {
    const id = setTimeout(() => {
      this._timers.delete(id);
      fn();
    }, ms);
    this._timers.add(id);
    return id;
  }

  clearTimers() {
    this._timers.forEach((t) => clearTimeout(t));
    this._timers.clear();
  }

  emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  toast(msg) {
    this.emit("mww:toast", { message: msg });
  }

  /* -- rendering --------------------------------------------------------- */

  render() {
    this.shadowRoot.innerHTML = `<style>${SHARED_CSS}\n${this.constructor.css || ""}</style>${this.markup()}`;
    this.bindControls();
    this.afterRender?.();
    this.update();
    this.syncCode();
  }

  markup() {
    return `<div class="lab">
      <aside class="lab-side">
        <div class="panel">
          <div class="panel-head">
            <span class="panel-title">${esc(this.s("settings"))}</span>
            <button class="linkbtn" type="button" data-action="reset">${esc(this.s("reset"))}</button>
          </div>
          <div class="fields">${this.controls()}</div>
          ${this.note() ? `<p class="note">${esc(this.note())}</p>` : ""}
        </div>
      </aside>
      <div class="lab-main">
        <div class="stage">
          <div class="stage-head">
            <span class="stage-title">${esc(this.stageTitle())}</span>
            <span class="status" data-status role="status" aria-live="polite">—</span>
          </div>
          <div class="stage-body">${this.stage()}</div>
        </div>
      </div>
      <div class="code-wrap">
        <div class="code-head">
          <span class="mono-label">${esc(this.s("code"))}</span>
          <button class="btn tiny" type="button" data-action="copy">${esc(this.s("copy"))}</button>
        </div>
        <pre class="code" tabindex="0"><code></code></pre>
      </div>
    </div>`;
  }

  controls() {
    return "";
  }

  stage() {
    return "";
  }

  stageTitle() {
    return "";
  }

  note() {
    return "";
  }

  code() {
    return "";
  }

  update() {}
  afterRender() {}

  /* -- control builders -------------------------------------------------- */

  range({ key, label, min = 0, max = 100, step = 1, unit = "", hint = "" }) {
    const value = this.state[key];
    return `<div class="field">
      <div class="field-head">
        <span class="field-label">${esc(label)}</span>
        <span class="field-val" data-out="${key}" data-suffix="${esc(unit)}">${value}${unit}</span>
      </div>
      <input class="range" type="range" data-bind="${key}" min="${min}" max="${max}" step="${step}" value="${value}" aria-label="${esc(label)}">
      ${hint ? `<span class="field-hint">${esc(hint)}</span>` : ""}    </div>`;
  }

  toggle({ key, label, hint = "" }) {
    return `<div class="field">
      <label class="switch">
        <input type="checkbox" data-bind="${key}" ${this.state[key] ? "checked" : ""}>
        <span class="track" aria-hidden="true"></span>
        <span class="switch-label">${esc(label)}</span>
      </label>
      ${hint ? `<span class="field-hint">${esc(hint)}</span>` : ""}
    </div>`;
  }

  select({ key, label, options = [] }) {
    return `<div class="field">
      <div class="field-head"><span class="field-label">${esc(label)}</span></div>
      <select class="select" data-bind="${key}" aria-label="${esc(label)}">
        ${options
          .map(
            (o) =>
              `<option value="${esc(o.value)}" ${o.value === this.state[key] ? "selected" : ""}>${esc(o.label)}</option>`
          )
          .join("")}
      </select>
    </div>`;
  }

  segmented({ key, label, options = [] }) {
    return `<div class="field">
      <div class="field-head"><span class="field-label">${esc(label)}</span></div>
      <div class="seg" data-bind="${key}" role="group" aria-label="${esc(label)}">
        ${options
          .map(
            (o) =>
              `<button type="button" data-value="${esc(o.value)}" aria-pressed="${o.value === this.state[key]}">${esc(o.label)}</button>`
          )
          .join("")}
      </div>
    </div>`;
  }

  text({ key, label, placeholder = "", type = "text" }) {
    return `<div class="field">
      <div class="field-head"><span class="field-label">${esc(label)}</span></div>
      <input class="textin" type="${type}" data-bind="${key}" value="${esc(this.state[key])}" placeholder="${esc(placeholder)}" aria-label="${esc(label)}">
    </div>`;
  }

  /* -- binding ----------------------------------------------------------- */

  bindControls() {
    this.$$("[data-bind]").forEach((node) => {
      const key = node.dataset.bind;
      if (node.classList.contains("seg")) {
        node.addEventListener("click", (e) => {
          const btn = e.target.closest("button[data-value]");
          if (!btn) return;
          this.set(key, btn.dataset.value);
        });
      } else if (node.type === "checkbox") {
        node.addEventListener("change", () => this.set(key, node.checked));
      } else if (node.type === "range") {
        node.addEventListener("input", () => this.set(key, Number(node.value)));
      } else {
        node.addEventListener("input", () => this.set(key, node.value));
      }
      this.syncControl(node);
    });

    this.$('[data-action="reset"]')?.addEventListener("click", () => {
      clearPrefix(this.stateKey);
      this._state = { ...this.constructor.defaults };
      this.rerender();
    });

    this.$('[data-action="copy"]')?.addEventListener("click", async () => {
      const ok = await copyText(this.code());
      this.toast(ok ? this.s("copied") : this.t("toast.copyfail"));
    });
  }

  syncControl(node) {
    const key = node.dataset.bind;
    const value = this.state[key];
    if (node.classList.contains("seg")) {
      node.querySelectorAll("button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.value === value))
      );
    } else if (node.type === "checkbox") {
      node.checked = Boolean(value);
    } else {
      if (String(node.value) !== String(value)) node.value = value;
      if (node.type === "range") {
        const pct = ((Number(value) - Number(node.min)) / (Number(node.max) - Number(node.min))) * 100;
        node.style.setProperty("--p", `${clamp(pct, 0, 100)}%`);
      }
    }
    const out = this.$(`[data-out="${key}"]`);
    if (out) {
      const suffix = out.dataset.suffix ?? "";
      out.textContent = `${value}${suffix}`;
    }
  }

  set(key, value) {
    if (this.state[key] === value) return;
    this._state[key] = value;
    this.persist(key, value);
    const node = this.$(`[data-bind="${key}"]`);
    if (node) this.syncControl(node);
    this.$$(`[data-out="${key}"]`).forEach((out) => {
      out.textContent = `${value}${out.dataset.suffix ?? ""}`;
    });
    this.update();
    this.syncCode();
  }

  setStatus(text, tone = "") {
    const el = this.$("[data-status]");
    if (!el) return;
    el.textContent = text;
    if (tone) el.dataset.tone = tone;
    else delete el.dataset.tone;
  }

  syncCode() {
    const el = this.$(".code code");
    if (!el) return;
    const source = this.code();
    el.innerHTML = highlight(source, this.constructor.codeLang);
  }

  /* -- small shared helpers --------------------------------------------- */

  logLine(target, text, tone = "") {
    if (!target) return;
    const line = document.createElement("div");
    line.className = "log-line";
    if (tone) line.dataset.tone = tone;
    const time = document.createElement("time");
    const d = new Date();
    time.textContent = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
    const span = document.createElement("span");
    span.textContent = text;
    line.append(time, span);
    target.append(line);
    target.scrollTop = target.scrollHeight;
    while (target.children.length > 60) target.firstElementChild.remove();
  }

  clearLog(target) {
    if (target) target.replaceChildren();
  }

  t(key, vars) {
    return tGlobal(key, vars);
  }
}

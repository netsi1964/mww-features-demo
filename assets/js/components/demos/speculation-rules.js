/* ==========================================================================
   <mww-speculation-rules> — prefetch and prerender from JSON
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, highlight } from "../../util.js";

const STR = {
  en: {
    stage: "Rules → prepared pages",
    action: "Action",
    prerender: "prerender",
    prefetch: "prefetch",
    eagerness: "eagerness",
    insert: "Insert the rules",
    payload: "speculationrules JSON",
    links: "Links on this page",
    home: "Home",
    report: "Q3 report",
    settings: "Settings",
    waiting: "waiting",
    prepared: "prepared",
    note: "The rules are a script tag with JSON. Once inserted, the browser may prefetch or prerender matching URLs in the background.",
    hint: "Nothing is prerendered for these fake links; open DevTools → Application to see rules on a real page.",
    supported: "Speculation Rules supported",
    unsupported: "Not supported here — the demo still builds the JSON",
    inserted: "rules inserted",
    eager: "eager starts immediately; conservative waits for a hover.",
  },
  da: {
    stage: "Regler → forberedte sider",
    action: "Handling",
    prerender: "prerender",
    prefetch: "prefetch",
    eagerness: "eagerness",
    insert: "Indsæt reglerne",
    payload: "speculationrules-JSON",
    links: "Links på denne side",
    home: "Forside",
    report: "Q3-rapport",
    settings: "Indstillinger",
    waiting: "venter",
    prepared: "forberedt",
    note: "Reglerne er et script-tag med JSON. Når det er indsat, kan browseren forudhente eller prærendere matchende URL'er i baggrunden.",
    hint: "Intet prærendres for disse falske links; åbn DevTools → Application for at se regler på en rigtig side.",
    supported: "Speculation Rules understøttet",
    unsupported: "Ikke understøttet her — demoen bygger stadig JSON'en",
    inserted: "regler indsat",
    eager: "eager starter med det samme; conservative venter på et hover.",
  },
  es: {
    stage: "Reglas → páginas preparadas",
    action: "Acción",
    prerender: "prerender",
    prefetch: "prefetch",
    eagerness: "eagerness",
    insert: "Insertar las reglas",
    payload: "JSON de speculationrules",
    links: "Enlaces de esta página",
    home: "Inicio",
    report: "Informe Q3",
    settings: "Ajustes",
    waiting: "esperando",
    prepared: "preparada",
    note: "Las reglas son una etiqueta script con JSON. Al insertarla, el navegador puede prefetch o prerenderizar las URL que coincidan en segundo plano.",
    hint: "No se prerenderiza nada para estos enlaces falsos; abre DevTools → Application para ver reglas en una página real.",
    supported: "Speculation Rules compatible",
    unsupported: "No compatible aquí: la demo igualmente construye el JSON",
    inserted: "reglas insertadas",
    eager: "eager empieza ya; conservative espera un hover.",
  },
  ch: {
    stage: "规则 → 准备好的页面",
    action: "动作",
    prerender: "prerender",
    prefetch: "prefetch",
    eagerness: "eagerness",
    insert: "插入规则",
    payload: "speculationrules JSON",
    links: "本页的链接",
    home: "首页",
    report: "Q3 报告",
    settings: "设置",
    waiting: "等待中",
    prepared: "已准备",
    note: "规则就是一个带 JSON 的 script 标签。插入后，浏览器可能在后台预取或预渲染匹配的 URL。",
    hint: "这些假链接不会被预渲染；在真实页面里打开 DevTools → Application 看规则。",
    supported: "支持 Speculation Rules",
    unsupported: "这里不支持——演示仍会生成 JSON",
    inserted: "规则已插入",
    eager: "eager 立刻开始；conservative 等悬停。",
  },
};

export class SpeculationRulesDemo extends DemoElement {
  static demo = "speculationRules";
  static prefix = "spc";
  static defaults = { action: "prerender", eagerness: "moderate" };
  static strings = STR;

  static css = `
    .spc-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .spc-grid { grid-template-columns: minmax(0,1.1fr) minmax(0,.9fr); } }
    .spc-links { display: grid; gap: .35rem; }
    .spc-link { display: flex; align-items: center; gap: .5rem; border: 1px solid var(--line); border-radius: 8px; background: var(--panel-a); padding: .5rem .6rem; transition: border-color var(--dur-2) var(--ease), background var(--dur-2) var(--ease); }
    .spc-link b { font-size: .72rem; font-weight: 500; flex: 1; }
    .spc-link code { font-family: var(--font-mono); font-size: .55rem; color: var(--faint); }
    .spc-link[data-ready="true"] { border-color: rgba(201,255,74,.35); background: rgba(201,255,74,.08); }
    .spc-link[data-ready="true"] .badge { color: var(--accent); border-color: rgba(201,255,74,.35); }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "action",
        label: this.s("action"),
        options: [
          { value: "prerender", label: this.s("prerender") },
          { value: "prefetch", label: this.s("prefetch") },
        ],
      })}
      ${this.select({
        key: "eagerness",
        label: this.s("eagerness"),
        options: ["conservative", "moderate", "eager"].map((v) => ({ value: v, label: v })),
      })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="spc-grid">
      <div class="stack">
        <span class="mono-label">${esc(this.s("payload"))}</span>
        <pre class="code" style="max-height:15rem;border:1px solid var(--line-soft);border-radius:8px"><code data-json></code></pre>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="insert">${esc(this.s("insert"))}</button>
          <span class="badge" data-support></span>
        </div>
      </div>
      <div class="stack">
        <span class="mono-label">${esc(this.s("links"))}</span>
        <div class="spc-links">
          <div class="spc-link" data-link="home"><b>${esc(this.s("home"))}</b><code>/</code><span class="badge">${esc(this.s("waiting"))}</span></div>
          <div class="spc-link" data-link="report"><b>${esc(this.s("report"))}</b><code>/reports/q3</code><span class="badge">${esc(this.s("waiting"))}</span></div>
          <div class="spc-link" data-link="settings"><b>${esc(this.s("settings"))}</b><code>/settings</code><span class="badge">${esc(this.s("waiting"))}</span></div>
        </div>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = Boolean(HTMLScriptElement.supports?.("speculationrules"));
    this.$("[data-support]").textContent = this._supported ? this.s("supported") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = this._supported ? "ok" : "warn";
    this.$('[data-action="insert"]').addEventListener("click", () => this.insert());
    this.paint();
  }

  rules() {
    return {
      [this.state.action]: [
        {
          where: { href_matches: "/reports/*" },
          eagerness: this.state.eagerness,
        },
      ],
    };
  }

  paint() {
    this.$("[data-json]").innerHTML = highlight(JSON.stringify(this.rules(), null, 2), "json");
    this.setStatus(this.state.action, "ok");
  }

  insert() {
    if (this._supported) {
      const script = document.createElement("script");
      script.type = "speculationrules";
      script.textContent = JSON.stringify(this.rules());
      document.head.append(script);
      this.logLine(this.$("[data-log]"), "script[type=speculationrules] appended", "ok");
    } else {
      this.logLine(this.$("[data-log]"), this.s("unsupported"), "warn");
    }
    this.$('[data-link="report"]').dataset.ready = "true";
    this.$('[data-link="report"] .badge').textContent = this.s("prepared");
    this.logLine(this.$("[data-log]"), `${this.state.action} · /reports/* · ${this.state.eagerness}`, "info");
    this.setStatus(this.s("inserted"), "ok");
  }

  update() {
    this.paint();
    this.$$("[data-link]").forEach((el) => {
      el.dataset.ready = "false";
      el.querySelector(".badge").textContent = this.s("waiting");
    });
  }

  code() {
    return `<!-- rules are JSON in a script tag -->
<script type="speculationrules">
${JSON.stringify(this.rules(), null, 2)}
</script>

/* eagerness is the trade-off */
// conservative → hover
// moderate     → pointerdown
// eager        → immediately

/* check support in JS */
HTMLScriptElement.supports('speculationrules');

/* ${this.state.action} ${this.state.eagerness} for /reports/* */`;
  }
}

customElements.define("mww-speculation-rules", SpeculationRulesDemo);
export const tag = "mww-speculation-rules";

/* ==========================================================================
   <mww-base-select> — appearance: base-select
   A native select with a styled picker, next to the classic one.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Native select, opened up",
    mode: "Rendering",
    base: "base-select",
    classic: "classic",
    rich: "Rich options",
    plan: "Choose a plan",
    selected: "Selected",
    perMonth: "{price} / month",
    support: "base-select supported",
    fallback: "Not supported here — showing the classic select",
    note: "The picker keeps native behaviour: keyboard, type-ahead, platform placement. Only the button, the icon and the options are yours.",
    hintRich: "Options may contain markup: a dot, a name and a description.",
    hint: "Both selects are real. Switch rendering to compare.",
  },
  da: {
    stage: "Native select, åbnet op",
    mode: "Rendering",
    base: "base-select",
    classic: "klassisk",
    rich: "Rige valgmuligheder",
    plan: "Vælg et abonnement",
    selected: "Valgt",
    perMonth: "{price} / md.",
    support: "base-select understøttet",
    fallback: "Ikke understøttet her — viser den klassiske select",
    note: "Vælgeren beholder native adfærd: tastatur, type-ahead, platformens placering. Kun knappen, ikonet og valgmulighederne er dine.",
    hintRich: "Valgmuligheder må indeholde markup: en prik, et navn og en beskrivelse.",
    hint: "Begge selects er rigtige. Skift rendering for at sammenligne.",
  },
  es: {
    stage: "Select nativo, abierto",
    mode: "Renderizado",
    base: "base-select",
    classic: "clásico",
    rich: "Opciones ricas",
    plan: "Elige un plan",
    selected: "Seleccionado",
    perMonth: "{price} / mes",
    support: "base-select compatible",
    fallback: "No compatible aquí: se muestra el select clásico",
    note: "El selector mantiene el comportamiento nativo: teclado, búsqueda por escritura, colocación de la plataforma. Solo el botón, el icono y las opciones son tuyos.",
    hintRich: "Las opciones pueden llevar marcado: un punto, un nombre y una descripción.",
    hint: "Ambos selects son reales. Cambia el renderizado para comparar.",
  },
  ch: {
    stage: "开放内部的原生 select",
    mode: "渲染方式",
    base: "base-select",
    classic: "经典",
    rich: "富选项",
    plan: "选择套餐",
    selected: "已选择",
    perMonth: "{price} / 月",
    support: "支持 base-select",
    fallback: "这里不支持——显示经典 select",
    note: "选择器保留原生行为：键盘、首字母跳转、平台决定的位置。只有按钮、图标和选项归你。",
    hintRich: "选项里可以放标记：圆点、名称和说明。",
    hint: "两个 select 都是真的，切换渲染方式对比一下。",
  },
};

const PLANS = [
  { id: "harbour", name: "Harbour", price: "12 kr", note: { en: "one device", da: "én enhed", es: "un dispositivo", ch: "单台设备" }, color: "#c9ff4a" },
  { id: "lighthouse", name: "Lighthouse", price: "39 kr", note: { en: "three devices", da: "tre enheder", es: "tres dispositivos", ch: "三台设备" }, color: "#63d8ff" },
  { id: "archipelago", name: "Archipelago", price: "89 kr", note: { en: "the whole crew", da: "hele besætningen", es: "toda la tripulación", ch: "整个团队" }, color: "#a68fff" },
];

export class BaseSelectDemo extends DemoElement {
  static demo = "baseSelect";
  static prefix = "sel";
  static defaults = { mode: "base", rich: true };
  static strings = STR;

  static css = `
    .bs-grid { display: grid; gap: .8rem; place-items: center; }
    @container lab (min-width: 42rem) { .bs-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); align-items: start; } }

    .bs-panel { width: 100%; max-width: 22rem; display: grid; gap: .5rem; }
    .bs-label { font-family: var(--font-mono); font-size: .56rem; letter-spacing: .14em; text-transform: uppercase; color: var(--faint); }

    select.bs-select { width: 100%; font: inherit; font-size: .82rem; color: var(--text); background: var(--elev-3); border: 1px solid var(--line-bright); border-radius: var(--r-2); padding: .55rem .7rem; cursor: pointer; }
    select.bs-select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

    /* the whole point: let the browser hand over the internals */
    select.bs-base {
      appearance: base-select;
      display: flex;
      align-items: center;
      gap: .5rem;
      min-height: 48px;
    }
    select.bs-base::picker-icon { color: var(--accent); transition: rotate .2s var(--ease); }
    select.bs-base:open::picker-icon { rotate: 180deg; }
    select.bs-base::picker(select) {
      appearance: base-select;
      margin-top: 6px;
      padding: 4px;
      border: 1px solid var(--line-bright);
      border-radius: 12px;
      background: #171c24;
      box-shadow: 0 24px 50px -24px #000;
    }
    select.bs-base option {
      display: flex;
      align-items: center;
      gap: .5rem;
      padding: .45rem .5rem;
      border-radius: 8px;
      font-size: .78rem;
      color: var(--dim);
    }
    select.bs-base option:hover,
    select.bs-base option:focus-visible { background: rgba(255,255,255,.06); color: var(--text); }
    select.bs-base option:checked { background: rgba(201,255,74,.12); color: var(--text); }
    select.bs-base option::checkmark { content: "✓"; color: var(--accent); order: -1; }

    .bs-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--c, var(--accent)); flex: 0 0 auto; box-shadow: 0 0 10px -2px var(--c, var(--accent)); }
    .bs-txt { display: grid; line-height: 1.2; }
    .bs-txt b { font-weight: 500; font-size: .78rem; color: var(--text); }
    .bs-txt small { font-size: .62rem; color: var(--faint); }

    .bs-selected { border: 1px solid var(--line-soft); border-radius: var(--r-2); padding: .6rem .7rem; background: var(--well); }
    .bs-selected span { display: block; font-family: var(--font-mono); font-size: .55rem; letter-spacing: .12em; text-transform: uppercase; color: var(--faint); margin-bottom: .2rem; }
    .bs-selected strong { font-size: .95rem; font-weight: 500; }
    .bs-selected em { display: block; font-style: normal; font-size: .7rem; color: var(--dim); margin-top: .1rem; }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "mode",
        label: this.s("mode"),
        options: [
          { value: "base", label: this.s("base") },
          { value: "classic", label: this.s("classic") },
        ],
      })}
      ${this.toggle({ key: "rich", label: this.s("rich"), hint: this.s("hintRich") })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    const rich = PLANS.map(
      (p) => `<option value="${p.id}">
        <span class="bs-dot" style="--c:${p.color}"></span>
        <span class="bs-txt"><b>${esc(p.name)}</b><small>${esc(p.price)} · ${esc(p.note[this.lang] || p.note.en)}</small></span>
      </option>`
    ).join("");
    const plain = PLANS.map(
      (p) => `<option value="${p.id}">${esc(p.name)} — ${esc(p.price)}</option>`
    ).join("");

    return `<div class="bs-grid">
      <div class="bs-panel">
        <label class="bs-label" for="bs-base">${esc(this.s("plan"))}</label>
        <div data-base>
          <select class="bs-select bs-base" id="bs-base" data-select="base">${rich}</select>
        </div>
        <div data-classic hidden>
          <select class="bs-select" id="bs-classic" data-select="classic">${plain}</select>
        </div>
        <div class="bs-selected" data-selected>
          <span>${esc(this.s("selected"))}</span>
          <strong data-sel-name>Harbour</strong>
          <em data-sel-meta></em>
        </div>
      </div>

      <div class="bs-panel">
        <div class="box">
          <h4 class="box-title">::picker(select)</h4>
          <pre class="code" style="max-height:12rem;border:1px solid var(--line-soft);border-radius:8px"><code data-css></code></pre>
        </div>
        <span class="badge" data-support></span>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = probe.baseSelect();
    this.$$("[data-select]").forEach((select) => {
      select.addEventListener("change", () => this.pick(select.value));
    });
    this.paint();
  }

  pick(id) {
    const plan = PLANS.find((p) => p.id === id) || PLANS[0];
    this.$$("[data-select]").forEach((s) => (s.value = plan.id));
    this.$("[data-sel-name]").textContent = plan.name;
    this.$("[data-sel-meta]").textContent = `${plan.price} · ${plan.note[this.lang] || plan.note.en}`;
  }

  paint() {
    const useBase = this.state.mode === "base" && this._supported;
    this.$("[data-base]").hidden = !useBase;
    this.$("[data-classic]").hidden = useBase;

    const badge = this.$("[data-support]");
    badge.textContent = this._supported ? this.s("support") : this.s("fallback");
    badge.dataset.tone = this._supported ? "ok" : "warn";

    this.$("[data-css]").textContent = this.state.mode === "classic" || !this._supported
      ? `/* the classic select: platform UI, minimal styling */
select { appearance: auto; }`
      : `select {
  appearance: base-select;
}

select::picker(select) {
  appearance: base-select;
  border-radius: 12px;
}

select::picker-icon { color: lime; }
select:open::picker-icon { rotate: 180deg; }

option { display: flex; gap: .5rem; }

/* ${this.state.rich ? "options carry a dot, a name and a description" : "plain text options"} */`;

    this.setStatus(
      this._supported ? (useBase ? "base-select" : "classic") : this.s("fallback"),
      this._supported ? "ok" : "warn"
    );
    this.pick(this.$("[data-select]")?.value || "harbour");
  }

  update() {
    this.paint();
  }

  code() {
    return `<!-- the markup is ordinary -->
<select>
  <option value="harbour">
    <span class="dot"></span>
    <span><b>Harbour</b><small>12 kr · one device</small></span>
  </option>
</select>

/* the new part */
select {
  appearance: base-select;
}

select::picker(select) {
  appearance: base-select;
  padding: 4px;
  border-radius: 12px;
}

select::picker-icon { transition: rotate .2s; }
select:open::picker-icon { rotate: 180deg; }

option { display: flex; gap: 8px; align-items: center; }
option::checkmark { color: lime; }

/* everything else stays native: keyboard, type-ahead,
   escape, click-outside, platform placement */`;
  }
}

customElements.define("mww-base-select", BaseSelectDemo);
export const tag = "mww-base-select";

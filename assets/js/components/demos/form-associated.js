/* ==========================================================================
   <mww-form-associated> — a custom element that lives inside a form
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "A real form, a custom field",
    submit: "Submit",
    reset: "Reset",
    result: "FormData",
    empty: "Submit the form to see what the browser collected.",
    required: "Pick at least one star.",
    note: "The field is not an input. It is a custom element with formAssociated and ElementInternals, so the form sees its value and its validity.",
    registry: "registered as <mww-rating>",
    hint: "The stars are buttons inside a shadow root; the form still submits them.",
  },
  da: {
    stage: "En rigtig formular, et custom felt",
    submit: "Send",
    reset: "Nulstil",
    result: "FormData",
    empty: "Send formularen for at se, hvad browseren samlede op.",
    required: "Vælg mindst én stjerne.",
    note: "Feltet er ikke et input. Det er et custom element med formAssociated og ElementInternals, så formularen ser både værdi og gyldighed.",
    registry: "registreret som <mww-rating>",
    hint: "Stjernerne er knapper i en shadow root; formularen sender dem stadig.",
  },
  es: {
    stage: "Un formulario real, un campo propio",
    submit: "Enviar",
    reset: "Reiniciar",
    result: "FormData",
    empty: "Envía el formulario para ver qué recogió el navegador.",
    required: "Elige al menos una estrella.",
    note: "El campo no es un input. Es un custom element con formAssociated y ElementInternals, así que el formulario ve su valor y su validez.",
    registry: "registrado como <mww-rating>",
    hint: "Las estrellas son botones dentro de un shadow root; el formulario las envía igual.",
  },
  ch: {
    stage: "真表单，自定义字段",
    submit: "提交",
    reset: "重置",
    result: "FormData",
    empty: "提交表单，看看浏览器收集到了什么。",
    required: "至少选一颗星。",
    note: "这个字段不是 input，而是带 formAssociated 和 ElementInternals 的自定义元素，所以表单能看到它的值和校验状态。",
    registry: "注册为 <mww-rating>",
    hint: "星星是 shadow root 里的按钮；表单照样能提交。",
  },
};

class RatingField extends HTMLElement {
  static formAssociated = true;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._internals = this.attachInternals();
    this._value = 0;
  }

  connectedCallback() {
    if (this._rendered) return;
    this._rendered = true;
    this.shadowRoot.innerHTML = `<style>
      :host { display: inline-block; }
      .row { display: inline-flex; gap: 4px; }
      button {
        appearance: none; border: 1px solid var(--line-bright); background: var(--bg-2);
        width: 34px; height: 34px; border-radius: 8px; cursor: pointer;
        color: var(--faint); font-size: 16px; line-height: 1;
        transition: all .15s var(--ease);
      }
      button:hover { color: var(--text); border-color: var(--text); }
      button[data-on="true"] { background: rgba(201,255,74,.14); border-color: var(--accent); color: var(--accent); }
      button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    </style>
    <div class="row" role="radiogroup" aria-label="Rating">
      ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-v="${n}" aria-label="${n}">★</button>`).join("")}
    </div>`;
    this.shadowRoot.addEventListener("click", (event) => {
      const btn = event.target.closest("button");
      if (!btn) return;
      this.value = Number(btn.dataset.v);
    });
    this.value = Number(this.getAttribute("value") || 0);
  }

  get value() {
    return this._value;
  }

  set value(next) {
    this._value = next;
    this._internals.setFormValue(String(next));
    if (next > 0) this._internals.setValidity({});
    else this._internals.setValidity({ valueMissing: true }, this.getAttribute("data-message") || "Pick a rating");
    this.paint();
    this.dispatchEvent(new Event("input", { bubbles: true }));
    this.dispatchEvent(new Event("change", { bubbles: true }));
  }

  paint() {
    this.shadowRoot.querySelectorAll("button").forEach((b) => {
      const on = Number(b.dataset.v) <= this._value;
      b.dataset.on = String(on);
      b.setAttribute("aria-checked", String(Number(b.dataset.v) === this._value));
    });
  }

  formResetCallback() {
    this.value = Number(this.getAttribute("value") || 0);
  }

  formDisabledCallback(disabled) {
    this.shadowRoot.querySelectorAll("button").forEach((b) => (b.disabled = disabled));
  }
}

if (!customElements.get("mww-rating")) customElements.define("mww-rating", RatingField);

export class FormAssociatedDemo extends DemoElement {
  static demo = "formAssociated";
  static prefix = "fa";
  static defaults = { rating: 3 };
  static strings = STR;

  static css = `
    .fa-form { display: grid; gap: .6rem; padding: .7rem; border: 1px solid var(--line); border-radius: var(--r-2); background: var(--panel-a); }
    .fa-form label { display: grid; gap: .3rem; font-size: .74rem; color: var(--dim); }
    .fa-out { margin: 0; padding: .55rem .6rem; min-height: 4.5rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: #07080a; color: var(--dim); font-family: var(--font-mono); font-size: .62rem; line-height: 1.6; white-space: pre-wrap; overflow: auto; }
    .fa-out:empty::before { content: attr(data-empty); color: var(--faint); font-style: italic; }
  `;

  controls() {
    return `${this.range({ key: "rating", label: this.s("registry"), min: 0, max: 5, step: 1 })}
      <span class="field-hint">${esc(this.s("hint"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="fa-form">
      <form data-form>
        <label>${esc(this.s("stage"))}
          <mww-rating name="rating" value="${this.state.rating}" data-message="${esc(this.s("required"))}"></mww-rating>
        </label>
        <div class="row" style="margin-top:.5rem">
          <button class="btn accent tiny" type="submit">${esc(this.s("submit"))}</button>
          <button class="btn ghost tiny" type="reset">${esc(this.s("reset"))}</button>
        </div>
      </form>
      <span class="mono-label">${esc(this.s("result"))}</span>
      <pre class="fa-out" data-out data-empty="${esc(this.s("empty"))}"></pre>
    </div>`;
  }

  afterRender() {
    const form = this.$("[data-form]");
    const field = this.$("mww-rating");

    field.addEventListener("input", () => this.set("rating", field.value));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        this.setStatus(this.s("required"), "warn");
        return;
      }
      const data = new FormData(form);
      const rows = [...data.entries()].map(([k, v]) => `${k} = ${v}`).join("\n");
      this.$("[data-out]").textContent = rows || "—";
      this.setStatus("FormData", "ok");
    });

    form.addEventListener("reset", () => {
      this.setTimeout(() => {
        this.set("rating", field.value);
        this.$("[data-out]").textContent = "";
      }, 0);
    });

    this.setStatus(this.s("registry"), "ok");
  }

  update() {
    const field = this.$("mww-rating");
    if (field && field.value !== this.state.rating) field.value = this.state.rating;
  }

  code() {
    return `class RatingField extends HTMLElement {
  static formAssociated = true;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.internals = this.attachInternals();
  }

  set value(v) {
    this.internals.setFormValue(String(v));
    this.internals.setValidity(
      v > 0 ? {} : { valueMissing: true },
      'Pick a rating'
    );
  }

  formResetCallback() { /* reset to the default */ }
}

customElements.define('mww-rating', RatingField);

// and it just works:
new FormData(form).get('rating'); // "3"
form.checkValidity();             // false when empty`;
  }
}

customElements.define("mww-form-associated", FormAssociatedDemo);
export const tag = "mww-form-associated";

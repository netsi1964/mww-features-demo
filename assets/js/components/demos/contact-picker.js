/* ==========================================================================
   <mww-contact-picker> — navigator.contacts.select()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Contacts → selected fields",
    fields: "Fields to request",
    pick: "Open the system picker",
    use: "Use the selection below",
    result: "What the page received",
    empty: "Nothing selected yet.",
    selected: "{n} selected",
    unsupported: "The Contact Picker is not available here — the list below is a simulation.",
    note: "The picker belongs to the OS. The page receives only the contacts the user picks, and only the fields it asked for.",
    hint: "No permission prompt and no access to the rest of the address book.",
    contacts: "Contacts",
    name: "Name",
    tel: "Phone",
    email: "Email",
    sim: "simulation",
  },
  da: {
    stage: "Kontakter → valgte felter",
    fields: "Felter der spørges om",
    pick: "Åbn systemets vælger",
    use: "Brug valget nedenfor",
    result: "Hvad siden modtog",
    empty: "Intet valgt endnu.",
    selected: "{n} valgt",
    unsupported: "Contact Picker findes ikke her — listen nedenfor er en simulation.",
    note: "Vælgeren tilhører styresystemet. Siden modtager kun de kontakter, brugeren vælger, og kun de felter, den bad om.",
    hint: "Ingen tilladelsesprompt og ingen adgang til resten af adressebogen.",
    contacts: "Kontakter",
    name: "Navn",
    tel: "Telefon",
    email: "E-mail",
    sim: "simulation",
  },
  es: {
    stage: "Contactos → campos elegidos",
    fields: "Campos a solicitar",
    pick: "Abrir el selector del sistema",
    use: "Usar la selección de abajo",
    result: "Lo que recibió la página",
    empty: "Todavía no hay nada seleccionado.",
    selected: "{n} seleccionados",
    unsupported: "El Contact Picker no está aquí: la lista de abajo es una simulación.",
    note: "El selector pertenece al sistema. La página recibe solo los contactos elegidos y solo los campos solicitados.",
    hint: "Sin prompt de permiso y sin acceso al resto de la agenda.",
    contacts: "Contactos",
    name: "Nombre",
    tel: "Teléfono",
    email: "Correo",
    sim: "simulación",
  },
  ch: {
    stage: "联系人 → 选中字段",
    fields: "请求的字段",
    pick: "打开系统选择器",
    use: "使用下面的选择",
    result: "页面收到了什么",
    empty: "还没有选择。",
    selected: "已选 {n} 个",
    unsupported: "这里没有 Contact Picker——下面是模拟列表。",
    note: "选择器属于系统。页面只拿到用户选中的联系人，而且只有它请求的字段。",
    hint: "没有权限弹窗，也拿不到通讯录的其余部分。",
    contacts: "联系人",
    name: "姓名",
    tel: "电话",
    email: "邮箱",
    sim: "模拟",
  },
};

const PEOPLE = [
  { name: "Mette Holm", tel: "+45 20 12 34 56", email: "mette@example.dk" },
  { name: "Jonas Berg", tel: "+45 31 98 76 54", email: "jonas@example.dk" },
  { name: "Aya Nakamura", tel: "+45 42 55 10 22", email: "aya@example.dk" },
];

export class ContactPickerDemo extends DemoElement {
  static demo = "contactPicker";
  static prefix = "cp";
  static defaults = { fields: "name,tel" };
  static strings = STR;

  static css = `
    .cp-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .cp-grid { grid-template-columns: minmax(0,1fr) minmax(0,.9fr); } }
    .cp-list { display: grid; gap: .3rem; }
    .cp-row { display: flex; align-items: center; gap: .5rem; border: 1px solid var(--line); border-radius: 8px; background: var(--panel-a); padding: .45rem .55rem; cursor: pointer; text-align: left; }
    .cp-row[data-picked="true"] { border-color: rgba(201,255,74,.4); background: rgba(201,255,74,.08); }
    .cp-row b { font-size: .74rem; font-weight: 500; }
    .cp-row span { margin-left: auto; font-family: var(--font-mono); font-size: .55rem; color: var(--faint); }
    .cp-out { margin: 0; min-height: 7rem; padding: .55rem .6rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: #07080a; color: var(--dim); font-family: var(--font-mono); font-size: .62rem; line-height: 1.6; white-space: pre-wrap; overflow: auto; }
  `;

  controls() {
    return this.select({
      key: "fields",
      label: this.s("fields"),
      options: [
        { value: "name", label: "name" },
        { value: "name,tel", label: "name, tel" },
        { value: "name,tel,email", label: "name, tel, email" },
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
    return `<div class="cp-grid">
      <div class="stack">
        <span class="mono-label">${esc(this.s("contacts"))}</span>
        <div class="cp-list">
          ${PEOPLE.map(
            (p, i) =>
              `<button class="cp-row" type="button" data-person="${i}" data-picked="false">
                <b>${esc(p.name)}</b><span>${esc(p.tel)}</span>
              </button>`
          ).join("")}
        </div>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="system">${esc(this.s("pick"))}</button>
          <button class="btn tiny" type="button" data-action="use">${esc(this.s("use"))}</button>
        </div>
      </div>
      <div class="stack">
        <span class="mono-label">${esc(this.s("result"))}</span>
        <pre class="cp-out" data-out>${esc(this.s("empty"))}</pre>
        <span class="badge" data-support></span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = "contacts" in navigator;
    this.$("[data-support]").textContent = this._supported ? "navigator.contacts" : this.s("sim");
    this.$("[data-support]").dataset.tone = this._supported ? "ok" : "warn";
    this.$$("[data-person]").forEach((row) =>
      row.addEventListener("click", () => {
        row.dataset.picked = row.dataset.picked === "true" ? "false" : "true";
        this.setStatus(this.s("selected", { n: this.picked().length }), "info");
      })
    );
    this.$('[data-action="use"]').addEventListener("click", () => this.useSelection());
    this.$('[data-action="system"]').addEventListener("click", () => this.system());
    this.setStatus(this.s("selected", { n: 0 }), "");
  }

  picked() {
    return this.$$('[data-person][data-picked="true"]').map((row) => Number(row.dataset.person));
  }

  fields() {
    return this.state.fields.split(",");
  }

  useSelection() {
    const ids = this.picked();
    const rows = ids.map((i) => {
      const person = PEOPLE[i];
      const out = {};
      this.fields().forEach((f) => {
        if (f === "name") out.name = [person.name];
        if (f === "tel") out.tel = [person.tel];
        if (f === "email") out.email = [person.email];
      });
      return out;
    });
    this.show(rows);
    this.logLine(this.$("[data-log]"), `selection → ${rows.length} contact(s)`, rows.length ? "ok" : "warn");
  }

  async system() {
    if (!this._supported) {
      this.logLine(this.$("[data-log]"), this.s("unsupported"), "warn");
      return;
    }
    try {
      const rows = await navigator.contacts.select(this.fields(), {
        multiple: true,
      });
      this.show(rows);
      this.logLine(this.$("[data-log]"), `contacts.select(${JSON.stringify(this.fields())})`, "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
    }
  }

  show(rows) {
    this.$("[data-out]").textContent = rows.length ? JSON.stringify(rows, null, 2) : this.s("empty");
    this.setStatus(this.s("selected", { n: rows.length }), rows.length ? "ok" : "warn");
  }

  update() {
    this.$$("[data-person]").forEach((row) => (row.dataset.picked = "false"));
    this.show([]);
  }

  code() {
    return `const props = ${JSON.stringify(this.fields())};

try {
  const contacts = await navigator.contacts.select(props, {
    multiple: true,
  });
  console.log(contacts);
} catch (error) {
  // the user cancelled, or the API is unavailable
}

/* the result contains only the chosen contacts
   and only the requested fields, e.g.
   [{ name: ['Mette Holm'], tel: ['+45 20 12 34 56'] }] */`;
  }
}

customElements.define("mww-contact-picker", ContactPickerDemo);
export const tag = "mww-contact-picker";

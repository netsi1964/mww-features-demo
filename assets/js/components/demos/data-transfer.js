/* ==========================================================================
   <mww-data-transfer> — Data Transfer API
   Drag a table out with chosen MIME types, drop it back in, inspect the items.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe, copyText } from "../../util.js";

const STR = {
  en: {
    stage: "Payload → drop zone",
    source: "Source table",
    drag: "drag me",
    dropHere: "Drop the table here",
    dropHint: "or press “Simulate a drop” to inspect the payload",
    payload: "Payload types",
    received: "Received items",
    simulate: "Simulate a drop",
    copyTable: "Copy as HTML",
    copied: "Table written to the clipboard",
    copyFail: "Clipboard write was blocked by the browser",
    copyUnsupported: "This browser cannot write text/html to the clipboard",
    settingsPayload: "What travels",
    settingsUrl: "URL for text/uri-list",
    settingsAccept: "Only accept",
    settingsDragImage: "Custom drag image",
    hintDragImage: "Replaces the table as the thing under your cursor.",
    any: "Everything",
    htmlOnly: "Only text/html",
    plainOnly: "Only text/plain",
    jsonOnly: "Only application/json",
    ready: "ready",
    payloadState: "{n} types",
    dragging: "dragging…",
    got: "{n} items",
    nothing: "Nothing dropped yet",
    item: "Item",
    amount: "Amount",
    total: "Total",
    note: "Drag the table onto a text editor, a browser tab or back into the drop zone. The MIME types you enable decide what each one receives.",
    noApi: "DataTransfer is missing in this browser — the demo still simulates the payload.",
    rows: ["Design", "Hosting", "Travel", "Tools"],
  },
  da: {
    stage: "Payload → dropzone",
    source: "Kildetabel",
    drag: "træk mig",
    dropHere: "Slip tabellen her",
    dropHint: "eller tryk “Simulér et drop” for at se payloaden",
    payload: "Payload-typer",
    received: "Modtagne items",
    simulate: "Simulér et drop",
    copyTable: "Kopiér som HTML",
    copied: "Tabellen er skrevet til udklipsholderen",
    copyFail: "Browseren blokerede skrivningen til udklipsholderen",
    copyUnsupported: "Denne browser kan ikke skrive text/html til udklipsholderen",
    settingsPayload: "Hvad rejser med",
    settingsUrl: "URL til text/uri-list",
    settingsAccept: "Modtag kun",
    settingsDragImage: "Eget drag-billede",
    hintDragImage: "Erstatter tabellen som det, der hænger under markøren.",
    any: "Alt",
    htmlOnly: "Kun text/html",
    plainOnly: "Kun text/plain",
    jsonOnly: "Kun application/json",
    ready: "klar",
    payloadState: "{n} typer",
    dragging: "trækker…",
    got: "{n} items",
    nothing: "Intet droppet endnu",
    item: "Post",
    amount: "Beløb",
    total: "I alt",
    note: "Træk tabellen over i en teksteditor, en browsertab eller tilbage i dropzonen. De MIME-typer du slår til, bestemmer hvad modtageren får.",
    noApi: "DataTransfer mangler i denne browser — demoen simulerer stadig payloaden.",
    rows: ["Design", "Hosting", "Rejser", "Værktøj"],
  },
  es: {
    stage: "Payload → zona de soltar",
    source: "Tabla de origen",
    drag: "arrástrame",
    dropHere: "Suelta la tabla aquí",
    dropHint: "o pulsa «Simular una suelta» para ver el payload",
    payload: "Tipos del payload",
    received: "Elementos recibidos",
    simulate: "Simular una suelta",
    copyTable: "Copiar como HTML",
    copied: "Tabla escrita en el portapapeles",
    copyFail: "El navegador bloqueó la escritura en el portapapeles",
    copyUnsupported: "Este navegador no puede escribir text/html en el portapapeles",
    settingsPayload: "Qué viaja",
    settingsUrl: "URL para text/uri-list",
    settingsAccept: "Aceptar solo",
    settingsDragImage: "Imagen de arrastre propia",
    hintDragImage: "Sustituye la tabla como lo que queda bajo el cursor.",
    any: "Todo",
    htmlOnly: "Solo text/html",
    plainOnly: "Solo text/plain",
    jsonOnly: "Solo application/json",
    ready: "listo",
    payloadState: "{n} tipos",
    dragging: "arrastrando…",
    got: "{n} elementos",
    nothing: "Todavía no se ha soltado nada",
    item: "Concepto",
    amount: "Importe",
    total: "Total",
    note: "Arrastra la tabla a un editor de texto, a una pestaña o de vuelta a la zona. Los tipos MIME que actives deciden qué recibe cada destino.",
    noApi: "Falta DataTransfer en este navegador: la demo sigue simulando el payload.",
    rows: ["Diseño", "Alojamiento", "Viajes", "Herramientas"],
  },
  ch: {
    stage: "负载 → 放置区",
    source: "来源表格",
    drag: "拖我",
    dropHere: "把表格放到这里",
    dropHint: "或按「模拟放置」查看负载内容",
    payload: "负载类型",
    received: "收到的项目",
    simulate: "模拟放置",
    copyTable: "复制为 HTML",
    copied: "表格已写入剪贴板",
    copyFail: "浏览器阻止了写入剪贴板",
    copyUnsupported: "此浏览器无法把 text/html 写入剪贴板",
    settingsPayload: "携带什么",
    settingsUrl: "text/uri-list 的 URL",
    settingsAccept: "只接受",
    settingsDragImage: "自定义拖拽图",
    hintDragImage: "用它替换光标下方显示的内容。",
    any: "全部",
    htmlOnly: "仅 text/html",
    plainOnly: "仅 text/plain",
    jsonOnly: "仅 application/json",
    ready: "就绪",
    payloadState: "{n} 种类型",
    dragging: "拖拽中…",
    got: "{n} 个项目",
    nothing: "还没有放置任何东西",
    item: "项目",
    amount: "金额",
    total: "合计",
    note: "把表格拖到文本编辑器、浏览器标签页，或拖回放置区。你启用的 MIME 类型决定对方能拿到什么。",
    noApi: "此浏览器缺少 DataTransfer——演示仍会模拟负载。",
    rows: ["设计", "托管", "差旅", "工具"],
  },
};

const AMOUNTS = [4800, 1200, 2350, 640];

export class DataTransferDemo extends DemoElement {
  static demo = "dataTransfer";
  static prefix = "dt";
  static codeLang = "js";
  static defaults = {
    html: true,
    plain: true,
    uri: true,
    json: false,
    url: "https://whatpwacando.today/data-transfer",
    accept: "any",
    dragImage: false,
  };

  static strings = STR;

  static css = `
    .dt-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 42rem) { .dt-grid { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }

    .dt-pane { border: 1px solid var(--line-soft); border-radius: var(--r-2); background: rgba(0,0,0,.2); padding: .6rem; min-width: 0; }
    .dt-pane-head { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-bottom: .45rem; }
    .dt-pane-head .mono-label { font-size: .55rem; }

    .dt-table { width: 100%; border-collapse: collapse; font-size: .76rem; cursor: grab; user-select: none; }
    .dt-table:active { cursor: grabbing; }
    .dt-table caption { caption-side: top; text-align: left; font-family: var(--font-mono); font-size: .58rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); padding-bottom: .35rem; }
    .dt-table th { text-align: left; font-weight: 500; font-size: .62rem; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); padding: .3rem .4rem; border-bottom: 1px solid var(--line); }
    .dt-table td { padding: .38rem .4rem; border-bottom: 1px solid var(--line-soft); color: var(--dim); }
    .dt-table tbody tr:last-child td { border-bottom: 0; }
    .dt-table tbody tr:hover td { background: rgba(201,255,74,.05); color: var(--text); }
    .dt-table td:last-child { text-align: right; font-family: var(--font-mono); font-variant-numeric: tabular-nums; }
    .dt-table tr.dt-total td { border-top: 1px solid var(--line); color: var(--text); font-weight: 600; padding-top: .45rem; }

    .dt-chips { display: flex; flex-wrap: wrap; gap: .25rem; margin-top: .5rem; }
    .dt-chip { font-family: var(--font-mono); font-size: .56rem; padding: .12rem .35rem; border-radius: 4px; border: 1px solid var(--line); color: var(--faint); }
    .dt-chip[data-on="true"] { color: var(--accent); border-color: rgba(201,255,74,.35); background: rgba(201,255,74,.08); }

    .dt-drop { position: relative; display: grid; place-items: center; min-height: 11rem; padding: .8rem; border: 1.5px dashed var(--line-bright); border-radius: var(--r-2); background: rgba(255,255,255,.015); transition: border-color var(--dur-2) var(--ease), background var(--dur-2) var(--ease); }
    .dt-drop[data-over="true"] { border-color: var(--accent); background: rgba(201,255,74,.07); }
    .dt-drop[data-over="true"] .dt-drop-icon { transform: translateY(-4px) scale(1.06); color: var(--accent); }
    .dt-drop-inner { display: grid; justify-items: center; gap: .35rem; text-align: center; }
    .dt-drop-icon { width: 26px; height: 26px; color: var(--faint); transition: transform var(--dur-2) var(--ease-out), color var(--dur-2) var(--ease); }
    .dt-drop strong { font-size: .8rem; font-weight: 500; }
    .dt-drop .field-hint { max-width: 22ch; }

    .dt-received { width: 100%; display: grid; gap: .3rem; align-self: stretch; }
    .dt-item { display: grid; grid-template-columns: 5.6rem minmax(0,1fr); gap: .5rem; align-items: start; padding: .35rem .45rem; border-radius: 6px; background: rgba(0,0,0,.3); border: 1px solid var(--line-soft); animation: dt-in 260ms var(--ease-out) both; }
    @keyframes dt-in { from { opacity: 0; transform: translateY(4px); } }
    .dt-item .badge { justify-content: center; }
    .dt-item pre { margin: 0; font-family: var(--font-mono); font-size: .58rem; line-height: 1.45; color: var(--dim); white-space: pre-wrap; overflow-wrap: anywhere; max-height: 4.2rem; overflow: auto; }

    .dt-empty { color: var(--faint); font-size: .75rem; font-style: italic; }
  `;

  /* ---------- settings -------------------------------------------------- */

  controls() {
    return `
      <div class="field">
        <div class="field-head"><span class="field-label">${esc(this.s("settingsPayload"))}</span></div>
        <div class="stack">
          ${["html", "plain", "uri", "json"]
            .map(
              (key) => `<label class="check">
                <input type="checkbox" data-bind="${key}">
                <span>${key === "html" ? "text/html" : key === "plain" ? "text/plain" : key === "uri" ? "text/uri-list" : "application/json"}</span>
              </label>`
            )
            .join("")}
        </div>
      </div>
      ${this.text({ key: "url", label: this.s("settingsUrl"), placeholder: "https://…" })}
      ${this.select({
        key: "accept",
        label: this.s("settingsAccept"),
        options: [
          { value: "any", label: this.s("any") },
          { value: "html", label: this.s("htmlOnly") },
          { value: "plain", label: this.s("plainOnly") },
          { value: "json", label: this.s("jsonOnly") },
        ],
      })}
      ${this.toggle({ key: "dragImage", label: this.s("settingsDragImage"), hint: this.s("hintDragImage") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return `${this.s("note")}${probe.dataTransfer() ? "" : ` ${this.s("noApi")}`}`;
  }

  /* ---------- stage ----------------------------------------------------- */

  stage() {
    const rows = this.s("rows");
    const sum = AMOUNTS.reduce((a, b) => a + b, 0);
    return `<div class="dt-grid">
      <div class="dt-pane">
        <div class="dt-pane-head">
          <span class="mono-label">${esc(this.s("source"))}</span>
          <span class="badge" data-tone="accent">${esc(this.s("drag"))}</span>
        </div>
        <table class="dt-table" draggable="true" data-table aria-label="${esc(this.s("source"))}">
          <thead><tr><th>${esc(this.s("item"))}</th><th>${esc(this.s("amount"))}</th></tr></thead>
          <tbody>
            ${rows.map((r, i) => `<tr><td>${esc(r)}</td><td>${AMOUNTS[i].toLocaleString(this.lang)}</td></tr>`).join("")}
            <tr class="dt-total"><td>${esc(this.s("total"))}</td><td>${sum.toLocaleString(this.lang)}</td></tr>
          </tbody>
        </table>
        <div class="dt-chips" data-chips></div>
      </div>

      <div class="dt-pane">
        <div class="dt-pane-head">
          <span class="mono-label">${esc(this.s("received"))}</span>
          <span class="badge" data-count>0</span>
        </div>
        <div class="dt-drop" data-drop>
          <div class="dt-drop-inner">
            <svg class="dt-drop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round"/>
            </svg>
            <strong>${esc(this.s("dropHere"))}</strong>
            <span class="field-hint">${esc(this.s("dropHint"))}</span>
          </div>
        </div>
        <div class="row" style="margin-top:.55rem">
          <button class="btn accent tiny" type="button" data-action="simulate">${esc(this.s("simulate"))}</button>
          <button class="btn tiny" type="button" data-action="copyhtml">${esc(this.s("copyTable"))}</button>
        </div>
      </div>
    </div>
    <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    const table = this.$("[data-table]");
    const drop = this.$("[data-drop]");

    table.addEventListener("dragstart", (e) => {
      this.fill(e.dataTransfer);
      if (this.state.dragImage) {
        e.dataTransfer.setDragImage(this.dragImage(), 12, 12);
      }
      this.setStatus(this.s("dragging"), "info");
    });
    table.addEventListener("dragend", () => this.syncStatus());

    ["dragenter", "dragover"].forEach((type) =>
      drop.addEventListener(type, (e) => {
        e.preventDefault();
        drop.dataset.over = "true";
      })
    );
    ["dragleave", "dragend"].forEach((type) =>
      drop.addEventListener(type, () => drop.removeAttribute("data-over"))
    );
    drop.addEventListener("drop", (e) => {
      e.preventDefault();
      drop.removeAttribute("data-over");
      this.receive(e.dataTransfer);
    });

    this.$('[data-action="simulate"]').addEventListener("click", () => {
      const dt = new DataTransfer();
      this.fill(dt);
      try {
        drop.dispatchEvent(
          new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: dt })
        );
      } catch {
        this.receive(dt);
      }
    });

    this.$('[data-action="copyhtml"]').addEventListener("click", async () => {
      const tableEl = this.$("[data-table]");
      if (!window.ClipboardItem || !navigator.clipboard?.write) {
        this.toast(this.s("copyUnsupported"));
        return;
      }
      try {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([tableEl.outerHTML], { type: "text/html" }),
            "text/plain": new Blob([tableEl.innerText], { type: "text/plain" }),
          }),
        ]);
        this.toast(this.s("copied"));
      } catch {
        this.toast(this.s("copyFail"));
      }
    });
  }

  /* ---------- behaviour -------------------------------------------------- */

  fill(dt) {
    const table = this.$("[data-table]");
    const rows = this.s("rows");
    if (this.state.html) dt.setData("text/html", table.outerHTML);
    if (this.state.plain) dt.setData("text/plain", table.innerText);
    if (this.state.uri) dt.setData("text/uri-list", this.state.url);
    if (this.state.json) {
      dt.setData(
        "application/json",
        JSON.stringify(rows.map((name, i) => ({ item: name, amount: AMOUNTS[i] })))
      );
    }
    dt.effectAllowed = "copy";
  }

  dragImage() {
    const canvas = document.createElement("canvas");
    canvas.width = 220;
    canvas.height = 84;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#c9ff4a";
    ctx.fillRect(0, 0, 220, 84);
    ctx.fillStyle = "#0a0c0f";
    ctx.font = "600 15px ui-monospace, monospace";
    ctx.fillText("Q3 · 8 990", 14, 34);
    ctx.font = "11px ui-monospace, monospace";
    ctx.fillText("text/html · text/plain", 14, 58);
    const img = new Image();
    img.src = canvas.toDataURL();
    return img;
  }

  receive(dt) {
    if (!dt) return;
    const items = [];
    for (const item of dt.items || []) {
      if (item.kind !== "string") continue;
      let value = "";
      try {
        item.getAsString((v) => {
          value = v;
        });
      } catch {
        value = "";
      }
      if (!value) {
        try {
          value = dt.getData(item.type);
        } catch {
          value = "";
        }
      }
      items.push({ type: item.type, data: value, kind: item.kind });
    }
    if (!items.length && dt.types) {
      [...dt.types].forEach((type) => {
        items.push({
          type,
          data: type === "Files" ? "[binary file]" : dt.getData(type),
          kind: type === "Files" ? "file" : "string",
        });
      });
    }
    this.paintReceived(items);
  }

  paintReceived(items) {
    const drop = this.$("[data-drop]");
    const accepted = items.filter((it) => this.accepts(it.type));
    const count = this.$("[data-count]");
    count.textContent = String(accepted.length);

    if (!accepted.length) {
      drop.innerHTML = `<div class="dt-drop-inner">
        <svg class="dt-drop-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M12 3v12m0 0 4-4m-4 4-4-4" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round"/>
        </svg>
        <strong>${esc(this.s("dropHere"))}</strong>
        <span class="field-hint">${esc(
          items.length
            ? `${items.length} items dropped, none matched the filter`
            : this.s("dropHint")
        )}</span>
      </div>`;
      this.setStatus(this.s("nothing"), "warn");
      return;
    }

    drop.innerHTML = `<div class="dt-received">${accepted
      .map((it) => {
        const preview = it.type === "text/html" ? htmlToText(it.data) : it.data;
        return `<div class="dt-item">
          <span class="badge" data-tone="accent">${esc(it.type)}</span>
          <pre>${esc(preview.slice(0, 220))}${preview.length > 220 ? "…" : ""}</pre>
        </div>`;
      })
      .join("")}</div>`;

    const log = this.$("[data-log]");
    this.logLine(log, `drop → ${accepted.map((i) => i.type).join(", ")}`, "ok");
    this.setStatus(this.s("got", { n: accepted.length }), "ok");
  }

  accepts(type) {
    if (this.state.accept === "any") return true;
    if (this.state.accept === "html") return type === "text/html";
    if (this.state.accept === "plain") return type === "text/plain";
    if (this.state.accept === "json") return type === "application/json";
    return true;
  }

  update() {
    const chips = this.$("[data-chips]");
    if (chips) {
      chips.innerHTML = ["text/html", "text/plain", "text/uri-list", "application/json"]
        .map((type) => {
          const on =
            (type === "text/html" && this.state.html) ||
            (type === "text/plain" && this.state.plain) ||
            (type === "text/uri-list" && this.state.uri) ||
            (type === "application/json" && this.state.json);
          return `<span class="dt-chip" data-on="${on}">${type}</span>`;
        })
        .join("");
    }
    this.syncStatus();
  }

  syncStatus() {
    const n = [this.state.html, this.state.plain, this.state.uri, this.state.json].filter(Boolean).length;
    this.setStatus(this.s("payloadState", { n }), n ? "info" : "warn");
  }

  /* ---------- live code -------------------------------------------------- */

  code() {
    const out = [];
    out.push("const table = document.querySelector('table');", "");
    out.push("table.addEventListener('dragstart', (e) => {");
    if (this.state.html) out.push("  // the receiver can pick this up as rich content");
    if (this.state.html) out.push("  e.dataTransfer.items.add(table.outerHTML, 'text/html');");
    if (this.state.plain) out.push("  e.dataTransfer.items.add(table.innerText, 'text/plain');");
    if (this.state.uri) out.push(`  e.dataTransfer.items.add('${this.state.url}', 'text/uri-list');`);
    if (this.state.json) out.push("  e.dataTransfer.items.add(JSON.stringify(rows), 'application/json');");
    if (this.state.dragImage) {
      out.push("", "  const dragImage = new Image();", "  dragImage.src = '/drag-card.png';");
      out.push("  e.dataTransfer.setDragImage(dragImage, 12, 12);");
    }
    out.push("});", "");
    out.push("dropZone.addEventListener('drop', (e) => {", "  e.preventDefault();");
    out.push("  for (const item of e.dataTransfer.items) {", "    if (item.kind !== 'string') continue;");
    if (this.state.accept === "html") out.push("    if (item.type !== 'text/html') continue;");
    if (this.state.accept === "plain") out.push("    if (item.type !== 'text/plain') continue;");
    if (this.state.accept === "json") out.push("    if (item.type !== 'application/json') continue;");
    out.push("    item.getAsString((data) => handle(item.type, data));", "  }", "});", "");
    out.push("// Clipboard write (several items at once: Safari only)");
    out.push("await navigator.clipboard.write([");
    out.push("  new ClipboardItem({ 'text/html': table.outerHTML })");
    out.push("]);");
    return out.join("\n");
  }
}

function htmlToText(html) {
  try {
    return new DOMParser().parseFromString(html, "text/html").body.innerText || html;
  } catch {
    return html;
  }
}

customElements.define("mww-data-transfer", DataTransferDemo);
export const tag = "mww-data-transfer";

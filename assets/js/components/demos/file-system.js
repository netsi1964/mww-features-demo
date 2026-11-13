/* ==========================================================================
   <mww-file-system> — File System Access
   Open a real file, edit it, write it back. Falls back to an <input type=file>.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Open file → edit → save",
    accept: "File types",
    text: "text",
    markdown: "markdown",
    json: "json",
    open: "Open a file",
    save: "Save",
    saveAs: "Save as…",
    name: "No file open",
    placeholder: "Open a file and its contents appear here.",
    permission: "permission",
    granted: "granted",
    prompt: "ask",
    denied: "denied",
    unknown: "not asked",
    opened: "opened {name} ({size})",
    saved: "wrote {size} back to {name}",
    savedAs: "saved as {name}",
    cancelled: "The picker was dismissed.",
    deniedWrite: "Write permission was refused.",
    unsupported: "showOpenFilePicker() is missing — using a plain file input and a download instead.",
    fallbackSave: "Download started instead of writing back.",
    note: "The handle is the interesting part: it points at the file on disk, so saving is a write, not an upload. In Chromium the permission can survive a reload; elsewhere you get the classic input and download.",
    handle: "handle",
    size: "size",
    modified: "modified",
  },
  da: {
    stage: "Åbn fil → redigér → gem",
    accept: "Filtype",
    text: "tekst",
    markdown: "markdown",
    json: "json",
    open: "Åbn en fil",
    save: "Gem",
    saveAs: "Gem som…",
    name: "Ingen fil åben",
    placeholder: "Åbn en fil, så vises indholdet her.",
    permission: "tilladelse",
    granted: "givet",
    prompt: "spørg",
    denied: "afvist",
    unknown: "ikke spurgt",
    opened: "åbnede {name} ({size})",
    saved: "skrev {size} tilbage til {name}",
    savedAs: "gemte som {name}",
    cancelled: "Vælgeren blev lukket.",
    deniedWrite: "Skrivetilladelse blev afvist.",
    unsupported: "showOpenFilePicker() mangler — bruger et almindeligt fil-input og download i stedet.",
    fallbackSave: "Download startede i stedet for at skrive tilbage.",
    note: "Håndtaget er det interessante: det peger på filen på disken, så gem er en skrivning, ikke en upload. I Chromium kan tilladelsen overleve en genindlæsning; andre steder får du det klassiske input og download.",
    handle: "håndtag",
    size: "størrelse",
    modified: "ændret",
  },
  es: {
    stage: "Abrir → editar → guardar",
    accept: "Tipos de archivo",
    text: "texto",
    markdown: "markdown",
    json: "json",
    open: "Abrir un archivo",
    save: "Guardar",
    saveAs: "Guardar como…",
    name: "Ningún archivo abierto",
    placeholder: "Abre un archivo y su contenido aparecerá aquí.",
    permission: "permiso",
    granted: "concedido",
    prompt: "preguntar",
    denied: "denegado",
    unknown: "sin preguntar",
    opened: "abierto {name} ({size})",
    saved: "escritos {size} en {name}",
    savedAs: "guardado como {name}",
    cancelled: "Se cerró el selector.",
    deniedWrite: "Se rechazó el permiso de escritura.",
    unsupported: "Falta showOpenFilePicker(): se usa un input normal y una descarga.",
    fallbackSave: "Se inició una descarga en vez de escribir.",
    note: "El handle es lo interesante: apunta al archivo en disco, así que guardar es una escritura, no una subida. En Chromium el permiso puede sobrevivir a una recarga; en otros navegadores tienes el input clásico y la descarga.",
    handle: "handle",
    size: "tamaño",
    modified: "modificado",
  },
  ch: {
    stage: "打开 → 编辑 → 保存",
    accept: "文件类型",
    text: "文本",
    markdown: "markdown",
    json: "json",
    open: "打开文件",
    save: "保存",
    saveAs: "另存为…",
    name: "没有打开文件",
    placeholder: "打开文件后，内容会显示在这里。",
    permission: "权限",
    granted: "已授予",
    prompt: "询问",
    denied: "已拒绝",
    unknown: "未询问",
    opened: "已打开 {name}（{size}）",
    saved: "已把 {size} 写回 {name}",
    savedAs: "已另存为 {name}",
    cancelled: "选择器被关闭了。",
    deniedWrite: "写入权限被拒绝。",
    unsupported: "缺少 showOpenFilePicker()——改用普通文件输入和下载。",
    fallbackSave: "改为开始下载。",
    note: "关键是那个句柄：它指向磁盘上的文件，所以保存是写入而不是上传。在 Chromium 里权限可以跨刷新保留；其他浏览器还是传统 input 加下载。",
    handle: "句柄",
    size: "大小",
    modified: "修改时间",
  },
};

const TYPES = {
  text: [{ description: "Text", accept: { "text/plain": [".txt", ".md"] } }],
  markdown: [{ description: "Markdown", accept: { "text/markdown": [".md", ".markdown"] } }],
  json: [{ description: "JSON", accept: { "application/json": [".json"] } }],
};

const fmtSize = (bytes) =>
  bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;

export class FileSystemDemo extends DemoElement {
  static demo = "fileSystem";
  static prefix = "fs";
  static defaults = { accept: "text" };
  static strings = STR;

  static css = `
    .fs-stage { display: grid; gap: .6rem; }
    .fs-bar { display: flex; flex-wrap: wrap; gap: .35rem; align-items: center; }
    .fs-name { margin-left: auto; font-family: var(--font-mono); font-size: .6rem; color: var(--dim); }
    .fs-name[data-empty="true"] { color: var(--faint); font-style: italic; }
    .fs-editor { width: 100%; min-height: 9rem; resize: vertical; padding: .6rem .7rem; border: 1px solid var(--line); border-radius: var(--r-2); background: #07080a; color: var(--text); font-family: var(--font-mono); font-size: .7rem; line-height: 1.6; }
    .fs-editor:focus { outline: 2px solid var(--accent); outline-offset: 2px; }
    .fs-meta { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .4rem; }
    .fs-cell { border: 1px solid var(--line-soft); border-radius: var(--r-1); background: var(--well); padding: .4rem .5rem; }
    .fs-cell dt { margin: 0 0 .15rem; font-family: var(--font-mono); font-size: .52rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }
    .fs-cell dd { margin: 0; font-family: var(--font-mono); font-size: .62rem; color: var(--text); overflow-wrap: anywhere; }
  `;

  controls() {
    return this.select({
      key: "accept",
      label: this.s("accept"),
      options: [
        { value: "text", label: this.s("text") },
        { value: "markdown", label: this.s("markdown") },
        { value: "json", label: this.s("json") },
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
    return `<div class="fs-stage">
      <div class="fs-bar">
        <button class="btn accent tiny" type="button" data-action="open">${esc(this.s("open"))}</button>
        <button class="btn tiny" type="button" data-action="save">${esc(this.s("save"))}</button>
        <button class="btn ghost tiny" type="button" data-action="saveas">${esc(this.s("saveAs"))}</button>
        <span class="fs-name" data-name data-empty="true">${esc(this.s("name"))}</span>
      </div>
      <textarea class="fs-editor" data-editor placeholder="${esc(this.s("placeholder"))}" spellcheck="false" aria-label="${esc(this.s("stage"))}"></textarea>
      <div class="fs-meta">
        <div class="fs-cell"><dt>${esc(this.s("handle"))}</dt><dd data-handle>—</dd></div>
        <div class="fs-cell"><dt>${esc(this.s("size"))}</dt><dd data-size>—</dd></div>
        <div class="fs-cell"><dt>${esc(this.s("permission"))}</dt><dd data-perm>${esc(this.s("unknown"))}</dd></div>
      </div>
      <input type="file" hidden data-file>
      <div class="log" data-log role="log"></div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="open"]').addEventListener("click", () => this.open());
    this.$('[data-action="save"]').addEventListener("click", () => this.save(false));
    this.$('[data-action="saveas"]').addEventListener("click", () => this.save(true));
    this.$("[data-file]").addEventListener("change", async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      this.setName(file.name);
      this.$("[data-editor]").value = await file.text();
      this.$("[data-size]").textContent = fmtSize(file.size);
      this.setStatus("fallback", "warn");
    });
    this.setStatus(
      probe.fileSystem() ? "File System Access" : this.s("unsupported"),
      probe.fileSystem() ? "ok" : "warn"
    );
    if (!probe.fileSystem()) {
      this.logLine(this.$("[data-log]"), this.s("unsupported"), "warn");
    }
  }

  setName(name) {
    const el = this.$("[data-name]");
    el.textContent = name;
    el.dataset.empty = "false";
    this.$("[data-handle]").textContent = name;
  }

  acceptType() {
    return TYPES[this.state.accept] || TYPES.text;
  }

  async open() {
    if (!probe.fileSystem()) {
      this.$("[data-file]").click();
      return;
    }
    try {
      const [handle] = await window.showOpenFilePicker({
        types: this.acceptType(),
        multiple: false,
      });
      this._handle = handle;
      const file = await handle.getFile();
      this.setName(file.name);
      this.$("[data-editor]").value = await file.text();
      this.$("[data-size]").textContent = fmtSize(file.size);
      const perm = await handle.queryPermission({ mode: "readwrite" });
      this.$("[data-perm]").textContent = this.s(perm) || perm;
      this.logLine(this.$("[data-log]"), this.s("opened", { name: file.name, size: fmtSize(file.size) }), "ok");
      this.setStatus(`readwrite · ${this.s(perm) || perm}`, perm === "granted" ? "ok" : "info");
    } catch (error) {
      if (error.name !== "AbortError") {
        this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
      } else {
        this.logLine(this.$("[data-log]"), this.s("cancelled"), "info");
      }
    }
  }

  async save(asNew) {
    const text = this.$("[data-editor]").value;
    if (!probe.fileSystem()) {
      const blob = new Blob([text], { type: "text/plain" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = this.$("[data-name]").textContent || "note.txt";
      link.click();
      URL.revokeObjectURL(link.href);
      this.logLine(this.$("[data-log]"), this.s("fallbackSave"), "info");
      return;
    }
    try {
      let handle = this._handle;
      if (asNew || !handle) {
        [handle] = await window.showSaveFilePicker({ suggestedName: "note.txt" });
        this._handle = handle;
      }
      let perm = await handle.queryPermission({ mode: "readwrite" });
      this.$("[data-perm]").textContent = this.s(perm) || perm;
      if (perm !== "granted") {
        perm = await handle.requestPermission({ mode: "readwrite" });
        this.$("[data-perm]").textContent = this.s(perm) || perm;
      }
      if (perm !== "granted") {
        this.logLine(this.$("[data-log]"), this.s("deniedWrite"), "bad");
        return;
      }
      const writable = await handle.createWritable();
      await writable.write(text);
      await writable.close();
      this.setName(handle.name);
      this.$("[data-size]").textContent = fmtSize(new Blob([text]).size);
      this.logLine(
        this.$("[data-log]"),
        asNew
          ? this.s("savedAs", { name: handle.name })
          : this.s("saved", { name: handle.name, size: fmtSize(new Blob([text]).size) }),
        "ok"
      );
    } catch (error) {
      if (error.name !== "AbortError") {
        this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
      } else {
        this.logLine(this.$("[data-log]"), this.s("cancelled"), "info");
      }
    }
  }

  code() {
    return `// 1. a handle, not a copy
const [handle] = await showOpenFilePicker({
  types: [{ description: 'Text', accept: { 'text/plain': ['.txt', '.md'] } }],
});

// 2. read it
const file = await handle.getFile();
const text = await file.text();

// 3. write back to the same file
const permission = await handle.queryPermission({ mode: 'readwrite' });
if (permission !== 'granted') {
  await handle.requestPermission({ mode: 'readwrite' }); // needs a gesture
}
const writable = await handle.createWritable();
await writable.write(text.toUpperCase());
await writable.close();

// 4. keep the handle for next time (IndexedDB, not localStorage)
//    the permission may survive a reload in Chromium`;
  }
}

customElements.define("mww-file-system", FileSystemDemo);
export const tag = "mww-file-system";

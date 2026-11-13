/* ==========================================================================
   <mww-file-handling> — file_handlers + launchQueue
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Operating system → your app",
    ext: "File type",
    open: "Open with Acme",
    content: "What the app received",
    empty: "No file opened yet.",
    received: "launch → {name}",
    consumer: "launchQueue consumer registered",
    unsupported: "launchQueue is not available — the launch is simulated.",
    note: "On desktop the OS hands the file to the installed PWA. The page gets a handle through launchQueue, not through an upload input.",
    manifest: "manifest.json",
    name: "notes",
    hint: "The button fakes the OS launch; the consumer code below is the real thing.",
  },
  da: {
    stage: "Styresystem → din app",
    ext: "Filtype",
    open: "Åbn med Acme",
    content: "Hvad appen modtog",
    empty: "Ingen fil åbnet endnu.",
    received: "launch → {name}",
    consumer: "launchQueue-consumer registreret",
    unsupported: "launchQueue findes ikke — launchet simuleres.",
    note: "På desktop giver styresystemet filen til den installerede PWA. Siden får et håndtag gennem launchQueue, ikke gennem et upload-felt.",
    manifest: "manifest.json",
    name: "noter",
    hint: "Knappen efterligner OS-launchet; consumer-koden nedenfor er den rigtige.",
  },
  es: {
    stage: "Sistema operativo → tu app",
    ext: "Tipo de archivo",
    open: "Abrir con Acme",
    content: "Lo que recibió la app",
    empty: "Todavía no se abrió ningún archivo.",
    received: "launch → {name}",
    consumer: "consumidor de launchQueue registrado",
    unsupported: "launchQueue no está disponible: el lanzamiento se simula.",
    note: "En escritorio el sistema entrega el archivo a la PWA instalada. La página recibe un handle por launchQueue, no por un input de subida.",
    manifest: "manifest.json",
    name: "notas",
    hint: "El botón imita el lanzamiento del sistema; el código de abajo es el real.",
  },
  ch: {
    stage: "操作系统 → 你的应用",
    ext: "文件类型",
    open: "用 Acme 打开",
    content: "应用收到了什么",
    empty: "还没有打开文件。",
    received: "launch → {name}",
    consumer: "已注册 launchQueue 消费者",
    unsupported: "没有 launchQueue——启动为模拟。",
    note: "在桌面端，系统把文件交给已安装的 PWA。页面通过 launchQueue 拿到句柄，而不是上传输入框。",
    manifest: "manifest.json",
    name: "笔记",
    hint: "按钮模拟系统启动；下面的消费者代码是真的。",
  },
};

const FILES = {
  md: { name: "notes.md", body: "# Notes\n\n- tide at 17:40\n- bring the long lens\n" },
  txt: { name: "todo.txt", body: "tide 17:40\nlong lens\npier\n" },
  json: { name: "report.json", body: '{\n  "q3": "ahead",\n  "delta": 0.12\n}\n' },
};

export class FileHandlingDemo extends DemoElement {
  static demo = "fileHandling";
  static prefix = "fh";
  static defaults = { ext: "md" };
  static strings = STR;

  static css = `
    .fh-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .fh-grid { grid-template-columns: minmax(0,1fr) minmax(0,.9fr); } }
    .fh-file { display: flex; align-items: center; gap: .5rem; padding: .55rem .6rem; border: 1px solid var(--line); border-radius: var(--r-2); background: var(--panel-a); }
    .fh-ico { width: 32px; height: 32px; border-radius: 8px; background: rgba(201,255,74,.12); color: var(--accent); display: grid; place-items: center; font-family: var(--font-mono); font-size: .55rem; border: 1px solid rgba(201,255,74,.25); }
    .fh-file strong { display: block; font-size: .78rem; }
    .fh-file span { font-family: var(--font-mono); font-size: .54rem; color: var(--faint); }
    .fh-content { margin: 0; padding: .55rem .6rem; min-height: 5rem; border: 1px solid var(--line-soft); border-radius: var(--r-1); background: #07080a; color: var(--dim); font-family: var(--font-mono); font-size: .62rem; line-height: 1.55; white-space: pre-wrap; overflow: auto; }
  `;

  controls() {
    return this.select({
      key: "ext",
      label: this.s("ext"),
      options: [
        { value: "md", label: ".md" },
        { value: "txt", label: ".txt" },
        { value: "json", label: ".json" },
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
    return `<div class="fh-grid">
      <div class="stack">
        <div class="fh-file">
          <span class="fh-ico">MD</span>
          <div><strong data-name>notes.md</strong><span>${esc(this.s("hint"))}</span></div>
          <button class="btn accent tiny" type="button" data-action="open" style="margin-left:auto">${esc(this.s("open"))}</button>
        </div>
        <span class="mono-label">${esc(this.s("content"))}</span>
        <pre class="fh-content" data-content>${esc(this.s("empty"))}</pre>
      </div>
      <div class="stack">
        <span class="badge" data-support></span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    const supported = "launchQueue" in window;
    this.$("[data-support]").textContent = supported ? this.s("consumer") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = supported ? "ok" : "warn";
    this.setStatus(supported ? "launchQueue" : this.s("unsupported"), supported ? "ok" : "warn");

    if (supported && window.launchQueue?.setConsumer) {
      try {
        window.launchQueue.setConsumer(async (params) => {
          if (!params.files?.length) return;
          const file = await params.files[0].getFile();
          this.show(file.name, await file.text());
        });
        this.logLine(this.$("[data-log]"), "launchQueue.setConsumer(...)", "ok");
      } catch {
        /* not launched by the OS */
      }
    }

    this.$('[data-action="open"]').addEventListener("click", () => this.simulate());
    this.paint();
  }

  simulate() {
    const spec = FILES[this.state.ext] || FILES.md;
    const file = new File([spec.body], spec.name, { type: "text/plain" });
    this.show(file.name, spec.body);
    this.logLine(this.$("[data-log]"), this.s("received", { name: file.name }), "ok");
    this.logLine(this.$("[data-log]"), "fileHandle.getFile() → FileSystemFileHandle", "info");
  }

  show(name, text) {
    this.$("[data-name]").textContent = name;
    this.$("[data-content]").textContent = text;
  }

  paint() {
    const spec = FILES[this.state.ext] || FILES.md;
    const ico = this.$(".fh-ico");
    if (ico) ico.textContent = spec.name.split(".").pop().toUpperCase();
    this.setStatus(this.state.ext, "info");
  }

  update() {
    const spec = FILES[this.state.ext] || FILES.md;
    const ico = this.$(".fh-ico");
    if (ico) ico.textContent = spec.name.split(".").pop().toUpperCase();
    this.show(spec.name, this.s("empty"));
    this.paint();
  }

  code() {
    return `/* manifest.json */
{
  "file_handlers": [
    {
      "action": "/open",
      "accept": { "text/markdown": [".md"], "text/plain": [".txt"] }
    }
  ],
  "launch_handler": { "client_mode": "focus-existing" }
}

/* the page receives the file the user opened */
launchQueue.setConsumer(async (launchParams) => {
  for (const handle of launchParams.files) {
    const file = await handle.getFile();
    document.body.append(Object.assign(document.createElement('pre'), {
      textContent: await file.text(),
    }));
  }
});`;
  }
}

customElements.define("mww-file-handling", FileHandlingDemo);
export const tag = "mww-file-handling";

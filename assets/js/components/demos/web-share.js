/* ==========================================================================
   <mww-web-share> — navigator.share() and canShare()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Payload → share sheet",
    title: "Title",
    text: "Text",
    url: "URL",
    files: "Attach a file",
    share: "Share",
    sheet: "Share sheet",
    copied: "Copied to the clipboard instead",
    shared: "shared",
    aborted: "the user cancelled",
    unsupported: "navigator.share() is not available here",
    note: "The sheet belongs to the OS. The page only hands over a title, text, URL and optionally files, and hears whether it was shared.",
    hint: "canShare() is the feature check — files need it, title and URL usually do not.",
    canShare: "canShare()",
    file: "notes.txt",
    fileBody: "Field notes from the harbour.",
  },
  da: {
    stage: "Payload → delingsmenu",
    title: "Titel",
    text: "Tekst",
    url: "URL",
    files: "Vedhæft en fil",
    share: "Del",
    sheet: "Delingsmenu",
    copied: "Kopieret til udklipsholderen i stedet",
    shared: "delt",
    aborted: "brugeren fortrykte",
    unsupported: "navigator.share() findes ikke her",
    note: "Menuen tilhører styresystemet. Siden giver kun titel, tekst, URL og eventuelt filer og hører, om det blev delt.",
    hint: "canShare() er feature-tjekket — filer kræver det, titel og URL gør som regel ikke.",
    canShare: "canShare()",
    file: "noter.txt",
    fileBody: "Feltnoter fra havnen.",
  },
  es: {
    stage: "Payload → hoja de compartir",
    title: "Título",
    text: "Texto",
    url: "URL",
    files: "Adjuntar un archivo",
    share: "Compartir",
    sheet: "Hoja de compartir",
    copied: "Copiado al portapapeles en su lugar",
    shared: "compartido",
    aborted: "el usuario canceló",
    unsupported: "navigator.share() no está disponible aquí",
    note: "La hoja pertenece al sistema. La página solo entrega título, texto, URL y opcionalmente archivos, y sabe si se compartió.",
    hint: "canShare() es la comprobación: los archivos la necesitan, el título y la URL normalmente no.",
    canShare: "canShare()",
    file: "notas.txt",
    fileBody: "Notas de campo del puerto.",
  },
  ch: {
    stage: "负载 → 分享面板",
    title: "标题",
    text: "文本",
    url: "URL",
    files: "附带文件",
    share: "分享",
    sheet: "分享面板",
    copied: "已改为复制到剪贴板",
    shared: "已分享",
    aborted: "用户取消了",
    unsupported: "这里没有 navigator.share()",
    note: "面板属于操作系统。页面只交出标题、文本、URL，可选地交出文件，并得知是否分享成功。",
    hint: "canShare() 是特性检测——文件需要它，标题和 URL 通常不需要。",
    canShare: "canShare()",
    file: "notes.txt",
    fileBody: "来自港口的田野笔记。",
  },
};

export class WebShareDemo extends DemoElement {
  static demo = "webShare";
  static prefix = "ws";
  static defaults = {
    title: "Feature Lab",
    text: "32 features from the modern web",
    url: "https://netsi1964.github.io/mww-features-demo/",
  };
  static strings = STR;

  static css = `
    .ws-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .ws-grid { grid-template-columns: minmax(0,1fr) minmax(0,.8fr); } }
    .ws-sheet { border: 1px solid var(--line); border-radius: var(--r-3); background: var(--elev-2); padding: .7rem; display: grid; gap: .6rem; }
    .ws-handle { width: 34px; height: 4px; border-radius: 2px; background: var(--line-bright); margin: 0 auto; }
    .ws-apps { display: grid; grid-template-columns: repeat(4, 1fr); gap: .5rem; }
    .ws-app { display: grid; justify-items: center; gap: .25rem; font-size: .5rem; color: var(--faint); }
    .ws-app i { width: 34px; height: 34px; border-radius: 9px; background: rgba(255,255,255,.06); border: 1px solid var(--line); display: block; }
    .ws-app:nth-child(2) i { background: rgba(201,255,74,.14); border-color: rgba(201,255,74,.3); }
    .ws-app:nth-child(3) i { background: rgba(166,143,255,.14); border-color: rgba(166,143,255,.3); }
    .ws-preview { border: 1px solid var(--line-soft); border-radius: 10px; background: rgba(0,0,0,.22); padding: .5rem .6rem; }
    .ws-preview strong { display: block; font-size: .74rem; }
    .ws-preview p { margin: .15rem 0 0; font-size: .65rem; color: var(--dim); line-height: 1.45; }
    .ws-preview code { font-family: var(--font-mono); font-size: .55rem; color: var(--accent); }
  `;

  controls() {
    return `
      ${this.text({ key: "title", label: this.s("title") })}
      ${this.text({ key: "text", label: this.s("text") })}
      ${this.text({ key: "url", label: this.s("url") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="ws-grid">
      <div class="stack">
        <span class="mono-label">${esc(this.s("sheet"))}</span>
        <div class="ws-sheet">
          <span class="ws-handle"></span>
          <div class="ws-preview">
            <strong data-p-title></strong>
            <p data-p-text></p>
            <code data-p-url></code>
          </div>
          <div class="ws-apps">
            <div class="ws-app"><i></i>Mail</div>
            <div class="ws-app"><i></i>Messages</div>
            <div class="ws-app"><i></i>Notes</div>
            <div class="ws-app"><i></i>Copy</div>
          </div>
        </div>
      </div>
      <div class="stack">
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="share">${esc(this.s("share"))}</button>
          <span class="badge" data-support></span>
        </div>
        <span class="field-hint">${esc(this.s("hint"))}</span>
        <div class="box">
          <h4 class="box-title">${esc(this.s("canShare"))}</h4>
          <div class="log" data-checks style="max-height:none"></div>
        </div>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="share"]').addEventListener("click", () => this.share());
    this.$("[data-support]").textContent = typeof navigator.share === "function" ? "navigator.share" : this.s("unsupported");
    this.$("[data-support]").dataset.tone = typeof navigator.share === "function" ? "ok" : "warn";
    this.paint();
  }

  payload() {
    const data = { title: this.state.title, text: this.state.text, url: this.state.url };
    return data;
  }

  paint() {
    const p = this.payload();
    this.$("[data-p-title]").textContent = p.title;
    this.$("[data-p-text]").textContent = p.text;
    this.$("[data-p-url]").textContent = p.url;

    const checks = this.$("[data-checks]");
    checks.innerHTML = "";
    if (typeof navigator.canShare === "function") {
      const plain = navigator.canShare({ title: p.title, text: p.text, url: p.url });
      const file = new File([this.s("fileBody")], this.s("file"), { type: "text/plain" });
      const withFile = navigator.canShare({ files: [file] });
      this.logLine(checks, `canShare({title,text,url}) → ${plain}`, plain ? "ok" : "warn");
      this.logLine(checks, `canShare({files}) → ${withFile}`, withFile ? "ok" : "warn");
    } else {
      this.logLine(checks, "canShare() unavailable", "warn");
    }
    this.setStatus(typeof navigator.share === "function" ? "navigator.share" : this.s("unsupported"), typeof navigator.share === "function" ? "ok" : "warn");
  }

  async share() {
    if (typeof navigator.share !== "function") {
      this.toast(this.s("unsupported"));
      return;
    }
    try {
      await navigator.share(this.payload());
      this.logLine(this.$("[data-log]"), `navigator.share() → ${this.s("shared")}`, "ok");
      this.setStatus(this.s("shared"), "ok");
    } catch (error) {
      if (error.name === "AbortError") {
        this.logLine(this.$("[data-log]"), this.s("aborted"), "warn");
      } else {
        this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
        try {
          await navigator.clipboard.writeText(this.state.url);
          this.toast(this.s("copied"));
        } catch {
          /* ignore */
        }
      }
    }
  }

  update() {
    this.paint();
  }

  code() {
    return `const data = {
  title: ${JSON.stringify(this.state.title)},
  text: ${JSON.stringify(this.state.text)},
  url: ${JSON.stringify(this.state.url)},
};

if (navigator.canShare?.(data)) {
  try {
    await navigator.share(data);
  } catch (error) {
    if (error.name !== 'AbortError') fallbackToClipboard();
  }
}

/* files need their own check */
const file = new File([text], 'notes.txt', { type: 'text/plain' });
navigator.canShare({ files: [file] });`;
  }
}

customElements.define("mww-web-share", WebShareDemo);
export const tag = "mww-web-share";

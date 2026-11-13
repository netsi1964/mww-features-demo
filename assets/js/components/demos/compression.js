/* ==========================================================================
   <mww-compression> — CompressionStream / DecompressionStream
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, fmtBytes } from "../../util.js";

const STR = {
  en: {
    stage: "Text → compressed → back again",
    format: "Format",
    text: "Text to compress",
    compress: "Compress",
    decompress: "Decompress",
    original: "Original",
    compressed: "Compressed",
    ratio: "Saved",
    time: "Time",
    roundtrip: "Round-trip",
    idle: "Nothing compressed yet",
    ok: "identical after decompression",
    bad: "The round-trip did not match.",
    unsupported: "CompressionStream is missing in this browser.",
    note: "Compression and decompression happen locally, in a stream. Nothing is uploaded and no library is loaded.",
    bigger: "already smaller than the container",
  },
  da: {
    stage: "Tekst → komprimeret → tilbage",
    format: "Format",
    text: "Tekst der skal komprimeres",
    compress: "Komprimer",
    decompress: "Dekomprimer",
    original: "Original",
    compressed: "Komprimeret",
    ratio: "Sparet",
    time: "Tid",
    roundtrip: "Round-trip",
    idle: "Intet komprimeret endnu",
    ok: "identisk efter dekomprimering",
    bad: "Round-trippen matchede ikke.",
    unsupported: "CompressionStream mangler i denne browser.",
    note: "Komprimering og dekomprimering sker lokalt i et stream. Intet uploades, og intet bibliotek hentes.",
    bigger: "allerede mindre end containeren",
  },
  es: {
    stage: "Texto → comprimido → de vuelta",
    format: "Formato",
    text: "Texto a comprimir",
    compress: "Comprimir",
    decompress: "Descomprimir",
    original: "Original",
    compressed: "Comprimido",
    ratio: "Ahorro",
    time: "Tiempo",
    roundtrip: "Ida y vuelta",
    idle: "Todavía no hay nada comprimido",
    ok: "idéntico tras descomprimir",
    bad: "La ida y vuelta no coincide.",
    unsupported: "Falta CompressionStream en este navegador.",
    note: "La compresión ocurre en local, en un stream. No se sube nada ni se carga ninguna librería.",
    bigger: "ya es más pequeño que el contenedor",
  },
  ch: {
    stage: "文本 → 压缩 → 再解压",
    format: "格式",
    text: "要压缩的文本",
    compress: "压缩",
    decompress: "解压",
    original: "原始",
    compressed: "压缩后",
    ratio: "节省",
    time: "耗时",
    roundtrip: "往返",
    idle: "还没有压缩任何东西",
    ok: "解压后完全一致",
    bad: "往返结果不一致。",
    unsupported: "此浏览器缺少 CompressionStream。",
    note: "压缩和解压都在本地以流的方式完成。不上传，也不加载任何库。",
    bigger: "已经比容器还小",
  },
};

const SAMPLE =
  "Feature Lab is a static site about the modern web. It has no build step, no framework and no server. " +
  "Everything you see is HTML, CSS and JavaScript that the browser already knows how to run. " +
  "That makes the payload small, but it also makes caching, compression and storage worth measuring. " +
  "This paragraph is deliberately repetitive so gzip has something to chew on. Feature Lab, Feature Lab, Feature Lab.";

export class CompressionDemo extends DemoElement {
  static demo = "compression";
  static prefix = "cz";
  static defaults = { format: "gzip", text: SAMPLE };
  static strings = STR;

  static css = `
    .cz-grid { display: grid; gap: .6rem; }
    .cz-stats { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .4rem; }
    .cz-cell { border: 1px solid var(--line-soft); border-radius: var(--r-1); background: var(--well); padding: .4rem .5rem; }
    .cz-cell dt { margin: 0 0 .15rem; font-family: var(--font-mono); font-size: .52rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); }
    .cz-cell dd { margin: 0; font-family: var(--font-mono); font-size: .78rem; color: var(--text); font-variant-numeric: tabular-nums; }
    .cz-meter { margin-top: .2rem; }
    .cz-meter .meter { height: 8px; }
    .cz-meter .meter > i { background: linear-gradient(90deg, var(--cyan), var(--green)); width: var(--w, 0%); }
    .cz-round { padding: .45rem .55rem; border-radius: var(--r-1); border: 1px solid var(--line-soft); background: var(--well); font-size: .7rem; color: var(--faint); }
    .cz-round[data-state="ok"] { border-color: rgba(95,224,140,.3); background: rgba(95,224,140,.06); color: var(--green); }
    .cz-round[data-state="bad"] { border-color: rgba(255,125,125,.35); background: rgba(255,125,125,.07); color: var(--red); }
  `;

  controls() {
    return `
      ${this.select({
        key: "format",
        label: this.s("format"),
        options: ["gzip", "deflate", "deflate-raw"].map((v) => ({ value: v, label: v })),
      })}
      ${this.text({ key: "text", label: this.s("text") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="cz-grid">
      <div class="row">
        <button class="btn accent tiny" type="button" data-action="compress">${esc(this.s("compress"))}</button>
        <button class="btn tiny" type="button" data-action="decompress">${esc(this.s("decompress"))}</button>
      </div>
      <dl class="cz-stats">
        <div class="cz-cell"><dt>${esc(this.s("original"))}</dt><dd data-original>—</dd></div>
        <div class="cz-cell"><dt>${esc(this.s("compressed"))}</dt><dd data-compressed>—</dd></div>
        <div class="cz-cell"><dt>${esc(this.s("ratio"))}</dt><dd data-ratio>—</dd></div>
      </dl>
      <div class="cz-meter"><div class="meter"><i data-bar></i></div></div>
      <span class="mono-label" data-time>${esc(this.s("idle"))}</span>
      <div class="cz-round" data-round data-state="">${esc(this.s("idle"))}</div>
      <div class="log" data-log role="log"></div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="compress"]').addEventListener("click", () => this.compress());
    this.$('[data-action="decompress"]').addEventListener("click", () => this.decompress());
    this.setStatus(
      typeof CompressionStream === "function" ? "CompressionStream" : this.s("unsupported"),
      typeof CompressionStream === "function" ? "ok" : "bad"
    );
  }

  async compress() {
    const text = this.state.text || "";
    if (typeof CompressionStream !== "function") return;
    const started = performance.now();
    const input = new TextEncoder().encode(text);
    try {
      const stream = new Blob([input]).stream().pipeThrough(new CompressionStream(this.state.format));
      const buf = await new Response(stream).arrayBuffer();
      this._compressed = buf;
      const ms = Math.max(1, Math.round(performance.now() - started));
      const ratio = input.byteLength ? (1 - buf.byteLength / input.byteLength) * 100 : 0;
      this.$("[data-original]").textContent = fmtBytes(input.byteLength);
      this.$("[data-compressed]").textContent = fmtBytes(buf.byteLength);
      this.$("[data-ratio]").textContent = ratio > 0 ? `${ratio.toFixed(0)}%` : this.s("bigger");
      this.$("[data-bar]").style.setProperty("--w", `${Math.min(100, Math.max(4, (buf.byteLength / (input.byteLength || 1)) * 100))}%`);
      this.$("[data-time]").textContent = `${this.s("time")}: ${ms} ms`;
      this.$("[data-round]").dataset.state = "";
      this.$("[data-round]").textContent = this.s("idle");
      this.logLine(this.$("[data-log]"), `${this.state.format} · ${input.byteLength} → ${buf.byteLength} bytes`, "ok");
      this.setStatus(`${this.state.format} · ${ratio.toFixed(0)}%`, "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
    }
  }

  async decompress() {
    if (!this._compressed) return;
    try {
      const stream = new Blob([this._compressed]).stream().pipeThrough(new DecompressionStream(this.state.format));
      const buf = await new Response(stream).arrayBuffer();
      const text = new TextDecoder().decode(buf);
      const same = text === (this.state.text || "");
      const box = this.$("[data-round]");
      box.dataset.state = same ? "ok" : "bad";
      box.textContent = same ? this.s("ok") : this.s("bad");
      this.logLine(this.$("[data-log]"), `decompress → ${same ? "match" : "mismatch"}`, same ? "ok" : "bad");
    } catch (error) {
      const box = this.$("[data-round]");
      box.dataset.state = "bad";
      box.textContent = String(error.message || error);
    }
  }

  update() {
    if (this._compressed) {
      this._compressed = null;
      this.$("[data-original]").textContent = "—";
      this.$("[data-compressed]").textContent = "—";
      this.$("[data-ratio]").textContent = "—";
      this.$("[data-bar]").style.setProperty("--w", "0%");
      this.$("[data-time]").textContent = this.s("idle");
    }
  }

  code() {
    return `const input = new TextEncoder().encode(text);

// a TransformStream: blob → bytes → compressed bytes
const compressed = await new Response(
  new Blob([input]).stream().pipeThrough(new CompressionStream('${this.state.format}'))
).arrayBuffer();

// and back
const plain = await new Response(
  new Blob([compressed]).stream().pipeThrough(new DecompressionStream('${this.state.format}'))
).arrayBuffer();

// ${fmtBytes(new Blob([this.state.text || ""]).size)} in, ${this._compressed ? fmtBytes(this._compressed.byteLength) : "—"} out`;
  }
}

customElements.define("mww-compression", CompressionDemo);
export const tag = "mww-compression";

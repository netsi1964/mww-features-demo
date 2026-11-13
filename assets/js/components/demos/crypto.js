/* ==========================================================================
   <mww-crypto> — Web Crypto: PBKDF2 + AES-GCM, live
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Passphrase → ciphertext → plaintext",
    passphrase: "Passphrase",
    iterations: "PBKDF2 iterations",
    message: "Message",
    encrypt: "Encrypt",
    decrypt: "Decrypt",
    tamper: "Flip a bit",
    clear: "Clear",
    cipher: "Ciphertext",
    iv: "IV",
    salt: "Salt",
    time: "Time",
    result: "Decrypted",
    idle: "Nothing encrypted yet",
    done: "encrypted in {ms} ms",
    opened: "decrypted in {ms} ms",
    wrong: "Authentication failed — wrong passphrase or tampered data.",
    tampered: "One bit flipped. AES-GCM refuses it now.",
    empty: "Type a message first.",
    unsupported: "crypto.subtle needs a secure context (https or localhost).",
    note: "Everything happens on this device. The salt and IV are public and travel with the ciphertext; the passphrase never leaves your browser.",
    noteWrong: "Change the passphrase and decrypt again: GCM authenticates, so you get an error, not garbage.",
    key: "key",
    deriving: "deriving…",
    weakest: "fast, weaker",
    balanced: "balanced",
    strong: "slow, strong",
  },
  da: {
    stage: "Adgangssætning → ciphertext → klartekst",
    passphrase: "Adgangssætning",
    iterations: "PBKDF2-iterationer",
    message: "Besked",
    encrypt: "Krypter",
    decrypt: "Dekrypter",
    tamper: "Vend én bit",
    clear: "Ryd",
    cipher: "Ciphertext",
    iv: "IV",
    salt: "Salt",
    time: "Tid",
    result: "Dekrypteret",
    idle: "Intet krypteret endnu",
    done: "krypteret på {ms} ms",
    opened: "dekrypteret på {ms} ms",
    wrong: "Autentificering fejlede — forkert adgangssætning eller ændrede data.",
    tampered: "Én bit vendt. AES-GCM afviser den nu.",
    empty: "Skriv en besked først.",
    unsupported: "crypto.subtle kræver en sikker kontekst (https eller localhost).",
    note: "Alt sker på denne enhed. Salt og IV er offentlige og følger med ciphertexten; adgangssætningen forlader aldrig browseren.",
    noteWrong: "Skift adgangssætning og dekrypter igen: GCM autentificerer, så du får en fejl — ikke volapyk.",
    key: "nøgle",
    deriving: "udleder…",
    weakest: "hurtig, svagere",
    balanced: "afbalanceret",
    strong: "langsom, stærk",
  },
  es: {
    stage: "Contraseña → criptograma → texto",
    passphrase: "Contraseña",
    iterations: "Iteraciones PBKDF2",
    message: "Mensaje",
    encrypt: "Cifrar",
    decrypt: "Descifrar",
    tamper: "Cambiar un bit",
    clear: "Limpiar",
    cipher: "Criptograma",
    iv: "IV",
    salt: "Sal",
    time: "Tiempo",
    result: "Descifrado",
    idle: "Todavía no hay nada cifrado",
    done: "cifrado en {ms} ms",
    opened: "descifrado en {ms} ms",
    wrong: "Falló la autenticación: contraseña incorrecta o datos alterados.",
    tampered: "Un bit cambiado. AES-GCM lo rechaza ahora.",
    empty: "Escribe un mensaje primero.",
    unsupported: "crypto.subtle necesita un contexto seguro (https o localhost).",
    note: "Todo ocurre en este dispositivo. La sal y el IV son públicos y viajan con el criptograma; la contraseña nunca sale del navegador.",
    noteWrong: "Cambia la contraseña y descifra otra vez: GCM autentica, así que obtienes un error, no basura.",
    key: "clave",
    deriving: "derivando…",
    weakest: "rápido, más débil",
    balanced: "equilibrado",
    strong: "lento, fuerte",
  },
  ch: {
    stage: "口令 → 密文 → 明文",
    passphrase: "口令",
    iterations: "PBKDF2 迭代次数",
    message: "消息",
    encrypt: "加密",
    decrypt: "解密",
    tamper: "翻转一位",
    clear: "清空",
    cipher: "密文",
    iv: "IV",
    salt: "Salt",
    time: "耗时",
    result: "解密结果",
    idle: "还没有加密任何东西",
    done: "{ms} ms 完成加密",
    opened: "{ms} ms 完成解密",
    wrong: "认证失败——口令不对，或数据被改过。",
    tampered: "翻转了一位，AES-GCM 现在拒绝它。",
    empty: "先写一条消息。",
    unsupported: "crypto.subtle 需要安全上下文（https 或 localhost）。",
    note: "一切都在这台设备上完成。salt 和 IV 是公开的，随密文一起传输；口令从不离开浏览器。",
    noteWrong: "改一下口令再解密：GCM 会做认证，所以你会得到错误，而不是乱码。",
    key: "密钥",
    deriving: "派生中…",
    weakest: "快，较弱",
    balanced: "均衡",
    strong: "慢，更强",
  },
};

const enc = new TextEncoder();
const dec = new TextDecoder();

const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));

export class CryptoDemo extends DemoElement {
  static demo = "crypto";
  static prefix = "cr";
  static defaults = {
    passphrase: "correct horse battery staple",
    iterations: "310000",
    message: "Meet me at 18:00 by the harbour.",
  };
  static strings = STR;

  static css = `
    .cr-grid { display: grid; gap: .6rem; }
    .cr-out { display: grid; gap: .4rem; }
    .cr-row { display: grid; grid-template-columns: 4.6rem minmax(0,1fr); gap: .5rem; align-items: start; }
    .cr-row dt { font-family: var(--font-mono); font-size: .55rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); padding-top: .18rem; }
    .cr-row dd { margin: 0; font-family: var(--font-mono); font-size: .62rem; line-height: 1.5; color: var(--dim); overflow-wrap: anywhere; word-break: break-all; }
    .cr-row dd[data-empty="true"] { color: var(--faint); font-style: italic; }
    .cr-plain { padding: .5rem .6rem; border-radius: var(--r-1); border: 1px solid rgba(95,224,140,.25); background: rgba(95,224,140,.06); font-size: .76rem; color: var(--text); min-height: 2.4rem; }
    .cr-plain[data-state="idle"] { border-color: var(--line-soft); background: var(--well); color: var(--faint); font-style: italic; }
    .cr-plain[data-state="bad"] { border-color: rgba(255,125,125,.35); background: rgba(255,125,125,.07); color: var(--red); }
    .cr-bits { display: flex; gap: 3px; flex-wrap: wrap; margin-top: .15rem; }
    .cr-bits i { width: 6px; height: 6px; border-radius: 2px; background: var(--line-bright); }
    .cr-bits i[data-on="true"] { background: var(--accent); }
  `;

  controls() {
    return `
      ${this.text({ key: "passphrase", label: this.s("passphrase") })}
      ${this.select({
        key: "iterations",
        label: this.s("iterations"),
        options: [
          { value: "100000", label: `100 000 · ${this.s("weakest")}` },
          { value: "310000", label: `310 000 · ${this.s("balanced")}` },
          { value: "600000", label: `600 000 · ${this.s("strong")}` },
        ],
      })}
      ${this.text({ key: "message", label: this.s("message") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="cr-grid">
      <div class="row">
        <button class="btn accent tiny" type="button" data-action="encrypt">${esc(this.s("encrypt"))}</button>
        <button class="btn tiny" type="button" data-action="decrypt">${esc(this.s("decrypt"))}</button>
        <button class="btn ghost tiny" type="button" data-action="tamper">${esc(this.s("tamper"))}</button>
        <button class="btn ghost tiny" type="button" data-action="clear">${esc(this.s("clear"))}</button>
      </div>

      <dl class="cr-row"><dt>${esc(this.s("cipher"))}</dt><dd data-cipher data-empty="true">${esc(this.s("idle"))}</dd></dl>
      <div class="cr-row"><dt>${esc(this.s("iv"))}</dt><dd data-iv data-empty="true">—</dd></div>
      <div class="cr-row"><dt>${esc(this.s("salt"))}</dt><dd data-salt data-empty="true">—</dd></div>
      <div class="cr-row"><dt>${esc(this.s("time"))}</dt><dd data-time data-empty="true">—</dd></div>

      <div class="cr-plain" data-plain data-state="idle">${esc(this.s("idle"))}</div>
      <div class="log" data-log role="log"></div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="encrypt"]').addEventListener("click", () => this.encrypt());
    this.$('[data-action="decrypt"]').addEventListener("click", () => this.decrypt());
    this.$('[data-action="tamper"]').addEventListener("click", () => this.tamper());
    this.$('[data-action="clear"]').addEventListener("click", () => this.clear());
    this.setStatus(
      probe.subtleCrypto() ? "crypto.subtle" : this.s("unsupported"),
      probe.subtleCrypto() ? "ok" : "bad"
    );
  }

  async deriveKey(salt) {
    const base = await crypto.subtle.importKey("raw", enc.encode(this.state.passphrase), "PBKDF2", false, [
      "deriveKey",
    ]);
    return crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt,
        iterations: Number(this.state.iterations),
        hash: "SHA-256",
      },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async encrypt() {
    const message = (this.state.message || "").trim();
    if (!message) return this.toast(this.s("empty"));
    if (!probe.subtleCrypto()) return this.setStatus(this.s("unsupported"), "bad");
    const started = performance.now();
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    try {
      const key = await this.deriveKey(salt);
      const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc.encode(message));
      this._enc = { salt: b64(salt), iv: b64(iv), cipher: b64(cipher) };
      const ms = Math.max(1, Math.round(performance.now() - started));
      this.paintEnc();
      this.$("[data-time]").textContent = this.s("done", { ms });
      this.setStatus(this.s("done", { ms }), "ok");
      this.logLine(
        this.$("[data-log]"),
        `PBKDF2(${Number(this.state.iterations).toLocaleString()}) → AES-GCM 256`,
        "ok"
      );
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error.message || error), "bad");
    }
  }

  paintEnc() {
    const e = this._enc;
    if (!e) return;
    this.$("[data-cipher]").textContent = e.cipher;
    this.$("[data-cipher]").dataset.empty = "false";
    this.$("[data-iv]").textContent = e.iv;
    this.$("[data-iv]").dataset.empty = "false";
    this.$("[data-salt]").textContent = e.salt;
    this.$("[data-salt]").dataset.empty = "false";
  }

  async decrypt() {
    if (!this._enc) return this.toast(this.s("idle"));
    const started = performance.now();
    try {
      const key = await this.deriveKey(unb64(this._enc.salt));
      const plain = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: unb64(this._enc.iv) },
        key,
        unb64(this._enc.cipher)
      );
      const text = dec.decode(plain);
      const ms = Math.max(1, Math.round(performance.now() - started));
      const box = this.$("[data-plain]");
      box.dataset.state = "ok";
      box.textContent = text;
      this.$("[data-time]").textContent = this.s("opened", { ms });
      this.setStatus(this.s("opened", { ms }), "ok");
      this.logLine(this.$("[data-log]"), `decrypt → ${text.length} chars`, "ok");
    } catch {
      const box = this.$("[data-plain]");
      box.dataset.state = "bad";
      box.textContent = this.s("wrong");
      this.setStatus(this.s("wrong"), "bad");
      this.logLine(this.$("[data-log]"), "OperationError → authentication failed", "bad");
    }
  }

  tamper() {
    if (!this._enc) return this.toast(this.s("idle"));
    const bytes = unb64(this._enc.cipher);
    bytes[0] ^= 1;
    this._enc.cipher = b64(bytes);
    this.paintEnc();
    this.$("[data-plain]").dataset.state = "idle";
    this.$("[data-plain]").textContent = this.s("tampered");
    this.logLine(this.$("[data-log]"), "cipher[0] ^= 1", "warn");
    this.setStatus(this.s("tampered"), "warn");
  }

  clear() {
    this._enc = null;
    this.$("[data-cipher]").textContent = this.s("idle");
    this.$("[data-cipher]").dataset.empty = "true";
    ["iv", "salt", "time"].forEach((k) => {
      this.$(`[data-${k}]`).textContent = "—";
      this.$(`[data-${k}]`).dataset.empty = "true";
    });
    const box = this.$("[data-plain]");
    box.dataset.state = "idle";
    box.textContent = this.s("idle");
    this.setStatus("", "");
    this.clearLog(this.$("[data-log]"));
  }

  update() {
    if (this._enc) {
      const box = this.$("[data-plain]");
      box.dataset.state = "idle";
      box.textContent = this.s("noteWrong");
    }
  }

  code() {
    const iter = Number(this.state.iterations).toLocaleString("en");
    return `const enc = new TextEncoder();

// 1. salt and IV are random, public, and travel with the ciphertext
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));

// 2. turn a passphrase into a key (slow on purpose)
const base = await crypto.subtle.importKey(
  'raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']
);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ${Number(this.state.iterations)}, hash: 'SHA-256' },
  base,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt', 'decrypt']
);

// 3. seal it
const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(message));

// 4. open it again — GCM authenticates, so a wrong key throws
const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);

// ${iter} iterations now; OWASP suggests 600 000 for PBKDF2-SHA256`;
  }
}

customElements.define("mww-crypto", CryptoDemo);
export const tag = "mww-crypto";

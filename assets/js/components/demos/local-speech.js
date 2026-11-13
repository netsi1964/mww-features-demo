/* ==========================================================================
   <mww-local-speech> — on-device SpeechRecognition
   Language packs, quality levels and a transcript that never leaves the page.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Speech recognition · on device",
    quality: "Quality",
    command: "command",
    dictation: "dictation",
    conversation: "conversation",
    language: "Language",
    locally: "processLocally",
    check: "Check available()",
    install: "Install language pack",
    start: "Start listening",
    stop: "Stop",
    availability: "avail…",
    available: "available",
    downloadable: "downloadable",
    downloading: "downloading…",
    unavailable: "unavailable",
    packReady: "Language pack ready for on-device recognition.",
    packFailed: "The browser refused the language pack.",
    simulated: "No SpeechRecognition here — this is a faithful simulation.",
    listening: "listening…",
    idle: "idle",
    transcript: "Transcript",
    placeholder: "Your words will appear here.",
    installed: "installed",
    notInstalled: "not installed",
    hintQuality: "command: short phrases. dictation: long text, one speaker. conversation: meetings.",
    note: "The real API only works in Chromium and Firefox 160+. Everything below is wired to it when available, and simulated when it is not.",
    qualityUnavailable: "No language pack for this language at that quality.",
    via: "via {engine}",
    youSaid: "result → {n} alternative(s)",
  },
  da: {
    stage: "Talegenkendelse · på enheden",
    quality: "Kvalitet",
    command: "command",
    dictation: "dictation",
    conversation: "conversation",
    language: "Sprog",
    locally: "processLocally",
    check: "Tjek available()",
    install: "Hent sprogpakke",
    start: "Start lytning",
    stop: "Stop",
    availability: "tilgæng…",
    available: "available",
    downloadable: "downloadable",
    downloading: "downloading…",
    unavailable: "unavailable",
    packReady: "Sprogpakken er klar til genkendelse på enheden.",
    packFailed: "Browseren afviste sprogpakken.",
    simulated: "Ingen SpeechRecognition her — dette er en tro simulation.",
    listening: "lytter…",
    idle: "inaktiv",
    transcript: "Transskription",
    placeholder: "Dine ord dukker op her.",
    installed: "installeret",
    notInstalled: "ikke installeret",
    hintQuality: "command: korte fraser. dictation: lang tekst, én taler. conversation: møder.",
    note: "Det rigtige API virker kun i Chromium og Firefox 160+. Alt nedenfor er koblet til det, når det findes, og simuleret når det ikke gør.",
    qualityUnavailable: "Ingen sprogpakke til dette sprog i den kvalitet.",
    via: "via {engine}",
    youSaid: "resultat → {n} alternativ(er)",
  },
  es: {
    stage: "Reconocimiento de voz · en el dispositivo",
    quality: "Calidad",
    command: "command",
    dictation: "dictation",
    conversation: "conversation",
    language: "Idioma",
    locally: "processLocally",
    check: "Comprobar available()",
    install: "Instalar paquete",
    start: "Empezar a escuchar",
    stop: "Parar",
    availability: "disponib…",
    available: "available",
    downloadable: "downloadable",
    downloading: "downloading…",
    unavailable: "unavailable",
    packReady: "Paquete de idioma listo para reconocer en el dispositivo.",
    packFailed: "El navegador rechazó el paquete de idioma.",
    simulated: "Aquí no hay SpeechRecognition: esto es una simulación fiel.",
    listening: "escuchando…",
    idle: "inactivo",
    transcript: "Transcripción",
    placeholder: "Tus palabras aparecerán aquí.",
    installed: "instalado",
    notInstalled: "no instalado",
    hintQuality: "command: frases cortas. dictation: texto largo, un hablante. conversation: reuniones.",
    note: "La API real solo funciona en Chromium y Firefox 160+. Todo lo de abajo está conectado a ella cuando existe, y simulado cuando no.",
    qualityUnavailable: "No hay paquete para ese idioma en esa calidad.",
    via: "vía {engine}",
    youSaid: "resultado → {n} alternativa(s)",
  },
  ch: {
    stage: "语音识别 · 设备端",
    quality: "质量",
    command: "command",
    dictation: "dictation",
    conversation: "conversation",
    language: "语言",
    locally: "processLocally",
    check: "检查 available()",
    install: "安装语言包",
    start: "开始聆听",
    stop: "停止",
    availability: "检测中…",
    available: "available",
    downloadable: "downloadable",
    downloading: "downloading…",
    unavailable: "unavailable",
    packReady: "语言包已就绪，可在设备上识别。",
    packFailed: "浏览器拒绝了语言包。",
    simulated: "这里没有 SpeechRecognition——这是忠实的模拟。",
    listening: "聆听中…",
    idle: "空闲",
    transcript: "转写",
    placeholder: "你的话会出现在这里。",
    installed: "已安装",
    notInstalled: "未安装",
    hintQuality: "command：短语。dictation：单人长文本。conversation：多人会议。",
    note: "真实 API 只在 Chromium 和 Firefox 160+ 可用。下面在可用时接真实 API，不可用时使用模拟。",
    qualityUnavailable: "该语言在该质量下没有语言包。",
    via: "来自 {engine}",
    youSaid: "结果 → {n} 个备选",
  },
};

const SAMPLE = {
  "en-US": "This is the browser recognising speech locally, with no audio ever leaving the device.",
  "da-DK": "Dette er browseren, der genkender tale lokalt, uden at lyden nogensinde forlader enheden.",
  "es-ES": "Este es el navegador reconociendo voz localmente, sin que el audio salga del dispositivo.",
  "zh-CN": "这是浏览器在本地识别语音，音频始终不会离开设备。",
};

export class LocalSpeechDemo extends DemoElement {
  static demo = "localSpeech";
  static prefix = "sr";
  static defaults = {
    quality: "dictation",
    lang: "en-US",
    locally: true,
  };
  static strings = STR;

  static css = `
    .sr-top { display: flex; align-items: center; justify-content: space-between; gap: .6rem; flex-wrap: wrap; }
    .sr-state { display: flex; align-items: center; gap: .45rem; flex-wrap: wrap; }
    .sr-pack { display: grid; gap: .3rem; }
    .sr-pack .meter { height: 5px; }
    .sr-pack .meter > i { background: linear-gradient(90deg, var(--violet), var(--cyan)); width: var(--w,0%); transition: width 260ms linear; }
    .sr-pack-row { display: flex; align-items: center; justify-content: space-between; gap: .5rem; font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }

    .sr-mic-wrap { display: grid; place-items: center; gap: .5rem; padding: .35rem 0; }
    .sr-mic { position: relative; width: 66px; height: 66px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--line-bright); background: radial-gradient(circle at 40% 30%, rgba(255,255,255,.14), rgba(255,255,255,.03)); color: var(--text); cursor: pointer; transition: all var(--dur-2) var(--ease); }
    .sr-mic:hover { border-color: var(--accent); color: var(--accent); transform: scale(1.03); }
    .sr-mic svg { width: 24px; height: 24px; }
    .sr-mic[data-live="true"] { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); box-shadow: 0 0 0 0 rgba(201,255,74,.5); animation: sr-pulse 1.8s ease-out infinite; }
    @keyframes sr-pulse { 60%,100% { box-shadow: 0 0 0 18px rgba(201,255,74,0); } }
    .sr-mic[disabled] { opacity: .5; cursor: not-allowed; animation: none; }

    .sr-transcript { min-height: 4.6rem; padding: .6rem .7rem; border: 1px solid var(--line-soft); border-radius: var(--r-2); background: rgba(0,0,0,.24); font-size: .86rem; line-height: 1.55; color: var(--text); }
    .sr-transcript[data-empty="true"] { color: var(--faint); font-style: italic; }
    .sr-transcript .sr-caret { display: inline-block; width: 7px; height: 1.05em; vertical-align: -2px; margin-left: 1px; background: var(--accent); animation: sr-blink 1s steps(1) infinite; }
    @keyframes sr-blink { 50% { opacity: 0; } }
    .sr-interim { color: var(--faint); }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "quality",
        label: this.s("quality"),
        options: [
          { value: "command", label: this.s("command") },
          { value: "dictation", label: this.s("dictation") },
          { value: "conversation", label: this.s("conversation") },
        ],
      })}
      <span class="field-hint">${esc(this.s("hintQuality"))}</span>
      ${this.select({
        key: "lang",
        label: this.s("language"),
        options: ["en-US", "da-DK", "es-ES", "zh-CN"].map((v) => ({ value: v, label: v })),
      })}
      ${this.toggle({ key: "locally", label: this.s("locally") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return `${this.s("note")}${probe.speech() ? "" : ` ${this.s("simulated")}`}`;
  }

  stage() {
    return `
      <div class="sr-top">
        <div class="sr-state">
          <span class="badge" data-avail data-tone="info">${esc(this.s("availability"))}</span>
          <span class="badge" data-installed>${esc(this.s("notInstalled"))}</span>
        </div>
        <span class="badge" data-engine>${esc(probe.speech() ? "SpeechRecognition" : this.s("simulated"))}</span>
      </div>

      <div class="sr-pack">
        <div class="sr-pack-row">
          <span>language pack · <span data-lang>${esc(this.state.lang)}</span></span>
          <span data-quality>${esc(this.state.quality)}</span>
        </div>
        <div class="meter"><i data-progress style="--w:0%"></i></div>
      </div>

      <div class="sr-mic-wrap">
        <button class="sr-mic" type="button" data-action="listen" aria-label="${esc(this.s("start"))}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3"/>
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="row">
          <button class="btn tiny" type="button" data-action="check">${esc(this.s("check"))}</button>
          <button class="btn accent tiny" type="button" data-action="install">${esc(this.s("install"))}</button>
        </div>
      </div>

      <div>
        <div class="mono-label" style="margin-bottom:.3rem">${esc(this.s("transcript"))}</div>
        <div class="sr-transcript" data-transcript data-empty="true">${esc(this.s("placeholder"))}</div>
      </div>
      <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    this._installed = false;
    this._listening = false;
    this._progress = 0;
    this.$('[data-action="check"]').addEventListener("click", () => this.checkAvailability());
    this.$('[data-action="install"]').addEventListener("click", () => this.installPack());
    this.$('[data-action="listen"]').addEventListener("click", () => this.toggleListen());
  }

  destroy() {
    this.stopTyping();
    try {
      this._recognition?.stop();
    } catch {
      /* noop */
    }
    this._recognition = null;
    this._listening = false;
  }

  /* ---------- availability --------------------------------------------- */

  async checkAvailability() {
    const badge = this.$("[data-avail]");
    badge.textContent = this.s("availability");
    badge.dataset.tone = "info";
    this.setStatus(this.s("availability"), "info");

    let state = null;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR && this.state.locally) {
      try {
        const probeRec = new SR();
        if (typeof probeRec.available === "function") {
          state = await probeRec.available({
            langs: [this.state.lang],
            processLocally: true,
            quality: this.state.quality,
          });
        }
      } catch {
        state = null;
      }
    }

    if (!state) {
      state = this._installed ? "available" : "downloadable";
    }

    badge.textContent = this.s(state) || state;
    badge.dataset.tone =
      state === "available" ? "ok" : state === "unavailable" ? "bad" : "warn";
    this.setStatus(this.s(state) || state, state === "available" ? "ok" : "warn");
    this.logLine(
      this.$("[data-log]"),
      `available({ langs: ['${this.state.lang}'], processLocally: ${this.state.locally}, quality: '${this.state.quality}' }) → '${state}'`,
      state === "available" ? "ok" : "info"
    );
    if (state === "available") this.markInstalled();
  }

  markInstalled() {
    this._installed = true;
    const badge = this.$("[data-installed]");
    badge.textContent = this.s("installed");
    badge.dataset.tone = "ok";
    this.setProgress(100);
  }

  /* ---------- install --------------------------------------------------- */

  async installPack() {
    const progress = this.$("[data-progress]");
    const finish = (ok) => {
      this.setProgress(100);
      if (ok) this.markInstalled();
      this.setStatus(this.s(ok ? "packReady" : "packFailed"), ok ? "ok" : "bad");
      this.logLine(this.$("[data-log]"), ok ? this.s("packReady") : this.s("packFailed"), ok ? "ok" : "bad");
    };

    this.logLine(
      this.$("[data-log]"),
      `SpeechRecognition.install({ langs: ['${this.state.lang}'], quality: '${this.state.quality}' })`,
      "info"
    );
    this.setProgress(6);
    this.setStatus(this.s("downloading"), "info");

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let real = false;
    if (SR && typeof SR.install === "function") {
      try {
        this.setProgress(30);
        await SR.install({
          langs: [this.state.lang],
          processLocally: true,
          quality: this.state.quality,
        });
        real = true;
      } catch (error) {
        this.logLine(this.$("[data-log]"), String(error?.message || error), "warn");
      }
    }

    if (real) {
      finish(true);
      return;
    }

    let p = 6;
    const tick = setInterval(() => {
      p = Math.min(96, p + 8 + Math.random() * 10);
      this.setProgress(p);
    }, 160);
    this._cleanups.push(() => clearInterval(tick));
    this.setTimeout(() => {
      clearInterval(tick);
      finish(true);
      progress.style.setProperty("--w", "100%");
    }, 1500);
  }

  setProgress(pct) {
    this._progress = pct;
    this.$("[data-progress]")?.style.setProperty("--w", `${Math.min(100, pct)}%`);
  }

  /* ---------- listening -------------------------------------------------- */

  toggleListen() {
    if (this._listening) {
      this.stopListening();
      return;
    }
    if (!this._installed) {
      this.toast(this.s("notInstalled"));
      this.installPack();
      return;
    }
    this.startListening();
  }

  startListening() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this._listening = true;
    const btn = this.$('[data-action="listen"]');
    btn.dataset.live = "true";
    btn.setAttribute("aria-label", this.s("stop"));
    this.setStatus(this.s("listening"), "ok");
    this.setTranscript("", true);

    if (SR) {
      try {
        const rec = new SR();
        rec.lang = this.state.lang;
        rec.continuous = true;
        rec.interimResults = true;
        rec.processLocally = this.state.locally;
        rec.onresult = (event) => {
          let final = "";
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i];
            if (res.isFinal) final += res[0].transcript;
            else interim += res[0].transcript;
          }
          this.setTranscript(final || this._final || "", false, interim);
          if (final) this._final = final;
          this.logLine(this.$("[data-log]"), this.s("youSaid", { n: event.results.length }), "ok");
        };
        rec.onerror = (event) => {
          this.logLine(this.$("[data-log]"), `error → ${event.error}`, "bad");
          if (event.error === "not-allowed" || event.error === "service-not-allowed") {
            this.stopListening();
          }
        };
        rec.onend = () => {
          this._listening = false;
          btn.dataset.live = "false";
          this.setStatus(this.s("idle"), "info");
        };
        this._recognition = rec;
        this._final = "";
        rec.start();
        return;
      } catch (error) {
        this.logLine(this.$("[data-log]"), String(error?.message || error), "warn");
      }
    }

    this.simulateSpeech();
  }

  simulateSpeech() {
    this.stopTyping();
    const text = SAMPLE[this.state.lang] || SAMPLE["en-US"];
    let i = 0;
    this.setTranscript("", true);
    const interval = setInterval(() => {
      i += 1;
      const shown = text.slice(0, i);
      const done = i >= text.length;
      this.setTranscript(shown, false, done ? "" : "");
      if (done) {
        clearInterval(interval);
        this.setStatus(this.s("idle"), "info");
        this._final = text;
      }
    }, 34);
    this._typer = interval;
    this._cleanups.push(() => clearInterval(interval));
  }

  stopTyping() {
    if (this._typer) clearInterval(this._typer);
    this._typer = null;
  }

  stopListening() {
    try {
      this._recognition?.stop();
    } catch {
      /* noop */
    }
    this.stopTyping();
    this._listening = false;
    const btn = this.$('[data-action="listen"]');
    if (btn) {
      btn.dataset.live = "false";
      btn.setAttribute("aria-label", this.s("start"));
    }
    this.setStatus(this.s("idle"), "info");
  }

  setTranscript(text, empty = false, interim = "") {
    const box = this.$("[data-transcript]");
    if (!box) return;
    box.dataset.empty = String(empty && !text && !interim);
    box.innerHTML = empty && !text && !interim
      ? esc(this.s("placeholder"))
      : `${esc(text)}${interim ? `<span class="sr-interim">${esc(interim)}</span>` : ""}<span class="sr-caret"></span>`;
  }

  update() {
    const lang = this.$("[data-lang]");
    const quality = this.$("[data-quality]");
    if (lang) lang.textContent = this.state.lang;
    if (quality) quality.textContent = this.state.quality;
    if (this._installed) {
      this._installed = false;
      this.setProgress(0);
      const badge = this.$("[data-installed]");
      badge.textContent = this.s("notInstalled");
      delete badge.dataset.tone;
    }
    this.stopListening();
    this.checkAvailability();
  }

  code() {
    const local = this.state.locally;
    return `const recognition = new SpeechRecognition();
recognition.lang = '${this.state.lang}';
recognition.processLocally = ${local};
recognition.continuous = true;
recognition.interimResults = true;

// 1. Is a pack already installed (or downloadable)?
const state = await recognition.available({
  langs: ['${this.state.lang}'],
  processLocally: ${local},
  quality: '${this.state.quality}',
});
// 'available' | 'downloadable' | 'downloading' | 'unavailable'

// 2. Fetch it once, then work offline
if (state === 'downloadable') {
  await SpeechRecognition.install({
    langs: ['${this.state.lang}'],
    quality: '${this.state.quality}',
    processLocally: true, // Chrome requires it; the spec does not list it
  });
}

// 3. Listen — audio stays on this machine
recognition.addEventListener('result', (event) => {
  const result = event.results[event.results.length - 1];
  console.log(result[0].transcript, result[0].confidence);
});
recognition.start();`;
  }
}

customElements.define("mww-local-speech", LocalSpeechDemo);
export const tag = "mww-local-speech";

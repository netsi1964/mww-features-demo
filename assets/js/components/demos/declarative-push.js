/* ==========================================================================
   <mww-declarative-push> — notification in the payload
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, highlight } from "../../util.js";

const STR = {
  en: {
    stage: "Payload → notification",
    title: "Title",
    body: "Body",
    navigate: "navigate",
    deliver: "Deliver the payload",
    payload: "Push payload",
    shown: "shown by the browser process",
    asleep: "service worker · never started",
    awake: "a push handler would start it",
    idle: "not delivered",
    note: "The browser reads the notification straight from the JSON. No JavaScript runs, so it works even when the worker was terminated.",
    copy: "Copy JSON",
    copied: "Payload copied",
  },
  da: {
    stage: "Payload → notifikation",
    title: "Titel",
    body: "Tekst",
    navigate: "navigate",
    deliver: "Send payloaden",
    payload: "Push-payload",
    shown: "vist af browserprocessen",
    asleep: "service worker · aldrig startet",
    awake: "en push-handler ville starte den",
    idle: "ikke sendt",
    note: "Browseren læser notifikationen direkte fra JSON'en. Der kører ingen JavaScript, så det virker, selv om workeren var afsluttet.",
    copy: "Kopiér JSON",
    copied: "Payload kopieret",
  },
  es: {
    stage: "Payload → notificación",
    title: "Título",
    body: "Texto",
    navigate: "navigate",
    deliver: "Entregar el payload",
    payload: "Payload del push",
    shown: "mostrada por el proceso del navegador",
    asleep: "service worker · nunca arrancó",
    awake: "un manejador push lo arrancaría",
    idle: "sin entregar",
    note: "El navegador lee la notificación directamente del JSON. No se ejecuta JavaScript, así que funciona aunque el worker estuviera terminado.",
    copy: "Copiar JSON",
    copied: "Payload copiado",
  },
  ch: {
    stage: "负载 → 通知",
    title: "标题",
    body: "正文",
    navigate: "navigate",
    deliver: "投递负载",
    payload: "推送负载",
    shown: "由浏览器进程显示",
    asleep: "service worker · 从未启动",
    awake: "push 处理器会启动它",
    idle: "未投递",
    note: "浏览器直接从 JSON 里读取通知。不执行任何 JavaScript，所以 worker 已被终止也能用。",
    copy: "复制 JSON",
    copied: "负载已复制",
  },
};

export class DeclarativePushDemo extends DemoElement {
  static demo = "declarativePush";
  static prefix = "dpush";
  static defaults = {
    title: "Your report is ready",
    body: "Q3 is 12% ahead of plan.",
    navigate: "https://whatpwacando.today/reports",
  };
  static strings = STR;

  static css = `
    .dp-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .dp-grid { grid-template-columns: minmax(0,1fr) minmax(0,.85fr); } }
    .dp-notif { border-radius: 14px; background: rgba(255,255,255,.95); color: #14171c; padding: .6rem .65rem; box-shadow: 0 16px 40px -22px #000; display: grid; gap: .15rem; opacity: .35; transition: opacity var(--dur-2) var(--ease), transform var(--dur-2) var(--ease); }
    .dp-notif[data-shown="true"] { opacity: 1; transform: translateY(-2px); }
    .dp-head { display: flex; align-items: center; gap: .35rem; font-size: .55rem; color: #5c626b; }
    .dp-icon { width: 14px; height: 14px; border-radius: 4px; background: linear-gradient(140deg, #c9ff4a, #7bd12f); color: #0a0c0f; display: grid; place-items: center; font-family: var(--font-mono); font-size: .45rem; font-weight: 700; }
    .dp-notif strong { font-size: .78rem; }
    .dp-notif p { margin: 0; font-size: .66rem; color: #3d434c; line-height: 1.4; }
    .dp-url { font-family: var(--font-mono); font-size: .5rem; color: #2d62d8; margin-top: .2rem; }
    .dp-flow { display: grid; gap: .25rem; }
    .dp-flow span { font-family: var(--font-mono); font-size: .58rem; color: var(--faint); }
    .dp-flow b { color: var(--accent); font-weight: 500; }
  `;

  controls() {
    return `
      ${this.text({ key: "title", label: this.s("title") })}
      ${this.text({ key: "body", label: this.s("body") })}
      ${this.text({ key: "navigate", label: this.s("navigate") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="dp-grid">
      <div class="stack">
        <span class="mono-label">${esc(this.s("payload"))}</span>
        <pre class="code" style="max-height:14rem;border:1px solid var(--line-soft);border-radius:8px"><code data-json></code></pre>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="deliver">${esc(this.s("deliver"))}</button>
          <button class="btn ghost tiny" type="button" data-action="copy">${esc(this.s("copy"))}</button>
        </div>
      </div>
      <div class="stack">
        <div class="dp-notif" data-notif data-shown="false">
          <div class="dp-head"><span class="dp-icon">F</span><span>What PWA Can Do Today</span></div>
          <strong data-n-title></strong>
          <p data-n-body></p>
          <span class="dp-url" data-n-url></span>
        </div>
        <div class="dp-flow">
          <span data-flow>${esc(this.s("idle"))}</span>
        </div>
        <span class="badge" data-agent data-tone="warn">${esc(this.s("asleep"))}</span>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="deliver"]').addEventListener("click", () => this.deliver());
    this.$('[data-action="copy"]').addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(JSON.stringify(this.payload(), null, 2));
        this.toast(this.s("copied"));
      } catch {
        /* clipboard blocked */
      }
    });
    this.paint();
  }

  payload() {
    return {
      web_push: 8030,
      notification: {
        title: this.state.title,
        body: this.state.body,
        navigate: this.state.navigate,
        icon: "https://whatpwacando.today/icons/icon-192.png",
        lang: this.lang === "ch" ? "zh" : this.lang,
        dir: "auto",
      },
    };
  }

  paint() {
    const p = this.payload();
    this.$("[data-json]").innerHTML = highlight(JSON.stringify(p, null, 2), "json");
    this.$("[data-n-title]").textContent = p.notification.title;
    this.$("[data-n-body]").textContent = p.notification.body;
    this.$("[data-n-url]").textContent = p.notification.navigate;
    this.setStatus("web_push: 8030", "ok");
  }

  deliver() {
    this.$("[data-notif]").dataset.shown = "true";
    this.$("[data-flow]").innerHTML = `<b>${esc(this.s("shown"))}</b>`;
    this.$("[data-agent]").textContent = this.s("asleep");
    this.$("[data-agent]").dataset.tone = "ok";
    this.logLine(this.$("[data-log]"), "browser → showNotification(notification)", "ok");
    this.logLine(this.$("[data-log]"), "service worker → not started", "info");
    this.setStatus(this.s("shown"), "ok");
  }

  update() {
    this.$("[data-notif]").dataset.shown = "false";
    this.$("[data-flow]").textContent = this.s("idle");
    this.$("[data-agent]").textContent = this.s("asleep");
    this.$("[data-agent]").dataset.tone = "warn";
    this.paint();
  }

  code() {
    return `// sent from your push service, no code on the page
${JSON.stringify(this.payload(), null, 2)}

/* the fallback for browsers without declarative push */
self.addEventListener('push', (event) => {
  const data = event.data.json().notification;
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      data: { url: data.navigate },
    })
  );
});`;
  }
}

customElements.define("mww-declarative-push", DeclarativePushDemo);
export const tag = "mww-declarative-push";

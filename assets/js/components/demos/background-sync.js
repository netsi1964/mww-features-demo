/* ==========================================================================
   <mww-background-sync> — SyncManager + an offline queue
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Offline queue → sync",
    tag: "Sync tag",
    add: "Queue a message",
    register: "Register sync",
    process: "Fire the sync event",
    clear: "Clear queue",
    offline: "Go offline",
    online: "Come back online",
    queued: "queued",
    sent: "sent",
    queue: "Queue",
    empty: "The queue is empty.",
    note: "The queue lives in IndexedDB; the sync tag only wakes the service worker when the network returns.",
    hint: "No service worker is registered on this page, so registration is simulated here.",
    simulated: "simulated sync",
    registered: "sync.register('{tag}')",
    statusOffline: "offline",
    statusOnline: "online",
    processing: "processing {n} queued",
    done: "{n} messages delivered",
    message: "Harbour report {n}",
  },
  da: {
    stage: "Offline-kø → sync",
    tag: "Sync-tag",
    add: "Sæt en besked i kø",
    register: "Registrér sync",
    process: "Fyr sync-eventet",
    clear: "Ryd køen",
    offline: "Gå offline",
    online: "Kom tilbage online",
    queued: "i kø",
    sent: "sendt",
    queue: "Kø",
    empty: "Køen er tom.",
    note: "Køen ligger i IndexedDB; sync-tagget vækker kun service workeren, når netværket vender tilbage.",
    hint: "Der er ingen service worker på denne side, så registreringen simuleres her.",
    simulated: "simuleret sync",
    registered: "sync.register('{tag}')",
    statusOffline: "offline",
    statusOnline: "online",
    processing: "behandler {n} i kø",
    done: "{n} beskeder leveret",
    message: "Havnerapport {n}",
  },
  es: {
    stage: "Cola offline → sync",
    tag: "Tag de sync",
    add: "Encolar un mensaje",
    register: "Registrar sync",
    process: "Lanzar el evento sync",
    clear: "Vaciar la cola",
    offline: "Ir sin conexión",
    online: "Volver a conectarse",
    queued: "en cola",
    sent: "enviado",
    queue: "Cola",
    empty: "La cola está vacía.",
    note: "La cola vive en IndexedDB; el tag de sync solo despierta al service worker cuando vuelve la red.",
    hint: "Esta página no tiene service worker, así que el registro se simula aquí.",
    simulated: "sync simulado",
    registered: "sync.register('{tag}')",
    statusOffline: "sin conexión",
    statusOnline: "en línea",
    processing: "procesando {n} en cola",
    done: "{n} mensajes entregados",
    message: "Informe del puerto {n}",
  },
  ch: {
    stage: "离线队列 → 同步",
    tag: "同步标签",
    add: "加入一条消息",
    register: "注册同步",
    process: "触发 sync 事件",
    clear: "清空队列",
    offline: "断网",
    online: "恢复联网",
    queued: "排队中",
    sent: "已发送",
    queue: "队列",
    empty: "队列是空的。",
    note: "队列存在 IndexedDB 里；sync 标签只负责在网络回来时唤醒 service worker。",
    hint: "这个页面没有 service worker，所以注册在演示中是模拟的。",
    simulated: "模拟同步",
    registered: "sync.register('{tag}')",
    statusOffline: "离线",
    statusOnline: "在线",
    processing: "正在处理 {n} 条",
    done: "已送达 {n} 条",
    message: "港口报告 {n}",
  },
};

export class BackgroundSyncDemo extends DemoElement {
  static demo = "backgroundSync";
  static prefix = "bsy";
  static defaults = { tag: "outbox" };
  static strings = STR;

  static css = `
    .bsy-grid { display: grid; gap: .6rem; }
    .bsy-row { display: flex; align-items: center; gap: .5rem; border: 1px solid var(--line); border-radius: 8px; background: var(--panel-a); padding: .45rem .55rem; }
    .bsy-row b { font-size: .72rem; font-weight: 500; flex: 1; }
    .bsy-row span { font-family: var(--font-mono); font-size: .55rem; color: var(--faint); }
    .bsy-row[data-sent="true"] { opacity: .55; }
    .bsy-row[data-sent="true"] span { color: var(--green); }
    .bsy-actions { display: flex; flex-wrap: wrap; gap: .3rem; }
    .bsy-net { display: inline-flex; align-items: center; gap: .35rem; }
    .bsy-net::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--green); }
    .bsy-net[data-offline="true"]::before { background: var(--red); }
  `;

  controls() {
    return this.text({ key: "tag", label: this.s("tag"), placeholder: "outbox" });
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="bsy-grid">
      <div class="row">
        <button class="btn accent tiny" type="button" data-action="add">${esc(this.s("add"))}</button>
        <button class="btn tiny" type="button" data-action="register">${esc(this.s("register"))}</button>
        <button class="btn tiny" type="button" data-action="process">${esc(this.s("process"))}</button>
        <button class="btn ghost tiny" type="button" data-action="net">${esc(this.s("offline"))}</button>
        <button class="btn ghost tiny" type="button" data-action="clear">${esc(this.s("clear"))}</button>
      </div>
      <span class="bsy-net" data-net>${esc(this.s("statusOnline"))}</span>
      <span class="mono-label">${esc(this.s("queue"))}</span>
      <div class="stack" data-queue></div>
      <div class="log" data-log role="log"></div>
    </div>`;
  }

  afterRender() {
    this._queue = [];
    this._offline = false;
    this.$('[data-action="add"]').addEventListener("click", () => this.add());
    this.$('[data-action="register"]').addEventListener("click", () => this.register());
    this.$('[data-action="process"]').addEventListener("click", () => this.process());
    this.$('[data-action="net"]').addEventListener("click", () => this.toggleNet());
    this.$('[data-action="clear"]').addEventListener("click", () => this.clear());
    this.paint();
  }

  add() {
    this._queue.push({ id: Date.now() + Math.random(), label: this.s("message", { n: this._queue.length + 1 }), sent: false });
    this.logLine(this.$("[data-log]"), `IndexedDB → outbox (${this._queue.length})`, "info");
    this.paint();
  }

  toggleNet() {
    this._offline = !this._offline;
    this.$('[data-action="net"]').textContent = this._offline ? this.s("online") : this.s("offline");
    this.$("[data-net]").dataset.offline = String(this._offline);
    this.$("[data-net]").textContent = this._offline ? this.s("statusOffline") : this.s("statusOnline");
    this.logLine(this.$("[data-log]"), this._offline ? "navigator.onLine = false" : "navigator.onLine = true", this._offline ? "warn" : "ok");
  }

  async register() {
    const tag = this.state.tag || "outbox";
    const hasWorker = Boolean(navigator.serviceWorker?.controller);
    try {
      if (hasWorker && "SyncManager" in window) {
        const reg = await navigator.serviceWorker.ready;
        await reg.sync.register(tag);
        this.logLine(this.$("[data-log]"), this.s("registered", { tag }), "ok");
      } else {
        throw new Error("no service worker");
      }
    } catch {
      this.logLine(this.$("[data-log]"), `${this.s("registered", { tag })} · ${this.s("simulated")}`, "warn");
    }
    this.setStatus(this.s("registered", { tag }), "ok");
  }

  process() {
    const pending = this._queue.filter((m) => !m.sent);
    if (!pending.length) {
      this.logLine(this.$("[data-log]"), this.s("empty"), "warn");
      return;
    }
    this.setStatus(this.s("processing", { n: pending.length }), "info");
    pending.forEach((m, i) => {
      this.setTimeout(() => {
        m.sent = true;
        this.logLine(this.$("[data-log]"), `POST ${m.label} → 200`, "ok");
        this.paint();
        if (i === pending.length - 1) {
          this.setStatus(this.s("done", { n: pending.length }), "ok");
        }
      }, 300 + i * 260);
    });
  }

  clear() {
    this._queue = [];
    this.logLine(this.$("[data-log]"), "outbox cleared", "info");
    this.paint();
  }

  paint() {
    const queue = this.$("[data-queue]");
    if (!this._queue.length) {
      queue.innerHTML = `<span class="empty-note">${esc(this.s("empty"))}</span>`;
    } else {
      queue.innerHTML = this._queue
        .map(
          (m) =>
            `<div class="bsy-row" data-sent="${m.sent}"><b>${esc(m.label)}</b><span>${
              m.sent ? esc(this.s("sent")) : esc(this.s("queued"))
            }</span></div>`
        )
        .join("");
    }
    this.setStatus(`${this._queue.filter((m) => !m.sent).length} · ${this.state.tag || "outbox"}`, "");
  }

  update() {
    this.paint();
  }

  code() {
    return `// when a POST fails offline
await navigator.serviceWorker.ready.then((registration) =>
  registration.sync.register('${this.state.tag || "outbox"}')
);

// the service worker wakes up when the network returns
self.addEventListener('sync', (event) => {
  if (event.tag === '${this.state.tag || "outbox"}') {
    event.waitUntil(flushOutbox()); // read IndexedDB, retry, delete
  }
});

/* the queue is in IndexedDB; the tag is only
   a wake-up call. Keep a foreground retry too. */`;
  }
}

customElements.define("mww-background-sync", BackgroundSyncDemo);
export const tag = "mww-background-sync";

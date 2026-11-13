/* ==========================================================================
   <mww-badging> — Badging API
   A home screen preview that also calls the real setAppBadge().
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Home screen · badge preview",
    count: "Unread count",
    dot: "Dot instead of a number",
    apply: "Apply badge",
    clear: "Clear",
    push: "Simulate a push",
    app: "Inbox",
    mail: "Mail",
    notes: "Notes",
    store: "Store",
    applied: "setAppBadge({n})",
    appliedDot: "setAppBadge() → dot",
    cleared: "clearAppBadge()",
    pushed: "push → {n} unread",
    denied: "The browser refused the badge: {error}",
    unsupported: "Badging API unavailable outside an installed app — preview only",
    note: "The icon is a preview; the buttons also call the real API. A badge only shows when the app is installed, never in a normal tab.",
    preview: "preview",
    live: "live",
  },
  da: {
    stage: "Hjemmeskærm · badge-forhåndsvisning",
    count: "Ulæst-tal",
    dot: "Prik i stedet for tal",
    apply: "Sæt badge",
    clear: "Ryd",
    push: "Simulér et push",
    app: "Indbakke",
    mail: "Mail",
    notes: "Noter",
    store: "Butik",
    applied: "setAppBadge({n})",
    appliedDot: "setAppBadge() → prik",
    cleared: "clearAppBadge()",
    pushed: "push → {n} ulæste",
    denied: "Browseren afviste badgen: {error}",
    unsupported: "Badging API virker ikke uden for en installeret app — kun forhåndsvisning",
    note: "Ikonet er en forhåndsvisning; knapperne kalder også det rigtige API. En badge vises kun, når appen er installeret — aldrig i en almindelig fane.",
    preview: "forhåndsvisning",
    live: "live",
  },
  es: {
    stage: "Pantalla de inicio · vista previa",
    count: "No leídos",
    dot: "Punto en vez de número",
    apply: "Poner insignia",
    clear: "Quitar",
    push: "Simular un push",
    app: "Bandeja",
    mail: "Correo",
    notes: "Notas",
    store: "Tienda",
    applied: "setAppBadge({n})",
    appliedDot: "setAppBadge() → punto",
    cleared: "clearAppBadge()",
    pushed: "push → {n} sin leer",
    denied: "El navegador rechazó la insignia: {error}",
    unsupported: "La API Badging no funciona fuera de una app instalada: solo vista previa",
    note: "El icono es una vista previa; los botones también llaman a la API real. La insignia solo aparece con la app instalada, nunca en una pestaña normal.",
    preview: "vista previa",
    live: "en vivo",
  },
  ch: {
    stage: "主屏幕 · 角标预览",
    count: "未读数",
    dot: "用圆点代替数字",
    apply: "设置角标",
    clear: "清除",
    push: "模拟一条推送",
    app: "收件箱",
    mail: "邮件",
    notes: "笔记",
    store: "商店",
    applied: "setAppBadge({n})",
    appliedDot: "setAppBadge() → 圆点",
    cleared: "clearAppBadge()",
    pushed: "push → {n} 条未读",
    denied: "浏览器拒绝了角标：{error}",
    unsupported: "已安装应用之外没有 Badging API——仅预览",
    note: "图标是预览；按钮也会调用真实 API。角标只在应用安装后显示，普通标签页里不会出现。",
    preview: "预览",
    live: "实时",
  },
};

export class BadgingDemo extends DemoElement {
  static demo = "badging";
  static prefix = "bd";
  static defaults = { count: 3, dot: false };
  static strings = STR;

  static css = `
    .bd-grid { display: grid; gap: .8rem; place-items: center; }
    @container lab (min-width: 44rem) { .bd-grid { grid-template-columns: minmax(0,15rem) minmax(0,1fr); align-items: start; } }

    .bd-phone { position: relative; width: 100%; max-width: 230px; aspect-ratio: 9 / 16; border-radius: 28px; border: 6px solid #1c2026; background: linear-gradient(170deg, #121a24, #0a0d12); overflow: hidden; box-shadow: 0 24px 50px -30px #000, 0 0 0 1px #2a313b; }
    .bd-wall { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.12) 1px, transparent 1px); background-size: 30px 30px; opacity: .12; }
    .bd-notch { position: absolute; top: 7px; left: 50%; translate: -50% 0; width: 62px; height: 15px; border-radius: 9px; background: #05070a; }
    .bd-apps { position: relative; display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem .8rem; padding: 2.6rem 1.1rem 1rem; }
    .bd-app { display: grid; justify-items: center; gap: .3rem; font-size: .55rem; color: var(--dim); }
    .bd-ico { position: relative; width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: linear-gradient(150deg, #2a323d, #171d25); border: 1px solid rgba(255,255,255,.09); color: var(--text); }
    .bd-ico svg { width: 20px; height: 20px; }
    .bd-app[data-main="true"] .bd-ico { background: linear-gradient(150deg, #c9ff4a, #82c422); color: #0a0c0f; border-color: rgba(201,255,74,.5); }
    .bd-badge { position: absolute; top: -6px; right: -7px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; background: #ff4d4f; color: #fff; font-family: var(--font-sans); font-size: 10px; font-weight: 700; display: grid; place-items: center; box-shadow: 0 0 0 2px #0a0d12; }
    .bd-badge[data-dot="true"] { width: 11px; min-width: 11px; height: 11px; padding: 0; border-radius: 50%; }
    .bd-badge[hidden] { display: none; }

    .bd-side { display: grid; gap: .55rem; align-content: start; }
    .bd-explain { padding: .6rem .7rem; border: 1px solid var(--line-soft); border-radius: var(--r-2); background: var(--well); font-size: .74rem; line-height: 1.5; color: var(--dim); }
    .bd-explain code { font-family: var(--font-mono); font-size: .68rem; color: var(--accent); }
  `;

  controls() {
    return `
      ${this.range({ key: "count", label: this.s("count"), min: 0, max: 99, step: 1 })}
      ${this.toggle({ key: "dot", label: this.s("dot") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="bd-grid">
      <div class="bd-phone">
        <div class="bd-wall"></div>
        <div class="bd-notch"></div>
        <div class="bd-apps">
          <div class="bd-app" data-main="true">
            <div class="bd-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="bd-badge" data-badge>3</span>
            </div>
            <span>${esc(this.s("app"))}</span>
          </div>
          <div class="bd-app"><div class="bd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 8h18"/></svg></div><span>${esc(this.s("mail"))}</span></div>
          <div class="bd-app"><div class="bd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h6"/></svg></div><span>${esc(this.s("notes"))}</span></div>
          <div class="bd-app"><div class="bd-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg></div><span>${esc(this.s("store"))}</span></div>
        </div>
      </div>

      <div class="bd-side">
        <div class="bd-explain" data-explain></div>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="apply">${esc(this.s("apply"))}</button>
          <button class="btn tiny" type="button" data-action="push">${esc(this.s("push"))}</button>
          <button class="btn ghost tiny" type="button" data-action="clear">${esc(this.s("clear"))}</button>
        </div>
        <div class="log" data-log role="log"></div>
      </div>
    </div>`;
  }

  afterRender() {
    this.$('[data-action="apply"]').addEventListener("click", () => this.apply());
    this.$('[data-action="push"]').addEventListener("click", () => this.push());
    this.$('[data-action="clear"]').addEventListener("click", () => this.clear());
  }

  async apply() {
    const dot = this.state.dot;
    const n = this.state.count;
    if (!dot && n === 0) return this.clear();
    try {
      if (!navigator.setAppBadge) throw new Error("not supported");
      if (dot) await navigator.setAppBadge();
      else await navigator.setAppBadge(n);
      this.logLine(this.$("[data-log]"), dot ? this.s("appliedDot") : this.s("applied", { n }), "ok");
      this.setStatus(this.s("live"), "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), this.s("applied", { n }), "info");
      this.logLine(this.$("[data-log]"), this.s("denied", { error: error.message }), "warn");
      this.setStatus(this.s("preview"), "warn");
    }
  }

  async clear() {
    try {
      await navigator.clearAppBadge?.();
      this.logLine(this.$("[data-log]"), this.s("cleared"), "ok");
    } catch {
      this.logLine(this.$("[data-log]"), this.s("cleared"), "info");
    }
    this.setStatus(this.s("preview"), "");
  }

  async push() {
    this.set("count", Math.min(99, this.state.count + 1));
    this.logLine(this.$("[data-log]"), this.s("pushed", { n: this.state.count }), "info");
    await this.apply();
  }

  paintBadge() {
    const badge = this.$("[data-badge]");
    if (!badge) return;
    const hidden = !this.state.dot && this.state.count === 0;
    badge.hidden = hidden;
    badge.dataset.dot = String(this.state.dot);
    badge.textContent = this.state.dot ? "" : String(this.state.count);
  }

  update() {
    this.paintBadge();
    const explain = this.$("[data-explain]");
    if (explain) {
      explain.innerHTML = this.state.dot
        ? `<code>await navigator.setAppBadge()</code><br>${esc(this.s("dot"))}`
        : `<code>await navigator.setAppBadge(${this.state.count})</code><br>${esc(this.s("count"))}`;
    }
    this.setStatus(
      probe.badging() ? this.s("live") : this.s("preview"),
      probe.badging() ? "ok" : "warn"
    );
  }

  code() {
    return `// the app decides what the number means
const unread = ${this.state.count};

${this.state.dot ? "await navigator.setAppBadge();          // a plain dot" : `await navigator.setAppBadge(${this.state.count});       // a count`}
await navigator.clearAppBadge();        // when everything is read

// usually from a push, inside the service worker
self.addEventListener('push', (event) => {
  const payload = event.data?.json() ?? {};
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(payload.title, { body: payload.body }),
      navigator.setAppBadge(payload.unread),
    ])
  );
});

// and on visibilitychange once the user has caught up
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') navigator.clearAppBadge();
});`;
  }
}

customElements.define("mww-badging", BadgingDemo);
export const tag = "mww-badging";

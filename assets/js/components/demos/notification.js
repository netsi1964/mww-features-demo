/* ==========================================================================
   <mww-notification> — the `navigate` option on notifications
   Compose a notification, click it in the simulator, watch who handles it.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Notification composer",
    title: "Title",
    body: "Body",
    url: "navigate URL",
    actions: "Actions",
    none: "none",
    one: "1 action",
    two: "2 actions",
    show: "Show notification",
    simulate: "Simulate a click",
    tapAction: "Simulate an action click",
    appName: "What PWA Can Do Today",
    now: "now",
    ok: "OK",
    close: "Close",
    swAsleep: "service worker · asleep",
    swAwake: "service worker · started",
    handledBy: "handled by",
    browserProcess: "browser process",
    worker: "service worker",
    verdictNav: "The browser opens {url} by itself. The service worker is never started.",
    verdictNoNav: "Without navigate, the click wakes the service worker and runs notificationclick.",
    verdictAction: "The action carries its own navigate target, so the worker stays asleep.",
    noNav: "no navigate URL — the worker handles it",
    note: "The card is a simulation of the platform UI; the “Show notification” button uses the real API. Actions and navigate only take effect from a service worker registration.",
    requested: "Permission: {state}",
    blocked: "Notifications are blocked for this origin.",
    granted: "granted",
    denied: "denied",
    default: "not decided",
    opened: "→ would open {url}",
    previewOnly: "Preview only — this browser can't show real notifications here.",
    supported: "Notification API available",
    unsupported: "Notification API unavailable",
    hintActions: "Safari renders no action buttons, so keep the main action in navigate.",
  },
  da: {
    stage: "Notifikations-komponist",
    title: "Titel",
    body: "Tekst",
    url: "navigate-URL",
    actions: "Handlinger",
    none: "ingen",
    one: "1 handling",
    two: "2 handlinger",
    show: "Vis notifikation",
    simulate: "Simulér et klik",
    tapAction: "Simulér et klik på en handling",
    appName: "What PWA Can Do Today",
    now: "nu",
    ok: "OK",
    close: "Luk",
    swAsleep: "service worker · sover",
    swAwake: "service worker · startet",
    handledBy: "håndteres af",
    browserProcess: "browserprocessen",
    worker: "service worker",
    verdictNav: "Browseren åbner {url} af sig selv. Service workeren bliver aldrig startet.",
    verdictNoNav: "Uden navigate vækker klikket service workeren og kører notificationclick.",
    verdictAction: "Handlingen har sit eget navigate-mål, så workeren bliver liggende.",
    noNav: "ingen navigate-URL — workeren håndterer det",
    note: "Kortet simulerer platformens UI; knappen “Vis notifikation” bruger det rigtige API. Handlinger og navigate virker først fra en service worker-registrering.",
    requested: "Tilladelse: {state}",
    blocked: "Notifikationer er blokeret for dette origin.",
    granted: "givet",
    denied: "afvist",
    default: "ikke besluttet",
    opened: "→ ville åbne {url}",
    previewOnly: "Kun forhåndsvisning — denne browser kan ikke vise rigtige notifikationer her.",
    supported: "Notification-API tilgængeligt",
    unsupported: "Notification-API utilgængeligt",
    hintActions: "Safari viser ingen handlingsknapper, så læg hovedhandlingen i navigate.",
  },
  es: {
    stage: "Compositor de notificaciones",
    title: "Título",
    body: "Texto",
    url: "URL de navigate",
    actions: "Acciones",
    none: "ninguna",
    one: "1 acción",
    two: "2 acciones",
    show: "Mostrar notificación",
    simulate: "Simular un clic",
    tapAction: "Simular clic en una acción",
    appName: "What PWA Can Do Today",
    now: "ahora",
    ok: "OK",
    close: "Cerrar",
    swAsleep: "service worker · dormido",
    swAwake: "service worker · iniciado",
    handledBy: "gestionado por",
    browserProcess: "el proceso del navegador",
    worker: "el service worker",
    verdictNav: "El navegador abre {url} por su cuenta. El service worker nunca arranca.",
    verdictNoNav: "Sin navigate, el clic despierta al service worker y ejecuta notificationclick.",
    verdictAction: "La acción lleva su propio destino navigate, así que el worker sigue dormido.",
    noNav: "sin URL navigate: lo gestiona el worker",
    note: "La tarjeta simula la interfaz de la plataforma; el botón «Mostrar notificación» usa la API real. Las acciones y navigate solo actúan desde un service worker registrado.",
    requested: "Permiso: {state}",
    blocked: "Las notificaciones están bloqueadas para este origen.",
    granted: "concedido",
    denied: "denegado",
    default: "sin decidir",
    opened: "→ abriría {url}",
    previewOnly: "Solo vista previa: este navegador no puede mostrar notificaciones reales aquí.",
    supported: "API Notification disponible",
    unsupported: "API Notification no disponible",
    hintActions: "Safari no muestra botones de acción, así que deja la acción principal en navigate.",
  },
  ch: {
    stage: "通知编辑器",
    title: "标题",
    body: "正文",
    url: "navigate URL",
    actions: "操作",
    none: "无",
    one: "1 个操作",
    two: "2 个操作",
    show: "显示通知",
    simulate: "模拟点击",
    tapAction: "模拟点击操作",
    appName: "What PWA Can Do Today",
    now: "刚刚",
    ok: "好",
    close: "关闭",
    swAsleep: "service worker · 休眠",
    swAwake: "service worker · 已启动",
    handledBy: "处理者",
    browserProcess: "浏览器进程",
    worker: "service worker",
    verdictNav: "浏览器自己打开 {url}，service worker 从不启动。",
    verdictNoNav: "没有 navigate 时，点击会唤醒 service worker 并执行 notificationclick。",
    verdictAction: "操作带有自己的 navigate 目标，所以 worker 继续休眠。",
    noNav: "没有 navigate URL——由 worker 处理",
    note: "卡片是平台界面的模拟；「显示通知」按钮使用真实 API。操作和 navigate 只有在 service worker 注册后才会生效。",
    requested: "权限：{state}",
    blocked: "此来源的通知已被阻止。",
    granted: "已授予",
    denied: "已拒绝",
    default: "未决定",
    opened: "→ 将打开 {url}",
    previewOnly: "仅预览——此浏览器无法在这里显示真实通知。",
    supported: "Notification API 可用",
    unsupported: "Notification API 不可用",
    hintActions: "Safari 不渲染操作按钮，所以把主要操作放进 navigate。",
  },
};

export class NotificationDemo extends DemoElement {
  static demo = "notification";
  static prefix = "nt";
  static defaults = {
    title: "Your report is ready",
    body: "Q3 is 12% ahead of plan. Tap to open the dashboard.",
    url: "https://whatpwacando.today/notifications",
    actions: "2",
  };
  static strings = STR;

  static css = `
    .nt-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .nt-grid { grid-template-columns: minmax(0,1.05fr) minmax(0,.95fr); } }

    .nt-lock { position: relative; border: 1px solid var(--line); border-radius: var(--r-3); padding: .85rem .7rem 1rem; background: radial-gradient(120% 100% at 50% 0%, #1a2230, #0b0e13 70%); overflow: hidden; }
    .nt-lock::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,.14) 1px, transparent 1px); background-size: 34px 34px; opacity: .18; }
    .nt-clock { position: relative; text-align: center; margin-bottom: .8rem; }
    .nt-clock strong { display: block; font-size: 1.7rem; font-weight: 300; letter-spacing: .01em; line-height: 1; }
    .nt-clock span { font-family: var(--font-mono); font-size: .55rem; letter-spacing: .16em; text-transform: uppercase; color: var(--faint); }
    .nt-card { position: relative; border-radius: 14px; background: rgba(255,255,255,.94); color: #14171c; padding: .6rem .65rem; box-shadow: 0 16px 40px -22px #000; backdrop-filter: blur(8px); animation: nt-in 320ms var(--ease-out) both; }
    @keyframes nt-in { from { opacity: 0; transform: translateY(-8px) scale(.985); } }
    .nt-card-head { display: flex; align-items: center; gap: .4rem; font-size: .58rem; color: #5c626b; margin-bottom: .3rem; }
    .nt-appicon { width: 15px; height: 15px; border-radius: 4px; background: linear-gradient(140deg, #c9ff4a, #7bd12f); color: #0a0c0f; display: grid; place-items: center; font-size: .5rem; font-weight: 700; font-family: var(--font-mono); }
    .nt-card-head .spacer { flex: 1; }
    .nt-card h4 { margin: 0 0 .12rem; font-size: .78rem; font-weight: 600; letter-spacing: -.01em; }
    .nt-card p { margin: 0; font-size: .68rem; line-height: 1.4; color: #3d434c; }
    .nt-actions { display: flex; gap: .3rem; margin-top: .5rem; padding-top: .4rem; border-top: 1px solid rgba(0,0,0,.08); }
    .nt-actions button { appearance: none; border: 0; background: none; padding: .2rem .3rem; font-size: .64rem; font-weight: 600; color: #2d62d8; cursor: pointer; border-radius: 4px; }
    .nt-actions button:hover { background: rgba(45,98,216,.08); }
    .nt-sim { position: absolute; right: .4rem; top: .4rem; font-family: var(--font-mono); font-size: .5rem; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.4); }

    .nt-verdict { display: grid; gap: .35rem; padding: .55rem .65rem; border-radius: var(--r-2); border: 1px solid var(--line-soft); background: rgba(0,0,0,.24); font-size: .72rem; line-height: 1.5; color: var(--dim); }
    .nt-verdict strong { color: var(--text); font-weight: 500; }
    .nt-flow { display: flex; align-items: center; gap: .35rem; flex-wrap: wrap; font-family: var(--font-mono); font-size: .58rem; color: var(--faint); }
    .nt-flow b { color: var(--accent); font-weight: 500; }
    .nt-arrow { color: var(--line-bright); }

    .nt-side { display: grid; gap: .5rem; align-content: start; }
  `;

  controls() {
    return `
      ${this.text({ key: "title", label: this.s("title") })}
      ${this.text({ key: "body", label: this.s("body") })}
      ${this.text({ key: "url", label: this.s("url"), placeholder: "https://…" })}
      ${this.select({
        key: "actions",
        label: this.s("actions"),
        options: [
          { value: "0", label: this.s("none") },
          { value: "1", label: this.s("one") },
          { value: "2", label: this.s("two") },
        ],
      })}
      <span class="field-hint">${esc(this.s("hintActions"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="nt-grid">
        <div class="nt-lock">
          <span class="nt-sim">${esc(this.s("handledBy"))}</span>
          <div class="nt-clock"><strong>09:41</strong><span>${esc(this.s("now"))}</span></div>
          <article class="nt-card" data-card>
            <div class="nt-card-head">
              <span class="nt-appicon">M</span>
              <span data-app>${esc(this.s("appName"))}</span>
              <span class="spacer"></span>
              <span>${esc(this.s("now"))}</span>
            </div>
            <h4 data-title></h4>
            <p data-body></p>
            <div class="nt-actions" data-actions></div>
          </article>
        </div>

        <div class="nt-side">
          <div class="nt-verdict" data-verdict></div>
          <div class="row">
            <button class="btn accent tiny" type="button" data-action="show">${esc(this.s("show"))}</button>
            <button class="btn tiny" type="button" data-action="click">${esc(this.s("simulate"))}</button>
          </div>
          <div class="nt-flow">
            <span>click</span><span class="nt-arrow">→</span>
            <b data-handler>…</b><span class="nt-arrow">→</span>
            <span data-dest>…</span>
          </div>
          <div class="badge" data-agent data-tone="warn">${esc(this.s("swAsleep"))}</div>
          <div class="log" data-log role="log"></div>
        </div>
      </div>`;
  }

  afterRender() {
    this.$('[data-action="show"]').addEventListener("click", () => this.show());
    this.$('[data-action="click"]').addEventListener("click", () => this.simulateClick());
    this.$("[data-actions]").addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn) this.simulateAction(btn.dataset.action);
    });
    this.paint();
  }

  paint() {
    const title = this.$("[data-title]");
    const body = this.$("[data-body]");
    if (!title) return;
    title.textContent = this.state.title || "—";
    body.textContent = this.state.body || "";

    const count = Number(this.state.actions);
    const labels = count === 0 ? [] : count === 1 ? [this.s("ok")] : [this.s("ok"), this.s("close")];
    this.$("[data-actions]").innerHTML = labels
      .map(
        (label, i) =>
          `<button type="button" data-action="${i === 0 ? "confirm" : "close"}">${esc(label)}</button>`
      )
      .join("");
    this.$("[data-actions]").hidden = !labels.length;

    const hasNav = Boolean(this.state.url.trim());
    this.$("[data-verdict]").innerHTML = hasNav
      ? `<strong>${esc(this.s("browserProcess"))}</strong> — ${esc(this.s("verdictNav", { url: this.state.url }))}`
      : `<strong>${esc(this.s("worker"))}</strong> — ${esc(this.s("verdictNoNav"))}`;
    this.$("[data-handler]").textContent = hasNav ? this.s("browserProcess") : this.s("worker");
    this.$("[data-dest]").textContent = hasNav
      ? this.state.url
      : `notificationclick → clients.openWindow(url)`;
    const agent = this.$("[data-agent]");
    agent.textContent = hasNav ? this.s("swAsleep") : this.s("swAwake");
    agent.dataset.tone = hasNav ? "ok" : "info";
    this.setStatus(
      probe.notification() ? this.s("supported") : this.s("unsupported"),
      probe.notification() ? "ok" : "bad"
    );
  }

  update() {
    this.paint();
  }

  options() {
    const opts = {
      body: this.state.body,
      icon: "/icons/icon-192.png",
      data: { dateOfArrival: Date.now(), url: this.state.url },
    };
    if (this.state.url.trim()) opts.navigate = this.state.url;
    const count = Number(this.state.actions);
    if (count > 0) {
      opts.actions = [{ action: "confirm", title: this.s("ok") }];
      if (this.state.url.trim()) opts.actions[0].navigate = this.state.url;
      if (count > 1) opts.actions.push({ action: "close", title: this.s("close") });
    }
    return opts;
  }

  async show() {
    if (!probe.notification()) {
      this.toast(this.s("previewOnly"));
      return;
    }
    let perm = Notification.permission;
    if (perm === "default") {
      try {
        perm = await Notification.requestPermission();
      } catch {
        perm = "denied";
      }
    }
    this.logLine(
      this.$("[data-log]"),
      this.s("requested", { state: this.s(perm) || perm }),
      perm === "granted" ? "ok" : "warn"
    );
    if (perm !== "granted") {
      this.toast(this.s("blocked"));
      return;
    }
    try {
      new Notification(this.state.title || this.s("title"), this.options());
      this.logLine(this.$("[data-log]"), "new Notification(title, options)", "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), String(error?.message || error), "bad");
    }
  }

  simulateClick() {
    const hasNav = Boolean(this.state.url.trim());
    this.logLine(
      this.$("[data-log]"),
      hasNav ? this.s("opened", { url: this.state.url }) : "notificationclick → service worker",
      hasNav ? "ok" : "info"
    );
    this.flash();
  }

  simulateAction(action) {
    const hasNav = Boolean(this.state.url.trim());
    this.logLine(
      this.$("[data-log]"),
      hasNav
        ? `${action} → ${this.s("verdictAction")}`
        : `${action} → notificationclick with event.action = '${action}'`,
      hasNav ? "ok" : "info"
    );
    this.flash();
  }

  flash() {
    const card = this.$("[data-card]");
    card.classList.remove("flash");
    void card.offsetWidth;
    card.classList.add("flash");
  }

  code() {
    const opts = this.options();
    const lines = [
      "// from the service worker — no notificationclick handler needed",
      "await self.registration.showNotification(title, {",
      `  body: ${JSON.stringify(opts.body)},`,
      `  icon: '/icons/icon-192.png',`,
      `  data: { url: ${JSON.stringify(this.state.url)} },`,
    ];
    if (opts.navigate) lines.push(`  navigate: ${JSON.stringify(opts.navigate)},`);
    if (opts.actions) {
      lines.push("  actions: [");
      opts.actions.forEach((a) => {
        lines.push(
          `    { action: ${JSON.stringify(a.action)}, title: ${JSON.stringify(a.title)}${a.navigate ? `, navigate: ${JSON.stringify(a.navigate)}` : ""} },`
        );
      });
      lines.push("  ],");
    }
    lines.push("});");
    if (!opts.navigate) {
      lines.push("", "// no navigate → the click starts the worker:", "self.addEventListener('notificationclick', (event) => {", "  event.notification.close();", "  event.waitUntil(clients.openWindow('/inbox'));", "});");
    }
    return lines.join("\n");
  }
}

customElements.define("mww-notification", NotificationDemo);
export const tag = "mww-notification";

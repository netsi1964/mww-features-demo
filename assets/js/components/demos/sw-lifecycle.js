/* ==========================================================================
   <mww-sw-lifecycle> — service worker lifecycle simulator
   Deploy v2, open tabs, close them, force skipWaiting, watch what breaks.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Worker v1 → v2",
    versioned: "Version constant in the worker",
    cacheVersioned: "Versioned cache + cache.match()",
    skipWaiting: "skipWaiting()",
    claim: "clients.claim()",
    deploy: "Deploy v2",
    addTab: "+ Open a tab",
    closeAll: "Close all clients",
    navigate: "Navigate",
    restart: "Restart",
    idle: "not deployed",
    installing: "installing",
    waiting: "waiting",
    active: "active",
    clients: "Clients",
    v1: "worker v1",
    v2: "worker v2",
    lifecycle: "lifecycle",
    stepInstall: "install",
    stepWait: "wait",
    stepActive: "activate",
    verdictIdle: "Only the HTML and CSS changed — the browser sees a byte-identical service worker and does nothing.",
    verdictWaiting: "v2 is installed and waiting for all {n} client(s) to go away. Close every tab or navigate them elsewhere.",
    verdictBroken: "v2 took over while {n} tab(s) still run v1 code. A dynamic import of a deleted file now fails.",
    verdictStale: "The new worker reads an old cache: caches.match() searched every cache. Serve from a versioned cache instead.",
    verdictClean: "Clean update: versioned cache, no forced swap, old clients finished before v2 took over.",
    verdictLive: "Update is live and safe. Old cache was deleted only after the last client said goodbye.",
    logNone: "no update detected (byte comparison)",
    logDeploy: "deployed service-worker.js → v2",
    logInstall: "install → precaching the app shell",
    logWait: "installed, but clients are still open → waiting",
    logSkip: "skipWaiting() → v2 activates immediately",
    logActivate: "activate → v2 controls clients",
    logClose: "clients closed → v2 can activate",
    logNavigate: "navigate → still served by v1",
    logClaim: "clients.claim() → v2 also controls old clients",
    logTab: "opened a new tab",
    note: "This is a deterministic simulation of the real lifecycle. Toggle the switches to reproduce each bug from the issue, then deploy.",
    noClaim: "claim() only matters for clients that were never controlled by a worker.",
    cacheName: "pwa_cache_{v}",
  },
  da: {
    stage: "Worker v1 → v2",
    versioned: "Versionskonstant i workeren",
    cacheVersioned: "Versioneret cache + cache.match()",
    skipWaiting: "skipWaiting()",
    claim: "clients.claim()",
    deploy: "Deploy v2",
    addTab: "+ Åbn en fane",
    closeAll: "Luk alle klienter",
    navigate: "Navigér",
    restart: "Genstart",
    idle: "ikke deployet",
    installing: "installerer",
    waiting: "venter",
    active: "aktiv",
    clients: "Klienter",
    v1: "worker v1",
    v2: "worker v2",
    lifecycle: "livscyklus",
    stepInstall: "install",
    stepWait: "wait",
    stepActive: "activate",
    verdictIdle: "Kun HTML og CSS er ændret — browseren ser en byte-identisk service worker og gør ingenting.",
    verdictWaiting: "v2 er installeret og venter på, at alle {n} klient(er) forsvinder. Luk hver fane eller navigér dem væk.",
    verdictBroken: "v2 overtog, mens {n} fane(r) stadig kører v1-kode. Et dynamisk import af en slettet fil fejler nu.",
    verdictStale: "Den nye worker læser et gammelt cache: caches.match() søgte i alle caches. Servér fra et versioneret cache i stedet.",
    verdictClean: "Ren opdatering: versioneret cache, ingen tvungen swap, gamle klienter var færdige før v2.",
    verdictLive: "Opdateringen er live og sikker. Det gamle cache blev først slettet, da den sidste klient sagde farvel.",
    logNone: "ingen opdatering fundet (byte-sammenligning)",
    logDeploy: "deployede service-worker.js → v2",
    logInstall: "install → precacher app-shellet",
    logWait: "installeret, men klienter er stadig åbne → waiting",
    logSkip: "skipWaiting() → v2 aktiverer med det samme",
    logActivate: "activate → v2 styrer klienterne",
    logClose: "klienter lukket → v2 kan aktivere",
    logNavigate: "navigér → serveres stadig af v1",
    logClaim: "clients.claim() → v2 styrer også gamle klienter",
    logTab: "åbnede en ny fane",
    note: "Dette er en deterministisk simulation af den rigtige livscyklus. Skru på kontakterne for at genskabe hver fejl fra udgaven, og deploy så.",
    noClaim: "claim() betyder kun noget for klienter, der aldrig har været styret af en worker.",
    cacheName: "pwa_cache_{v}",
  },
  es: {
    stage: "Worker v1 → v2",
    versioned: "Constante de versión en el worker",
    cacheVersioned: "Caché versionada + cache.match()",
    skipWaiting: "skipWaiting()",
    claim: "clients.claim()",
    deploy: "Desplegar v2",
    addTab: "+ Abrir una pestaña",
    closeAll: "Cerrar todos los clientes",
    navigate: "Navegar",
    restart: "Reiniciar",
    idle: "sin desplegar",
    installing: "instalando",
    waiting: "esperando",
    active: "activo",
    clients: "Clientes",
    v1: "worker v1",
    v2: "worker v2",
    lifecycle: "ciclo de vida",
    stepInstall: "install",
    stepWait: "wait",
    stepActive: "activate",
    verdictIdle: "Solo cambiaron HTML y CSS: el navegador ve un service worker idéntico byte a byte y no hace nada.",
    verdictWaiting: "v2 está instalado y espera a que desaparezcan los {n} cliente(s). Cierra cada pestaña o llévalas a otro sitio.",
    verdictBroken: "v2 tomó el control mientras {n} pestaña(s) siguen ejecutando código v1. Un import dinámico de un archivo borrado ahora falla.",
    verdictStale: "El nuevo worker lee una caché antigua: caches.match() buscó en todas. Sirve desde una caché versionada.",
    verdictClean: "Actualización limpia: caché versionada, sin cambio forzado, los clientes antiguos terminaron antes que v2.",
    verdictLive: "La actualización está viva y es segura. La caché antigua se borró cuando el último cliente se despidió.",
    logNone: "no se detecta actualización (comparación de bytes)",
    logDeploy: "desplegado service-worker.js → v2",
    logInstall: "install → precacheando el shell",
    logWait: "instalado, pero hay clientes abiertos → waiting",
    logSkip: "skipWaiting() → v2 se activa de inmediato",
    logActivate: "activate → v2 controla los clientes",
    logClose: "clientes cerrados → v2 puede activarse",
    logNavigate: "navegar → v1 sigue sirviendo",
    logClaim: "clients.claim() → v2 también controla a los antiguos",
    logTab: "pestaña nueva abierta",
    note: "Simulación determinista del ciclo real. Activa los interruptores para reproducir cada fallo de la edición y despliega.",
    noClaim: "claim() solo importa para clientes que nunca fueron controlados.",
    cacheName: "pwa_cache_{v}",
  },
  ch: {
    stage: "Worker v1 → v2",
    versioned: "worker 里的版本常量",
    cacheVersioned: "版本化缓存 + cache.match()",
    skipWaiting: "skipWaiting()",
    claim: "clients.claim()",
    deploy: "部署 v2",
    addTab: "+ 打开标签页",
    closeAll: "关闭所有客户端",
    navigate: "导航",
    restart: "重启",
    idle: "未部署",
    installing: "安装中",
    waiting: "等待中",
    active: "已激活",
    clients: "客户端",
    v1: "worker v1",
    v2: "worker v2",
    lifecycle: "生命周期",
    stepInstall: "install",
    stepWait: "wait",
    stepActive: "activate",
    verdictIdle: "只改了 HTML 和 CSS——浏览器看到逐字节相同的 service worker，什么也不做。",
    verdictWaiting: "v2 已安装，正在等 {n} 个客户端离开。关掉每个标签页，或把它们导航到别处。",
    verdictBroken: "v2 接管时仍有 {n} 个标签页在跑 v1 代码。动态导入一个已删除的文件现在会失败。",
    verdictStale: "新 worker 读到旧缓存：caches.match() 搜遍了所有缓存。改用版本化缓存。",
    verdictClean: "干净的更新：版本化缓存、没有强制切换、旧客户端先结束再由 v2 接管。",
    verdictLive: "更新已上线且安全。旧缓存在最后一个客户端告别后才删除。",
    logNone: "没有检测到更新（逐字节比较）",
    logDeploy: "已部署 service-worker.js → v2",
    logInstall: "install → 预缓存应用外壳",
    logWait: "已安装，但客户端还开着 → waiting",
    logSkip: "skipWaiting() → v2 立即激活",
    logActivate: "activate → v2 接管客户端",
    logClose: "客户端已关闭 → v2 可以激活",
    logNavigate: "导航 → 仍由 v1 提供",
    logClaim: "clients.claim() → v2 也接管旧客户端",
    logTab: "打开了新标签页",
    note: "这是对真实生命周期的确定性模拟。切换开关复现该期里的每个 bug，然后部署看看。",
    noClaim: "claim() 只对从未被 worker 控制的客户端有意义。",
    cacheName: "pwa_cache_{v}",
  },
};

export class SwLifecycleDemo extends DemoElement {
  static demo = "swLifecycle";
  static prefix = "sw";
  static defaults = {
    versioned: true,
    cacheVersioned: false,
    skipWaiting: false,
    claim: false,
  };
  static strings = STR;

  static css = `
    .sw-work { display: grid; gap: .6rem; }
    @container lab (min-width: 44rem) { .sw-work { grid-template-columns: minmax(0,1fr) minmax(0,1fr); } }

    .sw-worker { border: 1px solid var(--line); border-radius: var(--r-2); padding: .6rem; background: rgba(0,0,0,.22); }
    .sw-worker-head { display: flex; align-items: center; justify-content: space-between; gap: .4rem; margin-bottom: .45rem; }
    .sw-worker-head strong { font-family: var(--font-mono); font-size: .68rem; font-weight: 500; color: var(--dim); }
    .sw-steps { display: flex; align-items: center; gap: 0; }
    .sw-step { flex: 1; position: relative; display: grid; justify-items: center; gap: .2rem; font-family: var(--font-mono); font-size: .5rem; color: var(--faint); text-transform: uppercase; letter-spacing: .08em; }
    .sw-step::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--line-bright); transition: all var(--dur-2) var(--ease); }
    .sw-step + .sw-step::after { content: ""; position: absolute; top: 4px; right: 50%; width: 100%; height: 1px; background: var(--line); }
    .sw-step[data-on="true"] { color: var(--accent); }
    .sw-step[data-on="true"]::before { background: var(--accent); box-shadow: 0 0 10px rgba(201,255,74,.6); }
    .sw-step[data-on="true"] + .sw-step::after { background: rgba(201,255,74,.4); }

    .sw-clients { display: flex; align-items: center; gap: .3rem; flex-wrap: wrap; }
    .sw-client { width: 28px; height: 22px; border-radius: 4px 4px 2px 2px; border: 1px solid var(--line-bright); background: rgba(255,255,255,.05); position: relative; }
    .sw-client::before { content: ""; position: absolute; left: 3px; right: 3px; top: 3px; height: 2px; background: var(--line-bright); }
    .sw-client[data-broken="true"] { border-color: var(--red); background: rgba(255,125,125,.15); }

    .sw-verdict { padding: .55rem .65rem; border-radius: var(--r-2); border: 1px solid var(--line-soft); background: rgba(0,0,0,.24); font-size: .73rem; line-height: 1.5; color: var(--dim); }
    .sw-verdict[data-tone="ok"] { border-color: rgba(95,224,140,.3); color: var(--green); background: rgba(95,224,140,.06); }
    .sw-verdict[data-tone="warn"] { border-color: rgba(255,190,92,.3); color: var(--amber); background: rgba(255,190,92,.06); }
    .sw-verdict[data-tone="bad"] { border-color: rgba(255,125,125,.32); color: var(--red); background: rgba(255,125,125,.07); }
    .sw-actions { display: flex; flex-wrap: wrap; gap: .3rem; }
    .sw-cache { display: flex; gap: .3rem; flex-wrap: wrap; }
  `;

  controls() {
    return `
      ${this.toggle({ key: "versioned", label: this.s("versioned") })}
      ${this.toggle({ key: "cacheVersioned", label: this.s("cacheVersioned") })}
      ${this.toggle({ key: "skipWaiting", label: this.s("skipWaiting") })}
      ${this.toggle({ key: "claim", label: this.s("claim") })}
      <span class="field-hint">${esc(this.s("note"))}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  stage() {
    return `
      <div class="sw-work">
        <div class="sw-worker" data-v1>
          <div class="sw-worker-head">
            <strong>${esc(this.s("v1"))}</strong>
            <span class="badge" data-tone="ok">${esc(this.s("active"))}</span>
          </div>
          <div class="sw-steps">
            <span class="sw-step" data-on="true">${esc(this.s("stepInstall"))}</span>
            <span class="sw-step" data-on="true">${esc(this.s("stepWait"))}</span>
            <span class="sw-step" data-on="true">${esc(this.s("stepActive"))}</span>
          </div>
          <div class="sw-cache" style="margin-top:.5rem"><span class="badge">pwa_cache_1</span></div>
        </div>

        <div class="sw-worker" data-v2>
          <div class="sw-worker-head">
            <strong>${esc(this.s("v2"))}</strong>
            <span class="badge" data-v2-state data-tone="warn">${esc(this.s("idle"))}</span>
          </div>
          <div class="sw-steps">
            <span class="sw-step" data-step="install">${esc(this.s("stepInstall"))}</span>
            <span class="sw-step" data-step="wait">${esc(this.s("stepWait"))}</span>
            <span class="sw-step" data-step="active">${esc(this.s("stepActive"))}</span>
          </div>
          <div class="sw-cache" style="margin-top:.5rem"><span class="badge" data-cache>pwa_cache_2</span></div>
        </div>
      </div>

      <div class="box">
        <h4 class="box-title">${esc(this.s("clients"))} · <span data-client-count>0</span></h4>
        <div class="sw-clients" data-clients></div>
      </div>

      <div class="sw-verdict" data-verdict></div>

      <div class="sw-actions">
        <button class="btn accent tiny" type="button" data-action="deploy">${esc(this.s("deploy"))}</button>
        <button class="btn tiny" type="button" data-action="tab">${esc(this.s("addTab"))}</button>
        <button class="btn tiny" type="button" data-action="close">${esc(this.s("closeAll"))}</button>
        <button class="btn ghost tiny" type="button" data-action="navigate">${esc(this.s("navigate"))}</button>
        <button class="btn ghost tiny" type="button" data-action="restart">${esc(this.s("restart"))}</button>
      </div>
      <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    this.$('[data-action="deploy"]').addEventListener("click", () => this.deploy());
    this.$('[data-action="tab"]').addEventListener("click", () => this.addTab());
    this.$('[data-action="close"]').addEventListener("click", () => this.closeAll());
    this.$('[data-action="navigate"]').addEventListener("click", () => this.navigate());
    this.$('[data-action="restart"]').addEventListener("click", () => this.restart());
    this.restart();
  }

  restart() {
    this.clearTimers();
    this._sim = { state: "idle", clients: 2, broken: false, stale: false, claimed: false };
    this.clearLog(this.$("[data-log]"));
    this.paintSim();
  }

  deploy() {
    const sim = this._sim;
    if (!this.state.versioned) {
      this.logLine(this.$("[data-log]"), this.s("logNone"), "warn");
      this.paintSim();
      return;
    }
    if (sim.state !== "idle") return;
    sim.state = "installing";
    this.logLine(this.$("[data-log]"), this.s("logDeploy"), "info");
    this.logLine(this.$("[data-log]"), this.s("logInstall"), "info");
    this.paintSim();
    this.setTimeout(() => {
      sim.state = "waiting";
      this.logLine(this.$("[data-log]"), this.s("logWait"), "warn");
      this.paintSim();
      if (this.state.skipWaiting) {
        this.logLine(this.$("[data-log]"), this.s("logSkip"), "bad");
        this.activate();
      }
    }, 550);
  }

  activate() {
    const sim = this._sim;
    sim.state = "active";
    sim.broken = this.state.skipWaiting && sim.clients > 0;
    sim.stale = !this.state.cacheVersioned;
    this.logLine(this.$("[data-log]"), this.s("logActivate"), sim.broken ? "bad" : "ok");
    if (this.state.claim) {
      sim.claimed = true;
      this.logLine(this.$("[data-log]"), this.s("logClaim"), "warn");
    }
    this.paintSim();
  }

  addTab() {
    this._sim.clients += 1;
    this.logLine(this.$("[data-log]"), this.s("logTab"), "info");
    this.paintSim();
  }

  closeAll() {
    const sim = this._sim;
    sim.clients = 0;
    this.logLine(this.$("[data-log]"), this.s("logClose"), "ok");
    if (sim.state === "waiting") {
      this.activate();
      this.setTimeout(() => {
        this._sim.clients = 1;
        this.paintSim();
      }, 500);
    }
    this.paintSim();
  }

  navigate() {
    if (this._sim.state === "waiting") {
      this.logLine(this.$("[data-log]"), this.s("logNavigate"), "warn");
    } else if (this._sim.state === "idle") {
      this.logLine(this.$("[data-log]"), this.s("logNone"), "warn");
    } else {
      this.logLine(this.$("[data-log]"), "navigate → v2 serves the document", "ok");
    }
    this.paintSim();
  }

  paintSim() {
    const sim = this._sim;
    if (!sim) return;

    const stateBadge = this.$("[data-v2-state]");
    stateBadge.textContent = this.s(sim.state === "idle" ? "idle" : sim.state);
    stateBadge.dataset.tone = sim.state === "active" ? (sim.broken ? "bad" : "ok") : sim.state === "idle" ? "warn" : "info";

    this.$$("[data-step]").forEach((step) => {
      const order = ["install", "wait", "active"];
      const stage =
        sim.state === "installing"
          ? "install"
          : sim.state === "waiting"
            ? "wait"
            : sim.state === "active"
              ? "active"
              : "none";
      step.dataset.on = String(order.indexOf(step.dataset.step) <= order.indexOf(stage));
    });

    const clients = this.$("[data-clients]");
    clients.innerHTML = Array.from({ length: sim.clients })
      .map(() => `<span class="sw-client" data-broken="${sim.broken}"></span>`)
      .join("") || `<span class="empty-note">—</span>`;
    this.$("[data-client-count]").textContent = String(sim.clients);

    const v1 = this.$("[data-v1]");
    v1.style.opacity = sim.state === "active" ? "0.55" : "1";

    this.$("[data-cache]").textContent = this.s("cacheName", { v: "2" }) + (this.state.cacheVersioned ? "" : " ⚠ shares a name");

    const verdict = this.$("[data-verdict]");
    let text = "";
    let tone = "";
    if (sim.state === "idle") {
      text = this.state.versioned ? this.s("verdictIdle") : this.s("verdictIdle");
      tone = "warn";
    } else if (sim.state === "waiting") {
      text = this.s("verdictWaiting", { n: sim.clients });
      tone = "warn";
    } else if (sim.broken) {
      text = this.s("verdictBroken", { n: sim.clients });
      tone = "bad";
    } else if (sim.stale) {
      text = this.s("verdictStale");
      tone = "warn";
    } else {
      text = sim.claimed ? this.s("verdictLive") : this.s("verdictClean");
      tone = "ok";
    }
    verdict.textContent = text;
    verdict.dataset.tone = tone;
    this.setStatus(
      `${sim.state}${sim.clients ? ` · ${sim.clients} client(s)` : ""}`,
      sim.broken ? "bad" : sim.state === "active" ? "ok" : "warn"
    );
  }

  update() {
    if (this._sim) this.paintSim();
  }

  code() {
    return `// service-worker.js
const SW_VERSION = ${this.state.versioned ? "2" : "1 /* never bump this and updates stop */"};
const CACHE = \`pwa_cache_\${SW_VERSION}\`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(['/', '/app.js', '/style.css']))
  );${this.state.skipWaiting ? "\n\n  // forces the swap even while old tabs are running\n  self.skipWaiting();" : "\n\n  // no skipWaiting(): the new worker waits for its turn"}
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );${this.state.claim ? "\n\n  // take control of pages that had no controller\n  self.clients.claim();" : ""}
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.open(CACHE).then((cache) => cache.match(event.request))
    //  ^ cache.match, not caches.match(): never read a stale cache
  );
});

// long-lived apps: ask for an update when coming back to the foreground
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible') {
    const registration = await navigator.serviceWorker.getRegistration();
    registration?.update();
  }
});`;
  }
}

customElements.define("mww-sw-lifecycle", SwLifecycleDemo);
export const tag = "mww-sw-lifecycle";

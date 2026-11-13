/* ==========================================================================
   <mww-persistent-storage> — Storage API: estimate(), persist(), persisted()
   ========================================================================== */

import { DemoElement } from "../base.js";
import { fmtBytes, probe, esc } from "../../util.js";

const STR = {
  en: {
    stage: "Quota & persistence",
    usage: "Usage",
    quota: "Quota",
    persisted: "Persisted",
    bestEffort: "Best-effort",
    request: "Request persistence",
    write: "Write {n} MB",
    clear: "Clear test data",
    chunk: "Test data size",
    itp: "Simulate 7-day ITP eviction",
    refresh: "Refresh",
    simulated: "Simulated",
    granted: "Persistent storage granted.",
    refused: "Refused. Interact more with the app, or install it, then ask again.",
    unavailable: "This browser has no StorageManager — numbers below are simulated.",
    wrote: "Wrote {size} to Cache Storage.",
    cleared: "Test data removed.",
    failed: "Writing test data failed: {error}",
    evicted: "ITP would evict this origin after 7 days without interaction — unless it is installed.",
    safe: "ITP no longer applies: storage is persistent or the app is installed.",
    note: "Try writing a few megabytes and watch usage move. persist() never shows a dialog — the browser decides from engagement and install state.",
    cache: "Cache Storage",
    storage: "Storage",
  },
  da: {
    stage: "Kvote & persistens",
    usage: "Brugt",
    quota: "Kvote",
    persisted: "Persistent",
    bestEffort: "Best effort",
    request: "Anmod om persistens",
    write: "Skriv {n} MB",
    clear: "Ryd testdata",
    chunk: "Størrelse på testdata",
    itp: "Simulér 7-dages ITP-rydning",
    refresh: "Opdater",
    simulated: "Simuleret",
    granted: "Persistent lager er givet.",
    refused: "Afvist. Brug appen mere, eller installér den, og spørg igen.",
    unavailable: "Denne browser har ingen StorageManager — tallene nedenfor er simulerede.",
    wrote: "Skrev {size} til Cache Storage.",
    cleared: "Testdata fjernet.",
    failed: "Skrivning fejlede: {error}",
    evicted: "ITP ville rydde dette origin efter 7 dage uden interaktion — medmindre det er installeret.",
    safe: "ITP gælder ikke længere: lageret er persistent, eller appen er installeret.",
    note: "Prøv at skrive nogle megabyte og se forbruget flytte sig. persist() viser aldrig en dialog — browseren vurderer ud fra engagement og installationsstatus.",
    cache: "Cache Storage",
    storage: "Lager",
  },
  es: {
    stage: "Cuota y persistencia",
    usage: "Uso",
    quota: "Cuota",
    persisted: "Persistente",
    bestEffort: "Best effort",
    request: "Solicitar persistencia",
    write: "Escribir {n} MB",
    clear: "Borrar datos de prueba",
    chunk: "Tamaño de los datos",
    itp: "Simular desalojo ITP de 7 días",
    refresh: "Actualizar",
    simulated: "Simulado",
    granted: "Almacenamiento persistente concedido.",
    refused: "Rechazado. Interactúa más con la app o instálala y vuelve a pedirlo.",
    unavailable: "Este navegador no tiene StorageManager: las cifras son simuladas.",
    wrote: "Se escribieron {size} en Cache Storage.",
    cleared: "Datos de prueba eliminados.",
    failed: "No se pudo escribir: {error}",
    evicted: "ITP desalojaría este origen tras 7 días sin interacción, salvo que esté instalado.",
    safe: "ITP ya no aplica: el almacenamiento es persistente o la app está instalada.",
    note: "Escribe unos megabytes y observa moverse el uso. persist() nunca muestra un diálogo: el navegador decide según la interacción y si está instalada.",
    cache: "Cache Storage",
    storage: "Almacenamiento",
  },
  ch: {
    stage: "配额与持久化",
    usage: "已用",
    quota: "配额",
    persisted: "持久化",
    bestEffort: "尽力保留",
    request: "申请持久化",
    write: "写入 {n} MB",
    clear: "清除测试数据",
    chunk: "测试数据大小",
    itp: "模拟 7 天 ITP 清理",
    refresh: "刷新",
    simulated: "模拟",
    granted: "已获得持久化存储权限。",
    refused: "被拒绝。多与应用互动，或安装它，然后再申请。",
    unavailable: "此浏览器没有 StorageManager——下面的数字是模拟的。",
    wrote: "已向 Cache Storage 写入 {size}。",
    cleared: "测试数据已删除。",
    failed: "写入失败：{error}",
    evicted: "开启 ITP 时，七天无交互就会清理此来源——除非已安装。",
    safe: "ITP 不再适用：存储已持久化，或应用已安装。",
    note: "写几 MB 数据，看用量变化。persist() 从不弹窗——浏览器根据互动程度和安装状态自行决定。",
    cache: "Cache Storage",
    storage: "存储",
  },
};

const CACHE = "featurelab-storage-demo";
const SIM = { usage: 48 * 1024 * 1024, quota: 2 * 1024 * 1024 * 1024 };

export class PersistentStorageDemo extends DemoElement {
  static demo = "persistentStorage";
  static prefix = "ps";
  static defaults = { chunk: 2, itp: true };
  static strings = STR;

  static css = `
    .ps-top { display: flex; align-items: flex-end; justify-content: space-between; gap: .75rem; flex-wrap: wrap; }
    .ps-usage { font-size: 1.9rem; font-weight: 600; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1; }
    .ps-usage small { font-size: .72rem; font-weight: 400; color: var(--faint); letter-spacing: 0; }
    .ps-bar { position: relative; margin-top: .55rem; }
    .ps-bar .meter { height: 10px; border-radius: 5px; }
    .ps-bar .meter > i { background: linear-gradient(90deg, var(--accent), var(--green)); }
    .ps-bar[data-risk="true"] .meter > i { background: repeating-linear-gradient(45deg, var(--amber) 0 6px, rgba(255,190,92,.45) 6px 12px); }
    .ps-scale { display: flex; justify-content: space-between; margin-top: .3rem; font-family: var(--font-mono); font-size: .6rem; color: var(--faint); }
    .ps-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .5rem; }
    .ps-cell { border: 1px solid var(--line-soft); border-radius: var(--r-1); padding: .45rem .55rem; background: rgba(0,0,0,.2); }
    .ps-cell dt { font-family: var(--font-mono); font-size: .55rem; letter-spacing: .1em; text-transform: uppercase; color: var(--faint); margin-bottom: .15rem; }
    .ps-cell dd { margin: 0; font-family: var(--font-mono); font-size: .82rem; color: var(--text); font-variant-numeric: tabular-nums; }
    .ps-warn { margin: 0; padding: .5rem .6rem; border-radius: var(--r-1); border: 1px solid rgba(255,190,92,.28); background: rgba(255,190,92,.07); font-size: .72rem; color: var(--amber); line-height: 1.45; }
    .ps-ok { margin: 0; padding: .5rem .6rem; border-radius: var(--r-1); border: 1px solid rgba(95,224,140,.25); background: rgba(95,224,140,.06); font-size: .72rem; color: var(--green); line-height: 1.45; }
    .ps-actions { display: flex; flex-wrap: wrap; gap: .35rem; }
  `;

  controls() {
    return `
      ${this.range({ key: "chunk", label: this.s("chunk"), min: 1, max: 10, step: 1, unit: " MB" })}
      ${this.toggle({ key: "itp", label: this.s("itp") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="ps-top">
        <div>
          <div class="ps-usage" data-usage>—</div>
          <div class="mono-label" style="margin-top:.2rem">${esc(this.s("usage"))} / <span data-quota>—</span></div>
        </div>
        <span class="badge" data-persisted>—</span>
      </div>
      <div class="ps-bar" data-risk="false">
        <div class="meter"><i data-bar style="--w:0%"></i></div>
        <div class="ps-scale"><span>0</span><span data-pct>0%</span><span data-quota-2>—</span></div>
      </div>
      <dl class="ps-grid">
        <div class="ps-cell"><dt>${esc(this.s("usage"))}</dt><dd data-usage-2>—</dd></div>
        <div class="ps-cell"><dt>${esc(this.s("quota"))}</dt><dd data-quota-3>—</dd></div>
        <div class="ps-cell"><dt>navigator.storage</dt><dd data-support>—</dd></div>
      </dl>
      <p class="ps-warn" data-verdict hidden></p>
      <div class="ps-actions">
        <button class="btn accent tiny" type="button" data-action="persist">${esc(this.s("request"))}</button>
        <button class="btn tiny" type="button" data-action="write">${esc(this.s("write", { n: this.state.chunk }))}</button>
        <button class="btn ghost tiny" type="button" data-action="clear">${esc(this.s("clear"))}</button>
        <button class="btn ghost tiny" type="button" data-action="refresh">${esc(this.s("refresh"))}</button>
      </div>
      <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    this.$('[data-action="persist"]').addEventListener("click", async () => {
      if (!navigator.storage?.persist) {
        this.logLine(this.$("[data-log]"), "navigator.storage.persist() is unavailable", "warn");
        return;
      }
      const granted = await navigator.storage.persist();
      this.logLine(this.$("[data-log]"), granted ? this.s("granted") : this.s("refused"), granted ? "ok" : "warn");
      this.toast(granted ? this.s("granted") : this.s("refused"));
      this.refresh();
    });
    this.$('[data-action="write"]').addEventListener("click", () => this.write());
    this.$('[data-action="clear"]').addEventListener("click", () => this.clear());
    this.$('[data-action="refresh"]').addEventListener("click", () => this.refresh());
    this.refresh();
  }

  async refresh() {
    let usage = SIM.usage;
    let quota = SIM.quota;
    let persisted = false;
    let real = false;

    if (probe.storage()) {
      try {
        const est = await navigator.storage.estimate();
        usage = est.usage || 0;
        quota = est.quota || SIM.quota;
        real = true;
      } catch {
        real = false;
      }
      try {
        persisted = await navigator.storage.persisted();
      } catch {
        persisted = false;
      }
    }

    this._usage = usage;
    this._quota = quota;
    this._persisted = persisted;

    const pct = Math.min(100, (usage / quota) * 100);
    this.$("[data-usage]").textContent = fmtBytes(usage);
    this.$("[data-quota]").textContent = fmtBytes(quota);
    this.$("[data-quota-2]").textContent = fmtBytes(quota);
    this.$("[data-quota-3]").textContent = fmtBytes(quota);
    this.$("[data-usage-2]").textContent = fmtBytes(usage);
    this.$("[data-pct]").textContent = `${pct < 0.1 && pct > 0 ? "<0.1" : pct.toFixed(1)}%`;
    this.$("[data-bar]").style.setProperty("--w", `${Math.max(pct, 0.6)}%`);
    this.$("[data-support]").textContent = real ? "live" : this.s("simulated");

    const badge = this.$("[data-persisted]");
    badge.textContent = persisted ? this.s("persisted") : this.s("bestEffort");
    badge.dataset.tone = persisted ? "ok" : "warn";

    const risky = this.state.itp && !persisted;
    this.$(".ps-bar").dataset.risk = String(risky);
    const verdict = this.$("[data-verdict]");
    verdict.hidden = !risky;
    verdict.textContent = risky ? this.s("evicted") : "";
    verdict.className = risky ? "ps-warn" : "ps-ok";

    if (!probe.storage() && !this._warned) {
      this._warned = true;
      this.logLine(this.$("[data-log]"), this.s("unavailable"), "warn");
    }
    this.setStatus(real ? "live" : this.s("simulated"), real ? "ok" : "warn");
  }

  async write() {
    const bytes = this.state.chunk * 1024 * 1024;
    try {
      if (!window.caches) throw new Error("Cache Storage unavailable");
      const cache = await caches.open(CACHE);
      const key = `/__test__/${Date.now()}-${this.state.chunk}mb`;
      await cache.put(key, new Response(new Blob([new Uint8Array(bytes)], { type: "application/octet-stream" })));
      this.logLine(this.$("[data-log]"), this.s("wrote", { size: `${this.state.chunk} MB` }), "ok");
    } catch (error) {
      this.logLine(this.$("[data-log]"), this.s("failed", { error: error.message }), "bad");
    }
    this.refresh();
  }

  async clear() {
    try {
      await caches.delete(CACHE);
      this.logLine(this.$("[data-log]"), this.s("cleared"), "ok");
    } catch {
      /* ignore */
    }
    this.refresh();
  }

  update() {
    const btn = this.$('[data-action="write"]');
    if (btn) btn.textContent = this.s("write", { n: this.state.chunk });
  }

  code() {
    const mb = this.state.chunk;
    return `// 1. Ask — there is no permission dialog, the browser decides
const granted = await navigator.storage.persist();
const persisted = await navigator.storage.persisted();

// 2. See how much room you have
const { usage, quota } = await navigator.storage.estimate();
console.log(\`\${usage} of \${quota} bytes\`);

// 3. A write that actually shows up in "usage"
const cache = await caches.open('${CACHE}');
const bytes = new Uint8Array(${mb} * 1024 * 1024);
await cache.put('/test-${mb}mb', new Response(new Blob([bytes])));

// 4. Clean up after the demo
await caches.delete('${CACHE}');

// Safari + ITP: ${this.state.itp ? "7 days without interaction would evict this origin" : "eviction simulation is off in the lab"}`;
  }
}

customElements.define("mww-persistent-storage", PersistentStorageDemo);
export const tag = "mww-persistent-storage";

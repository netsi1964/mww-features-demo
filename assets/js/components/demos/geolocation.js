/* ==========================================================================
   <mww-geolocation> — the declarative <geolocation> element
   Watch mode, accuracy modes and the validity rules, on a simulated map.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe } from "../../util.js";

const STR = {
  en: {
    stage: "Element → simulated position",
    watch: "watch",
    accuracy: "accuracymode",
    autolocate: "autolocate",
    displaymode: "displaymode",
    default: "default",
    iconOnly: "icon-only",
    approximate: "approximate",
    precise: "precise",
    cover: "Cover the element with content",
    locate: "Allow location",
    coords: "Coordinates",
    accuracyM: "Accuracy",
    valid: "isValid",
    reason: "invalidReason",
    idle: "not located",
    granted: "permission granted",
    denied: "permission denied",
    moving: "watch → {n} updates",
    single: "single fix",
    note: "Click the element to grant permission — click it again if you change your mind. Everything on the map is simulated; the element above it is the real thing when your browser has it.",
    unsupported: "This browser has no <geolocation> element — the control below is a stand-in.",
    validity: "valid",
    invalid: "invalid",
    covered: "obscured by other content",
    hidden: "out of the viewport",
    live: "live element",
    fake: "simulated element",
  },
  da: {
    stage: "Element → simuleret position",
    watch: "watch",
    accuracy: "accuracymode",
    autolocate: "autolocate",
    displaymode: "displaymode",
    default: "standard",
    iconOnly: "kun ikon",
    approximate: "approximate",
    precise: "precise",
    cover: "Dæk elementet med indhold",
    locate: "Tillad position",
    coords: "Koordinater",
    accuracyM: "Præcision",
    valid: "isValid",
    reason: "invalidReason",
    idle: "ikke lokaliseret",
    granted: "tilladelse givet",
    denied: "tilladelse afvist",
    moving: "watch → {n} opdateringer",
    single: "enkelt fix",
    note: "Klik på elementet for at give tilladelse — klik igen, hvis du fortryder. Alt på kortet er simuleret; elementet ovenover er det rigtige, når din browser har det.",
    unsupported: "Denne browser har ikke <geolocation>-elementet — kontrollen nedenfor er en stand-in.",
    validity: "gyldig",
    invalid: "ugyldig",
    covered: "dækket af andet indhold",
    hidden: "uden for viewport",
    live: "rigtigt element",
    fake: "simuleret element",
  },
  es: {
    stage: "Elemento → posición simulada",
    watch: "watch",
    accuracy: "accuracymode",
    autolocate: "autolocate",
    displaymode: "displaymode",
    default: "normal",
    iconOnly: "solo icono",
    approximate: "approximate",
    precise: "precise",
    cover: "Tapar el elemento con contenido",
    locate: "Permitir ubicación",
    coords: "Coordenadas",
    accuracyM: "Precisión",
    valid: "isValid",
    reason: "invalidReason",
    idle: "sin localizar",
    granted: "permiso concedido",
    denied: "permiso denegado",
    moving: "watch → {n} actualizaciones",
    single: "posición única",
    note: "Pulsa el elemento para conceder permiso y vuelve a pulsarlo si cambias de idea. Todo el mapa es simulado; el elemento de arriba es el real cuando tu navegador lo tiene.",
    unsupported: "Este navegador no tiene el elemento <geolocation>: el control de abajo es un sustituto.",
    validity: "válido",
    invalid: "inválido",
    covered: "tapado por otro contenido",
    hidden: "fuera del viewport",
    live: "elemento real",
    fake: "elemento simulado",
  },
  ch: {
    stage: "元素 → 模拟位置",
    watch: "watch",
    accuracy: "accuracymode",
    autolocate: "autolocate",
    displaymode: "displaymode",
    default: "默认",
    iconOnly: "仅图标",
    approximate: "approximate",
    precise: "precise",
    cover: "用内容遮挡元素",
    locate: "允许定位",
    coords: "坐标",
    accuracyM: "精度",
    valid: "isValid",
    reason: "invalidReason",
    idle: "尚未定位",
    granted: "已授权",
    denied: "授权被拒",
    moving: "watch → {n} 次更新",
    single: "单次定位",
    note: "点击元素授权——改变主意就再点一次。地图上的一切都是模拟的；浏览器支持时，上面那个元素是真的。",
    unsupported: "此浏览器没有 <geolocation> 元素——下面的控件是替代品。",
    validity: "有效",
    invalid: "无效",
    covered: "被其他内容遮挡",
    hidden: "移出视口",
    live: "真实元素",
    fake: "模拟元素",
  },
};

const PATH = [
  [128, 232],
  [136, 214],
  [152, 206],
  [160, 188],
  [150, 170],
  [162, 152],
  [184, 146],
  [196, 128],
  [188, 110],
];

export class GeolocationDemo extends DemoElement {
  static demo = "geolocation";
  static prefix = "geo";
  static defaults = {
    watch: true,
    accuracy: "precise",
    autolocate: true,
    displaymode: "default",
  };
  static strings = STR;

  static css = `
    .geo-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .geo-grid { grid-template-columns: minmax(0,.85fr) minmax(0,1.15fr); } }

    .geo-phone { position: relative; display: grid; gap: .6rem; padding: .7rem; border: 1px solid var(--line); border-radius: var(--r-3); background: linear-gradient(170deg, #151a22, #0d1015); }
    .geo-phone-head { display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: .55rem; letter-spacing: .12em; text-transform: uppercase; color: var(--faint); }
    .geo-element-zone { position: relative; min-height: 68px; display: grid; place-items: center; padding: .35rem; border-radius: var(--r-2); border: 1px dashed var(--line-soft); }
    .geo-overlay[hidden] { display: none; }
    .geo-overlay { position: absolute; inset: 0; display: grid; place-items: center; border-radius: var(--r-2); background: rgba(255,125,125,.16); backdrop-filter: blur(2px); color: var(--red); font-family: var(--font-mono); font-size: .55rem; text-align: center; padding: .4rem; }
    .geo-fake { appearance: none; border: 1px solid var(--line-bright); background: var(--elev-3); color: var(--text); padding: .55rem .8rem; border-radius: var(--r-pill); font-size: .74rem; display: inline-flex; align-items: center; gap: .45rem; cursor: pointer; }
    .geo-fake:hover { border-color: var(--accent); color: var(--accent); }
    .geo-fake svg { width: 15px; height: 15px; }
    .geo-fake[data-icon="true"] { padding: .5rem; border-radius: 50%; }

    .geo-map { position: relative; border: 1px solid var(--line); border-radius: var(--r-3); overflow: hidden; background: #0b0f14; aspect-ratio: 1; max-height: 21rem; min-height: 12rem; }
    .geo-map svg { width: 100%; height: 100%; display: block; }
    .geo-meta { position: absolute; left: .5rem; right: .5rem; bottom: .5rem; display: flex; justify-content: space-between; gap: .4rem; font-family: var(--font-mono); font-size: .56rem; color: var(--faint); background: rgba(6,8,10,.72); border: 1px solid var(--line-soft); border-radius: 6px; padding: .3rem .45rem; backdrop-filter: blur(8px); }
    .geo-meta b { color: var(--accent); font-weight: 500; }
    .geo-dl { display: grid; grid-template-columns: auto minmax(0,1fr); gap: .2rem .6rem; font-family: var(--font-mono); font-size: .62rem; }
    .geo-dl dt { color: var(--faint); }
    .geo-dl dd { margin: 0; color: var(--text); overflow-wrap: anywhere; }
    .geo-badge-row { display: flex; flex-wrap: wrap; gap: .3rem; }
  `;

  controls() {
    return `
      ${this.toggle({ key: "watch", label: this.s("watch") })}
      ${this.segmented({
        key: "accuracy",
        label: this.s("accuracy"),
        options: [
          { value: "approximate", label: this.s("approximate") },
          { value: "precise", label: this.s("precise") },
        ],
      })}
      ${this.toggle({ key: "autolocate", label: this.s("autolocate") })}
      ${this.segmented({
        key: "displaymode",
        label: this.s("displaymode"),
        options: [
          { value: "default", label: this.s("default") },
          { value: "icon-only", label: this.s("iconOnly") },
        ],
      })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="geo-grid">
        <div class="geo-phone">
          <div class="geo-phone-head">
            <span>whatpwacando.today</span>
            <span data-engine>${esc(probe.geolocationElement() ? this.s("live") : this.s("fake"))}</span>
          </div>
          <div class="geo-element-zone" data-zone>
            <div class="geo-overlay" data-cover hidden>${esc(this.s("covered"))}</div>
          </div>
          <div class="geo-badge-row">
            <span class="badge" data-validity>${esc(this.s("validity"))}</span>
            <span class="badge" data-count>0</span>
          </div>
          <label class="check"><input type="checkbox" data-cover-toggle> ${esc(this.s("cover"))}</label>
          <p class="field-hint">${esc(probe.geolocationElement() ? "" : this.s("unsupported"))}</p>
        </div>

        <div class="geo-map">
          <svg viewBox="0 0 280 300" role="img" aria-label="${esc(this.s("coords"))}">
            <defs>
              <pattern id="geo-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.055)" stroke-width="1"/>
              </pattern>
              <radialGradient id="geo-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="rgba(201,255,74,.22)"/>
                <stop offset="100%" stop-color="rgba(201,255,74,0)"/>
              </radialGradient>
            </defs>
            <rect width="280" height="300" fill="url(#geo-grid)"/>
            <path d="M0 214 Q70 200 110 226 T280 206" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="10"/>
            <path d="M40 0 Q60 90 40 160 T54 300" fill="none" stroke="rgba(255,255,255,.055)" stroke-width="14"/>
            <circle data-halo cx="128" cy="232" r="70" fill="url(#geo-glow)"/>
            <path data-path d="" fill="none" stroke="rgba(201,255,74,.75)" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="4 3"/>
            <circle data-acc cx="128" cy="232" r="42" fill="rgba(201,255,74,.09)" stroke="rgba(201,255,74,.45)" stroke-width="1.2"/>
            <circle data-dot cx="128" cy="232" r="5.5" fill="#c9ff4a" stroke="#07080a" stroke-width="2"/>
          </svg>
          <div class="geo-meta">
            <span data-coords>—</span>
            <span>± <b data-acc-m>—</b></span>
          </div>
        </div>
      </div>

      <dl class="geo-dl">
        <dt>isValid</dt><dd data-isvalid>—</dd>
        <dt>invalidReason</dt><dd data-reason>—</dd>
      </dl>
      <div class="log" data-log role="log"></div>`;
  }

  afterRender() {
    this._updates = 0;
    this._point = 0;
    this._covered = false;
    this.$("[data-cover-toggle]").addEventListener("change", (e) => {
      this._covered = e.target.checked;
      this.$("[data-cover]").hidden = !this._covered;
      this.paintValidity();
      this.logLine(
        this.$("[data-log]"),
        `validitystatuschange → ${this._covered ? "false" : "true"}`,
        this._covered ? "warn" : "ok"
      );
    });
    this.mountElement();
    this.startWatch();
  }

  destroy() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    this._real?.remove();
  }

  mountElement() {
    const zone = this.$("[data-zone]");
    const cover = this.$("[data-cover]");
    const supported = probe.geolocationElement();
    zone.querySelectorAll("geolocation, .geo-fake").forEach((n) => n.remove());

    let node;
    if (supported) {
      node = document.createElement("geolocation");
      node.setAttribute("accuracymode", this.state.accuracy);
      node.toggleAttribute("watch", this.state.watch);
      node.toggleAttribute("autolocate", this.state.autolocate);
      node.setAttribute("displaymode", this.state.displaymode);
      node.addEventListener("location", (event) => {
        const c = event.coords || {};
        this._updates += 1;
        this.$("[data-count]").textContent = String(this._updates);
        this.$("[data-coords]").textContent =
          `${Number(c.latitude ?? 0).toFixed(4)}, ${Number(c.longitude ?? 0).toFixed(4)}`;
        this.$("[data-acc-m]").textContent = `${Math.round(c.accuracy ?? 0)} m`;
        this.logLine(this.$("[data-log]"), `location → ±${Math.round(c.accuracy ?? 0)} m`, "ok");
      });
      node.addEventListener("validitystatuschange", () => this.paintValidity());
      this._real = node;
    } else {
      node = document.createElement("button");
      node.type = "button";
      node.className = "geo-fake";
      node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/></svg><span>${esc(this.s("locate"))}</span>`;
      node.addEventListener("click", () => {
        this._granted = !this._granted;
        this.logLine(
          this.$("[data-log]"),
          this._granted ? this.s("granted") : this.s("denied"),
          this._granted ? "ok" : "warn"
        );
        this.setStatus(this._granted ? this.s("granted") : this.s("denied"), this._granted ? "ok" : "bad");
        this.startWatch();
      });
    }
    zone.insertBefore(node, cover);
    this.paintValidity();
  }

  paintValidity() {
    const valid = !this._covered;
    const badge = this.$("[data-validity]");
    const isValid = this.$("[data-isvalid]");
    const reason = this.$("[data-reason]");
    badge.textContent = valid ? this.s("validity") : this.s("invalid");
    badge.dataset.tone = valid ? "ok" : "bad";
    if (isValid) isValid.textContent = String(valid);
    if (reason) {
      const liveReason = this._real?.invalidReason;
      reason.textContent = valid
        ? "—"
        : liveReason || this.s("covered");
    }
  }

  startWatch() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
    this._updates = 0;
    this._point = 0;
    this._history = [];

    const update = () => {
      const pts = this.state.watch ? PATH : [PATH[PATH.length - 1]];
      const p = pts[this._point % pts.length];
      this._point += 1;
      const acc = this.state.accuracy === "precise" ? 26 : 62;
      const dot = this.$("[data-dot]");
      const circle = this.$("[data-acc]");
      const halo = this.$("[data-halo]");
      if (!dot) return;
      dot.setAttribute("cx", p[0]);
      dot.setAttribute("cy", p[1]);
      circle.setAttribute("cx", p[0]);
      circle.setAttribute("cy", p[1]);
      circle.setAttribute("r", acc);
      halo.setAttribute("cx", p[0]);
      halo.setAttribute("cy", p[1]);
      if (this.state.watch) {
        this._history.push(p);
        this.$("[data-path]").setAttribute(
          "d",
          this._history.map((pt, i) => `${i ? "L" : "M"}${pt[0]} ${pt[1]}`).join(" ")
        );
      }
      this.$("[data-coords]").textContent =
        `${(55.6761 + (p[1] - 200) / 4000).toFixed(4)}, ${(12.5683 + (p[0] - 140) / 4000).toFixed(4)}`;
      this.$("[data-acc-m]").textContent = this.state.accuracy === "precise" ? "12 m" : "58 m";
      this._updates += 1;
      this.$("[data-count]").textContent = String(this._updates);
      this.setStatus(
        this.state.watch ? this.s("moving", { n: this._updates }) : this.s("single"),
        "info"
      );
    };

    update();
    if (this.state.watch) {
      this._timer = setInterval(update, 1100);
      this._cleanups.push(() => clearInterval(this._timer));
    }
  }

  update() {
    this.mountElement();
    this.startWatch();
  }

  code() {
    const attrs = [
      this.state.watch ? "watch" : "",
      this.state.autolocate ? "autolocate" : "",
      `accuracymode="${this.state.accuracy}"`,
      this.state.displaymode === "icon-only" ? `displaymode="icon-only"` : "",
    ].filter(Boolean);
    return `<!-- one element, no getUserMedia dance -->
<geolocation ${attrs.join(" ")}></geolocation>

const el = document.querySelector('geolocation');

el.addEventListener('location', ({ coords }) => {
  const { latitude, longitude, accuracy } = coords;
  draw(latitude, longitude, accuracy);
});

el.addEventListener('validitystatuschange', () => {
  if (!el.isValid) console.log(el.invalidReason);
});

// when access was denied earlier, the user just clicks again —
// no trip through the browser settings
el.addEventListener('error', (e) => console.log(e.code, e.message));`;
  }
}

customElements.define("mww-geolocation", GeolocationDemo);
export const tag = "mww-geolocation";

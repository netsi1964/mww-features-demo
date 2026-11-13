/* ==========================================================================
   <mww-manifest> — installability criteria + manifest builder
   Toggle the real requirements and watch the install dialog change.
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "manifest.json → install dialog",
    name: "name",
    shortName: "short_name",
    startUrl: "start_url",
    scope: "scope",
    icons: "icons",
    display: "display",
    override: "display_override",
    screenshots: "screenshots",
    namePh: "Acme Reports",
    shortPh: "Acme",
    iconsNone: "none",
    iconsAny: "one, any size",
    iconsBoth: "192 + 512",
    displayBrowser: "browser",
    displayStandalone: "standalone",
    displayFullscreen: "fullscreen",
    displayMinimal: "minimal-ui",
    overrideNone: "none",
    overrideWco: "window-controls-overlay",
    overrideTabbed: "tabbed",
    install: "Install",
    criteria: "Installability",
    advisories: "Advisories",
    mobile: "mobile",
    desktop: "desktop",
    dialogTitle: "Install app",
    noShots: "No screenshots for this form factor — the dialog falls back to a plain prompt.",
    shotsNote: "{n} screenshot(s) shown",
    c1: "Served over HTTPS",
    c2: "manifest.json is linked",
    c3: "name or short_name is set",
    c4: "start_url is set",
    c5: "At least one icon, any size",
    c6: "display is app-like",
    a1: "scope is set",
    a1hint: "Fixes push routing on Android and multi-app mixups on macOS.",
    a2: "form_factor on screenshots",
    a2hint: "Without it, shots only show on mobile — wide ones never reach desktop.",
    notInstallable: "This manifest is not installable.",
    installable: "Installable — beforeinstallprompt can fire.",
    note: "The checklist follows the issues, not the outdated MDN list. Screenshot behaviour is simulated per form_factor; the manifest itself is generated from your settings.",
    yes: "pass",
    no: "fail",
    warn: "note",
    dialogDesc: "Track invoices, expenses and forecasts — even offline.",
    shotsWide: "wide shot",
    shotsNarrow: "narrow shot",
  },
  da: {
    stage: "manifest.json → installationsdialog",
    name: "name",
    shortName: "short_name",
    startUrl: "start_url",
    scope: "scope",
    icons: "icons",
    display: "display",
    override: "display_override",
    screenshots: "screenshots",
    namePh: "Acme Reports",
    shortPh: "Acme",
    iconsNone: "ingen",
    iconsAny: "ét, vilkårlig størrelse",
    iconsBoth: "192 + 512",
    displayBrowser: "browser",
    displayStandalone: "standalone",
    displayFullscreen: "fullscreen",
    displayMinimal: "minimal-ui",
    overrideNone: "ingen",
    overrideWco: "window-controls-overlay",
    overrideTabbed: "tabbed",
    install: "Installer",
    criteria: "Installerbarhed",
    advisories: "Råd",
    mobile: "mobil",
    desktop: "desktop",
    dialogTitle: "Installer app",
    noShots: "Ingen screenshots til denne form factor — dialogen falder tilbage til en simpel prompt.",
    shotsNote: "{n} screenshot(s) vist",
    c1: "Serveret over HTTPS",
    c2: "manifest.json er linket",
    c3: "name eller short_name er sat",
    c4: "start_url er sat",
    c5: "Mindst ét ikon, vilkårlig størrelse",
    c6: "display er app-agtig",
    a1: "scope er sat",
    a1hint: "Løser push-ruting på Android og sammenblandede apps på macOS.",
    a2: "form_factor på screenshots",
    a2hint: "Uden den vises billeder kun på mobil — wide når aldrig desktop.",
    notInstallable: "Denne manifest kan ikke installeres.",
    installable: "Installerbar — beforeinstallprompt kan fyre.",
    note: "Tjeklisten følger udgaverne, ikke den forældede MDN-liste. Screenshot-adfærden er simuleret pr. form_factor; selve manifesten genereres fra dine indstillinger.",
    yes: "ok",
    no: "fejl",
    warn: "bemærk",
    dialogDesc: "Følg fakturaer, udgifter og prognoser — også offline.",
    shotsWide: "wide-billede",
    shotsNarrow: "narrow-billede",
  },
  es: {
    stage: "manifest.json → diálogo de instalación",
    name: "name",
    shortName: "short_name",
    startUrl: "start_url",
    scope: "scope",
    icons: "icons",
    display: "display",
    override: "display_override",
    screenshots: "screenshots",
    namePh: "Acme Reports",
    shortPh: "Acme",
    iconsNone: "ninguno",
    iconsAny: "uno, tamaño libre",
    iconsBoth: "192 + 512",
    displayBrowser: "browser",
    displayStandalone: "standalone",
    displayFullscreen: "fullscreen",
    displayMinimal: "minimal-ui",
    overrideNone: "ninguno",
    overrideWco: "window-controls-overlay",
    overrideTabbed: "tabbed",
    install: "Instalar",
    criteria: "Instalabilidad",
    advisories: "Avisos",
    mobile: "móvil",
    desktop: "escritorio",
    dialogTitle: "Instalar app",
    noShots: "No hay capturas para este form factor: el diálogo vuelve a un aviso simple.",
    shotsNote: "{n} captura(s) mostradas",
    c1: "Servido por HTTPS",
    c2: "manifest.json está enlazado",
    c3: "name o short_name definido",
    c4: "start_url definido",
    c5: "Al menos un icono, tamaño libre",
    c6: "display es tipo app",
    a1: "scope definido",
    a1hint: "Arregla el enrutado push en Android y las mezclas de apps en macOS.",
    a2: "form_factor en las capturas",
    a2hint: "Sin él, las capturas solo salen en móvil; las wide nunca llegan a escritorio.",
    notInstallable: "Este manifest no es instalable.",
    installable: "Instalable: beforeinstallprompt puede dispararse.",
    note: "La lista sigue las ediciones, no la lista obsoleta de MDN. El comportamiento de las capturas se simula por form_factor; el manifest se genera con tus ajustes.",
    yes: "ok",
    no: "falla",
    warn: "nota",
    dialogDesc: "Sigue facturas, gastos y previsiones, incluso sin conexión.",
    shotsWide: "captura wide",
    shotsNarrow: "captura narrow",
  },
  ch: {
    stage: "manifest.json → 安装对话框",
    name: "name",
    shortName: "short_name",
    startUrl: "start_url",
    scope: "scope",
    icons: "icons",
    display: "display",
    override: "display_override",
    screenshots: "screenshots",
    namePh: "Acme Reports",
    shortPh: "Acme",
    iconsNone: "无",
    iconsAny: "一个，任意尺寸",
    iconsBoth: "192 + 512",
    displayBrowser: "browser",
    displayStandalone: "standalone",
    displayFullscreen: "fullscreen",
    displayMinimal: "minimal-ui",
    overrideNone: "无",
    overrideWco: "window-controls-overlay",
    overrideTabbed: "tabbed",
    install: "安装",
    criteria: "可安装性",
    advisories: "建议",
    mobile: "移动",
    desktop: "桌面",
    dialogTitle: "安装应用",
    noShots: "此 form factor 没有截图——对话框退回简单提示。",
    shotsNote: "显示 {n} 张截图",
    c1: "通过 HTTPS 提供",
    c2: "已链接 manifest.json",
    c3: "设置了 name 或 short_name",
    c4: "设置了 start_url",
    c5: "至少一个图标，任意尺寸",
    c6: "display 是应用形态",
    a1: "设置了 scope",
    a1hint: "修好 Android 的推送路由和 macOS 上多个应用串台。",
    a2: "截图上写了 form_factor",
    a2hint: "不写就只在移动端显示——wide 截图永远到不了桌面。",
    notInstallable: "这个 manifest 无法安装。",
    installable: "可安装——beforeinstallprompt 可以触发。",
    note: "清单依据通讯，而不是过时的 MDN 列表。截图行为按 form_factor 模拟；manifest 本身根据你的设置生成。",
    yes: "通过",
    no: "失败",
    warn: "注意",
    dialogDesc: "跟踪发票、费用和预测——离线也能用。",
    shotsWide: "wide 截图",
    shotsNarrow: "narrow 截图",
  },
};

const APP_LIKE = ["standalone", "fullscreen", "minimal-ui"];
const OVERRIDES = ["window-controls-overlay", "tabbed", "standalone", "fullscreen", "minimal-ui"];

export class ManifestDemo extends DemoElement {
  static demo = "manifest";
  static prefix = "mf";
  static codeLang = "json";
  static defaults = {
    name: "Acme Reports",
    shortName: "Acme",
    startUrl: "/",
    scope: "",
    icons: "any",
    display: "standalone",
    override: "none",
    screenshots: true,
    formFactor: true,
  };
  static strings = STR;

  static css = `
    .mf-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 46rem) { .mf-grid { grid-template-columns: minmax(0,.95fr) minmax(0,1.05fr); } }

    .mf-check { display: grid; gap: .18rem; }
    .mf-row { display: grid; grid-template-columns: 1.1rem minmax(0,1fr); gap: .4rem; align-items: start; padding: .26rem .3rem; border-radius: 5px; font-size: .72rem; color: var(--dim); }
    .mf-row + .mf-row { border-top: 1px solid var(--line-soft); }
    .mf-row i { font-style: normal; font-family: var(--font-mono); font-size: .62rem; line-height: 1.5; }
    .mf-row[data-ok="true"] { color: var(--text); }
    .mf-row[data-ok="true"] i { color: var(--green); }
    .mf-row[data-ok="false"] { color: var(--red); }
    .mf-row[data-ok="false"] i { color: var(--red); }
    .mf-row[data-ok="warn"] i { color: var(--amber); }
    .mf-row small { display: block; color: var(--faint); font-size: .64rem; line-height: 1.35; }

    .mf-dialog { border: 1px solid var(--line); border-radius: var(--r-3); background: #12161d; padding: .7rem; display: grid; gap: .55rem; box-shadow: var(--shadow-1); }
    .mf-bar { display: flex; align-items: center; gap: .45rem; }
    .mf-appicon { width: 30px; height: 30px; border-radius: 8px; background: linear-gradient(150deg, var(--accent), #6fbf27); color: var(--accent-ink); display: grid; place-items: center; font-weight: 700; font-size: .78rem; }
    .mf-bar strong { font-size: .8rem; display: block; line-height: 1.2; }
    .mf-bar span { font-family: var(--font-mono); font-size: .54rem; color: var(--faint); }
    .mf-shots { display: flex; gap: .3rem; overflow: hidden; }
    .mf-shot { position: relative; flex: 0 0 auto; border-radius: 6px; border: 1px solid var(--line); background: linear-gradient(160deg, #1d2430, #11151b); display: grid; place-items: center; font-family: var(--font-mono); font-size: .48rem; color: var(--faint); text-transform: uppercase; letter-spacing: .08em; overflow: hidden; }
    .mf-shot::after { content: ""; position: absolute; inset: 6px 6px auto; height: 3px; border-radius: 2px; background: rgba(201,255,74,.35); box-shadow: 0 8px 0 rgba(255,255,255,.09), 0 16px 0 rgba(255,255,255,.06); }
    .mf-shot.narrow { width: 52px; height: 92px; }
    .mf-shot.wide { width: 118px; height: 68px; }
    .mf-desc { margin: 0; font-size: .68rem; color: var(--dim); line-height: 1.45; }
    .mf-noshots { font-size: .66rem; color: var(--amber); font-family: var(--font-mono); line-height: 1.4; }
    .mf-toggle { display: inline-flex; border: 1px solid var(--line); border-radius: var(--r-pill); padding: 2px; background: var(--bg-2); }
    .mf-toggle button { appearance: none; border: 0; background: none; padding: .25rem .55rem; border-radius: var(--r-pill); font-family: var(--font-mono); font-size: .58rem; color: var(--dim); cursor: pointer; }
    .mf-toggle button[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); }
  `;

  controls() {
    return `
      ${this.text({ key: "name", label: this.s("name"), placeholder: this.s("namePh") })}
      ${this.text({ key: "shortName", label: this.s("shortName"), placeholder: this.s("shortPh") })}
      ${this.text({ key: "startUrl", label: this.s("startUrl") })}
      ${this.text({ key: "scope", label: this.s("scope"), placeholder: "/apps/acme" })}
      ${this.select({
        key: "icons",
        label: this.s("icons"),
        options: [
          { value: "none", label: this.s("iconsNone") },
          { value: "any", label: this.s("iconsAny") },
          { value: "both", label: this.s("iconsBoth") },
        ],
      })}
      ${this.select({
        key: "display",
        label: this.s("display"),
        options: [
          { value: "standalone", label: this.s("displayStandalone") },
          { value: "browser", label: this.s("displayBrowser") },
          { value: "fullscreen", label: this.s("displayFullscreen") },
          { value: "minimal-ui", label: this.s("displayMinimal") },
        ],
      })}
      ${this.select({
        key: "override",
        label: this.s("override"),
        options: [
          { value: "none", label: this.s("overrideNone") },
          { value: "window-controls-overlay", label: this.s("overrideWco") },
          { value: "tabbed", label: this.s("overrideTabbed") },
        ],
      })}
      ${this.toggle({ key: "screenshots", label: this.s("screenshots") })}
      ${this.toggle({ key: "formFactor", label: "form_factor", hint: this.s("a2hint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `
      <div class="mf-grid">
        <div class="stack">
          <div class="box">
            <h4 class="box-title">${esc(this.s("criteria"))}</h4>
            <div class="mf-check" data-checks></div>
          </div>
          <div class="box">
            <h4 class="box-title">${esc(this.s("advisories"))}</h4>
            <div class="mf-check" data-advisories></div>
          </div>
        </div>

        <div class="stack">
          <div class="row">
            <span class="spacer"></span>
            <div class="mf-toggle" data-view>
              <button type="button" data-mode="mobile" aria-pressed="true">${esc(this.s("mobile"))}</button>
              <button type="button" data-mode="desktop" aria-pressed="false">${esc(this.s("desktop"))}</button>
            </div>
          </div>
          <div class="mf-dialog">
            <div class="mf-bar">
              <span class="mf-appicon" data-icon>A</span>
              <div style="min-width:0;flex:1">
                <strong data-dialog-name>Acme Reports</strong>
                <span>acme.example</span>
              </div>
              <button class="btn accent tiny" type="button" data-action="install">${esc(this.s("install"))}</button>
            </div>
            <div class="mf-shots" data-shots></div>
            <p class="mf-noshots" data-noshots hidden></p>
            <p class="mf-desc">${esc(this.s("dialogDesc"))}</p>
          </div>
          <span class="badge" data-outcome data-tone="ok">—</span>
        </div>
      </div>`;
  }

  afterRender() {
    this._mode = "mobile";
    this.$("[data-view]").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn) return;
      this._mode = btn.dataset.mode;
      this.$$("[data-view] button").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.mode === this._mode))
      );
      this.paint();
    });
    this.$('[data-action="install"]').addEventListener("click", () => this.paint());
    this.paint();
  }

  criteria() {
    const s = this.state;
    const appLike = APP_LIKE.includes(s.display) || OVERRIDES.includes(s.override);
    return [
      { key: "c1", ok: true },
      { key: "c2", ok: true },
      { key: "c3", ok: Boolean(s.name.trim() || s.shortName.trim()) },
      { key: "c4", ok: Boolean(s.startUrl.trim()) },
      { key: "c5", ok: s.icons !== "none" },
      { key: "c6", ok: appLike },
    ];
  }

  advisories() {
    return [
      { key: "a1", ok: this.state.scope.trim() ? true : "warn", hint: "a1hint" },
      {
        key: "a2",
        ok: !this.state.screenshots ? "warn" : this.state.formFactor ? true : "warn",
        hint: "a2hint",
      },
    ];
  }

  paint() {
    const rows = (list) =>
      list
        .map((item) => {
          const mark = item.ok === true ? "✓" : item.ok === "warn" ? "!" : "✕";
          return `<div class="mf-row" data-ok="${item.ok}">
            <i>${mark}</i>
            <span>${esc(this.s(item.key))}${item.hint ? `<small>${esc(this.s(item.hint))}</small>` : ""}</span>
          </div>`;
        })
        .join("");

    this.$("[data-checks]").innerHTML = rows(this.criteria());
    this.$("[data-advisories]").innerHTML = rows(this.advisories());

    const installable = this.criteria().every((c) => c.ok === true);
    const outcome = this.$("[data-outcome]");
    outcome.textContent = installable ? this.s("installable") : this.s("notInstallable");
    outcome.dataset.tone = installable ? "ok" : "bad";

    const title = this.state.name.trim() || this.state.shortName.trim() || "—";
    this.$("[data-dialog-name]").textContent = title;
    this.$("[data-icon]").textContent = title.slice(0, 1).toUpperCase();

    const narrow = this.state.screenshots && (this._mode === "mobile" || !this.state.formFactor);
    const wide = this.state.screenshots && this._mode === "desktop" && this.state.formFactor;
    const shots = this.$("[data-shots]");
    const noShots = this.$("[data-noshots]");

    if (!this.state.screenshots || (!narrow && !wide)) {
      shots.innerHTML = "";
      noShots.hidden = false;
      noShots.textContent = this.s("noShots");
    } else {
      const count = this._mode === "desktop" ? 3 : 5;
      const cls = this._mode === "desktop" ? "wide" : "narrow";
      const label = this._mode === "desktop" ? this.s("shotsWide") : this.s("shotsNarrow");
      shots.innerHTML = Array.from({ length: count })
        .map(() => `<span class="mf-shot ${cls}">${esc(label)}</span>`)
        .join("");
      noShots.hidden = true;
    }

    this.setStatus(
      `${installable ? "installable" : "not installable"} · ${this._mode}`,
      installable ? "ok" : "bad"
    );
  }

  update() {
    this.paint();
  }

  manifest() {
    const s = this.state;
    const m = {};
    if (s.name.trim()) m.name = s.name.trim();
    if (s.shortName.trim()) m.short_name = s.shortName.trim();
    if (s.startUrl.trim()) m.start_url = s.startUrl.trim();
    if (s.scope.trim()) m.scope = s.scope.trim();
    if (s.display) m.display = s.display;
    if (s.override !== "none") m.display_override = [s.override];
    if (s.icons !== "none") {
      m.icons =
        s.icons === "both"
          ? [
              { src: "/icons/192.png", sizes: "192x192", type: "image/png", purpose: "any" },
              { src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" },
            ]
          : [{ src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "any" }];
    }
    if (s.screenshots) {
      m.screenshots = [
        {
          src: "/shots/mobile-1.png",
          sizes: "400x822",
          type: "image/png",
          ...(s.formFactor ? { form_factor: "narrow" } : {}),
        },
        {
          src: "/shots/desktop-1.png",
          sizes: "1280x676",
          type: "image/png",
          ...(s.formFactor ? { form_factor: "wide" } : {}),
        },
      ];
    }
    return m;
  }

  code() {
    return JSON.stringify(this.manifest(), null, 2);
  }
}

customElements.define("mww-manifest", ManifestDemo);
export const tag = "mww-manifest";

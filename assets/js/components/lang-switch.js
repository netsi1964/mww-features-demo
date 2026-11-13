/* ==========================================================================
   <mww-lang-switch> — segmented language picker with a sliding pill
   ========================================================================== */

import { LANGS, t, getLang, setLang } from "../i18n.js";

const CSS = `
  :host { display: block; margin-left: auto; }
  .switch {
    position: relative;
    display: flex;
    padding: 3px;
    border: 1px solid var(--line);
    border-radius: var(--r-pill);
    background: var(--elev);
  }
  .pill {
    position: absolute;
    top: 3px;
    left: 0;
    height: calc(100% - 6px);
    border-radius: var(--r-pill);
    background: var(--accent);
    transition: transform var(--dur-2) var(--ease-out), width var(--dur-2) var(--ease-out);
    opacity: 0;
  }
  .switch[data-ready="true"] .pill { opacity: 1; }
  button {
    position: relative;
    z-index: 1;
    appearance: none;
    border: 0;
    background: transparent;
    padding: .42rem .62rem;
    border-radius: var(--r-pill);
    font-family: var(--font-mono);
    font-size: .68rem;
    font-weight: 600;
    letter-spacing: .06em;
    color: var(--dim);
    cursor: pointer;
    transition: color var(--dur-1) var(--ease);
  }
  button:hover { color: var(--text); }
  button[aria-pressed="true"] { color: var(--accent-ink); }
  @media (max-width: 720px) {
    button { padding: .4rem .5rem; font-size: .63rem; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pill { transition: none; }
  }
`;

export class LangSwitch extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this._onLang = () => this.sync();
    document.addEventListener("langchange", this._onLang);
    this._ro = new ResizeObserver(() => this.sync());
    this._ro.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener("langchange", this._onLang);
    this._ro?.disconnect();
  }

  render() {
    this.shadowRoot.innerHTML = `<style>${CSS}</style>
      <div class="switch" role="group" aria-label="${t("lang.label")}">
        ${LANGS.map(
          (l) =>
            `<button type="button" data-code="${l.code}" aria-pressed="false" title="${l.name}" lang="${l.htmlLang}">${l.label}</button>`
        ).join("")}
        <span class="pill" aria-hidden="true"></span>
      </div>`;
    this.shadowRoot.querySelectorAll("button").forEach((btn) =>
      btn.addEventListener("click", () => setLang(btn.dataset.code))
    );
    this.sync();
  }

  sync() {
    const buttons = [...this.shadowRoot.querySelectorAll("button")];
    const pill = this.shadowRoot.querySelector(".pill");
    const current = getLang();
    const active = buttons.find((b) => b.dataset.code === current) || buttons[0];
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === active)));
    const group = this.shadowRoot.querySelector(".switch");
    if (group) group.setAttribute("aria-label", t("lang.label"));
    if (!pill || !active) return;
    const width = active.offsetWidth;
    if (!width) return;
    pill.style.width = `${width}px`;
    pill.style.transform = `translateX(${active.offsetLeft}px)`;
    group.dataset.ready = "true";
  }
}

customElements.define("mww-lang-switch", LangSwitch);

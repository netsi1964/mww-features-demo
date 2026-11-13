/* ==========================================================================
   <mww-theme-toggle> — sun / moon in the masthead.
   Reads and writes ?theme=, so the state lives in the URL.
   ========================================================================== */

import { t } from "../i18n.js";
import { applyTheme, currentTheme, readTheme, toggleTheme } from "../theme.js";

const CSS = `
  :host { display: inline-flex; margin-left: auto; }
  button {
    position: relative;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: var(--elev);
    color: var(--dim);
    cursor: pointer;
    overflow: hidden;
    transition: color var(--dur-2) var(--ease), border-color var(--dur-2) var(--ease),
      background var(--dur-2) var(--ease), transform var(--dur-2) var(--ease);
  }
  button:hover {
    color: var(--text);
    border-color: var(--line-bright);
    transform: rotate(-12deg);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }
  .icon {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    transition: opacity var(--dur-2) var(--ease), transform var(--dur-3) var(--ease-out);
  }
  .icon svg { width: 16px; height: 16px; }
  .sun { opacity: 0; transform: rotate(-70deg) scale(.6); }
  .moon { opacity: 1; transform: rotate(0) scale(1); }
  button[data-theme="light"] .sun { opacity: 1; transform: rotate(0) scale(1); }
  button[data-theme="light"] .moon { opacity: 0; transform: rotate(70deg) scale(.6); }
  button[data-theme="light"] { color: var(--accent); border-color: color-mix(in oklab, var(--accent) 35%, var(--line)); }
  @media (prefers-reduced-motion: reduce) {
    button, .icon { transition: none; }
  }
`;

export class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this._sync = () => this.paint();
    document.addEventListener("themechange", this._sync);
    this._onPop = () => {
      applyTheme(readTheme(), { syncUrl: false, silent: true });
      this.paint();
    };
    window.addEventListener("popstate", this._onPop);
    document.addEventListener("langchange", this._sync);
  }

  disconnectedCallback() {
    document.removeEventListener("themechange", this._sync);
    document.removeEventListener("langchange", this._sync);
    window.removeEventListener("popstate", this._onPop);
  }

  render() {
    this.shadowRoot.innerHTML = `<style>${CSS}</style>
      <button type="button" aria-pressed="false">
        <span class="icon moon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="icon sun" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" stroke-linecap="round"/>
          </svg>
        </span>
      </button>`;
    this.shadowRoot.querySelector("button").addEventListener("click", () => {
      const next = toggleTheme();
      this.paint();
      this.dispatchEvent(
        new CustomEvent("mww:toast", {
          detail: { message: t(next === "light" ? "theme.lightOn" : "theme.darkOn") },
          bubbles: true,
          composed: true,
        })
      );
    });
    this.paint();
  }

  paint() {
    const button = this.shadowRoot.querySelector("button");
    if (!button) return;
    const light = currentTheme() === "light";
    button.dataset.theme = light ? "light" : "dark";
    button.setAttribute("aria-pressed", String(light));
    const label = t(light ? "theme.toDark" : "theme.toLight");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }
}

customElements.define("mww-theme-toggle", ThemeToggle);

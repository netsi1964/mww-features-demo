/* ==========================================================================
   <mww-support> — three little browser dots with honest labels
   ========================================================================== */

import { t } from "../i18n.js";

const ORDER = [
  { key: "chrome", label: "Chrome" },
  { key: "safari", label: "Safari" },
  { key: "firefox", label: "Firefox" },
];

const CSS = `
  :host { display: inline-flex; }
  .dots { display: inline-flex; gap: 3px; }
  .dot {
    width: 19px;
    height: 19px;
    border-radius: 6px;
    display: grid;
    place-items: center;
    font-family: var(--font-mono);
    font-size: .52rem;
    font-weight: 600;
    border: 1px solid var(--line);
    background: color-mix(in oklab, var(--text) 4%, transparent);
    color: var(--faint);
    cursor: help;
  }
  .dot[data-state="yes"] {
    color: var(--green);
    border-color: rgba(95, 224, 140, .32);
    background: rgba(95, 224, 140, .1);
  }
  .dot[data-state="part"] {
    color: var(--amber);
    border-color: rgba(255, 190, 92, .32);
    background: rgba(255, 190, 92, .1);
  }
  .dot[data-state="no"] {
    color: var(--faint);
    background: color-mix(in oklab, var(--text) 2%, transparent);
  }
  .platform {
    font-family: var(--font-mono);
    font-size: .55rem;
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: .18rem .4rem;
    border-radius: 4px;
    border: 1px solid color-mix(in oklab, var(--text) 12%, transparent);
    background: color-mix(in oklab, var(--text) 4%, transparent);
    color: var(--dim);
  }
`;

export class SupportBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set support(value) {
    this._support = value;
    if (this.isConnected) this.render();
  }

  get support() {
    return this._support;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this.shadowRoot) return;
    const s = this._support || {};
    if (s.platform) {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><span class="platform">${s.platform}</span>`;
      return;
    }
    const dots = ORDER.map(({ key, label }) => {
      const v = s[key] || { state: "no" };
      const state = v.state === "yes" ? "support.yes" : v.state === "part" ? "support.partial" : "support.no";
      const text = `${label}${v.v ? ` ${v.v}` : ""} · ${t(state)}`;
      return `<span class="dot" data-state="${v.state || "no"}" title="${text}" aria-label="${text}">${label[0]}</span>`;
    }).join("");
    this.shadowRoot.innerHTML = `<style>${CSS}</style><span class="dots">${dots}</span>`;
  }
}

customElements.define("mww-support", SupportBadge);

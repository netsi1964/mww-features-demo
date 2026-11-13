/* ==========================================================================
   <mww-support> — browser icons with the version in the tooltip
   Data comes from scripts/build-support.mjs (MDN browser-compat-data).
   ========================================================================== */

import { t } from "../i18n.js";
import { SUPPORT } from "../support-data.js";

const ORDER = [
  { key: "chrome", name: "Chrome" },
  { key: "safari", name: "Safari" },
  { key: "firefox", name: "Firefox" },
];

const ICONS = {
  chrome: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="3.1"/>
    <path d="M12 3.6v5.3M20.4 16.2l-4.6-2.6M3.6 16.2l4.6-2.6" stroke-linecap="round"/>
  </svg>`,
  safari: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="8.4"/>
    <path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z" stroke-linejoin="round"/>
  </svg>`,
  firefox: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
    <circle cx="12" cy="12" r="8.4"/>
    <path d="M17 6.7c-2.7-1.7-6.3 0-6.9 2.9-.5 2.3 1.4 3.2 2.8 4.4 1.7 1.4 1 3.7-1 4.3-1.7.5-3.3-.4-3.9-1.9" stroke-linecap="round"/>
  </svg>`,
};

const CSS = `
  :host { display: inline-flex; }
  .wrap { display: grid; gap: .5rem; justify-items: start; }
  .dots { display: inline-flex; gap: 4px; }
  .dot {
    width: 22px;
    height: 22px;
    border-radius: 7px;
    display: grid;
    place-items: center;
    border: 1px solid var(--line);
    background: color-mix(in oklab, var(--text) 4%, transparent);
    color: var(--faint);
    cursor: help;
  }
  .dot svg { width: 13px; height: 13px; }
  .dot[data-state="yes"] {
    color: var(--green);
    border-color: color-mix(in oklab, var(--green) 34%, transparent);
    background: color-mix(in oklab, var(--green) 11%, transparent);
  }
  .dot[data-state="part"] {
    color: var(--amber);
    border-color: color-mix(in oklab, var(--amber) 34%, transparent);
    background: color-mix(in oklab, var(--amber) 11%, transparent);
  }
  .dot[data-state="no"] {
    color: var(--faint);
    background: color-mix(in oklab, var(--text) 2%, transparent);
  }
  .platform {
    font-family: var(--font-mono);
    font-size: .58rem;
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: .22rem .45rem;
    border-radius: 4px;
    border: 1px solid color-mix(in oklab, var(--text) 12%, transparent);
    background: color-mix(in oklab, var(--text) 4%, transparent);
    color: var(--dim);
  }
  .legend {
    display: none;
    margin-top: .5rem;
    font-family: var(--font-mono);
    font-size: .6rem;
    line-height: 1.6;
    color: var(--faint);
    gap: .15rem;
  }
  :host([detailed]) .legend { display: grid; }
  .legend b { color: var(--dim); font-weight: 400; }
`;

function versionLabel(entry) {
  if (!entry || entry.state === "no") return "—";
  if (!entry.version) return entry.state === "part" ? t("support.partial") : "✓";
  const numeric = /^\d+(\.\d+)?$/.test(entry.version);
  return `${entry.version}${numeric ? "+" : ""}`;
}

function stateLabel(entry) {
  if (!entry || entry.state === "no") return t("support.no");
  return entry.state === "part" ? t("support.partial") : t("support.yes");
}

export class SupportBadge extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set feature(feature) {
    this._feature = feature;
    if (this.isConnected) this.render();
  }

  set support(value) {
    this._support = value;
    if (this.isConnected) this.render();
  }

  set detailed(value) {
    if (value) this.setAttribute("detailed", "");
    else this.removeAttribute("detailed");
    if (this.isConnected) this.render();
  }

  connectedCallback() {
    this.render();
  }

  data() {
    if (this._feature) return SUPPORT[this._feature.id] || this._feature.support || {};
    return this._support || {};
  }

  render() {
    const data = this.data();
    if (data.platform) {
      this.shadowRoot.innerHTML = `<style>${CSS}</style><span class="platform">${data.platform}</span>`;
      return;
    }

    const dots = ORDER.map(({ key, name }) => {
      const entry = data[key] || { state: "no", version: "" };
      const label = `${name} ${versionLabel(entry)} · ${stateLabel(entry)}${
        entry.note ? ` · ${entry.note}` : ""
      }`;
      return `<span class="dot" data-state="${entry.state}" role="img" aria-label="${label}" title="${label}">${ICONS[key]}</span>`;
    }).join("");

    const legend = ORDER.map(({ key, name }) => {
      const entry = data[key] || { state: "no", version: "" };
      return `<span><b>${name}</b> ${versionLabel(entry)}${
        entry.note ? ` <i style="font-style:normal">(${entry.note})</i>` : ""
      }</span>`;
    }).join("");

    this.shadowRoot.innerHTML = `<style>${CSS}</style>
      <span class="wrap">
        <span class="dots">${dots}</span>
        <span class="legend">${legend}</span>
      </span>`;
  }
}

customElements.define("mww-support", SupportBadge);

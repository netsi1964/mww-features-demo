/* ==========================================================================
   <mww-feature-card> — one feature in the grid
   Container queries inside the card, so it adapts to its own width.
   ========================================================================== */

import { esc, formatDate } from "../util.js";
import { ISSUES, textFor } from "../data.js";
import { getLang, t } from "../i18n.js";

const GLYPHS = {
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="9" height="9" rx="2"/><rect x="12" y="12" width="9" height="9" rx="2"/><path d="M12 7h5a2 2 0 0 1 2 2v3" stroke-linecap="round"/></svg>`,
  css: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 5 3 12l5 7M16 5l5 7-5 7"/><path d="M13.5 4 10.5 20"/></svg>`,
  device: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke-linecap="round"/></svg>`,
  pwa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"/><circle cx="12" cy="12" r="2.2"/></svg>`,
  stream: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 7h11M3 12h7M3 17h13"/><path d="m17 9 4 3-4 3"/></svg>`,
  platform: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="13" width="12" height="7" rx="2"/><path d="M18 16h3" stroke-linecap="round"/></svg>`,
};

const CSS = `
  :host {
    display: flex;
    flex-direction: column;
    container-type: inline-size;
    min-width: 0;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: .5rem;
    flex: 1;
    padding: 1rem 1rem .85rem;
    border: 1px solid var(--line);
    border-radius: var(--r-3);
    background: linear-gradient(180deg, var(--panel-a), var(--panel-b));
    overflow: hidden;
    isolation: isolate;
    text-decoration: none;
    color: inherit;
    outline: none;
    animation: card-in var(--dur-3) var(--ease-out) backwards;
    animation-delay: calc(var(--i, 0) * 45ms);
    transition: transform var(--dur-2) var(--ease-out), border-color var(--dur-2) var(--ease),
      box-shadow var(--dur-2) var(--ease), background var(--dur-2) var(--ease);
  }
  @keyframes card-in {
    from { opacity: 0; transform: translateY(12px); }
  }
  .card::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--accent) 18%, transparent), transparent 62%);
    opacity: 0;
    transition: opacity var(--dur-2) var(--ease);
  }
  .card:hover {
    transform: translateY(-3px);
    border-color: color-mix(in oklab, var(--accent) 42%, transparent);
    box-shadow: 0 26px 50px -34px rgba(10, 12, 14, .5), 0 0 0 1px color-mix(in oklab, var(--accent) 8%, transparent);
  }
  .card:hover::before { opacity: 1; }
  .card-link {
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
  }
  .card-link:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }

  .top { display: flex; align-items: center; gap: .5rem; }
  .glyph {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 9px;
    display: grid;
    place-items: center;
    color: var(--accent);
    background: color-mix(in oklab, var(--accent) 11%, transparent);
    border: 1px solid color-mix(in oklab, var(--accent) 24%, transparent);
  }
  .glyph svg { width: 17px; height: 17px; }
  .num {
    font-family: var(--font-mono);
    font-size: .58rem;
    color: var(--faint);
    letter-spacing: .06em;
  }
  .issue {
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: .55rem;
    letter-spacing: .06em;
    padding: .14rem .38rem;
    border-radius: 4px;
    border: 1px solid var(--line);
    color: var(--faint);
    background: color-mix(in oklab, var(--text) 3.5%, transparent);
  }

  .title {
    margin: .15rem 0 0;
    font-size: 1.05rem;
    line-height: 1.15;
    letter-spacing: -.025em;
    font-weight: 600;
    text-wrap: balance;
    color: var(--text);
  }
  .tagline {
    margin: 0;
    font-size: .8rem;
    line-height: 1.45;
    color: var(--dim);
  }
  .summary {
    margin: 0;
    font-size: .74rem;
    line-height: 1.5;
    color: var(--faint);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .tags { display: flex; flex-wrap: wrap; gap: .22rem; margin-top: .1rem; }
  .tag {
    position: relative;
    z-index: 2;
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: .58rem;
    letter-spacing: .04em;
    padding: .14rem .38rem;
    border-radius: 4px;
    color: var(--dim);
    background: color-mix(in oklab, var(--text) 6%, transparent);
    border: 1px solid color-mix(in oklab, var(--text) 5%, transparent);
    transition: color var(--dur-1) var(--ease), border-color var(--dur-1) var(--ease),
      background var(--dur-1) var(--ease);
  }
  .tag:hover,
  .tag:focus-visible {
    color: var(--accent);
    border-color: color-mix(in oklab, var(--accent) 40%, transparent);
    background: color-mix(in oklab, var(--accent) 10%, transparent);
    outline: none;
  }
  .tag:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  .foot {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: .5rem;
    padding-top: .6rem;
    border-top: 1px solid var(--line-soft);
  }
  .open {
    position: relative;
    z-index: 2;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: .25rem;
    font-family: var(--font-mono);
    font-size: .56rem;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--faint);
    transition: color var(--dur-1) var(--ease), gap var(--dur-1) var(--ease);
  }
  .open svg { width: 11px; height: 11px; }
  .card:hover .open { color: var(--accent); gap: .4rem; }

  @container (min-width: 21rem) {
    .title { font-size: 1.15rem; }
    .summary { -webkit-line-clamp: 3; }
  }
  @container (min-width: 26rem) {
    .card { padding: 1.15rem 1.2rem 1rem; }
    .title { font-size: 1.3rem; }
    .tagline { font-size: .85rem; }
    .summary { display: block; }
  }
  @media (prefers-reduced-motion: reduce) {
    .card:hover { transform: none; }
  }
`;

export class FeatureCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set feature(feature) {
    this._feature = feature;
    if (this.isConnected) this.render();
  }

  set index(n) {
    this._index = n;
  }

  connectedCallback() {
    this.render();
    this._onMove = (e) => {
      if (!window.matchMedia("(pointer: fine)").matches) return;
      const rect = this.getBoundingClientRect();
      this.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      this.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    this.addEventListener("pointermove", this._onMove);
  }

  disconnectedCallback() {
    this.removeEventListener("pointermove", this._onMove);
  }

  render() {
    const f = this._feature;
    if (!f) return;
    const lang = getLang();
    const copy = textFor(f, lang);
    const issue = ISSUES.find((i) => i.id === f.issueId);
    const issues = issue ? formatDate(issue.date, lang) : "";
    const num = String((this._index ?? 0) + 1).padStart(2, "0");

    this.shadowRoot.innerHTML = `<style>${CSS}</style>
      <article class="card">
        <a class="card-link" href="#/f/${f.id}" aria-label="${esc(copy.title)} — ${esc(t("card.open"))}"></a>
        <div class="top">
          <span class="glyph" aria-hidden="true">${GLYPHS[f.cat] || GLYPHS.css}</span>
          <span class="num">${num}</span>
          <span class="issue" title="${esc(t("card.issue"))}">${esc(issues)}</span>
        </div>
        <h3 class="title">${esc(copy.title)}</h3>
        <p class="tagline">${esc(copy.tagline)}</p>
        <p class="summary">${esc(copy.summary)}</p>
        <div class="tags">${f.tags
          .map(
            (tag) =>
              `<a class="tag" href="#/f/${f.id}/lab" title="${esc(copy.title)} · ${esc(tag)}">${esc(tag)}</a>`
          )
          .join("")}</div>
        <div class="foot">
          <span data-support-slot></span>
          <a class="open" href="#/f/${f.id}/lab">${esc(t("card.open"))}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
        </div>
      </article>`;

    const slot = this.shadowRoot.querySelector("[data-support-slot]");
    if (slot) {
      const support = document.createElement("mww-support");
      support.feature = f;
      slot.replaceWith(support);
    }
  }
}

customElements.define("mww-feature-card", FeatureCard);

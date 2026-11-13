/* ==========================================================================
   Feature Lab — page orchestration
   Hash routing, rendering, i18n wiring. No framework, no build.
   ========================================================================== */

import { initLang, getLang, setLang, t, translateStatic } from "./i18n.js";
import { applyTheme, readTheme } from "./theme.js";
import { FEATURES, ISSUES, CATEGORIES, featureById, textFor, featuresByIssue } from "./data.js";
import { esc, debounce, formatDate } from "./util.js";
import { onUrlChange, readParam, writeParams } from "./query.js";
import { DEMO_TAGS } from "./components/index.js";

initLang();
applyTheme(readTheme(), { syncUrl: false, silent: true });
translateStatic();

const main = document.getElementById("main");
const ORDER = FEATURES.map((f) => f.id);
const initialCat = readParam("cat");
const state = {
  filter: CATEGORIES.includes(initialCat) ? initialCat : "all",
  query: readParam("q") || "",
};

/* ---------- small helpers ------------------------------------------------ */

const catLabel = (cat) => t(`cat.${cat}`);

const fmtDate = (iso) => formatDate(iso, getLang());
const fmtDateLong = (iso) => formatDate(iso, getLang(), { year: true });

/** Turn `code spans` into <code> and escape everything else. */
function inlineCode(str) {
  return str
    .split(/(`[^`]+`)/g)
    .map((part) =>
      part.startsWith("`") && part.endsWith("`")
        ? `<code>${esc(part.slice(1, -1))}</code>`
        : esc(part)
    )
    .join("");
}

const arrowRight = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const arrowLeft = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H6m0 0 5-5m-5 5 5 5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const external = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const searchIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>`;

/* ---------- routing ------------------------------------------------------ */

function parseRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  if (hash.startsWith("f/")) {
    const [id, focus = ""] = hash.slice(2).split("/");
    return { view: "detail", id: decodeURIComponent(id || ""), focus };
  }
  if (hash === "sources") return { view: "home", anchor: "sources" };
  if (hash === "about") return { view: "home", anchor: "about" };
  return { view: "home" };
}

function syncNav(route) {
  const links = [...document.querySelectorAll(".nav-link")];
  links.forEach((a) => a.removeAttribute("aria-current"));
  const target =
    route.view === "detail"
      ? links[0]
      : links.find((a) => a.getAttribute("href") === `#/${route.anchor || ""}`) || links[0];
  if (target) target.setAttribute("aria-current", "page");
}

function render() {
  const route = parseRoute();
  if (route.view === "detail") {
    const feature = featureById(route.id);
    if (!feature) {
      location.replace("#/");
      return;
    }
    renderDetail(feature, route.focus);
  } else {
    renderHome(route);
  }
  syncNav(route);
  requestAnimationFrame(() => window.dispatchEvent(new Event("app:rendered")));
}

/* ---------- home --------------------------------------------------------- */

function renderHome(route) {
  document.title = "Feature Lab — Modern Web Weekly";
  const first = FEATURES[0];
  const tickerItems = FEATURES.map((f) => `<span>${esc(textFor(f, getLang()).title)}</span>`).join("");

  main.innerHTML = `
    <div class="wrap">
    <section class="hero">
      <div>
        <p class="eyebrow"><span class="pulse" aria-hidden="true"></span>${esc(t("hero.eyebrow"))}</p>
        <h1 class="display">${esc(t("hero.titleA", { n: FEATURES.length }))}<br><span class="glow">${esc(t("hero.titleB"))}</span></h1>
        <p class="lede">${esc(t("hero.lede"))}</p>
        <div class="stats">
          <div class="stat"><strong>${FEATURES.length}</strong><span>${esc(t("hero.stat1"))}</span></div>
          <div class="stat"><strong>4</strong><span>${esc(t("hero.stat2"))}</span></div>
          <div class="stat"><strong>0</strong><span>${esc(t("hero.stat3"))}</span></div>
        </div>
        <div class="hero-actions">
          <a class="btn accent" href="#/f/${first.id}">${esc(t("hero.cta1"))}${arrowRight}</a>
          <a class="btn" href="#/sources">${esc(t("hero.cta2"))}</a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-stage">
          <div class="art-ring r3"></div>
          <div class="art-ring r2"></div>
          <div class="art-ring"></div>
          <div class="art-core">
            ${[38, 62, 84, 52, 70, 96]
              .map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`)
              .join("")}
          </div>
        </div>
        <span class="art-chip c1"><b>@container</b></span>
        <span class="art-chip c2"><b>popover</b>=hint</span>
        <span class="art-chip c3"><b>attr</b>(data-size)</span>
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <span class="ticker-label">${esc(t("hero.ticker", { n: FEATURES.length }))}</span>
      <div class="ticker-track">${tickerItems}${tickerItems}</div>
    </div>

    <div class="toolbar">
      <div class="search">
        ${searchIcon}
        <input id="search" type="search" autocomplete="off" placeholder="${esc(t("toolbar.search"))}" value="${esc(state.query)}" aria-label="${esc(t("toolbar.search"))}">
        <kbd>/</kbd>
      </div>
      <div class="filters" role="group" aria-label="${esc(t("toolbar.label"))}">
        <button class="chip" type="button" data-cat="all" aria-pressed="${state.filter === "all"}">${esc(t("toolbar.all"))}</button>
        ${CATEGORIES.map(
          (cat) =>
            `<button class="chip" type="button" data-cat="${cat}" aria-pressed="${state.filter === cat}">${esc(catLabel(cat))}</button>`
        ).join("")}
      </div>
      <div class="toolbar-meta">
        <span data-count></span>
        <button type="button" data-clear>${esc(t("toolbar.clear"))}</button>
      </div>
    </div>

    <section class="grid" id="grid" aria-label="${esc(t("nav.features"))}"></section>

    <section class="block" id="sources">
      <div class="block-head">
        <p class="kicker">${esc(t("sources.kicker", { n: ISSUES.length }))}</p>
        <h2>${esc(t("sources.title"))}</h2>
        <p class="lede">${esc(t("sources.lede"))}</p>
      </div>
      <div class="sources">
        ${ISSUES.map((issue) => {
          const related = featuresByIssue(issue.id);
          return `<a class="source" href="${issue.url}" target="_blank" rel="noopener">
            <span class="source-date">${esc(fmtDateLong(issue.date))}</span>
            <span class="source-title">${esc(issue.title)}</span>
            <span class="source-tags">${related
              .map((f) => `<span>${esc(f.tags[0])}</span>`)
              .join("")}</span>
          </a>`;
        }).join("")}
      </div>
    </section>

    <section class="block" id="about">
      <div class="block-head">
        <p class="kicker">${esc(t("about.kicker"))}</p>
        <h2>${esc(t("about.title"))}</h2>
        <p class="lede">${esc(t("about.lede"))}</p>
      </div>
      <div class="about-grid">
        ${[1, 2, 3, 4, 5, 6, 7, 8]
          .map(
            (i) => `<article class="about-card">
              <h3>${esc(t(`about.c${i}t`))}</h3>
              <p>${esc(t(`about.c${i}b`))}</p>
            </article>`
          )
          .join("")}
      </div>
    </section>`;

  bindToolbar();
  renderGrid();

  if (route.anchor) {
    requestAnimationFrame(() => {
      document.getElementById(route.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function matches(feature) {
  if (state.filter !== "all" && feature.cat !== state.filter) return false;
  const q = state.query.trim().toLowerCase();
  if (!q) return true;
  const copy = textFor(feature, getLang());
  const haystack = [
    feature.id,
    feature.cat,
    catLabel(feature.cat),
    copy.title,
    copy.tagline,
    copy.summary,
    ...feature.tags,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function renderGrid() {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const list = FEATURES.filter(matches);
  grid.replaceChildren();

  list.forEach((feature) => {
    const card = document.createElement("mww-feature-card");
    card.feature = feature;
    card.index = ORDER.indexOf(feature.id);
    card.style.setProperty("--i", String(ORDER.indexOf(feature.id)));
    grid.append(card);
  });

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = t("toolbar.empty", {
      q: state.query.trim() || catLabel(state.filter),
    });
    grid.append(empty);
  }

  const count = document.querySelector("[data-count]");
  if (count) {
    count.textContent =
      list.length === 1 ? t("toolbar.one") : t("toolbar.count", { n: list.length });
  }

  document.querySelectorAll(".chip").forEach((chip) =>
    chip.setAttribute("aria-pressed", String(chip.dataset.cat === state.filter))
  );
}

function bindToolbar() {
  const input = document.getElementById("search");
  if (input) {
    input.addEventListener(
      "input",
      debounce(() => {
        state.query = input.value;
        writeParams({ q: input.value.trim() || null });
        renderGrid();
      }, 120)
    );
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.cat;
      writeParams({ cat: state.filter === "all" ? null : state.filter }, { immediate: true });
      renderGrid();
    });
  });

  document.querySelector("[data-clear]")?.addEventListener("click", () => {
    state.filter = "all";
    state.query = "";
    if (input) input.value = "";
    writeParams({ q: null, cat: null }, { immediate: true });
    renderGrid();
  });
}

/* ---------- detail ------------------------------------------------------- */

function renderDetail(feature, focus = "") {
  const copy = textFor(feature, getLang());
  const index = ORDER.indexOf(feature.id);
  const prev = FEATURES[(index - 1 + FEATURES.length) % FEATURES.length];
  const next = FEATURES[(index + 1) % FEATURES.length];
  const issue = ISSUES.find((i) => i.id === feature.issueId);
  const more = feature.moreIssueIds?.length
    ? feature.moreIssueIds.map((id) => formatDate(id, getLang())).join(" · ")
    : "";

  document.title = `${copy.title} — Feature Lab`;

  main.innerHTML = `<div class="wrap"><article class="detail">
    <a class="backlink" href="#/">${arrowLeft}${esc(t("detail.back"))}</a>

    <div class="detail-head">
      <div>
        <div class="detail-kicker">
          <span class="pill accent">${esc(catLabel(feature.cat))}</span>
          <span class="pill">${esc(issue ? fmtDateLong(issue.date) : "")}${more ? ` · ${esc(more)}` : ""}</span>
          ${feature.tags.map((tag) => `<span class="pill">${esc(tag)}</span>`).join("")}
        </div>
        <h1 class="detail-title">${esc(copy.title)}</h1>
        <p class="detail-lede">${esc(copy.tagline)}</p>
        <div class="detail-text">
          ${copy.body.map((p) => `<p>${inlineCode(p)}</p>`).join("")}
        </div>
      </div>

      <aside style="display:grid;gap:.6rem;align-content:start">
        <div class="side-card">
          <h3>${esc(t("detail.docsLede"))}</h3>
          <div class="docs">
            ${feature.docs
              .map(
                (doc) =>
                  `<a class="doclink" href="${doc.href}" target="_blank" rel="noopener">
                    <span>${esc(doc.label)}</span>${external}
                  </a>`
              )
              .join("")}
          </div>
        </div>
        <div class="side-card">
          <h3>${esc(t("support.title"))}</h3>
          <div data-support></div>
          <p class="support-note">${esc(t("support.note"))}</p>
        </div>
        ${
          issue
            ? `<a class="doclink" href="${issue.url}" target="_blank" rel="noopener">
                 <span>${esc(t("detail.readIssue"))}<br><small style="color:var(--faint)">${esc(fmtDate(issue.date))}</small></span>${external}
               </a>`
            : ""
        }
      </aside>
    </div>

    <section class="lab-block">
      <div class="lab-head">
        <h2>${esc(t("detail.lab"))}</h2>
        <span>${esc(t("detail.labMeta"))}</span>
      </div>
      <div data-demo></div>
    </section>

    <nav class="next-nav" aria-label="Features">
      <a href="#/f/${prev.id}">
        <span class="mono">${esc(t("detail.prev"))}</span>
        <strong>${esc(textFor(prev, getLang()).title)}</strong>
      </a>
      <a href="#/f/${next.id}">
        <span class="mono">${esc(t("detail.next"))}</span>
        <strong>${esc(textFor(next, getLang()).title)}</strong>
      </a>
    </nav>
  </article></div>`;

  const supportHost = main.querySelector("[data-support]");
  if (supportHost) {
    const badge = document.createElement("mww-support");
    badge.feature = feature;
    badge.detailed = true;
    supportHost.append(badge);
  }

  const host = main.querySelector("[data-demo]");
  const tag = DEMO_TAGS[feature.demo];
  if (host && tag) {
    const demo = document.createElement(tag);
    demo.setAttribute("lang", getLang());
    host.append(demo);
  }

  if (focus === "lab") {
    requestAnimationFrame(() => {
      document.querySelector(".lab-block")?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }
}

/* ---------- chrome ------------------------------------------------------- */

document.addEventListener("mww:toast", (event) => showToast(event.detail?.message));

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast || !message) return;
  toast.textContent = message;
  toast.dataset.open = "true";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.dataset.open = "false"), 2200);
}

const progress = document.getElementById("progress");
function onScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - innerHeight;
  document.body.dataset.scrolled = String(doc.scrollTop > 8);
  if (progress) progress.style.setProperty("--p", max > 0 ? doc.scrollTop / max : 0);
}
window.addEventListener("scroll", onScroll, { passive: true });

document.addEventListener("keydown", (event) => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
  if (event.key === "/" && !typing) {
    event.preventDefault();
    document.getElementById("search")?.focus();
  }
  if (event.key === "Escape") {
    if (parseRoute().view === "detail") location.hash = "#/";
  }
});

document.addEventListener("langchange", () => {
  translateStatic();
  render();
});

function syncFromUrl() {
  const lang = readParam("lang") || "en";
  if (lang !== getLang()) {
    setLang(lang, { silent: true, syncUrl: false });
    translateStatic();
    render();
    return;
  }
  const cat = readParam("cat");
  const q = readParam("q") || "";
  const filter = CATEGORIES.includes(cat) ? cat : "all";
  if (filter !== state.filter || q !== state.query) {
    state.filter = filter;
    state.query = q;
    const input = document.getElementById("search");
    if (input) input.value = q;
    if (document.getElementById("grid")) renderGrid();
    else render();
  }
}

onUrlChange(syncFromUrl);
window.addEventListener("hashchange", render);

render();
onScroll();

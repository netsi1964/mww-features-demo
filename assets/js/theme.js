/* ==========================================================================
   Theme state, stored in the query string.

   ?theme=light  → paper
   ?theme=dark   → ink (default when the parameter is missing)

   The state travels with the URL, so a shared link carries its theme.
   ========================================================================== */

const PARAM = "theme";
const THEME_COLOR = { dark: "#0a0b0d", light: "#f6f4ed" };

export function readTheme(search = location.search) {
  return new URLSearchParams(search).get(PARAM) === "light" ? "light" : "dark";
}

export function currentTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function applyTheme(theme, { syncUrl = true, silent = false } = {}) {
  const next = theme === "light" ? "light" : "dark";
  const root = document.documentElement;
  if (root.dataset.theme !== next) root.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[next]);

  if (syncUrl) {
    const url = new URL(location.href);
    url.searchParams.set(PARAM, next);
    history.replaceState(history.state, "", url);
  }

  if (!silent) {
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: next } }));
  }
  return next;
}

export function toggleTheme() {
  return applyTheme(currentTheme() === "light" ? "dark" : "light");
}

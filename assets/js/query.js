/* ==========================================================================
   Query-string state.
   Everything the page can be in — language, theme, filters, demo settings —
   lives in the URL, so any view can be copied and shared.
   ========================================================================== */

const pending = new Map();
let timer = null;

function flush() {
  timer = null;
  if (!pending.size) return;
  const url = new URL(location.href);
  for (const [key, value] of pending) {
    if (value === null || value === undefined || value === "") url.searchParams.delete(key);
    else url.searchParams.set(key, String(value));
  }
  pending.clear();
  history.replaceState(history.state, "", url.pathname + url.search + url.hash);
}

/** Merge parameters into the URL. Coalesced so sliders do not spam history. */
export function writeParams(entries, { immediate = false } = {}) {
  for (const [key, value] of Object.entries(entries)) pending.set(key, value);
  if (immediate) {
    clearTimeout(timer);
    flush();
    return;
  }
  clearTimeout(timer);
  timer = setTimeout(flush, 140);
}

export function readParam(key, fallback = null) {
  return new URLSearchParams(location.search).get(key) ?? fallback;
}

/** All parameters with `prefix.` stripped, as a plain object. */
export function readPrefixed(prefix) {
  const out = {};
  const lead = `${prefix}.`;
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (key.startsWith(lead)) out[key.slice(lead.length)] = value;
  }
  return out;
}

/** Remove every parameter belonging to one demo (and its pending writes). */
export function clearPrefix(prefix) {
  const lead = `${prefix}.`;
  for (const key of [...pending.keys()]) {
    if (key.startsWith(lead)) pending.delete(key);
  }
  const url = new URL(location.href);
  for (const key of [...url.searchParams.keys()]) {
    if (key.startsWith(lead)) url.searchParams.delete(key);
  }
  history.replaceState(history.state, "", url.pathname + url.search + url.hash);
}

/** Fires when the user navigates through history, not when we write. */
export function onUrlChange(handler) {
  const listener = () => handler();
  addEventListener("popstate", listener);
  return () => removeEventListener("popstate", listener);
}

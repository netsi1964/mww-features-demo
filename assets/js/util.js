/* ==========================================================================
   Tiny helpers shared by the page and the components.
   ========================================================================== */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export const esc = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

let uidCounter = 0;
export const uid = (prefix = "id") => `${prefix}-${++uidCounter}`;

export const store = {
  get(key, fallback = null) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* private mode, ignore */
    }
  },
};

export const on = (target, type, handler, options) => {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
};

export const debounce = (fn, wait = 160) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
};

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LOCALES = { en: "en-GB", da: "da-DK", es: "es-ES", ch: "zh-CN" };

export function formatDate(iso, lang = "en", { year = false } = {}) {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString(LOCALES[lang] || "en-GB", {
    day: "numeric",
    month: "short",
    ...(year ? { year: "numeric" } : {}),
  });
}

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function fmtBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
  const value = bytes / 1024 ** i;
  return `${value.toFixed(value >= 100 || i === 0 ? 0 : 1)} ${units[i]}`;
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

/* ---------- syntax highlighting -----------------------------------------
   A single-pass tokenizer. Every token is escaped before it is wrapped, so
   demo-generated code can never inject markup.
   ------------------------------------------------------------------------ */

const RULES = {
  js: [
    [String.raw`//[^\n]*|/\*[\s\S]*?\*/`, "com"],
    [String.raw`'[^'\n]*'|"[^"\n]*"|\`[^\`]*\``, "str"],
    [
      String.raw`\b(?:const|let|var|new|await|async|function|return|if|else|for|of|in|true|false|null|undefined|import|from|export|default|class|extends|this|typeof|try|catch|throw|switch|case|break|continue|do|while|static|get|set|super)\b`,
      "key",
    ],
    [String.raw`\b\d+(?:\.\d+)?\b`, "num"],
    [String.raw`\b[A-Za-z_$][\w$]*(?=\s*\()`, "fn"],
  ],
  css: [
    [String.raw`/\*[\s\S]*?\*/`, "com"],
    [String.raw`'[^'\n]*'|"[^"\n]*"`, "str"],
    [String.raw`@[\w-]+`, "key"],
    [String.raw`#[0-9a-fA-F]{3,8}\b`, "num"],
    [
      String.raw`\b-?\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|svh|dvh|fr|ms|s|deg|ch|vmin|vmax)?\b`,
      "num",
    ],
    [String.raw`(?:--[\w-]+|\b[a-z-]+)(?=\s*:)`, "attr"],
  ],
  html: [
    [String.raw`<!--[\s\S]*?-->`, "com"],
    [String.raw`<\/?[a-zA-Z][\w-]*`, "tag"],
    [String.raw`\b[\w:-]+(?==)`, "attr"],
    [String.raw`"[^"\n]*"`, "str"],
  ],
  json: [
    [String.raw`"[^"\n]*"(?=\s*:)`, "attr"],
    [String.raw`"[^"\n]*"`, "str"],
    [String.raw`\b(?:true|false|null)\b`, "key"],
    [String.raw`\b\d+(?:\.\d+)?\b`, "num"],
  ],
};

export function highlight(code, lang = "js") {
  const rules = RULES[lang] || RULES.js;
  const re = new RegExp(rules.map(([src]) => `(${src})`).join("|"), "g");
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(String(code)))) {
    out += esc(code.slice(last, m.index));
    const idx = m.slice(1).findIndex((v) => v !== undefined);
    out += `<span class="tok-${rules[idx][1]}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
    if (m[0] === "") re.lastIndex += 1;
  }
  return out + esc(code.slice(last));
}

/* ---------- capability probes -------------------------------------------- */

export const probe = {
  dataTransfer: () => typeof DataTransfer === "function",
  clipboard: () => Boolean(navigator.clipboard && window.ClipboardItem),
  storage: () => Boolean(navigator.storage && navigator.storage.estimate),
  speech: () => "SpeechRecognition" in window || "webkitSpeechRecognition" in window,
  speechInstall: () => typeof (window.SpeechRecognition || window.webkitSpeechRecognition)?.install === "function",
  geolocationElement: () => Boolean(customElements.get("geolocation") || "HTMLGeolocationElement" in window),
  popover: () => typeof HTMLElement !== "undefined" && "showPopover" in HTMLElement.prototype,
  hintPopover: () => {
    if (!("showPopover" in HTMLElement.prototype)) return false;
    const el = document.createElement("div");
    el.setAttribute("popover", "hint");
    return el.popover === "hint";
  },
  attr: () => CSS.supports("width", "attr(data-x type(<length>), 10px)"),
  notification: () => "Notification" in window,
  badging: () => typeof navigator.setAppBadge === "function",
  fileSystem: () => typeof window.showOpenFilePicker === "function",
  documentPip: () => "documentPictureInPicture" in window,
  baseSelect: () => CSS.supports("appearance", "base-select"),
  cssIf: () => {
    try {
      return CSS.supports("background", "if(style(--x > 0): red; else: blue)");
    } catch {
      return false;
    }
  },
  cssFunction: () => {
    try {
      return CSS.supports("border-radius", "--round(10)");
    } catch {
      return false;
    }
  },
  cssProgress: () => {
    try {
      return CSS.supports("width", "calc(progress(50, 0, 100) * 100%)");
    } catch {
      return false;
    }
  },
  subtleCrypto: () => Boolean(globalThis.crypto?.subtle),
  sw: () => "serviceWorker" in navigator,
  streamHTML: () => typeof document.body?.streamAppendHTMLUnsafe === "function",
  patching: () => {
    try {
      const d = document.createElement("div");
      d.innerHTML = "<?marker name=probe><span></span>";
      return d.childNodes.length === 2;
    } catch {
      return false;
    }
  },
  wco: () => "windowControlsOverlay" in navigator,
  standalone: () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true,
};

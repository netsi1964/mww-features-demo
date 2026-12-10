#!/usr/bin/env node
/* ==========================================================================
   Generate assets/js/support-data.js from MDN browser-compat-data.

   Usage:
     node scripts/build-support.mjs            # fetch latest from unpkg
     BCD_FILE=/tmp/bcd-data.json node scripts/build-support.mjs

   The site never calls BCD at runtime: this script bakes the answers in.
   ========================================================================== */

import { writeFile } from "node:fs/promises";

const BCD_VERSION = "8.1.9";
const BCD_URL = `https://unpkg.com/@mdn/browser-compat-data@${BCD_VERSION}/data.json`;

const MAP = {
  "data-transfer": ["api.DataTransfer"],
  "persistent-storage": ["api.StorageManager.persist"],
  "local-speech": ["api.SpeechRecognition"],
  "geolocation-element": ["api.HTMLGeolocationElement"],
  "notification-navigate": ["api.Notification.navigate"],
  "sw-lifecycle": ["api.ServiceWorker"],
  installability: ["manifests.webapp.display"],
  "hint-popover": ["api.HTMLElement.popover.hint"],
  "attr-function": ["css.types.attr.type_function", "css.types.attr"],
  "window-controls": ["api.WindowControlsOverlay"],
  "app-badging": ["api.Navigator.setAppBadge"],
  "link-capturing": ["manifests.webapp.launch_handler"],
  "file-system-access": ["api.Window.showOpenFilePicker"],
  "document-pip": ["api.DocumentPictureInPicture"],
  "web-crypto": ["api.SubtleCrypto"],
  "base-select": ["css.properties.appearance.base-select"],
  "web-install": ["api.Navigator.install"],
  "compression-streams": ["api.CompressionStream"],
  "interactive-widget": ["html.elements.meta.name.viewport.interactive-widget"],
  "view-transitions": ["api.Document.startViewTransition"],
  "css-functions": ["css.types.if"],
  "file-handling": ["api.LaunchQueue"],
  "form-associated": ["api.HTMLElement.attachInternals"],
  "bottom-sheet": ["html.elements.dialog"],
  "details-accordion": ["css.selectors.details-content"],
  "page-lifecycle": ["api.Window.pageshow_event"],
  "mpa-transitions": ["css.at-rules.view-transition"],
  "anchor-positioning": ["css.properties.position-area"],
  "element-capture": ["api.BrowserCaptureMediaStreamTrack.restrictTo"],
  "declarative-shadow-dom": ["html.elements.template.shadowrootmode"],
  "captured-surface-control": ["api.CaptureController"],
  "view-transition-pseudo": ["api.Document.startViewTransition"],
  "scroll-driven-animations": ["css.properties.animation-timeline"],
  "speculation-rules": ["html.elements.script.type.speculationrules"],
  "web-share": ["api.Navigator.share"],
  "contact-picker": ["api.Navigator.contacts"],
  "background-sync": ["api.SyncManager"],
};

/* Features BCD cannot answer, or where the answer needs context. */
const MANUAL = {
  "declarative-patching": {
    chrome: { state: "yes", version: "157" },
    safari: { state: "part", version: "TP", note: "Technology Preview" },
    firefox: { state: "part", version: "", note: "positive position" },
  },
  "contact-picker": {
    chrome: { state: "yes", version: "80", note: "Android" },
    safari: { state: "no", version: "" },
    firefox: { state: "no", version: "" },
  },
  "interactive-widget": {
    chrome: { state: "yes", version: "108", note: "Android" },
    safari: { state: "yes", version: "27.3" },
    firefox: { state: "yes", version: "133", note: "Android" },
  },
  "install-element": {
    chrome: { state: "yes", version: "158" },
    safari: { state: "no", version: "" },
    firefox: { state: "no", version: "" },
  },
  "declarative-push": {
    chrome: { state: "no", version: "" },
    safari: { state: "yes", version: "18.4" },
    firefox: { state: "no", version: "" },
  },
  "ios-statusbar": { platform: "iOS 27" },
  "splash-screens": { platform: "iOS · link" },
};

function at(root, path) {
  return path.split(".").reduce((node, key) => node?.[key], root);
}

function supportFor(node, browser) {
  const raw = node?.__compat?.support?.[browser];
  if (!raw) return null;
  const entry = Array.isArray(raw) ? raw[0] : raw;
  if (!entry) return null;
  const added = entry.version_added;
  const flag = Boolean(entry.flags);
  const partial = Boolean(entry.partial_implementation);
  const missing = added === false || added === null;
  const preview = added === "preview";
  return {
    state: missing ? "no" : flag || partial || preview ? "part" : "yes",
    version: typeof added === "string" && !preview ? added.replace(/[≤≥]/g, "") : "",
  };
}

function browser(entry) {
  if (!entry) return { state: "no", version: "" };
  return entry;
}

const data = process.env.BCD_FILE
  ? JSON.parse(await (await import("node:fs/promises")).readFile(process.env.BCD_FILE, "utf8"))
  : await (await fetch(BCD_URL)).json();

const out = {};
const missing = [];

for (const [id, paths] of Object.entries(MAP)) {
  let node = null;
  let used = "";
  for (const path of paths) {
    const candidate = at(data, path);
    if (candidate?.__compat) {
      node = candidate;
      used = path;
      break;
    }
  }
  if (!node) {
    missing.push(id);
    continue;
  }
  out[id] = {
    chrome: browser(supportFor(node, "chrome")),
    safari: browser(supportFor(node, "safari")),
    firefox: browser(supportFor(node, "firefox")),
    bcd: used,
  };
}

for (const [id, entry] of Object.entries(MANUAL)) out[id] = entry;

const header = `/* ==========================================================================
   Browser support for every feature.

   Generated by scripts/build-support.mjs from @mdn/browser-compat-data
   ${BCD_VERSION}, on ${new Date().toISOString().slice(0, 10)}.
   Do not edit by hand — rerun the script instead.
   ========================================================================== */

export const SUPPORT_META = {
  source: "@mdn/browser-compat-data",
  version: "${BCD_VERSION}",
  generated: "${new Date().toISOString().slice(0, 10)}",
};

export const SUPPORT = ${JSON.stringify(out, null, 2)};
`;

await writeFile(new URL("../assets/js/support-data.js", import.meta.url), header);
console.log(`wrote ${Object.keys(out).length} features`);
if (missing.length) console.warn("missing in BCD:", missing.join(", "));

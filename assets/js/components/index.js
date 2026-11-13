/* ==========================================================================
   Component registry — static imports, so every element is defined before
   the first render. The shared shadow stylesheet loads in parallel.
   ========================================================================== */

import "./demos/data-transfer.js";
import "./demos/persistent-storage.js";
import "./demos/local-speech.js";
import "./demos/notification.js";
import "./demos/geolocation.js";
import "./demos/patching.js";
import "./demos/sw-lifecycle.js";
import "./demos/manifest.js";
import "./demos/ios-statusbar.js";
import "./demos/hint-popover.js";
import "./demos/attr-css.js";
import "./demos/window-controls.js";

import "./theme-toggle.js";
import "./lang-switch.js";
import "./feature-card.js";
import "./support.js";

export { sharedStyles } from "./base.js";

export const DEMO_TAGS = {
  dataTransfer: "mww-data-transfer",
  persistentStorage: "mww-persistent-storage",
  localSpeech: "mww-local-speech",
  notification: "mww-notification",
  geolocation: "mww-geolocation",
  patching: "mww-patching",
  swLifecycle: "mww-sw-lifecycle",
  manifest: "mww-manifest",
  iosStatusBar: "mww-ios-statusbar",
  hintPopover: "mww-hint-popover",
  attrCss: "mww-attr-css",
  wco: "mww-window-controls",
};

export function tagFor(demoId) {
  return DEMO_TAGS[demoId] || null;
}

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
import "./demos/badging.js";
import "./demos/link-capture.js";
import "./demos/file-system.js";
import "./demos/pip.js";
import "./demos/crypto.js";
import "./demos/base-select.js";
import "./demos/web-install.js";
import "./demos/install-element.js";
import "./demos/compression.js";
import "./demos/interactive-widget.js";
import "./demos/declarative-push.js";
import "./demos/view-transitions.js";
import "./demos/css-functions.js";
import "./demos/file-handling.js";
import "./demos/form-associated.js";
import "./demos/bottom-sheet.js";
import "./demos/details-accordion.js";
import "./demos/page-lifecycle.js";
import "./demos/mpa-transitions.js";
import "./demos/splash.js";
import "./demos/anchor-positioning.js";
import "./demos/element-capture.js";
import "./demos/declarative-shadow-dom.js";
import "./demos/captured-surface.js";
import "./demos/view-transition-pseudo.js";
import "./demos/scroll-driven.js";
import "./demos/speculation-rules.js";
import "./demos/web-share.js";
import "./demos/contact-picker.js";
import "./demos/background-sync.js";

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
  badging: "mww-badging",
  linkCapture: "mww-link-capture",
  fileSystem: "mww-file-system",
  pip: "mww-pip",
  crypto: "mww-crypto",
  baseSelect: "mww-base-select",
  webInstall: "mww-web-install",
  installElement: "mww-install-element",
  compression: "mww-compression",
  interactiveWidget: "mww-interactive-widget",
  declarativePush: "mww-declarative-push",
  viewTransitions: "mww-view-transitions",
  cssFunctions: "mww-css-functions",
  fileHandling: "mww-file-handling",
  formAssociated: "mww-form-associated",
  bottomSheet: "mww-bottom-sheet",
  detailsAccordion: "mww-details-accordion",
  pageLifecycle: "mww-page-lifecycle",
  mpaTransitions: "mww-mpa-transitions",
  splash: "mww-splash",
  anchorPositioning: "mww-anchor-positioning",
  elementCapture: "mww-element-capture",
  declarativeShadowDom: "mww-declarative-shadow-dom",
  capturedSurface: "mww-captured-surface",
  viewTransitionPseudo: "mww-view-transition-pseudo",
  scrollDriven: "mww-scroll-driven",
  speculationRules: "mww-speculation-rules",
  webShare: "mww-web-share",
  contactPicker: "mww-contact-picker",
  backgroundSync: "mww-background-sync",
};

export function tagFor(demoId) {
  return DEMO_TAGS[demoId] || null;
}

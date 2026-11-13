/* ==========================================================================
   <mww-hint-popover> — popover="hint" next to an open auto popover
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc, probe, uid } from "../../util.js";

const STR = {
  en: {
    stage: "auto popover ← hint popover",
    mode: "Opened from the dialog",
    modeAuto: "auto",
    modeHint: "hint",
    modeManual: "manual",
    nested: "Nested hint inside",
    openDialog: "Open the dialog",
    details: "Details",
    close: "Close",
    install: "Install",
    later: "Later",
    dialogTitle: "Update available",
    dialogBody: "v2 is downloaded and ready. The dialog stays open while you check the details.",
    autoTitle: "auto popover",
    autoBody: "Opening this closes every other auto popover — including the dialog.",
    hintTitle: "hint popover",
    hintBody: "I am light-dismissed, but I open next to the dialog without closing it.",
    manualTitle: "manual popover",
    manualBody: "No light dismiss at all. You close me with the button or Escape.",
    nestedTitle: "nested hint",
    nestedBody: "I was opened from inside another hint, so my parent stays open.",
    stack: "Open stack",
    empty: "nothing open",
    log: "toggle events",
    note: "The stack matters more than the type: a hint opened from inside another hint does not close its parent, because the parent is its ancestor. Try the auto mode to see the dialog vanish.",
    simulated: "hint not supported here — light dismiss is emulated",
    native: "native popover",
    openAuto: "Open auto",
    openHint: "Open hint",
    openManual: "Open manual",
    closeAll: "Close all",
    showNested: "Open nested hint",
    hintRule: "hint → light dismissed · does not close auto popovers",
    autoRule: "auto → light dismissed · closes other auto popovers",
    manualRule: "manual → only closed by script",
  },
  da: {
    stage: "auto-popover ← hint-popover",
    mode: "Åbnes fra dialogen",
    modeAuto: "auto",
    modeHint: "hint",
    modeManual: "manual",
    nested: "Nested hint indeni",
    openDialog: "Åbn dialogen",
    details: "Detaljer",
    close: "Luk",
    install: "Installer",
    later: "Senere",
    dialogTitle: "Opdatering klar",
    dialogBody: "v2 er hentet og klar. Dialogen bliver åben, mens du tjekker detaljerne.",
    autoTitle: "auto-popover",
    autoBody: "Når jeg åbner, lukkes alle andre auto-popovers — også dialogen.",
    hintTitle: "hint-popover",
    hintBody: "Jeg lukkes ved klik udenfor, men åbner ved siden af dialogen uden at lukke den.",
    manualTitle: "manual-popover",
    manualBody: "Ingen light dismiss. Du lukker mig med knappen eller Escape.",
    nestedTitle: "nested hint",
    nestedBody: "Jeg blev åbnet inde fra et andet hint, så min forælder bliver åben.",
    stack: "Åben stak",
    empty: "intet åbent",
    log: "toggle-events",
    note: "Stakken betyder mere end typen: et hint, der åbnes inde fra et andet hint, lukker ikke sin forælder, fordi forælderen er forfader. Prøv auto for at se dialogen forsvinde.",
    simulated: "hint understøttes ikke her — light dismiss er emuleret",
    native: "native popover",
    openAuto: "Åbn auto",
    openHint: "Åbn hint",
    openManual: "Åbn manual",
    closeAll: "Luk alle",
    showNested: "Åbn nested hint",
    hintRule: "hint → light dismiss · lukker ikke auto-popovers",
    autoRule: "auto → light dismiss · lukker andre auto-popovers",
    manualRule: "manual → lukkes kun af script",
  },
  es: {
    stage: "popover auto ← popover hint",
    mode: "Se abre desde el diálogo",
    modeAuto: "auto",
    modeHint: "hint",
    modeManual: "manual",
    nested: "Hint anidado dentro",
    openDialog: "Abrir el diálogo",
    details: "Detalles",
    close: "Cerrar",
    install: "Instalar",
    later: "Después",
    dialogTitle: "Actualización disponible",
    dialogBody: "v2 está descargada y lista. El diálogo sigue abierto mientras revisas los detalles.",
    autoTitle: "popover auto",
    autoBody: "Al abrirme cierro todos los demás popovers auto, incluido el diálogo.",
    hintTitle: "popover hint",
    hintBody: "Me cierro al hacer clic fuera, pero me abro junto al diálogo sin cerrarlo.",
    manualTitle: "popover manual",
    manualBody: "Sin cierre ligero. Me cierras con el botón o con Escape.",
    nestedTitle: "hint anidado",
    nestedBody: "Se abrió desde otro hint, así que mi padre sigue abierto.",
    stack: "Pila abierta",
    empty: "nada abierto",
    log: "eventos toggle",
    note: "La pila importa más que el tipo: un hint abierto desde otro hint no cierra a su padre, porque el padre es su ancestro. Prueba el modo auto para ver desaparecer el diálogo.",
    simulated: "hint no compatible aquí: el cierre ligero está emulado",
    native: "popover nativo",
    openAuto: "Abrir auto",
    openHint: "Abrir hint",
    openManual: "Abrir manual",
    closeAll: "Cerrar todo",
    showNested: "Abrir hint anidado",
    hintRule: "hint → cierre ligero · no cierra popovers auto",
    autoRule: "auto → cierre ligero · cierra otros popovers auto",
    manualRule: "manual → solo lo cierra el script",
  },
  ch: {
    stage: "auto popover ← hint popover",
    mode: "从对话框打开",
    modeAuto: "auto",
    modeHint: "hint",
    modeManual: "manual",
    nested: "内部嵌套 hint",
    openDialog: "打开对话框",
    details: "详情",
    close: "关闭",
    install: "安装",
    later: "稍后",
    dialogTitle: "有可用更新",
    dialogBody: "v2 已下载就绪。你看详情时对话框会保持打开。",
    autoTitle: "auto popover",
    autoBody: "我一打开就会关掉所有其他 auto popover——包括这个对话框。",
    hintTitle: "hint popover",
    hintBody: "我会被轻关闭，但我只在对话框旁边打开，不会关掉它。",
    manualTitle: "manual popover",
    manualBody: "完全不做轻关闭，只能用按钮或 Esc 关掉我。",
    nestedTitle: "嵌套 hint",
    nestedBody: "我从另一个 hint 里打开，所以父级保持打开。",
    stack: "打开的栈",
    empty: "没有打开的东西",
    log: "toggle 事件",
    note: "栈比类型更重要：从另一个 hint 里打开的 hint 不会关掉父级，因为父级是它的祖先。试试 auto，看对话框消失。",
    simulated: "此浏览器不支持 hint——轻关闭是模拟的",
    native: "原生 popover",
    openAuto: "打开 auto",
    openHint: "打开 hint",
    openManual: "打开 manual",
    closeAll: "全部关闭",
    showNested: "打开嵌套 hint",
    hintRule: "hint → 轻关闭 · 不关闭 auto popover",
    autoRule: "auto → 轻关闭 · 关闭其他 auto popover",
    manualRule: "manual → 只能由脚本关闭",
  },
};

export class HintPopoverDemo extends DemoElement {
  static demo = "hintPopover";
  static prefix = "hp";
  static defaults = { mode: "hint", nested: true };
  static strings = STR;

  static css = `
    .hp-stage { position: relative; display: grid; gap: .6rem; min-height: 15rem; }
    .hp-toolbar { display: flex; flex-wrap: wrap; gap: .3rem; }
    .hp-dialogwrap { display: grid; place-items: center; padding: .5rem 0 0; }

    .hp-dialog { width: min(100%, 20rem); border: 1px solid var(--line-bright); border-radius: var(--r-3); background: var(--elev-2); color: var(--text); padding: .85rem; box-shadow: var(--shadow-2); margin: 0; }
    .hp-dialog:popover-open { animation: hp-in 220ms var(--ease-out) both; }
    .hp-dialog::backdrop { background: rgba(4,5,7,.55); backdrop-filter: blur(2px); }
    @keyframes hp-in { from { opacity: 0; transform: translateY(8px) scale(.985); } }
    .hp-dialog h4 { margin: 0 0 .3rem; font-size: .92rem; }
    .hp-dialog p { margin: 0 0 .7rem; font-size: .76rem; line-height: 1.5; color: var(--dim); }
    .hp-dialog .row { justify-content: flex-end; }

    .hp-pop { position: fixed; inset: auto; margin: 0; width: min(17rem, calc(100vw - 1.5rem)); border: 1px solid var(--line-bright); border-radius: var(--r-2); background: #171c24; color: var(--text); padding: .6rem .7rem; box-shadow: var(--shadow-2); font-size: .74rem; line-height: 1.5; }
    .hp-pop:popover-open { animation: hp-in 180ms var(--ease-out) both; }
    .hp-pop::backdrop { background: transparent; }
    .hp-pop strong { display: flex; align-items: center; gap: .35rem; font-family: var(--font-mono); font-size: .62rem; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: .25rem; }
    .hp-pop p { margin: 0 0 .45rem; color: var(--dim); }
    :host([data-native="false"]) .hp-pop:not([data-open="true"]) { display: none; }

    .hp-stack { display: flex; flex-wrap: wrap; gap: .25rem; min-height: 1.5rem; align-items: center; }
    .hp-chip { font-family: var(--font-mono); font-size: .56rem; padding: .14rem .4rem; border-radius: 4px; border: 1px solid var(--line); color: var(--dim); animation: hp-in 160ms var(--ease-out) both; }
    .hp-chip b { color: var(--accent); font-weight: 500; }
  `;

  controls() {
    return `
      ${this.segmented({
        key: "mode",
        label: this.s("mode"),
        options: [
          { value: "auto", label: this.s("modeAuto") },
          { value: "hint", label: this.s("modeHint") },
          { value: "manual", label: this.s("modeManual") },
        ],
      })}
      ${this.toggle({ key: "nested", label: this.s("nested") })}
      <span class="field-hint">${esc(
        this.state.mode === "auto" ? this.s("autoRule") : this.state.mode === "hint" ? this.s("hintRule") : this.s("manualRule")
      )}</span>`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return `${this.s("note")}${probe.hintPopover() ? "" : ` ${this.s("simulated")}`}`;
  }

  stage() {
    return `
      <div class="hp-stage">
        <div class="hp-toolbar">
          <button class="btn tiny" type="button" data-open="auto">${esc(this.s("openAuto"))}</button>
          <button class="btn tiny" type="button" data-open="hint">${esc(this.s("openHint"))}</button>
          <button class="btn tiny" type="button" data-open="manual">${esc(this.s("openManual"))}</button>
          <button class="btn ghost tiny" type="button" data-action="closeall">${esc(this.s("closeAll"))}</button>
        </div>

        <div class="hp-dialogwrap">
          <button class="btn accent" type="button" data-open="dialog">${esc(this.s("openDialog"))}</button>
        </div>

        <div>
          <div class="mono-label" style="margin-bottom:.25rem">${esc(this.s("stack"))}</div>
          <div class="hp-stack" data-stack><span class="empty-note">${esc(this.s("empty"))}</span></div>
        </div>
        <div class="log" data-log role="log"></div>
      </div>

      <div class="hp-pop" id="hp-dialog" popover="auto" data-pop="dialog">
        <h4 style="margin:0 0 .3rem;font-size:.92rem">${esc(this.s("dialogTitle"))}</h4>
        <p>${esc(this.s("dialogBody"))}</p>
        <div class="row" style="justify-content:flex-end">
          <button class="btn ghost tiny" type="button" data-open="${this.state.mode}" data-from="dialog">${esc(this.s("details"))}</button>
          <button class="btn ghost tiny" type="button" data-action="hide" data-target="dialog">${esc(this.s("later"))}</button>
          <button class="btn accent tiny" type="button" data-action="hide" data-target="dialog">${esc(this.s("install"))}</button>
        </div>
      </div>

      <div class="hp-pop" id="hp-auto" popover="auto" data-pop="auto">
        <strong>auto</strong>
        <p>${esc(this.s("autoBody"))}</p>
      </div>

      <div class="hp-pop" id="hp-hint" popover="${probe.hintPopover() ? "hint" : "manual"}" data-pop="hint" data-sim="${!probe.hintPopover()}">
        <strong>hint</strong>
        <p>${esc(this.s("hintBody"))}</p>
        <button class="btn tiny" type="button" data-open="nested" data-from="hint" ${this.state.nested ? "" : "hidden"}>${esc(this.s("showNested"))}</button>
      </div>

      <div class="hp-pop" id="hp-nested" popover="hint" data-pop="nested" data-sim="${!probe.hintPopover()}">
        <strong>nested hint</strong>
        <p>${esc(this.s("nestedBody"))}</p>
      </div>

      <div class="hp-pop" id="hp-manual" popover="manual" data-pop="manual" data-sim="false">
        <strong>manual</strong>
        <p>${esc(this.s("manualBody"))}</p>
        <button class="btn tiny" type="button" data-action="hide" data-target="manual">${esc(this.s("close"))}</button>
      </div>`;
  }

  afterRender() {
    this._native = probe.popover();
    this._hintNative = probe.hintPopover();
    this.dataset.native = String(this._native);
    this._open = new Set();

    this.shadowRoot.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        const name = openBtn.dataset.open;
        const trigger = openBtn;
        this.setTimeout(() => this.open(name, trigger), 0);
        return;
      }
      const hideBtn = e.target.closest("[data-action='hide']");
      if (hideBtn) this.close(hideBtn.dataset.target);

      const closeAll = e.target.closest("[data-action='closeall']");
      if (closeAll) this.closeAll();
    });

    this.$$("[data-pop]").forEach((pop) => {
      pop.addEventListener("toggle", (e) => {
        const name = pop.dataset.pop;
        if (e.newState === "open") this._open.add(name);
        else this._open.delete(name);
        this.logLine(this.$("[data-log]"), `toggle ${name} → ${e.newState}`, e.newState === "open" ? "ok" : "info");
        this.paintStack();
      });
      pop.addEventListener("beforetoggle", () => this.position(pop));
    });

    if (!this._native) this.simulatedFallback();
    this.paintStack();
    this.setStatus(
      this._hintNative ? this.s("native") : this.s("simulated"),
      this._hintNative ? "info" : "warn"
    );
  }

  destroy() {
    this._outside && this.shadowRoot.ownerDocument.removeEventListener("pointerdown", this._outside);
  }

  simulatedFallback() {
    // No native popover: emulate light dismiss for auto/hint, keep manual open.
    this.shadowRoot.addEventListener("click", (e) => {
      const pop = e.target.closest("[data-pop]");
      if (pop) return;
      if (e.target.closest("[data-open]")) return;
      this.$$("[data-pop][data-open='true'][data-pop='auto'], [data-open='true'][data-pop='hint']").forEach((p) =>
        this.close(p.dataset.pop)
      );
    });
  }

  position(pop) {
    if (!this._native) return;
    const from = this._lastTrigger;
    if (!from) return;
    const rect = from.getBoundingClientRect();
    const width = Math.min(272, window.innerWidth - 24);
    let left = Math.min(rect.left, window.innerWidth - width - 12);
    let top = rect.bottom + 8;
    if (top + 140 > window.innerHeight) top = Math.max(12, rect.top - 148);
    pop.style.left = `${Math.max(12, left)}px`;
    pop.style.top = `${top}px`;
  }

  open(name, trigger) {
    if (name === "nested" && !this.state.nested) return;
    if (name === "dialog") this._lastTrigger = trigger;
    else this._lastTrigger = trigger;
    const pop = this.$(`[data-pop="${name}"]`);
    if (!pop) return;

    if (name === "auto" || name === "hint" || name === "nested" || name === "manual") {
      // retarget hint popovers so the chosen mode is what actually opens
    }
    if (this._native) {
      this.position(pop);
      try {
        pop.showPopover();
      } catch {
        /* already open */
      }
    } else {
      pop.dataset.open = "true";
      this._open.add(name);
      this.positionSim(pop, trigger);
      this.paintStack();
      this.logLine(this.$("[data-log]"), `open ${name} · simulated`, "ok");
    }
  }

  positionSim(pop, trigger) {
    const rect = trigger.getBoundingClientRect();
    pop.style.position = "fixed";
    pop.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - 284))}px`;
    pop.style.top = `${Math.min(window.innerHeight - 160, rect.bottom + 8)}px`;
  }

  close(name) {
    const pop = this.$(`[data-pop="${name}"]`);
    if (!pop) return;
    if (this._native) {
      try {
        pop.hidePopover();
      } catch {
        /* noop */
      }
    } else {
      delete pop.dataset.open;
      this._open.delete(name);
      this.paintStack();
      this.logLine(this.$("[data-log]"), `close ${name} · simulated`, "info");
    }
  }

  closeAll() {
    [...this._open].forEach((name) => this.close(name));
  }

  paintStack() {
    const stack = this.$("[data-stack]");
    if (!stack) return;
    if (!this._open.size) {
      stack.innerHTML = `<span class="empty-note">${esc(this.s("empty"))}</span>`;
      return;
    }
    stack.innerHTML = [...this._open]
      .map((name) => `<span class="hp-chip"><b>${esc(name)}</b> · ${name === "dialog" ? "auto" : name === "nested" ? "hint" : name}</span>`)
      .join("");
  }

  update() {
    const details = this.$('[data-open][data-from="dialog"]');
    if (details) details.dataset.open = this.state.mode;
    const hint = this.$('[data-pop="hint"]');
    if (hint) {
      hint.setAttribute("popover", this._hintNative ? "hint" : "manual");
      hint.dataset.sim = String(!this._hintNative);
    }
    const nestedBtn = this.$('[data-open="nested"]');
    if (nestedBtn) nestedBtn.hidden = !this.state.nested;
    const hintRule = this.$(".field-hint");
    if (hintRule) {
      hintRule.textContent =
        this.state.mode === "auto"
          ? this.s("autoRule")
          : this.state.mode === "hint"
            ? this.s("hintRule")
            : this.s("manualRule");
    }
  }

  code() {
    return `<!-- the dialog: an ordinary auto popover -->
<div popover="auto" id="dialog">
  <h2>Update available</h2>
  <button popovertarget="details">Details</button>
</div>

<!-- this is the whole feature: one attribute -->
<div popover="hint" id="details">
  Sits next to the dialog. Light dismissed, but does not close it.
</div>

<!-- nested hints do not close their parent -->
<div popover="hint" id="deeper">
  Opened from inside #details, so #details stays open.
</div>

<script>
  // you can still drive it from script
  details.showPopover();
  details.hidePopover();
  details.addEventListener('toggle', (e) => console.log(e.newState));
</script>

/* ${this.state.mode === "auto" ? "auto closes the dialog when details opens" : this.state.mode === "hint" ? "hint keeps the dialog open" : "manual needs explicit closing"} */`;
  }
}

customElements.define("mww-hint-popover", HintPopoverDemo);
export const tag = "mww-hint-popover";

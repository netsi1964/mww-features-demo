/* ==========================================================================
   <mww-view-transition-pseudo> — the pseudo-element tree
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Reorder → pseudo tree",
    duration: "Duration",
    shuffle: "Shuffle",
    tree: "Pseudo-element tree",
    supported: "startViewTransition available",
    unsupported: "No View Transition API — the reorder is instant",
    note: "Each named element gets a group with an old and a new snapshot. Styling those pseudo-elements is how the animation is changed.",
    hint: "Shuffle the list and watch the cards move instead of jumping.",
    item: "Report",
    names: ["hero", "list", "card-1", "card-2"],
  },
  da: {
    stage: "Omrokér → pseudo-træ",
    duration: "Varighed",
    shuffle: "Bland",
    tree: "Pseudo-element-træ",
    supported: "startViewTransition tilgængelig",
    unsupported: "Ingen View Transition API — omrokeringen er instant",
    note: "Hvert navngivet element får en gruppe med et gammelt og et nyt snapshot. Det er dem, du styler for at ændre animationen.",
    hint: "Bland listen og se kortene flytte sig i stedet for at springe.",
    item: "Rapport",
    names: ["hero", "list", "card-1", "card-2"],
  },
  es: {
    stage: "Reordenar → árbol de pseudo",
    duration: "Duración",
    shuffle: "Mezclar",
    tree: "Árbol de pseudo-elementos",
    supported: "startViewTransition disponible",
    unsupported: "Sin View Transition API: el cambio es instantáneo",
    note: "Cada elemento con nombre recibe un grupo con una instantánea vieja y otra nueva. Estilizar esos pseudo-elementos cambia la animación.",
    hint: "Mezcla la lista y mira las tarjetas moverse en vez de saltar.",
    item: "Informe",
    names: ["hero", "list", "card-1", "card-2"],
  },
  ch: {
    stage: "重排 → 伪元素树",
    duration: "时长",
    shuffle: "打乱",
    tree: "伪元素树",
    supported: "startViewTransition 可用",
    unsupported: "没有 View Transition API——重排是瞬时的",
    note: "每个命名元素都会得到一个组，里面有旧快照和新快照。改动画就是给这些伪元素写样式。",
    hint: "打乱列表，看卡片移动而不是瞬移。",
    item: "报告",
    names: ["hero", "list", "card-1", "card-2"],
  },
};

const ITEMS = [1, 2, 3, 4];

export class ViewTransitionPseudoDemo extends DemoElement {
  static demo = "viewTransitionPseudo";
  static prefix = "vtp";
  static defaults = { duration: 450 };
  static strings = STR;

  static css = `
    .vtp-grid { display: grid; gap: .7rem; }
    @container lab (min-width: 44rem) { .vtp-grid { grid-template-columns: minmax(0,1fr) 15rem; } }
    .vtp-list { display: grid; gap: .35rem; }
    .vtp-item { view-transition-name: auto; display: flex; align-items: center; gap: .5rem; border: 1px solid var(--line); border-radius: 8px; background: var(--panel-a); padding: .45rem .55rem; }
    .vtp-item b { width: 20px; height: 20px; border-radius: 5px; background: rgba(201,255,74,.14); color: var(--accent); display: grid; place-items: center; font-family: var(--font-mono); font-size: .55rem; }
    .vtp-item span { font-size: .72rem; }
    .vtp-tree { display: grid; gap: .2rem; font-family: var(--font-mono); font-size: .58rem; color: var(--dim); }
    .vtp-tree i { color: var(--faint); }
    .vtp-tree b { color: var(--accent); font-weight: 400; }
    .vtp-tree div[data-depth="1"] { padding-left: .8rem; }
    .vtp-tree div[data-depth="2"] { padding-left: 1.6rem; }
    .vtp-tree div[data-depth="3"] { padding-left: 2.4rem; }
  `;

  controls() {
    return this.range({ key: "duration", label: this.s("duration"), min: 120, max: 1200, step: 20, unit: " ms" });
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    return `<div class="vtp-grid">
      <div class="stack">
        <div class="vtp-list" data-list>
          ${ITEMS.map(
            (n) => `<div class="vtp-item"><b>0${n}</b><span>${esc(this.s("item"))} ${n}</span></div>`
          ).join("")}
        </div>
        <div class="row">
          <button class="btn accent tiny" type="button" data-action="shuffle">${esc(this.s("shuffle"))}</button>
          <span class="badge" data-support></span>
        </div>
      </div>
      <div class="stack">
        <span class="mono-label">${esc(this.s("tree"))}</span>
        <div class="vtp-tree" data-tree></div>
      </div>
    </div>`;
  }

  afterRender() {
    this._supported = typeof document.startViewTransition === "function";
    this.$("[data-support]").textContent = this._supported ? this.s("supported") : this.s("unsupported");
    this.$("[data-support]").dataset.tone = this._supported ? "ok" : "warn";
    this.$('[data-action="shuffle"]').addEventListener("click", () => this.shuffle());
    document.documentElement.style.setProperty("--vt-duration", "450ms");
    this.paint();
  }

  shuffle() {
    const list = this.$("[data-list]");
    const items = [...list.children];
    const order = items.map((el, i) => i).sort(() => Math.random() - 0.5);
    const apply = () => order.forEach((i) => list.append(items[i]));
    if (this._supported) document.startViewTransition(apply);
    else apply();
    this.paint();
  }

  paint() {
    document.documentElement.style.setProperty("--vt-duration", `${this.state.duration}ms`);
    const names = this.s("names");
    this.$("[data-tree]").innerHTML = `
      <div data-depth="0"><b>::view-transition</b></div>
      ${names
        .map(
          (n, i) => `
        <div data-depth="1"><b>::view-transition-group(${n})</b></div>
        <div data-depth="2"><i>::view-transition-image-pair(${n})</i></div>
        <div data-depth="3"><i>::view-transition-old(${n})</i></div>
        <div data-depth="3"><i>::view-transition-new(${n})</i></div>`
        )
        .join("")}`;
    this.setStatus(
      this._supported ? `${this.state.duration} ms` : this.s("unsupported"),
      this._supported ? "ok" : "warn"
    );
  }

  update() {
    this.paint();
  }

  code() {
    return `/* every item names itself from its position */
.item { view-transition-name: auto; }

/* the browser builds this tree */
::view-transition
└─ ::view-transition-group(card-1)
   ├─ ::view-transition-image-pair(card-1)
   │  ├─ ::view-transition-old(card-1)
   │  └─ ::view-transition-new(card-1)

/* and this is how you tune it */
::view-transition-group(*) {
  animation-duration: ${this.state.duration}ms;
}

/* reorder with one call */
document.startViewTransition(() => reorder());`;
  }
}

customElements.define("mww-view-transition-pseudo", ViewTransitionPseudoDemo);
export const tag = "mww-view-transition-pseudo";

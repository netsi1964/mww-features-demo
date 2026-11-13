/* ==========================================================================
   <mww-details-accordion> — <details> + ::details-content
   ========================================================================== */

import { DemoElement } from "../base.js";
import { esc } from "../../util.js";

const STR = {
  en: {
    stage: "Disclosure, animated in CSS",
    single: "One open at a time",
    q1: "What happens to the old service worker?",
    a1: "It keeps running until every client is gone. Close all tabs, or navigate them elsewhere, and the new one activates on the next visit.",
    q2: "Why is my cached CSS stale?",
    a2: "Because the cache name did not change. Version the cache with the service worker version and serve from that specific cache, not from caches.match().",
    q3: "Do I need a plugin for this accordion?",
    a3: "No. <details> is native: keyboard support, find-in-page and no JavaScript. The animation is a transition on ::details-content.",
    note: "Two attributes do the work: `name` groups the panels so opening one closes the others, and `::details-content` is what makes the height animatable.",
    hint: "Tab through the summaries — the disclosure is a real button for free.",
    open: "open",
    closed: "closed",
  },
  da: {
    stage: "Disclosure, animeret i CSS",
    single: "Én åben ad gangen",
    q1: "Hvad sker der med den gamle service worker?",
    a1: "Den kører, indtil alle klienter er væk. Luk alle faner, eller navigér dem væk, og den nye aktiverer ved næste besøg.",
    q2: "Hvorfor er mit cachede CSS forældet?",
    a2: "Fordi cachenavnet ikke ændrede sig. Versionér cachen sammen med service workeren, og servér fra netop den cache — ikke fra caches.match().",
    q3: "Skal jeg bruge et plugin til denne accordion?",
    a3: "Nej. <details> er native: tastatur, find-på-siden og ingen JavaScript. Animationen er en transition på ::details-content.",
    note: "To attributter gør arbejdet: `name` grupperer panelerne, så én åbning lukker de andre, og `::details-content` gør højden animerbar.",
    hint: "Tab gennem summaryerne — disclosure er en rigtig knap, gratis.",
    open: "åben",
    closed: "lukket",
  },
  es: {
    stage: "Disclosure, animado en CSS",
    single: "Uno abierto a la vez",
    q1: "¿Qué pasa con el service worker antiguo?",
    a1: "Sigue hasta que no queda ningún cliente. Cierra todas las pestañas o llévalas a otro sitio y el nuevo se activa en la próxima visita.",
    q2: "¿Por qué mi CSS en caché está obsoleto?",
    a2: "Porque el nombre de la caché no cambió. Versiona la caché con el service worker y sirve desde esa caché concreta, no desde caches.match().",
    q3: "¿Necesito un plugin para este acordeón?",
    a3: "No. <details> es nativo: teclado, buscar en la página y sin JavaScript. La animación es una transición en ::details-content.",
    note: "Dos atributos hacen el trabajo: `name` agrupa los paneles para que abrir uno cierre los demás, y `::details-content` hace animable la altura.",
    hint: "Recorre los summary con Tab: el disclosure es un botón real, gratis.",
    open: "abierto",
    closed: "cerrado",
  },
  ch: {
    stage: "CSS 动画的 disclosure",
    single: "同时只开一个",
    q1: "旧的 service worker 会怎样？",
    a1: "它会一直运行到所有客户端都消失。关掉所有标签页，或把它们导航到别处，下次访问时新的才会激活。",
    q2: "为什么我缓存的 CSS 是旧的？",
    a2: "因为缓存名没变。让缓存名跟随 service worker 版本，并且只从那个缓存取，而不是 caches.match()。",
    q3: "这个折叠面板需要插件吗？",
    a3: "不需要。<details> 是原生的：键盘、页内查找，无需 JavaScript。动画只是 ::details-content 上的过渡。",
    note: "两个属性就够了：`name` 让面板成组，开一个关其他；`::details-content` 让高度可以动画。",
    hint: "用 Tab 走一遍 summary——disclosure 本身就是真按钮。",
    open: "打开",
    closed: "关闭",
  },
};

export class DetailsAccordionDemo extends DemoElement {
  static demo = "detailsAccordion";
  static prefix = "da2";
  static defaults = { single: true };
  static strings = STR;

  static css = `
    :host { interpolate-size: allow-keywords; }

    .da-list { display: grid; gap: .4rem; }
    details {
      border: 1px solid var(--line);
      border-radius: var(--r-2);
      background: var(--panel-a);
      overflow: hidden;
    }
    summary {
      display: flex;
      align-items: center;
      gap: .5rem;
      padding: .65rem .75rem;
      font-size: .8rem;
      color: var(--text);
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker { display: none; }
    summary::after {
      content: "+";
      margin-left: auto;
      font-family: var(--font-mono);
      color: var(--accent);
      transition: rotate var(--dur-2) var(--ease);
    }
    details[open] summary::after { rotate: 45deg; }
    summary:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
    details p { margin: 0; padding: 0 .75rem .75rem; font-size: .74rem; line-height: 1.6; color: var(--dim); }

    details::details-content {
      block-size: 0;
      overflow: hidden;
      content-visibility: hidden;
      transition: block-size var(--dur-2) var(--ease), content-visibility var(--dur-2) allow-discrete;
    }
    details[open]::details-content {
      block-size: auto;
      content-visibility: visible;
    }
    @supports not selector(::details-content) {
      details p { padding-block: 0 .75rem; }
    }
  `;

  controls() {
    return `${this.toggle({ key: "single", label: this.s("single"), hint: this.s("hint") })}`;
  }

  stageTitle() {
    return this.s("stage");
  }

  note() {
    return this.s("note");
  }

  stage() {
    const items = [
      [this.s("q1"), this.s("a1")],
      [this.s("q2"), this.s("a2")],
      [this.s("q3"), this.s("a3")],
    ];
    return `<div class="da-list" data-list>
      ${items
        .map(
          ([q, a], i) =>
            `<details ${i === 0 ? "open" : ""} ${this.state.single ? 'name="faq"' : ""}>
              <summary>${esc(q)}</summary>
              <p>${esc(a)}</p>
            </details>`
        )
        .join("")}
    </div>`;
  }

  afterRender() {
    this.$$("details").forEach((d) =>
      d.addEventListener("toggle", () => this.setStatus(d.open ? this.s("open") : this.s("closed"), ""))
    );
    this.setStatus(this.s("open"), "");
  }

  update() {
    this.$$("details").forEach((d) => {
      if (this.state.single) d.setAttribute("name", "faq");
      else d.removeAttribute("name");
    });
  }

  code() {
    return `<!-- the native part -->
<details ${this.state.single ? 'name="faq"' : ""}>
  <summary>Why is my cached CSS stale?</summary>
  <p>Because the cache name did not change.</p>
</details>

/* the animation part */
:root { interpolate-size: allow-keywords; }

details::details-content {
  block-size: 0;
  overflow: hidden;
  content-visibility: hidden;
  transition:
    block-size .3s,
    content-visibility .3s allow-discrete;
}

details[open]::details-content {
  block-size: auto;
  content-visibility: visible;
}`;
  }
}

customElements.define("mww-details-accordion", DetailsAccordionDemo);
export const tag = "mww-details-accordion";

/* ==========================================================================
   i18n — four languages, no dependencies, no build step.
   English is the default; the choice is remembered per browser.
   ========================================================================== */

import { readParam, writeParams } from "./query.js";

export const LANGS = [  { code: "en", label: "EN", name: "English", htmlLang: "en" },
  { code: "da", label: "DA", name: "Dansk", htmlLang: "da" },
  { code: "es", label: "ES", name: "Español", htmlLang: "es" },
  { code: "ch", label: "中文", name: "中文", htmlLang: "zh-Hans" },
];

export const UI = {
  en: {
    "a11y.skip": "Skip to content",
    brand: "Feature Lab",
    brandSub: "Modern Web Weekly",
    "nav.features": "Features",
    "nav.sources": "Sources",
    "nav.about": "About",
    "nav.label": "Main",
    "lang.label": "Language",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",
    "theme.lightOn": "Light theme on",
    "theme.darkOn": "Dark theme on",

    "hero.eyebrow": "Modern Web Weekly · 2023 → 2026",
    "hero.titleA": "{n} features",
    "hero.titleB": "from the modern web",
    "hero.lede":
      "The Modern Web Weekly archive, turned into something you can touch. Pick a feature, read the short version, then move the sliders and watch the browser answer.",
    "hero.stat1": "features",
    "hero.stat2": "languages",
    "hero.stat3": "dependencies",
    "hero.cta1": "Open the first lab",
    "hero.cta2": "See the sources",
    "hero.ticker": "All {n}",

    "toolbar.search": "Search features, APIs or tags…",
    "toolbar.all": "All",
    "toolbar.count": "{n} features",
    "toolbar.one": "1 feature",
    "toolbar.empty": "Nothing matches “{q}”. Try a different word.",
    "toolbar.clear": "Clear filters",
    "toolbar.label": "Filter by category",
    "sort.label": "Sort by",
    "sort.date": "Date",
    "sort.title": "Title",
    "sort.category": "Category",
    "sort.clear": "Clear sorting",
    "sort.hint": "Click to cycle: off → ascending → descending",
    "sort.asc": "ascending",
    "sort.desc": "descending",
    "sort.none": "not sorted",

    "cat.share": "Sharing",
    "cat.css": "CSS",
    "cat.device": "Device APIs",
    "cat.ui": "UI & components",
    "cat.pwa": "PWA",
    "cat.stream": "Streaming HTML",
    "cat.perf": "Performance",
    "cat.platform": "Platform quirks",

    "card.open": "Open lab",
    "card.issue": "Issue",
    "card.support": "Support",

    "support.title": "Browser support",
    "support.yes": "Supported",
    "support.partial": "Partial",
    "support.no": "Not supported",
    "support.chrome": "Chrome",
    "support.safari": "Safari",
    "support.firefox": "Firefox",
    "support.note":
      "Version data from MDN browser-compat-data (8.1.9). Each demo also checks your own browser.",
    "support.yours": "Your browser",

    "sources.kicker": "{n} issues",
    "sources.title": "Every card has a source",
    "sources.lede":
      "Tags show which features each issue contributed. Read the original write-up for the full story, the edge cases and the screenshots.",
    "sources.open": "Read issue",
    "sources.none": "Reference",

    "about.kicker": "How it is built",
    "about.title": "Nothing between you and the platform",
    "about.lede":
      "No framework, no bundler, no runtime. Just the browser APIs from the newsletter — plus the platform features used to present them.",
    "about.c1t": "Custom elements",
    "about.c1b":
      "Every demo is a self-contained <mww-*> web component with its own shadow root, state and cleanup.",
    "about.c2t": "Container queries",
    "about.c2b":
      "Cards, panels and demos reflow by their own width, not the viewport. Resize the window and watch.",
    "about.c3t": "CSS variables",
    "about.c3b":
      "One token set drives the page and every shadow tree. Demos write their state straight into variables.",
    "about.c4t": "Four languages, no build",
    "about.c4b":
      "Danish, English, Spanish and Chinese, swapped at runtime with <html lang> kept honest.",
    "about.c5t": "Agent & model",
    "about.c5b":
      "An OpenCode agent on OpenRouter, model deepseek/deepseek-v4.1-flash-1017 ($0.15/M in, $0.60/M out).",
    "about.c6t": "Cost & time",
    "about.c6b":
      "≈ $0.18 in tokens and ≈ 4 hours of model time for 42 features, docs and deploy.",
    "about.c7t": "Sources",
    "about.c7b":
      "40 issues of Modern Web Weekly (2023–2026). Paywalled issues are cited by public title and teaser, plus official docs.",
    "about.c8t": "Accessibility",
    "about.c8b":
      "Contrast-checked text, visible focus rings, 24px minimum targets, live regions and reduced-motion support.",

    "detail.back": "All features",
    "detail.lab": "Try it",
    "detail.labMeta": "Every setting below changes the live result",
    "detail.settings": "Settings",
    "detail.docs": "Read more",
    "detail.docsLede": "Official documentation",
    "detail.readIssue": "Read the original issue",
    "detail.prev": "Previous",
    "detail.next": "Next",
    "detail.issue": "Issue",

    "footer.tagline":
      "A playground built on Modern Web Weekly, 2024–2026.",
    "footer.built": "Vanilla JS · Container queries · CSS custom properties",
    "footer.frameworks":
      "No frameworks. No build step. Custom elements all the way down.",

    "toast.copied": "Copied to clipboard",
    "toast.copyfail": "Copy failed — select the code manually",
  },

  da: {
    "a11y.skip": "Spring til indhold",
    brand: "Feature Lab",
    brandSub: "Modern Web Weekly",
    "nav.features": "Features",
    "nav.sources": "Kilder",
    "nav.about": "Om",
    "nav.label": "Hovedmenu",
    "lang.label": "Sprog",
    "theme.toLight": "Skift til lyst tema",
    "theme.toDark": "Skift til mørkt tema",
    "theme.lightOn": "Lyst tema slået til",
    "theme.darkOn": "Mørkt tema slået til",

    "hero.eyebrow": "Modern Web Weekly · 2023 → 2026",
    "hero.titleA": "{n} features",
    "hero.titleB": "fra det moderne web",
    "hero.lede":
      "Arkivet fra Modern Web Weekly, gjort til noget du kan røre ved. Vælg en feature, læs den korte version, og flyt så på skyderne og se browseren svare.",
    "hero.stat1": "features",
    "hero.stat2": "sprog",
    "hero.stat3": "afhængigheder",
    "hero.cta1": "Åbn det første lab",
    "hero.cta2": "Se kilderne",
    "hero.ticker": "Alle {n}",

    "toolbar.search": "Søg i features, API'er eller tags…",
    "toolbar.all": "Alle",
    "toolbar.count": "{n} features",
    "toolbar.one": "1 feature",
    "toolbar.empty": "Intet matcher “{q}”. Prøv et andet ord.",
    "toolbar.clear": "Ryd filtre",
    "toolbar.label": "Filtrér efter kategori",
    "sort.label": "Sortér efter",
    "sort.date": "Dato",
    "sort.title": "Titel",
    "sort.category": "Kategori",
    "sort.clear": "Ryd sortering",
    "sort.hint": "Klik for at skifte: fra → stigende → faldende",
    "sort.asc": "stigende",
    "sort.desc": "faldende",
    "sort.none": "ikke sorteret",

    "cat.share": "Deling",
    "cat.css": "CSS",
    "cat.device": "Enheds-API'er",
    "cat.ui": "UI & komponenter",
    "cat.pwa": "PWA",
    "cat.stream": "Streaming HTML",
    "cat.perf": "Ydelse",
    "cat.platform": "Platformsfinter",

    "card.open": "Åbn lab",
    "card.issue": "Udgave",
    "card.support": "Support",

    "support.title": "Browsersupport",
    "support.yes": "Understøttet",
    "support.partial": "Delvist",
    "support.no": "Ikke understøttet",
    "support.chrome": "Chrome",
    "support.safari": "Safari",
    "support.firefox": "Firefox",
    "support.note":
      "Versionsdata fra MDN browser-compat-data (8.1.9). Hver demo tjekker også din egen browser.",
    "support.yours": "Din browser",

    "sources.kicker": "{n} udgaver",
    "sources.title": "Hvert kort har en kilde",
    "sources.lede":
      "Tags viser, hvilke features hver udgave har bidraget med. Læs det originale opslag for hele historien, kantcases og skærmbillederne.",
    "sources.open": "Læs udgave",
    "sources.none": "Reference",

    "about.kicker": "Sådan er det bygget",
    "about.title": "Intet mellem dig og platformen",
    "about.lede":
      "Ingen framework, ingen bundler, ingen runtime. Kun browser-API'erne fra nyhedsbrevet — og de platformsfunktioner der præsenterer dem.",
    "about.c1t": "Custom elements",
    "about.c1b":
      "Hver demo er et selvstændigt <mww-*> web component med sin egen shadow root, tilstand og oprydning.",
    "about.c2t": "Container queries",
    "about.c2b":
      "Kort, paneler og demoer tilpasser sig deres egen bredde — ikke viewporten. Træk i vinduet og se.",
    "about.c3t": "CSS-variabler",
    "about.c3b":
      "Ét tokensæt styrer siden og hver shadow tree. Demoerne skriver deres tilstand direkte ned i variabler.",
    "about.c4t": "Fire sprog, intet build",
    "about.c4b":
      "Dansk, engelsk, spansk og kinesisk, skiftet ved kørsel — med <html lang> holdt ærlig.",
    "about.c5t": "Agent og model",
    "about.c5b":
      "En OpenCode-agent på OpenRouter, model deepseek/deepseek-v4.1-flash-1017 (0,15 $/M ind, 0,60 $/M ud).",
    "about.c6t": "Pris og tid",
    "about.c6b":
      "Ca. 0,18 $ i tokens og ca. 4 timers modeltid til 42 features, dokumentation og deploy.",
    "about.c7t": "Kilder",
    "about.c7b":
      "40 udgaver af Modern Web Weekly (2023–2026). Paywallede udgaver citeres med offentlig titel og teaser plus officiel dokumentation.",
    "about.c8t": "Tilgængelighed",
    "about.c8b":
      "Kontrasttjekket tekst, synlig fokusring, min. 24 px mål, live-regioner og respekt for reduced motion.",

    "detail.back": "Alle features",
    "detail.lab": "Prøv det",
    "detail.labMeta": "Hver indstilling nedenfor ændrer resultatet med det samme",
    "detail.settings": "Indstillinger",
    "detail.docs": "Læs mere",
    "detail.docsLede": "Officiel dokumentation",
    "detail.readIssue": "Læs den originale udgave",
    "detail.prev": "Forrige",
    "detail.next": "Næste",
    "detail.issue": "Udgave",

    "footer.tagline":
      "En legeplads bygget på Modern Web Weekly, 2024–2026.",
    "footer.built": "Vanilla JS · Container queries · CSS-variabler",
    "footer.frameworks":
      "Ingen frameworks. Intet build. Custom elements hele vejen ned.",

    "toast.copied": "Kopieret til udklipsholderen",
    "toast.copyfail": "Kopiering fejlede — markér koden manuelt",
  },

  es: {
    "a11y.skip": "Saltar al contenido",
    brand: "Feature Lab",
    brandSub: "Modern Web Weekly",
    "nav.features": "Funciones",
    "nav.sources": "Fuentes",
    "nav.about": "Acerca de",
    "nav.label": "Principal",
    "lang.label": "Idioma",
    "theme.toLight": "Cambiar al tema claro",
    "theme.toDark": "Cambiar al tema oscuro",
    "theme.lightOn": "Tema claro activado",
    "theme.darkOn": "Tema oscuro activado",

    "hero.eyebrow": "Modern Web Weekly · 2023 → 2026",
    "hero.titleA": "{n} funciones",
    "hero.titleB": "de la web moderna",
    "hero.lede":
      "El archivo de Modern Web Weekly, convertido en algo que puedes tocar. Elige una función, lee la versión corta y mueve los controles para ver responder al navegador.",
    "hero.stat1": "funciones",
    "hero.stat2": "idiomas",
    "hero.stat3": "dependencias",
    "hero.cta1": "Abrir el primer laboratorio",
    "hero.cta2": "Ver las fuentes",
    "hero.ticker": "Las {n}",

    "toolbar.search": "Busca funciones, API o etiquetas…",
    "toolbar.all": "Todas",
    "toolbar.count": "{n} funciones",
    "toolbar.one": "1 función",
    "toolbar.empty": "Nada coincide con “{q}”. Prueba otra palabra.",
    "toolbar.clear": "Borrar filtros",
    "toolbar.label": "Filtrar por categoría",
    "sort.label": "Ordenar por",
    "sort.date": "Fecha",
    "sort.title": "Título",
    "sort.category": "Categoría",
    "sort.clear": "Borrar orden",
    "sort.hint": "Pulsa para alternar: sin orden → ascendente → descendente",
    "sort.asc": "ascendente",
    "sort.desc": "descendente",
    "sort.none": "sin ordenar",

    "cat.share": "Compartir",
    "cat.css": "CSS",
    "cat.device": "API de dispositivo",
    "cat.ui": "UI y componentes",
    "cat.pwa": "PWA",
    "cat.stream": "HTML en streaming",
    "cat.perf": "Rendimiento",
    "cat.platform": "Rarezas de plataforma",

    "card.open": "Abrir laboratorio",
    "card.issue": "Edición",
    "card.support": "Soporte",

    "support.title": "Soporte del navegador",
    "support.yes": "Compatible",
    "support.partial": "Parcial",
    "support.no": "No compatible",
    "support.chrome": "Chrome",
    "support.safari": "Safari",
    "support.firefox": "Firefox",
    "support.note":
      "Datos de versión de MDN browser-compat-data (8.1.9). Cada demo también comprueba tu navegador.",
    "support.yours": "Tu navegador",

    "sources.kicker": "{n} ediciones",
    "sources.title": "Cada tarjeta tiene una fuente",
    "sources.lede":
      "Las etiquetas muestran qué funciones aportó cada edición. Lee el artículo original para la historia completa, los casos límite y las capturas.",
    "sources.open": "Leer edición",
    "sources.none": "Referencia",

    "about.kicker": "Cómo está hecho",
    "about.title": "Nada entre tú y la plataforma",
    "about.lede":
      "Sin framework, sin bundler, sin runtime. Solo las API del navegador del boletín y las funciones de plataforma que las presentan.",
    "about.c1t": "Custom elements",
    "about.c1b":
      "Cada demo es un componente web <mww-*> independiente, con su propio shadow root, estado y limpieza.",
    "about.c2t": "Container queries",
    "about.c2b":
      "Tarjetas, paneles y demos se reordenan según su propio ancho, no el viewport. Cambia el tamaño de la ventana y mira.",
    "about.c3t": "Variables CSS",
    "about.c3b":
      "Un solo juego de tokens controla la página y cada shadow tree. Las demos escriben su estado directamente en variables.",
    "about.c4t": "Cuatro idiomas, sin build",
    "about.c4b":
      "Danés, inglés, español y chino, intercambiados en tiempo de ejecución con <html lang> siempre correcto.",
    "about.c5t": "Agente y modelo",
    "about.c5b":
      "Un agente de OpenCode sobre OpenRouter, modelo deepseek/deepseek-v4.1-flash-1017 (0,15 $/M entrada, 0,60 $/M salida).",
    "about.c6t": "Coste y tiempo",
    "about.c6b":
      "≈ 0,18 $ en tokens y ≈ 4 horas de modelo para 42 funciones, documentación y despliegue.",
    "about.c7t": "Fuentes",
    "about.c7b":
      "40 ediciones de Modern Web Weekly (2023–2026). Las de pago se citan por título y teaser públicos, más documentación oficial.",
    "about.c8t": "Accesibilidad",
    "about.c8b":
      "Texto con contraste comprobado, foco visible, objetivos de 24 px, regiones en vivo y respeto por reduced motion.",

    "detail.back": "Todas las funciones",
    "detail.lab": "Pruébalo",
    "detail.labMeta": "Cada ajuste de abajo cambia el resultado en vivo",
    "detail.settings": "Ajustes",
    "detail.docs": "Más información",
    "detail.docsLede": "Documentación oficial",
    "detail.readIssue": "Leer la edición original",
    "detail.prev": "Anterior",
    "detail.next": "Siguiente",
    "detail.issue": "Edición",

    "footer.tagline":
      "Un patio de juegos construido sobre Modern Web Weekly, 2024–2026.",
    "footer.built": "JS vanilla · Container queries · Variables CSS",
    "footer.frameworks":
      "Sin frameworks. Sin build. Custom elements hasta el fondo.",

    "toast.copied": "Copiado al portapapeles",
    "toast.copyfail": "No se pudo copiar: selecciona el código a mano",
  },

  ch: {
    "a11y.skip": "跳到内容",
    brand: "Feature Lab",
    brandSub: "Modern Web Weekly",
    "nav.features": "特性",
    "nav.sources": "来源",
    "nav.about": "关于",
    "nav.label": "主导航",
    "lang.label": "语言",
    "theme.toLight": "切换到浅色主题",
    "theme.toDark": "切换到深色主题",
    "theme.lightOn": "已切换到浅色主题",
    "theme.darkOn": "已切换到深色主题",

    "hero.eyebrow": "Modern Web Weekly · 2023 → 2026",
    "hero.titleA": "{n} 项特性",
    "hero.titleB": "来自现代 Web",
    "hero.lede":
      "Modern Web Weekly 的档案，做成了可以上手玩的东西。选一项特性，读一段简述，然后拖动控件，看浏览器即时反应。",
    "hero.stat1": "特性",
    "hero.stat2": "语言",
    "hero.stat3": "依赖",
    "hero.cta1": "打开第一个实验",
    "hero.cta2": "查看来源",
    "hero.ticker": "全部 {n}",

    "toolbar.search": "搜索特性、API 或标签…",
    "toolbar.all": "全部",
    "toolbar.count": "{n} 项特性",
    "toolbar.one": "1 项特性",
    "toolbar.empty": "没有匹配“{q}”的结果，换个词试试。",
    "toolbar.clear": "清除筛选",
    "toolbar.label": "按类别筛选",
    "sort.label": "排序",
    "sort.date": "日期",
    "sort.title": "标题",
    "sort.category": "类别",
    "sort.clear": "清除排序",
    "sort.hint": "点击循环：不排序 → 升序 → 降序",
    "sort.asc": "升序",
    "sort.desc": "降序",
    "sort.none": "未排序",

    "cat.share": "共享",
    "cat.css": "CSS",
    "cat.device": "设备 API",
    "cat.ui": "界面与组件",
    "cat.pwa": "PWA",
    "cat.stream": "流式 HTML",
    "cat.perf": "性能",
    "cat.platform": "平台差异",

    "card.open": "打开实验",
    "card.issue": "期号",
    "card.support": "支持",

    "support.title": "浏览器支持",
    "support.yes": "支持",
    "support.partial": "部分支持",
    "support.no": "不支持",
    "support.chrome": "Chrome",
    "support.safari": "Safari",
    "support.firefox": "Firefox",
    "support.note": "版本数据来自 MDN browser-compat-data（8.1.9）。每个演示还会检测你自己的浏览器。",
    "support.yours": "你的浏览器",

    "sources.kicker": "{n} 期",
    "sources.title": "每张卡片都有出处",
    "sources.lede":
      "标签标出每期贡献了哪些特性。想看完整故事、边界情况和截图，请读原文。",
    "sources.open": "阅读该期",
    "sources.none": "参考",

    "about.kicker": "实现方式",
    "about.title": "你和平台之间什么都没有",
    "about.lede":
      "没有框架，没有打包器，没有运行时。只有通讯里讲到的浏览器 API，加上用来展示它们的平台能力。",
    "about.c1t": "自定义元素",
    "about.c1b":
      "每个演示都是一个独立的 <mww-*> Web Component，拥有自己的 shadow root、状态和清理逻辑。",
    "about.c2t": "容器查询",
    "about.c2b": "卡片、面板和演示按自身宽度重排，而不是视口。拉伸窗口看看。",
    "about.c3t": "CSS 变量",
    "about.c3b":
      "一套令牌驱动整个页面和每个 shadow tree。演示直接把状态写进变量。",
    "about.c4t": "四种语言，零构建",
    "about.c4b":
      "丹麦语、英语、西班牙语和中文，运行时切换，<html lang> 始终准确。",
    "about.c5t": "代理与模型",
    "about.c5b":
      "OpenCode 代理，经 OpenRouter 调用 deepseek/deepseek-v4.1-flash-1017（输入 $0.15/M，输出 $0.60/M）。",
    "about.c6t": "成本与时间",
    "about.c6b":
      "约 $0.18 的 token 成本，约 4 小时模型时间，覆盖 42 项特性、文档和部署。",
    "about.c7t": "来源",
    "about.c7b":
      "Modern Web Weekly 的 40 期（2023–2026）。付费期只引用公开标题和摘要，并链接官方文档。",
    "about.c8t": "无障碍",
    "about.c8b":
      "对比度已核对、焦点可见、最小 24px 点击区域、实时区域，并尊重 reduced motion。",

    "detail.back": "全部特性",
    "detail.lab": "动手试试",
    "detail.labMeta": "下面的每个设置都会立即改变结果",
    "detail.settings": "设置",
    "detail.docs": "延伸阅读",
    "detail.docsLede": "官方文档",
    "detail.readIssue": "阅读原期",
    "detail.prev": "上一项",
    "detail.next": "下一项",
    "detail.issue": "期号",

    "footer.tagline": "一个基于 Modern Web Weekly 2024–2026 搭建的试验场。",
    "footer.built": "原生 JS · 容器查询 · CSS 变量",
    "footer.frameworks": "没有框架，没有构建，一路都是自定义元素。",

    "toast.copied": "已复制到剪贴板",
    "toast.copyfail": "复制失败——请手动选中代码",
  },
};

let current = "en";

export function getLang() {
  return current;
}

export function htmlLang(code = current) {
  return LANGS.find((l) => l.code === code)?.htmlLang || "en";
}

export function setLang(code, { silent = false, syncUrl = true } = {}) {
  if (!UI[code]) return;
  const changed = code !== current;
  current = code;
  document.documentElement.lang = htmlLang(code);
  if (syncUrl) writeParams({ lang: code === "en" ? null : code }, { immediate: true });
  if (!silent && changed) {
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: code } }));
  }
}

export function initLang() {
  const saved = readParam("lang");
  current = UI[saved] ? saved : "en";
  document.documentElement.lang = htmlLang(current);
  return current;
}

export function t(key, vars) {
  const table = UI[current] || UI.en;
  let str = table[key] ?? UI.en[key] ?? key;
  if (vars) {
    str = str.replace(/\{(\w+)\}/g, (match, k) =>
      vars[k] === undefined ? match : String(vars[k])
    );
  }
  return str;
}

/** Fill static markup that lives in index.html. */
export function translateStatic(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  root.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
}

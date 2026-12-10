/* ==========================================================================
   Content: the last eight issues of Modern Web Weekly (#78 → #84), plus the
   Aug 20 issue, turned into twelve features.
   Every feature carries its own Danish, English, Spanish and Chinese copy.
   ========================================================================== */

const S = (state = "no", v = "") => ({ state, v });
const ALL = { chrome: S("yes"), safari: S("yes"), firefox: S("yes") };

export const ISSUES = [
  {
    id: "2026-11-11",
    n: 84,
    date: "2026-11-11",
    title: "Sharing Data Beyond The Web With The Data Transfer API",
    url: "https://modernwebweekly.substack.com/p/sharing-data-beyond-the-web-with",
  },
  {
    id: "2026-11-04",
    n: 83,
    date: "2026-11-04",
    title: "On-Device Speech Recognition In PWAs",
    url: "https://modernwebweekly.substack.com/p/on-device-speech-recognition-in-pwas",
  },
  {
    id: "2026-10-22",
    n: 82,
    date: "2026-10-22",
    title: "How To Fix All Your PWA Issues Once And For All",
    url: "https://modernwebweekly.substack.com/p/how-to-fix-all-your-pwa-issues-once",
  },
  {
    id: "2026-10-14",
    n: 81,
    date: "2026-10-14",
    title: "How The <geolocation> Element Solves A Permissions Headache",
    url: "https://modernwebweekly.substack.com/p/how-the-geolocation-element-solves",
  },
  {
    id: "2026-09-30",
    n: 80,
    date: "2026-09-30",
    title: "So, What's Up With The iOS27 Blur?",
    url: "https://modernwebweekly.substack.com/p/so-whats-up-with-the-ios27-blur",
  },
  {
    id: "2026-09-10",
    n: 79,
    date: "2026-09-10",
    title: "When Users Are Reluctant To Install Your PWA",
    url: "https://modernwebweekly.substack.com/p/when-users-are-reluctant-to-install",
  },
  {
    id: "2026-09-03",
    n: 78,
    date: "2026-09-03",
    title: "What Makes A PWA Installable?",
    url: "https://modernwebweekly.substack.com/p/what-makes-a-pwa-installable",
  },
  {
    id: "2026-08-20",
    n: 78,
    date: "2026-08-20",
    title: "When Push Notifications Don't Show Up On Your Samsung Phone",
    url: "https://modernwebweekly.substack.com/p/when-push-notifications-dont-show",
  },
  {
    id: "2026-07-24",
    n: 77,
    date: "2026-07-24",
    title: "The State Of Link Capturing in PWAs",
    url: "https://modernwebweekly.substack.com/p/the-state-of-link-capturing-in-pwas",
  },
  {
    id: "2026-07-09",
    n: 76,
    date: "2026-07-09",
    title: "Introducing pwa-check: An Automated PWA Health Check Tool",
    url: "https://modernwebweekly.substack.com/p/introducing-pwa-check-an-automated",
  },
  {
    id: "2026-07-02",
    n: 75,
    date: "2026-07-02",
    title: "Indicate Unread Notifications With The Badging API",
    url: "https://modernwebweekly.substack.com/p/indicate-unread-notifications-with",
  },
  {
    id: "2026-05-28",
    n: null,
    date: "2026-05-28",
    title: "File System Access And Persistent Storage For Web Apps",
    url: "https://modernwebweekly.substack.com/p/file-system-access-and-persistent",
  },
  {
    id: "2026-05-21",
    n: null,
    date: "2026-05-21",
    title: "A Picture-in-Picture window with arbitrary HTML",
    url: "https://modernwebweekly.substack.com/p/a-picture-in-picture-window-with",
  },
  {
    id: "2026-05-07",
    n: null,
    date: "2026-05-07",
    title: "Bullet-proof encryption for web apps",
    url: "https://modernwebweekly.substack.com/p/bullet-proof-encryption-for-web-apps",
  },
  {
    id: "2026-03-06",
    n: null,
    date: "2026-03-06",
    title: "Modern Web Weekly #68",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-68",
  },
  {
    id: "2026-03-20",
    n: 69,
    date: "2026-03-20",
    title: "Modern Web Weekly #69",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-69",
  },
  {
    id: "2026-02-19",
    n: 67,
    date: "2026-02-19",
    title: "Modern Web Weekly #67",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-67",
  },
  {
    id: "2026-02-05",
    n: 66,
    date: "2026-02-05",
    title: "Modern Web Weekly #66",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-66",
  },
  {
    id: "2025-11-21",
    n: 65,
    date: "2025-11-21",
    title: "Modern Web Weekly #65",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-65",
  },
  {
    id: "2025-10-16",
    n: 61,
    date: "2025-10-16",
    title: "Modern Web Weekly #61",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-61",
  },
  {
    id: "2025-06-26",
    n: 57,
    date: "2025-06-26",
    title: "Modern Web Weekly #57",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-57",
  },
  {
    id: "2025-05-23",
    n: 54,
    date: "2025-05-23",
    title: "Modern Web Weekly #54",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-54",
  },
  {
    id: "2025-04-18",
    n: 52,
    date: "2025-04-18",
    title: "Modern Web Weekly #52",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-52",
  },
  {
    id: "2025-03-28",
    n: 50,
    date: "2025-03-28",
    title: "Modern Web Weekly #50",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-50",
  },
  {
    id: "2024-10-18",
    n: null,
    date: "2024-10-18",
    title: "How To Make Sense Of Page Events",
    url: "https://modernwebweekly.substack.com/p/how-to-make-sense-of-page-events",
  },
  {
    id: "2024-06-28",
    n: null,
    date: "2024-06-28",
    title: "Multi-Page App View Transitions Are Coming",
    url: "https://modernwebweekly.substack.com/p/multi-page-app-view-transitions-are",
  },
  {
    id: "2024-06-18",
    n: null,
    date: "2024-06-18",
    title: "Pure CSS Animated Accordion",
    url: "https://modernwebweekly.substack.com/p/pure-css-animated-accordion",
  },
  {
    id: "2024-05-25",
    n: null,
    date: "2024-05-25",
    title: "How To Implement A Bottom Sheet With A Dialog",
    url: "https://modernwebweekly.substack.com/p/how-to-implement-a-bottom-sheet-with",
  },
  {
    id: "2024-03-08",
    n: null,
    date: "2024-03-08",
    title: "Open Files With A PWA",
    url: "https://modernwebweekly.substack.com/p/open-files-with-a-pwa",
  },
  {
    id: "2024-01-11",
    n: null,
    date: "2024-01-11",
    title: "Web Components Can Now Be Form Controls",
    url: "https://modernwebweekly.substack.com/p/web-components-can-now-be-form-controls",
  },
  {
    id: "2026-12-02",
    n: 86,
    date: "2026-12-02",
    title: "Why Apple Doesn't Want Web Apps To Be Installable",
    url: "https://modernwebweekly.substack.com/p/why-apple-doesnt-want-web-apps-to",
  },
  {
    id: "2025-03-10",
    n: 48,
    date: "2025-03-10",
    title: "Modern Web Weekly #48",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-48",
  },
  {
    id: "2024-12-06",
    n: 41,
    date: "2024-12-06",
    title: "Modern Web Weekly #41",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-41",
  },
  {
    id: "2024-11-28",
    n: 40,
    date: "2024-11-28",
    title: "Modern Web Weekly #40",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-40",
  },
  {
    id: "2024-11-06",
    n: 38,
    date: "2024-11-06",
    title: "Modern Web Weekly #38",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-38",
  },
  {
    id: "2024-10-08",
    n: 35,
    date: "2024-10-08",
    title: "Modern Web Weekly #35",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-35",
  },
  {
    id: "2024-07-09",
    n: 31,
    date: "2024-07-09",
    title: "How To Remote-Control When Screen Recording",
    url: "https://modernwebweekly.substack.com/p/how-to-remote-control-when-screen",
  },
  {
    id: "2024-02-01",
    n: 20,
    date: "2024-02-01",
    title: "How To Use The View Transition Pseudo-Element Tree",
    url: "https://modernwebweekly.substack.com/p/how-to-use-the-view-transition-pseudo",
  },
  {
    id: "2023-12-22",
    n: 17,
    date: "2023-12-22",
    title: "Modern Web Weekly #17",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-17",
  },
  {
    id: "2023-09-14",
    n: 8,
    date: "2023-09-14",
    title: "Modern Web Weekly #8",
    url: "https://modernwebweekly.substack.com/p/modern-web-weekly-8",
  },
];

export const FEATURES = [
  /* ---------------------------------------------------------------------- */
  {
    id: "data-transfer",
    demo: "dataTransfer",
    issueId: "2026-11-11",
    cat: "share",
    tags: ["drag & drop", "clipboard", "MIME"],
    support: { chrome: S("yes"), safari: S("yes"), firefox: S("yes") },
    docs: [
      { label: "MDN · DataTransfer", href: "https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer" },
      { label: "MDN · DataTransferItem", href: "https://developer.mozilla.org/en-US/docs/Web/API/DataTransferItem" },
      { label: "MDN · ClipboardItem", href: "https://developer.mozilla.org/en-US/docs/Web/API/ClipboardItem" },
      { label: "whatpwacando.today · data-transfer", href: "https://whatpwacando.today/data-transfer" },
    ],
    i18n: {
      en: {
        title: "Data Transfer API",
        tagline: "Drag a table into Word. Drop a spreadsheet into your page.",
        summary:
          "Take full control of what leaves the app on drag, drop, copy and paste — and read only what comes back.",
        body: [
          "When you drag or copy something out of a web app, the browser puts a bundle of representations into the drag payload or the clipboard. With the DataTransfer API you decide exactly which ones: the same table can travel as `text/html` for Word, `text/plain` for a text editor, and `text/uri-list` so a browser tab opens the source instead.",
          "The receiving side is just as interesting. On `drop` or `paste` you walk `dataTransfer.items`, look at each MIME type and take only what your app understands. Clipboard items work the same way — with the caveat that writing several at once is still Safari-only.",
        ],
      },
      da: {
        title: "Data Transfer API",
        tagline: "Træk en tabel ind i Word. Slip et regneark ind på din side.",
        summary:
          "Tag fuld kontrol over, hvad der forlader appen ved drag, drop, copy og paste — og læs kun det, der kommer tilbage.",
        body: [
          "Når du trækker eller kopierer noget ud af en webapp, lægger browseren flere repræsentationer i drag-payloaden eller udklipsholderen. Med DataTransfer API'et bestemmer du præcis hvilke: den samme tabel kan rejse som `text/html` til Word, `text/plain` til en teksteditor og `text/uri-list`, så en browsertab åbner kilden i stedet.",
          "Modtagersiden er mindst lige så interessant. På `drop` eller `paste` går du gennem `dataTransfer.items`, kigger på hver MIME-type og tager kun det, din app forstår. Clipboard items virker på samme måde — med den hage, at det stadig kun er Safari, der kan skrive flere ad gangen.",
        ],
      },
      es: {
        title: "API DataTransfer",
        tagline: "Arrastra una tabla a Word. Suelta una hoja de cálculo en tu página.",
        summary:
          "Controla por completo lo que sale de la app al arrastrar, soltar, copiar y pegar, y lee solo lo que vuelve.",
        body: [
          "Cuando arrastras o copias algo desde una aplicación web, el navegador coloca varias representaciones en el payload de arrastre o en el portapapeles. Con la API DataTransfer decides exactamente cuáles: la misma tabla puede viajar como `text/html` para Word, `text/plain` para un editor de texto y `text/uri-list` para que una pestaña abra el origen.",
          "El lado receptor es igual de interesante. En `drop` o `paste` recorres `dataTransfer.items`, miras cada tipo MIME y te quedas solo con lo que tu app entiende. Los ClipboardItem funcionan igual, con la salvedad de que escribir varios a la vez sigue siendo exclusivo de Safari.",
        ],
      },
      ch: {
        title: "DataTransfer API",
        tagline: "把表格拖进 Word。把电子表格拖进你的页面。",
        summary: "完全掌控拖拽、放置、复制和粘贴时离开应用的内容，只读取你想要的东西。",
        body: [
          "从 Web 应用里拖走或复制内容时，浏览器会在拖拽负载或剪贴板里放上多种表示形式。用 DataTransfer API，你可以精确决定放哪些：同一张表格可以以 `text/html` 发给 Word，以 `text/plain` 发给文本编辑器，再以 `text/uri-list` 让浏览器标签页打开来源页面。",
          "接收端同样有意思。在 `drop` 或 `paste` 里遍历 `dataTransfer.items`，看每个 MIME 类型，只取你的应用能理解的那一份。ClipboardItem 也是这个套路——只是同时写入多项目前仍只有 Safari 支持。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "persistent-storage",
    demo: "persistentStorage",
    issueId: "2026-11-11",
    cat: "pwa",
    tags: ["persistence", "quota", "eviction"],
    support: ALL,
    docs: [
      { label: "MDN · StorageManager.persist()", href: "https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/persist" },
      { label: "MDN · StorageManager.estimate()", href: "https://developer.mozilla.org/en-US/docs/Web/API/StorageManager/estimate" },
      { label: "web.dev · Persistent storage", href: "https://web.dev/articles/persistent-storage" },
      { label: "whatpwacando.today · storage", href: "https://whatpwacando.today/storage" },
    ],
    i18n: {
      en: {
        title: "Persistent storage",
        tagline: "Ask the browser not to throw your data away.",
        summary: "persist(), persisted() and estimate() — and what actually gets evicted.",
        body: [
          "IndexedDB, Cache Storage and even localStorage are best-effort: under disk pressure the browser may evict data from apps you have not used recently. Safari is the most aggressive — with Intelligent Tracking Prevention on, data from a site with no interaction for seven days can be removed, though installed web apps are excluded.",
          "`navigator.storage.persist()` asks for an exemption. There is no dialog: the browser decides from engagement and install state, so call it again later if you are refused. `persisted()` tells you where you stand, and `estimate()` gives `usage` and `quota` in bytes — Chrome and Edge add a per-storage-type breakdown.",
        ],
      },
      da: {
        title: "Persistent storage",
        tagline: "Bed browseren om ikke at smide dine data væk.",
        summary: "persist(), persisted() og estimate() — og hvad der faktisk bliver ryddet.",
        body: [
          "IndexedDB, Cache Storage og selv localStorage er best effort: under disktryk kan browseren rydde data fra apps, du ikke har brugt længe. Safari er den mest aggressive — med Intelligent Tracking Prevention slået til kan data fra et site uden interaktion i syv dage blive fjernet, dog ikke fra installerede webapps.",
          "`navigator.storage.persist()` beder om en undtagelse. Der kommer ingen dialog: browseren vurderer ud fra engagement og installationsstatus, så kald igen senere, hvis du bliver afvist. `persisted()` fortæller, hvor du står, og `estimate()` giver `usage` og `quota` i bytes — Chrome og Edge tilføjer en opdeling pr. lagertype.",
        ],
      },
      es: {
        title: "Almacenamiento persistente",
        tagline: "Pide al navegador que no tire tus datos.",
        summary: "persist(), persisted() y estimate(): qué se desaloja de verdad.",
        body: [
          "IndexedDB, Cache Storage e incluso localStorage son «best effort»: bajo presión de disco el navegador puede desalojar datos de apps que no has usado recientemente. Safari es el más agresivo: con Intelligent Tracking Prevention, los datos de un sitio sin interacción durante siete días pueden borrarse, aunque las web apps instaladas quedan excluidas.",
          "`navigator.storage.persist()` pide una excepción. No hay diálogo: el navegador decide según la interacción y si está instalada, así que vuelve a llamarlo más tarde si te rechaza. `persisted()` te dice dónde estás y `estimate()` devuelve `usage` y `quota` en bytes; Chrome y Edge añaden el desglose por tipo de almacenamiento.",
        ],
      },
      ch: {
        title: "持久化存储",
        tagline: "请浏览器别把你的数据扔掉。",
        summary: "persist()、persisted() 和 estimate()——以及到底会清掉什么。",
        body: [
          "IndexedDB、Cache Storage 甚至 localStorage 都是「尽力而为」：磁盘紧张时，浏览器可能清掉你很久没用的应用数据。Safari 最激进——开启智能防跟踪后，七天没有交互的站点数据可能被删除，但已安装的 Web 应用例外。",
          "`navigator.storage.persist()` 申请豁免。它不会弹窗：浏览器根据互动程度和安装状态自行决定，被拒了可以稍后再试。`persisted()` 告诉你当前状态，`estimate()` 返回以字节计的 `usage` 和 `quota`——Chrome 和 Edge 还会按存储类型细分。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "local-speech",
    demo: "localSpeech",
    issueId: "2026-11-04",
    cat: "device",
    tags: ["speech", "offline", "language pack"],
    support: { chrome: S("yes"), safari: S("no"), firefox: S("yes", "160+") },
    docs: [
      { label: "MDN · SpeechRecognition", href: "https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition" },
      { label: "MDN · SpeechRecognition.install()", href: "https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/install_static" },
      { label: "MDN · SpeechRecognition.available()", href: "https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/available_static" },
      { label: "whatpwacando.today · speech-recognition", href: "https://whatpwacando.today/speech-recognition" },
    ],
    i18n: {
      en: {
        title: "On-device speech recognition",
        tagline: "Dictate with no network and no audio leaving the device.",
        summary: "Install a language pack, then recognise locally with quality tuned to the job.",
        body: [
          "Speech recognition has been in browsers for years, but it usually shipped the audio to a server. The new piece is `SpeechRecognition.install()`: it downloads a language pack for on-device recognition, so the app keeps working offline and audio never leaves the machine. Firefox 160 joined Chromium here.",
          "You pick a `quality` — `command` for short voice commands, `dictation` for long-form single-speaker text, `conversation` for meetings with several speakers. Check `available()` first, then set `processLocally = true` and call `start()`. Include `processLocally` in `install()` too: Chrome fails without it even though the docs barely mention it.",
        ],
      },
      da: {
        title: "Talegenkendelse på enheden",
        tagline: "Dikter uden netværk, og uden at lyden forlader enheden.",
        summary: "Hent en sprogpakke, og genkend lokalt med en kvalitet, der passer til opgaven.",
        body: [
          "Talegenkendelse har været i browsere i årevis, men har som regel sendt lyden til en server. Det nye er `SpeechRecognition.install()`: den henter en sprogpakke til genkendelse på enheden, så appen virker offline og lyden aldrig forlader maskinen. Firefox 160 har nu selskab med Chromium.",
          "Du vælger en `quality` — `command` til korte stemmekommandoer, `dictation` til længere tekst med én taler, `conversation` til møder med flere talere. Tjek `available()` først, sæt derefter `processLocally = true` og kald `start()`. Husk også `processLocally` i `install()`: Chrome fejler uden, selv om dokumentationen næsten ikke nævner det.",
        ],
      },
      es: {
        title: "Reconocimiento de voz en el dispositivo",
        tagline: "Dicta sin red y sin que el audio salga del dispositivo.",
        summary: "Descarga un paquete de idioma y reconoce localmente con la calidad adecuada.",
        body: [
          "El reconocimiento de voz lleva años en los navegadores, pero normalmente enviaba el audio a un servidor. Lo nuevo es `SpeechRecognition.install()`: descarga un paquete de idioma para reconocer en el dispositivo, así la app funciona sin conexión y el audio nunca sale del equipo. Firefox 160 se ha unido a Chromium.",
          "Eliges una `quality`: `command` para órdenes cortas, `dictation` para texto largo con un solo hablante y `conversation` para reuniones con varios. Comprueba `available()` primero; luego pon `processLocally = true` y llama a `start()`. Incluye también `processLocally` en `install()`: Chrome falla sin ello aunque la documentación apenas lo mencione.",
        ],
      },
      ch: {
        title: "设备端语音识别",
        tagline: "不用网络也能听写，音频始终留在设备里。",
        summary: "下载语言包，按任务选择合适的质量，在本地完成识别。",
        body: [
          "语音识别在浏览器里已有多年，但通常会把音频送到服务器。新东西是 `SpeechRecognition.install()`：它下载语言包，在设备上本地识别，因此应用离线可用，音频始终不离开设备。Firefox 160 现在也加入了 Chromium 的行列。",
          "你可以选 `quality`——`command` 适合短语音指令，`dictation` 适合单人长文本，`conversation` 适合多人会议。先查 `available()`；然后设 `processLocally = true` 并调用 `start()`。在 `install()` 里也要带上 `processLocally`：文档几乎没提，但 Chrome 不带就会失败。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "declarative-patching",
    demo: "patching",
    issueId: "2026-11-04",
    tags: ["streaming", "markers", "SSR"],
    cat: "stream",
    support: {
      chrome: S("yes", "157"),
      safari: S("part"),
      firefox: S("part"),
    },
    docs: [
      { label: "WICG · declarative-partial-updates", href: "https://github.com/WICG/declarative-partial-updates" },
      { label: "Chrome for Developers · Declarative Partial Updates", href: "https://developer.chrome.com/blog/declarative-partial-updates" },
      { label: "streaming-spa demo (source)", href: "https://github.com/DannyMoerkerke/streaming-spa" },
      { label: "patching demos · GoogleChromeLabs", href: "https://github.com/GoogleChromeLabs/web-perf-demos/blob/main/patching-demos/photo-album-server.js" },
    ],
    i18n: {
      en: {
        title: "Out-of-order streaming HTML",
        tagline: "Send the important part first. The browser puts it where it belongs.",
        summary: "<?marker> and <template for> patch the page in any order — without JavaScript.",
        body: [
          "HTML arrives top to bottom, so whatever sits above your main content delays it. Declarative Partial Updates flip that: you put a processing instruction such as `<?marker name=\"content\">` where content should land, and later in the stream a `<template for=\"content\">` carries it. The browser patches the template into the marker, in whatever order the bytes arrive.",
          "`<?start>` and `<?end>` hold placeholder content that gets replaced, so a skeleton can ship instantly and the real list can follow. Chrome 157 enables it by default, WebKit has announced support, and Firefox has a positive position. Single-page apps can stream too, with `streamAppendHTMLUnsafe()`.",
        ],
      },
      da: {
        title: "Out-of-order streaming HTML",
        tagline: "Send den vigtige del først. Browseren sætter den, hvor den hører til.",
        summary: "<?marker> og <template for> patcher siden i vilkårlig rækkefølge — uden JavaScript.",
        body: [
          "HTML ankommer oppefra og ned, så alt over dit hovedindhold forsinker det. Declarative Partial Updates vender det om: du sætter en processing instruction som `<?marker name=\"content\">` der, hvor indholdet skal lande, og senere i streamet kommer en `<template for=\"content\">` med indholdet. Browseren patcher templaten ind i markøren — uanset rækkefølgen af bytes.",
          "`<?start>` og `<?end>` holder pladsholderindhold, der bliver erstattet, så en skeleton kan sendes med det samme og den rigtige liste bagefter. Chrome 157 har det slået til som standard, WebKit har annonceret støtte, og Firefox er positive. SPA'er kan også streame med `streamAppendHTMLUnsafe()`.",
        ],
      },
      es: {
        title: "HTML en streaming fuera de orden",
        tagline: "Envía primero lo importante. El navegador lo coloca donde va.",
        summary: "<?marker> y <template for> parchean la página en cualquier orden, sin JavaScript.",
        body: [
          "El HTML llega de arriba abajo, así que todo lo que está por encima de tu contenido principal lo retrasa. Declarative Partial Updates lo invierte: pones una instrucción de procesamiento como `<?marker name=\"content\">` donde debe aterrizar el contenido y más tarde en el stream un `<template for=\"content\">` lo transporta. El navegador parchea la plantilla en el marcador, en el orden en que lleguen los bytes.",
          "`<?start>` y `<?end>` mantienen contenido provisional que luego se sustituye, así una plantilla esqueleto puede salir al instante y la lista real después. Chrome 157 lo activa por defecto, WebKit ha anunciado soporte y Firefox tiene una posición positiva. Las SPA también pueden hacer streaming con `streamAppendHTMLUnsafe()`.",
        ],
      },
      ch: {
        title: "乱序流式 HTML",
        tagline: "先发重要的部分，浏览器会放到该去的位置。",
        summary: "<?marker> 和 <template for> 让页面按任意顺序补丁，不需要 JavaScript。",
        body: [
          "HTML 自上而下到达，所以主内容上面的东西都在拖慢它。Declarative Partial Updates 把它反过来：在内容该落地的位置放一条处理指令，比如 `<?marker name=\"content\">`，稍后在流里用 `<template for=\"content\">` 携带内容。浏览器按字节到达的顺序把模板补进标记点。",
          "`<?start>` 和 `<?end>` 包住会被替换的占位内容，所以骨架可以立刻发出，真实列表随后跟上。Chrome 157 已默认启用，WebKit 宣布支持，Firefox 态度积极。单页应用也能流式输出，用 `streamAppendHTMLUnsafe()`。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "geolocation-element",
    demo: "geolocation",
    issueId: "2026-10-14",
    cat: "device",
    tags: ["geolocation", "permissions", "declarative"],
    support: { chrome: S("yes", "154+"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · HTMLGeolocationElement", href: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLGeolocationElement" },
      { label: "MDN · Geolocation API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API" },
      { label: "whatpwacando.today · geolocation", href: "https://whatpwacando.today/geolocation" },
    ],
    i18n: {
      en: {
        title: "<geolocation> element",
        tagline: "One click to grant — or grant again.",
        summary: "A declarative permission surface for location, with watch and accuracy modes.",
        body: [
          "The old problem: a user denies `getCurrentPosition()`, and the only way back is a trip through browser settings. The declarative `<geolocation>` element makes permission a thing you click, again and again. It shipped in Chromium 154, alongside `<camera>` and `<microphone>`.",
          "Attributes read like a config: `watch` keeps reporting through `location` events, `accuracymode` picks `approximate` or `precise`, and `autolocate` re-acquires silently when permission already exists. You can listen for `validitystatuschange` and read `isValid` / `invalidReason` — the element refuses to work when it is off-screen or covered.",
        ],
      },
      da: {
        title: "<geolocation>-elementet",
        tagline: "Ét klik for at give tilladelse — eller give den igen.",
        summary: "En deklarativ tilladelsesflade til position, med watch og præcisionstilstande.",
        body: [
          "Det gamle problem: brugeren afviser `getCurrentPosition()`, og den eneste vej tilbage er gennem browserens indstillinger. Det deklarative `<geolocation>`-element gør tilladelse til noget, man klikker på — igen og igen. Det kom i Chromium 154 sammen med `<camera>` og `<microphone>`.",
          "Attributterne læser som en config: `watch` rapporterer løbende via `location`-events, `accuracymode` vælger `approximate` eller `precise`, og `autolocate` henter positionen stille, hvis tilladelsen allerede findes. Du kan lytte på `validitystatuschange` og læse `isValid` / `invalidReason` — elementet nægter at virke, hvis det er uden for viewport eller dækket til.",
        ],
      },
      es: {
        title: "Elemento <geolocation>",
        tagline: "Un clic para conceder, o para volver a conceder.",
        summary: "Una superficie declarativa de permisos de ubicación, con watch y modos de precisión.",
        body: [
          "El problema de siempre: el usuario deniega `getCurrentPosition()` y el único camino de vuelta pasa por los ajustes del navegador. El elemento declarativo `<geolocation>` convierte el permiso en algo que se pulsa, una y otra vez. Llegó en Chromium 154 junto a `<camera>` y `<microphone>`.",
          "Los atributos se leen como configuración: `watch` informa continuamente mediante eventos `location`, `accuracymode` elige `approximate` o `precise` y `autolocate` recupera la posición en silencio si ya hay permiso. Puedes escuchar `validitystatuschange` y leer `isValid` / `invalidReason`: el elemento se niega a funcionar si está fuera de pantalla o tapado.",
        ],
      },
      ch: {
        title: "<geolocation> 元素",
        tagline: "点一下授权，也可以再点一下重新授权。",
        summary: "声明式的位置授权界面，带持续监听和精度模式。",
        body: [
          "老问题：用户拒绝了 `getCurrentPosition()`，唯一的回头路是翻浏览器设置。声明式的 `<geolocation>` 元素把授权变成可以反复点击的东西。它随 `<camera>` 和 `<microphone>` 一起在 Chromium 154 上线。",
          "属性读起来就像配置：`watch` 通过 `location` 事件持续上报，`accuracymode` 选 `approximate` 或 `precise`，`autolocate` 在已有授权时静默获取位置。你可以监听 `validitystatuschange`，读取 `isValid` / `invalidReason`——元素被移出视口或被遮挡时会拒绝工作。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "notification-navigate",
    demo: "notification",
    issueId: "2026-10-14",
    cat: "pwa",
    tags: ["notifications", "navigate", "actions"],
    support: { chrome: S("no"), safari: S("yes", "18.4+"), firefox: S("yes", "158+") },
    docs: [
      { label: "MDN · showNotification()", href: "https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification" },
      { label: "MDN · Notification", href: "https://developer.mozilla.org/en-US/docs/Web/API/Notification" },
      { label: "web.dev · Declarative Web Push", href: "https://web.dev/articles/declarative-web-push" },
      { label: "whatpwacando.today · notifications", href: "https://whatpwacando.today/notifications" },
    ],
    i18n: {
      en: {
        title: "Notification navigate",
        tagline: "Open the right page without waking the service worker.",
        summary: "Let the browser process handle the click — even for individual action buttons.",
        body: [
          "Push notifications usually need a running service worker to react to a click. The `navigate` option, now in Firefox 158 and Safari 18.4, hands the URL straight to the browser process: the notification opens the target even if the service worker was terminated long ago.",
          "It works on the notification itself and on each entry in `actions`, so \"Reply\" and \"Open inbox\" can go to different places. That pairs well with Declarative Web Push, where showing the notification already happens without starting the service worker. Safari still does not render action buttons.",
        ],
      },
      da: {
        title: "Notification navigate",
        tagline: "Åbn den rigtige side uden at vække service workeren.",
        summary: "Lad browserprocessen håndtere klikket — også for de enkelte handlingsknapper.",
        body: [
          "Push-notifikationer kræver normalt en kørende service worker for at reagere på et klik. `navigate`-indstillingen, nu i Firefox 158 og Safari 18.4, giver URL'en direkte til browserprocessen: notifikationen åbner målet, selv om service workeren blev afsluttet for længe siden.",
          "Det virker på selve notifikationen og på hvert element i `actions`, så \"Svar\" og \"Åbn indbakke\" kan føre til hver sin side. Det passer perfekt med Declarative Web Push, hvor visningen af notifikationen allerede sker uden at starte service workeren. Safari viser stadig ikke handlingsknapper.",
        ],
      },
      es: {
        title: "navigate en notificaciones",
        tagline: "Abre la página correcta sin despertar al service worker.",
        summary: "Deja que el proceso del navegador gestione el clic, incluso en cada botón de acción.",
        body: [
          "Las notificaciones push suelen necesitar un service worker activo para reaccionar a un clic. La opción `navigate`, ya en Firefox 158 y Safari 18.4, entrega la URL directamente al proceso del navegador: la notificación abre el destino aunque el service worker se terminara hace mucho.",
          "Funciona en la notificación y en cada entrada de `actions`, así que «Responder» y «Abrir bandeja» pueden ir a sitios distintos. Encaja con Declarative Web Push, donde mostrar la notificación ya ocurre sin arrancar el service worker. Safari sigue sin mostrar botones de acción.",
        ],
      },
      ch: {
        title: "通知 navigate",
        tagline: "不唤醒 service worker，也能打开正确的页面。",
        summary: "让浏览器进程处理点击——每个操作按钮也一样。",
        body: [
          "推送通知通常需要一个运行中的 service worker 来响应点击。`navigate` 选项（现已登陆 Firefox 158 和 Safari 18.4）把 URL 直接交给浏览器进程：即使 service worker 早已终止，通知也能打开目标页面。",
          "它对通知本身和 `actions` 里的每一项都有效，所以「回复」和「打开收件箱」可以指向不同位置。这和 Declarative Web Push 很搭——显示通知本来就不需要启动 service worker。Safari 仍不渲染操作按钮。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "sw-lifecycle",
    demo: "swLifecycle",
    issueId: "2026-10-22",
    cat: "pwa",
    tags: ["service worker", "cache", "updates"],
    support: ALL,
    docs: [
      { label: "MDN · Service Worker API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API" },
      { label: "web.dev · Service worker lifecycle", href: "https://web.dev/articles/service-worker-lifecycle" },
      { label: "pwa-today · basic-service-worker", href: "https://github.com/pwa-today/basic-service-worker" },
      { label: "MDN · Cache.match()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Cache/match" },
    ],
    i18n: {
      en: {
        title: "Service worker lifecycle",
        tagline: "Stuck in waiting? It is not haunted, it is a lifecycle.",
        summary: "Install, wait, activate — and why skipWaiting() can break the app that is still open.",
        body: [
          "A new service worker installs, then waits. It stays in `waiting` until every client of the old one is gone; only then does it activate. That is deliberate: the new version may delete files the running app still imports. `skipWaiting()` plus `clients.claim()` forces the swap and can break an open tab mid-session.",
          "Most \"it does not update\" bugs come from something simpler: the browser compares the service worker byte for byte, so changing only HTML or CSS triggers nothing. Put a version constant in the worker, version the cache with it, use `cache.match()` instead of `caches.match()`, and call `registration.update()` when the app returns to the foreground.",
        ],
      },
      da: {
        title: "Service worker-livscyklus",
        tagline: "Hænger den i waiting? Det er ikke hekseri, det er en livscyklus.",
        summary: "Install, wait, activate — og hvorfor skipWaiting() kan brække den app, der stadig er åben.",
        body: [
          "En ny service worker installerer og venter derefter. Den bliver i `waiting`, indtil alle klienter på den gamle er væk; først da aktiverer den. Det er med vilje: den nye version kan slette filer, som den kørende app stadig importerer. `skipWaiting()` plus `clients.claim()` tvinger skiftet og kan brække en åben tab midt i en session.",
          "De fleste \"den opdaterer ikke\"-fejl kommer af noget enklere: browseren sammenligner service workeren byte for byte, så ændringer i HTML eller CSS alene udløser ingen opdatering. Læg en versionskonstant i workeren, versionér cachen med den, brug `cache.match()` i stedet for `caches.match()`, og kald `registration.update()`, når appen kommer i forgrunden.",
        ],
      },
      es: {
        title: "Ciclo de vida del service worker",
        tagline: "¿Atascado en waiting? No es magia, es un ciclo de vida.",
        summary: "Install, wait, activate — y por qué skipWaiting() puede romper la app que sigue abierta.",
        body: [
          "Un nuevo service worker se instala y luego espera. Permanece en `waiting` hasta que desaparecen todos los clientes del anterior; solo entonces se activa. Es deliberado: la nueva versión puede borrar archivos que la app en ejecución todavía importa. `skipWaiting()` con `clients.claim()` fuerza el cambio y puede romper una pestaña abierta a mitad de sesión.",
          "La mayoría de los fallos de «no se actualiza» vienen de algo más simple: el navegador compara el service worker byte a byte, así que cambiar solo HTML o CSS no dispara nada. Pon una constante de versión en el worker, versiona la caché con ella, usa `cache.match()` en vez de `caches.match()` y llama a `registration.update()` cuando la app vuelve al primer plano.",
        ],
      },
      ch: {
        title: "Service worker 生命周期",
        tagline: "卡在 waiting？不是闹鬼，是生命周期。",
        summary: "install、wait、activate——以及为什么 skipWaiting() 会弄坏还开着的应用。",
        body: [
          "新的 service worker 安装后会等待。它停在 `waiting`，直到旧 worker 的所有客户端都消失才激活。这是有意的：新版本可能删掉正在运行的应用还要导入的文件。`skipWaiting()` 加 `clients.claim()` 会强制切换，可能在会话中途把打开的标签页弄坏。",
          "大多数「不更新」的 bug 原因更简单：浏览器逐字节比较 service worker，所以只改 HTML 或 CSS 不会触发更新。在 worker 里放一个版本常量，用它给缓存命名，用 `cache.match()` 而不是 `caches.match()`，并在应用回到前台时调用 `registration.update()`。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "installability",
    demo: "manifest",
    issueId: "2026-09-03",
    moreIssueIds: ["2026-09-10", "2026-10-14"],
    cat: "pwa",
    tags: ["manifest", "install", "screenshots"],
    support: {
      chrome: S("yes"),
      safari: S("part"),
      firefox: S("part"),
    },
    docs: [
      { label: "MDN · Making PWAs installable", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable" },
      { label: "MDN · Web app manifest", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest" },
      { label: "MDN · screenshots", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/screenshots" },
      { label: "web.dev · Install criteria", href: "https://web.dev/articles/install-criteria" },
    ],
    i18n: {
      en: {
        title: "Installability, decoded",
        tagline: "Chrome's checklist changed. Your manifest did not.",
        summary: "Build a manifest against the real criteria and watch the install dialog react.",
        body: [
          "The list on MDN is out of date. What Chromium actually requires now: HTTPS, a manifest with `name` or `short_name`, `start_url`, at least one icon of any size, and a `display` (or `display_override`) set to `standalone`, `fullscreen`, `minimal-ui`, `tabbed` or `window-controls-overlay`. Set it to `browser` and installability disappears.",
          "Screenshots are the next trap. Without `form_factor` they only appear on mobile; only `wide` screenshots show on desktop, and mobile picks images matching the first one's aspect ratio. Always set `form_factor`, keep one aspect ratio per factor — and always set `scope`, which fixes push-notification routing on Android and multi-app confusion on macOS.",
        ],
      },
      da: {
        title: "Installerbarhed, gennemskuet",
        tagline: "Chromiums tjekliste har ændret sig. Din manifest har ikke.",
        summary: "Byg en manifest efter de rigtige kriterier, og se installationsdialogen reagere.",
        body: [
          "Listen på MDN er forældet. Det Chromium faktisk kræver nu: HTTPS, en manifest med `name` eller `short_name`, `start_url`, mindst ét ikon i vilkårlig størrelse og en `display` (eller `display_override`) sat til `standalone`, `fullscreen`, `minimal-ui`, `tabbed` eller `window-controls-overlay`. Sætter du den til `browser`, forsvinder installerbarheden.",
          "Screenshots er den næste fælde. Uden `form_factor` vises de kun på mobil; kun `wide`-screenshots vises på desktop, og mobil vælger billeder med samme format som det første. Sæt altid `form_factor`, hold ét format pr. faktor — og sæt altid `scope`, som løser push-notifikationers ruter på Android og forvirringen med flere apps på macOS.",
        ],
      },
      es: {
        title: "Instalabilidad, descifrada",
        tagline: "La lista de Chrome cambió. Tu manifest no.",
        summary: "Construye un manifest con los criterios reales y mira reaccionar el diálogo de instalación.",
        body: [
          "La lista de MDN está desactualizada. Lo que Chromium exige ahora: HTTPS, un manifest con `name` o `short_name`, `start_url`, al menos un icono de cualquier tamaño y un `display` (o `display_override`) con `standalone`, `fullscreen`, `minimal-ui`, `tabbed` o `window-controls-overlay`. Si lo pones en `browser`, la instalación desaparece.",
          "Las capturas son la siguiente trampa. Sin `form_factor` solo aparecen en móvil; en escritorio solo se muestran las `wide`, y el móvil elige imágenes con la proporción de la primera. Define siempre `form_factor`, mantén una proporción por factor y define siempre `scope`: arregla el enrutado de notificaciones en Android y la confusión entre apps en macOS.",
        ],
      },
      ch: {
        title: "可安装性拆解",
        tagline: "Chrome 的清单变了，你的 manifest 没有。",
        summary: "按真实标准搭一个 manifest，看安装对话框如何反应。",
        body: [
          "MDN 上的清单已经过时。Chromium 现在真正要求的是：HTTPS、带 `name` 或 `short_name` 的 manifest、`start_url`、至少一个任意尺寸的图标，以及设为 `standalone`、`fullscreen`、`minimal-ui`、`tabbed` 或 `window-controls-overlay` 的 `display`（或 `display_override`）。设成 `browser`，可安装性就消失了。",
          "截图是下一个坑。不写 `form_factor` 就只在移动端出现；桌面只显示 `wide` 截图，而移动端只挑和第一张比例一致的图。始终写上 `form_factor`，每个因子保持一种比例——还要始终写上 `scope`，它能修好 Android 上推送通知的路由和 macOS 上多个应用互相串台的问题。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "ios-statusbar",
    demo: "iosStatusBar",
    issueId: "2026-09-30",
    cat: "platform",
    tags: ["iOS", "safe area", "PWA"],
    support: { platform: "iOS 27" },
    docs: [
      { label: "MDN · env() / safe-area-inset", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/env" },
      { label: "WebKit · Web apps on iOS", href: "https://webkit.org/blog/13966/webkit-features-in-safari-16-4/" },
      { label: "whatpwacando.today", href: "https://whatpwacando.today" },
    ],
    i18n: {
      en: {
        title: "iOS 27 status bar blur",
        tagline: "The blur is back. There is exactly one way around it.",
        summary: "A 6px fixed element is the only thing that gives you a solid status bar.",
        body: [
          "Installed PWAs on iOS 27 paint a blur behind the status bar — much taller than the sliver Safari shows — and it sits on top of your content. Neither `theme-color` nor `apple-mobile-web-app-status-bar-style` helps anymore: both are ignored. A `background-color` on `<body>` colours the bar but leaves the gradient and the blur below it.",
          "What works is a `position: fixed` element near the top with a background colour. It must be at least 6px tall, at least 80% of the width, and within 4px of the top. Then the status bar takes that colour, stays solid while scrolling, and the blur is gone. Transparent? Still not possible.",
        ],
      },
      da: {
        title: "iOS 27-blur i statuslinjen",
        tagline: "Bluren er tilbage. Der er præcis én vej udenom.",
        summary: "Et fast element på 6px er det eneste, der giver dig en solid statuslinje.",
        body: [
          "Installerede webapps på iOS 27 maler en blur bag statuslinjen — meget højere end den smalle stribe Safari viser — og den ligger oven på dit indhold. Hverken `theme-color` eller `apple-mobile-web-app-status-bar-style` hjælper længere: begge ignoreres. En `background-color` på `<body>` farver linjen, men efterlader gradienten og bluren nedenunder.",
          "Det, der virker, er et `position: fixed`-element nær toppen med en baggrundsfarve. Det skal være mindst 6px højt, mindst 80% af bredden og inden for 4px af toppen. Så tager statuslinjen farven, forbliver solid ved scroll, og bluren er væk. Gennemsigtig? Stadig ikke muligt.",
        ],
      },
      es: {
        title: "Desenfoque de iOS 27",
        tagline: "El desenfoque ha vuelto. Solo hay una forma de esquivarlo.",
        summary: "Un elemento fijo de 6px es lo único que te da una barra de estado sólida.",
        body: [
          "Las PWA instaladas en iOS 27 pintan un desenfoque tras la barra de estado — mucho más alto que la franja que muestra Safari — y queda encima de tu contenido. Ni `theme-color` ni `apple-mobile-web-app-status-bar-style` ayudan ya: ambos se ignoran. Un `background-color` en `<body>` colorea la barra pero deja el degradado y el desenfoque debajo.",
          "Lo que funciona es un elemento `position: fixed` cerca del borde superior con color de fondo. Debe medir al menos 6px de alto, el 80% del ancho y estar a 4px o menos del borde. Entonces la barra toma ese color, se mantiene sólida al hacer scroll y el desenfoque desaparece. ¿Transparente? Todavía no.",
        ],
      },
      ch: {
        title: "iOS 27 状态栏模糊",
        tagline: "模糊回来了，绕开它的方法只有一种。",
        summary: "一个 6px 的固定元素，是拿到纯色状态栏的唯一办法。",
        body: [
          "iOS 27 上已安装的 PWA 会在状态栏后面画一层模糊——比 Safari 里那条窄带高得多——而且盖在你的内容上。`theme-color` 和 `apple-mobile-web-app-status-bar-style` 都不管用了，两者都被忽略。给 `<body>` 设 `background-color` 能给状态栏上色，但下面仍留着渐变和模糊。",
          "真正有效的是靠近顶部的一个 `position: fixed` 元素加上背景色。它至少要有 6px 高、至少占 80% 宽度、距顶部不超过 4px。这样状态栏会取这个颜色，滚动时保持纯色，模糊消失。透明？目前还做不到。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "hint-popover",
    demo: "hintPopover",
    issueId: "2026-09-03",
    cat: "css",
    tags: ["popover", "tooltip", "light dismiss"],
    support: { chrome: S("yes"), safari: S("part", "TP 251"), firefox: S("no") },
    docs: [
      { label: "MDN · Popover API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" },
      { label: "HTML spec · popover attribute", href: "https://html.spec.whatwg.org/multipage/popover.html" },
      { label: "Open UI · popover explainer", href: "https://open-ui.org/components/popover.research.explainer/" },
      { label: "MDN · :popover-open", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/:popover-open" },
    ],
    i18n: {
      en: {
        title: "Hint popovers",
        tagline: "Tooltips that do not dismiss the dialog you are in.",
        summary: 'popover="hint" opens alongside auto popovers — and nests.',
        body: [
          "Popovers come in flavours. `auto` dismisses every other auto popover when it opens; `manual` opts out of light dismiss entirely. `hint` sits in between: it is light-dismissed, but it opens *next to* an open auto popover instead of closing it — which makes it the right primitive for tooltips inside dialogs.",
          "Only one hint is shown at a time, with one exception: a nested hint opened from inside another hint does not close its parent, because the parent is its ancestor in the hint stack. Safari Technology Preview 251 has it; Chrome shipped it earlier. Build a fallback for everything else.",
        ],
      },
      da: {
        title: "Hint-popovers",
        tagline: "Tooltips, der ikke lukker den dialog, du er i.",
        summary: 'popover="hint" åbner ved siden af auto-popovers — og kan nestes.',
        body: [
          "Popovers findes i flere smagsvarianter. `auto` lukker alle andre auto-popovers, når den åbner; `manual` dropper light dismiss helt. `hint` ligger imellem: den lukkes ved klik udenfor, men åbner *ved siden af* en åben auto-popover i stedet for at lukke den — hvilket gør den til den rigtige byggeklods til tooltips inde i dialoger.",
          "Der vises kun ét hint ad gangen, med én undtagelse: et nested hint, der åbnes inde fra et andet hint, lukker ikke sin forælder, fordi forælderen er forfader i hint-stakken. Safari Technology Preview 251 har den; Chrome kom før. Byg en fallback til resten.",
        ],
      },
      es: {
        title: "Popovers de tipo hint",
        tagline: "Tooltips que no cierran el diálogo en el que estás.",
        summary: 'popover="hint" se abre junto a los popovers auto, y se anida.',
        body: [
          "Los popovers tienen variantes. `auto` descarta cualquier otro popover auto al abrirse; `manual` renuncia por completo al cierre ligero. `hint` queda en medio: se cierra al hacer clic fuera, pero se abre *junto a* un popover auto abierto en lugar de cerrarlo, lo que lo convierte en la primitiva correcta para tooltips dentro de diálogos.",
          "Solo se muestra un hint a la vez, con una excepción: un hint anidado abierto desde otro hint no cierra a su padre, porque el padre es su ancestro en la pila. Safari Technology Preview 251 lo tiene; Chrome llegó antes. Prepara un fallback para el resto.",
        ],
      },
      ch: {
        title: "hint popover",
        tagline: "不会关掉你正待着的对话框的提示层。",
        summary: 'popover="hint" 与 auto popover 并存打开——还能嵌套。',
        body: [
          "Popover 有好几种。`auto` 打开时会关掉其他 auto popover；`manual` 完全不做轻关闭。`hint` 夹在中间：它会被轻关闭，但它打开时不会关掉已打开的 auto popover，而是在旁边出现——这正是对话框里做 tooltip 需要的原语。",
          "同一时间只显示一个 hint，只有一个例外：从另一个 hint 里打开的嵌套 hint 不会关掉父级，因为父级在 hint 栈里是它的祖先。Safari Technology Preview 251 已支持，Chrome 更早。其他浏览器请准备回退方案。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "attr-function",
    demo: "attrCss",
    issueId: "2026-09-03",
    cat: "css",
    tags: ["CSS", "attr()", "typed"],
    support: {
      chrome: S("yes"),
      safari: S("yes"),
      firefox: S("yes", "155+"),
    },
    docs: [
      { label: "MDN · attr()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/attr" },
      { label: "CSS Values 5 · attr()", href: "https://drafts.csswg.org/css-values-5/#attr-notation" },
      { label: "Chrome for Developers · CSS attr()", href: "https://developer.chrome.com/blog/advanced-css-attr" },
      { label: "CodePen · attr() demo", href: "https://codepen.io/dannymoerkerke/pen/ogvOpjz" },
    ],
    i18n: {
      en: {
        title: "attr() beyond content",
        tagline: "Style from markup, without a single inline style.",
        summary: "Widths, colours and rotations read straight from data attributes — with typed fallbacks.",
        body: [
          "For years `attr()` only worked in `content`. Firefox 155 finished the long-awaited version: now it can feed any property, and it can be typed. `width: attr(data-size type(<length>), 10rem)` parses the attribute as a length and falls back when it is missing or invalid.",
          "That means markup can drive layout without inline styles — handy for CMS content, design tokens in HTML, or a table that sizes itself from `data-*`. Support is now in all major engines, so the main job is writing the fallback correctly; an unparseable attribute should never collapse your layout.",
        ],
      },
      da: {
        title: "attr() ud over content",
        tagline: "Styling fra markup, uden én eneste inline style.",
        summary: "Bredder, farver og rotation læses direkte fra data-attributter — med typede fallbacks.",
        body: [
          "I årevis virkede `attr()` kun i `content`. Firefox 155 færdiggjorde den længe ventede version: nu kan den fodre enhver property, og den kan typificeres. `width: attr(data-size type(<length>), 10rem)` parser attributten som en længde og falder tilbage, når den mangler eller er ugyldig.",
          "Det betyder, at markup kan styre layout uden inline styles — praktisk til CMS-indhold, design-tokens i HTML eller en tabel, der tilpasser sig efter `data-*`. Support er nu i alle store motorer, så den vigtigste opgave er at skrive fallbacken rigtigt; en attribut, der ikke kan parses, må aldrig vælte layoutet.",
        ],
      },
      es: {
        title: "attr() más allá de content",
        tagline: "Estilo desde el marcado, sin un solo estilo en línea.",
        summary: "Anchos, colores y rotaciones leídos de atributos data, con valores de reserva tipados.",
        body: [
          "Durante años `attr()` solo funcionó en `content`. Firefox 155 completó la versión tan esperada: ahora puede alimentar cualquier propiedad y admite tipos. `width: attr(data-size type(<length>), 10rem)` interpreta el atributo como longitud y usa el valor de reserva si falta o no es válido.",
          "Eso permite que el marcado controle el layout sin estilos en línea: útil para contenido de CMS, tokens de diseño en HTML o una tabla que se dimensiona con `data-*`. Ya está en todos los motores principales, así que la tarea es escribir bien el fallback; un atributo ilegible nunca debería romper el layout.",
        ],
      },
      ch: {
        title: "attr() 不止用于 content",
        tagline: "用标记来写样式，一行内联样式都不用。",
        summary: "宽度、颜色、旋转直接从 data 属性读取——带类型化回退。",
        body: [
          "多年来 `attr()` 只能在 `content` 里用。Firefox 155 补上了期待已久的版本：现在它可以喂给任何属性，而且支持类型。`width: attr(data-size type(<length>), 10rem)` 把属性解析成长度，缺失或非法时使用回退值。",
          "这意味着标记可以驱动布局，不必写内联样式——适合 CMS 内容、HTML 里的设计令牌，或按 `data-*` 自适应的表格。主流引擎都已支持，所以主要工作是写对回退值；一个解析失败的属性绝不该把布局弄塌。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "window-controls",
    demo: "wco",
    issueId: "2026-09-30",
    cat: "pwa",
    tags: ["PWA", "title bar", "env()"],
    support: { chrome: S("yes"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Window Controls Overlay API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Window_Controls_Overlay_API" },
      { label: "MDN · env()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/env" },
      { label: "web.dev · Window Controls Overlay", href: "https://web.dev/articles/window-controls-overlay" },
      { label: "whatpwacando.today · window-controls", href: "https://whatpwacando.today/window-controls" },
    ],
    i18n: {
      en: {
        title: "Window Controls Overlay",
        tagline: "Use the title bar as app chrome.",
        summary: "Place real HTML in the title bar with env() and react to geometry changes.",
        body: [
          "Desktop PWAs get a title bar you can borrow. Set `display_override: [\"window-controls-overlay\"]` in the manifest and the window controls float over your content, leaving a strip you can fill with HTML — a search field, tabs, a status line.",
          "Position it with `env(titlebar-area-x / y / width / height)`, make it draggable with `window-drag: move`, and listen for `geometrychange` on `navigator.windowControlsOverlay` to react when the toggle flips. Chrome shows a chevron to switch modes; Edge keeps it on permanently.",
        ],
      },
      da: {
        title: "Window Controls Overlay",
        tagline: "Brug titellinjen som appens chrome.",
        summary: "Placér rigtig HTML i titellinjen med env(), og reagér på geometriændringer.",
        body: [
          "Desktop-PWA'er får en titellinje, du må låne. Sæt `display_override: [\"window-controls-overlay\"]` i manifestet, og vinduesknapperne flyder oven over dit indhold og efterlader en stribe, du kan fylde med HTML — et søgefelt, faner, en statuslinje.",
          "Placér den med `env(titlebar-area-x / y / width / height)`, gør den trækbar med `window-drag: move`, og lyt på `geometrychange` på `navigator.windowControlsOverlay` for at reagere, når tilstanden skifter. Chrome viser en chevron til at skifte; Edge har den altid slået til.",
        ],
      },
      es: {
        title: "Window Controls Overlay",
        tagline: "Usa la barra de título como chrome de la app.",
        summary: "Coloca HTML real en la barra de título con env() y reacciona a los cambios de geometría.",
        body: [
          "Las PWA de escritorio tienen una barra de título que puedes tomar prestada. Pon `display_override: [\"window-controls-overlay\"]` en el manifest y los controles de ventana flotan sobre tu contenido, dejando una franja que puedes llenar con HTML: un buscador, pestañas, una línea de estado.",
          "Colócala con `env(titlebar-area-x / y / width / height)`, hazla arrastrable con `window-drag: move` y escucha `geometrychange` en `navigator.windowControlsOverlay` para reaccionar al cambio de modo. Chrome muestra un chevrón para alternar; Edge la mantiene siempre activa.",
        ],
      },
      ch: {
        title: "Window Controls Overlay",
        tagline: "把标题栏当成应用界面的一部分。",
        summary: "用 env() 把真正的 HTML 放进标题栏，并响应几何变化。",
        body: [
          "桌面 PWA 有一条可以借用的标题栏。在 manifest 里设置 `display_override: [\"window-controls-overlay\"]`，窗口控件就会浮在内容之上，留出一条可以放 HTML 的区域——搜索框、标签页、状态行。",
          "用 `env(titlebar-area-x / y / width / height)` 定位，用 `window-drag: move` 让它可拖动，并监听 `navigator.windowControlsOverlay` 的 `geometrychange` 来响应模式切换。Chrome 会显示一个箭头用来切换；Edge 则始终开启。",
        ],
      },
    },
  },



  /* ---------------------------------------------------------------------- */
  {
    id: "app-badging",
    demo: "badging",
    issueId: "2026-07-02",
    cat: "pwa",
    tags: ["badge", "dock", "unread"],
    support: { chrome: S("yes"), safari: S("yes"), firefox: S("no") },
    docs: [
      { label: "MDN · Badging API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Badging_API" },
      { label: "MDN · Navigator.setAppBadge()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/setAppBadge" },
      { label: "MDN · Navigator.clearAppBadge()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/clearAppBadge" },
      { label: "whatpwacando.today · notifications", href: "https://whatpwacando.today/notifications" },
    ],
    i18n: {
      en: {
        title: "App badging",
        tagline: "A number on the icon, without a notification.",
        summary: "setAppBadge() and clearAppBadge() put an unread count on the installed app.",
        body: [
          "An installed web app can show an unread count on its icon, in the dock or on the home screen. `navigator.setAppBadge(n)` sets it, `clearAppBadge()` removes it, and calling `setAppBadge()` with no argument shows a plain dot. Chrome, Edge and Safari support it; Firefox does not.",
          "It is not tied to notifications — you decide what the number means. The usual place is the `push` handler in a service worker, but you can also update it on `visibilitychange` once the user has read their messages. Nothing appears while the app is open in a tab, only when it is installed.",
        ],
      },
      da: {
        title: "App-badge",
        tagline: "Et tal på ikonet, uden en notifikation.",
        summary: "setAppBadge() og clearAppBadge() sætter et ulæst-tal på den installerede app.",
        body: [
          "En installeret webapp kan vise et ulæst-tal på ikonet, i docken eller på hjemmeskærmen. `navigator.setAppBadge(n)` sætter det, `clearAppBadge()` fjerner det, og `setAppBadge()` uden argument viser en prik. Chrome, Edge og Safari understøtter det; Firefox gør ikke.",
          "Det er ikke bundet til notifikationer — du bestemmer, hvad tallet betyder. Det typiske sted er `push`-handleren i en service worker, men du kan også opdatere det på `visibilitychange`, når brugeren har læst sine beskeder. Der vises intet, mens appen er åben i en fane — kun når den er installeret.",
        ],
      },
      es: {
        title: "Insignia de app",
        tagline: "Un número en el icono, sin notificación.",
        summary: "setAppBadge() y clearAppBadge() ponen un contador de no leídos en la app instalada.",
        body: [
          "Una web app instalada puede mostrar un contador de no leídos en su icono, en el dock o en la pantalla de inicio. `navigator.setAppBadge(n)` lo pone, `clearAppBadge()` lo quita y `setAppBadge()` sin argumentos muestra un punto. Chrome, Edge y Safari lo admiten; Firefox no.",
          "No está atado a las notificaciones: tú decides qué significa el número. El sitio habitual es el manejador `push` de un service worker, pero también puedes actualizarlo en `visibilitychange` cuando el usuario ha leído sus mensajes. No aparece nada mientras la app está abierta en una pestaña, solo cuando está instalada.",
        ],
      },
      ch: {
        title: "应用角标",
        tagline: "图标上的数字，不用发通知。",
        summary: "setAppBadge() 和 clearAppBadge() 给已安装的应用加上未读计数。",
        body: [
          "已安装的 Web 应用可以在图标、程序坞或主屏幕上显示未读数。`navigator.setAppBadge(n)` 设置它，`clearAppBadge()` 清除它，不带参数的 `setAppBadge()` 只显示一个小圆点。Chrome、Edge 和 Safari 支持，Firefox 不支持。",
          "它和通知没有绑定——数字代表什么由你决定。常见位置是 service worker 的 `push` 处理器，也可以在用户读完消息后的 `visibilitychange` 里更新。应用在标签页里打开时不会显示，只有安装后才出现。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "link-capturing",
    demo: "linkCapture",
    issueId: "2026-07-24",
    cat: "pwa",
    tags: ["PWA", "scope", "deep links"],
    support: { chrome: S("part"), safari: S("part"), firefox: S("no") },
    docs: [
      { label: "MDN · launch_handler", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/launch_handler" },
      { label: "MDN · handle_links", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/handle_links" },
      { label: "web.dev · Link capturing", href: "https://web.dev/articles/link-capturing" },
      { label: "whatpwacando.today", href: "https://whatpwacando.today" },
    ],
    i18n: {
      en: {
        title: "Link capturing",
        tagline: "Send in-scope links to the installed app, not a new tab.",
        summary: "launch_handler decides whether a link focuses, navigates or opens a new app window.",
        body: [
          "Native apps capture links inside their scope: tap an Instagram link and the app opens. PWAs can now do the same for URLs inside the manifest's `scope` — the link reaches the installed app instead of opening yet another browser tab.",
          "`launch_handler.client_mode` decides what happens when a launch arrives: `focus-existing` focuses the app without navigating, `navigate-existing` focuses and navigates, `navigate-new` opens another window. Keep every route inside `scope`, and links outside it stay in the browser.",
        ],
      },
      da: {
        title: "Link capturing",
        tagline: "Send links inden for scope til den installerede app, ikke en ny fane.",
        summary: "launch_handler bestemmer, om et link fokuserer, navigerer eller åbner et nyt app-vindue.",
        body: [
          "Native apps fanger links inden for deres scope: tryk på et Instagram-link, og appen åbner. Webapps kan nu gøre det samme for URL'er inden for manifestets `scope` — linket lander i den installerede app i stedet for endnu en browserfane.",
          "`launch_handler.client_mode` bestemmer, hvad der sker, når et link ankommer: `focus-existing` fokuserer appen uden at navigere, `navigate-existing` fokuserer og navigerer, `navigate-new` åbner endnu et vindue. Hold alle ruter inden for `scope`, så bliver links udenfor i browseren.",
        ],
      },
      es: {
        title: "Captura de enlaces",
        tagline: "Manda los enlaces dentro del scope a la app instalada, no a otra pestaña.",
        summary: "launch_handler decide si un enlace enfoca, navega o abre otra ventana de la app.",
        body: [
          "Las apps nativas capturan los enlaces dentro de su scope: tocas un enlace de Instagram y se abre la app. Las PWA ya pueden hacer lo mismo con las URL dentro del `scope` del manifest: el enlace llega a la app instalada en vez de abrir otra pestaña.",
          "`launch_handler.client_mode` decide qué pasa cuando llega un lanzamiento: `focus-existing` enfoca la app sin navegar, `navigate-existing` enfoca y navega, `navigate-new` abre otra ventana. Mantén todas las rutas dentro de `scope` y los enlaces de fuera seguirán en el navegador.",
        ],
      },
      ch: {
        title: "链接捕获",
        tagline: "把 scope 内的链接交给已安装的应用，而不是新标签页。",
        summary: "launch_handler 决定链接是聚焦、导航，还是打开新的应用窗口。",
        body: [
          "原生应用会捕获自己 scope 内的链接：点一个 Instagram 链接，应用就打开了。PWA 现在也能对 manifest 里 `scope` 内的 URL 这么做——链接会进入已安装的应用，而不是再开一个浏览器标签页。",
          "`launch_handler.client_mode` 决定链接到达时发生什么：`focus-existing` 只聚焦不导航，`navigate-existing` 聚焦并导航，`navigate-new` 再开一个窗口。把所有路由都放在 `scope` 内，scope 之外的链接仍然留在浏览器里。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "file-system-access",
    demo: "fileSystem",
    issueId: "2026-05-28",
    cat: "device",
    tags: ["files", "handles", "permissions"],
    support: { chrome: S("yes"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · File System API", href: "https://developer.mozilla.org/en-US/docs/Web/API/File_System_API" },
      { label: "MDN · showOpenFilePicker()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Window/showOpenFilePicker" },
      { label: "MDN · FileSystemFileHandle", href: "https://developer.mozilla.org/en-US/docs/Web/API/FileSystemFileHandle" },
      { label: "web.dev · File System Access", href: "https://web.dev/articles/file-system-access" },
    ],
    i18n: {
      en: {
        title: "File System Access",
        tagline: "Open, edit and save real files from the page.",
        summary: "showOpenFilePicker() and createWritable() — with a permission you can keep.",
        body: [
          "`showOpenFilePicker()` returns a file handle instead of a copy, `createWritable()` writes back to the same file, and `showSaveFilePicker()` picks a new one. No upload, no download folder: the user chooses the file and the app edits it in place.",
          "Handles can survive a reload if the user grants persistent permission: `queryPermission({mode:'readwrite'})` asks quietly, `requestPermission()` needs a gesture. Store handles in IndexedDB, not localStorage. Chromium only; Firefox and Safari keep the classic input and download.",
        ],
      },
      da: {
        title: "File System Access",
        tagline: "Åbn, redigér og gem rigtige filer fra siden.",
        summary: "showOpenFilePicker() og createWritable() — med en tilladelse, du kan beholde.",
        body: [
          "`showOpenFilePicker()` giver et fil-håndtag i stedet for en kopi, `createWritable()` skriver tilbage til den samme fil, og `showSaveFilePicker()` vælger en ny. Ingen upload, ingen download-mappe: brugeren vælger filen, og appen redigerer den på stedet.",
          "Håndtag kan overleve en genindlæsning, hvis brugeren giver varig tilladelse: `queryPermission({mode:'readwrite'})` spørger stille, `requestPermission()` kræver et klik. Gem håndtag i IndexedDB, ikke localStorage. Kun Chromium; Firefox og Safari bruger det klassiske input og download.",
        ],
      },
      es: {
        title: "Acceso al sistema de archivos",
        tagline: "Abre, edita y guarda archivos reales desde la página.",
        summary: "showOpenFilePicker() y createWritable(), con un permiso que se puede conservar.",
        body: [
          "`showOpenFilePicker()` devuelve un handle en vez de una copia, `createWritable()` escribe en el mismo archivo y `showSaveFilePicker()` elige uno nuevo. Sin subidas ni carpetas de descargas: el usuario elige el archivo y la app lo edita en su sitio.",
          "Los handles sobreviven a una recarga si el usuario concede permiso persistente: `queryPermission({mode:'readwrite'})` pregunta en silencio y `requestPermission()` necesita un gesto. Guarda los handles en IndexedDB, no en localStorage. Solo Chromium; Firefox y Safari mantienen el input clásico y la descarga.",
        ],
      },
      ch: {
        title: "文件系统访问",
        tagline: "在页面里打开、编辑、保存真实文件。",
        summary: "showOpenFilePicker() 和 createWritable()——权限还可以保留。",
        body: [
          "`showOpenFilePicker()` 返回的是文件句柄而不是副本，`createWritable()` 写回同一个文件，`showSaveFilePicker()` 另选一个。不上传、不落下载文件夹：用户选文件，应用就地编辑。",
          "如果用户授予持久权限，句柄可以跨刷新保留：`queryPermission({mode:'readwrite'})` 静默询问，`requestPermission()` 需要用户手势。句柄要存在 IndexedDB 里，不要放 localStorage。目前只有 Chromium；Firefox 和 Safari 仍用传统 input 加下载。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "document-pip",
    demo: "pip",
    issueId: "2026-05-21",
    cat: "device",
    tags: ["PiP", "always on top", "window"],
    support: { chrome: S("yes"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Document Picture-in-Picture API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Picture-in-Picture_API" },
      { label: "MDN · requestWindow()", href: "https://developer.mozilla.org/en-US/docs/Web/API/DocumentPictureInPicture/requestWindow" },
      { label: "Chrome for Developers · Document PiP", href: "https://developer.chrome.com/docs/web-platform/document-picture-in-picture" },
    ],
    i18n: {
      en: {
        title: "Document Picture-in-Picture",
        tagline: "Any HTML in a floating window that stays on top.",
        summary: "documentPictureInPicture.requestWindow() gives you a real window you can fill.",
        body: [
          "Video PiP only takes a video element. The Document PiP API opens a separate always-on-top window you can fill with arbitrary HTML: a timer, a queue, transport controls. `requestWindow({width, height})` must be called from a user gesture.",
          "The new window starts empty, so copy the styles you need and keep the DOM in sync — or render a small, self-contained view of its own. Chrome and Edge support it; Safari and Firefox do not. Always keep the page itself as the fallback.",
        ],
      },
      da: {
        title: "Document Picture-in-Picture",
        tagline: "Vilkårlig HTML i et flydende vindue, der bliver ovenpå.",
        summary: "documentPictureInPicture.requestWindow() giver et rigtigt vindue, du kan fylde.",
        body: [
          "Video-PiP tager kun et video-element. Document PiP åbner et separat vindue, der altid ligger øverst, og som du kan fylde med vilkårlig HTML: en timer, en kø, afspilningsknapper. `requestWindow({width, height})` skal kaldes fra et brugerklik.",
          "Det nye vindue starter tomt, så kopiér de styles, du har brug for, og hold DOM'en i sync — eller tegn en lille, selvstændig visning. Chrome og Edge understøtter det; Safari og Firefox gør ikke. Hav altid selve siden som fallback.",
        ],
      },
      es: {
        title: "Document Picture-in-Picture",
        tagline: "HTML arbitrario en una ventana flotante que queda encima.",
        summary: "documentPictureInPicture.requestWindow() te da una ventana real que puedes llenar.",
        body: [
          "El PiP de vídeo solo acepta un elemento de vídeo. La API Document PiP abre una ventana aparte, siempre encima, que puedes llenar con HTML arbitrario: un temporizador, una cola, controles de reproducción. `requestWindow({width, height})` debe llamarse desde un gesto del usuario.",
          "La ventana nueva empieza vacía, así que copia los estilos que necesites y mantén el DOM sincronizado, o dibuja una vista pequeña y autónoma. Chrome y Edge lo admiten; Safari y Firefox no. Deja siempre la propia página como alternativa.",
        ],
      },
      ch: {
        title: "文档画中画",
        tagline: "任意 HTML 放进置顶的浮动窗口。",
        summary: "documentPictureInPicture.requestWindow() 给你一个可以填内容的真窗口。",
        body: [
          "视频画中画只能放 video 元素。Document PiP 打开一个独立的置顶窗口，可以填任意 HTML：计时器、队列、播放控制。`requestWindow({width, height})` 必须由用户手势触发。",
          "新窗口是空的，所以要复制需要的样式并保持 DOM 同步——或者画一个自成一体的小视图。Chrome 和 Edge 支持，Safari 和 Firefox 不支持。始终把页面本身留作回退。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "web-crypto",
    demo: "crypto",
    issueId: "2026-05-07",
    cat: "device",
    tags: ["AES-GCM", "PBKDF2", "crypto.subtle"],
    support: ALL,
    docs: [
      { label: "MDN · SubtleCrypto", href: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto" },
      { label: "MDN · deriveKey()", href: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/deriveKey" },
      { label: "MDN · encrypt()", href: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/encrypt" },
      { label: "OWASP · Password storage", href: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html" },
    ],
    i18n: {
      en: {
        title: "Web Crypto encryption",
        tagline: "AES-GCM in the browser, with a key derived from a passphrase.",
        summary: "PBKDF2 to derive, AES-GCM to seal — no library, no server.",
        body: [
          "`crypto.subtle` ships with the browser: derive a key from a passphrase with PBKDF2, then encrypt with AES-GCM. The ciphertext, the IV and the salt are all you need to decrypt, and none of them is secret.",
          "Use a fresh random IV for every message, a high iteration count (OWASP suggests 600 000 for PBKDF2-SHA256 today), and never reuse a key/IV pair with GCM. The API is async and works offline; the hard part is key management, not the maths.",
        ],
      },
      da: {
        title: "Web Crypto-kryptering",
        tagline: "AES-GCM i browseren med en nøgle udledt af en adgangssætning.",
        summary: "PBKDF2 til at udlede, AES-GCM til at forsegle — intet bibliotek, ingen server.",
        body: [
          "`crypto.subtle` følger med browseren: udled en nøgle fra en adgangssætning med PBKDF2, og krypter med AES-GCM. Ciphertext, IV og salt er alt, du skal bruge for at dekryptere — og ingen af dem er hemmelige.",
          "Brug en ny tilfældig IV til hver besked, en høj iterationstælling (OWASP foreslår 600.000 for PBKDF2-SHA256 i dag), og genbrug aldrig et nøgle/IV-par med GCM. API'et er asynkront og virker offline; det svære er nøglehåndtering, ikke matematikken.",
        ],
      },
      es: {
        title: "Cifrado con Web Crypto",
        tagline: "AES-GCM en el navegador, con una clave derivada de una contraseña.",
        summary: "PBKDF2 para derivar, AES-GCM para sellar: sin librería y sin servidor.",
        body: [
          "`crypto.subtle` viene con el navegador: deriva una clave de una contraseña con PBKDF2 y cifra con AES-GCM. El criptograma, el IV y la sal son todo lo que necesitas para descifrar, y ninguno es secreto.",
          "Usa un IV aleatorio nuevo para cada mensaje, un número de iteraciones alto (OWASP sugiere 600 000 para PBKDF2-SHA256 hoy) y no reutilices nunca un par clave/IV con GCM. La API es asíncrona y funciona sin conexión; lo difícil es gestionar la clave, no las matemáticas.",
        ],
      },
      ch: {
        title: "Web Crypto 加密",
        tagline: "浏览器里的 AES-GCM，密钥由口令派生。",
        summary: "PBKDF2 派生，AES-GCM 封装——不用库，不用服务器。",
        body: [
          "`crypto.subtle` 是浏览器自带的：用 PBKDF2 从口令派生密钥，再用 AES-GCM 加密。密文、IV 和 salt 就是解密所需的全部，而它们都不是秘密。",
          "每条消息都用新的随机 IV，迭代次数要够高（OWASP 目前建议 PBKDF2-SHA256 用 600000 次），并且绝不要复用同一对密钥和 IV。API 是异步的，离线可用；难的是密钥管理，不是数学。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "base-select",
    demo: "baseSelect",
    issueId: "2026-03-06",
    cat: "css",
    tags: ["select", "base-select", "forms"],
    support: { chrome: S("part"), safari: S("yes"), firefox: S("no") },
    docs: [
      { label: "MDN · appearance: base-select", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/appearance" },
      { label: "MDN · ::picker()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/::picker" },
      { label: "Chrome for Developers · Customizable select", href: "https://developer.chrome.com/blog/a-customizable-select" },
      { label: "Open UI · select", href: "https://open-ui.org/components/select.research" },
    ],
    i18n: {
      en: {
        title: "Customisable select",
        tagline: "A native picker you can actually style.",
        summary: "appearance: base-select opens up the button and the option list.",
        body: [
          "A `<select>` used to be a black box: you could style the closed control a little, never the list. With `appearance: base-select` the browser hands over the internals — `::picker(select)`, `::picker-icon`, and `<option>` elements that can contain markup.",
          "You keep the native popup behaviour, keyboard support and platform conventions, and gain rich options with icons and descriptions. It is progressive: browsers without it show the classic select. Safari shipped it first, Chromium is catching up.",
        ],
      },
      da: {
        title: "Tilpasset select",
        tagline: "En native dropdown, du faktisk kan style.",
        summary: "appearance: base-select åbner knappen og selve listen.",
        body: [
          "En `<select>` var før en sort boks: du kunne style den lukkede kontrol lidt, aldrig listen. Med `appearance: base-select` giver browseren indmaden — `::picker(select)`, `::picker-icon` og `<option>`-elementer, der må indeholde markup.",
          "Du beholder native popup-adfærd, tastaturnavigation og platformens konventioner og får rige valgmuligheder med ikoner og beskrivelser. Det er progressivt: browsere uden viser den klassiske select. Safari kom først, Chromium følger efter.",
        ],
      },
      es: {
        title: "Select personalizable",
        tagline: "Un desplegable nativo que por fin puedes estilizar.",
        summary: "appearance: base-select abre el botón y la lista de opciones.",
        body: [
          "Un `<select>` era una caja negra: podías estilizar un poco el control cerrado, nunca la lista. Con `appearance: base-select` el navegador entrega las tripas: `::picker(select)`, `::picker-icon` y `<option>` que pueden contener marcado.",
          "Mantienes el comportamiento nativo, el teclado y las convenciones de la plataforma, y ganas opciones ricas con iconos y descripciones. Es progresivo: los navegadores sin soporte muestran el select clásico. Safari llegó primero; Chromium va detrás.",
        ],
      },
      ch: {
        title: "可定制 select",
        tagline: "终于能写样式的原生下拉。",
        summary: "appearance: base-select 打开按钮和选项列表的内部结构。",
        body: [
          "以前的 `<select>` 是黑盒：关闭状态的控件能改一点，列表完全不行。用 `appearance: base-select`，浏览器把内部交出来——`::picker(select)`、`::picker-icon`，以及可以放标记的 `<option>`。",
          "你保留原生弹层行为、键盘操作和平台惯例，同时获得带图标和说明的富选项。它是渐进的：不支持的浏览器显示经典 select。Safari 先支持，Chromium 正在跟上。",
        ],
      },
    },
  },


  /* ---------------------------------------------------------------------- */
  {
    id: "web-install",
    demo: "webInstall",
    issueId: "2025-11-21",
    cat: "pwa",
    tags: ["navigator.install()", "install", "origin trial"],
    support: { chrome: S("yes", "143"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Navigator.install()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/install" },
      { label: "web.dev · Web Install API", href: "https://web.dev/articles/web-install-api" },
      { label: "Chrome for Developers · install API", href: "https://developer.chrome.com/docs/capabilities/web-install" },
    ],
    i18n: {
      en: {
        title: "Web Install API",
        tagline: "Install a web app without leaving the app.",
        summary: "navigator.install() starts the platform install flow for another app.",
        body: [
          "`navigator.install()` installs a web app from inside another web app — a store, a dashboard, a launcher. Call it with no arguments to install the current app, or pass a manifest URL to install a different one.",
          "The promise resolves with `installed`, `userDeclined` or `notSupported`, and it must run from a user gesture. Chrome 143 shipped it as an origin trial; Safari has its own install affordances and no equivalent API.",
        ],
      },
      da: {
        title: "Web Install API",
        tagline: "Installer en webapp uden at forlade appen.",
        summary: "navigator.install() starter platformens installation af en anden app.",
        body: [
          "`navigator.install()` installerer en webapp inde fra en anden webapp — en butik, et dashboard, en launcher. Kald den uden argumenter for at installere den nuværende app, eller giv en manifest-URL for at installere en anden.",
          "Løftet giver `installed`, `userDeclined` eller `notSupported`, og det skal køre fra et brugerklik. Chrome 143 sendte det som origin trial; Safari har sine egne installationstiltag og ingen tilsvarende API.",
        ],
      },
      es: {
        title: "Web Install API",
        tagline: "Instala una web app sin salir de la app.",
        summary: "navigator.install() inicia el flujo de instalación de otra app.",
        body: [
          "`navigator.install()` instala una web app desde dentro de otra: una tienda, un panel, un lanzador. Llámalo sin argumentos para instalar la app actual, o pasa una URL de manifest para instalar otra.",
          "La promesa resuelve `installed`, `userDeclined` o `notSupported`, y debe ejecutarse desde un gesto del usuario. Chrome 143 lo lanzó como origin trial; Safari tiene sus propios mecanismos y ninguna API equivalente.",
        ],
      },
      ch: {
        title: "Web Install API",
        tagline: "不离开应用，也能安装另一个 Web 应用。",
        summary: "navigator.install() 调起平台安装流程。",
        body: [
          "`navigator.install()` 让你在一个 Web 应用里安装另一个 Web 应用——商店、控制台、启动器都行。不带参数安装当前应用，传 manifest URL 安装别的应用。",
          "Promise 返回 `installed`、`userDeclined` 或 `notSupported`，并且必须由用户手势触发。Chrome 143 以 origin trial 形式发布；Safari 有自己的安装方式，没有对应 API。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "install-element",
    demo: "installElement",
    issueId: "2026-12-02",
    moreIssueIds: ["2026-02-19"],
    cat: "pwa",
    tags: ["<install>", "declarative", "install"],
    support: { chrome: S("part", "proposal"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "WICG · Web Install API explainer", href: "https://github.com/WICG/web-install" },
      { label: "MDN · Navigator.install()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/install" },
      { label: "Modern Web Weekly #67", href: "https://modernwebweekly.substack.com/p/modern-web-weekly-67" },
    ],
    i18n: {
      en: {
        title: "A declarative install element",
        tagline: "An install button the browser draws for you.",
        summary: "Chrome 158 ships <install>: a trusted button that hands the flow to the browser.",
        body: [
          "`<install>Install app</install>` renders a browser-owned button; the text is the fallback. The browser decides how it looks and whether it can be activated, so the page cannot disguise it or hide its label.",
          "Use `manifest` and `manifestid` to install another app, and listen for `installresult` (`success`, `aborted`, `invalid-data`) and `validationstatuschange` (`isValid`). WebKit still opposes it, so Safari keeps only Add to Home Screen.",
        ],
      },
      da: {
        title: "Et deklarativt install-element",
        tagline: "En installationsknap, browseren tegner for dig.",
        summary: "Chrome 158 har <install>: en betroet knap, der giver forløbet videre til browseren.",
        body: [
          "`<install>Install app</install>` tegner en knap, browseren ejer; teksten er fallback. Browseren bestemmer udseende og om den kan aktiveres, så siden kan ikke skjule eller forvanske den.",
          "Brug `manifest` og `manifestid` til at installere en anden app, og lyt på `installresult` (`success`, `aborted`, `invalid-data`) og `validationstatuschange` (`isValid`). WebKit er stadig imod, så Safari har kun Add to Home Screen.",
        ],
      },
      es: {
        title: "Un elemento install declarativo",
        tagline: "Un botón de instalación que dibuja el navegador.",
        summary: "Chrome 158 incluye <install>: un botón de confianza que cede el flujo al navegador.",
        body: [
          "`<install>Install app</install>` dibuja un botón propiedad del navegador; el texto es el fallback. El navegador decide su aspecto y si puede activarse, así que la página no puede camuflarlo ni ocultar su etiqueta.",
          "Con `manifest` y `manifestid` instalas otra app, y puedes escuchar `installresult` (`success`, `aborted`, `invalid-data`) y `validationstatuschange` (`isValid`). WebKit sigue oponiéndose, así que Safari solo tiene Add to Home Screen.",
        ],
      },
      ch: {
        title: "声明式安装元素",
        tagline: "浏览器自己画的安装按钮。",
        summary: "Chrome 158 已支持 <install>：一个把流程交给浏览器的可信按钮。",
        body: [
          "`<install>Install app</install>` 画出浏览器拥有的按钮，文本是回退内容。外观和能否激活都由浏览器决定，页面没法伪装它或藏起标签。",
          "用 `manifest` 和 `manifestid` 安装另一个应用，监听 `installresult`（`success`、`aborted`、`invalid-data`）和 `validationstatuschange`（`isValid`）。WebKit 仍反对，所以 Safari 只有“添加到主屏幕”。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "compression-streams",
    demo: "compression",
    issueId: "2026-02-05",
    cat: "device",
    tags: ["gzip", "CompressionStream", "size"],
    support: { chrome: S("yes", "80"), safari: S("yes", "16.4"), firefox: S("yes", "113") },
    docs: [
      { label: "MDN · CompressionStream", href: "https://developer.mozilla.org/en-US/docs/Web/API/CompressionStream" },
      { label: "MDN · DecompressionStream", href: "https://developer.mozilla.org/en-US/docs/Web/API/DecompressionStream" },
      { label: "MDN · TransformStream", href: "https://developer.mozilla.org/en-US/docs/Web/API/TransformStream" },
    ],
    i18n: {
      en: {
        title: "Compression Streams",
        tagline: "Gzip in the browser, without a library.",
        summary: "CompressionStream and DecompressionStream turn bytes into smaller bytes.",
        body: [
          "`new CompressionStream('gzip')` is a `TransformStream`: pipe a blob or a stream through it and you get compressed bytes back. `DecompressionStream` does the inverse, in every modern engine.",
          "Useful for big JSON in IndexedDB, for logs you want to keep, or before handing data to `crypto.subtle`. The demo measures the real ratio on your own text.",
        ],
      },
      da: {
        title: "Compression Streams",
        tagline: "Gzip i browseren, uden et bibliotek.",
        summary: "CompressionStream og DecompressionStream gør bytes mindre.",
        body: [
          "`new CompressionStream('gzip')` er en `TransformStream`: send en blob eller et stream igennem, og du får komprimerede bytes tilbage. `DecompressionStream` gør det modsatte, i alle moderne motorer.",
          "Praktisk til stor JSON i IndexedDB, til logs du vil gemme, eller før data ryger gennem `crypto.subtle`. Demoen måler det rigtige forhold på din egen tekst.",
        ],
      },
      es: {
        title: "Compression Streams",
        tagline: "Gzip en el navegador, sin librería.",
        summary: "CompressionStream y DecompressionStream convierten bytes en menos bytes.",
        body: [
          "`new CompressionStream('gzip')` es un `TransformStream`: pasa un blob o un stream y obtienes bytes comprimidos. `DecompressionStream` hace lo contrario, en todos los motores modernos.",
          "Útil para JSON grande en IndexedDB, para logs que quieres conservar o antes de pasar datos a `crypto.subtle`. La demo mide la proporción real con tu texto.",
        ],
      },
      ch: {
        title: "压缩流",
        tagline: "浏览器里的 gzip，不用库。",
        summary: "CompressionStream 和 DecompressionStream 把字节变小。",
        body: [
          "`new CompressionStream('gzip')` 是一个 `TransformStream`：把 blob 或流喂进去，拿回压缩后的字节。`DecompressionStream` 反过来，主流引擎都有。",
          "适合 IndexedDB 里的大 JSON、想留着的日志，或者交给 `crypto.subtle` 之前。演示会用你自己的文本量出真实压缩比。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "interactive-widget",
    demo: "interactiveWidget",
    issueId: "2025-10-16",
    cat: "platform",
    tags: ["viewport", "keyboard", "mobile"],
    support: { platform: "Chromium · meta" },
    docs: [
      { label: "MDN · viewport meta", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag" },
      { label: "Chrome for Developers · interactive-widget", href: "https://developer.chrome.com/blog/viewport-resize-behavior" },
      { label: "Modern Web Weekly #61", href: "https://modernwebweekly.substack.com/p/modern-web-weekly-61" },
    ],
    i18n: {
      en: {
        title: "interactive-widget",
        tagline: "Decide what the on-screen keyboard does to your layout.",
        summary: "A viewport value for resizes-content, resizes-visual and overlays-content.",
        body: [
          "On mobile the on-screen keyboard can resize the layout viewport, resize the visual viewport, or simply cover everything. `interactive-widget` in the viewport meta chooses: `resizes-content`, `resizes-visual` or `overlays-content`.",
          "It decides whether your send button ends up under the keyboard. Chromium supports it; the demo simulates the three behaviours on a phone frame.",
        ],
      },
      da: {
        title: "interactive-widget",
        tagline: "Bestem hvad tastaturet gør ved dit layout.",
        summary: "En viewport-værdi til resizes-content, resizes-visual og overlays-content.",
        body: [
          "På mobil kan det virtuelle tastatur ændre layout-viewporten, den visuelle viewport eller bare lægge sig ovenpå. `interactive-widget` i viewport-metaen vælger: `resizes-content`, `resizes-visual` eller `overlays-content`.",
          "Det afgør, om din send-knap ender under tastaturet. Chromium understøtter det; demoen simulerer de tre opførsler på en telefon.",
        ],
      },
      es: {
        title: "interactive-widget",
        tagline: "Decide qué hace el teclado con tu layout.",
        summary: "Un valor del viewport para resizes-content, resizes-visual y overlays-content.",
        body: [
          "En móvil el teclado puede redimensionar el viewport de layout, el visual, o simplemente taparlo todo. `interactive-widget` en el meta viewport elige: `resizes-content`, `resizes-visual` u `overlays-content`.",
          "Determina si tu botón de enviar acaba debajo del teclado. Chromium lo admite; la demo simula los tres comportamientos en un teléfono.",
        ],
      },
      ch: {
        title: "interactive-widget",
        tagline: "决定软键盘怎么影响布局。",
        summary: "viewport 里的取值：resizes-content、resizes-visual、overlays-content。",
        body: [
          "在移动端，软键盘可以改变布局视口、改变视觉视口，或者直接盖住一切。viewport meta 里的 `interactive-widget` 决定用哪种：`resizes-content`、`resizes-visual` 或 `overlays-content`。",
          "它决定你的发送按钮会不会掉到键盘下面。Chromium 支持；演示在手机框里模拟三种行为。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "declarative-push",
    demo: "declarativePush",
    issueId: "2025-05-23",
    cat: "pwa",
    tags: ["push", "declarative", "Safari"],
    support: { chrome: S("no"), safari: S("yes", "18.4"), firefox: S("no") },
    docs: [
      { label: "web.dev · Declarative Web Push", href: "https://web.dev/articles/declarative-web-push" },
      { label: "WebKit · Declarative Web Push", href: "https://webkit.org/blog/16535/meet-declarative-web-push/" },
      { label: "MDN · showNotification()", href: "https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/showNotification" },
    ],
    i18n: {
      en: {
        title: "Declarative Web Push",
        tagline: "A push payload the browser can show by itself.",
        summary: "Put the notification in the JSON and skip the service worker wake-up.",
        body: [
          "Normally a push event wakes the service worker, which builds and shows a notification. Declarative Web Push sends the notification itself: `web_push: 8030` plus a `notification` object with title, body, icon and `navigate`.",
          "The browser process shows it without starting JavaScript, which saves battery and survives a terminated worker. Safari 18.4+ supports it; other browsers still need the `push` handler.",
        ],
      },
      da: {
        title: "Declarative Web Push",
        tagline: "En push-payload, browseren selv kan vise.",
        summary: "Læg notifikationen i JSON'en og slip for at vække service workeren.",
        body: [
          "Normalt vækker en push service workeren, som bygger og viser en notifikation. Declarative Web Push sender notifikationen selv: `web_push: 8030` plus et `notification`-objekt med titel, tekst, ikon og `navigate`.",
          "Browserprocessen viser den uden at starte JavaScript, hvilket sparer batteri og overlever en afsluttet worker. Safari 18.4+ understøtter det; andre browsere skal stadig bruge `push`-handleren.",
        ],
      },
      es: {
        title: "Declarative Web Push",
        tagline: "Un payload que el navegador puede mostrar solo.",
        summary: "Pon la notificación en el JSON y evita despertar al service worker.",
        body: [
          "Normalmente un push despierta al service worker, que construye y muestra la notificación. Declarative Web Push la envía directamente: `web_push: 8030` y un objeto `notification` con título, texto, icono y `navigate`.",
          "El proceso del navegador la muestra sin arrancar JavaScript, lo que ahorra batería y sobrevive a un worker terminado. Safari 18.4+ lo admite; los demás siguen necesitando el manejador `push`.",
        ],
      },
      ch: {
        title: "声明式 Web Push",
        tagline: "浏览器自己能显示的通知负载。",
        summary: "把通知写进 JSON，不用唤醒 service worker。",
        body: [
          "通常 push 会唤醒 service worker，由它构建并显示通知。声明式 Web Push 直接把通知发过来：`web_push: 8030` 加一个 `notification` 对象，含标题、正文、图标和 `navigate`。",
          "浏览器进程不启动 JavaScript 就能显示，省电，也不怕 worker 已被终止。Safari 18.4+ 支持；其他浏览器仍需 `push` 处理器。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "view-transitions",
    demo: "viewTransitions",
    issueId: "2025-04-18",
    cat: "css",
    tags: ["view transitions", "startViewTransition", "animation"],
    support: { chrome: S("yes", "111"), safari: S("yes", "18"), firefox: S("no") },
    docs: [
      { label: "MDN · View Transition API", href: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API" },
      { label: "MDN · startViewTransition()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition" },
      { label: "Chrome for Developers · View Transitions", href: "https://developer.chrome.com/docs/web-platform/view-transitions" },
    ],
    i18n: {
      en: {
        title: "View Transitions",
        tagline: "Animate between two DOM states, not two pages.",
        summary: "startViewTransition() snapshots before and after, and morphs between them.",
        body: [
          "`document.startViewTransition(() => updateDOM())` snapshots the old state, runs your change, snapshots the new one, and animates between them. Give elements a `view-transition-name` and they morph individually instead of cross-fading.",
          "The default is a cross-fade; the real win is shared elements — a card that expands into a detail view, a thumbnail that becomes a hero. Chrome and Safari support it.",
        ],
      },
      da: {
        title: "View Transitions",
        tagline: "Animer mellem to DOM-tilstande, ikke to sider.",
        summary: "startViewTransition() tager snapshots før og efter og morpher imellem.",
        body: [
          "`document.startViewTransition(() => updateDOM())` tager et snapshot af den gamle tilstand, kører din ændring, tager et nyt og animerer imellem dem. Giv elementer et `view-transition-name`, og de morpher enkeltvis i stedet for at krydsfade.",
          "Standard er en krydsfade; den store gevinst er delte elementer — et kort, der udvider sig til en detaljevisning. Chrome og Safari understøtter det.",
        ],
      },
      es: {
        title: "View Transitions",
        tagline: "Anima entre dos estados del DOM, no entre dos páginas.",
        summary: "startViewTransition() captura antes y después y transforma entre ambos.",
        body: [
          "`document.startViewTransition(() => updateDOM())` captura el estado viejo, ejecuta tu cambio, captura el nuevo y anima entre ellos. Da a los elementos un `view-transition-name` y se transforman por separado en vez de fundirse.",
          "Por defecto hay un fundido; la verdadera ventaja son los elementos compartidos: una tarjeta que se expande a detalle. Chrome y Safari lo admiten.",
        ],
      },
      ch: {
        title: "视图过渡",
        tagline: "在两个 DOM 状态之间动画，而不是两个页面。",
        summary: "startViewTransition() 前后各拍一次快照，然后在中间变形。",
        body: [
          "`document.startViewTransition(() => updateDOM())` 先给旧状态拍快照，执行你的改动，再拍新快照，然后在两者之间做动画。给元素一个 `view-transition-name`，它们就会单独变形，而不是整体交叉淡入。",
          "默认是淡入淡出；真正的价值在共享元素——卡片展开成详情、缩略图变成大图。Chrome 和 Safari 支持。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "css-functions",
    demo: "cssFunctions",
    issueId: "2025-03-28",
    cat: "css",
    tags: ["if()", "@function", "progress()"],
    support: { chrome: S("part", "137"), safari: S("part"), firefox: S("no") },
    docs: [
      { label: "MDN · if()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/if" },
      { label: "MDN · @function", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@function" },
      { label: "MDN · progress()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/progress" },
      { label: "Modern Web Weekly #50", href: "https://modernwebweekly.substack.com/p/modern-web-weekly-50" },
    ],
    i18n: {
      en: {
        title: "CSS if(), @function and progress()",
        tagline: "Conditionals and functions, in the stylesheet.",
        summary: "Three new primitives that move logic out of JavaScript.",
        body: [
          "`if(media(width > 600px): … ; else: …)` picks a value from a condition, `@function --shade(--c) { result: … }` defines a reusable function, and `progress()` maps a value from one range to another without `calc()` gymnastics.",
          "Together they give a stylesheet vocabulary. Support is still landing, so the demo detects each one and falls back to custom properties when it is missing.",
        ],
      },
      da: {
        title: "CSS if(), @function og progress()",
        tagline: "Betingelser og funktioner i stylesheetet.",
        summary: "Tre nye primitiver, der flytter logik ud af JavaScript.",
        body: [
          "`if(media(width > 600px): … ; else: …)` vælger en værdi ud fra en betingelse, `@function --shade(--c) { result: … }` definerer en genbrugelig funktion, og `progress()` mapper en værdi fra et interval til et andet uden `calc()`-gymnastik.",
          "Sammen giver de stylesheetet et ordforråd. Support er stadig undervejs, så demoen tjekker hver enkelt og falder tilbage til custom properties.",
        ],
      },
      es: {
        title: "CSS if(), @function y progress()",
        tagline: "Condicionales y funciones, en la hoja de estilos.",
        summary: "Tres primitivas que sacan lógica de JavaScript.",
        body: [
          "`if(media(width > 600px): … ; else: …)` elige un valor según una condición, `@function --shade(--c) { result: … }` define una función reutilizable y `progress()` mapea un valor entre rangos sin gimnasia de `calc()`.",
          "Juntas le dan vocabulario a la hoja de estilos. El soporte aún está llegando, así que la demo detecta cada una y cae a custom properties.",
        ],
      },
      ch: {
        title: "CSS if()、@function 与 progress()",
        tagline: "样式表里的条件与函数。",
        summary: "三个把逻辑从 JavaScript 搬进 CSS 的新原语。",
        body: [
          "`if(media(width > 600px): … ; else: …)` 按条件取值，`@function --shade(--c) { result: … }` 定义可复用函数，`progress()` 把一个区间的值映射到另一个区间，不用折腾 `calc()`。",
          "它们让样式表有了词汇。支持还在陆续落地，所以演示会逐个检测，缺了就退回自定义属性。",
        ],
      },
    },
  },
  /* ---------------------------------------------------------------------- */
  {
    id: "file-handling",
    demo: "fileHandling",
    issueId: "2024-03-08",
    cat: "pwa",
    tags: ["file_handlers", "launchQueue", "desktop"],
    support: { chrome: S("yes", "102"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · file_handlers", href: "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/file_handlers" },
      { label: "MDN · LaunchQueue", href: "https://developer.mozilla.org/en-US/docs/Web/API/LaunchQueue" },
      { label: "web.dev · File Handling", href: "https://web.dev/articles/file-handling" },
    ],
    i18n: {
      en: {
        title: "File handling",
        tagline: "Make your PWA the app that opens .md files.",
        summary: "file_handlers plus launchQueue.setConsumer() receive the file the user opened.",
        body: [
          "A desktop PWA can register for file types in the manifest (`file_handlers` with `action` and `accept`), and the operating system offers it in “Open with…”. The file arrives through `launchQueue.setConsumer()`.",
          "Each entry is a `FileSystemFileHandle`, so you can read it, edit it and save back in place. Desktop Chromium only; the demo fakes the launch and shows the consumer code.",
        ],
      },
      da: {
        title: "Fil-håndtering",
        tagline: "Gør din PWA til appen, der åbner .md-filer.",
        summary: "file_handlers plus launchQueue.setConsumer() modtager filen, brugeren åbnede.",
        body: [
          "En desktop-PWA kan registrere sig til filtyper i manifestet (`file_handlers` med `action` og `accept`), og styresystemet tilbyder den i “Åbn med…”. Filen ankommer gennem `launchQueue.setConsumer()`.",
          "Hvert element er et `FileSystemFileHandle`, så du kan læse, redigere og gemme tilbage på stedet. Kun desktop-Chromium; demoen simulerer launch og viser consumer-koden.",
        ],
      },
      es: {
        title: "Manejo de archivos",
        tagline: "Haz que tu PWA abra los archivos .md.",
        summary: "file_handlers y launchQueue.setConsumer() reciben el archivo abierto.",
        body: [
          "Una PWA de escritorio puede registrarse para tipos de archivo en el manifest (`file_handlers` con `action` y `accept`), y el sistema la ofrece en «Abrir con…». El archivo llega por `launchQueue.setConsumer()`.",
          "Cada entrada es un `FileSystemFileHandle`, así que puedes leerlo, editarlo y guardarlo en su sitio. Solo Chromium de escritorio; la demo simula el lanzamiento y muestra el código.",
        ],
      },
      ch: {
        title: "文件处理",
        tagline: "让你的 PWA 成为打开 .md 的应用。",
        summary: "file_handlers 加 launchQueue.setConsumer() 接收用户打开的文件。",
        body: [
          "桌面 PWA 可以在 manifest 里注册文件类型（`file_handlers`，含 `action` 和 `accept`），系统就会在「打开方式…」里提供它。文件通过 `launchQueue.setConsumer()` 到达。",
          "每一项都是 `FileSystemFileHandle`，所以可以读取、编辑并就地保存。仅桌面 Chromium；演示模拟启动过程并展示 consumer 代码。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "form-associated",
    demo: "formAssociated",
    issueId: "2024-01-11",
    cat: "ui",
    tags: ["ElementInternals", "forms", "custom elements"],
    support: { chrome: S("yes", "77"), safari: S("yes", "16.4"), firefox: S("yes", "93") },
    docs: [
      { label: "MDN · ElementInternals", href: "https://developer.mozilla.org/en-US/docs/Web/API/ElementInternals" },
      { label: "MDN · formAssociated", href: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/attachInternals" },
      { label: "web.dev · More capable form controls", href: "https://web.dev/articles/more-capable-form-controls" },
    ],
    i18n: {
      en: {
        title: "Form-associated custom elements",
        tagline: "A web component that FormData actually sees.",
        summary: "formAssociated and ElementInternals put a custom element inside a real form.",
        body: [
          "By default a custom element is invisible to forms: no value, no validation, no reset. `static formAssociated = true` plus `this.attachInternals()` changes that — `setFormValue()`, `setValidity()` and `checkValidity()` all work.",
          "The demo defines a small rating field and submits it with a native form, so you can see the entry in `FormData` and the browser's own validation.",
        ],
      },
      da: {
        title: "Formular-tilknyttede custom elements",
        tagline: "Et web component, som FormData faktisk ser.",
        summary: "formAssociated og ElementInternals sætter et custom element i en rigtig formular.",
        body: [
          "Et custom element er usynligt for formularer: ingen værdi, ingen validering, ingen reset. `static formAssociated = true` plus `this.attachInternals()` ændrer det — `setFormValue()`, `setValidity()` og `checkValidity()` virker.",
          "Demoen definerer et lille rating-felt og sender det med en native formular, så du ser posten i `FormData` og browserens egen validering.",
        ],
      },
      es: {
        title: "Custom elements asociados a formularios",
        tagline: "Un componente que FormData sí ve.",
        summary: "formAssociated y ElementInternals meten un custom element en un formulario real.",
        body: [
          "Por defecto un custom element es invisible para los formularios: sin valor, sin validación, sin reset. `static formAssociated = true` y `this.attachInternals()` lo cambian: `setFormValue()`, `setValidity()` y `checkValidity()` funcionan.",
          "La demo define un campo de valoración y lo envía con un formulario nativo, para que veas la entrada en `FormData` y la validación del navegador.",
        ],
      },
      ch: {
        title: "表单关联的自定义元素",
        tagline: "FormData 真正能看到的 Web Component。",
        summary: "formAssociated 和 ElementInternals 把自定义元素放进真表单。",
        body: [
          "默认情况下自定义元素对表单不可见：没有值、没有校验、不能重置。`static formAssociated = true` 加 `this.attachInternals()` 改变这一点——`setFormValue()`、`setValidity()` 和 `checkValidity()` 都能用。",
          "演示定义了一个评分字段，用原生表单提交，你能在 `FormData` 里看到它，也能看到浏览器自己的校验提示。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "bottom-sheet",
    demo: "bottomSheet",
    issueId: "2024-05-25",
    cat: "ui",
    tags: ["<dialog>", "bottom sheet", "animation"],
    support: { chrome: S("yes", "37"), safari: S("yes", "15.4"), firefox: S("yes", "98") },
    docs: [
      { label: "MDN · <dialog>", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog" },
      { label: "MDN · @starting-style", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style" },
      { label: "MDN · transition-behavior", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior" },
    ],
    i18n: {
      en: {
        title: "Bottom sheet with <dialog>",
        tagline: "A modal that slides up from the bottom.",
        summary: "showModal(), a bit of CSS and @starting-style — no library.",
        body: [
          "A bottom sheet is a dialog anchored to the bottom edge. `<dialog>` gives you the backdrop, focus trapping, Escape and the top layer; the rest is `margin-block-start: auto`, a max height and a transition.",
          "With `@starting-style` and `transition-behavior: allow-discrete` it animates in and out of `display: none`. The handle is a drag affordance; the dialog stays native.",
        ],
      },
      da: {
        title: "Bottom sheet med <dialog>",
        tagline: "En modal, der glider op fra bunden.",
        summary: "showModal(), lidt CSS og @starting-style — intet bibliotek.",
        body: [
          "En bottom sheet er en dialog forankret i underkanten. `<dialog>` giver baggrundsslør, fokusfælde, Escape og top-layer; resten er `margin-block-start: auto`, en max-højde og en transition.",
          "Med `@starting-style` og `transition-behavior: allow-discrete` animerer den ind og ud af `display: none`. Håndtaget er en træk-affordance; dialogen forbliver native.",
        ],
      },
      es: {
        title: "Bottom sheet con <dialog>",
        tagline: "Un modal que sube desde abajo.",
        summary: "showModal(), un poco de CSS y @starting-style: sin librería.",
        body: [
          "Un bottom sheet es un diálogo anclado al borde inferior. `<dialog>` te da el fondo, la trampa de foco, Escape y la capa superior; el resto es `margin-block-start: auto`, una altura máxima y una transición.",
          "Con `@starting-style` y `transition-behavior: allow-discrete` anima al entrar y salir de `display: none`. El asa es un detalle de arrastre; el diálogo sigue siendo nativo.",
        ],
      },
      ch: {
        title: "用 <dialog> 做底部弹层",
        tagline: "从底部滑上来的模态。",
        summary: "showModal() 加一点 CSS 和 @starting-style——不用库。",
        body: [
          "底部弹层就是锚定在底边的对话框。`<dialog>` 提供遮罩、焦点陷阱、Esc 和顶层；其余只是 `margin-block-start: auto`、最大高度和过渡。",
          "配合 `@starting-style` 和 `transition-behavior: allow-discrete`，它能在 `display: none` 之间动画进出。把手只是拖动提示，对话框仍是原生的。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "details-accordion",
    demo: "detailsAccordion",
    issueId: "2024-06-18",
    cat: "css",
    tags: ["<details>", "::details-content", "interpolate-size"],
    support: { chrome: S("yes", "131"), safari: S("part", "18.4"), firefox: S("no") },
    docs: [
      { label: "MDN · ::details-content", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/::details-content" },
      { label: "MDN · interpolate-size", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size" },
      { label: "MDN · <details name>", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details" },
    ],
    i18n: {
      en: {
        title: "Animated <details> accordion",
        tagline: "A disclosure widget that opens smoothly, in CSS.",
        summary: "::details-content, interpolate-size and allow-discrete make it animatable.",
        body: [
          "`<details>` is the most robust accordion there is: keyboard support, find-in-page, works without JavaScript. What it never had was an opening animation — until `::details-content` became styleable.",
          "With `interpolate-size: allow-keywords` on the root and a transition on `block-size`, the panel slides open. The `name` attribute makes a group behave like an accordion: opening one closes the others.",
        ],
      },
      da: {
        title: "Animeret <details>-accordion",
        tagline: "Et disclosure-element, der åbner blødt — i CSS.",
        summary: "::details-content, interpolate-size og allow-discrete gør det animerbart.",
        body: [
          "`<details>` er den mest robuste accordion: tastatur, find-på-siden og virker uden JavaScript. Det, den aldrig havde, var en åbningsanimation — indtil `::details-content` blev stylebar.",
          "Med `interpolate-size: allow-keywords` på root og en transition på `block-size` glider panelet op. `name`-attributten gør en gruppe til en accordion: åbner du én, lukkes de andre.",
        ],
      },
      es: {
        title: "Acordeón animado con <details>",
        tagline: "Un disclosure que se abre suave, en CSS.",
        summary: "::details-content, interpolate-size y allow-discrete lo hacen animable.",
        body: [
          "`<details>` es el acordeón más robusto: teclado, buscar en la página, funciona sin JavaScript. Lo que nunca tuvo fue animación de apertura, hasta que `::details-content` se pudo estilizar.",
          "Con `interpolate-size: allow-keywords` en la raíz y una transición en `block-size`, el panel se desliza. El atributo `name` hace que abrir uno cierre los demás.",
        ],
      },
      ch: {
        title: "可动画的 <details> 折叠面板",
        tagline: "用 CSS 平滑展开的 disclosure。",
        summary: "::details-content、interpolate-size 和 allow-discrete 让它可动画。",
        body: [
          "`<details>` 是最稳的折叠面板：键盘可用、页内查找、无 JavaScript 也能工作。它一直没有展开动画——直到 `::details-content` 可以写样式。",
          "在根上设 `interpolate-size: allow-keywords`，再给 `block-size` 一个过渡，面板就会滑开。`name` 属性让一组变成手风琴：开一个，其他自动关。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "page-lifecycle",
    demo: "pageLifecycle",
    issueId: "2024-10-18",
    cat: "platform",
    tags: ["bfcache", "freeze", "visibilitychange"],
    support: ALL,
    docs: [
      { label: "web.dev · Page Lifecycle", href: "https://web.dev/articles/page-lifecycle-api" },
      { label: "MDN · Page Lifecycle API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Page_Lifecycle_API" },
      { label: "MDN · Window.pageshow", href: "https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event" },
    ],
    i18n: {
      en: {
        title: "Page lifecycle events",
        tagline: "Know when the browser puts your page on ice.",
        summary: "pageshow, pagehide, freeze and resume — and what bfcache does to them.",
        body: [
          "A page does not simply load and unload. It can be hidden, frozen, put in the back/forward cache and resumed later, sometimes without ever running `unload`. `visibilitychange`, `pageshow`/`pagehide` and `freeze`/`resume` tell you which happened.",
          "Use `event.persisted` to detect a bfcache restore, stop timers on `pagehide`, and never assume `DOMContentLoaded` runs again. The demo logs real events and can simulate a freeze.",
        ],
      },
      da: {
        title: "Sidens livscyklus-events",
        tagline: "Vid, hvornår browseren lægger din side på is.",
        summary: "pageshow, pagehide, freeze og resume — og hvad bfcache gør ved dem.",
        body: [
          "En side loader og aflaster ikke bare. Den kan blive skjult, frosset, lagt i back/forward-cachen og genoptaget senere, nogle gange uden at `unload` nogensinde kører. `visibilitychange`, `pageshow`/`pagehide` og `freeze`/`resume` fortæller, hvad der skete.",
          "Brug `event.persisted` til at opdage en bfcache-genoptagelse, stop timere på `pagehide`, og antag aldrig at `DOMContentLoaded` kører igen. Demoen logger rigtige events og kan simulere en freeze.",
        ],
      },
      es: {
        title: "Eventos del ciclo de vida",
        tagline: "Sabe cuándo el navegador congela tu página.",
        summary: "pageshow, pagehide, freeze y resume, y lo que bfcache hace con ellos.",
        body: [
          "Una página no solo carga y descarga. Puede ocultarse, congelarse, ir al caché de atrás/adelante y reanudarse después, a veces sin ejecutar `unload`. `visibilitychange`, `pageshow`/`pagehide` y `freeze`/`resume` dicen qué pasó.",
          "Usa `event.persisted` para detectar una restauración de bfcache, para los timers en `pagehide` y nunca asumas que `DOMContentLoaded` vuelve a correr. La demo registra eventos reales y simula un freeze.",
        ],
      },
      ch: {
        title: "页面生命周期事件",
        tagline: "知道浏览器什么时候把你的页面冻起来。",
        summary: "pageshow、pagehide、freeze 和 resume——以及 bfcache 对它们的影响。",
        body: [
          "页面不是简单地加载和卸载。它可能被隐藏、冻结、放进前进后退缓存，之后再恢复，有时 `unload` 根本不会执行。`visibilitychange`、`pageshow`/`pagehide` 和 `freeze`/`resume` 会告诉你发生了什么。",
          "用 `event.persisted` 判断 bfcache 恢复，在 `pagehide` 里停掉定时器，并且永远不要假设 `DOMContentLoaded` 会再跑一次。演示会记录真实事件，也能模拟冻结。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "mpa-transitions",
    demo: "mpaTransitions",
    issueId: "2024-06-28",
    cat: "css",
    tags: ["@view-transition", "MPA", "navigation"],
    support: { chrome: S("yes", "126"), safari: S("yes", "18.2"), firefox: S("part") },
    docs: [
      { label: "MDN · @view-transition", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition" },
      { label: "Chrome for Developers · Cross-document", href: "https://developer.chrome.com/blog/view-transitions-update" },
      { label: "web.dev · Multi-page view transitions", href: "https://web.dev/articles/view-transitions" },
    ],
    i18n: {
      en: {
        title: "Cross-document view transitions",
        tagline: "Animate a real page navigation, with three lines of CSS.",
        summary: "@view-transition { navigation: auto } in both documents is all it takes.",
        body: [
          "Same-document transitions need JavaScript; cross-document ones do not. Add `@view-transition { navigation: auto }` to both documents, give matching elements the same `view-transition-name`, and the browser animates across a normal navigation.",
          "Chrome and Safari support it; Firefox is working on it. The demo puts the two documents side by side and shows the CSS both need.",
        ],
      },
      da: {
        title: "View transitions på tværs af dokumenter",
        tagline: "Animer en rigtig sidenavigation med tre linjer CSS.",
        summary: "@view-transition { navigation: auto } i begge dokumenter er nok.",
        body: [
          "Transitions i samme dokument kræver JavaScript; på tværs af dokumenter gør de ikke. Sæt `@view-transition { navigation: auto }` i begge dokumenter, giv matchende elementer samme `view-transition-name`, og browseren animerer over en normal navigation.",
          "Chrome og Safari understøtter det; Firefox arbejder på det. Demoen stiller de to dokumenter side om side og viser CSS'en, begge skal bruge.",
        ],
      },
      es: {
        title: "View transitions entre documentos",
        tagline: "Anima una navegación real con tres líneas de CSS.",
        summary: "@view-transition { navigation: auto } en ambos documentos es todo.",
        body: [
          "Las transiciones en el mismo documento necesitan JavaScript; las de entre documentos no. Añade `@view-transition { navigation: auto }` a ambos, da el mismo `view-transition-name` a los elementos equivalentes y el navegador anima una navegación normal.",
          "Chrome y Safari lo admiten; Firefox trabaja en ello. La demo pone los dos documentos lado a lado y muestra el CSS que ambos necesitan.",
        ],
      },
      ch: {
        title: "跨文档视图过渡",
        tagline: "三行 CSS 让真实页面跳转也有动画。",
        summary: "两个文档里都写 @view-transition { navigation: auto } 就够了。",
        body: [
          "同文档过渡需要 JavaScript；跨文档不需要。在两个文档里都加上 `@view-transition { navigation: auto }`，给对应的元素相同的 `view-transition-name`，浏览器就会在普通导航上做动画。",
          "Chrome 和 Safari 支持，Firefox 在做。演示把两个文档并排放，展示双方都需要的 CSS。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "splash-screens",
    demo: "splash",
    issueId: "2025-06-26",
    cat: "platform",
    tags: ["iOS", "splash", "manifest"],
    support: { platform: "iOS · link" },
    docs: [
      { label: "Apple · Configuring web applications", href: "https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html" },
      { label: "web.dev · Splash screens", href: "https://web.dev/articles/splash-screen" },
      { label: "Modern Web Weekly #57", href: "https://modernwebweekly.substack.com/p/modern-web-weekly-57" },
    ],
    i18n: {
      en: {
        title: "iOS splash screens",
        tagline: "Stop the white flash before your PWA boots.",
        summary: "Generate apple-touch-startup-image links for every iPhone and iPad size.",
        body: [
          "On iOS the startup image is not in the manifest: you add a `<link rel=\"apple-touch-startup-image\">` per device size, with a media query matching its resolution. Miss one and that device flashes white.",
          "The demo generates the full set from a colour, a name and an icon, and previews the boot screen. Match your app's first paint and the transition disappears.",
        ],
      },
      da: {
        title: "iOS-splashskærme",
        tagline: "Slut med det hvide blink, før din PWA starter.",
        summary: "Generér apple-touch-startup-image-links til hver iPhone- og iPad-størrelse.",
        body: [
          "På iOS ligger startbilledet ikke i manifestet: du tilføjer et `<link rel=\"apple-touch-startup-image\">` pr. enhedsstørrelse med et media query, der matcher opløsningen. Mangler ét, blinker den enhed hvidt.",
          "Demoen genererer hele sættet ud fra en farve, et navn og et ikon og viser boot-skærmen. Matcher du appens første paint, forsvinder overgangen.",
        ],
      },
      es: {
        title: "Pantallas de inicio en iOS",
        tagline: "Adiós al destello blanco antes de arrancar.",
        summary: "Genera enlaces apple-touch-startup-image para cada tamaño de iPhone y iPad.",
        body: [
          "En iOS la imagen de inicio no va en el manifest: añades un `<link rel=\"apple-touch-startup-image\">` por tamaño de dispositivo, con una media query que case con su resolución. Si falta uno, ese dispositivo parpadea en blanco.",
          "La demo genera el juego completo desde un color, un nombre y un icono, y previsualiza la pantalla de arranque. Si coincide con el primer pintado, la transición desaparece.",
        ],
      },
      ch: {
        title: "iOS 启动图",
        tagline: "别让 PWA 启动前闪一下白屏。",
        summary: "为每种 iPhone 和 iPad 尺寸生成 apple-touch-startup-image 链接。",
        body: [
          "在 iOS 上启动图不在 manifest 里：你要为每种设备尺寸加一个 `<link rel=\"apple-touch-startup-image\">`，配上对应分辨率的 media query。漏掉一个，那台设备就会白闪。",
          "演示用颜色、名称和图标生成整套链接，并预览启动画面。让它和应用首屏一致，过渡就消失了。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "anchor-positioning",
    demo: "anchorPositioning",
    issueId: "2025-03-10",
    cat: "css",
    tags: ["position-area", "position-anchor", "tooltip"],
    support: { chrome: S("yes", "125"), safari: S("yes", "26"), firefox: S("yes", "147") },
    docs: [
      { label: "MDN · CSS anchor positioning", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning" },
      { label: "MDN · position-area", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/position-area" },
      { label: "MDN · position-try-fallbacks", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/position-try-fallbacks" },
    ],
    i18n: {
      en: {
        title: "Anchor positioning",
        tagline: "Glue an element to another one, in CSS.",
        summary: "anchor-name, position-anchor and position-area place a tooltip without JavaScript.",
        body: [
          "`anchor-name: --buy` names an element, `position-anchor: --buy` makes another one follow it, and `position-area: top center` puts a tooltip above it. Add `position-try-fallbacks` and it flips when there is no room.",
          "No measuring, no scroll listeners, no resize observers. Chromium shipped it first, Safari 26 and Firefox 147 followed; the demo falls back to scripted positioning where it is missing.",
        ],
      },
      da: {
        title: "Anchor positioning",
        tagline: "Lim et element fast til et andet — i CSS.",
        summary: "anchor-name, position-anchor og position-area placerer en tooltip uden JavaScript.",
        body: [
          "`anchor-name: --buy` giver et element et navn, `position-anchor: --buy` får et andet til at følge det, og `position-area: top center` lægger en tooltip over det. Tilføj `position-try-fallbacks`, og den vender, når der ikke er plads.",
          "Ingen målinger, scroll-lyttere eller resize observers. Chromium kom først, Safari 26 og Firefox 147 følger efter; demoen falder tilbage til scriptet placering, hvor det mangler.",
        ],
      },
      es: {
        title: "Posicionamiento por ancla",
        tagline: "Pega un elemento a otro, en CSS.",
        summary: "anchor-name, position-anchor y position-area colocan un tooltip sin JavaScript.",
        body: [
          "`anchor-name: --buy` nombra un elemento, `position-anchor: --buy` hace que otro lo siga y `position-area: top center` pone un tooltip encima. Con `position-try-fallbacks` se voltea cuando no hay sitio.",
          "Sin mediciones, ni listeners de scroll, ni resize observers. Chromium llegó primero, Safari 26 y Firefox 147 después; la demo cae a posicionamiento por script donde falta.",
        ],
      },
      ch: {
        title: "锚点定位",
        tagline: "用 CSS 把一个元素粘在另一个元素上。",
        summary: "anchor-name、position-anchor 和 position-area 不用 JavaScript 就能放 tooltip。",
        body: [
          "`anchor-name: --buy` 给元素起名，`position-anchor: --buy` 让另一个元素跟随它，`position-area: top center` 把 tooltip 放在上方。加上 `position-try-fallbacks`，空间不够时会自动翻转。",
          "不用测量、不用滚动监听、不用 ResizeObserver。Chromium 先支持，Safari 26 和 Firefox 147 跟上；不支持的浏览器里演示会退回脚本定位。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "element-capture",
    demo: "elementCapture",
    issueId: "2024-12-06",
    cat: "device",
    tags: ["screen capture", "restrictTo", "Element Capture"],
    support: { chrome: S("yes", "132"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Element Capture", href: "https://developer.mozilla.org/en-US/docs/Web/API/Element_Capture_API" },
      { label: "MDN · restrictTo()", href: "https://developer.mozilla.org/en-US/docs/Web/API/BrowserCaptureMediaStreamTrack/restrictTo" },
      { label: "MDN · getDisplayMedia()", href: "https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getDisplayMedia" },
    ],
    i18n: {
      en: {
        title: "Element Capture",
        tagline: "Share one element, not your whole screen.",
        summary: "restrictTo() crops a screen capture to a single element.",
        body: [
          "`getDisplayMedia()` shares a screen or a window. Element Capture lets the page crop that stream to one HTML element: call `track.restrictTo(element)` and the receiver sees only that element.",
          "It is built for demos, dashboards and embedded players — no window chrome, no other tabs. Chromium only, and the user still picks the surface first.",
        ],
      },
      da: {
        title: "Element Capture",
        tagline: "Del ét element, ikke hele skærmen.",
        summary: "restrictTo() beskærer en skærmdeling til et enkelt element.",
        body: [
          "`getDisplayMedia()` deler en skærm eller et vindue. Element Capture lader siden beskære streamet til ét HTML-element: kald `track.restrictTo(element)`, og modtageren ser kun det element.",
          "Det er lavet til demoer, dashboards og indlejrede afspillere — ingen vinduesrammer, ingen andre faner. Kun Chromium, og brugeren vælger stadig fladen først.",
        ],
      },
      es: {
        title: "Element Capture",
        tagline: "Comparte un elemento, no toda la pantalla.",
        summary: "restrictTo() recorta una captura de pantalla a un solo elemento.",
        body: [
          "`getDisplayMedia()` comparte una pantalla o una ventana. Element Capture permite recortar ese stream a un elemento HTML: llama a `track.restrictTo(element)` y el receptor solo ve ese elemento.",
          "Está pensado para demos, paneles y reproductores incrustados: sin marco de ventana ni otras pestañas. Solo Chromium, y el usuario sigue eligiendo la superficie primero.",
        ],
      },
      ch: {
        title: "元素捕获",
        tagline: "只共享一个元素，而不是整个屏幕。",
        summary: "restrictTo() 把屏幕捕获裁到单个元素。",
        body: [
          "`getDisplayMedia()` 共享屏幕或窗口。Element Capture 让页面把这条流裁到一个 HTML 元素：调用 `track.restrictTo(element)`，接收方就只看得到那个元素。",
          "适合演示、仪表盘和嵌入式播放器——没有窗口边框，也没有其他标签页。仅 Chromium，而且用户仍需先选择共享表面。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "declarative-shadow-dom",
    demo: "declarativeShadowDom",
    issueId: "2024-11-06",
    cat: "ui",
    tags: ["shadow DOM", "SSR", "template"],
    support: ALL,
    docs: [
      { label: "MDN · shadowrootmode", href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template#shadowrootmode" },
      { label: "web.dev · Declarative Shadow DOM", href: "https://web.dev/articles/declarative-shadow-dom" },
      { label: "MDN · Using shadow DOM", href: "https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_shadow_DOM" },
    ],
    i18n: {
      en: {
        title: "Declarative Shadow DOM",
        tagline: "A web component that is already rendered before JS.",
        summary: "template shadowrootmode attaches a shadow root during parsing.",
        body: [
          "`<template shadowrootmode=\"open\">` inside a custom element gives it a shadow root while the HTML is parsed — no `attachShadow()` call, no flash of unstyled content, no JavaScript needed to show it.",
          "That makes server rendering of web components practical: the markup arrives with styles and slots in place, and hydration only attaches behaviour. Chrome, Safari and Firefox all support it.",
        ],
      },
      da: {
        title: "Declarative Shadow DOM",
        tagline: "Et web component, der allerede er renderet før JS.",
        summary: "template shadowrootmode knytter en shadow root under parsing.",
        body: [
          "`<template shadowrootmode=\"open\">` inde i et custom element giver det en shadow root, mens HTML'en parses — intet `attachShadow()`-kald, intet flash af ustylet indhold og ingen JavaScript for at vise det.",
          "Det gør server-rendering af web components praktisk: markupen ankommer med styles og slots på plads, og hydration knytter kun adfærd. Chrome, Safari og Firefox understøtter det.",
        ],
      },
      es: {
        title: "Declarative Shadow DOM",
        tagline: "Un componente ya renderizado antes de JavaScript.",
        summary: "template shadowrootmode crea un shadow root durante el parseo.",
        body: [
          "`<template shadowrootmode=\"open\">` dentro de un custom element le da un shadow root mientras se parsea el HTML: sin `attachShadow()`, sin flash de contenido sin estilos y sin JavaScript para mostrarlo.",
          "Eso hace práctico el renderizado en servidor de componentes: el marcado llega con estilos y slots, y la hidratación solo añade comportamiento. Chrome, Safari y Firefox lo admiten.",
        ],
      },
      ch: {
        title: "声明式 Shadow DOM",
        tagline: "在 JS 之前就已经渲染好的组件。",
        summary: "template shadowrootmode 在解析时就挂上 shadow root。",
        body: [
          "在自定义元素里放 `<template shadowrootmode=\"open\">`，浏览器解析 HTML 时就会创建 shadow root——不用 `attachShadow()`，不会闪无样式内容，也不靠 JavaScript 才显示。",
          "这让 Web Component 的服务端渲染变得实用：标记带着样式和 slot 一起到达，水合只负责行为。Chrome、Safari 和 Firefox 都支持。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "captured-surface-control",
    demo: "capturedSurface",
    issueId: "2024-07-09",
    cat: "device",
    tags: ["screen share", "CaptureController", "zoom"],
    support: { chrome: S("yes", "127"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · CaptureController", href: "https://developer.mozilla.org/en-US/docs/Web/API/CaptureController" },
      { label: "MDN · forwardWheel()", href: "https://developer.mozilla.org/en-US/docs/Web/API/CaptureController/forwardWheel" },
      { label: "Chrome · Captured Surface Control", href: "https://developer.chrome.com/docs/web-platform/captured-surface-control" },
    ],
    i18n: {
      en: {
        title: "Captured Surface Control",
        tagline: "Scroll and zoom the thing you are sharing.",
        summary: "CaptureController lets the capturing page drive the shared surface.",
        body: [
          "When you share a slide deck, the people watching cannot scroll it. Captured Surface Control changes that: `CaptureController` exposes `forwardWheel()`, `increaseZoomLevel()` and friends, so the call UI can drive the shared tab.",
          "The receiver keeps control of their own screen; only the captured surface moves. Chromium only, and it needs a real `getDisplayMedia()` session, so the demo also simulates it.",
        ],
      },
      da: {
        title: "Captured Surface Control",
        tagline: "Scroll og zoom på det, du deler.",
        summary: "CaptureController lader den delende side styre den delte flade.",
        body: [
          "Når du deler et slide deck, kan dem der kigger med, ikke scrolle i det. Captured Surface Control ændrer det: `CaptureController` giver `forwardWheel()`, `increaseZoomLevel()` og venner, så møde-UI'et kan styre den delte fane.",
          "Modtageren beholder kontrollen over sin egen skærm; kun den delte flade flytter sig. Kun Chromium, og det kræver en rigtig `getDisplayMedia()`-session, så demoen simulerer også.",
        ],
      },
      es: {
        title: "Captured Surface Control",
        tagline: "Desplaza y amplía lo que estás compartiendo.",
        summary: "CaptureController permite que la página que comparte controle la superficie.",
        body: [
          "Cuando compartes una presentación, quien la ve no puede desplazarla. Captured Surface Control lo cambia: `CaptureController` expone `forwardWheel()`, `increaseZoomLevel()` y compañía, así la interfaz de la llamada mueve la pestaña compartida.",
          "El receptor mantiene el control de su pantalla; solo se mueve la superficie capturada. Solo Chromium, y necesita una sesión real de `getDisplayMedia()`, así que la demo también simula.",
        ],
      },
      ch: {
        title: "捕获表面控制",
        tagline: "滚动和缩放你正在共享的内容。",
        summary: "CaptureController 让共享方控制被捕获的表面。",
        body: [
          "共享幻灯片时，观看者没法滚动它。Captured Surface Control 改变这一点：`CaptureController` 提供 `forwardWheel()`、`increaseZoomLevel()` 等，通话界面就能驱动被共享的标签页。",
          "接收方仍然掌控自己的屏幕，动的只有被捕获的表面。仅 Chromium，而且需要真实的 `getDisplayMedia()` 会话，所以演示也提供模拟。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "view-transition-pseudo",
    demo: "viewTransitionPseudo",
    issueId: "2024-02-01",
    cat: "css",
    tags: ["view transitions", "pseudo-elements", "auto"],
    support: { chrome: S("yes", "111"), safari: S("yes", "18"), firefox: S("no") },
    docs: [
      { label: "MDN · View transition pseudo-elements", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/::view-transition" },
      { label: "MDN · view-transition-name", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/view-transition-name" },
      { label: "Chrome · View Transitions", href: "https://developer.chrome.com/docs/web-platform/view-transitions" },
    ],
    i18n: {
      en: {
        title: "The view transition pseudo tree",
        tagline: "Style the old, the new and the group between them.",
        summary: "::view-transition-group, -old and -new are what you actually animate.",
        body: [
          "A view transition builds a pseudo-element tree: `::view-transition` wraps a `group` per named element, and each group holds an `old` and a `new` image. Styling those pseudo-elements is how you change the animation.",
          "With `view-transition-name: auto`, list items get a name from their position, so a reorder animates without any JavaScript bookkeeping. The demo reshuffles the list and shows the tree that appears.",
        ],
      },
      da: {
        title: "View transition-pseudo-træet",
        tagline: "Style det gamle, det nye og gruppen imellem.",
        summary: "::view-transition-group, -old og -new er det, du reelt animerer.",
        body: [
          "En view transition bygger et pseudo-element-træ: `::view-transition` omslutter en `group` pr. navngivet element, og hver gruppe holder et `old` og et `new` billede. Det er dem, du styler for at ændre animationen.",
          "Med `view-transition-name: auto` får listeelementer et navn ud fra deres position, så en omrokering animerer uden JavaScript-bogholderi. Demoen blander listen og viser træet.",
        ],
      },
      es: {
        title: "El árbol de pseudo-elementos",
        tagline: "Estiliza el viejo, el nuevo y el grupo entre ellos.",
        summary: "::view-transition-group, -old y -new son lo que realmente animas.",
        body: [
          "Una view transition construye un árbol de pseudo-elementos: `::view-transition` envuelve un `group` por elemento con nombre, y cada grupo contiene una imagen `old` y otra `new`. Estilizar esos pseudo-elementos es lo que cambia la animación.",
          "Con `view-transition-name: auto`, los elementos de una lista toman su nombre de la posición, así una reordenación anima sin contabilidad en JavaScript. La demo mezcla la lista y muestra el árbol.",
        ],
      },
      ch: {
        title: "视图过渡的伪元素树",
        tagline: "给旧状态、新状态和它们之间的组写样式。",
        summary: "::view-transition-group、-old 和 -new 才是真正动画的东西。",
        body: [
          "一次视图过渡会建一棵伪元素树：`::view-transition` 包住每个命名元素的 `group`，每个组里有一张 `old` 和一张 `new` 快照。改动画就是给这些伪元素写样式。",
          "用 `view-transition-name: auto`，列表项按位置自动命名，重排不用任何 JavaScript 记账。演示会打乱列表，并展示出现的树。",
        ],
      },
    },
  },
  /* ---------------------------------------------------------------------- */
  {
    id: "scroll-driven-animations",
    demo: "scrollDriven",
    issueId: "2023-12-22",
    cat: "css",
    tags: ["animation-timeline", "scroll()", "view()"],
    support: { chrome: S("yes", "115"), safari: S("part", "26"), firefox: S("no") },
    docs: [
      { label: "MDN · animation-timeline", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline" },
      { label: "MDN · scroll()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/scroll" },
      { label: "MDN · view()", href: "https://developer.mozilla.org/en-US/docs/Web/CSS/view" },
    ],
    i18n: {
      en: {
        title: "Scroll-driven animations",
        tagline: "Progress tied to the scrollbar, without a scroll listener.",
        summary: "animation-timeline: scroll() and view() drive keyframes from scroll position.",
        body: [
          "`animation-timeline: scroll()` ties a keyframe animation to a scroller's progress, and `view()` ties it to an element crossing the viewport. The browser runs it off the main thread, so it stays smooth.",
          "Progress bars, reveals and parallax become declarative. Chromium shipped it first, Safari 26 supports scroll timelines, and the demo falls back to a scroll listener when needed.",
        ],
      },
      da: {
        title: "Scroll-drevne animationer",
        tagline: "Fremdrift bundet til scrollbaren, uden en scroll-lytter.",
        summary: "animation-timeline: scroll() og view() driver keyframes fra scrollpositionen.",
        body: [
          "`animation-timeline: scroll()` binder en keyframe-animation til en scrollers fremdrift, og `view()` binder den til et element, der krydser viewporten. Browseren kører den uden om main thread, så den bliver glat.",
          "Fremdriftsbjælker, reveals og parallax bliver deklarative. Chromium kom først, Safari 26 understøtter scroll-timelines, og demoen falder tilbage til en scroll-lytter.",
        ],
      },
      es: {
        title: "Animaciones ligadas al scroll",
        tagline: "Progreso atado a la barra, sin listener de scroll.",
        summary: "animation-timeline: scroll() y view() mueven keyframes según el scroll.",
        body: [
          "`animation-timeline: scroll()` ata una animación al progreso de un scroller, y `view()` a un elemento que cruza el viewport. El navegador la ejecuta fuera del hilo principal, así que se mantiene fluida.",
          "Barras de progreso, reveals y parallax se vuelven declarativos. Chromium llegó primero, Safari 26 admite scroll timelines, y la demo cae a un listener de scroll cuando hace falta.",
        ],
      },
      ch: {
        title: "滚动驱动动画",
        tagline: "进度绑定到滚动条，不用滚动监听。",
        summary: "animation-timeline: scroll() 和 view() 用滚动位置驱动关键帧。",
        body: [
          "`animation-timeline: scroll()` 把关键帧动画绑到滚动容器的进度，`view()` 则绑到元素穿过视口的过程。浏览器在主线程之外运行它，所以很顺滑。",
          "进度条、渐显和视差都变成声明式的。Chromium 先支持，Safari 26 支持滚动时间线，演示在不支持时会退回滚动监听。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "speculation-rules",
    demo: "speculationRules",
    issueId: "2025-04-18",
    cat: "perf",
    tags: ["prerender", "prefetch", "JSON"],
    support: { chrome: S("yes", "109"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Speculation Rules API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API" },
      { label: "web.dev · Prerender pages", href: "https://web.dev/articles/prerender-pages" },
      { label: "Chrome · Speculation Rules", href: "https://developer.chrome.com/docs/web-platform/prerender-pages" },
    ],
    i18n: {
      en: {
        title: "Speculation Rules",
        tagline: "Prefetch and prerender the page the user is about to open.",
        summary: "A JSON script tells the browser which links to prepare.",
        body: [
          "`<script type=\"speculationrules\">` takes JSON with `prefetch` and `prerender` rules. The browser prepares matching links in the background, so the next navigation can be instant.",
          "`eagerness` controls the trade-off: `conservative` waits for a hover, `moderate` for a pointer down, `eager` starts immediately. Chromium supports it; Safari and Firefox are still discussing.",
        ],
      },
      da: {
        title: "Speculation Rules",
        tagline: "Forudhent og prærender den side, brugeren er på vej til.",
        summary: "Et JSON-script fortæller browseren, hvilke links der skal forberedes.",
        body: [
          "`<script type=\"speculationrules\">` tager JSON med `prefetch`- og `prerender`-regler. Browseren forbereder matchende links i baggrunden, så næste navigation kan være øjeblikkelig.",
          "`eagerness` styrer afvejningen: `conservative` venter på et hover, `moderate` på et klik, `eager` starter med det samme. Chromium understøtter det; Safari og Firefox drøfter det stadig.",
        ],
      },
      es: {
        title: "Speculation Rules",
        tagline: "Prefetch y prerender la página que el usuario abrirá.",
        summary: "Un script JSON dice al navegador qué enlaces preparar.",
        body: [
          "`<script type=\"speculationrules\">` recibe JSON con reglas `prefetch` y `prerender`. El navegador prepara los enlaces que coinciden en segundo plano, así la siguiente navegación puede ser instantánea.",
          "`eagerness` controla el equilibrio: `conservative` espera un hover, `moderate` a un pointer down, `eager` empieza ya. Chromium lo admite; Safari y Firefox siguen discutiéndolo.",
        ],
      },
      ch: {
        title: "推测规则",
        tagline: "预取并预渲染用户即将打开的页面。",
        summary: "一段 JSON 脚本告诉浏览器准备哪些链接。",
        body: [
          "`<script type=\"speculationrules\">` 接收带 `prefetch` 和 `prerender` 规则的 JSON。浏览器在后台准备匹配的链接，下一次导航就可以是瞬时的。",
          "`eagerness` 控制取舍：`conservative` 等悬停，`moderate` 等按下，`eager` 立刻开始。Chromium 支持；Safari 和 Firefox 还在讨论。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "web-share",
    demo: "webShare",
    issueId: "2024-10-08",
    cat: "device",
    tags: ["navigator.share", "share sheet", "files"],
    support: { chrome: S("part"), safari: S("yes", "12.1"), firefox: S("part") },
    docs: [
      { label: "MDN · Navigator.share()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share" },
      { label: "MDN · Navigator.canShare()", href: "https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare" },
      { label: "web.dev · Web Share API", href: "https://web.dev/articles/web-share" },
    ],
    i18n: {
      en: {
        title: "Web Share",
        tagline: "The native share sheet, from a web page.",
        summary: "navigator.share() hands a title, text, URL or files to the OS.",
        body: [
          "`navigator.share({ title, text, url })` opens the platform share sheet. `canShare()` tells you whether a payload is allowed — files in particular need a feature check before you build the UI.",
          "It must run from a user gesture and can reject when the user cancels. Desktop Chrome and Safari support it; Firefox exposes it only on some platforms.",
        ],
      },
      da: {
        title: "Web Share",
        tagline: "Den native delingsmenu, fra en webside.",
        summary: "navigator.share() giver titel, tekst, URL eller filer til styresystemet.",
        body: [
          "`navigator.share({ title, text, url })` åbner platformens delingsmenu. `canShare()` fortæller, om en payload er tilladt — især filer kræver et feature-tjek, før du bygger UI'et.",
          "Det skal kaldes fra et brugerklik og kan afvises, hvis brugeren fortryder. Desktop-Chrome og Safari understøtter det; Firefox kun på nogle platforme.",
        ],
      },
      es: {
        title: "Web Share",
        tagline: "La hoja de compartir del sistema, desde una web.",
        summary: "navigator.share() entrega título, texto, URL o archivos al sistema.",
        body: [
          "`navigator.share({ title, text, url })` abre la hoja de compartir de la plataforma. `canShare()` dice si un payload está permitido; los archivos, en particular, necesitan comprobación antes de montar la UI.",
          "Debe ejecutarse desde un gesto y puede rechazarse si el usuario cancela. Chrome de escritorio y Safari lo admiten; Firefox solo en algunas plataformas.",
        ],
      },
      ch: {
        title: "Web Share",
        tagline: "网页里调起系统分享面板。",
        summary: "navigator.share() 把标题、文本、URL 或文件交给系统。",
        body: [
          "`navigator.share({ title, text, url })` 打开平台的分享面板。`canShare()` 告诉你某种负载是否允许——尤其是文件，做界面之前要先检测。",
          "必须由用户手势触发，用户取消时会 reject。桌面 Chrome 和 Safari 支持；Firefox 只在部分平台提供。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "contact-picker",
    demo: "contactPicker",
    issueId: "2024-11-28",
    cat: "device",
    tags: ["contacts", "picker", "Android"],
    support: { chrome: S("yes", "80"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · Contact Picker API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Contact_Picker_API" },
      { label: "MDN · ContactsManager", href: "https://developer.mozilla.org/en-US/docs/Web/API/ContactsManager" },
      { label: "web.dev · Contact Picker", href: "https://web.dev/articles/contact-picker" },
    ],
    i18n: {
      en: {
        title: "Contact Picker",
        tagline: "Let the user pick a contact, not hand over the address book.",
        summary: "navigator.contacts.select() returns only the fields the user chose.",
        body: [
          "`navigator.contacts.select(['name', 'tel'], { multiple: true })` opens the system picker and returns just the selected contacts, with only the requested fields populated.",
          "There is no permission prompt and no access to the rest of the address book. Android Chrome supports it; the demo falls back to a simulated picker elsewhere.",
        ],
      },
      da: {
        title: "Contact Picker",
        tagline: "Lad brugeren vælge en kontakt — ikke aflevere adressebogen.",
        summary: "navigator.contacts.select() returnerer kun de felter, brugeren valgte.",
        body: [
          "`navigator.contacts.select(['name', 'tel'], { multiple: true })` åbner systemets kontaktvælger og returnerer kun de valgte kontakter, med kun de ønskede felter udfyldt.",
          "Der er ingen tilladelsesprompt, og ingen adgang til resten af adressebogen. Android-Chrome understøtter det; demoen falder tilbage til en simuleret vælger.",
        ],
      },
      es: {
        title: "Contact Picker",
        tagline: "Que el usuario elija un contacto, no entregue la agenda.",
        summary: "navigator.contacts.select() devuelve solo los campos elegidos.",
        body: [
          "`navigator.contacts.select(['name', 'tel'], { multiple: true })` abre el selector del sistema y devuelve solo los contactos elegidos, con solo los campos solicitados.",
          "No hay prompt de permiso ni acceso al resto de la agenda. Chrome en Android lo admite; la demo cae a un selector simulado en otros sitios.",
        ],
      },
      ch: {
        title: "联系人选择器",
        tagline: "让用户挑一个联系人，而不是交出整个通讯录。",
        summary: "navigator.contacts.select() 只返回用户选中的字段。",
        body: [
          "`navigator.contacts.select(['name', 'tel'], { multiple: true })` 打开系统选择器，只返回选中的联系人，而且只有请求的字段有值。",
          "没有权限弹窗，也拿不到通讯录的其余部分。Android Chrome 支持；其他平台演示会退回模拟选择器。",
        ],
      },
    },
  },

  /* ---------------------------------------------------------------------- */
  {
    id: "background-sync",
    demo: "backgroundSync",
    issueId: "2023-09-14",
    cat: "pwa",
    tags: ["offline", "SyncManager", "queue"],
    support: { chrome: S("yes", "49"), safari: S("no"), firefox: S("no") },
    docs: [
      { label: "MDN · SyncManager", href: "https://developer.mozilla.org/en-US/docs/Web/API/SyncManager" },
      { label: "MDN · Background Synchronization API", href: "https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API" },
      { label: "web.dev · Background Sync", href: "https://web.dev/articles/periodic-background-sync" },
    ],
    i18n: {
      en: {
        title: "Background Sync",
        tagline: "Finish the request after the connection comes back.",
        summary: "sync.register() wakes the service worker when the network returns.",
        body: [
          "When a POST fails offline, `registration.sync.register('outbox')` tells the browser to fire a `sync` event once connectivity is back. The service worker can then replay the queued requests.",
          "The queue lives in IndexedDB; the sync tag is only a wake-up call. Chromium supports it, Safari and Firefox do not, so keep a foreground retry as well.",
        ],
      },
      da: {
        title: "Background Sync",
        tagline: "Færdiggør requesten, når forbindelsen er tilbage.",
        summary: "sync.register() vækker service workeren, når netværket vender tilbage.",
        body: [
          "Når et POST fejler offline, fortæller `registration.sync.register('outbox')` browseren, at den skal fyre et `sync`-event, når forbindelsen er tilbage. Service workeren kan så afspille køen.",
          "Køen ligger i IndexedDB; sync-tagget er kun et vækkeur. Chromium understøtter det, Safari og Firefox gør ikke, så behold altid et retry i forgrunden.",
        ],
      },
      es: {
        title: "Background Sync",
        tagline: "Termina la petición cuando vuelve la conexión.",
        summary: "sync.register() despierta al service worker cuando vuelve la red.",
        body: [
          "Cuando un POST falla sin conexión, `registration.sync.register('outbox')` le dice al navegador que lance un evento `sync` al volver la conectividad. El service worker puede entonces reproducir la cola.",
          "La cola vive en IndexedDB; el tag de sync solo es un despertador. Chromium lo admite, Safari y Firefox no, así que mantén también un reintento en primer plano.",
        ],
      },
      ch: {
        title: "后台同步",
        tagline: "网络恢复后，把请求做完。",
        summary: "sync.register() 在网络回来时唤醒 service worker。",
        body: [
          "离线时 POST 失败，`registration.sync.register('outbox')` 告诉浏览器在恢复连接后触发 `sync` 事件。service worker 就能重放队列。",
          "队列存在 IndexedDB 里，sync 标签只是闹钟。Chromium 支持，Safari 和 Firefox 不支持，所以前台重试也要保留。",
        ],
      },
    },
  },
];

export const CATEGORIES = ["share", "css", "device", "ui", "pwa", "stream", "perf", "platform"];

export const featureById = (id) => FEATURES.find((f) => f.id === id);
export const issueById = (id) => ISSUES.find((i) => i.id === id);

export function textFor(feature, lang) {
  return feature.i18n[lang] || feature.i18n.en;
}

export function featuresByIssue(id) {
  return FEATURES.filter((f) => f.issueId === id || f.moreIssueIds?.includes(id));
}

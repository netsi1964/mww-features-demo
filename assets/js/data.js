/* ==========================================================================
   Content: the last eight issues of Modern Web Weekly (#78 → #84), plus the
   Aug 20 issue, turned into twelve features.
   Every feature carries its own Danish, English, Spanish and Chinese copy.
   ========================================================================== */

const S = (state = "no", v = "") => ({ state, v });
const ALL = { chrome: S("yes"), safari: S("yes"), firefox: S("yes") };

export const ISSUES = [
  {
    n: 84,
    date: "2026-11-11",
    title: "Sharing Data Beyond The Web With The Data Transfer API",
    url: "https://modernwebweekly.substack.com/p/sharing-data-beyond-the-web-with",
  },
  {
    n: 83,
    date: "2026-11-04",
    title: "On-Device Speech Recognition In PWAs",
    url: "https://modernwebweekly.substack.com/p/on-device-speech-recognition-in-pwas",
  },
  {
    n: 82,
    date: "2026-10-22",
    title: "How To Fix All Your PWA Issues Once And For All",
    url: "https://modernwebweekly.substack.com/p/how-to-fix-all-your-pwa-issues-once",
  },
  {
    n: 81,
    date: "2026-10-14",
    title: "How The <geolocation> Element Solves A Permissions Headache",
    url: "https://modernwebweekly.substack.com/p/how-the-geolocation-element-solves",
  },
  {
    n: 80,
    date: "2026-09-30",
    title: "So, What's Up With The iOS27 Blur?",
    url: "https://modernwebweekly.substack.com/p/so-whats-up-with-the-ios27-blur",
  },
  {
    n: 79,
    date: "2026-09-10",
    title: "When Users Are Reluctant To Install Your PWA",
    url: "https://modernwebweekly.substack.com/p/when-users-are-reluctant-to-install",
  },
  {
    n: 78,
    date: "2026-09-03",
    title: "What Makes A PWA Installable?",
    url: "https://modernwebweekly.substack.com/p/what-makes-a-pwa-installable",
  },
  {
    n: 77,
    date: "2026-08-20",
    title: "When Push Notifications Don't Show Up On Your Samsung Phone",
    url: "https://modernwebweekly.substack.com/p/when-push-notifications-dont-show",
  },
];

export const FEATURES = [
  /* ---------------------------------------------------------------------- */
  {
    id: "data-transfer",
    demo: "dataTransfer",
    issue: 84,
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
    issue: 84,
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
    issue: 83,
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
    issue: 83,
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
    issue: 81,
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
    issue: 81,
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
    issue: 82,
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
    issue: 78,
    moreIssues: [79, 81],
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
    issue: 80,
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
    issue: 78,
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
    issue: 78,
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
    issue: 80,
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
];

export const CATEGORIES = ["share", "css", "device", "pwa", "stream", "platform"];

export const featureById = (id) => FEATURES.find((f) => f.id === id);
export const issueByNumber = (n) => ISSUES.find((i) => i.n === n);

export function textFor(feature, lang) {
  return feature.i18n[lang] || feature.i18n.en;
}

export function featuresByIssue(n) {
  return FEATURES.filter((f) => f.issue === n || f.moreIssues?.includes(n));
}

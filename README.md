# Feature Lab

Et interaktivt laboratorium bygget på de sidste otte udgaver af
[Modern Web Weekly](https://modernwebweekly.substack.com/archive) (#77 → #84).

Tolv features, fire sprog, ingen frameworks, intet build.

**Live:** https://netsi1964.github.io/mww-features-demo/
**Papir:** https://netsi1964.github.io/mww-features-demo/?theme=light

## GitHub Pages

Siden ligger på branch `main` i roden af repoet, med en tom `.nojekyll` så
GitHub serverer filerne råt. Ingen build-step i CI — det, du ser lokalt, er det,
der deployes.

```
Settings → Pages → Deploy from a branch → main / (root)
```

Alle stier er relative, så den virker uden ændringer på et project site
(`/mww-features-demo/`) såvel som lokalt.

## Kør det

```bash
python3 serve.py          # http://localhost:4173
python3 serve.py 8080     # vælg en anden port
```

`serve.py` sender `Cache-Control: no-store`, så du kan redigere en fil og bare
genindlæse. Alt er statiske filer — der er intet at installere og intet at bygge.

> ES-moduler og den fælles shadow-stylesheet hentes ved kørsel, så siden skal
> serveres over HTTP. `file://` virker ikke.

## Hvad er der i den?

| # | Feature | Udgave | Demo |
|---|---------|--------|------|
| 01 | Data Transfer API | #84 | Træk en tabel ud med valgte MIME-typer, slip den tilbage, inspicér items |
| 02 | Persistent storage | #84 | `persist()`, `persisted()`, `estimate()` — skriv rigtige megabyte til cachen |
| 03 | On-device speech recognition | #83 | Sprogpakker, `quality`, `processLocally`, live transskription |
| 04 | Out-of-order streaming HTML | #83 | `<?marker>` + `<template for>` patcher en sideskald i valgfri rækkefølge |
| 05 | `<geolocation>`-elementet | #81 | `watch`, `accuracymode`, `autolocate`, `displaymode`, `isValid` |
| 06 | Notification `navigate` | #81 | Komponér en notifikation og se hvem der håndterer klikket |
| 07 | Service worker-livscyklus | #82 | Deploy v2, åbn/luk klienter, se `skipWaiting()` brække ting |
| 08 | Installerbarhed | #78 (+#79, #81) | Byg en manifest mod de rigtige kriterier og se dialogen reagere |
| 09 | iOS 27-blur i statuslinjen | #80 | Skru på de tre grænser og se bluren forsvinde |
| 10 | `popover="hint"` | #78 | Hint ved siden af en åben auto-popover, inkl. nesting |
| 11 | `attr()` ud over `content` | #78 | Bredder, farver og rotation læst direkte fra `data-*` |
| 12 | Window Controls Overlay | #80 | Titellinjen som app-chrome, med `env()`-geometri |

Hver demo har en **indstillingspanel**, en **live stage** og et **live code-panel**,
der gengiver den kode, dine indstillinger svarer til.

## Sådan er det skruet sammen

```
index.html
assets/
  css/
    tokens.css        Design-tokens (farver, typografi, motion, radii)
    site.css          Sidens layout: masthead, hero, grid, detaljevisning
    components.css    Fælles shadow-styles, hentes én gang og adopteres
  js/
    main.js           Hash-router, rendering, sprogskift, toast
    i18n.js           Fire sprog, `t()`, `translateStatic()`, lagring
    data.js           De otte udgaver + tolv features med al tekst
    util.js           DOM-helpers, syntax highlight, capability probes
    components/
      base.js         DemoElement: shadow root, controls, stage, live code
      index.js        Statisk registry (demo-id → custom element)
      feature-card.js <mww-feature-card>
      lang-switch.js  <mww-lang-switch>
      support.js      <mww-support>
      demos/*.js      Én custom element pr. feature
```

### Custom elements

Hver demo er et selvstændigt web component med egen shadow root, state og
oprydning. De deler en lille basisklasse, `DemoElement`, der giver:

- `controls()` — markup til indstillingspanelet, med `data-bind` på inputs
- `stage()` — markup til demo-scenen
- `update()` — kaldes når en indstilling ændres (opdatér kun det nødvendige)
- `code()` — returnerer den kode, der vises i live-panelet
- `set(key, value)`, `range()`, `toggle()`, `select()`, `segmented()`, `text()`

```js
class MyDemo extends DemoElement {
  static demo = "myDemo";
  static defaults = { size: 40 };
  controls() {
    return this.range({ key: "size", label: "size", min: 0, max: 100, unit: "px" });
  }
  stage() {
    return `<div data-bar></div>`;
  }
  update() {
    this.$("[data-bar]").style.width = `${this.state.size}px`;
  }
  code() {
    return `.bar { width: ${this.state.size}px; }`;
  }
}
customElements.define("mww-my-demo", MyDemo);
```

Tilføj elementet til `DEMO_TAGS` i `components/index.js` og importér det samme
sted. `data.js` peger på demo-id'et med `demo: "myDemo"`.

### Container queries

Både kort, paneler og demoer tilpasser sig **deres egen bredde**. Demoerne sætter
`:host { container: lab / inline-size }`, og layoutet skifter ved `@container lab`.
Træk i vinduet — eller i en enkelt kolonne — og se det ske.

### CSS-variabler

`tokens.css` er den eneste kilde til farver, typografi og motion. Shadow-trees
arver variablerne, så en demo kan styles uden at kende sidens CSS. Demoerne
skriver deres tilstand i variabler (fx `--sb-color`, `--p`, `--w`) i stedet for
at masse-generere styles.

### Tema

Temaet er **query-string state**, ikke localStorage:

```
/?theme=light      papir
/?theme=dark       blæk (standard, når parameteren mangler)
```

`<mww-theme-toggle>` i masthead skriver `?theme=` med `history.replaceState`, så
linket deler både side og tema. En lille inline-script i `<head>` læser
parameteren, før CSS males, så der ikke flimrer et forkert tema. `popstate`
genindlæser temaet fra URL'en.

Selve laboratoriet — indstillingspanel, stage og kode — er **altid mørkt** i
begge temaer. Det er en bevidst "instrument"-flade: demoerne simulerer enheder,
og de skal se ens ud uanset sidens tema. Resten af siden skifter mellem papir og
blæk, med et olivengrønt accent, der stadig har kontrast nok på hvidt.

### Sprog

Fire sprog: engelsk (standard), dansk, spansk og kinesisk. Valget gemmes i
`localStorage`, `<html lang>` opdateres, og hele siden gentegnes. Al feature-tekst
ligger i `data.js`, mens UI-tekst og demo-labels ligger i `i18n.js` og i hver
demo's `STR`-tabel.

## Om kilderne

Alle tolv features kommer fra de sidste otte udgaver. Kortene på forsiden viser
udgavenummer, og hver detaljeside linker til den originale artikel plus officiel
dokumentation (MDN, web.dev, WICG, Chrome for Developers).

Et par demoer er **simulationer**, fordi featuren kræver noget, en almindelig
webside ikke har: en installeret PWA (iOS-statuslinjen, WCO), en service worker
(livscyklussen), eller et bestemt OS (Safari/Firefox-specifik adfærd). Det står
eksplicit i panelet, og live code-visningen viser den rigtige API.

## Browser

Bygget og testet i Chromium. Siden selv bruger container queries, `color-mix()`,
`:has()`-fri CSS og custom elements — alt sammen bredt understøttet. Demoerne
tjekker selv deres API ved kørsel og falder tilbage til en ærlig simulation, når
den ikke findes.

# Feature Lab

Et interaktivt laboratorium bygget på [Modern Web Weekly](https://modernwebweekly.substack.com/archive).

**42 features · 40 udgaver · 4 sprog · ingen frameworks · intet build**

- **Live:** https://netsi1964.github.io/mww-features-demo/
- **Papir:** https://netsi1964.github.io/mww-features-demo/?theme=light
- **På dansk:** https://netsi1964.github.io/mww-features-demo/?lang=da

Hver feature har en kort forklaring, officielle doc-links og en interaktiv demo med
indstillinger, live-resultat og et live code-panel, der følger indstillingerne.

## Kør det

```bash
python3 serve.py          # http://localhost:4173
python3 serve.py 8080     # vælg en anden port
```

`serve.py` sender `Cache-Control: no-store`, så du kan redigere en fil og bare
genindlæse. Alt er statiske filer — der er intet at installere og intet at bygge.

> ES-moduler og den fælles shadow-stylesheet hentes ved kørsel, så siden skal
> serveres over HTTP. `file://` virker ikke.

## Features

### Sharing

| Feature | Demo | Source |
|---|---|---|
| Data Transfer API | `<mww-data-transfer>` | 11 Nov 2026 |

### CSS & layout

| Feature | Demo | Source |
|---|---|---|
| Hint popovers | `<mww-hint-popover>` | 3 Sept 2026 |
| attr() beyond content | `<mww-attr-css>` | 3 Sept 2026 |
| Customisable select | `<mww-base-select>` | 6 Mar 2026 |
| View Transitions | `<mww-view-transitions>` | 18 Apr 2025 |
| CSS if(), @function and progress() | `<mww-css-functions>` | 28 Mar 2025 |
| Animated <details> accordion | `<mww-details-accordion>` | 18 Jun 2024 |
| Cross-document view transitions | `<mww-mpa-transitions>` | 28 Jun 2024 |
| Anchor positioning | `<mww-anchor-positioning>` | 10 Mar 2025 |
| The view transition pseudo tree | `<mww-view-transition-pseudo>` | 1 Feb 2024 |
| Scroll-driven animations | `<mww-scroll-driven>` | 22 Dec 2023 |

### Device APIs

| Feature | Demo | Source |
|---|---|---|
| On-device speech recognition | `<mww-local-speech>` | 4 Nov 2026 |
| <geolocation> element | `<mww-geolocation>` | 14 Oct 2026 |
| File System Access | `<mww-file-system>` | 28 May 2026 |
| Document Picture-in-Picture | `<mww-pip>` | 21 May 2026 |
| Web Crypto encryption | `<mww-crypto>` | 7 May 2026 |
| Compression Streams | `<mww-compression>` | 5 Feb 2026 |
| Element Capture | `<mww-element-capture>` | 6 Dec 2024 |
| Captured Surface Control | `<mww-captured-surface>` | 9 Jul 2024 |
| Web Share | `<mww-web-share>` | 8 Oct 2024 |
| Contact Picker | `<mww-contact-picker>` | 28 Nov 2024 |

### UI & components

| Feature | Demo | Source |
|---|---|---|
| Form-associated custom elements | `<mww-form-associated>` | 11 Jan 2024 |
| Bottom sheet with <dialog> | `<mww-bottom-sheet>` | 25 May 2024 |
| Declarative Shadow DOM | `<mww-declarative-shadow-dom>` | 6 Nov 2024 |

### PWA & platform

| Feature | Demo | Source |
|---|---|---|
| Persistent storage | `<mww-persistent-storage>` | 11 Nov 2026 |
| Notification navigate | `<mww-notification>` | 14 Oct 2026 |
| Service worker lifecycle | `<mww-sw-lifecycle>` | 22 Oct 2026 |
| Installability, decoded | `<mww-manifest>` | 3 Sept 2026 |
| Window Controls Overlay | `<mww-window-controls>` | 30 Sept 2026 |
| App badging | `<mww-badging>` | 2 Jul 2026 |
| Link capturing | `<mww-link-capture>` | 24 Jul 2026 |
| Web Install API | `<mww-web-install>` | 21 Nov 2025 |
| A declarative install element | `<mww-install-element>` | 2 Dec 2026 |
| Declarative Web Push | `<mww-declarative-push>` | 23 May 2025 |
| File handling | `<mww-file-handling>` | 8 Mar 2024 |
| Background Sync | `<mww-background-sync>` | 14 Sept 2023 |

### Streaming HTML

| Feature | Demo | Source |
|---|---|---|
| Out-of-order streaming HTML | `<mww-patching>` | 4 Nov 2026 |

### Performance

| Feature | Demo | Source |
|---|---|---|
| Speculation Rules | `<mww-speculation-rules>` | 18 Apr 2025 |

### Platform quirks

| Feature | Demo | Source |
|---|---|---|
| iOS 27 status bar blur | `<mww-ios-statusbar>` | 30 Sept 2026 |
| interactive-widget | `<mww-interactive-widget>` | 16 Oct 2025 |
| Page lifecycle events | `<mww-page-lifecycle>` | 18 Oct 2024 |
| iOS splash screens | `<mww-splash>` | 26 Jun 2025 |

## State ligger i URL'en

Alt, hvad du kan ændre på en side, står i query-stringen — ikke i localStorage:

| Parameter | Betydning |
|---|---|
| `?lang=da` | sprog (`en`, `da`, `es`, `ch`); engelsk udelades |
| `?theme=light` | tema (`light`/`dark`) |
| `?q=clipboard` | søgning på forsiden |
| `?cat=css` | kategori-filter |
| `?sort=date:desc,title:asc` | sortering, flere nøgler i prioriteret rækkefølge |
| `?dt.size=180` | én demo-indstilling, prefikset pr. demo |
| `#/f/web-crypto/lab` | feature + hop direkte til laboratoriet |

Sorterings-chips på forsiden cykler **fra → stigende → faldende** ved klik.
Flere chips kan være aktive samtidig; tallet viser prioriteten, og rækkefølgen
gemmes i `?sort=`.

Det betyder, at et link som
`?lang=da&theme=light&cat=css&sort=date:desc&cf.value=72#/f/css-functions/lab`
åbner præcis den tilstand, du kiggede på. `history.replaceState` bruges, så
slideren ikke fylder historikken; back/forward gendanner stadig alt.

## Sådan er det skruet sammen

```
index.html
scripts/build-support.mjs   genererer support-data.js fra MDN BCD
assets/
  css/
    tokens.css        design-tokens + lys/mørk palet
    site.css          layout, hero, grid, detaljevisning
    components.css    fælles shadow-styles (adopteres af alle demoer)
  js/
    main.js           hash-router, rendering, sprog, filtre
    i18n.js           fire sprog, t(), <html lang>
    query.js          læser/skriver URL-state
    theme.js          tema fra query-string
    data.js           40 udgaver + 42 features med al tekst
    support-data.js   genereret browser-support (MDN BCD)
    util.js           DOM-helpers, syntax highlight, capability probes
    components/
      base.js         DemoElement: shadow root, controls, stage, live code
      index.js        statisk registry (demo-id → custom element)
      feature-card.js <mww-feature-card>
      lang-switch.js  <mww-lang-switch>
      theme-toggle.js <mww-theme-toggle>
      support.js      <mww-support>
      demos/*.js      42 custom elements
```

### Custom elements

Hver demo er et selvstændigt web component med egen shadow root, state og
oprydning. De deler `DemoElement`, der giver:

- `controls()` — markup til indstillingspanelet, med `data-bind`
- `stage()` — demo-scenen
- `update()` — kaldes når en indstilling ændres
- `code()` — koden i live-panelet
- `set()`, `range()`, `toggle()`, `select()`, `segmented()`, `text()`

`set()` skriver samtidig til query-stringen via demoens `static prefix`, og
`popstate` læser den tilbage.

### Container queries

Kort, paneler og demoer reflower efter **deres egen bredde**. Demoerne sætter
`:host { container: lab / inline-size }` og skifter layout ved `@container lab`.

### Browser-support med versioner

`scripts/build-support.mjs` henter [MDN browser-compat-data](https://github.com/mdn/browser-compat-data)
og bager svarene ind i `assets/js/support-data.js`:

```bash
BCD_FILE=/tmp/bcd-data.json node scripts/build-support.mjs
```

Hver feature viser Chrome-, Safari- og Firefox-ikoner. Tooltip og `aria-label`
siger fx “Chrome 144+ · Understøttet” eller “Safari 18.4+ · Delvist · Technology
Preview”. Features, der ikke findes i BCD (fx iOS-statuslinjen og det
deklarative install-element), har manuelle, daterede oplysninger i scriptet.

## Tilgængelighed

- Al tekst er kontrast-tjekket mod sin faktiske baggrund (AA, ≥ 4,5:1 for småt
  tekst; dark-temaets `--faint` blev hævet fra 3,9:1 til 6,2:1).
- Synlig `:focus-visible`-ring på links, knapper, chips, formfelter og kort.
- Touch-mål er mindst 24 × 24 px (WCAG 2.5.8).
- Demo-status har `role="status" aria-live="polite"`, logs er `role="log"`.
- Support-ikoner er `role="img"` med versions-tekst i `aria-label` og `title`.
- Skip-link, `aria-current` på navigation, `aria-pressed` på sprog/tema/filtre.
- `prefers-reduced-motion` slår animationer fra; `<html lang>` følger sproget.

## Bygget med

- **Agent:** [OpenCode](https://opencode.ai) (agent-harness med custom elements,
  værktøjer og Code Mode).
- **Provider:** [OpenRouter](https://openrouter.ai).
- **Model:** `deepseek/deepseek-v4.1-flash-1017` (DeepSeek V4.1 Flash 1017).
- **Pris:** $0,15/M input-tokens, $0,60/M output-tokens, $0,003/M cache-læsning.
- **Estimeret forbrug:** ~450k input- og ~190k output-tokens for alle tre runder.
- **Estimeret pris:** **≈ $0,18** (0,12–0,25 $) — ikke en faktura, men et regnestykke
  ud fra tokens og ovenstående priser.
- **Tid:** **≈ 4 timer** wall-clock fordelt på arkitektur (~25 min), research af
  40 udgaver (~45 min), 42 demoer (~140 min), a11y/tema (~25 min), test/deploy (~25 min).
- **Mennesket:** rammer, valg af features, tema-toggle, 20-ugers-spørgsmålet og
  den afsluttende gennemlæsning.

## Kilder og forbehold

De 40 udgaver spænder fra 14. september 2023 til 10. december 2026. Udgaver efter
juli 2026 er offentligt læsbare; ældre udgaver er paywallede, så deres emner er
taget fra den offentlige titel/teaser og dokumenteret mod MDN, web.dev, W3C/WICG
og Chrome for Developers. Hver detaljeside linker til den originale udgave.

Nogle demoer er **simulationer**, fordi featuren kræver en installeret PWA, en
service worker eller et bestemt OS. Det står i panelet, og live code-visningen
viser den rigtige API.

## GitHub Pages

Siden ligger på branch `main` i roden af repoet med en tom `.nojekyll`, så GitHub
serverer filerne råt. Ingen build-step i CI.

```
Settings → Pages → Deploy from a branch → main / (root)
```

Alle stier er relative, så den virker uændret på et project site
(`/mww-features-demo/`) og lokalt.

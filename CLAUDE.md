# CLAUDE.md

Orientierung für Claude Code. Ziel: Struktur kennen, ohne alle Dateien neu zu scannen.

> **Zuerst lesen:** Aktueller Stand, offene Punkte und was schon erledigt ist stehen
> unten im Abschnitt **„Arbeitsprotokoll"**. Das spart erneutes Durchscannen des Repos.
> **Pflicht:** Diesen Abschnitt nach jeder erledigten Aufgabe aktualisieren.

## Was das ist
Statische **Ein-Seiten-Portfolio-Website** (Oskar Knapp, Filmemacher und Fotograf aus Loosdorf bei Melk) mit
einer Unterseite `/fotografie/` (seit V4.1). Live: `oskarknapp.at` (seit V5.6, vorher
`okmedia.at`, das per 301 über redirect.pizza weiterleitet).
Kein Framework, kein Build-Step, kein `package.json`. Reines HTML/CSS/Vanilla-JS.

## Stack & harte Regeln
- **Vanilla JS**, ES-Module. Einzige externe Lib: **anime.js v4** – **seit V3.7 selbst gehostet**
  (`assets/vendor/anime.esm.min.js`, unverändert aus dem npm-Paket `animejs@4.0.2`, Datei
  `lib/anime.esm.min.js`, MIT). `main.js` lädt sie per dynamischem Import (`if (!reducedMotion)`).
  Schlägt das Laden fehl, läuft alles ohne Animation. Vorher kam sie von `cdn.jsdelivr.net`, das war
  ein externer Request beim Seitenaufbau und widersprach der DSGVO-Regel.
- **Progressive Enhancement ist Pflicht:** Ohne JS muss die Seite komplett lesbar sein und das
  Formular klassisch per POST senden. Startzustände von Animationen werden erst in JS gesetzt
  (`utils.set`), nie im CSS versteckt.
- **DSGVO:** YouTube lädt erst **nach Klick** und nur über `youtube-nocookie.com`. Keine Tracker,
  keine externen Requests beim Seitenaufbau (Schriften & Icons sind selbst gehostet).
  **Einzige Ausnahme seit V5.7:** GoatCounter zählt Aufrufe auf **allen** Seiten, Klicks auf Buttons
  **nur auf `/links/`** (s. „Code-Notizen“, GoatCounter). Neue Seiten bekommen dieselbe Script-Zeile.
- Schriften selbst gehostet in `assets/fonts/` (Archivo variable, IBM Plex Mono 400/500/600).
- **three.js (seit V3.5) ist selbst gehostet**, kein CDN: `assets/vendor/three-drohne.min.js` ist ein
  einmalig gebautes Bündel (s. „3D-Drohne"). Es wird **nur** von `setupDrone()` nachgeladen, nie
  beim Seitenaufbau, nie bei `prefers-reduced-motion` oder `saveData`. Seit V3.6 auch am Handy.
- **Alle Animationen ≤ 600 ms.** **Ausnahmen seit V3.6 (Betreiber-Wunsch):** Ausklappen der Drohne
  900 ms, Bildzählwerk im About 1050 bzw. 1300 ms (seit V3.8, vorher 700/850). Die Großansicht blendet in 250 ms über.
- **⚠️ KEIN KOMMENTAR IM AUSGELIEFERTEN CODE (PFLICHT):** `index.html`, `fotografie/index.html`,
  `links/index.html`, `kontakt/index.html`, `projekte/*/index.html`, `impressum/index.html`, `datenschutz/index.html`, `links/links.js`, `main.js`, `style.css` bleiben **komplett kommentarfrei** — kein
  `<!-- … -->`, kein `/* … */`, kein `//`. **Jede** Erklärung, Begründung oder Notiz gehört in
  **diese CLAUDE.md** (Abschnitt „Code-Notizen" für dauerhaftes Wissen, „Arbeitsprotokoll" für den
  Verlauf), niemals in den Quelltext. Betrifft auch TODOs und Platzhalter-Hinweise → als „Offene
  Punkte" hier führen, nicht als Kommentar im Code.
- **⚠️ VERSION — BEI JEDEM DEPLOY PFLICHT (EINE Zahl `N`, überall gleich):** Bei **jeder**
  Änderung, die live geht, `N` um **0.1** erhöhen (Schema seit 2026-07-25: `3.0` → `3.1` → … →
  `3.9` → `4.0`) und **in allen sieben** HTML-Dateien (seit V5.9)
  (`index.html`, `fotografie/index.html`, `projekte/aurum-poechlarn/index.html`, `links/index.html`, `kontakt/index.html`,
  `impressum/index.html`, `datenschutz/index.html`) an
  **beiden** Stellen setzen:
  1. **Cache-Buster** `style.css?v=N` / `main.js?v=N` (zwingt Browser, neue Dateien zu laden).
  2. **Sichtbare Footer-Version** `<span class="footer-version">SCHNITT: ENDE | VN</span>` — dient dem Betreiber als
     **Deploy-Marker**: Er sieht an der Live-Seite sofort, welche Version online ist, und kann
     bestätigen, dass sein Stand mit dem besprochenen übereinstimmt.
  **Ausnahme `/kontakt/`:** Die Seite hat bewusst **keine** sichtbare Footer-Version, nur den Cache-Buster
  `style.css?v=N`. Der muss dort trotzdem bei jedem Deploy mitgezogen werden.
  Beide Zahlen sind **immer identisch**. Wird das vergessen, sehen wiederkehrende Besucher die
  alte gecachte Version, und der Betreiber kann den Live-Stand nicht mehr verlässlich ablesen.
  Details unter „Konventionen".
- **⚠️ `/kontakt/` NIE LÖSCHEN ODER UMBENENNEN (PFLICHT):** Die Adresse `https://oskarknapp.at/kontakt/`
  ist als QR-Code auf Visitenkarten **gedruckt** und darf nie gelöscht oder umbenannt werden. Auch keine
  Datei `kontakt.html` und keinen Ordner anlegen, der sie überdeckt. Bei einem Umbau muss sie weiter funktionieren.
- **⚠️ BEZEICHNUNG UND ORT (PFLICHT, Betreiber, seit V6.3):** **Sichtbar** heißt es „Filmemacher und Fotograf | Loosdorf bei
  Melk“, wie auf der Visitenkarte. **In der SEO** (Title, Description, OG, JSON-LD) heißt es „Videograf“ bzw. „Videograf und
  Fotograf“, weil Leute danach suchen. „Mostviertel“ wird nicht mehr verwendet. **Zwei bewusste Ausnahmen auf der Startseite:**
  1. `.hero-statement`: „Ich bin Oskar. 16, Videograf aus Loosdorf.“ Damit steht das Suchwort auch sichtbar auf der Seite.
  2. `.drone-text`: „Drohnenaufnahmen aus dem Mostviertel und der Wachau …“ Die Aufnahmen sind von dort.
  `/kontakt/` hat auch in der Description „Filmemacher und Fotograf“, das bleibt so.
- **⚠️ `/kontakt/` BLEIBT OPTISCH WIE IN V6.2 (PFLICHT, Betreiber, 2026-12-31):** Oben hell (`#FCFCFA`) mit Foto, Name und
  rotem Knopf, darunter Navy `#14305A` bis ganz unten, `html` und `body` mit Navy als Hintergrund. **Navy als
  Seitenhintergrund gibt es nur dort**, Startseite, `/links/` und alle anderen Seiten bleiben hell. Nach Änderungen an
  `style.css` die Seite per Screenshot mit dem Live-Stand vergleichen.
- **Kein Gewerbe angemeldet:** Es dürfen derzeit **keine kommerziellen Angebote** auf der Seite
  stehen — weder sichtbar noch als HTML-Kommentar noch in Meta-/Schema.org-Daten. Ausgebaute
  Inhalte stehen unten unter „Ausgeblendete Inhalte" und werden nach Gewerbeanmeldung reaktiviert.

## Dateien
| Datei | Inhalt |
|---|---|
| `index.html` | Die Startseite (One-Pager). Szenen: 01 Hero, 02 Fotos (4 Bilder + Knopf „ALLE FOTOS“ zur Unterseite), 03 Drohne (mit Luftaufnahme Schallaburg), 04 About, 05 Kontakt. Das Poster des Showreels steht als WebP-Daten-URI im `<video>` (480×270, 8 KB). (Projekte-Szene, Journey, „Zusammenarbeit" + Projekte 3/4 ausgebaut, s. „Ausgeblendete Inhalte".) |
| `fotografie/index.html` | Unterseite Fotografie (seit V4.1): alle Fotos in Ortsgruppen, eigener Title/H1 für „Fotograf Loosdorf / Melk“. Nur über „ALLE FOTOS“ und die Sitemap erreichbar, **nicht** über die Navigation. Lädt `../main.js` und `../style.css`. |
| `main.js` | Gesamtes Verhalten, in nummerierte Abschnitte (1–6) gegliedert – siehe unten. |
| `style.css` | Gesamtes Styling. Abschnitte per `/* ---------- … ---------- */`. Design-Tokens in `:root`. |
| `impressum/`, `datenschutz/` | Rechtstexte, eigene `index.html`, teilen sich `../style.css`. |
| `assets/` | Fotos, `fonts/`, `drohne/` (Standbild als WebP in 480/960/1600 und `mavic-3-classic.glb`), `vendor/` (three.js-Bündel und anime.js, die einzigen Dateien mit Lizenz-Kommentar, s. „3D-Drohne"). |
| `links/index.html` | Link-Seite für Instagram und TikTok (seit V5.7, Ersatz für Linktree). `noindex, follow`, **nicht** in Sitemap, Navigation und `llms.txt`. Lädt `../style.css` und `links.js`, aber **nicht** `main.js`. |
| `links/links.js` | Weg aus dem Instagram-Browser für YouTube und TikTok (seit V5.8, s. „Code-Notizen“). |
| `kontakt/index.html` | Kontaktseite für den QR-Code auf der Visitenkarte (seit V5.9). `noindex, follow`, **nicht** in Sitemap, Navigation und `llms.txt`. Lädt nur `../style.css` und GoatCounter, kein `main.js`, kein `links.js`. **Adresse ist gedruckt, s. „harte Regeln“.** |
| `kontakt/oskar-knapp.vcf` | Fertige Kontaktdatei (vCard 3.0, Foto eingebettet), s. „Code-Notizen“. |
| `.gitattributes` | `*.vcf -text`, damit Git die CRLF-Zeilenenden der vCard nicht ändert. |
| `favicon.ico`, `favicon.svg`, `favicon-96x96.png`, `apple-touch-icon.png` | Favicons im Repo-Root (seit V5.7), in allen HTML-Dateien verlinkt. |
| `robots.txt`, `sitemap.xml` | SEO. Die Sitemap hat seit V4.1 Bild-Einträge (`image:image`) für alle Galerie-Fotos. |
| `assets/og-*.jpg`, `assets/showreel-poster.jpg` | Vorschaubilder 1200×630 für `og:image` (Start: Schallaburg, Unterseite: Stift Melk) und das Poster-Still (erstes Bild des Showreels) für `VideoObject.thumbnailUrl`. Werden von der Seite selbst nicht geladen. |
| `.github/workflows/static.yml` | Deploy (s. u.). |

## main.js – Abschnitte (Funktion → Zweck)
Alle `setup*()` werden am Dateiende aufgerufen; `initMotion()` nur bei erwünschter Bewegung.
1. `setupAge()` – Alter aus Geburtsdatum (27.08.2010), füllt `[data-age]`.
2. `onScrollRatio()` + `setupScroll()` – **eine** gemeinsame Scroll-Quelle (rAF-gedrosselt, Wert 0 bis 1).
   Balken und Filmkamera melden sich mit `onScrollRatio(fn)` an. `setupScroll()`
   wird als **letztes** `setup*()` aufgerufen, damit alle Abnehmer schon angemeldet sind.
   `setupProgress()` – roter Scroll-Fortschrittsbalken oben (am Desktop mit Filmkamera per CSS aus).
   2b. `setupBurger()` – Mobile-Burger-Menü (≤ 800px).
3. `loadYouTubeApi()` + `setupEmbeds()` – Klick-zu-Laden-YouTube via **IFrame-Player-API**,
   `onReady → playVideo()`. Ladezustand („LÄDT …", Thumbnail bleibt), 10-s-Timeout-Fallback.
   Platzhalter-IDs (`DEINE_…`) zeigen „VIDEO FOLGT".
   3b. `setupGallery()` + `justifyGallery(grid)` – justiertes Reihen-Layout für **jedes**
   `.gallery-grid` (seit V4.1, die Unterseite hat eins pro Ortsgruppe), Fotos werden nicht beschnitten.
   Seit V4.2 sind **alle Reihen voll breit** (s. „Code-Notizen“, Galerie-Reihen).
4. `setupForm()` – Kontaktformular via **Web3Forms** (`fetch` auf `api.web3forms.com/submit`),
   ohne Reload. `access_key` steht als hidden input in `index.html` (öffentlich, kein Secret).
   4b. `setupEmailCheck()` + `editDistance()` / `suggestDomain()` / `emailProblem()` – Live-Prüfung
   des E-Mail-Feldes (grüner Haken / roter Hinweis / Tippfehler-Vorschlag), s. „Code-Notizen".
   4c. `CLAPPER` – SVG-Klappe, die `setupForm()` nach erfolgreichem Versand in die Statuszeile setzt.
5. `tcToFrames(tc, fps)` / `framesToTc(total, fps)` – Timecode-Hilfen, Format `HH:MM:SS:FF`. `fps` ist
   Parameter, Standard `FPS = 25` (echte Framerate von `show_reel.mp4`, s. „Code-Notizen").
6. `initMotion({…anime})` – alle Animationen (Hero-Timeline, Szenentitel, Timecode-Counter,
   generische `[data-animate]`-Reveals per `onScroll`).

7. `setupHeroVideo()` – Showreel, bei reduced motion angehalten.
8. *(entfällt seit V4.0: `setupViewfinder()`, Sucher-Overlay im Hero, s. „Code-Notizen“)*
9. `setupReel()` – Filmkamera am linken Rand als Scroll-Fortschritt mit Szenen-Markern (`REEL`-Markup).
10. `setupDrone()` + `startDrone()` – lädt three.js und das GLB erst in der Nähe der Drohnen-Szene
    und steuert Ausklappen, Propeller, Neigung, Schweben und Abheben.
11. `sunIsUp()` + `setupDaytime()` – Hero-Slug zeigt `NACHT`, wenn in Melk die Sonne unten ist.
12. `setupCounter()` – Bildzählwerk: die Zahl `.about-number` rollt einmalig auf ihren Wert.
13. `setupLightbox()` + `largestSource()` – Großansicht der Fotos im nativen `<dialog>`.

## Von JS erzeugte Elemente (stehen nicht im HTML)
Ohne JS gibt es keines davon, deshalb auch keine toten Elemente:
`.reel` (Filmkamera, am Ende von `<body>`, dazu Klasse `has-reel` auf `<html>`), `.clapper` (Klappe
in `.form-status`), `.drone-canvas` (in `.drone-stage`, dazu Klasse `is-live`), `.field-check`,
`.lightbox` (Dialog am Ende von `<body>`, dazu Klasse `is-locked` auf `<html>` solange offen),
`.counter-reel` (in `.about-number`), `data-time="nacht"` am Hero-Szenenkopf.

## JS-Hooks (data-Attribute in HTML)
`data-age`, `data-split` (Text→Buchstaben), `data-tc` (Timecode), `data-yt` (YouTube-ID), `data-animate` (Scroll-Reveal),
`data-fill` (Galerie zeigt nur so viele Fotos, wie volle Reihen ergeben, seit V4.2).

## Design-Tokens (`:root` in style.css)
`--paper #F6F5EE`, `--ink #1C1B19` (Schrift und Linien), `--navy #14305A` (nur Flächen, seit V5.9), `--red #E63321` (einzige Akzentfarbe im Layout),
`--night #050C18` (Grund der Großansicht und hinter den Videos, seit V5.9),
`--green #2F6B46` (**nur** Statusfarbe der Formularprüfung, nie dekorativ), `--mono` (IBM Plex Mono),
`--display` (Archivo), `--gutter` (Seitenränder). Rot sparsam einsetzen.
**Regel (Betreiber, V5.9): Navy ist Fläche, nie Schrift.** Schrift, Outline-Name, Linien und Icons bleiben `--ink`.
**Schrift auf Navy ist immer weiß.**
**Nur auf `/kontakt/` (seit V6.0):** `.kontakt-page` überschreibt `--paper` mit `#FCFCFA` und `--red` mit `#A62C37`. Alle anderen Seiten behalten die Werte aus `:root`.

## Konventionen
- **Version `N` (JEDES MAL beim Deploy!):** Es gibt **eine** Versionszahl, die an drei Stellen pro
  HTML-Datei steht und **immer identisch** ist. **Schema seit 2026-07-25 (Betreiber-Vorgabe):
  Schritte von 0.1** — die alte ganzzahlige V29 wurde als **V2.9** gelesen, danach `3.0`, `3.1`,
  `3.2` usw.; nach `3.9` kommt `4.0`. Der Cache-Buster trägt dieselbe Zahl (`?v=3.0`).
  - Cache-Buster: `style.css?v=N`, `main.js?v=N` (im `<head>`).
  - Sichtbare Footer-Version: `<span class="footer-version">SCHNITT: ENDE | VN</span>` (Deploy-Marker für den Betreiber).
    Fehlt bewusst auf `/kontakt/`, dort nur den Cache-Buster mitziehen.
  Bei **jeder** Änderung, die live geht, `N` in **allen sieben** HTML-Dateien (`index.html`,
  `fotografie/`, `projekte/aurum-poechlarn/`, `links/`, `kontakt/`, `impressum/`, `datenschutz/`) um 0.1 erhöhen — auch bei reinen HTML-Änderungen, damit
  der sichtbare Marker mitwandert und Betreiber + Claude denselben Stand ablesen.
  **Aktuell `N=6.4` (V6.4 / `v=6.4`).**
- Kommentare & Commit-/PR-Sprache: **Deutsch** (wie im bestehenden Code).
- Neue Videos: echte 11-stellige YouTube-ID in `data-yt` eintragen, `DEINE_YOUTUBE_ID` ersetzen.

## Deployment
GitHub Pages via `.github/workflows/static.yml`: Push auf **`main`** deployt das **gesamte Repo**
(kein Build). Andere Branches deployen nicht – erst nach Merge in `main` ist etwas live.

- **⚠️ IMMER GLEICH MERGEN (Betreiber-Regel, 2026-07-24):** Nach einer fertigen, verifizierten
  Änderung **nicht** nachfragen, ob gemergt werden soll — Arbeit auf den Feature-Branch committen +
  pushen, **PR öffnen und sofort selbst mergen** (Squash in `main`), damit es live geht. Der
  Betreiber will nicht jedes Mal einzeln zustimmen. Danach kurz den Deploy-Workflow auf `main`
  prüfen (`success`) und den Live-Stand melden. Ausnahme: nur bei echten Unklarheiten/riskanten
  Änderungen vorher fragen.

## Verifizieren (kein Test-Framework vorhanden)
- Syntax: `node --check main.js`
- Lokal ansehen: beliebiger Static-Server im Repo-Root (z. B. `python3 -m http.server`), dann Browser.
- Für JS-Verhalten (z. B. Embeds) eignet sich Playwright mit dem vorinstallierten Chromium
  (`/opt/pw-browsers/chromium-1194/chrome-linux/chrome`); externe Hosts wie youtube.com sind in der
  Sandbox nicht erreichbar → im Test mocken (`page.route`).

---

## Code-Notizen (nicht-offensichtliche Entscheidungen)

Da der Quelltext **kommentarfrei** ist (s. „harte Regeln"), stehen die nicht-offensichtlichen
Begründungen hier. Ergänzen, wenn eine Entscheidung sonst nur aus dem Code erschließbar wäre.

- **Kein `viewport-fit=cover`** im `<meta viewport>`: bewusst weggelassen, sonst malt iOS Safari den
  Statusleisten-/Notch-Streifen hinter die Nav. Der deckende Papier-Grund von `.site-nav`
  (`::before` mit `height: 100vh`) und `.progress` deckt den Bereich oberhalb des Viewports ab.
- **YouTube-Autoplay nach Klick** (`setupEmbeds` → `onReady → playVideo()`): Chrome/Firefox/Edge
  starten direkt mit Ton. **Safari blockiert nachgeladenes Autoplay grundsätzlich** → dort zeigt der
  Player seinen eigenen Play-Button, erst der Klick darauf startet mit Ton. Kein Bug. 10-s-Timeout
  setzt den Embed zurück, falls die API nicht erreichbar ist (Blocker/Netz weg).
- **Untertitel bleiben aus (seit V3.3), zwei Stufen:** `playerVars.cc_load_policy: 0` **und** im
  `onReady` `unloadModule("captions")` + `unloadModule("cc")` vor `playVideo()`. Beides ist nötig:
  `cc_load_policy: 0` ist von YouTube **nicht dokumentiert** (offiziell existiert nur `1` = CC
  erzwingen) und wird nicht in jedem Fall respektiert, `unloadModule` wirkt dagegen zuverlässig,
  greift aber erst nach dem Laden. Ohne beides entscheidet YouTubes Default „Nutzerpräferenz" —
  Auslöser sind Browser-/OS-Bedienungshilfen („Untertitel bevorzugen"), eine früher im Player
  gesetzte CC-Präferenz (auch `youtube-nocookie.com` legt `yt-player-*` im localStorage ab) oder
  automatische Untertitel. Deshalb sah man es nur auf manchen Geräten. Der CC-Button im Player
  bleibt nutzbar, Untertitel sind nur nicht mehr **vorab** an. `unloadModule` ist per `typeof`
  abgesichert, falls die API-Version die Methode nicht kennt.
- **Formular-Honeypot** (`setupForm`): verstecktes, leer erwartetes Feld gegen Spam-Bots. Der
  Web3Forms-`access_key` ist ein **öffentlicher** Schlüssel und darf im Client-HTML stehen.
- **E-Mail-Live-Prüfung (`setupEmailCheck`) — Timing ist der Kern:** Regel „**Lob sofort, Kritik erst
  wenn der Nutzer fertig ist**". Solange das Feld noch nie verlassen wurde (`touched === false`),
  kann **nur** der grüne Haken erscheinen (350 ms nach dem letzten Tastendruck, sonst flackert es
  beim Tippen) — nie Rot. Erst ein `blur` mit ungültigem Inhalt schaltet `touched` auf `true`; ab
  dann läuft die Prüfung ohne Verzögerung bei jedem Tastendruck, damit Rot in dem Moment verschwindet,
  in dem die Adresse stimmt. Leeres Feld = immer neutral. Bewusst **kein** CSS `:invalid`, sonst
  leuchtet das leere Feld schon beim Laden rot.
- **Warum eigene Regex statt `input.validity`:** `type="email"` lässt `oskar@a` durch (keine
  Endung gefordert). `EMAIL_PATTERN` verlangt zusätzlich einen Punkt und ≥ 2 Buchstaben TLD.
  Die native Prüfung bleibt trotzdem aktiv (`required`/`type`), sie läuft **vor** dem
  `submit`-Event — deshalb muss `setupForm()` den Leer-Fall nicht selbst abfangen.
- **Tippfehler-Vorschlag (`suggestDomain`)** vergleicht Domain-Name und TLD **getrennt** per
  Levenshtein statt die ganze Domain: Name gleich → TLD-Abstand 1 (`gmail.co` → `gmail.com`),
  TLD gleich → Namensabstand ≤ 2, bei kurzen Namen (≤ 4 Zeichen) nur 1. Der Kurz-Namen-Sonderfall
  verhindert Fehlalarme wie `orf.at` → `aon.at` (Abstand 2); die Trennung verhindert `web.at` →
  `web.de`. Nur MX-freie Heuristik — **ob die Adresse existiert, kann die Seite nicht wissen**
  (ein DNS/MX-Lookup wäre ein externer Request beim Tippen → DSGVO-Bruch). Blockiert nie das
  Absenden, der Haken bleibt grün.
- **Zwei Textsorten im Formular, bewusst unterschiedlich (seit V3.0):** Die Hinweise **unter dem
  Feld** (`emailProblem()`) sind schlichte Sätze **ohne Slug-Präfix** („Das @-Zeichen fehlt.") —
  das frühere „FEHLT / …" klang wie eine Fehlermeldung aus dem Maschinenraum. Die Zeile
  `.form-status` **unter dem Button** behält das Präfix (`GESENDET / …`, `FEHLER / …`,
  `PRÜFEN / …`), weil sie zur Drehbuch-Typo der Seite gehört und dort schon immer so aussah.
- **Statusfarbe Grün:** bricht bewusst die „Rot ist die einzige Akzentfarbe"-Regel — „grün = passt"
  ist die Konvention, die jeder sofort liest. `#2F6B46` ist gedeckt und mit 5,9:1 auf dem Papierton
  AA-konform (derselbe Ton wie der frühere Zeichenzähler aus V26).
- **Icon wird in JS injiziert** (`CHECK_ICON` per `insertAdjacentHTML`), nicht ins HTML geschrieben:
  Ohne JS gäbe es sonst ein totes Icon im Formular. Ein SVG, zwei Zustände — `.check-mark` bzw.
  `.check-bang`/`.check-dot` werden per `display` getauscht, der Haken zeichnet sich über
  `stroke-dasharray`/`stroke-dashoffset` in 260 ms selbst (reines CSS, **kein anime.js nötig** →
  funktioniert auch bei CDN-Ausfall; bei `prefers-reduced-motion` steht er sofort da).
- **Szenenkopf mit NACHT (seit V3.6):** „SZENE 01 / EXT. MOSTVIERTEL / NACHT" hat 35 Zeichen,
  also 49 mit Timecode. Nur `.scene-head[data-time="nacht"]` bekommt deshalb im `≤800px`-Block den
  Teiler **35** und die Untergrenze **0,49 rem**. Bei 320 px stehen 288 px zur Verfügung, die Zeile
  braucht mit 0,49 rem 281 px (mit 0,52 rem wären es 298 px gewesen). Die anderen Köpfe bleiben bei 33.
- **Szenenkopf bleibt auf dem Handy einzeilig (seit V3.1):** Slug und Timecode dürfen nie
  untereinander rutschen. Deshalb im `≤800px`-Block `flex-wrap: nowrap` + `white-space: nowrap` und
  eine **rechnende** Schriftgröße:
  `clamp(0.52rem, calc((100vw - 2 * var(--gutter) - 1.6rem) / 33), 0.72rem)`.
  Der Teiler **33** ist gemessen, nicht geschätzt: IBM Plex Mono rendert hier **0,691 em pro
  Zeichen** (Vorschub + `letter-spacing: 0.04em`), der längste Kopf („SZENE 01 / EXT. MOSTVIERTEL /
  TAG" + „TC 00:00:00:00" = 47 Zeichen) braucht damit ~32,5 em; `1.6rem` deckt Mindestabstand plus
  Reserve. **Wird ein Slug länger als 33 Zeichen, muss der Teiler mitwachsen** — sonst läuft die
  Zeile über. Ab ~430 px Viewport greift die Obergrenze, dort steht wieder die Desktop-Größe
  0.72 rem; die Untergrenze 0.52 rem wirkt erst unter ~330 px (iPhone SE 1. Gen).
- **Framerate 25 statt 24 (seit V3.5):** `ffprobe` meldet für `assets/show_reel.mp4` `25/1` fps
  (772 Frames, 30,88 s). `FPS = 25` ist der Standardwert beider Timecode-Helfer, die Framerate ist
  aber Parameter. Die Deko-Timecodes in den Szenenköpfen mussten **nicht** angepasst werden: Ihre
  Frame-Stellen (00, 00, 10, 16, 12) liegen unter 25 und sind damit gültig. **Neue Deko-Timecodes
  brauchen eine Frame-Stelle von 00 bis 24.**
- **Sucher-Overlay im Hero: ausgebaut seit V4.0** (Betreiber: „das ist zu viel“). Es gab REC,
  Live-Timecode aus `video.currentTime` (25 fps, rAF statt `requestVideoFrameCallback`, weil der
  Frame-Callback bis 1,3 Frames hinterherhinkt), `4K 25p`, `S-Log3`, `ISO 800`, `180.0°` und einen
  Akku, der beim Scrollen von 100 auf 15 % fiel. Der komplette Stand (`VIEWFINDER`,
  `setupViewfinder()`, CSS `.vf*`) steht in Git im Commit `6e1399c` (V3.9). Die Helfer `FPS`,
  `tcToFrames`, `framesToTc` bleiben, `initMotion()` nutzt sie für die Szenen-Timecodes.
- **Filmkamera und linke Schiene (`.has-reel`, ab 1100 px Breite und 560 px Höhe):** Der linke Rand
  ist ohne Eingriff bei 1280 px nur 51 px breit, die Kamera braucht 104 px (`--rail: 6.5rem`).
  `--edge: max(var(--gutter), calc(var(--rail) - max(0px, (100vw - 90rem) / 2)))` schiebt Nav,
  Szenen und Footer **nur so weit wie nötig** nach rechts (46 bis 60 px), ab rund 1520 px greift
  wieder der normale Rand. Gemessen bei 1100, 1280, 1440, 1512, 1920 px: Abstand Kamera zu Inhalt
  mindestens 19 px. Die Verschiebung hängt an der Klasse `has-reel`, die erst JS setzt. Ohne JS
  bleibt das Layout also unverändert. Unter 1100 px bleibt der rote Balken.
- **Filmkamera, Verhalten:** Spulen-Füllstand flächentreu (`Math.sqrt`), vordere Spule (rechts,
  Linsenseite) wird leer, hintere voll. Marker-Positionen werden aus den echten Szenen-Offsets
  gerechnet und per `ResizeObserver` nachgeführt, weil sich die Seitenhöhe mit Galerie und
  Schriften ändert. Der Szenenname steht als Label **unter** der Schiene statt als Tooltip neben
  dem Marker, damit nichts über den Inhalt ragt. Am Seitenende blendet der Filmstreifen aus (Film
  ist durch). Bei reduced motion drehen Speichen und Perforation nicht, Füllstand und Positions-
  punkt zeigen den Fortschritt aber weiter an (Information, keine Animation).
- **Klappe (`CLAPPER`):** reines CSS (`clapper-shut`, 80 ms Verzögerung + 300 ms), kein anime.js.
  Der **Grundzustand ist geschlossen**, nur die Animation startet offen. Dadurch steht sie bei
  reduced motion (globales `animation: none`) sofort geschlossen da. Sie hängt in `.form-status`
  und verschwindet von selbst, sobald der nächste Status per `textContent` gesetzt wird.
  **V3.6 hatte kurz eine größere, beschriftete Klappe** (PROD, SZENE, TAKE, DATUM, erschien beim
  Senden). Auf Betreiberwunsch ist seit V3.7 wieder die kleine Klappe aus V3.5 drin. Der Stand von
  V3.6 liegt in Git (Commit `5165301`, Funktion `buildSlate()` und CSS `.slate*`).
- **Tageszeit im Slug (`sunIsUp`):** Sonnenhöhe aus dem aktuellen UTC-Zeitpunkt und Melk
  (48,23° N, 15,33° O), vereinfachte Formel (USNO/NOAA), Grenze −0,833°. Weil ein Zeitpunkt
  weltweit gleich ist, stimmt das ohne Zeitzonen-Rechnung für Europe/Vienna, auch für Besucher in
  anderen Zeitzonen. Gemessen am 12.11.: auf 07:01, unter 16:25. Ohne JS bleibt `TAG`.
- **Bildzählwerk (`setupCounter`):** je Ziffer eine Rolle (`.counter-reel`, `overflow-y: clip`),
  Zehner eine Umdrehung in 1050 ms, Einer zwei Umdrehungen in 1300 ms (seit V3.8, Betreiber fand
  700/850 zu schnell), Web Animations API mit kleinem
  Überschwingen am Ende. Die Breite jeder Rolle wird auf die Breite der **Endziffer** gemessen, und
  zwar erneut nach `document.fonts.ready` (vor dem Laden der Schrift misst man die Ersatzschrift,
  am Handy lag die Zahl dann 42 px daneben). Die Zahl ist `aria-hidden`, der echte Wert steht im
  Fließtext. Ohne JS und bei reduced motion bleibt der Text unverändert.
- **Großansicht (`setupLightbox`):** jedes Foto ist ein `<a class="gallery-link">` auf das JPG
  (ohne JS ein normaler Link). Mit JS öffnet `showModal()` den Dialog, gezeigt wird die größte WebP
  aus dem `srcset`. `history.pushState` beim Öffnen, `popstate` schließt, daher schließt der
  Zurück-Knopf am Handy die Großansicht. Wischen per Pointer-Events (ab 50 px). Nach einem Wischen
  wird der folgende `click` höchstens 400 ms lang geschluckt, sonst würde der nächste echte Tipp
  verloren gehen (Prüfer-Befund). Am Handy sind die Pfeil-Knöpfe aus, dort wird gewischt.
- **Showreel (seit V3.6):** 2,4 MB statt 5,78 MB (Betreiber-Vorgabe), H.264 zwei Durchgänge
  `preset veryslow`, 612 kbit/s, 1280×720, 25 fps, 772 Frames, `+faststart`, ohne Datenspur (eine
  Tonspur gab es nie). SSIM zum Original 0,979. Befehl:
  `ffmpeg -i ORIGINAL -map 0:v:0 -an -dn -c:v libx264 -preset veryslow -tune film -b:v 612k
  -maxrate 1836k -bufsize 2448k -pass 1/2 -profile:v high -pix_fmt yuv420p -r 25 -movflags +faststart`.
  **Poster als Daten-URI, nicht als Datei:** Als eigene Datei (52 KB) verschlechterte es das
  LCP im Lighthouse von 2,70 auf 3,00 s, weil es mit dem Video um Bandbreite konkurriert. Inline
  mit 480 px und q 50 bleibt das LCP bei 2,71 s.
- **Drohnen-Szene, Laden:** `setupDrone()` startet ohne reduced motion, ohne `saveData` und mit
  WebGL2, **seit V3.6 auf jeder Breite**. Ein `IntersectionObserver` mit einer Fensterhöhe Vorlauf,
  **höchstens 900 px**, lädt dann Bündel und GLB. Die Deckelung ist nötig, weil bei 2560×1440 sonst
  schon beim Seitenaufbau geladen wurde. Bis dahin, bei reduced motion, `saveData`, Ladefehler und
  ohne JS steht das Standbild (`.drone-still`). Am Handy gemessen: 60 fps bei 4-facher
  CPU-Drosselung (Mac-GPU). Das Canvas hat `pointer-events: none`, die Bühne
  `touch-action: pan-y pinch-zoom`, Wischen über der Drohne scrollt also die Seite. `startDrone()` holt
  sich den WebGL-Kontext **selbst und vor dem Laden von three.js** mit
  `failIfMajorPerformanceCaveat: true`: Gibt es nur Software-Rendering (kein Grafikchip, nachgestellt mit Chrome
  `--disable-gpu`), bleibt still das Standbild stehen, ohne Download und ohne Konsolenfehler.
  Headless-Chrome auf dem Mac nutzt auch ohne Flags die GPU und lädt 3D. Für verlässliche
  3D-Tests mit Playwright trotzdem `--use-angle=metal --enable-gpu --ignore-gpu-blocklist` setzen. Sobald das Modell
  bereit ist, bekommt `.drone-stage` die Klasse `is-live`, das Standbild wird per `opacity: 0`
  ausgeblendet (nicht `visibility`, damit der Alt-Text für Screenreader bleibt).
- **Drohnen-Szene, Kamera muss zum Standbild passen:** `DRONE_VIEW` in `main.js` (Position
  `0.5, 0.34, -0.66`, Ziel `0, 0.004, 0`, vertikaler Öffnungswinkel `31.42°`, Seitenverhältnis 4:3)
  entspricht exakt der Blender-Kamera des Standbilds (48 mm bei 36 mm Sensor). Wer eines ändert,
  muss das andere mitziehen, sonst springt die Drohne beim Wechsel vom Standbild zur 3D-Ansicht.
  Der Ausschnitt ist bewusst weit, damit drehende Propeller nie am Canvas-Rand abgeschnitten werden.
- **Drohnen-Szene, kein Sprung beim Wechsel vom Standbild zu 3D:** Das Standbild zeigt die
  Drohne ausgeklappt. Ist die Szene in dem Moment, in dem das Modell fertig geladen ist, schon
  (auch nur teilweise) im Bild, startet das Modell deshalb **direkt ausgeklappt** und überspringt
  das Ausklappen. Nur wenn die Szene noch außerhalb liegt (der Normalfall dank 700 px Vorlauf),
  startet es eingeklappt und klappt beim Reinscrollen aus. So sieht nie jemand
  „ausgeklappt → eingeklappt → ausgeklappt".
- **Drohnen-Szene, Ausklappen (seit V3.6):** 900 ms mit kubischem ease-in-out (vordere Arme 0 bis
  650 ms, hintere 250 bis 900 ms, Blätter 450 bis 900 ms). Start, sobald die Bühne bei 95 % der
  Fensterhöhe von unten ins Bild kommt. Der Fortschritt ist das Maximum aus Zeit und
  Scroll-Position, wobei die Scroll-Position 100 % erreicht, wenn die Bühnenmitte bei 60 % der
  Fensterhöhe steht. So ist es auch beim schnellen Wischen vor der Bildmitte fertig.
  **Ursache des alten Sprungs nach oben:** Die Schwebe-Uhr lief schon ab Beginn des Ausklappens,
  und die Amplitude schaltete bei 600 ms hart von 0 auf 1. Die Höhe setzte so mit
  `sin(0,6 s × 1,5) × 5 mm` = 3,9 mm auf einmal ein. Jetzt startet die Uhr am Ende des Ausklappens
  bei 0 und die Amplitude blendet über 1,2 s ein (größter Schritt 0,2 mm pro Frame).
- **Drohnen-Szene, Drehzahl (seit V3.9, Betreiber-Entscheidung):** Nach dem Ausklappen laufen die
  Propeller auf **Standgas** hoch, 16 rad/s (rund 2,5 Umdrehungen pro Sekunde), die Blätter bleiben
  sichtbar. **Schnell und unscharf werden sie nur beim Abheben**, gekoppelt an `lift`: Ziel
  16 + 34 × `lift` rad/s, Glättung 0,25 s. Die **Scroll-Geschwindigkeit wirkt auf nichts mehr**,
  weder auf die Drehzahl noch auf die Neigung („bringt gar nichts", die Drohne bleibt beim Scrollen
  ja sichtbar). V3.8 hatte die Propeller dauerhaft schnell, das war falsch verstanden.
- **Drohnen-Szene, Propeller-Unschärfe (seit V3.8):** Ziel war, dass man bei hoher Drehzahl keine
  einzelnen Blätter mehr erkennt. **Nur schneller drehen reicht nicht:** Bei 60 Bildern pro Sekunde
  springt ein Blatt pro Bild weit weiter, das flackert oder scheint rückwärts zu laufen. Deshalb
  bekommt jeder Propeller beim Laden 8 konzentrische `RingGeometry`-Scheiben in Propellerfarbe
  (`MeshBasicMaterial`, transparent, ohne Tiefenschreiben), Radius und Höhe aus den Blatt-Vertices
  berechnet. Je nach Drehzahl (ab 17 rad/s, voll ab 35 rad/s) blenden die Scheiben ein (innen 0,2, außen bis 0,04 Deckkraft, also
  ein weicher Rand) und die echten Blätter auf 5 % aus. Ein erster Versuch mit 6 versetzten
  Blatt-Kopien sah wie ein Stern aus und wurde verworfen. Gemessen am Handy weiter 60 fps.
- **Drohnen-Szene, Abheben (seit V3.6):** `lift` hängt nur an der Scroll-Position (ab Bühnenmitte
  über 40 % der Fensterhöhe bis Unterkante am oberen Rand), also umkehrbar. Verschoben wird das ganze
  transparente Canvas per `translate3d` um bis zu 30 % der Fensterhöhe, deshalb gibt es keine
  Canvas-Kante. Ab 55 % `lift` blendet es aus, damit die Drohne nicht hart unter die deckende Nav
  rutscht. Die Nase hebt sich dabei um höchstens 0,04 rad, Propeller s. „Drehzahl".
- **Drohnen-Szene, Bewegung (Stand V3.5):** Ausklappen damals einmalig in 600 ms ab 45 % Sichtbarkeit. Danach Propeller mit
  Leerlauf-Drehzahl, Drehzahl und Neigung (max. rund 8°) folgen der geglätteten
  Scroll-Geschwindigkeit, im Stillstand leichtes Schweben. **Die Render-Schleife läuft nur, solange
  die Szene im Bild ist und das Ausklappen begonnen hat** (vorher wird nichts gezeichnet, gemessen:
  0 Draw-Calls). Dass sie im sichtbaren Zustand auch ohne Scrollen weiterläuft, ist gewollt:
  Leerlauf-Drehzahl und Schweben im Stillstand standen so im Auftrag. Ein unabhängiger Prüfer hat
  das am 12.11. als Abweichung von „hängt an Scroll" angemerkt. Wer es abschalten will, stoppt die
  Schleife, sobald `drive` eine Weile 0 ist. `devicePixelRatio` höchstens 2, keine Schatten.
- **Drohnen-Standbild in vier Breiten (480/960/1200/1600):** Die 1200er (q 76, 23 KB) gibt es nur
  wegen Handys mit 3-fachem Pixelraster: Dort braucht das Bild ~1080 Pixel, ohne 1200er lud
  Chrome die 1600er (36 KB). Chrome lädt das Standbild trotz `loading="lazy"` beim ersten
  Seitenaufbau (die Seite ist kurz genug für die Vorladedistanz), deshalb zählt es zum
  Erstaufbau-Gewicht. Mit der 1200er bleibt der Zuwachs unter 30 KB.
- **Luftbild in der Drohnen-Szene:** bewusst **nicht** eingebaut, solange `assets/drohne/luftbild.jpg`
  fehlt (ein fehlendes Bild erzeugt einen 404 in der Konsole). Markup steht unter „Offene Punkte".
- **Szenen-Titel-Reveal** nutzt anime.js `sync: "play"`: einmal ausgelöst, läuft die Animation
  immer zu Ende, auch bei schnellem Weiterscrollen.
- **`.hero-frame video`:** `height: auto` überschreibt den `width`/`height`-Attribut-Hint am
  `<video>`, damit `aspect-ratio: 16/9` greift (sonst der 1:1-Bug aus V18, s. Historie).
- **Text-Split (`data-split`)** injiziert den ungeteilten Text als `.sr-only`-Span (Screenreader)
  und setzt die Einzelbuchstaben `aria-hidden` — **nicht** `aria-label` auf das Element (auf
  generischen `<span>` laut ARIA unzulässig, s. Historie V20).
- **Lokale SEO, harte Grenze (seit V4.1):** Kein Gewerbe, also nur beschreiben, wer Oskar ist und was
  er macht („Videograf und Fotograf aus Loosdorf bei Melk“), nie anbieten. Keine Wörter wie
  anbieten, buchen, Preis (außer dem Sonderpreis), Paket, Anfrage für Aufträge. Kein `LocalBusiness`-
  oder `Service`-Schema. **Ortsnamen immer so schreiben:** Loosdorf, Melk, „Loosdorf bei Melk“,
  Wachau, Niederösterreich, St. Pölten. Keine Abkürzungen (NÖ, Bez.).
- **Preis überall im gleichen Wortlaut** (About, Schema `award`, `llms.txt`, laut Urkunde):
  „Sonderpreis der Jury in der Kategorie Clip, Postcard-Challenge 2025/26 der Diözese St. Pölten
  (Abteilung Schule), verliehen am 20. Mai 2026“. Teamprojekt „gemeinsam mit drei Klassenkollegen“,
  **keine Namen** der anderen. Quelle: Schulartikel (Link im About, `Person.subjectOf` als
  `NewsArticle`, `datePublished` 2026-05-29).
- **H1 der Startseite:** Der große Schriftzug bleibt, darunter steht **in** der H1 die Mono-Zeile
  `.hero-role` („FILMEMACHER UND FOTOGRAF | LOOSDORF BEI MELK“). Sie ist nicht gesplittet und blendet mit
  `heroRest` ein. `aria-label` der H1: „Oskar Knapp, Filmemacher und Fotograf aus Loosdorf bei Melk“. Bis 420 px hat sie die
  engere Laufweite von `.links-role--long`, sonst stünde „MELK“ allein in einer zweiten Zeile (seit V6.3).
- **Hero-Name unter 375 px (seit V6.4):** Dort gilt `font-size: calc(20vw - 11px)` statt der Untergrenze 4 rem. Das ergibt bei
  375 px genau 64 px, also ohne Sprung zur normalen Größe, und bei 320 px 53 px. Reines `vw` wäre zu groß, weil der Seitenrand
  dort fest 16 px bleibt. Der Versatz von KNAPP (`.hero-line--offset`) ist unverändert. Ohne die Regel brachen die einzelnen
  `.char` mitten im Wort um, ohne Split ragte KNAPP 24 px hinaus.
- **`.scene-kicker`:** Mono-Unterzeile zu einem großen Szenentitel. Auf der Startseite als eigene
  `<h3>` direkt nach `<h2>FOTOS</h2>` (negativer Abstand nach oben zieht sie unter den Titel), auf der
  Unterseite **innerhalb** der `<h1>` (dort trägt nur das innere `<span data-split>` den Split).
  `setupReel()` liest deshalb den Szenennamen aus `[data-split]` im Titel, falls vorhanden.
- **Inhalte, die beim Laden schon im Bild sind, starten sofort (seit V4.1):** `reveal()` in
  `initMotion()` gibt für Elemente, deren Oberkante in den oberen 90 % des Fensters liegt, `true`
  statt `onScroll(...)` zurück. Grund: Auf der Unterseite steht der Szenenkopf ganz oben, und
  anime.js’ `onScroll` löste erst beim ersten Scrollen aus. Die Seite war bis dahin leer. Die
  Hero-Timeline läuft nur, wenn es `.hero-name .char` gibt (sonst acht Konsolenwarnungen
  „No target found“ auf der Unterseite).
- **Alter:** überall `<span data-age>`, nie fest im Text. Der HTML-Ersatzwert (ohne JS) ist seit
  V4.1 `16`. Beim nächsten Geburtstag (27.08.) optional nachziehen, mit JS stimmt es immer.
- **Galerie-Bilder: Daten und Pipeline (seit V4.1).** Dateiname `motiv-ort.jpg`, alt-Text mit Motiv
  und Ort, Ort **nie raten**, sondern den Betreiber fragen. Jedes Foto: EXIF-Drehung anwenden, in
  sRGB umrechnen (das Kassandra-Foto war Display P3), längste Seite 1500 px, JPG q82 progressiv **ohne
  EXIF/GPS/ICC**, dazu WebP q80 in 480/960/voller Breite (unter 1100 px Breite nur 480/voll).
  Galerie-HTML (Startseite und Unterseite), JSON-LD (Person, VideoObject, ImageObjects mit
  `contentLocation`, ImageGallery, BreadcrumbList) und `sitemap.xml` wurden aus **einer** Bildliste
  erzeugt. Das Skript liegt lokal unter `werkzeug-fotos/build.py` (gitignored, wie `drohne-quelle/`),
  Aufruf mit Pillow: `python build.py --neu`. Zuschnitte für `og:image`: `werkzeug-fotos/og.py`.
  Wer ohne Skript ein Foto ergänzt, muss es an **allen** Stellen eintragen (Galerie, ImageObject auf
  der jeweiligen Seite, `associatedMedia`, Sitemap). Prüfen auf Metadaten:
  `exiftool -r -if '$EXIF:all or $XMP:all or $GPS:all' -p '$Directory/$FileName' assets`
  (darf nur `assets/signatur/portrait.png` mit reinem sRGB-Profil melden, das ist unkritisch).
- **Galerie-Reihen (seit V4.2, Betreiber: „keine Lücke, kein Zufall“):** Zwei Modi in
  `justifyGallery`. **Startseite (`data-fill`):** Im HTML stehen alle 16 Fotos in fester Reihenfolge
  (die vier Lieblingsfotos zuerst, dann wie auf der Unterseite). JS füllt Reihen gierig, bis eine Reihe
  nicht höher als die Zielhöhe ist, und zeigt nur volle Reihen: unter 900 px Rasterbreite 2 Reihen,
  darüber 1 Reihe. Der Rest bekommt `hidden` (wird dank `loading="lazy"` nicht geladen). Gemessen:
  375 px → 4 Fotos, 768 px → 6, 1024 px → 3, 1280 px → 4. **Kein Zufall** (Betreiber: zu verwirrend).
  Ohne JS zeigt CSS die ersten 4 (`.gallery-grid[data-fill]:not(.is-justified) .gallery-item:nth-child(n+5)`).
  Die Großansicht blättert durch alle 16, auch die ausgeblendeten. **Unterseite (ohne `data-fill`):**
  Alle Fotos bleiben, die Aufteilung auf Reihen kommt aus einer kleinen dynamischen Programmierung,
  die Σ (Reihenhöhe − Zielhöhe)² minimiert. Jede Reihe ist voll breit, kein Foto steht allein in
  einer kurzen letzten Reihe. Reihenhöhe höchstens doppelte Zielhöhe.
- **Projekt-Teaser:** Das Bild auf der Startseite wird **nicht beschnitten** (Betreiber: der Teller muss ganz zu sehen sein).
- **Projekt-Unterseiten (seit V4.4):** Eine Seite pro Projekt unter `projekte/<name>/`, Szenen mit
  `.scene--case`, Bausteine `.case-*` in `style.css`. Bilder in `assets/<projekt>/` nach der
  Galerie-Pipeline, Titelbild zusätzlich in 2000 px. Reels sind **selbst gehostet** (`<video controls
  preload="none">`, 720×1280, kein YouTube, kein Instagram-Embed, daher keine Einwilligung nötig),
  die End-Card mit Öffnungszeiten ist weggeschnitten. Die Fotos vom Dreh mit Oskar im Bild haben
  bewusst kein ImageObject mit Urhebervermerk. **Kein Gewerbe:** beschreiben, was gemacht wurde, nichts
  anbieten. Die Essensfotos stehen in zwei Rastern, sonst wären sie am Desktop eine einzige kleine Reihe.
- **Link-Seite `/links/` (seit V5.7):** Hauptziel ist „Schreib mir“, daher ist das der einzige rote
  Button. Alle sechs Buttons müssen auch im kleineren Fenster der App-Browser ohne Scrollen sichtbar
  sein (gemessen bis 390×664). Externe Links öffnen bewusst **im selben Tab** (kein `target="_blank"`),
  weil neue Tabs in den Browsern von Instagram und TikTok hängen können. Portrait:
  `oskar-knapp-portrait-klein-320.webp`, quadratischer Ausschnitt aus dem About-Portrait
  (900×1200, Bereich 150/0 bis 750/600). `/#kontakt` landet bei 390 und 430 px beim Formular, auch
  langsam (bei 430 px langsam rund 110 px zu weit, Formular trotzdem sichtbar). Bei 320 px (iPhone SE 1. Gen)
  landet man meist rund 190 px zu hoch, weil die Seite nach dem Sprung noch wächst, und muss ein Stück
  scrollen. Bestand schon vorher (`main.js` unverändert), offen gelassen.
- **Weg aus dem Instagram-Browser (`links/links.js`, seit V5.8):** Im eingebauten Browser von Instagram
  öffnen Links zu YouTube und TikTok meist nur die Webseite statt der App. Links mit `data-handoff` rufen
  deshalb **nur im Instagram-Browser auf iPhone und iPad** (User-Agent) `instagram://extbrowser/?url=…` auf.
  Instagram fragt nach und öffnet den Standardbrowser, von dort kann die App übernehmen. Die Adresse ist
  **inoffiziell** und kann jederzeit wegfallen (Quelle: plugwith.me, Stand Dezember 2026). Deshalb der Rückfall:
  Passiert 2 s nichts, öffnet sich der normale Link, ein zweiter Tipp öffnet ihn sofort. Lief der Timer viel
  zu spät, war Instagram im Hintergrund, dann hat es geklappt (iOS hält Timer an, `visibilitychange` kommt dort
  nicht immer). Kein `x-safari-https://`, das ist in Instagram unzuverlässig. „Schreib mir“, Website, Aurum und
  Instagram bleiben normale Links. Funktioniert der Umweg nicht mehr: `data-handoff` und `links.js` entfernen.
- **Kontaktseite `/kontakt/` (seit V5.9):** Wer den QR-Code scannt, soll den Kontakt mit einem Tipp speichern.
  Bei 375×667 ist die ganze Seite ohne Scrollen sichtbar. Unter dem roten Knopf steht eine Liste (`.kontakt-list`,
  `.kontakt-row`) mit den echten Daten statt Rahmen-Buttons, jeder Link mit `aria-label` („Anrufen: …“).
  Keine sichtbare Footer-Version (Ausnahme, s. „harte Regeln“). Der rote Knopf verlinkt die `.vcf` **ohne** `download`-Attribut,
  damit iPhones direkt die Kontaktansicht öffnen. Seine Schrift ist Archivo 700 in 1,25 rem statt Mono, nicht in Großbuchstaben: Papier auf Rot
  hat nur 3,95:1, das reicht erst ab großer Schrift. Keine Klicks zählen, sonst muss die Datenschutzerklärung
  geändert werden. Keine Wohnadresse, weder auf der Seite noch in der vCard.
- **Kontaktseite, Aufteilung und Farben (seit V6.0):** Goldener Schnitt wie auf der Visitenkarte. Oben 38,2 % fast weiß
  (`.links-main`, `min-height: 38.2svh`) mit Foto, Name und Knopf, unten 61,8 % Navy (`.kontakt-panel` und Footer) mit der
  Liste in Weiß. `.kontakt-page` überschreibt `--paper` und `--red` nur für diese Seite, auch `theme-color` ist dort `#FCFCFA`.
  Karminrot `#A62C37` stammt aus Sanzo Wadas Kombination 245 (mit Dark Tyrian Blue, fast gleich wie das Navy der Website).
  Der Fokusrahmen ist auf Navy weiß, Karminrot hätte dort nur 1,9:1. Kontraste: Weiß/Navy 13,1:1, Papier/Karminrot 6,7:1.
  Bei 320×568 braucht der Inhalt mehr Höhe als das Fenster, dort wird gescrollt (rund 64 px).
- **Kontaktseite, Seitenhintergrund (seit V6.1):** `html` und `body` sind auf `/kontakt/` absichtlich Navy, sonst zeigt
  Safari am iPhone unter dem Navy-Teil hinter der Adressleiste einen hellen Streifen. Das helle Papier liegt deshalb auf
  `.links-main` (volle Breite). `.kontakt-top` (fixiert) hält den Bereich hinter der Uhrzeit hell.
  **Safari ab iOS 26 ignoriert `theme-color`.** Es nimmt die Hintergrundfarbe des obersten fixierten Elements am Rand, sonst
  die von `body` (WebKit, `LocalFrameView::fixedContainerEdges`). Deshalb muss `.kontakt-top` **über** der
  Körnung `body::after` liegen (`z-index: 9999` gegen 9998, sonst findet Safari nur die fast durchsichtige Körnung),
  höher als 10 px sein (0,75 rem) und die volle Breite haben. Kein `pointer-events: none` setzen.
- **vCard `kontakt/oskar-knapp.vcf`:** Version 3.0, UTF-8 ohne BOM, CRLF, Zeilen höchstens 75 Byte (Folgezeilen
  beginnen mit einem Leerzeichen). Nicht im Editor mit LF speichern. Instagram steht als
  `item1.URL` mit `item1.X-ABLabel` drin. `X-SOCIALPROFILE` ist seit V6.1 entfernt, weil es im iPhone-Kontakt ein
  leeres Feld „instagram“ erzeugte. Nicht wieder einbauen. Foto: Ausschnitt 207/0 bis 687/480 aus
  `assets/oskar-knapp-portrait.jpg`, 400×400, JPEG q85, 22,5 KB. Ändern sich Nummer, E-Mail oder Instagram,
  Seite **und** vCard nachziehen. Bereits gespeicherte Kontakte aktualisieren sich nicht.
- **Navy (seit V5.9): Navy ist Fläche, nie Schrift.** `--navy` steht nur in `.hero-statement`, `.embed`,
  `.project-link`, `.gallery-item`, `.gallery-more:hover` (gemeinsame Regel mit der ausgebauten `.journey-cta:hover`),
  `.submit:hover` und `.links-button:hover`/`:active` (dort auch der Rahmen). Alles andere bleibt `--ink`.
  `--night` ist so dunkel, damit der rote Bildzähler der Großansicht 4,5:1 erreicht.
  `::backdrop` trägt den Wert fest, weil ältere Browser dort keine Variablen aus `:root` kennen. Die Drohne
  bleibt neutral grau (echte Gerätefarbe, Standbild und 3D müssen gleich aussehen).
  Kontraste: Anthrazit/Papier 15,8:1, Papier auf Navy 12,0:1, Grün/Papier 5,8:1, Rot/Papier 3,95:1.
- **GoatCounter:** `assets/vendor/goatcounter.js` ist unverändert `public/count.js` aus
  `github.com/arp242/goatcounter`, Tag v2.7.0. Konto: `oskarknapp.goatcounter.com`. Selbst-Hosting laut Doku erlaubt, der
  Endpunkt `/count` bleibt kompatibel. Eingebunden mit `async` als letzte Zeile vor `</body>`, auf allen Seiten gleich.
  **Nicht in den `<head>` verschieben:** Das Skript bindet die Klicks sofort beim Start, auf `/links/`
  könnten die Buttons dann noch fehlen. Eigene Aufrufe ausschließen: `https://oskarknapp.at/#toggle-goatcounter`
  einmal pro Browser öffnen (nochmal öffnen schaltet wieder ein) oder in GoatCounter unter Settings →
  Tracking → „Ignore IPs“. Klick-Namen: `links-schreiben`,
  `links-website`, `links-aurum`, `links-youtube`, `links-instagram`, `links-tiktok`. `data-goatcounter-title`
  ist nötig, sonst schickt das Skript das HTML des Buttons mit. Der E-Mail-Textlink wird nicht gezählt.
  Derselbe Besucher zählt pro Name nur einmal in acht Stunden (beim Testen beachten). In GoatCounter
  muss das Speichern einzelner Seitenaufrufe **aus** bleiben, sonst stimmt der Datenschutz-Absatz nicht.
- **Favicon:** „OK“ in IBM Plex Mono 600, in Pfade umgewandelt, Größe 38 von 64 (vorher 28, bei 16 px
  kaum lesbar). PNGs und ICO sind aus `favicon.svg` gerendert, bei Änderungen alle vier neu erzeugen.
- **Showreel-`VideoObject`:** `contentUrl` ist die Datei im Repo, `thumbnailUrl` das Standbild
  `assets/showreel-poster.jpg` (erstes Bild, `ffmpeg -i assets/show_reel.mp4 -frames:v 1
  -map_metadata -1 -q:v 3`), `uploadDate` ist der erste Commit der Datei
  (`75b0bd6`, 2026-07-23T12:45:14+03:00), `duration` PT31S.

---

## 3D-Drohne: Herkunft, Lizenz, Aufbereitung

**Quelle:** Printables, Modell 325787 „DJI Mavic 3 Classic Drone",
https://www.printables.com/model/325787-dji-mavic-3-classic-drone/files (zwei STL: folded, unfolded).

**Lizenz laut Printables:** Creative Commons, Public Domain (CC0). Keine Namensnennung nötig,
Bearbeitung und kommerzielle Nutzung erlaubt. Deshalb steht nichts im Impressum.

**⚠️ Bekanntes Risiko (Betreiber-Entscheidung vom 11.11.2026):** Der Hochlader ist laut Printables
**nicht der Urheber** („The user re-uploaded this model") und schreibt selbst, dass er die Modelle
von der offiziellen DJI-Website genommen und von GLB nach STL umgewandelt hat. Gemeinfrei erklären
kann nur der Rechteinhaber, die CC0-Angabe ist also nicht belastbar, die Rechte liegen vermutlich
bei DJI. Der Betreiber hat entschieden, das Modell trotzdem zu nutzen. Verlangt DJI die Entfernung:
`assets/drohne/mavic-3-classic.glb` und die drei WebP-Standbilder löschen und durch ein eigenes
Modell ersetzen. Die Szene funktioniert auch nur mit Standbild.

**Rohdateien und Skripte liegen nicht im Git:** `drohne-quelle/` steht in `.gitignore` (GitHub Pages
veröffentlicht sonst alles). Dort liegen lokal die beiden STL und unter `drohne-quelle/werkzeug/`
die Aufbereitungs-Skripte (`rig.py`, `build.py`, `render.py`, `drohne-entry.js`) samt `drohne.blend`.

**Befund zum Modell:** Mit feiner Verschmelzung (0,02 mm) zerfällt es in 173 Einzelteile. Arme,
Motoren und jedes Propellerblatt sind eigene Teile. (Bei grober Verschmelzung ab 0,5 mm wirken Rumpf
und Arme wie ein Netz, das war ein Messfehler in der ersten Analyse.) `rig.py` vergleicht beide
Dateien, ordnet jedes Teil dem Rumpf oder einem Arm zu und berechnet daraus Drehachse, Winkel und
Gelenkpunkt: vordere Arme 110° um eine fast senkrechte Achse, hintere rund 174° um eine schräge
Achse, die Blätter falten um ihre Stifte (rund 89° bis 100°). Die linken vorderen Blätter sind aus
der rechten Seite gespiegelt, weil die Quelle dort nicht exakt symmetrisch ist.

**Aufbau des GLB (Namen werden in `startDrone()` ausgewertet):** `Drohne` → `Rumpf` und vier Gelenke
`Arm_FR`, `Arm_FL`, `Arm_RR`, `Arm_RL` (F vorne, R hinten, dann rechts/links) → je `Prop_xx` →
zwei `Blatt_xx_n` und `Nabe_xx_Netz`. **Die Nabe dreht mit (seit 12.11., Betreiber-Hinweis):** An
der echten Mavic 3 sitzen die Blätter auf einer Schnellwechsel-Nabe, die per Drücken und Drehen auf
den Motor gesteckt wird und mit ihm rotiert. `build.py` hängt deshalb jedes Teil, dessen
Schwerpunkt weniger als 0,5 mm neben der Propellerachse liegt und das höchstens 22 mm unter der
Nabenmitte beginnt, an `Prop_xx`: Blatthalterung mit den drei Stiften (schwarz wie die Blätter),
Grundplatte, zwei Ringe, Motorglocke und Welle. Das eigentliche Motorgehäuse liegt 2,1 mm neben
der Achse und bleibt am Arm. Gelenke sind leere Knoten mit `extras`: `fold_axis` + `fold_angle` (Radiant,
Faltung von aufgeklappt nach zusammengeklappt) bzw. `spin_axis`. Die Netze hängen als Kinder
darunter. **Das ist nötig**, weil die meshopt-Quantisierung den Ursprung von Blatt-Knoten mit Netz
verschiebt und die Gelenkpunkte sonst verloren gehen. Koordinaten: Y oben, Vorderseite Richtung
−Z, Meter, deshalb Export mit `export_yup=False`. Farben: Gehäuse `#46484B` matt, Propeller
`#151617`, Kamera `#1D1E20`, Linse `#060607`. Kein Rot.

**Befehle (Stand V3.5, Blender 4.4.3, three 0.187.0, esbuild 0.28.2, @gltf-transform/cli 4.5.1):**

```
B=/Applications/Blender.app/Contents/MacOS/Blender
W=drohne-quelle/werkzeug

$B -b --factory-startup --python $W/build.py -- \
  "drohne-quelle/dji mavic 3 classic unfolded.stl" \
  "drohne-quelle/dji mavic 3 classic folded.stl" $W/out 0.5

npx @gltf-transform/cli meshopt $W/out/drohne-roh.glb assets/drohne/mavic-3-classic.glb --level medium

$B -b $W/out/drohne.blend --python $W/render.py -- $W/out/still.png 0 1600 1200 160 hero
for w in 480 960 1600; do
  cwebp -q 84 -alpha_q 92 -m 6 -resize $w $((w*3/4)) $W/out/still.png -o assets/drohne/mavic-3-classic-$w.webp
done

npx esbuild $W/drohne-entry.js --bundle --minify --format=esm --target=es2020 \
  --legal-comments=inline --outfile=assets/vendor/three-drohne.min.js
```

`build.py` halbiert die Dreiecke (Faktor `0.5`, Ergebnis rund 66.000) und schreibt `drohne-roh.glb`
plus `drohne.blend`. Für esbuild muss `three` installiert sein (`npm i three esbuild` in einem
Ordner **außerhalb** des Repos, `drohne-entry.js` dorthin kopieren). Das Bündel enthält nur
`WebGLRenderer`, `Scene`, `Group`, `PerspectiveCamera`, `HemisphereLight`, `DirectionalLight`,
`Vector3`, `Mesh`, `RingGeometry`, `MeshBasicMaterial`, `DoubleSide` (die vier letzten seit V3.8 für
die Propeller-Unschärfe), `GLTFLoader` und `MeshoptDecoder`.

**Größen:** GLB 597 KB (Budget 800), three.js-Bündel 649 KB roh, 164 KB gzip (Budget 200).

**Kommentar-Regel und Vendor-Dateien:** `assets/vendor/three-drohne.min.js` und
`assets/vendor/anime.esm.min.js` behalten ihre Copyright-Hinweise (MIT verlangt sie). Die Regel
„kein Kommentar" gilt für die eigenen Dateien, nicht für diese fremden Dateien. Dasselbe gilt für
`assets/vendor/goatcounter.js` (ISC-Lizenz, Hinweis im Dateikopf).

---

## Arbeitsprotokoll

**Zweck:** Gedächtnis über Sessions hinweg. Künftige Aufgaben zuerst hier abgleichen, statt das
Repo neu zu indizieren. **Nach jeder erledigten Aufgabe pflegen:** „Aktueller Stand" anpassen,
Erledigtes aus „Offene Punkte" streichen, neuen Eintrag in „Historie" (oben = neu) ergänzen.
Reine Doku-Änderungen an dieser Datei brauchen **keinen** Versions-Bump (der Footer-Marker betrifft
nur die sichtbare Seite).

### Aktueller Stand (Stand 2026-12-31)
- **V6.4 (2026-12-31): Hero-Name auf schmalen Handys.** OSKAR und KNAPP stehen ab 320 px in je einer Zeile. Merge erst nach
  Freigabe durch den Betreiber.
- **V6.3 (2026-12-31): „Filmemacher und Fotograf | Loosdorf bei Melk“ statt „Videograf“ und „Mostviertel“ im sichtbaren
  Text.** In der SEO bleibt „Videograf“. Regel und Ausnahmen s. „harte Regeln“.
- **V6.2 (2026-12-31): Bereich hinter der Uhrzeit auf `/kontakt/` wieder hell.** Test am iPhone durch den Betreiber offen.
- **V6.1 (2026-12-31): Korrekturen an `/kontakt/` fürs iPhone.** Navy bis unter die Safari-Leiste, leeres Feld
  „instagram“ im Kontakt weg. Unten am iPhone bestätigt, oben war es
  danach auch Navy (behoben in V6.2).
- **V6.0 (2026-12-31): Navy auf `/kontakt/`.** Oben 38 % fast weiß, unten 62 % Navy, Knopf in Karminrot. Gilt nur für
  diese Seite. Live seit 2026-12-31 (PR #66).
- **V5.9 (2026-12-31): Kontaktseite `/kontakt/` und Navy.** Neue Seite mit vCard für den QR-Code auf der
  Visitenkarte, dunkle Flächen in Navy (Schrift bleibt Anthrazit), Papierton `#F6F5EE`. Favicon und Fotos
  unverändert. Details unter „Code-Notizen“. Live seit 2026-12-31 (PR #65).
- **V5.8 (2026-12-30): Umweg aus dem Instagram-Browser** für YouTube und TikTok auf `/links/`. Vom Betreiber
  am 2026-12-30 getestet: Aus Instagram kommt man direkt zu YouTube und TikTok.
- **V5.7 (2026-12-30): Favicon-Dateien, Link-Seite `/links/`, GoatCounter.** Details unter
  „Code-Notizen“. GoatCounter zählt auf allen Seiten. Neue Absätze „Besucherzählung (GoatCounter)“
  und „Widerspruchsrecht (Art. 21 DSGVO)“ in der Datenschutzerklärung.
- **V5.6 (2026-12-30): Umzug von okmedia.at auf oskarknapp.at.** Alle absoluten Adressen (Canonical, OG,
  Schema-IDs, Sitemap, `robots.txt`, `llms.txt`, `CNAME`, Archiv-Blöcke 4 und 6) zeigen auf
  `https://oskarknapp.at/`. **Pfade und Dateinamen bleiben, wie sie sind**, sonst laufen die
  301-Weiterleitungen von okmedia.at (redirect.pizza, nimmt Unterseiten mit) ins Leere. Design, Texte und
  die E-Mail `oskar.knapp@aon.at` unverändert.
- **V5.3 (2026-12-25): blasse Striche unter den Kontaktlinks (Safari am Mac).** Vermutete Ursache: Beim
  Einblenden (`[data-animate]`, 32 px von unten) lässt Safari Reste der roten Unterstreichung stehen. Die
  Elemente laufen jetzt während der Animation auf einer eigenen Ebene (`will-change`), danach werden
  `transform` und `will-change` entfernt. Vom Betreiber in Safari bestätigt: Striche sind weg.
- **V5.2 (2026-12-25): Instagram-Icon korrigiert.** Punkt, Ring und Strichstärke haben jetzt die Verhältnisse
  des Originals (Punkt weiter innen und größer).
- **V5.1 (2026-12-25): Icon-Buttons ohne Rahmen (Wunsch des Betreibers).** Am Handy nur noch die roten Icons,
  linksbündig in einer Zeile, 28 px groß, Tippfläche 44 px.
- **V5.0 (2026-12-25): Kontaktlinks am Handy als Icon-Buttons.** Im `≤800px`-Block stehen E-Mail, YouTube,
  Instagram und TikTok als vier gleich breite Buttons (56 px hoch) in einer Zeile. Der Text ist nur visuell
  versteckt und bleibt für Screenreader da. Der Abstand zum Senden-Button ist kleiner, die leere
  `.form-status` nimmt dort keinen Platz ein. Am Desktop unverändert.
- **V4.9 (2026-12-25): Footer am Handy geordnet.** Im `≤800px`-Block ist der Footer ein Raster: oben die
  Links (44 px hoch), darunter Name links und Version rechts, dann die Ortszeile einzeilig. Der Trennstrich
  im Namen (`.footer-sep`) ist dort ausgeblendet. Am Desktop unverändert.
- **V4.8 (2026-12-24): Pipes statt Schrägstriche.** Alle sichtbaren Trennzeichen auf den fünf Seiten, in
  den Formularmeldungen (`main.js`) und im Handy-Menü (`style.css`) sind jetzt ` | ` statt ` / `
  (Betreiber-Wunsch). Design, Schrift, Timecodes und Texte bleiben unverändert, neue Labels ebenfalls mit
  ` | ` trennen. Seitentitel, OG- und Schema-Daten behalten den Schrägstrich, ebenso die Zählung „3 / 16“ in
  der Großansicht. Komplette Neuentwürfe (dunkel, rot, weiß) hat der Betreiber abgelehnt.
- **V4.4 (2026-12-24): Projekte-Bereich mit Aurum Pöchlarn.** Neue Szene 02 Projekte auf der
  Startseite (`.project--feature`, ein großer Eintrag mit Knopf „ZUM PROJEKT“) und Unterseite
  `projekte/aurum-poechlarn/`. Szenen jetzt: 01 Hero, 02 Projekte, 03 Fotos, 04 Drohne, 05 About,
  06 Kontakt. Nav-Link `PROJEKTE` in Startseite, Fotografie und Unterseite. Die beiden Kurzfilme
  bleiben weiter ausgebaut (Block 6). Details unter „Code-Notizen“, Projekt-Unterseiten.
- **V4.3 (2026-12-02):** Neue Kurzbeschreibung der Startseite (`meta description` und
  `og:description` gleich) und neue Zusammenfassung in `llms.txt` Zeile 3. „selbst gedreht und
  geschnitten“ ist aus allen Meta-, OG- und Schema-Daten raus (Google übernahm es wörtlich in die
  KI-Übersicht). „für Betriebe“ ist erlaubt, weil keine Leistung angeboten wird.
- **V4.2 (2026-11-14):** Startseiten-Galerie zeigt je nach Breite so viele der 16 Fotos, dass die
  Reihen voll sind (feste Reihenfolge, kein Zufall). Unterseite: Reihen gleichmäßig verteilt, keine
  Lücken mehr. Details unter „Code-Notizen“, Galerie-Reihen.
- **V4.1 (2026-11-14): Lokale SEO.** Ziel-Begriffe: Videograf Mostviertel, Videograf Melk/Loosdorf,
  Fotograf Loosdorf/Melk, Drohnenaufnahmen Mostviertel. Neue Texte in Hero, About, Fotos und Drohne,
  Title/Description/OG neu, H1 mit Mono-Zeile, Unterseite `/fotografie/` mit 16 Fotos in vier
  Ortsgruppen (Loosdorf, Melk und Umgebung / Wachau / St. Pölten / Unterwegs), Luftaufnahme
  Schallaburg in der Drohnen-Szene, echte `og:image`, Showreel-`VideoObject`, ImageObjects mit Ort,
  Person-Schema erweitert. Details unter „Code-Notizen“.
- **V4.0 (live seit 2026-11-12):** Sucher-Overlay im Hero ausgebaut, das Showreel läuft wieder ohne
  Einblendungen.
- **V3.9 (live seit 2026-11-12):** Propeller im Standgas, schnell und unscharf nur beim Abheben,
  keine Reaktion mehr auf die Scroll-Geschwindigkeit (weder Drehzahl noch Neigung).
- **V3.8 (live seit 2026-11-12):** Nach dem iPhone-Test des Betreibers („Drohne läuft flüssig"):
  Propeller drehen nach dem Ausklappen schnell mit Unschärfe-Scheiben, Bildzählwerk langsamer.
- **V3.7 (live seit 2026-11-12):** Klappe wieder wie in V3.5 (klein, in der Statuszeile, nach dem
  Senden), anime.js selbst gehostet. Beim Seitenaufbau gibt es damit keinen externen Request mehr.
- **V3.6 (live seit 2026-11-12, Squash-Merge von `feature/v3.6`):** Drohnen-Fix (kein Sprung,
  früher, 900 ms), Drohne am Handy in 3D, Abheben, Showreel 2,4 MB mit Poster, NACHT im Slug,
  Bildzählwerk, beschriftete Klappe beim Senden, Großansicht der Fotos. Sicherungspunkt davor:
  Git-Tag `vor-v3.6` (auf `96f471e`, auch auf GitHub). Details unter „Code-Notizen".
- **Bewegung (V3.5, live seit 2026-11-12, Squash-Merge von `feature/bewegung`):** Sucher-Overlay im Hero, Filmkamera als
  Scroll-Fortschritt (Desktop), Klappe im Kontaktformular, neue Szene 03 Drohne mit 3D-Modell.
  Details unter „Code-Notizen" und „3D-Drohne". Sicherungspunkt vor dem Umbau: Git-Tag
  `vor-animationen` (auf `5501cac`, auch auf GitHub).
- **Live-Version:** **V6.4** (`v=6.4`, s. o.). **Versionsschema seit V3.0:
  Schritte von 0.1** (V2.9 → V3.0 → V3.1 …), s. „Konventionen". (Ablauf: … → V2.9 =
  E-Mail-Live-Prüfung → V3.0 = Texte + Pflichtfeld Nachricht → V3.1 = Szenenkopf einzeilig →
  V3.2 = Papierton fast weiß → V3.3 = Untertitel aus → V3.4 = Projekte-Szene ausgebaut →
  V3.5 = Bewegung: Sucher-Overlay, Filmkamera, Drohnen-Szene, Klappe → V3.6 = Drohnen-Fix,
  Drohne am Handy, Abheben, Showreel klein, Slug-Tageszeit, Zählwerk, Klappe, Großansicht →
  V3.7 = Klappe zurück auf V3.5, anime.js selbst gehostet → V3.8 = Propeller-Unschärfe,
  Zählwerk langsamer → V3.9 = Standgas, schnell nur beim Abheben → V4.0 = Sucher-Overlay weg →
  V4.1 = lokale SEO, Unterseite Fotografie → V4.2 = Galerie-Reihen immer voll →
  V4.3 = neue Kurzbeschreibung Startseite → V4.4 = Projekte-Bereich mit Aurum Pöchlarn →
  V4.5 = Aurum ohne Gimbal-Foto → V4.6 = Gimbal-Foto wieder drin →
  V4.7 = Entenfoto links zugeschnitten →
  V4.8 = Pipes statt Schrägstriche → V4.9 = Footer am Handy geordnet →
  V5.0 = Kontaktlinks am Handy als Icon-Buttons →
  V5.1 = diese Buttons ohne Rahmen →
  V5.2 = Instagram-Icon korrigiert →
  V5.3 = blasse Striche unter den Kontaktlinks in Safari →
  V5.4 = Schaum-Satz bei Aurum neu →
  V5.5 = Aurum ohne den Satz zum Feinschliff →
  V5.6 = Umzug auf oskarknapp.at →
  V5.7 = Favicon-Dateien, Link-Seite, GoatCounter →
  V5.8 = Umweg aus dem Instagram-Browser →
  V5.9 = Kontaktseite mit vCard, Navy →
  V6.0 = Navy auf der Kontaktseite →
  V6.1 = Kontaktseite: Safari-Leiste, vCard ohne leeres Feld →
  V6.2 = Kontaktseite: hinter der Uhrzeit hell →
  V6.3 = Filmemacher und Fotograf, Loosdorf bei Melk →
  V6.4 = Hero-Name auf schmalen Handys einzeilig.)
- **⚠️ Projekte-Szene ist ausgebaut (seit V3.4, Datenschutz):** Die zwei Kurzfilme („Was kommt
  danach?" / Postcard-Challenge und ALLEIN) sind **nicht** auf der Seite, solange die
  Datenschutzvereinbarungen mit den beteiligten Personen nicht unterschrieben sind. Der komplette
  Stand liegt in **„Ausgeblendete Inhalte" Block 6** (HTML, JSON-LD, llms.txt-Zeilen,
  Thumbnail-Wiederherstellung, Checkliste). Auf ein „hol die Projekte zurück" hin: Block 6
  abarbeiten. **Derzeit ist damit kein `[data-yt]` mehr im HTML** — die Embed-Mechanik in
  `main.js` bleibt aber vollständig erhalten.
- **YouTube-Embeds:** Klick-zu-Laden über `youtube-nocookie.com`, Autoplay nach dem Klick,
  **Untertitel standardmäßig aus** (seit V3.3, Details unter „Code-Notizen"). Der CC-Button im
  Player bleibt bedienbar. Aktuell ohne Video auf der Seite (s. o.).
- **Szenenköpfe:** Slug und Timecode stehen auf **jeder** Breite in einer Zeile (Betreiberwunsch,
  V3.1). Szene 04 heißt dafür „INT. SCHNITT" statt „INT. SCHNITTPLATZ". Die Schriftgröße rechnet
  sich aus der Viewportbreite, Details unter „Code-Notizen".
- **Szenen-Nummerierung aktuell (seit V3.5):** 01 Hero, 02 Fotografie, **03 Drohne** (`#drohne`,
  `EXT. LUFTRAUM / TAG`, TC 00:03:05:10), 04 About, 05 Kontakt. Die Timecodes der alten Szenen sind
  unverändert. **Die Nummern in den Archiv-Blöcken 5 und 6 stammen aus der Zeit vor der
  Drohnen-Szene:** Beim Wiedereinbau der Projekte wird es 02 Projekte / 03 Fotografie / 04 Drohne /
  05 About / 06 Kontakt, mit der Journey (zwischen About und Kontakt) noch eine Nummer mehr.
- **Kontaktformular:** Nachrichtenfeld **ohne Zeichenlimit und ohne Zähler** (seit V28, Betreiber-
  wunsch). Kurz gab es beides (V26/V27) — falls es je zurück soll, steht der komplette Stand in
  PR #28 + #29 bzw. in den Historie-Einträgen zu V26/V27.
  **E-Mail-Feld mit Live-Prüfung (seit V29):** grüner Haken im Feld sobald die Adresse gültig ist,
  roter Hinweis mit Grund erst nach Verlassen des Feldes, Tippfehler-Vorschlag bei bekannten
  Domains (`gmial.com` → `gmail.com`, anklickbar). Name und Nachricht bekommen **keine** Live-
  Prüfung — dort gibt es inhaltlich nichts zu prüfen (Betreiber-Entscheidung); beide sind aber
  `required`, und seit V3.0 blockt `setupForm()` zusätzlich eine Nachricht aus reinen Leerzeichen
  (die rutscht durch die native `required`-Prüfung). Details unter „Code-Notizen".
- **Papierton: seit V5.9 `#F6F5EE`. Vorgeschichte, `#FAF7F1` (V3.2 bis V5.8):** Betreiberwunsch „fast weiß, bisschen beige noch".
  Ungefähr die Mitte zwischen dem vorigen `#F2EDE4` und Weiß, der warme Stich bleibt erhalten
  (R250 G247 B241 — ~9 Punkte Spanne zwischen Rot- und Blaukanal, vorher 14). Vorgeschichte:
  `#E8E6E1` → `#F2EDE4` (V25, „Richtung gelbliche Oka-Töne") → `#FAF7F1` (V3.2). Mitgezogen:
  `<meta name="theme-color">` und die helle Textfarbe im Favicon-Data-URI in allen drei
  HTML-Dateien. Die dunklen Töne (`#181714`, `#23211E`) bleiben unverändert, ebenso
  `placehold.co`-URLs (Platzhalter, verschwinden ohnehin).
- **Lighthouse (23.07.26, Moto G Power / Slow 4G):** Performance 94, Accessibility 92,
  Best Practices 100, SEO 100, Agentic Browsing 2/3 → **nach V20-ARIA-Fix 3/3 erwartet**.
  Bewusst offen gelassen: **Kontrast** (Signalrot `#E63321` auf Papier — mit dem hellen V3.2-Papier
  4,04:1 statt 3,71:1 (V25) bzw. 3,46:1 (davor), weiterhin knapp unter AA 4,5:1 für kleinen Text bei
  `.tc`/`.scroll-hint`/`.journey-cta`) — Betreiber will das helle Brand-Rot
  behalten, Accessibility bleibt daher bei 92. **Performance-Hebel liegen beim Betreiber:**
  Hero-`show_reel.mp4` ist 3,8 MB (LCP-Element, LCP 3,1 s) → Kompression + `poster`-Still nötig
  (in Sandbox mangels ffmpeg nicht machbar); Cache-TTL/CSP/HSTS sind GitHub-Pages-Serverconfig.
- **Hero-Showreel:** `assets/show_reel.mp4` (seit V3.6 2,4 MB, 1280×720/16:9, 25 fps, Poster inline, s. „Code-Notizen“)
  läuft als `<video autoplay muted loop playsinline>` — stumm, automatisch, Endlosschleife, selbst
  gehostet (kein externer Request, DSGVO-konform). `main.js`/`setupHeroVideo()` stoppt die
  Wiedergabe bei `prefers-reduced-motion` (erster Frame als Standbild). Poster seit V3.6.
  Frame-Verhältnis: **16:9 (Originalformat, kein Zuschnitt)** — Betreiber wollte das Video im
  Originalformat. CSS: `.hero-frame img, .hero-frame video { aspect-ratio: 16/9; height: auto;
  object-fit: cover }` (`height: auto` überschreibt den `width`/`height`-Attribut-Hint am
  `<video>`, damit `aspect-ratio` greift). `<video>`-Attribute `1280×720`. Grund `#181714`.
- **Galerie (seit V4.1):** 16 Fotos als WebP in 480/960/voller Breite + JPEG-Fallback via
  `<picture>` (`srcset`/`sizes`), alle ohne EXIF/GPS. Dateinamen nach `motiv-ort.jpg`
  (z. B. `stift-melk-im-winter.jpg`). Startseite hat seit V4.2 alle 16 im HTML (Stift Melk,
  Storchennest Loosdorf, Weinberge Spitz, Smaragdeidechsen Pielach zuerst) und zeigt je nach Breite
  so viele, dass die Reihen voll sind. Die Unterseite zeigt alle. Die alten Namen (z. B.
  `see-abenddaemmerung.jpg`) gibt es nicht mehr. CSS-Absicherung: `.gallery-item picture { display: contents }`.
  **Orte laut Betreiber:** Feld am See (Kärnten), Affenberg Landskron (Kärnten), Flugplatz Völtendorf
  bei St. Pölten, Storchennest und Biene in Loosdorf, Domplatz St. Pölten, Smaragdeidechsen an der
  Pielach bei Melk, Landhausviertel St. Pölten, Himmelstreppe bei Matzersdorf (Katastralgemeinde der
  Stadt St. Pölten, **nicht** Bezirk St. Pölten-Land und nicht Pielachtal), Schallaburg „bei
  Loosdorf“, Rapsfeld „bei Hürm im Alpenvorland“, Kassandra (Chalkidiki, Griechenland).
- **`llms.txt`** liegt im Repo-Root (Entitäts-Zusammenfassung, ohne kommerzielle Angebote), seit V4.1
  mit Unterseite Fotografie, Drohne und Preis im Urkunden-Wortlaut.
- **Schema.org:** Startseite `@graph` = **`Person`** (jobTitle „Videograf und Fotograf“, Adresse nur
  Loosdorf/3382/Niederösterreich/AT, `knowsAbout`, `hasCredential` A1/A3, `award`, `subjectOf`
  Schulartikel, `sameAs` inkl. Linktree), **`WebSite`**, **`VideoObject`** Showreel und ImageObjects
  für alle 16 Fotos (seit V4.2 stehen alle im Startseiten-HTML). Unterseite: `ImageGallery`, `BreadcrumbList`, 16
  ImageObjects mit `contentLocation`. Die zwei Kurzfilm-`VideoObject` (ALLEIN = `QDq6b3w08eM`,
  „Was kommt danach?" = `5XbbUtZ45v0`) liegen weiter mit der Projekte-Szene im Archiv (Block 6).
- **About-Portrait:** Echtes Foto `assets/oskar-knapp-portrait.jpg` (900×1200, 3:4, ~137 KB JPEG,
  EXIF entfernt) im `.about-portrait`-`<figure>`; CSS erzwingt `aspect-ratio: 3/4; object-fit: cover`.
  Betreiber lud das Original als `DSC05657.jpg` (3497×4663) auf `main`; jeweils auf 900×1200
  verkleinert, umbenannt, Original entfernt. **Seit V23** die verbesserte Fassung (Hintergrund/
  Steinwand weichgezeichnet → Fokus auf Person), gleiche Verarbeitung.
- **Hero-Bild → -Video:** Der Platzhalter im Hero ist seit V17 durch das Showreel-Video ersetzt
  (s. o.). Das frühere `<img fetchpriority="high">` gibt es dort nicht mehr.

### Offene Punkte (TODO)
- **Schriftzug auf schmalen Handys: erledigt (V6.4)**, s. „Code-Notizen“, Hero-Name.
- **Kontrast von kleinem Rot:** Rot auf Papier hat 3,95:1 (vor V5.9 4,04:1) und liegt damit unter 4,5:1.
  Betrifft Timecodes, `.project-meta`, `.scroll-hint`, Überschriften in Impressum und Datenschutz, Fehlermeldungen im Formular und
  die roten Knöpfe außer auf `/kontakt/`. Mit `#E63321` ist 4,5:1 auf keinem hellen Grund erreichbar
  (auf Weiß 4,32:1). Entscheidung beim Betreiber.
- **vCard am echten Handy testen (V5.9 ist live):** iPhone und Android, Kontakt speichern, Foto und Instagram prüfen.
- **Linktree entfernen, sobald der Betreiber Linktree abschaltet (nicht vorher):** `sameAs` im
  Person-Schema von `index.html` und die Zeile unter „Profile“ in `llms.txt`.
- **Aurum:** Reels „Gemüse“ (ab 3.1.2027) und „Ein Teller entsteht“ (ab 10.1.2027) ergänzen, sobald
  sie auf Instagram online sind. Vorher nicht ins Repo legen, es ist öffentlich.
- **Domain-Umzug (V5.6), offen beim Betreiber:** Nach dem Merge Custom Domain in den GitHub-Pages-
  Einstellungen auf `oskarknapp.at` stellen und DNS umstellen (die `CNAME`-Datei allein bewirkt nichts,
  s. „Domain-Einstellung GitHub Pages“), HTTPS erzwingen. Im Web3Forms-Konto prüfen, ob „Restrict to
  Domain“ aktiv ist (Pro-Funktion): Falls ja, `oskarknapp.at` eintragen, sonst lehnt der Dienst das Formular
  ab. Danach eine echte Testnachricht senden.
- **Search Console nach dem Umzug (Betreiber):** `https://oskarknapp.at/` und
  `https://oskarknapp.at/fotografie/` per URL-Prüfung zur Indexierung einreichen, Sitemap neu
  einreichen, Rich-Results-Test und Schema-Validator auf beiden URLs laufen lassen.
- **Luftbild in der Drohnen-Szene: erledigt (V4.1)** mit `luftaufnahme-schallaburg` (gleiche Dateien
  wie in der Galerie, kein eigener `assets/drohne/luftbild.jpg`).
- **„Stand 11/2026" in der Drohnen-Szene** ist fester Text. Ändern sich Flugzeit (14 h), Strecke
  (124 km) oder Flüge (107), Zahlen **und** Stand in `index.html` nachziehen.
- **Lizenz des Drohnen-Modells ist nicht belastbar** (Herkunft DJI, s. „3D-Drohne"). Spätestens
  vor der Gewerbeanmeldung neu bewerten.
- **`og:image` erledigt (V4.1):** echte Zuschnitte 1200×630 statt `placehold.co`.
- **Placeholder** (Betreiber liefert Medien selbst): Die 3× Journey-Videos
  (`data-yt="DEINE_YOUTUBE_ID"` + `placehold.co`-Thumbnails) sind **seit V26 nicht mehr auf der
  Seite** — der ganze Journey-Block liegt im Archiv (s. „Ausgeblendete Inhalte" Block 5) und kommt
  mit echten YouTube-IDs zurück. (Hero-Showreel-Still nicht mehr offen: Der Hero zeigt jetzt das Video. Optional könnte
  später ein leichtes `poster="assets/…"`-Still für ersten Eindruck & reduced-motion nachgezogen
  werden.)
- **About-Portrait — erledigt (V22):** Echtes Foto `assets/oskar-knapp-portrait.jpg` (900×1200, 3:4,
  ~140 KB JPEG) ersetzt den Platzhalter; Person-Schema um `image` (absolute URL) ergänzt. Optional:
  `og:image` (1200×630 Querformat, aktuell noch `placehold.co`) auf ein echtes Bild umstellen — ein
  3:4-Portrait eignet sich dafür schlecht, daher separat offen gelassen.
- **VideoObject `uploadDate` — ruht (Szene ausgebaut):** Beide `VideoObject` sind seit V3.4 nicht
  mehr im HTML (Archiv-Block 6). Der folgende Punkt wird erst beim Wiedereinbau wieder aktuell.
  **Tag verfeinern (optional):** Feld ist seit V21 gesetzt, aber nur
  **monatsgenau** (Betreiber bestätigt: „Was kommt danach?" Mai 2026 → `2026-05-01`, „ALLEIN"
  Februar 2026 → `2026-02-01`). Tag `01` ist Konvention. Bei Gelegenheit den echten Tag aus
  YouTube Studio („Veröffentlicht am …") eintragen, Format `JJJJ-MM-TT`. Kein Blocker mehr — die
  kritische Search-Console-Meldung ist behoben.
- **Domain-Einstellung GitHub Pages: erledigt am 2026-11-12, Ursache der „Seite mit
  Weiterleitung"-Meldung gefunden.** In den Pages-Einstellungen stand `www.okmedia.at` als Custom
  Domain, HTTPS war nicht erzwungen. Folge: `https://okmedia.at/` leitete per 301 auf
  `https://www.okmedia.at/` um, obwohl Canonical, `og:url`, Sitemap, `CNAME`-Datei und Schema.org
  alle auf `https://okmedia.at/` zeigen. Google bekam damit für jede kanonische Adresse eine
  Weiterleitung. Umgestellt per API (`gh api -X PUT repos/oskarknapp-at/Personal-Brand/pages
  -f cname=okmedia.at` und `-F https_enforced=true`). Jetzt: `okmedia.at` antwortet direkt mit 200,
  `www` und `http://` leiten auf `https://okmedia.at/` um. **Wichtig:** Bei Deploy per Workflow
  (`build_type: workflow`) zählt nur die Einstellung in GitHub, die `CNAME`-Datei im Repo wird
  ignoriert. Wer die Domain ändert, muss beides gleich halten.
  **Überholt seit V5.6:** Die Seite zieht auf `oskarknapp.at` um, s. „Domain-Umzug“ oben. Dieser Eintrag
  beschreibt den alten Stand.
  **DNS (Stand 2026-11-12, per `dig`):** Apex hat die vier GitHub-A-Records, `www` hat **einen**
  CNAME auf `oskar-knapp.github.io.` (der frühere doppelte CNAME ist weg). Der zeigt noch auf den
  **alten** Account, das Repo liegt unter `oskarknapp-at`. Funktioniert trotzdem, weil GitHub nach
  Hostname zuordnet, sauberer wäre `oskarknapp-at.github.io.` (beim Registrar ändern, beim
  Domain-Umzug auf oskarknapp.at ohnehin fällig).
- **Backlog:** optional AAAA-/IPv6-Records; Journey-Serie zu echtem Content-Hub ausbauen
  (pro Folge Seite/Anchor + VideoObject + Textzusammenfassung).

### Lokal am Mac prüfen (seit V3.5 so gemacht)
- **Playwright ohne Browser-Download:** `npm i playwright-core` in einem Ordner außerhalb des Repos,
  dann `chromium.launch({ channel: "chrome" })`. Das echte Chrome spielt H.264, der Live-Timecode
  ist damit prüfbar (anders als in der Sandbox unten). Web3Forms im Test mit `page.route` mocken.
- **Lighthouse:** `npx lighthouse http://127.0.0.1:PORT/ --only-categories=performance` mit
  `CHROME_PATH` auf das installierte Chrome. **Wichtig:** `python3 -m http.server` liefert **ohne
  gzip** aus, GitHub Pages mit. Für einen fairen Vorher-Nachher-Vergleich einen Server mit gzip
  nehmen und immer den Median aus drei Läufen vergleichen (Einzelläufe schwanken um bis zu 6 Punkte).
- **Messwerte V3.4 → V3.5 (Lighthouse Handy):** mit gzip Performance 96 → 96, LCP vorher und
  nachher gleich (2,70 s in einem Lauf, 2,78 s im Prüfer-Lauf mit Median aus 5). Ohne gzip
  (python-Server) 95 → 94 und 2,93 s → 3,08 s, weil dort die rohen Dateigrößen zählen. HTML +
  CSS + JS zusammen 15,2 KB → 21,0 KB (gzip). Erstaufbau ohne Video im Prüfer-Lauf +25,7 KB,
  davon 20,6 KB Drohnen-Standbild (s. „Code-Notizen").
- **Unabhängiger Prüfer (12.11.2026):** alle 13 Ziel-Kriterien und die Design-Regeln geprüft, kein
  Blocker. Danach Betreiber-Hinweis umgesetzt: die Propeller-Nabe dreht jetzt mit (s. „3D-Drohne").
  Behoben danach: Sprung Standbild → 3D, Leerlauf der Schleife vor dem Ausklappen,
  1200er-Standbild fürs Handy, Einrückung bei „124 km" entfernt, Sucher-Schrift kräftiger
  abgesetzt. Bewusst gelassen: Schweben und Leerlauf-Propeller im Stillstand (Auftrag), roter
  Filmstreifen an der Kamera (Auftrag: Strichzeichnung in Rot und Ink).

### Sandbox-Wissen (spart nächstes Mal Zeit)
- **oskarknapp.at ist seit 2026-12-30 aus der Sandbox erreichbar**, wenn die Cloud-Umgebung „Standard“ läuft
  (Host dort freigegeben). In anderen Umgebungen blockt der Proxy (`curl` gibt `000`), dann prüft der
  Betreiber live oder ein externes Tool (PageSpeed, Rich-Results-Test).
- **Pillow mit WebP** installierbar via `pip3 install --break-system-packages Pillow` (WebP-Support ist da).
- **Bild-Varianten-Konvention:** `assets/<name>-<breite>.webp` (480/960/voll), Original `assets/<name>.jpg`.
- Externe Hosts (`youtube.com`, `placehold.co`, `jsdelivr`) im Playwright-Test mit `page.route(...).abort()` mocken.
- **H.264/MP4 spielt im Sandbox-Chromium NICHT** (Open-Source-Build ohne proprietären Codec:
  `video.canPlayType('video/mp4; codecs="avc1"')` → `""`, `networkState=3`). Das Hero-`show_reel.mp4`
  (avc1) lässt sich hier daher **nicht** end-to-end abspielen — echte Browser (Chrome/Safari/Firefox/
  Edge) können es. Verkabelung/JS trotzdem prüfbar: HTML-Attribute, `setupHeroVideo()`-Logik via
  `newContext({ reducedMotion })`. Playwright global unter `/opt/node22/lib/node_modules` (ESM:
  `import pw from '/opt/node22/lib/node_modules/playwright/index.js'; const { chromium } = pw;`).
- **Gebündeltes ffmpeg** (`/opt/pw-browsers/ffmpeg-1011/ffmpeg-linux`) ist ein Minimal-Build von
  Playwright (kein `lavfi`, kein H.264-Decode/libvpx-Encode) → für Kompression/WebM/Poster **unbrauchbar**.

### Historie (neueste oben)
- **2026-12-31 — Hero-Name auf schmalen Handys einzeilig (V6.4):** Betreiberwunsch. Geprüft bei 320, 340, 360 und 374 px, mit
  und ohne Bewegung und ohne JS. Startseite bei 375, 390 und 1440 px sowie `/kontakt/` und `/links/` mit V6.3 verglichen.
  Version 6.3 → 6.4. Branch `claude/hero-name-schmal`.
- **2026-12-31 — Filmemacher und Fotograf, Loosdorf bei Melk (V6.3):** Betreiberwunsch, sichtbarer Text wie auf der
  Visitenkarte. Texte, Meta- und Schema-Daten auf allen Seiten angepasst, dazu eine kleine CSS-Regel für `.hero-role` bis
  420 px. Alle sieben Seiten bei 320, 375, 390, 430 und 1440 px mit V6.2 verglichen. Nach Freigabe der
  Screenshots auch die Description im Impressum und `llms.txt` umgestellt, dann gemergt. Version 6.2 → 6.3. Branch `claude/filmemacher-loosdorf`.
- **2026-12-31 — Kontaktseite: hinter der Uhrzeit hell (V6.2):** Seit V6.1 war am iPhone auch der Bereich hinter der Uhrzeit
  Navy. Ursache im WebKit-Quellcode gefunden: `.kontakt-top` lag unter der Körnung und war mit 8 px zu flach. Details unter
  „Code-Notizen“. Version 6.1 → 6.2. Branch `claude/kontakt-uhrzeit`.
- **2026-12-31 — Kontaktseite: Safari-Leiste und vCard (V6.1):** Zwei Befunde des Betreibers am iPhone: heller Streifen
  unter dem Navy-Teil und leeres Feld „instagram“ im Kontakt. Details unter „Code-Notizen“. In Chromium bei 320, 375,
  390 und 1440 px mit V6.0 verglichen. Version 6.0 → 6.1. Branch `claude/kontakt-safari`.
- **2026-12-31 — Navy auf der Kontaktseite (V6.0):** Betreiberwunsch, Goldener Schnitt wie auf der Visitenkarte. Der Knopf
  steht jetzt in `<main>`, die Liste in `<nav class="kontakt-panel">`. Geprüft bei 375×667, 390×844 und 1440×900: Navy-Teil
  61,8 %, kein Scrollen, bei 320 px kein seitlicher Überlauf, `/links/` weiter mit `#E63321`. Version 5.9 → 6.0.
  Branch `claude/kontakt-panel`.
- **2026-12-31 — Kontaktseite und Navy (V5.9):** Betreiberwunsch für die gedruckte Visitenkarte. `kontakt/`
  nach dem Vorbild von `links/`, neue Klassen `.links-role--long`, `.links-button--save`, `.kontakt-list`, `.kontakt-row`. Farben in eigenem
  Commit. Die Startseite hatte als einzige kein `theme-color`, ist ergänzt. Erst war auch die Schrift Navy,
  nach den Screenshots entschied der Betreiber: Navy nur als Fläche, dazu Liste statt Rahmen-Buttons auf
  `/kontakt/`. Geprüft: alle sieben Seiten bei 320, 375, 768
  und 1440 px ohne Überlauf, vCard mit `vobject` eingelesen. Der alte Punkt „Überlauf bei 320 px“ auf der
  Startseite war nicht mehr messbar und ist aus den offenen Punkten gestrichen. Adresse ohne Schrägstrich: GitHub Pages leitet bei
  Ordnern per 301 weiter (an `/links` live geprüft). Version 5.8 → 5.9. Branch `claude/kontakt-navy`.
- **2026-12-30 — Umweg aus dem Instagram-Browser (V5.8):** Betreiberwunsch, damit YouTube und TikTok aus
  Instagram heraus in der App landen können. Neue Datei `links/links.js`, Details unter „Code-Notizen“. In
  Chromium mit nachgestellten Browser-Kennungen geprüft, danach vom Betreiber aus Instagram heraus bestätigt. PR #63. Version 5.7 → 5.8.
- **2026-12-30 — Favicon-Dateien, Link-Seite, GoatCounter (V5.7):** `/favicon.ico` gab 404, das Icon war
  nur als data:-URI eingebunden. Jetzt vier echte Dateien. Neue Seite `links/` als Ersatz für Linktree.
  GoatCounter war zuerst nur für `/links/` geplant, zählt auf Betreiberwunsch aber Aufrufe auf allen Seiten.
  Geprüft bei 320 bis 1440 px: kein Überlauf, alle Links gehen auch mit geblocktem GoatCounter und ohne
  JS, keine Cookies, bestehende Seiten bildgleich (außer Version und Datenschutz-Absatz). Merge erst nach
  Freigabe (Betreiber-Vorgabe). Version 5.6 → 5.7. Branch `claude/links-seite-favicon`.
- **2026-12-30 — Umzug auf oskarknapp.at (V5.6):** Alle Fundstellen von `https://okmedia.at/` und (nur noch
  im Archiv-Block 4) `https://oskar-knapp.github.io/Personal-Brand/` auf `https://oskarknapp.at/` umgestellt,
  Pfade und Dateinamen unverändert. `lastmod` aller fünf Seiten auf 2026-12-30. In `assets/og-image.png`
  (nirgends eingebunden) stand die alte Domain fest im Bild, das Etikett ist neu gesetzt. Kontaktformular:
  im Code keine Domain-Bindung und keine Weiterleitung nach dem Senden. Ältere Einträge hier nennen
  weiter okmedia.at, weil sie den damaligen Stand beschreiben. Wegen des Risikos erst nach Freigabe
  mergen (Ausnahme von „immer gleich mergen“). Version 5.5 → 5.6. Branch `claude/umzug-oskarknapp-at`.
- **2026-12-25 — Aurum: Satz zum Feinschliff entfernt (V5.5):** Betreiberwunsch, im Abschnitt „Fertig“.
  Nicht wieder aufnehmen. Version 5.4 → 5.5.
- **2026-12-25 — Aurum: Schaum-Satz neu (V5.4):** Der alte Satz klang laut Betreiber nach einem Fehler
  und nicht nach ihm. Jetzt: „Beim Schaum muss es schnell gehen. Teller hinstellen, abdrücken, fertig.“
  PR #58 trägt im Titel irrtümlich V4.8, die Versionsnummer kam im PR danach. Version 5.3 → 5.4.
- **2026-12-24 — Aurum: Entenfoto links zugeschnitten (V4.7):** Betreiberwunsch. Von
  `ente-von-oben-aurum-poechlarn` links rund 3 % weg, der Rand neben den Gabeln ist jetzt gleich breit
  wie der rechts neben der Serviette. Gilt für Startseite und Unterseite (gleiche Dateien, jetzt
  1500×1032), `og-aurum-poechlarn.jpg` unverändert. Version 4.6 → 4.7.
- **2026-12-24 — Aurum: Gimbal-Foto wieder drin (V4.6):** Betreiber hat sich umentschieden. Stand aus
  V4.4 zurückgeholt (Foto, Unterseite, Sitemap), wieder 17 Fotos. Version 4.5 → 4.6.
- **2026-12-24 — Aurum: Gimbal-Foto entfernt (V4.5):** Betreiberwunsch. `dreh-gimbal-aurum-poechlarn`
  (Oskar filmt Daniel in der Küche) ist aus der Unterseite und aus `assets/aurum/` gelöscht.
  Mit V4.6 rückgängig gemacht. Version 4.4 → 4.5.
- **2026-12-24 — Projekte-Bereich und Aurum Pöchlarn (V4.4):** Betreiberwunsch: Teaser auf der
  Startseite gleich nach dem Showreel plus eigene Unterseite, erster Eintrag eines wachsenden
  Bereichs. 17 Fotos, Schweinebauch-Reel, Bericht zur Vorgehensweise, Zitat und Logo (Freigabe laut
  Betreiber vom Restaurant zugesagt). Sitemap, `llms.txt`, JSON-LD (Article, BreadcrumbList,
  VideoObject, ImageObjects) und `og-aurum-poechlarn.jpg` ergänzt. Geprüft bei 320, 390 und 1440 px,
  mit und ohne Bewegung, ohne JS, Großansicht. Version 4.3 → 4.4.
- **2026-12-02 — Kurzbeschreibung der Startseite (V4.3):** Betreiber: Google übernahm „Kurzfilme,
  Fotos und Drohnenaufnahmen, alles selbst gedreht und geschnitten“ wörtlich in die KI-Übersicht.
  `index.html`: `meta description` und `og:description` jetzt beide „Oskar Knapp, Videograf und
  Fotograf aus Loosdorf bei Melk. Drohnenaufnahmen, Fotos, Imagefilme und Reels für Betriebe aus dem
  Mostviertel.“ (eine `twitter:description` gibt es nicht, nur `twitter:card`). `llms.txt` Zeile 3
  neu, Rest unverändert. Suche nach „selbst gedreht“/„geschnitten“ in allen vier HTML-Dateien und
  `llms.txt`: nur diese drei Stellen, im Schema.org nichts. Grenze laut Betreiber: „für Betriebe“
  ist erlaubt, weil keine Leistung angeboten wird. Keine Preise, kein „anfragen“/„buchen“, keine
  Leistungsliste. Title, sichtbarer Text, Unterseite Fotografie und Person-Schema unverändert.
  Version 4.2 → 4.3.
- **2026-11-14 — Galerie-Reihen immer voll (V4.2):** Betreiber: Auf der Startseite stand je nach
  Breite ein Foto allein in der letzten Reihe. Auf Rückfrage entschieden: Anzahl passt sich der
  Breite an, Auswahl aus allen 16 Fotos, aber **nicht zufällig**, auch nicht täglich wechselnd.
  Umsetzung über `data-fill` und eine neue Reihenaufteilung für die Unterseite. Geprüft bei 375, 768,
  1024 und 1280 px auf beiden Seiten: alle Reihen voll breit, kein Überlauf, keine Konsolenfehler.
  Version 4.1 → 4.2.
- **2026-11-14 — Lokale SEO und Unterseite Fotografie (V4.1):** Ist-Analyse bestätigte: „Videograf“
  stand nur in Title/Meta/Schema, nie sichtbar; „Keine Auftragsdrehs“ war die einzige Stelle mit
  „Auftrag“; Fotos ohne jeden Ortsbezug. Umgesetzt nach Betreiber-OK: Title „Oskar Knapp / Videograf
  aus Loosdorf im Mostviertel“, neue Description, H1-Mono-Zeile, Hero/About/Fotos/Drohne-Texte,
  `<h3>` „FOTOGRAF AUS LOOSDORF BEI MELK“, Knopf „ALLE FOTOS“, Unterseite `/fotografie/`
  (Title „Fotograf aus Loosdorf bei Melk / Oskar Knapp“), 8 neue Fotos vom Desktop, alle 16 mit
  Ort im Namen und alt-Text, EXIF/GPS entfernt, Luftaufnahme Schallaburg in der Drohnen-Szene,
  `og:image` Schallaburg/Stift Melk, Schema (Person erweitert, Showreel-VideoObject, ImageObjects,
  ImageGallery, BreadcrumbList), Sitemap mit Bildern, `llms.txt`, Footer mit Loosdorf, Preis im
  Urkunden-Wortlaut. Dazu `reveal()` (Unterseite war bis zum ersten Scrollen leer) und
  `justifyGallery` für mehrere Galerien. `git config core.fileMode false` gesetzt (Dateirechte-
  Änderungen tauchten als 56 geänderte Dateien auf). Geprüft: 320/375/1024/1280 px ohne
  Überlauf, keine Konsolenfehler, JSON-LD parst, alle verlinkten Dateien existieren.
  **Prüf-Hinweise:** `python3 -m http.server` direkt im Desktop-Ordner hing (macOS-Zugriffsschutz
  für den Desktop), deshalb aus einer Kopie unter `/tmp` serviert. Ist das Browser-Fenster
  ausgeblendet, laufen keine Animationen (alles bleibt bei Deckkraft 0), das ist kein Seitenfehler.
  Version 4.0 → 4.1.
- **2026-11-12 — Sucher-Overlay ausgebaut (V4.0):** Betreiber: „das camera overlay im showreel weg,
  das ist zu viel“. `VIEWFINDER`, `setupViewfinder()` und alle `.vf*`-Regeln gelöscht (nicht
  auskommentiert), Stand in Git (`6e1399c`). Geprüft bei 1440×900 und 390×844: kein `.vf` im DOM,
  Video läuft, keine Konsolenfehler. Version 3.9 → 4.0.
- **2026-11-12 — Standgas, schnell nur beim Abheben (V3.9):** Betreiber: In V3.8 drehten die
  Propeller immer schnell, gewollt war Standgas und schnell nur beim Rausfliegen. Dass die Drehzahl
  am Scroll-Tempo hängt, „bringt gar nichts". Auf Rückfrage entschieden: Standgas etwas schneller
  als V3.7 (16 statt 6 rad/s), Drehzahl und Unschärfe wachsen mit dem Abheben, Neigung durch das
  Scroll-Tempo ganz weg. Gemessen: Standgas 16 rad/s ohne Unschärfe, beim Abheben bis 48 rad/s mit
  voller Unschärfe, zurück in der Szene wieder 16. Version 3.8 → 3.9.
- **2026-11-12 — Propeller-Unschärfe, Zählwerk langsamer (V3.8):** Betreiber hat am iPhone getestet,
  die Drohne läuft flüssig. Wünsche: Propeller nach dem Start so schnell, dass man keine einzelnen
  Blätter mehr erkennt, und das Zählwerk etwas langsamer. Umsetzung s. „Code-Notizen"
  (Propeller-Unschärfe, Bildzählwerk). three.js-Bündel neu gebaut (plus `Mesh`, `RingGeometry`,
  `MeshBasicMaterial`, `DoubleSide`, +1 KB). Geprüft: keine Konsolenfehler, Handy weiter 60 fps bei
  4-facher Drosselung. Version 3.7 → 3.8.
- **2026-11-12 — Klappe zurück, anime.js selbst gehostet (V3.7):** Betreiberwunsch „die klappe
  zurück zu version 3.5, und ja selbst hosten". `CLAPPER`, `setupForm()` und das Klappen-CSS sind
  1:1 der Stand von `vor-v3.6` (per `diff` geprüft), `buildSlate()` und `.slate*` sind raus.
  anime.js 4.0.2 liegt als `assets/vendor/anime.esm.min.js` (76 KB roh) im Repo, der Import in
  `main.js` zeigt auf die lokale Datei. Geprüft mit Playwright bei 1440×900 und 390×844: Animationen
  laufen, keine Konsolenfehler, beim Seitenaufbau nur Anfragen an den eigenen Server, Klappe
  erscheint nach dem (gemockten) Senden in der Statuszeile. Version 3.6 → 3.7.
- **2026-11-12 — V3.6: Drohnen-Fix, Drohne am Handy, fünf Details:** Auftrag „Prompt Opus –
  Website V3.6". **(A)** Ursache des Sprungs gefunden und belegt (Log vorher 3,916 mm in einem
  Frame, nachher höchstens 0,2 mm), Ausklappen früher und in 900 ms. **(B)** Drohne auch am Handy
  in 3D, 60 fps bei 4-facher Drosselung, Rückfall bei `saveData`. **(C)** Abheben an die
  Scroll-Position gekoppelt. **(F)** Showreel 5,78 MB → 2,4 MB, Poster inline. **(H)** NACHT im
  Hero-Slug nach Sonnenstand in Melk. **(D)** Bildzählwerk. **(E)** Klappe erscheint erst beim
  Senden (Betreiber-Vorgabe, abweichend vom Auftrag, der sie vorab zeigen wollte). **(G)**
  Großansicht der Fotos. Lighthouse Handy (gzip, Median aus 3): 96 → 96, LCP 2,78 s → 2,71 s.
  Unabhängiger Prüfer: alle Kriterien bestanden bis auf einen verschluckten Tipp nach dem Wischen;
  der und vier kleinere Befunde (3D-Vorlauf bei 2560 px, Abheben zu schnell, Take-Zählung, Pfeile
  am Handy) sind behoben. Version 3.5 → 3.6.
- **2026-11-12 — Bewegung: Filmsprache-Animationen (V3.5):** Auftrag des Betreibers nach einem
  Brainstorming: Die Seite ist wie ein Film aufgebaut, soll sich aber auch so bewegen, ruhig und
  professionell. Vier Bausteine, je ein Commit auf `feature/bewegung`:
  **(A) Sucher-Overlay** im Hero (`setupViewfinder()`): REC, Live-Timecode aus `video.currentTime`
  bei 25 fps (gemessen: Abweichung 0 bis 1 Frame), Format, Bildprofil, ISO, Shutter-Winkel, Akku,
  der beim Scrollen von 100 % auf 15 % fällt. Am Handy nur REC, Timecode, Akku.
  **(B) Filmkamera** am linken Rand (`setupReel()`): zwei Spulen als Scroll-Fortschritt, laufender
  Filmstreifen, Szenen-Marker zum Springen. Ersetzt ab 1100 px den roten Balken, der Inhalt rückt
  dafür 46 bis 60 px nach rechts (Betreiber-Entscheidung „Schiene ab 1100 px").
  **(D) Klappe** nach erfolgreichem Absenden, Statustext „GESENDET / Is im Kasten."
  **(C) Szene 03 Drohne:** DJI Mavic 3 Classic in 3D mit 14 h, 124 km, 107 Flügen,
  EU-Kompetenznachweis A1/A3, „Stand 11/2026". Arme klappen aus, Propeller und Neigung folgen dem
  Scrollen. Am Handy, bei reduced motion und ohne JS steht ein Standbild.
  Dazu: `FPS` 24 → 25 und als Parameter, gemeinsame Scroll-Quelle `onScrollRatio()`, Nav-Link
  `DROHNE`, About und Kontakt auf Szene 04 und 05, `llms.txt` ergänzt.
  **Abgelehnt und nicht gebaut** (Betreiber): Letterbox-Reveals, LOG-zu-Graded, Abspann-Roll,
  scroll-gesteuertes Drohnenvideo, Custom Cursor, Magnet-Buttons, Parallax, Countdown-Intro.
  **Lizenz:** Das Modell stammt laut Hochlader von der DJI-Website, die CC0-Angabe ist nicht
  belastbar. Der Betreiber nutzt es trotzdem (s. „3D-Drohne").
  **Geprüft** mit Playwright und lokalem Chrome: keine Konsolenfehler (1440×900, 390×844), ohne JS
  und mit reduced motion alles lesbar, am Handy kein three.js und kein GLB im Netzwerk-Log, kein
  horizontaler Überlauf ab 360 px. Gewichte und Lighthouse stehen unter „Lokal am Mac prüfen".
  Danach unabhängiger Prüfer (Befunde behoben, s. dort) und Betreiber-Hinweis zur mitdrehenden
  Nabe umgesetzt. Version 3.4 → 3.5 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien),
  `sitemap.xml` `lastmod` der Startseite auf 2026-11-12. Wegen des Umfangs erst nach Freigabe
  gemergt (Ausnahme von „immer gleich mergen").
- **2026-09-08 — Projekte-Szene ausgebaut, Datenschutz (V3.4):** Betreiberwunsch: Die beiden
  Kurzfilme („Was kommt danach?" / Postcard-Challenge, `5XbbUtZ45v0`, und ALLEIN, `QDq6b3w08eM`)
  müssen runter, bis die Datenschutzvereinbarungen mit den beteiligten Personen unterschrieben sind
  — **nicht auskommentieren**, sondern archivieren, damit ein Satz zum Zurückholen reicht. Da ohne
  beide Filme nichts in der Szene übrig bleibt, ist auf Rückfrage die **ganze Szene 02** raus
  (Betreiber-Entscheidung, gleiches Vorgehen wie beim Journey-Ausbau): Section gelöscht, Nav-Link
  `PROJEKTE` entfernt, Hero-Scroll-Pfeil auf `#fotos` umgehängt, Szenen neu nummeriert
  (Fotografie 03→**02**, About 04→**03**, Kontakt 05→**04**, Timecodes unverändert). Ebenfalls raus,
  damit die Seite auch maschinenlesbar nicht mehr auf die Videos zeigt: beide `VideoObject` aus dem
  JSON-LD (Komma nach dem `WebSite`-Objekt entfernt, JSON per `json.loads` gegengeprüft), die
  Sektion „Filme" aus `llms.txt` samt „Projekte (Kurzfilme)" in der Startseiten-Zeile, und die zwei
  Standbilder `assets/thumbnails/*.jpg` (Ordner dadurch weg — GitHub Pages lieferte sie sonst
  weiter aus). **Bewusst geblieben** (Betreiber-Entscheidung, eigene Arbeit + öffentliche
  Auszeichnung, keine Personendaten): About-Absatz über ALLEIN/Sonderpreis, `award` im
  Person-Schema, die Film-Erwähnungen im `llms.txt`-Fließtext, `meta description`. Unangetastet
  ebenso CSS (`.scene--projekte`, `.project*`, `.embed*`, `.award`), `setupEmbeds()` in `main.js`
  (findet derzeit nur kein `[data-yt]` mehr) und der YouTube-Abschnitt der Datenschutzerklärung —
  beides kommt mit den Videos zurück. Vollständiger Wiedereinbau-Stand inkl. Checkliste und
  Thumbnail-Rückholung (`git checkout 9e064fe -- assets/thumbnails/`) steht in „Ausgeblendete
  Inhalte" **Block 6**. Lokal per Playwright geprüft (keine `.embed`/`[data-yt]`-Elemente mehr,
  vier Szenenköpfe in lückenloser Reihenfolge 01–04, Nav ohne Projekte-Link, Anker `#fotos`
  erreichbar, keine 404 auf Thumbnails, JSON-LD gültig). `node --check main.js` grün.
  Version 3.3 → 3.4 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien), `sitemap.xml`
  `lastmod` der Startseite auf 2026-09-08. Branch `claude/youtube-datenschutz-vertraege-kn2btg`.
- **2026-09-02 — YouTube-Untertitel standardmäßig aus (V3.3):** Betreiberfrage „warum ist bei yt
  projekte untertitel aktiviert" → Ursache lag **nicht** im Code: `setupEmbeds()` setzte gar keine
  Untertitel-Option, also entschied YouTubes Default „Nutzerpräferenz" (Browser-/OS-Bedienungshilfe
  „Untertitel bevorzugen", eine früher im Player gesetzte CC-Präferenz aus dem localStorage von
  `youtube-nocookie.com`, oder automatische Untertitel) — deshalb war es geräteabhängig. Fix in
  `main.js`/`setupEmbeds()` zweistufig: `playerVars.cc_load_policy: 0` plus `unloadModule("captions")`
  und `unloadModule("cc")` im `onReady`, vor `playVideo()`, per `typeof` abgesichert. Warum beides
  nötig ist, steht unter „Code-Notizen". Der CC-Button im Player bleibt nutzbar, Untertitel sind nur
  nicht mehr vorab an. Lokal per Playwright geprüft (YouTube-IFrame-API mit `page.route` gemockt,
  da youtube.com in der Sandbox gesperrt ist): `playerVars` kommen als
  `{autoplay:1, playsinline:1, rel:0, cc_load_policy:0}` an, `unloadModule` wird mit `captions` und
  `cc` aufgerufen, danach läuft `playVideo()` — Ladezustand und Aufräumen unverändert.
  `node --check main.js` grün. Version 3.2 → 3.3 (Cache-Buster + Footer-Marker in allen drei
  HTML-Dateien). Branch `claude/youtube-projekte-untertitel-qa97yi`.
- **2026-08-20 — Papierton fast weiß (V3.2):** Betreiberwunsch „ändere die Hintergrundfarbe auf fast
  weiß, bisschen beige noch". `--paper` in `style.css` von `#F2EDE4` auf **`#FAF7F1`** gesetzt —
  rund die Mitte zwischen bisherigem Ton und Weiß, der warme Stich bleibt (Kanalspanne 9 statt 14).
  Da der Token überall per `var(--paper)` genutzt wird, reichte die eine Zeile fürs Styling;
  zusätzlich in allen drei HTML-Dateien nachgezogen: `<meta name="theme-color">` und die helle
  „OK"-Textfarbe im Favicon-Data-URI. Unverändert: dunkle Töne (`#181714`, `#23211E`) und die
  `placehold.co`-Platzhalter. Kontraste steigen alle leicht: Ink/Papier ~16,2:1, Grün/Papier 5,9:1
  (bleibt AA), Rot/Papier 3,71:1 → **4,04:1** (bewusst weiter knapp unter AA, s. „Aktueller Stand").
  Lokal per Playwright auf allen drei Seiten geprüft (`body` berechnet `rgb(250, 247, 241)`,
  `theme-color` gleich mitgezogen) plus Screenshot. Version 3.1 → 3.2 (Cache-Buster +
  Footer-Marker in allen drei HTML-Dateien). Branch `claude/background-color-beige-white-ncqf06`.
- **2026-07-26 — Szenenkopf auf dem Handy einzeilig (V3.1):** Betreiberwunsch: Slug („SZENE 01 /
  EXT. MOSTVIERTEL / TAG") und Timecode sollen nie untereinander rutschen, notfalls über kürzere
  Orte oder kleinere Schrift — „aber nicht zu klein". Umgesetzt im `≤800px`-Block: `flex-wrap:
  nowrap`, `.slug { white-space: nowrap }`, `letter-spacing` 0.1em → 0.04em und eine aus der
  Viewportbreite **gerechnete** Schriftgröße (Formel + gemessener Teiler s. „Code-Notizen").
  Zusätzlich Szene 04 gekürzt: „INT. SCHNITTPLATZ" → **„INT. SCHNITT"** (36 → 31 Zeichen); Szene 01
  behält „MOSTVIERTEL" (Marke) und ist mit 33 Zeichen jetzt der längste Kopf, auf den die Formel
  ausgelegt ist. **Wichtig:** Der erste Anlauf rechnete mit 0,66 em pro Zeichen (Vorschub 0,6 +
  Spacing) und lief über — real sind es **0,691 em**; der Wert ist im Browser gemessen, nicht
  hergeleitet. Ergebnis (Playwright, 12 Breiten von 320 bis 1280 px, alle fünf Szenenköpfe):
  überall einzeilig, ab 430 px volle Desktop-Größe 0.72 rem, bei 390 px 0.63 rem, bei 320 px
  0.52 rem. Nebenbefund, **nicht** von dieser Änderung verursacht und **offen**: Bei genau 320 px
  scrollt die Seite ~23 px horizontal, Ursache ist der Hero-Schriftzug (`.hero-name`,
  `font-stretch: 125%`), s. „Offene Punkte". Version 3.0 → 3.1.
  Branch `claude/email-field-live-validation-89a0b4`.
- **2026-07-25 — Formulartexte geschärft, Nachricht abgesichert, neues Versionsschema (V3.0):**
  Drei Betreiberwünsche. **(1) Versionsschema:** ab jetzt Schritte von 0.1 — die bisherige V29 gilt
  rückwirkend als **V2.9**, dieser Stand ist **V3.0**, danach 3.1, 3.2 … Cache-Buster trägt
  dieselbe Zahl (`?v=3.0`). **(2) Hinweistexte:** Das Slug-Präfix ist aus den Feldhinweisen raus
  („FEHLT / Das @-Zeichen fehlt." → „Das @-Zeichen fehlt.", ebenso die „PRÜFEN / "-Präfixe), und
  der Auffangsatz „Das sieht noch nicht nach einer E-Mail-Adresse aus." ist ersetzt durch
  **„Bitte eine vollständige E-Mail-Adresse eingeben."** — der alte klang unprofessionell. Die
  `.form-status`-Zeile unter dem Button behält ihre Präfixe (s. „Code-Notizen"). **(3) Nachricht als
  Pflichtfeld:** `required` stand schon am `<textarea>`, die native Prüfung lässt aber reine
  Leerzeichen durch. `setupForm()` prüft jetzt zusätzlich `form.message.value.trim()` und bricht mit
  „PRÜFEN / Bitte noch eine Nachricht schreiben." ab, Fokus springt ins Feld. Playwright-Lauf auf
  39 Prüfungen erweitert, alle grün. Branch `claude/email-field-live-validation-89a0b4`.
- **2026-07-25 — Live-Prüfung im E-Mail-Feld (V29, rückwirkend V2.9):** Betreiberwunsch: Der Nutzer soll nicht erst
  beim Absenden merken, dass die Adresse nicht stimmt — „schöner grüner Haken im Kreis". Umgesetzt
  als `setupEmailCheck()` in `main.js` (+ Helfer `editDistance`, `suggestDomain`, `emailProblem`).
  **HTML:** Das E-Mail-Feld ist jetzt `.field--email`, der Input steckt in `.field-input`
  (Positionierungs-Anker fürs Icon) und wird von `<p class="field-hint" id="email-hint"
  role="status" aria-live="polite">` begleitet, verknüpft per `aria-describedby`.
  **Verhalten:** Lob sofort, Kritik erst nach `blur` (Timing-Regel s. „Code-Notizen"), eigene
  strengere Regex statt `input.validity`, Tippfehler-Vorschlag gegen 16 gängige AT/DE-Provider mit
  getrenntem Name/TLD-Vergleich. `setupForm()` bricht das Absenden bei ungültiger Adresse ab
  (Statuszeile „PRÜFEN / Bitte die E-Mail-Adresse korrigieren.", Fokus zurück ins Feld), der
  `reset`-Listener räumt den Zustand nach erfolgreichem Versand wieder auf.
  **CSS:** neues Token `--green: #2F6B46`, `.field-check` (SVG absolut rechts im Feld, Haken
  zeichnet sich in 260 ms selbst), `.field-hint`, `.hint-fix`; `prefers-reduced-motion` überspringt
  die Zeichen-Animation. Ohne JS unverändert nutzbar (kein Icon im DOM, `required`/`type="email"`
  bleiben). Lokal per Playwright mit 36 Prüfungen abgesichert: Tippen ohne blur zeigt kein Rot,
  blur meldet den konkreten Grund, Korrektur schaltet live auf Grün, `oskar@b` wird abgelehnt
  (native Prüfung ließe es durch), Vorschlag-Klick setzt die Adresse ein, keine Fehlalarme bei
  `orf.at`/`web.at`/`sub.domain.co.uk`, Absende-Sperre + Fokus, Reset, Ohne-JS-Fall.
  Version 28→29 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien).
  Branch `claude/email-field-live-validation-89a0b4`.
- **2026-07-25 — Zeichenlimit im Kontaktformular wieder entfernt (V28):** Betreiberwunsch „mach das
  Limit doch weg" → `maxlength="300"` am `<textarea>`, der Zähler-Absatz, `aria-describedby`,
  `setupCharCount()` in `main.js`, die CSS-Regeln `.char-count*` **und** die nur dafür angelegten
  Tokens `--green`/`--amber` sind alle raus. Das Nachrichtenfeld ist damit wieder ein schlichtes
  `<textarea>` ohne Längenbegrenzung, Spam-Schutz bleibt über Honeypot + Web3Forms. Wiedereinbau
  (falls doch nochmal gewünscht): PR #28 (Zähler) + #29 (erst ab 200 sichtbar) enthalten den
  vollständigen Stand. Version 27→28 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien).
  Branch `claude/journey-contact-char-counter-8qmrwt`.
- **2026-07-25 — Zeichenzähler erst ab 200 Zeichen (V27):** Betreiberwunsch: Der Zähler soll nicht
  dauerhaft dastehen, sondern erst auftauchen, wenn es Richtung Limit geht. `setupCharCount()` setzt
  jetzt zusätzlich `data-visible` auf `#message-count`, sobald ≥ 200 Zeichen getippt sind
  (Konstante `showFrom` in `main.js`); CSS blendet den Absatz mit `visibility: hidden; opacity: 0`
  aus und in 200 ms ein. **Kein `display: none`**, damit der Platz reserviert bleibt und der
  Absende-Button beim Erscheinen nicht springt; `visibility: hidden` hält den Zähler solange auch
  aus dem Accessibility-Tree. Ampel-Schwellen (225 gelb / 279 rot) und `maxlength="300"`
  unverändert, der Reset nach dem Versand blendet ihn wieder aus. Lokal per Playwright geprüft
  (unsichtbar bei 0/199, sichtbar ab 200, Farbwechsel bei 225/279, Reset blendet aus).
  Version 26→27 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien).
  Branch `claude/journey-contact-char-counter-8qmrwt`.
- **2026-07-25 — Journey ausgebaut + Zeichenzähler im Kontaktformular (V26):** Der Betreiber hatte
  die Journey-Szene direkt auf `main` mit `<!-- … -->` auskommentiert. Auskommentierter Code
  verstößt gegen die harte Regel „kein Kommentar im ausgelieferten Code" (und wird trotzdem
  ausgeliefert) → Block **gelöscht** und stattdessen vollständig in **„Ausgeblendete Inhalte"
  Block 5** archiviert, inklusive Wiedereinbau-Checkliste. Mitgezogen: Nav-Link
  `<a href="#journey">` entfernt (zeigte sonst ins Leere), Kontakt-Slug `SZENE 06` → **`SZENE 05`**
  (keine Lücke in der Drehbuch-Nummerierung, gleiches Vorgehen wie beim Ausbau der
  „Zusammenarbeit"-Szene), `llms.txt` ohne „Journey". CSS (`.scene--journey`, `.journey-*`) bleibt
  liegen — kostet ~nichts und macht den Wiedereinbau zum reinen Copy-Paste.
  **Zeichenzähler:** `<textarea id="message">` hat jetzt `maxlength="300"`, darunter
  `<p class="char-count" id="message-count">` mit „N / 300 ZEICHEN". Neue Funktion
  `setupCharCount()` in `main.js` zählt live mit und setzt `data-state` (`low` < 225, `mid` 225–278,
  `high` ab 279 = 93 %); CSS färbt grün `--green #2F6B46` → gelb/ocker `--amber #8A5A00` → rot
  `--red`, mit 200-ms-Farbübergang. Beide neuen Tokens sind AA-tauglich auf dem Papierton
  (5,4:1 bzw. 5,1:1). Ohne JS bleibt das Limit über `maxlength` wirksam, der Zähler steht statisch
  auf „0 / 300 ZEICHEN". Nach erfolgreichem Versand setzt ein `reset`-Listener den Zähler zurück.
  Lokal per Playwright geprüft (Schwellen 224/225/278/279/300, `maxlength` greift, Reset auf 0,
  Journey-Sektion und Nav-Link weg). Version 25→26 (Cache-Buster + Footer-Marker in allen drei
  HTML-Dateien). Branch `claude/journey-contact-char-counter-8qmrwt`.
- **2026-07-25 — Papierton wärmer/gelblicher (V25):** Betreiber wollte den Hintergrund „etwas in
  Richtung der gelblichen Oka-Farben", ungefähr die Mitte zwischen dem bisherigen Ton und `#FBF3E7`.
  `--paper` in `style.css` von `#E8E6E1` auf **`#F2EDE4`** gesetzt (kanalweiser Mittelwert der
  beiden Farben). Da der Token überall per `var(--paper)` genutzt wird, reichte die eine Zeile für
  das gesamte Styling; zusätzlich in allen drei HTML-Dateien nachgezogen: `<meta name="theme-color">`
  und die helle „OK"-Textfarbe im Favicon-Data-URI. Unverändert: dunkle Töne (`#181714`, `#23211E`)
  und die `placehold.co`-Platzhalter-URLs. Kontrast Rot/Papier steigt leicht von 3,46:1 auf 3,71:1
  (immer noch bewusst unter AA, s. „Aktueller Stand"), Ink/Papier bleibt bei ~14,7:1. Lokal per
  Playwright-Screenshot geprüft (`body` berechnet `rgb(242, 237, 228)`). Version 24→25
  (Cache-Buster + Footer-Marker in allen drei HTML-Dateien).
  Branch `claude/background-color-oka-tones-aoet2v`.
- **2026-07-24 — About-Text ausgetauscht (V24):** Betreiber lieferte eine neue, gestraffte Fassung
  des About-Fließtexts (`.about-text` in `index.html`). Vier Absätze ersetzt: (1) „Ich bin 15 und
  mache Filme. Drehbuch, Regie, Kamera, Schnitt …", (2) ALLEIN als Drama über Mobbing + erste
  Auszeichnung (Sonderpreis Jury, Clip, Postcard-Challenge 2026, „Was kommt danach?"), (3)
  technisches Fundament IT-HTL Ybbs / Medientechnik + Rest autodidaktisch, (4) „Ich habe keinen
  Plan, wo das hinführt … jedes nächste Projekt besser". Die Altersangabe „15" im ersten Absatz per
  `<span data-age>15</span>` an die dynamische Alters-Berechnung gehängt (statt hartkodiert), damit
  sie nach dem Geburtstag automatisch mitwandert. Version 23→24 (Cache-Buster + Footer-Marker in
  allen drei HTML-Dateien). Branch `claude/about-text-austauschen-zp9mnw`.
- **2026-07-24 — About-Portrait: verbesserte Fassung (V23):** Betreiber lud eine überarbeitete
  Version des Portraits (`DSC05657.jpg`, 3497×4663, Hintergrund/Steinwand weichgezeichnet → Fokus
  auf die Person) auf `main`. Gleiche Verarbeitung wie V22: auf 900×1200 verkleinert, progressive
  JPEG q=86 → ~137 KB, EXIF entfernt, als `assets/oskar-knapp-portrait.jpg` gespeichert (überschreibt
  die alte Fassung), Original entfernt. Version 22→23. Direkt per PR gemergt (Regel „immer gleich
  mergen"). Branch `claude/search-console-indexing-issues-xpklmc`.
- **2026-07-24 — About-Portrait eingebaut (V22):** Betreiber lud sein Portrait als
  `assets/DSC05657.jpg` (3497×4663, 455 KB) direkt auf `main`. In der Sandbox mit Pillow auf
  **900×1200** (3:4, passend zum CSS `aspect-ratio: 3/4`) verkleinert, progressive JPEG q=84 →
  **~140 KB** (Ziel „max. 150 KB"), EXIF entfernt, als `assets/oskar-knapp-portrait.jpg` gespeichert
  (beschreibender Name gemäß Galerie-Konvention), Original `DSC05657.jpg` entfernt. Platzhalter
  `placehold.co` im `.about-portrait`-`<img>` (`index.html`) durch das echte Bild ersetzt, `alt`
  entplatzhaltert. Person-Schema um `"image"` (absolute URL) ergänzt — der dokumentierte „Sobald
  Portrait da"-Folgeschritt. `og:image` bleibt bewusst Platzhalter (Querformat 1200×630, ein
  3:4-Portrait passt dort schlecht). Version 21→22 (Cache-Buster + Footer-Marker in allen drei
  HTML-Dateien). Branch `claude/search-console-indexing-issues-xpklmc` (frisch auf `main` aufgesetzt,
  da V21-PR #23 gemergt).
- **2026-07-23 — Search-Console-Fixes: VideoObject `uploadDate` + Redirect-Analyse (V21):**
  Zwei Search-Console-Meldungen abgearbeitet. **(1) „Videos für strukturierte Daten / Feld
  `uploadDate` fehlt" (kritisch):** Beide `VideoObject` in `index.html` haben jetzt `uploadDate`
  — „Was kommt danach?" = `2026-05-01`, „ALLEIN" = `2026-02-01`. **Betreiber hat nur den Monat
  bestätigt** (Mai 2026 bzw. Februar 2026, YouTube in Sandbox mit 403 gesperrt), der **Tag `01`
  ist Konvention/Platzhalter** — bei Bedarf mit dem echten Tag aus YouTube Studio verfeinern (Format
  `JJJJ-MM-TT`). Damit ist die kritische Meldung behoben und die Filme wieder rich-result-fähig.
  **(2) „Seite mit Weiterleitung" (nicht indexiert):** Kein ausgelieferter Repo-Inhalt erzeugt die
  Weiterleitung — alle internen Links nutzen Trailing-Slash, Canonical/`og:url`/Sitemap zeigen
  einheitlich auf `https://okmedia.at/`, kein `github.io`/`www.`/`http://` im Quelltext (per grep
  geprüft). Ursache liegt **DNS-/Hosting-seitig** (bekannter doppelter `www`-CNAME, s. „Offene
  Punkte" → DNS) bzw. ist der normale, erwartete Redirect nicht-kanonischer Varianten (www→apex,
  http→https, github.io→okmedia.at), den Google korrekt auf die kanonische URL auflöst — meist
  informativ, kein echter Fehler. `sitemap.xml`-`lastmod` der Startseite auf `2026-07-23` gesetzt.
  Version 20→21 (Cache-Buster + Footer-Marker in allen drei HTML-Dateien). Branch
  `claude/search-console-indexing-issues-xpklmc`.
- **2026-07-23 — Quelltext komplett kommentarfrei (Teil von V20):** Auf Betreiberwunsch alle
  Kommentare aus `index.html`, `impressum/`, `datenschutz/`, `main.js`, `style.css` entfernt
  (`<!-- -->`, `/* */`, `//`). String-bewusst gestrippt, damit URLs (`https://`), das SVG-Data-URI
  und `content`-Strings unversehrt bleiben; `node --check` grün, JSON-LD parst, Tags balanciert.
  Nicht-offensichtliche Begründungen nach **CLAUDE.md → „Code-Notizen"** migriert. Neue **harte
  Regel** ergänzt: kein Kommentar im ausgelieferten Code, alles in diese Datei. Kein Versions-Bump
  (V20 war noch nicht live). Branch `claude/hero-section-italic-style-9nyla2`.
- **2026-07-23 — Lighthouse-ARIA-Fix (V20):** Der Text-Split in `initMotion()` (`main.js`) setzte
  `aria-label` auf **jedes** `[data-split]`-Element — bei den generischen `<span class="hero-line">`
  ist das laut ARIA-Spec unzulässig („prohibited ARIA attributes", von Lighthouse in Accessibility
  **und** Agentic Browsing moniert). Neu: Der ungeteilte Text steckt in einem visuell versteckten
  `.sr-only`-Span (neue CSS-Utility), die Einzel-`.char` bleiben `aria-hidden`. Keine optische
  Änderung. Hebt Agentic Browsing 2/3 → 3/3 (erwartet). **Kontrast bewusst nicht angefasst**
  (Betreiber behält helles Rot, s. „Aktueller Stand"). Auf Branch `claude/hero-section-italic-style-9nyla2`.
- **2026-07-23 — Hero-Kursiv verworfen:** Idee, den Hero-Namen kursiv zu setzen, verworfen — die
  selbst gehostete `archivo-variable.woff2` hat keine Italic-Achse (→ nur Faux-Italic), und der
  aufrechte Bruch ist bewusst. Keine Code-Änderung.
- **2026-07-23 — Showreel-Frame zurück auf 16:9 / Originalformat (V19):** Betreiber wollte das
  Video doch im originalen 16:9-Format (kein Zuschnitt), nicht 1:1. CSS `.hero-frame video` wieder
  `aspect-ratio: 16/9` (mit img zusammengeführt); `<video>`-Attribute auf `1280×720`. `height: auto`
  bleibt, damit der Attribut-Hint das `aspect-ratio` nicht aushebelt (das war der V18-1:1-Bug).
- **2026-07-23 — Showreel-Frame auf 1:1 korrigiert (V18):** Betreiber wollte den Hero-Frame
  quadratisch, nicht 16:9. CSS: `.hero-frame video` auf `aspect-ratio: 1/1` (statt 16:9),
  `object-fit: cover` schneidet die 16:9-Quelle mittig auf 1:1. Kommentar/Doku angepasst.
  Branch nach dem Merge von PR #19 sauber auf `main` neu aufgesetzt.
- **2026-07-23 — Hero-Showreel als Hintergrund-Video (V17):** Platzhalter-`<img>` im Hero durch
  `assets/show_reel.mp4` ersetzt — `<video autoplay muted loop playsinline>`, stumm/automatisch/
  Endlosschleife, selbst gehostet. `setupHeroVideo()` in `main.js` respektiert
  `prefers-reduced-motion` (kein Abspielen, erster Frame als Standbild). CSS `.hero-frame video`
  analog zum Bild + dunkler Grund. Kein Poster (bewusst, erster Frame genügt). Auf Branch
  `claude/show-reel-local-playback-pyhk5j`, noch nicht auf `main`. Ohne `ffmpeg` in der Sandbox
  keine Kompression/kein Poster-Extrakt möglich.
- **2026-07-17 — SEO-Audit umgesetzt (V16, PR #17):** WebP-Galerie + `srcset`, beschreibende
  Dateinamen, `llms.txt`, Schema-Anreicherung (Person `alumniOf`/`award`, 2× VideoObject),
  Hero-LCP (`fetchpriority`), `sitemap.xml` `lastmod`. Placeholder-Punkte bewusst ausgelassen
  (Medien folgen vom Betreiber). Basis-Audit: SEO Health Score 76/100.

---

## Ausgeblendete Inhalte (Archiv — jederzeit 1:1 wieder einbaubar)

**Grundregel:** Ausgebaute Seitenteile werden **nicht auskommentiert**, sondern aus dem Quelltext
**gelöscht** und hier im vollständigen Originalstand archiviert (harte Regel „kein Kommentar im
ausgelieferten Code"). Wiedereinbau = Block von hier 1:1 zurückkopieren.

**Blöcke 1–4 (kommerzielle Inhalte):** Noch kein Gewerbe angemeldet → keine kommerziellen Angebote
auf der Seite. Werden reaktiviert, sobald das Gewerbe existiert. Bis dahin: nichts davon auf die
Seite! **Block 5 (Journey):** vom Betreiber ausgebaut, hat mit dem Gewerbe nichts zu tun.
**Block 6 (Projekte / beide Kurzfilme):** ausgebaut bis die Datenschutzvereinbarungen mit den
beteiligten Personen unterschrieben sind — kommt danach 1:1 zurück, hat mit dem Gewerbe nichts zu tun.

> Hinweis: Das Repo (und damit diese Datei) ist öffentlich – GitHub Pages liefert auch `CLAUDE.md`
> aus. Im Quelltext der *Seite* taucht nichts mehr auf, „geheim" ist dieses Archiv aber nicht.

### 1. Projekte 3 + 4 (Aftermovies, Kundendrehs)
Wieder einfügen in `index.html`, innerhalb `<div class="projects">`, **nach** Projekt 2 (ALLEIN).
`DEINE_YOUTUBE_ID` durch echte 11-stellige IDs ersetzen.

```html
<!-- Projekt 3: Aftermovies -->
<article class="project" data-animate>
  <div class="embed" data-yt="DEINE_YOUTUBE_ID">
    <img class="embed-thumb"
         src="https://placehold.co/1280x720/23211E/E8E6E1?text=AFTERMOVIES+%2F+THUMBNAIL+%2F+PLATZHALTER"
         alt="Platzhalter für ein Aftermovie-Thumbnail" loading="lazy" width="1280" height="720">
    <span class="embed-hover" aria-hidden="true">AFTERMOVIES</span>
    <button class="embed-play" type="button">PLAY / VIDEO LADEN</button>
  </div>
  <div class="project-info">
    <h3 class="project-title">AFTERMOVIES</h3>
    <p class="project-meta">AUFTRAG / EVENTS / FORTLAUFEND</p>
    <p class="project-desc">Events, verdichtet auf wenige Minuten. Schnitt mit Tempo, Grading mit Charakter.</p>
  </div>
</article>

<!-- Projekt 4: Kundendrehs -->
<article class="project" data-animate>
  <div class="embed" data-yt="DEINE_YOUTUBE_ID">
    <img class="embed-thumb"
         src="https://placehold.co/1280x720/23211E/E8E6E1?text=KUNDENDREHS+%2F+THUMBNAIL+%2F+PLATZHALTER"
         alt="Platzhalter für ein Kundendreh-Thumbnail" loading="lazy" width="1280" height="720">
    <span class="embed-hover" aria-hidden="true">KUNDENDREHS</span>
    <button class="embed-play" type="button">PLAY / VIDEO LADEN</button>
  </div>
  <div class="project-info">
    <h3 class="project-title">KUNDENDREHS</h3>
    <p class="project-meta">IMAGEFILM / EVENT / FORTLAUFEND</p>
    <p class="project-desc">Imagefilme und Eventvideos. Bezahlte Drehs unter echten Bedingungen.</p>
  </div>
</article>
```

### 2. Szene 06 / Zusammenarbeit
Wieder einfügen in `index.html` **zwischen** Szene 05 (Journey, endet nach `journey-cta`) und
Szene 07 (Kontakt). Optional den Nav-Link `<a href="#zusammenarbeit">ZUSAMMENARBEIT</a>` in
`#site-menu` (vor KONTAKT) ergänzen. Zugehörige CSS-Klassen (`.scene--work`, `.work-*`) sind in
`style.css` noch vorhanden.

```html
<!-- ================= SZENE 06 / ZUSAMMENARBEIT ================= -->
<section id="zusammenarbeit" class="scene scene--work">
  <div class="scene-head" data-animate>
    <span class="slug">SZENE 06 / INT. BESPRECHUNG / TAG</span>
    <span class="tc" data-tc="00:07:12:20">TC&nbsp;00:07:12:20</span>
  </div>
  <h2 class="scene-title scene-title--wrap" data-animate>ZUSAMMEN&shy;ARBEIT</h2>

  <p class="work-intro" data-animate>Neben den eigenen Filmen arbeite ich als Videograf im Mostviertel und in ganz Niederösterreich. Kurz und ehrlich, das biete ich an:</p>

  <ul class="work-list">
    <li data-animate><span class="work-index">01</span>AFTERMOVIES</li>
    <li data-animate><span class="work-index">02</span>IMAGEFILME</li>
    <li data-animate><span class="work-index">03</span>SOCIAL MEDIA CONTENT</li>
  </ul>

  <p class="work-note" data-animate>Kein Agentur-Zwischenschritt, du redest direkt mit mir. Anfrage genügt, den Rest klären wir gemeinsam.</p>
</section>
```

### 3. SEO/Meta: kommerzielle Fassungen
Aktuell stehen neutrale Portfolio-Texte drin. Nach Gewerbeanmeldung wieder auf diese Fassungen
zurückstellen:

```html
<meta name="description" content="Oskar Knapp, Videograf und Filmemacher aus dem Mostviertel. Aftermovies, Imagefilme und Eventvideos in ganz Niederösterreich. Jetzt anfragen.">
<meta property="og:description" content="Aftermovies, Imagefilme und Eventvideos in Niederösterreich. Junger Filmemacher, alles selbst gedreht und geschnitten.">
```

In `Person.knowsAbout` (JSON-LD) wieder ergänzen: `"Aftermovie", "Imagefilm", "Eventvideo"`.

### 4. Schema.org: Service- und FAQ-Blöcke
Wieder in den `@graph` des JSON-LD in `index.html` einfügen (nach dem `Person`-Objekt):

```json
{
  "@type": "Service",
  "@id": "https://oskarknapp.at/#leistungen",
  "serviceType": "Videoproduktion",
  "provider": { "@id": "https://oskarknapp.at/#oskar" },
  "url": "https://oskarknapp.at/",
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Mostviertel" },
    { "@type": "AdministrativeArea", "name": "Niederösterreich" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Videoproduktion",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Aftermovie" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Imagefilm" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Eventvideo" } }
    ]
  }
},
{
  "@type": "FAQPage",
  "@id": "https://oskarknapp.at/#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Was kostet ein Video?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Das hängt von Länge, Drehzeit und Schnitt ab. Sag mir kurz, was du vorhast, dann bekommst du ein faires, unverbindliches Angebot."
      }
    },
    {
      "@type": "Question",
      "name": "In welcher Region drehst du?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Im ganzen Mostviertel und in Niederösterreich, rund um Loosdorf, Melk, Ybbs, Amstetten und St. Pölten."
      }
    },
    {
      "@type": "Question",
      "name": "Wie läuft ein Dreh ab?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Kurze Anfrage, gemeinsames Konzept, Dreh vor Ort, danach Schnitt und Color Grading, fertige Übergabe im passenden Format."
      }
    }
  ]
}
```

### 5. Szene 05 / Journey (Doku-Serie)
**Grund:** Ausgebaut am 2026-07-25 auf Betreiberwunsch (die drei Folgen sind noch reine
`placehold.co`-Platzhalter mit `data-yt="DEINE_YOUTUBE_ID"`, die Serie ist noch nicht online).
Kein Gewerbe-Thema. Wieder einfügen in `index.html` **zwischen** Szene 04 (About) und der
Kontakt-Szene.

**Beim Wiedereinbau ebenfalls:**
- Nav-Link `<a href="#journey">JOURNEY</a>` in `#site-menu` wieder ergänzen (zwischen ABOUT und KONTAKT).
- Kontakt-Slug zurück auf `SZENE 06 / INT. POSTFACH / NACHT` (steht jetzt auf `SZENE 05`).
- In `llms.txt` die Startseiten-Zeile wieder um „Journey" ergänzen.
- CSS (`.scene--journey`, `.journey-*`) ist unverändert in `style.css` vorhanden, nichts zu tun.

```html
    <section id="journey" class="scene scene--journey">
      <div class="scene-head" data-animate>
        <span class="slug">SZENE 05 / EXT. UNTERWEGS / TAG</span>
        <span class="tc" data-tc="00:05:58:08">TC&nbsp;00:05:58:08</span>
      </div>
      <h2 class="scene-title" data-split>JOURNEY</h2>

      <p class="journey-intro" data-animate>Auf YouTube dokumentiere ich den ganzen Weg als fortlaufende Doku-Serie. Keine Tutorials, keine Tipps von oben herab. Nur was ich mache, was schiefgeht und was ich daraus lerne.</p>

      <div class="journey-grid">

        <article class="journey-item" data-animate>
          <div class="embed" data-yt="DEINE_YOUTUBE_ID">
            <img class="embed-thumb" src="https://placehold.co/800x450/23211E/E8E6E1?text=DOKU+FOLGE+%2F+PLATZHALTER"
                 alt="Platzhalter für eine Folge der Doku-Serie" loading="lazy" width="800" height="450">
            <button class="embed-play" type="button" aria-label="Video abspielen">
              <svg viewBox="0 0 68 48" aria-hidden="true"><path class="yt-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path class="yt-tri" d="M45 24 27 14v20z"/></svg>
            </button>
          </div>
          <p class="mono-label">FOLGE / WARUM KEINE FILMSCHULE</p>
        </article>
        <article class="journey-item journey-item--down" data-animate>
          <div class="embed" data-yt="DEINE_YOUTUBE_ID">
            <img class="embed-thumb" src="https://placehold.co/800x450/23211E/E8E6E1?text=DOKU+FOLGE+%2F+PLATZHALTER"
                 alt="Platzhalter für eine Folge der Doku-Serie" loading="lazy" width="800" height="450">
            <button class="embed-play" type="button" aria-label="Video abspielen">
              <svg viewBox="0 0 68 48" aria-hidden="true"><path class="yt-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path class="yt-tri" d="M45 24 27 14v20z"/></svg>
            </button>
          </div>
          <p class="mono-label">FOLGE / HINTER DEN KULISSEN VON ALLEIN</p>
        </article>
        <article class="journey-item journey-item--lower" data-animate>
          <div class="embed" data-yt="DEINE_YOUTUBE_ID">
            <img class="embed-thumb" src="https://placehold.co/800x450/23211E/E8E6E1?text=DOKU+FOLGE+%2F+PLATZHALTER"
                 alt="Platzhalter für eine Folge der Doku-Serie" loading="lazy" width="800" height="450">
            <button class="embed-play" type="button" aria-label="Video abspielen">
              <svg viewBox="0 0 68 48" aria-hidden="true"><path class="yt-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path class="yt-tri" d="M45 24 27 14v20z"/></svg>
            </button>
          </div>
          <p class="mono-label">FOLGE / MEIN ERSTER DREH</p>
        </article>
      </div>

      <a class="journey-cta" href="https://www.youtube.com/@oskar_knapp?sub_confirmation=1" target="_blank" rel="noopener">KANAL ABONNIEREN / @oskar_knapp</a>
    </section>
```

### 6. Szene 02 / Projekte (beide Kurzfilme) — DATENSCHUTZ
**Grund:** Ausgebaut am 2026-09-08 auf Betreiberwunsch. Die Datenschutz-/Einwilligungsvereinbarungen
mit den beteiligten Personen (Darsteller, Team) sind noch nicht unterschrieben, solange dürfen die
Filme nicht öffentlich auf der Seite stehen. **Kein Gewerbe-Thema.** Sobald die Verträge da sind:
„hol die Projekte zurück" genügt, alles Nötige steht hier.

**Wiedereinbau-Checkliste (alle sechs Punkte):**
1. **HTML-Block unten** in `index.html` **zwischen** Hero-Szene (`</section>` von `#start`) und
   `<section id="fotos">` einsetzen.
2. **Nav-Link** `<a href="#projekte">PROJEKTE</a>` in `#site-menu` wieder als **ersten** Eintrag
   (vor FOTOS) ergänzen.
3. **Scroll-Pfeil im Hero** zurück auf Projekte: `<a class="scroll-hint" href="#fotos">` →
   `href="#projekte"`.
4. **Szenen zurück-nummerieren:** Fotografie `SZENE 02` → **03**, About `SZENE 03` → **04**,
   Kontakt `SZENE 04` → **05** (Timecodes blieben unverändert, nichts zu tun). Steht die Journey
   (Block 5) gleichzeitig wieder drin, verschiebt sich alles um eine weitere Nummer.
5. **JSON-LD:** die beiden `VideoObject`-Blöcke unten wieder in den `@graph` von `index.html`
   einfügen, **nach** dem `WebSite`-Objekt — dabei das Komma nach dessen schließender Klammer
   wieder setzen (`}` → `},`), sonst ist das JSON kaputt.
6. **Thumbnails + `llms.txt`:** Die zwei Standbilder wurden gelöscht (der Ordner
   `assets/thumbnails/` existiert dadurch nicht mehr). Zurückholen aus der Git-Historie:
   `git checkout 9e064fe -- assets/thumbnails/` (Commit V3.3, direkt vor dem Ausbau).
   In `llms.txt` die Sektion „Filme" wieder ergänzen und in der Startseiten-Zeile „Projekte
   (Kurzfilme), " voranstellen:

```
## Filme

- [Was kommt danach? (YouTube)](https://www.youtube.com/watch?v=5XbbUtZ45v0): Kurzfilm, gemeinsam mit drei Klassenkollegen. Sonderpreis der Jury in der Kategorie Clip, Postcard-Challenge 2025/26 der Diözese St. Pölten (Abteilung Schule), verliehen am 20. Mai 2026
- [ALLEIN (YouTube)](https://www.youtube.com/watch?v=QDq6b3w08eM): Kurzfilm-Drama über Mobbing, Drehbuch/Regie/Kamera/Schnitt: Oskar Knapp
```

**Bewusst stehen geblieben** (keine Personendaten, nur eigene Arbeit und eine öffentliche
Auszeichnung, Betreiber-Entscheidung 2026-09-08): der About-Absatz über ALLEIN und den Sonderpreis,
das Feld `award` im Person-Schema, die Film-Erwähnungen im Fließtext von `llms.txt`, die
`meta name="description"`. Ebenfalls unangetastet: der YouTube-Abschnitt in
`datenschutz/index.html` (beschreibt das Klick-zu-Laden-Verfahren, das mit den Videos zurückkommt)
und das gesamte CSS (`.scene--projekte`, `.projects`, `.project*`, `.embed*`, `.award`) — die
Embed-Mechanik in `main.js` (`setupEmbeds`) bleibt ebenfalls unverändert, sie findet derzeit nur
kein `[data-yt]` mehr.

**HTML-Block (Szene 02, 1:1 wie ausgebaut):**

```html
    <section id="projekte" class="scene scene--projekte">
      <div class="scene-head" data-animate>
        <span class="slug">SZENE 02 / EXT. SET / TAG</span>
        <span class="tc" data-tc="00:01:23:04">TC&nbsp;00:01:23:04</span>
      </div>
      <h2 class="scene-title" data-split>PROJEKTE</h2>

      <div class="projects">

        <article class="project" data-animate>
          <span class="award">SONDERPREIS DER JURY / POSTCARD-CHALLENGE 2025/26</span>
          <div class="embed" data-yt="5XbbUtZ45v0">
            <img class="embed-thumb"
                 src="assets/thumbnails/was-kommt-danach.jpg"
                 alt="Standbild aus dem Kurzfilm Was kommt danach?" loading="lazy" width="640" height="344">
            <button class="embed-play" type="button" aria-label="Video abspielen">
              <svg viewBox="0 0 68 48" aria-hidden="true"><path class="yt-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path class="yt-tri" d="M45 24 27 14v20z"/></svg>
            </button>
          </div>
          <div class="project-info">
            <h3 class="project-title">POSTCARD-CHALLENGE</h3>
            <p class="project-meta">KURZFILM / KATEGORIE CLIP / 2025/26</p>
            <p class="project-desc">Teamprojekt mit drei Klassenkollegen am SZ Ybbs. Sonderpreis der Jury in der Kategorie Clip, Postcard-Challenge 2025/26 der Diözese St. Pölten (Abteilung Schule), verliehen am 20. Mai 2026.</p>
          </div>
        </article>

        <article class="project" data-animate>

          <div class="embed" data-yt="QDq6b3w08eM">
            <img class="embed-thumb"
                 src="assets/thumbnails/thumbnail_allein.jpg"
                 alt="Standbild aus dem Kurzfilm ALLEIN" loading="lazy" width="1280" height="720">
            <button class="embed-play" type="button" aria-label="Video abspielen">
              <svg viewBox="0 0 68 48" aria-hidden="true"><path class="yt-bg" d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"/><path class="yt-tri" d="M45 24 27 14v20z"/></svg>
            </button>
          </div>
          <div class="project-info">
            <h3 class="project-title">ALLEIN</h3>
            <p class="project-meta">KURZFILM / DRAMA / 2026</p>
            <p class="project-desc">Mein erster eigener Kurzfilm, ein Drama über Mobbing. Drehbuch, Regie, Kamera und Schnitt selbst gemacht.</p>
          </div>
        </article>

      </div>
    </section>
```

**JSON-LD-Blöcke (beide `VideoObject`, 1:1 wie ausgebaut):**

```json
      {
        "@type": "VideoObject",
        "@id": "https://oskarknapp.at/#video-was-kommt-danach",
        "name": "Was kommt danach?",
        "uploadDate": "2026-05-01",
        "description": "Kurzfilm, Teamprojekt mit drei Klassenkollegen am SZ Ybbs. Sonderpreis der Jury in der Kategorie Clip, Postcard-Challenge 2025/26 der Diözese St. Pölten (Abteilung Schule), verliehen am 20. Mai 2026.",
        "thumbnailUrl": "https://oskarknapp.at/assets/thumbnails/was-kommt-danach.jpg",
        "contentUrl": "https://www.youtube.com/watch?v=5XbbUtZ45v0",
        "embedUrl": "https://www.youtube-nocookie.com/embed/5XbbUtZ45v0",
        "inLanguage": "de",
        "creator": { "@id": "https://oskarknapp.at/#oskar" }
      },
      {
        "@type": "VideoObject",
        "@id": "https://oskarknapp.at/#video-allein",
        "name": "ALLEIN",
        "uploadDate": "2026-02-01",
        "description": "Kurzfilm-Drama über Mobbing. Drehbuch, Regie, Kamera und Schnitt: Oskar Knapp.",
        "thumbnailUrl": "https://oskarknapp.at/assets/thumbnails/thumbnail_allein.jpg",
        "contentUrl": "https://www.youtube.com/watch?v=QDq6b3w08eM",
        "embedUrl": "https://www.youtube-nocookie.com/embed/QDq6b3w08eM",
        "inLanguage": "de",
        "creator": { "@id": "https://oskarknapp.at/#oskar" }
      }
```

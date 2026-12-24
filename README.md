# Exo-Manager

<img src="images/titelbild.jpg" alt="Titelbild: Eine Nachtkolonie auf Kepler-442 b" width="860">

**Deutsch** · [English](#english)

---

## Deutsch

Exo-Manager ist ein kostenloses Aufbau- und Koloniespiel im Browser. Du landest auf einem fremden Planeten, baust Wohnhabitate, Wasserversorgung, Energie, Nahrung und Schutz auf und führst deine Kolonie durch drei Missionen oder ins freie Spiel. Mehrere Spieler können auf einem gemeinsamen Planeten zusammenarbeiten. Das Spiel ist auf Miteinander angelegt: Faire Tauschgeschäfte belohnen beide Seiten, einseitige Angebote kosten den Absender Zufriedenheit, und am Ende gibt es keinen einzelnen Sieger.

Das Spiel läuft vollständig im Browser (HTML, CSS, JavaScript, Canvas). Es gibt keine externen Bibliotheken und keine Schriftarten von außen. Die Browser-Skripte bündelt `node scripts/build.js` ohne zusätzliche Pakete zu `js/app.bundle.js` und entfernt dabei Kommentare, Einrückung und Leerzeilen. Jedes Sprachpaket wird erst beim Start oder beim Sprachwechsel einzeln geladen.

- **Version:** siehe [`VERSION`](VERSION) – zuletzt veröffentlicht `1.29.0`
- **Spielbar im Browser:** <https://exo-manager.freebuff.site> (ohne Login, mit Online-Multiplayer)
- **Sprachen:** 44 Sprachen: English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski
- **Lizenz:** GNU GPL v3 – siehe [`LICENSE`](LICENSE)
- **Copyright:** © 2026 Digiseb
- **Spielanleitung:** [`docs/SPIELANLEITUNG.md`](docs/SPIELANLEITUNG.md) und 43 weitere Sprachen: [English](docs/SPIELANLEITUNG.en.md), [Français](docs/SPIELANLEITUNG.fr.md), [Español](docs/SPIELANLEITUNG.es.md), [Türkçe](docs/SPIELANLEITUNG.tr.md), [العربية](docs/SPIELANLEITUNG.ar.md), [Русский](docs/SPIELANLEITUNG.ru.md), [中文](docs/SPIELANLEITUNG.zh.md), [日本語](docs/SPIELANLEITUNG.ja.md), [Esperanto](docs/SPIELANLEITUNG.eo.md), [Klingon](docs/SPIELANLEITUNG.tlh.md), [Italiano](docs/SPIELANLEITUNG.it.md), [Українська](docs/SPIELANLEITUNG.uk.md), [Ελληνικά](docs/SPIELANLEITUNG.el.md), [Latina](docs/SPIELANLEITUNG.la.md), [Kiswahili](docs/SPIELANLEITUNG.sw.md), [हिन्दी](docs/SPIELANLEITUNG.hi.md), [Hausa](docs/SPIELANLEITUNG.ha.md), [አማርኛ](docs/SPIELANLEITUNG.am.md), [Português](docs/SPIELANLEITUNG.pt.md), [Tok Pisin](docs/SPIELANLEITUNG.tpi.md), [Vosa Vakaviti](docs/SPIELANLEITUNG.fj.md), [Gagana Samoa](docs/SPIELANLEITUNG.sm.md), [Te Reo Māori](docs/SPIELANLEITUNG.mi.md), [Bahasa Indonesia](docs/SPIELANLEITUNG.id.md), [বাংলা](docs/SPIELANLEITUNG.bn.md), [עברית](docs/SPIELANLEITUNG.he.md), [Svenska](docs/SPIELANLEITUNG.sv.md), [Suomi](docs/SPIELANLEITUNG.fi.md), [Polski](docs/SPIELANLEITUNG.pl.md), [Dansk](docs/SPIELANLEITUNG.da.md), [Nederlands](docs/SPIELANLEITUNG.nl.md), [Eesti](docs/SPIELANLEITUNG.et.md), [Latviešu](docs/SPIELANLEITUNG.lv.md), [Lietuvių](docs/SPIELANLEITUNG.lt.md), [Malti](docs/SPIELANLEITUNG.mt.md), [Slovenčina](docs/SPIELANLEITUNG.sk.md), [Slovenščina](docs/SPIELANLEITUNG.sl.md), [Čeština](docs/SPIELANLEITUNG.cs.md), [Magyar](docs/SPIELANLEITUNG.hu.md), [Български](docs/SPIELANLEITUNG.bg.md), [Gaeilge](docs/SPIELANLEITUNG.ga.md), [Română](docs/SPIELANLEITUNG.ro.md), [Hrvatski](docs/SPIELANLEITUNG.hr.md)
- **Änderungen:** [`CHANGELOG.md`](CHANGELOG.md)

### Schnellstart

#### Direkt im Browser spielen

Öffne <https://exo-manager.freebuff.site>. Das Spiel läuft ohne Anmeldung. Einzelspieler und Multiplayer funktionieren dort direkt. Konten und Spielstände bleiben im jeweiligen Browser.

#### Lokal starten

Voraussetzung ist [Node.js](https://nodejs.org/) (empfohlen Version 18 oder neuer). Es müssen keine Pakete installiert werden.

```bash
git clone https://github.com/Digiseb/Exo-Manager.git
cd Exo-Manager
node server.js
```

Dann öffne `http://localhost:3000` im Browser.

Der Server liefert das Spiel aus und stellt die Multiplayer-Schnittstelle unter `/api/mp/*` bereit. Für einen größeren Bildschirm nutze die Vollbildfunktion des Browsers (F11 unter Windows/Linux, Ctrl+Cmd+F unter macOS). Das Spiel hat keinen eigenen Vollbildknopf.

Ohne Server geht Einzelspieler auch als reine Webseite: `index.html`, `styles.css` und der Ordner `js/` lassen sich mit jedem statischen Webserver ausliefern. Multiplayer braucht lokal `node server.js`, auf der veröffentlichten Website übernimmt `worker.js` diese Aufgabe.

#### Als Desktop-App (Linux, Windows, macOS)

Für Linux, Windows und macOS gibt es das Spiel als fertige App mit eigenem Fenster. Node.js muss auf dem Rechner nicht installiert sein, denn die App bringt alles mit. Die App startet den lokalen Spielserver auf `127.0.0.1` an einem freien Port. Konten und Spielstände bleiben im App-Profil auf dem Rechner.

**Stand der Umstellung auf Tauri:** Die Downloads unten kommen derzeit noch von der Electron-App (`desktop/`). Der neue Weg mit Tauri ist in `desktop-tauri/` vorbereitet (kleinere Pakete, Rust statt Electron), aber noch nicht gebaut und nicht geprüft. Deshalb bleibt Electron vorerst bestehen; wie man die Tauri-App baut, steht in [`desktop-tauri/README.md`](desktop-tauri/README.md) und unter „Entwicklung“.

**Linux (AppImage)**

1. Lade `Exo-Manager-<Version>-x86_64.AppImage` von den [GitHub-Releases](https://github.com/Digiseb/Exo-Manager/releases) herunter.
2. Mache die Datei ausführbar: `chmod +x Exo-Manager-<Version>-x86_64.AppImage`.
3. Starte sie mit einem Doppelklick oder `./Exo-Manager-<Version>-x86_64.AppImage`.

Wenn das System kein FUSE hat, starte die App mit `./Exo-Manager-<Version>-x86_64.AppImage --appimage-extract-and-run`.

**Windows (Portable EXE)**

1. Lade `Exo-Manager-<Version>-x64.exe` von den [GitHub-Releases](https://github.com/Digiseb/Exo-Manager/releases) herunter.
2. Starte die Datei mit einem Doppelklick. Es ist keine Installation nötig.

Die Datei ist nicht signiert. Windows zeigt beim ersten Start vielleicht einen SmartScreen-Hinweis („Der Computer wurde durch Windows geschützt“). Klicke auf „Weitere Informationen“ und dann auf „Trotzdem ausführen“.

**macOS (DMG/ZIP)**

1. Lade `Exo-Manager-<Version>-<Architektur>.dmg` von den [GitHub-Releases](https://github.com/Digiseb/Exo-Manager/releases) herunter (`arm64` für Apple Silicon, `x64` für Intel).
2. Öffne das DMG und ziehe `Exo-Manager` in den Ordner „Programme“. Alternativ kannst du das ZIP entpacken.
3. Starte `Exo-Manager` aus „Programme“.

Die App ist nicht signiert. Wenn macOS den Start blockiert, klicke mit der rechten Maustaste auf die App und wähle „Öffnen“, oder erlaube sie unter „Systemeinstellungen“ → „Datenschutz & Sicherheit“ → „Dennoch öffnen“.

### Funktionen

- Vier Planeten mit eigenen Vorkommen, eigenem Wasserweg und eigener Optik.
- Kampagne mit drei Missionen und freies Spiel (Sandkasten).
- Als App installierbar und offline spielbar (PWA): Web-App-Manifest, Symbole und ein Service Worker halten Startseite, Skripte, Gestaltung und geladene Sprachpakete im Cache. Einzelspieler läuft nach dem ersten Laden auch ohne Internet; Multiplayer braucht weiter den Server. Der Cache trägt die Version, deshalb kommen Updates mit jedem Release an.
- Drei Spielmodi für freies Spiel und Multiplayer: Schnell (8 Runden), Standard (16 Runden) und Schwer (24 Runden) mit eigenen Startvorräten und eigenem Verbrauch. Im freien Spiel (Einzelspieler) gibt es zusätzlich den Endlos-Modus: kein Rundenlimit, alle 8 Runden eine neue Stufe mit wahrscheinlicheren und härteren Zwischenfällen und steigendem Verbrauch (höchstens Stufe 11). Die Gefahrenleiste zeigt Stufe und Prognose; im Multiplayer bleibt die feste Rundenzahl.
- Forschungsbaum mit gezielten Upgrades: Forschungslabore liefern Forschungspunkte (3 pro Runde mit Strom, 1 ohne). Im Bereich „Forschungsbaum“ in der Seitenleiste kaufst du damit dauerhafte Upgrades in vier Zweigen mit je zwei Stufen: Energie (Solaranlagen +25 %, Energienetz für Windräder und Wohnhabitate +25 %), Gesundheit (Impfstoff: Pandemien halb so wahrscheinlich, 1 Runde kürzer, 1 Todesfall weniger; Kliniknetz: +50 % Medizin und +1 Gesundheit je Klinik), Erträge (Bohrgeräte: Erz, Silizium und Eis +25 %; Gewächshaustechnik: +25 % Nahrung, Recycling +50 % Metall) und Bau (Isolierung: 20 % weniger Verbrauch; Wartungsroboter: halber Verschleiß bei unbezahlter Wartung). Die zweite Stufe setzt die erste voraus. Frühere automatische Durchbrüche alle 10 Punkte gibt es nicht mehr; alte Spielstände behalten ihre Punkte. Im Multiplayer prüft der Server jeden Kauf.
- Mods aus JSON-Dateien: Dateien in `mods/` (Beispiele liegen bei) ändern Werte bestehender Gebäude (Kosten, Arbeiter, Energie, Wohnraum, Verbrauch, Erträge und die Texte `card`, `upkeep`, `summary`), ändern Werte bestehender Planeten und fügen neue Planeten und Ereigniskarten hinzu. Neue Gebäudetypen gehen nicht, weil Symbole, Baum und Prüfungen fest sind. Mods sind reine Daten, nie Code: `js/logic.js` liest nur feste Feldlisten, begrenzt Zahlen und zeigt Texte maskiert an; Mod-Texte laufen nicht durch die i18n-Pakete und sind daher nicht übersetzt. Ungültige Dateien werden mit Dateiname und Meldung abgelehnt und auf der Startseite angezeigt; das Spiel läuft mit den übrigen Mods und den Standardwerten weiter. `node scripts/build.js` schreibt die Dateien als Daten nach `js/mods-data.js` (für Browser und Worker), `server.js` liest `mods/*.json` direkt (`EXO_MODS_DIR` änderbar). Im Multiplayer vergleicht der Server die Kennung der Mod-Daten und lehnt Erstellen oder Beitreten bei abweichenden Daten ab (`modsMismatch`).
- Spielanleitung direkt im Spiel und auf der Startseite: Der Knopf „Spielanleitung lesen“ auf der Startseite (zwischen Sprachauswahl und Spieloptionen) und der Knopf „Anleitung“ oben im Header öffnen die Anleitung in der gewählten Sprache.
- Barrierefreie Bedienung: Tastatur- und Screenreader-Unterstützung, sichtbarer Fokus, Sprung zum Hauptinhalt, beschriftete Fortschrittsbalken und Formulare sowie größere Schrift und Touch-Ziele auf Mobilgeräten. Die Bauleiste steht mobil direkt unter der Karte.
- 17 Gebäude (neu: Forschungslabor), Anschluss und Zaun; Gebäude verbinden sich automatisch, wenn sie nebeneinander stehen.
- Gebäude-Baum: Gebäude werden freigespielt. Am Anfang ist nur das Sauerstoff-Habitat frei; danach werden Wohnhabitat, Gewächshaus, Solaranlage, Zaun und Wassertechnik frei, dann Erzmine, Schmelze, Halbleiterwerk und so weiter bis zu Kläranlage, Recycling-Station und Forschungslabor. Die Anleitung zeigt den ganzen Baum.
- Kartenzoom und große Karte: Die Karte hat 22 × 18 Felder, bei 100 % sind 16 × 12 Felder sichtbar. Mit Mausrad, Zwei-Finger-Geste oder den Tasten `+` und `−` zoomst du bis 300 % hinein und wieder heraus. Ziehe die Karte mit der Maus oder einem Finger, um den Ausschnitt zu verschieben; die transparenten Pfeilknöpfe an den vier Rändern schieben sie um je ein Feld. Die Knöpfe unten rechts auf der Karte setzen den Zoom zurück. Bauen, Auswählen und die Feldanzeige bleiben dabei voll bedienbar. Mobil steht der Tutorial-Assistent direkt unter der Karte.
- Pepp auf der Karte: Klänge mit Ton-Schalter, Bau-Funken und Konfetti, Tageszeit und Wetter, ein Rover, der ab und zu vom Forschungslabor aus das Gelände erkundet, Ereigniskarten mit Entscheidungen im Einzelspieler sowie Erfolge und Statistik im Benutzerbereich (angemeldet, oben rechts neben dem Namen). Nachrichten oder Emotes zwischen Spielern gibt es nicht.
- Bevölkerung mit Wohnraum, Geburten, Alterssterblichkeit, Arbeitskräften, Überbelegung und Hygiene: Geburten laufen auch ohne freien Wohnraum weiter und führen zu Überbelegung, die Zufriedenheit, Gesundheit und Hygiene kostet.
- Rohstoffe, Energie, Wasser, Sauerstoff, Nahrung, Medizin, Abwasser, Müll, Wartung und Verschleiß.
- Zwischenfälle und Pandemien: Arbeitsunfälle, gefährliche Spiele, ein Mörder, explodierende Gebäude, Sauerstofflecks, Kometeneinschläge (3 Runden Staub: Solaranlagen liefern keinen Strom, nur Windräder und Wohnhabitate) und Erdbeben (beschädigte oder zerstörte Gebäude) treffen die Kolonie; eine Pandemie ohne Impfstoff dauert mehrere Runden und fordert Tote, bis Isolation (Quarantäne) die Ausbreitung bremst – auf Kosten der Produktivität.
- Glücksfälle als Gegenstück zu den Zwischenfällen: Ein Frachter von der Erde bringt Nahrung, Wasser und Süßigkeiten (Zufriedenheit steigt), ein Ernte-Segen bringt mehr Nahrung, ein Meteorschauer liefert Metall und Halbleiter, ein Heiratsboom hebt Zufriedenheit und Geburtenfortschritt, ein spontanes Fest steigert die Zufriedenheit (kostet etwas Nahrung) und ein Genesungstrupp von der Erde bringt Medikamente und Gesundheit. Höchstens ein Glücksfall pro Runde, nie in derselben Runde wie ein Zwischenfall, Tierangriff, eine Infektion oder Pandemie; die Gefahrenlage zeigt die Chance als eigenen Eintrag.
- Politik mit acht Optionen für die Kolonie (darunter Familie, Geschlechtertrennung, Geburtenkontrolle gegen Überbevölkerung und Quarantäne gegen Pandemien).
- Benutzerkonten und Spielstände im Browser (localStorage), Autosave und bis zu 10 eigene Speicherplätze. Im Bereich „Gespeicherte Spiele“ lassen sich alle Spielstände samt Profilfortschritt als JSON-Datei exportieren und auf einem anderen Gerät oder in einem neuen Konto wieder importieren.
- Multiplayer für 2–4 Spieler mit gemeinsamem Planeten, kooperativem Handel statt Wettrennen, Session-Link zum Wiedereinstieg und 8, 16 oder 24 Runden je nach Modus. Das Spiel ist nicht wettbewerblich: Faire Tausche geben beiden Seiten +3 Zufriedenheit, einseitige Angebote kosten den Absender 5 Zufriedenheit. Nach der letzten Runde gibt es keinen einzelnen Sieger, sondern eine gemeinsame Übersicht. Angebote lassen sich an alle oder an einen bestimmten Spieler richten; der Empfänger kann annehmen oder ein Gegenangebot schicken. Bei der gemeinsamen Forschung zahlen Spieler Halbleiter in ein gemeinsames Ziel ein (3 je aktive Kolonie, mindestens 2); ist es erreicht, erhalten alle Beitragenden +4 Zufriedenheit.
- 44 Sprachen (Arabisch und Hebräisch mit Rechts-nach-links-Anzeige, dazu Klingon in lateinischer Umschrift); jedes Sprachpaket wird beim Start und beim Sprachwechsel einzeln geladen. Texte mit Zahlen nutzen Pluralformen je nach Zahl (`Intl.PluralRules`), etwa im Russischen, Ukrainischen, Griechischen, Arabischen und Polnischen. Dazu Tastaturbedienung und reduzierte Bewegung.

Die vollständige Anleitung steht in 44 Sprachen in `docs/` bereit; die Links stehen oben unter „Spielanleitung“.

### Screenshots

| Desktop (1440 × 900) | Mobil (390 × 844) |
| --- | --- |
| <img src="screenshots/v1.24.1-game-1440.png" alt="Spielansicht mit Karte, Kopfleiste, Wetteranzeige und Rover" width="420"> | <img src="screenshots/v1.24.1-game-390.png" alt="Spielansicht auf dem Handy" width="160"> |
| <img src="screenshots/v1.24.1-event-1440.png" alt="Ereigniskarte mit zwei Entscheidungen" width="420"> | <img src="screenshots/v1.24.1-event-390.png" alt="Ereigniskarte auf dem Handy" width="160"> |
| <img src="screenshots/v1.24.1-stats-1440.png" alt="Erfolge und Statistik auf der Startseite" width="420"> | <img src="screenshots/v1.24.1-stats-664.png" alt="Erfolge und Statistik bei 664 Pixeln Breite" width="220"> |

Die Bilder zeigen die Oberfläche in der Version 1.24.1 (deutsch); Erfolge und Statistik stehen seit 1.24.3 im Benutzerbereich.

### Projektstruktur

```text
index.html              Oberfläche und Startseite
styles.css              Gestaltung
server.js               Lokaler Server und Multiplayer-API (nur Node-Bordmittel)
worker.js               Cloudflare-Worker für die Website (Dateien + Multiplayer-API)
site-manifest.json      Vorlage für die Veröffentlichung
manifest.webmanifest   Web-App-Manifest (Name, Farben, Symbole) für die Installation
sw.js                   Service Worker: Offline-Cache (Version kommt aus VERSION)
icons/                  Symbole für die Installation (192 und 512 Pixel, erzeugt von scripts/build-icons.js)
js/logic.js             Spiellogik, Regeln, Runden, Prognose
js/render.js            Zeichnen der Karte und Gebäude auf Canvas
js/input.js             Maus, Touch und Tastatur
js/main.js              Verbindet Logik, Zeichnen, Oberfläche und Multiplayer
js/profile.js           Konten, Profil und Speicherstände
js/mp.js                Multiplayer-Client
js/i18n.js              Sprachumschaltung
js/lang/*.js            Sprachpakete (44 Sprachen, werden bei Bedarf einzeln geladen)
js/app.bundle.js        Gebündelte Browser-Skripte (erzeugt von scripts/build.js)
scripts/build.js        Bündelt die Browser-Skripte zu js/app.bundle.js und setzt die Version in sw.js
scripts/build-icons.js  Erzeugt die PWA-Symbole in icons/ (ohne Abhängigkeiten)
scripts/check.js        Prüft Syntax, Sprachschlüssel, Platzhalter und Anleitungen
scripts/build-desktop.js  Baut die Desktop-Apps: Linux-AppImage, Windows Portable EXE, macOS (DMG/ZIP)
scripts/build-appimage.js  Kurzer Aufruf für die Linux-AppImage
scripts/build-tauri.js  Baut die neue Tauri-App (in Vorbereitung): kopiert die Spieldateien, gleicht die Version ab, ruft `cargo tauri build`
scripts/build-tauri-icons.js  Erzeugt die Symbole für die Tauri-App (PNG, ICO, ICNS, ohne Abhängigkeiten)
desktop-tauri/           Neue Desktop-App mit Tauri für Linux, Windows und macOS (in Vorbereitung, noch nicht gebaut); README mit Voraussetzungen und Bau-Befehlen
desktop/                Bisherige Desktop-App (Electron) für Linux, Windows und macOS: main.js, package.json, icon.png (Spieldateien werden nach desktop/game kopiert); bleibt, bis Tauri geprüft ist
.github/workflows/check.yml  GitHub-Action: führt scripts/check.js bei jedem Push aus
docs/SPIELANLEITUNG.md  Spielanleitung und Dokumentation (Deutsch)
docs/SPIELANLEITUNG.*.md Spielanleitung in 43 weiteren Sprachen
images/titelbild.jpg    Titelbild für README und Anleitungen (1200×675, 177 KB)
screenshots/            Screenshots der Oberfläche (u. a. für die README)
README.md               Diese README (Deutsch und English)
CHANGELOG.md            Änderungsverlauf
VERSION                 Aktuelle Version
LICENSE                 GNU GPL v3
```

### Server und Einstellungen

`server.js` nutzt nur die Node-Module `http`, `fs`, `path`, `crypto` und `zlib` und liefert Textdateien mit Brotli oder gzip aus, wenn der Browser es annimmt.

| Umgebungsvariable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `3000` | Port des Servers |
| `HOST` | `0.0.0.0` | Adresse, auf der der Server lauscht |
| `EXO_DATA_DIR` | `./data` | Ordner für die Multiplayer-Daten (`multiplayer.json`) |
| `EXO_OFFLINE_MS` | `15000` | Zeit ohne Lebenszeichen, nach der ein Spieler als abwesend gilt |

Der Ordner `data/` wird nicht versioniert. Multiplayer-Räume werden dort gespeichert und nach längerer Inaktivität aufgeräumt. Benutzerkonten und Einzelspieler-Spielstände bleiben im Browser des Spielers.

### Entwicklung

- Kein Paketmanager, aber ein Build-Schritt: `node scripts/build.js` bündelt die Browser-Skripte aus `js/` ohne Abhängigkeiten zu `js/app.bundle.js` und entfernt Kommentare, Einrückung und Leerzeilen; Zeichenketten, Template-Strings, reguläre Ausdrücke und Zeilenumbrüche bleiben unverändert. Die Sprachdateien in `js/lang/` bleiben einzeln und werden bei Bedarf nachgeladen. Nach Änderungen an JavaScript-Dateien das Build-Skript ausführen; Sprachdateien brauchen keinen Build. Änderungen an HTML oder CSS sind sofort sichtbar, nachdem die Seite neu geladen wurde. Bei Änderungen an `server.js` den Server neu starten.
- Alle sichtbaren Texte laufen über die Sprachpakete. Der englische Text im Code ist der Schlüssel; `js/lang/en.js` enthält denselben Schlüssel, die übrigen Dateien in `js/lang/` nur die Übersetzungen. Die Platzhalter `{name}` müssen in allen 44 Paketen gleich sein.
- Texte mit Zahlen können statt eines Textes ein Pluralobjekt `{ one, few, many, other, … }` sein. `js/i18n.js` wählt die Form mit `Intl.PluralRules` nach der Zahl in `params` (`{count}`, `{n}`, `{rounds}`, `{target}` …).
- Keine externen Bibliotheken, CDNs, Schriftarten oder Bilder einbinden.
- Animationen bleiben ruhig; `prefers-reduced-motion` wird beachtet.
- `node scripts/check.js` prüft die Syntax aller JavaScript-Dateien, die i18n-Schlüssel, Pluralformen und Platzhalter sowie die Struktur aller 44 Anleitungen. Ein automatischer Test mit simuliertem Browser prüft das Nachladen der Sprachpakete: nur das gewählte Paket beim Start, nur das neue Paket beim Wechsel, Rückfall auf Englisch bei einem Fehler und keine Konsolenfehler. Die GitHub-Action in `.github/workflows/check.yml` führt das Skript bei jedem Push aus.
- Die Desktop-Apps baut `node scripts/build-desktop.js [linux|win|mac|all]`. Ohne Angabe wird die Plattform des aktuellen Rechners gebaut, mit `all` alle. Für Linux geht auch `node scripts/build-appimage.js`. Einmalig vorher `npm install --prefix desktop` ausführen; das lädt Electron und electron-builder in `desktop/node_modules`, nicht ins Spiel. Das Skript kopiert die Spieldateien nach `desktop/game` und legt die Pakete in `desktop/dist/` ab.
  - `linux`: `Exo-Manager-<Version>-x86_64.AppImage`
  - `win`: `Exo-Manager-<Version>-x64.exe` (Portable EXE). Geht auch unter Linux; electron-builder lädt dafür einmalig Wine herunter.
  - `mac`: `Exo-Manager-<Version>-<Architektur>.dmg` und `.zip`. Geht nur auf einem Mac.
- Die neue Desktop-App mit Tauri (in Vorbereitung) braucht Rust (rustup), `cargo tauri` (`cargo install tauri-cli --locked`) und die System-WebView mit Entwicklungs-Paketen (Linux: `libwebkit2gtk-4.1-dev`, `build-essential`, `libgtk-3-dev`, `libsoup-3.0-dev`, `librsvg2-dev`, `libayatana-appindicator3-dev`; Windows: WebView2 und MSVC-Build-Tools; macOS: Xcode Command Line Tools). Dann: `node scripts/build.js`, `node scripts/build-tauri.js --prepare` und `node scripts/build-tauri.js [linux|win|mac]`. `--prepare` kopiert die Spieldateien nach `desktop-tauri/src-tauri/game`, erzeugt die Symbole und gleicht die Version an; `--check` meldet nur die Voraussetzungen. Gebaut wird nur auf dem jeweiligen Betriebssystem; die Pakete liegen danach unter `desktop-tauri/src-tauri/target/release/bundle/`. In der Cloud-Umgebung ohne Rust und Systempakete ist der Bau nicht möglich. Einzelheiten in [`desktop-tauri/README.md`](desktop-tauri/README.md).
- Vor dem Push die geänderten Dateien mit `node --check` prüfen und die geänderte Logik mit Node oder im Browser testen.

### Veröffentlichung

Die Website läuft auf einer Freebuff-Site (Site-ID `3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10`) mit zwei Umgebungen. Beide werden aus `site-manifest.json` veröffentlicht; die statischen Dateien liegen im nicht versionierten Ordner `site-assets/`.

| Adresse | Umgebung | Branch |
| --- | --- | --- |
| Public: <https://exo-manager.freebuff.site> | `production` | `main` |
| Preview: <https://exo-manager-3paeba-preview.freebuff.site> | `preview` | `dev` |

Einstieg ist `worker.js` (Cloudflare Worker, ESM), Speicher eine D1-Datenbank mit dem Binding `DB` (Tabelle `rooms` wird beim ersten Aufruf angelegt). Production und Preview haben je eine eigene D1-Datenbank, damit der Multiplayer getrennt läuft.

Für eine neue Veröffentlichung zuerst `node scripts/build.js` ausführen (bündelt die Skripte aus `js/` zu `js/app.bundle.js`, die Sprachdateien bleiben einzeln) und dann die öffentlichen Dateien nach `site-assets/` kopieren:

```bash
rsync -a --delete index.html styles.css LICENSE manifest.webmanifest sw.js icons js docs images site-assets/
```

Dann `site-manifest.json` mit dem Freebuff-Sites-Werkzeug veröffentlichen: Aktion `deploy`, `siteId: "3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10"`, `manifestPath: "site-manifest.json"`, eine neue `requestId` und `environment: "production"` für die Public-Adresse (`main`) oder `environment: "preview"` für die Preview-Adresse (`dev`). `worker.js` und `js/logic.js` sind die Module, `site-assets/` sind die statischen Dateien. Der Worker liefert `/api/mp/*` aus und blockiert interne Dateien wie `/server.js` und `/data/`.

**Regel für die Public-Adresse:** Die Public-Adresse zeigt immer genau den Stand, der auf GitHub in `main` gepusht ist. `main` wächst nur bei einem Release (siehe „Branch- und Preview-Regel“). Nach jedem Push auf `main` wird die Public-Adresse aus genau diesem Commit neu gebaut und veröffentlicht. Danach mit `curl` prüfen, dass die Seite die neue Versionsnummer liefert:

```bash
curl -s https://exo-manager.freebuff.site/ | grep -o '<span id="app-version">[^<]*' | head -1
```

### Branch- und Preview-Regel

Neue Änderungen und Funktionen laufen zuerst über den Branch `dev` und die Preview-Adresse. Der Branch `dev` zweigt von `main` ab. `main` und die Public-Adresse bleiben auf dem letzten Release, während `dev` weiterwächst.

1. Auf `dev` entwickeln und normal committen. Auf `dev` gibt es keinen Tag und kein GitHub-Release.
2. Die Version aus `dev` auf der Preview-Adresse veröffentlichen (Anleitung unten). Die Public-Adresse bleibt dabei unberührt.
3. Der Besitzer probiert die Änderung auf der Preview-Adresse aus.
4. Änderungen und Bugfixes sammeln: Es gibt nicht für jede Änderung ein Release. Erst wenn der Besitzer ein Release möchte oder sich genug Änderungen angesammelt haben, wird `dev` nach `main` gemergt.
5. Für ein Release: Version in [`VERSION`](VERSION) nach Semantic Versioning setzen (für die Preview-Adresse darf sie auf `dev` schon gesetzt sein), die Einträge in [`CHANGELOG.md`](CHANGELOG.md) unter `Unreleased` zu einem Release-Eintrag mit Datum zusammenfassen, `APP_VERSION` in `js/main.js`, die Versionsangaben in `index.html`, `desktop/package.json` sowie `desktop/package-lock.json` und (für Tauri) `desktop-tauri/src-tauri/tauri.conf.json` sowie `Cargo.toml` anpassen, committen, `dev` nach `main` mergen, Tag `vMAJOR.MINOR.PATCH` setzen und `main` samt Tag pushen.
6. Danach die Public-Adresse aus `main` veröffentlichen und die Versionsnummer per `curl` prüfen.
7. Desktop-Pakete bauen (`node scripts/build-desktop.js linux+win`), ein GitHub-Release für den Tag mit den Paketen anlegen und danach alle älteren GitHub-Releases löschen, sodass nur das neueste Release zum Download steht (die Git-Tags bleiben als Versionshistorie erhalten).

**Nur das neueste Release auf GitHub:** Auf der Releases-Seite steht immer nur das aktuelle Release mit seinen Download-Dateien (AppImage, EXE). Ältere Releases werden beim nächsten Release gelöscht. Die alten Git-Tags bleiben bestehen.

Die Preview-Adresse neu veröffentlichen (Branch `dev`, `environment: "preview"`, Site-ID `3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10`):

```bash
git checkout dev
node scripts/build.js
node scripts/check.js
rsync -a --delete index.html styles.css LICENSE manifest.webmanifest sw.js icons js docs images site-assets/
```

Danach im Freebuff-Sites-Werkzeug `deploy` mit `siteId: "3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10"`, `environment: "preview"`, `manifestPath: "site-manifest.json"` und einer neuen `requestId` ausführen (die `requestId` muss bei jedem Deploy neu sein; nach einem Fehler dieselbe `requestId` erneut verwenden). Die Public-Adresse wird mit demselben Aufruf und `environment: "production"` nur beim Release aus `main` veröffentlicht. Prüfen:

```bash
curl -s https://exo-manager-3paeba-preview.freebuff.site/ | grep -o '<span id="app-version">[^<]*' | head -1
```

### Versionierung

Jede Weiterentwicklung wird versioniert, aber nicht jede Änderung bekommt sofort ein Release. Die Version wird erst beim Merge von `dev` nach `main` erhöht (siehe „Branch- und Preview-Regel“):

1. Auf `dev` entwickeln und committen, ohne Tag und Release. Jede Änderung bekommt einen Eintrag unter `Unreleased` in [`CHANGELOG.md`](CHANGELOG.md).
2. Beim Release die Version nach Semantic Versioning in [`VERSION`](VERSION) setzen und die Einträge unter `Unreleased` als Release-Eintrag mit Datum eintragen.
3. Den Merge auf `main` mit einem Tag `vMAJOR.MINOR.PATCH` versehen, zum Beispiel `git tag v1.0.0`.
4. Commit und Tag auf `main` pushen, die Public-Adresse aus `main` veröffentlichen und das GitHub-Release mit den Desktop-Paketen anlegen. Ältere GitHub-Releases werden dabei gelöscht.

Neue Funktionen erhöhen die MINOR-Version, Fehlerbehebungen die PATCH-Version, inkompatible Änderungen die MAJOR-Version.

### Transparenz

Exo-Manager ist **Owner-kuratiert, aber KI-generiert**.

- **Owner und Kuratierung:** Digiseb hat das Spiel in Auftrag gegeben, die Anforderungen und Regeln festgelegt, Entscheidungen getroffen, Ergebnisse geprüft und die Veröffentlichungen freigegeben.
- **KI-Erstellung:** Quellcode, Spieltexte, Übersetzungen, Anleitung und Dokumentation wurden mit dem KI-Coding-Agenten **Buffy** auf Freebuff erstellt.
- **Eingesetztes Modell:** **DeepSeek V4.1 Flash**.
- **Inferenz-Kapazität:** Vielen Dank an [Freebuff](https://freebuff.com) für die Bereitstellung der Inferenz-Kapazität, mit der dieses Projekt entwickelt und veröffentlicht werden konnte.

### Lizenz

Exo-Manager steht unter der GNU General Public License, Version 3 (`GPL-3.0-only`). Siehe [`LICENSE`](LICENSE).

---

## English

Exo-Manager is a free browser base-building and colony simulation game. You land on an alien planet, build habitats, water supply, energy, food and protection, and lead your colony through three missions or into free play. Several players can work together on a shared planet. The game is built around cooperation: fair trades reward both sides, one-sided offers cost the sender satisfaction, and there is no single winner at the end.

The game runs entirely in the browser (HTML, CSS, JavaScript, Canvas). There are no external libraries and no external fonts. `node scripts/build.js` bundles the browser scripts into `js/app.bundle.js` without extra packages and removes comments, indentation and blank lines. Each language pack is loaded separately at start or when the language changes.

- **Version:** see [`VERSION`](VERSION) – last released `1.29.0`
- **Play in the browser:** <https://exo-manager.freebuff.site> (no login, with online multiplayer)
- **Languages:** 44 languages: English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski
- **License:** GNU GPL v3 – see [`LICENSE`](LICENSE)
- **Copyright:** © 2026 Digiseb
- **Game guide:** [`docs/SPIELANLEITUNG.en.md`](docs/SPIELANLEITUNG.en.md) and 43 more languages: [Deutsch](docs/SPIELANLEITUNG.md), [Français](docs/SPIELANLEITUNG.fr.md), [Español](docs/SPIELANLEITUNG.es.md), [Türkçe](docs/SPIELANLEITUNG.tr.md), [العربية](docs/SPIELANLEITUNG.ar.md), [Русский](docs/SPIELANLEITUNG.ru.md), [中文](docs/SPIELANLEITUNG.zh.md), [日本語](docs/SPIELANLEITUNG.ja.md), [Esperanto](docs/SPIELANLEITUNG.eo.md), [Klingon](docs/SPIELANLEITUNG.tlh.md), [Italiano](docs/SPIELANLEITUNG.it.md), [Українська](docs/SPIELANLEITUNG.uk.md), [Ελληνικά](docs/SPIELANLEITUNG.el.md), [Latina](docs/SPIELANLEITUNG.la.md), [Kiswahili](docs/SPIELANLEITUNG.sw.md), [हिन्दी](docs/SPIELANLEITUNG.hi.md), [Hausa](docs/SPIELANLEITUNG.ha.md), [አማርኛ](docs/SPIELANLEITUNG.am.md), [Português](docs/SPIELANLEITUNG.pt.md), [Tok Pisin](docs/SPIELANLEITUNG.tpi.md), [Vosa Vakaviti](docs/SPIELANLEITUNG.fj.md), [Gagana Samoa](docs/SPIELANLEITUNG.sm.md), [Te Reo Māori](docs/SPIELANLEITUNG.mi.md), [Bahasa Indonesia](docs/SPIELANLEITUNG.id.md), [বাংলা](docs/SPIELANLEITUNG.bn.md), [עברית](docs/SPIELANLEITUNG.he.md), [Svenska](docs/SPIELANLEITUNG.sv.md), [Suomi](docs/SPIELANLEITUNG.fi.md), [Polski](docs/SPIELANLEITUNG.pl.md), [Dansk](docs/SPIELANLEITUNG.da.md), [Nederlands](docs/SPIELANLEITUNG.nl.md), [Eesti](docs/SPIELANLEITUNG.et.md), [Latviešu](docs/SPIELANLEITUNG.lv.md), [Lietuvių](docs/SPIELANLEITUNG.lt.md), [Malti](docs/SPIELANLEITUNG.mt.md), [Slovenčina](docs/SPIELANLEITUNG.sk.md), [Slovenščina](docs/SPIELANLEITUNG.sl.md), [Čeština](docs/SPIELANLEITUNG.cs.md), [Magyar](docs/SPIELANLEITUNG.hu.md), [Български](docs/SPIELANLEITUNG.bg.md), [Gaeilge](docs/SPIELANLEITUNG.ga.md), [Română](docs/SPIELANLEITUNG.ro.md), [Hrvatski](docs/SPIELANLEITUNG.hr.md)
- **Changes:** [`CHANGELOG.md`](CHANGELOG.md)

### Quick start

#### Play directly in the browser

Open <https://exo-manager.freebuff.site>. The game runs without registration. Single-player and multiplayer work there directly. Accounts and saves stay in the respective browser.

#### Start locally

You need [Node.js](https://nodejs.org/) (version 18 or newer recommended). No packages need to be installed.

```bash
git clone https://github.com/Digiseb/Exo-Manager.git
cd Exo-Manager
node server.js
```

Then open `http://localhost:3000` in your browser.

The server serves the game and provides the multiplayer interface under `/api/mp/*`. For a larger screen, use the browser's fullscreen mode (F11 on Windows/Linux, Ctrl+Cmd+F on macOS). The game has no fullscreen button of its own.

Single-player also works without a server as a plain website: `index.html`, `styles.css` and the `js/` folder can be served by any static web server. Multiplayer needs `node server.js` locally; on the published website, `worker.js` handles this task.

#### As desktop app (Linux, Windows, macOS)

For Linux, Windows and macOS, the game is available as a ready-made app with its own window. Node.js does not need to be installed on the computer because the app includes everything. The app starts the local game server on `127.0.0.1` on a free port. Accounts and saves stay in the app profile on the computer.

**Status of the move to Tauri:** The downloads below still come from the Electron app (`desktop/`) for now. The new Tauri path is prepared in `desktop-tauri/` (smaller packages, Rust instead of Electron) but has not been built or tested yet. Electron therefore stays until then; how to build the Tauri app is described in [`desktop-tauri/README.md`](desktop-tauri/README.md) and under "Development".

**Linux (AppImage)**

1. Download `Exo-Manager-<version>-x86_64.AppImage` from the [GitHub releases](https://github.com/Digiseb/Exo-Manager/releases).
2. Make the file executable: `chmod +x Exo-Manager-<version>-x86_64.AppImage`.
3. Start it with a double click or `./Exo-Manager-<version>-x86_64.AppImage`.

If the system has no FUSE, start the app with `./Exo-Manager-<version>-x86_64.AppImage --appimage-extract-and-run`.

**Windows (portable EXE)**

1. Download `Exo-Manager-<version>-x64.exe` from the [GitHub releases](https://github.com/Digiseb/Exo-Manager/releases).
2. Start the file with a double click. No installation is needed.

The file is not signed. On the first start, Windows may show a SmartScreen warning ("Windows protected your PC"). Click "More info" and then "Run anyway".

**macOS (DMG/ZIP)**

1. Download `Exo-Manager-<version>-<arch>.dmg` from the [GitHub releases](https://github.com/Digiseb/Exo-Manager/releases) (`arm64` for Apple Silicon, `x64` for Intel).
2. Open the DMG and move `Exo-Manager` to the "Applications" folder. Alternatively, unzip the ZIP file.
3. Start `Exo-Manager` from "Applications".

The app is not signed. If macOS blocks the start, right-click the app and choose "Open", or allow it under "System Settings" → "Privacy & Security" → "Open Anyway".

### Features

- Four planets with their own deposits, water source and look.
- Campaign with three missions and free play (sandbox).
- Installable and playable offline as an app (PWA): a web app manifest, icons and a service worker keep the start page, scripts, styles and loaded language packs in the cache. Single player runs without internet after the first load; multiplayer still needs the server. The cache carries the version, so updates arrive with every release.
- Three game modes for free play and multiplayer: Fast (8 rounds), Standard (16 rounds) and Hard (24 rounds) with their own starting resources and consumption. Free play in single player adds the Endless mode: no round limit, a new stage every 8 rounds with more likely and harder incidents and rising consumption (up to stage 11). The threat panel shows the stage and forecast; multiplayer keeps its fixed number of rounds.
- Research tree with targeted upgrades: research labs produce research points (3 per round with power, 1 without). In the "Research tree" card in the sidebar you spend them on permanent upgrades in four branches with two tiers each: energy (solar arrays +25 %, energy grid for wind turbines and habitats +25 %), health (vaccine: pandemics half as likely, 1 round shorter, 1 fewer death; clinic network: +50 % medicine and +1 health per clinic), yields (mining drills: ore, silicon and ice +25 %; greenhouse techniques: +25 % food, recycling +50 % metal) and building (insulation: 20 % less consumption; maintenance robots: half the wear from unpaid maintenance). Tier 2 requires tier 1. The old automatic breakthrough every 10 points is gone; old saves keep their points. In multiplayer the server checks every purchase.
- Mods from JSON files: files in `mods/` (examples are included) change values of existing buildings (cost, workers, energy, housing, consumption, yields and the texts `card`, `upkeep`, `summary`), change values of existing planets and add new planets and event cards. New building types are not possible because icons, tree and rules are fixed. Mods are data only, never code: `js/logic.js` reads fixed field lists only, limits numbers and shows texts escaped; mod texts do not go through the i18n packs and are therefore not translated. Invalid files are rejected with file name and message and shown on the start screen; the game keeps running with the remaining mods and the default values. `node scripts/build.js` writes the files as data to `js/mods-data.js` (for browser and worker), `server.js` reads `mods/*.json` directly (path changeable with `EXO_MODS_DIR`). In multiplayer the server compares the signature of the mod data and rejects creating or joining when the data differs (`modsMismatch`).
- Game guide directly in the game and on the start screen: the "Read the game guide" button on the start screen (between the language choice and the play options) and the "Guide" button at the top of the header open the guide in the selected language.
- Accessible controls: keyboard and screen reader support, visible focus, skip link to the main content, labelled progress bars and forms, and larger text and touch targets on mobile. On mobile, the build bar sits directly below the map.
- 17 buildings (new: Research Lab), connections and fence; buildings connect automatically when they stand next to each other.
- Building tree: you unlock buildings by playing. At the start only the Oxygen Habitat is free; then Habitat, Greenhouse, Solar Array, fence and water technology unlock, then Ore Mine, Smelter, Semiconductor Plant and so on up to Wastewater Plant, Recycling Station and Research Lab. The guide shows the full tree.
- Map zoom and large map: the map has 22 × 18 tiles; at 100 % you see 16 × 12 tiles. Use the mouse wheel, a two-finger gesture, or the `+` and `−` keys to zoom in and out up to 300 %. Drag the map with the mouse or one finger to move the view; the transparent arrow buttons at the four edges move it by one tile each. The buttons at the bottom right of the map reset the zoom. Building, selecting and the tile readout stay fully usable. On mobile, the tutorial assistant sits directly under the map.
- Extra polish on the map: sounds with a sound switch, build sparks and confetti, time of day and weather, a rover that now and then explores the terrain from the research lab, event cards with choices in single player, plus achievements and statistics in the user area (signed in, at the top right next to your name). There are no messages or emotes between players.
- Population with housing, births, deaths of old age, workers, overcrowding and hygiene: births continue even without free housing and cause overcrowding, which costs satisfaction, health and hygiene.
- Raw materials, energy, water, oxygen, food, medicine, wastewater, waste, maintenance and wear.
- Incidents and pandemics: workplace accidents, dangerous games, a murderer, exploding buildings, oxygen leaks, comet impacts (3 rounds of dust: solar arrays produce no power, only wind turbines and habitats do) and earthquakes (damaged or destroyed buildings) hit the colony; a pandemic without a vaccine lasts several rounds and kills residents until isolation (Quarantine) slows the spread – at the cost of productivity.
- Good fortune as the counterpart to incidents: a freighter from Earth brings food, water and sweets (satisfaction rises), a harvest blessing brings more food, a meteor shower yields metal and semiconductors, a wedding boom lifts satisfaction and birth progress, a spontaneous festival raises satisfaction (costs some food), and a medical team from Earth brings medicine and health. At most one good fortune per round, never in the same round as an incident, animal attack, infection or pandemic; the threat panel shows the chance in its own entry.
- Politics with eight colony options (including family, gender segregation, birth control against overpopulation and quarantine against pandemics).
- User accounts and saves in the browser (localStorage), autosave and up to 10 own save slots. In the “Saved games” area you can export all saves and profile progress as a JSON file and import them again on another device or in a new account.
- Multiplayer for 2–4 players with a shared planet, cooperative trade instead of a race, a session link to rejoin and 8, 16 or 24 rounds depending on the mode. The game is not competitive: fair trades give both sides +3 satisfaction, and one-sided offers cost the sender 5 satisfaction. After the last round there is no single winner, only a shared summary. Offers can go to everyone or to one player; the recipient can accept or send a counter offer. In shared research, players pay semiconductors into a common goal (3 per active colony, at least 2); when it is reached, all contributors gain +4 satisfaction.
- 44 languages (Arabic and Hebrew with right-to-left layout, Klingon in romanized form); each language pack is loaded separately at start and when the language changes. Texts with numbers use plural forms selected by the number (`Intl.PluralRules`), for example in Russian, Ukrainian, Greek, Arabic and Polish. Plus keyboard control and reduced motion.

The full guide is available in 44 languages in `docs/`; the links are above under "Game guide".

### Screenshots

| Desktop (1440 × 900) | Mobile (390 × 844) |
| --- | --- |
| <img src="screenshots/v1.24.1-game-1440.png" alt="Game view with map, top bar, weather display and rover" width="420"> | <img src="screenshots/v1.24.1-game-390.png" alt="Game view on a phone" width="160"> |
| <img src="screenshots/v1.24.1-event-1440.png" alt="Event card with two choices" width="420"> | <img src="screenshots/v1.24.1-event-390.png" alt="Event card on a phone" width="160"> |
| <img src="screenshots/v1.24.1-stats-1440.png" alt="Achievements and statistics on the start page" width="420"> | <img src="screenshots/v1.24.1-stats-664.png" alt="Achievements and statistics at 664 pixels width" width="220"> |

The screenshots show the interface in version 1.24.1 (German); since 1.24.3, achievements and statistics are in the user area.

### Project structure

```text
index.html              Interface and start screen
styles.css              Styling
server.js               Local server and multiplayer API (Node built-ins only)
worker.js               Cloudflare Worker for the website (files + multiplayer API)
site-manifest.json      Deployment manifest
manifest.webmanifest   Web app manifest (name, colours, icons) for installation
sw.js                   Service worker: offline cache (version comes from VERSION)
icons/                  Icons for installation (192 and 512 pixels, built by scripts/build-icons.js)
js/logic.js             Game logic, rules, rounds, forecast
js/render.js            Drawing the map and buildings on canvas
js/input.js             Mouse, touch and keyboard
js/main.js              Connects logic, drawing, interface and multiplayer
js/app.bundle.js        Bundled browser scripts (built by scripts/build.js)
scripts/build.js        Bundles the browser scripts into js/app.bundle.js and sets the version in sw.js
scripts/build-icons.js  Builds the PWA icons in icons/ (no dependencies)
scripts/check.js        Checks syntax, i18n keys, placeholders and guides
scripts/build-desktop.js  Builds the desktop apps: Linux AppImage, Windows portable EXE, macOS (DMG/ZIP)
scripts/build-appimage.js  Shortcut for the Linux AppImage
scripts/build-tauri.js  Builds the new Tauri app (in preparation): copies the game files, syncs the version, runs `cargo tauri build`
scripts/build-tauri-icons.js  Generates the Tauri app icons (PNG, ICO, ICNS, no dependencies)
desktop-tauri/           New desktop app with Tauri for Linux, Windows and macOS (in preparation, not built yet); README with requirements and build commands
desktop/                Previous desktop app (Electron) for Linux, Windows and macOS: main.js, package.json, icon.png (game files are copied to desktop/game); stays until Tauri is tested
.github/workflows/check.yml  GitHub Action: runs scripts/check.js on every push
js/profile.js           Accounts, profile and saves
js/mp.js                Multiplayer client
js/i18n.js              Language switching
js/lang/*.js            Language packs (44 languages, loaded one at a time on demand)
docs/SPIELANLEITUNG.md  Game guide and documentation (German)
docs/SPIELANLEITUNG.*.md Game guide in 43 more languages
images/titelbild.jpg    Title image for README and guides (1200×675, 177 KB)
screenshots/            Interface screenshots (e.g. for the README)
README.md               This README (German and English)
CHANGELOG.md            Change history
VERSION                 Current version
LICENSE                 GNU GPL v3
```

### Server and settings

`server.js` uses only the Node modules `http`, `fs`, `path`, `crypto` and `zlib` and serves text files with Brotli or gzip when the browser accepts it.

| Environment variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `3000` | Server port |
| `HOST` | `0.0.0.0` | Address the server listens on |
| `EXO_DATA_DIR` | `./data` | Folder for multiplayer data (`multiplayer.json`) |
| `EXO_OFFLINE_MS` | `15000` | Time without a sign of life after which a player counts as away |

The `data/` folder is not versioned. Multiplayer rooms are stored there and cleaned up after a longer period of inactivity. User accounts and single-player saves stay in the player's browser.

### Development

- No package manager, but one build step: `node scripts/build.js` bundles the browser scripts from `js/` into `js/app.bundle.js` without dependencies and removes comments, indentation and blank lines; strings, template strings, regular expressions and line breaks stay unchanged. The language files in `js/lang/` stay separate and are loaded on demand. Run the build script after changes to JavaScript files; language files need no build. Changes to HTML or CSS are visible immediately after reloading the page. Restart the server after changes to `server.js`.
- All visible text goes through the language packs. The English text in the code is the key; `js/lang/en.js` contains the same key, the other files in `js/lang/` only the translations. The placeholders `{name}` must be the same in all 44 packs.
- Texts with numbers can be a plural object `{ one, few, many, other, … }` instead of a string. `js/i18n.js` picks the form with `Intl.PluralRules` from the number in `params` (`{count}`, `{n}`, `{rounds}`, `{target}` …).
- Do not include external libraries, CDNs, fonts or images.
- Animations stay calm; `prefers-reduced-motion` is respected.
- `node scripts/check.js` checks the syntax of all JavaScript files, the i18n keys, plural forms and placeholders and the structure of all 44 guides. An automatic test with a simulated browser checks language pack loading: only the selected pack at start, only the new pack on a switch, fallback to English on a failed load and no console errors. The GitHub Action in `.github/workflows/check.yml` runs the script on every push.
- Build the desktop apps with `node scripts/build-desktop.js [linux|win|mac|all]`. Without an argument, it builds for the current computer's platform; `all` builds all. For Linux, `node scripts/build-appimage.js` also works. Run `npm install --prefix desktop` once beforehand; it installs Electron and electron-builder into `desktop/node_modules`, not into the game. The script copies the game files to `desktop/game` and writes the packages to `desktop/dist/`.
  - `linux`: `Exo-Manager-<version>-x86_64.AppImage`
  - `win`: `Exo-Manager-<version>-x64.exe` (portable EXE). Also works on Linux; electron-builder downloads Wine once for this.
  - `mac`: `Exo-Manager-<version>-<arch>.dmg` and `.zip`. Works only on a Mac.
- The new desktop app with Tauri (in preparation) needs Rust (rustup), `cargo tauri` (`cargo install tauri-cli --locked`) and the system WebView with development packages (Linux: `libwebkit2gtk-4.1-dev`, `build-essential`, `libgtk-3-dev`, `libsoup-3.0-dev`, `librsvg2-dev`, `libayatana-appindicator3-dev`; Windows: WebView2 and MSVC build tools; macOS: Xcode Command Line Tools). Then run `node scripts/build.js`, `node scripts/build-tauri.js --prepare` and `node scripts/build-tauri.js [linux|win|mac]`. `--prepare` copies the game files to `desktop-tauri/src-tauri/game`, generates the icons and syncs the version; `--check` only reports the prerequisites. Building works only on the matching operating system; the packages are then in `desktop-tauri/src-tauri/target/release/bundle/`. In the cloud environment without Rust and system packages, the build is not possible. Details are in [`desktop-tauri/README.md`](desktop-tauri/README.md).
- Before pushing, check changed files with `node --check` and test changed logic with Node or in the browser.

### Deployment

The website runs on one Freebuff Site (site ID `3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10`) with two environments. Both are deployed from `site-manifest.json`; the static files live in the unversioned folder `site-assets/`.

| Address | Environment | Branch |
| --- | --- | --- |
| Public: <https://exo-manager.freebuff.site> | `production` | `main` |
| Preview: <https://exo-manager-3paeba-preview.freebuff.site> | `preview` | `dev` |

The entry point is `worker.js` (Cloudflare Worker, ESM); storage is a D1 database with the binding `DB` (table `rooms` is created on the first request). Production and preview each have their own D1 database so multiplayer runs separately.

For a new deployment, first run `node scripts/build.js` (bundles the scripts from `js/` into `js/app.bundle.js`; the language files stay separate) and then copy the public files into `site-assets/`:

```bash
rsync -a --delete index.html styles.css LICENSE manifest.webmanifest sw.js icons js docs images site-assets/
```

Then deploy `site-manifest.json` with the Freebuff Sites tool: action `deploy`, `siteId: "3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10"`, `manifestPath: "site-manifest.json"`, a new `requestId`, and `environment: "production"` for the Public address (`main`) or `environment: "preview"` for the Preview address (`dev`). `worker.js` and `js/logic.js` are the modules, `site-assets/` holds the static files. The worker serves `/api/mp/*` and blocks internal files such as `/server.js` and `/data/`.

**Rule for the Public address:** the Public address always shows exactly the state that is pushed to `main` on GitHub. `main` only grows at a release (see "Branch and preview rule"). After every push to `main`, rebuild and publish the Public address from exactly that commit. Then use `curl` to check that the page returns the new version number:

```bash
curl -s https://exo-manager.freebuff.site/ | grep -o '<span id="app-version">[^<]*' | head -1
```

### Branch and preview rule

New changes and features go through the branch `dev` and the Preview address first. The `dev` branch starts from `main`. `main` and the Public address stay on the last release while `dev` keeps growing.

1. Develop on `dev` and commit as usual. There is no tag and no GitHub release on `dev`.
2. Publish the version from `dev` to the Preview address (instructions below). The Public address stays untouched.
3. The owner tries the change on the Preview address.
4. Collect changes and bug fixes: there is no release for every change. Only when the owner wants a release or enough changes have piled up is `dev` merged into `main`.
5. For a release: set the version in [`VERSION`](VERSION) according to Semantic Versioning (it may already be set on `dev` for the Preview address), turn the entries under `Unreleased` in [`CHANGELOG.md`](CHANGELOG.md) into one release entry with a date, update `APP_VERSION` in `js/main.js`, the version strings in `index.html`, `desktop/package.json` plus `desktop/package-lock.json` and (for Tauri) `desktop-tauri/src-tauri/tauri.conf.json` plus `Cargo.toml`, commit, merge `dev` into `main`, add the tag `vMAJOR.MINOR.PATCH` and push `main` and the tag.
6. Then publish the Public address from `main` and check the version number with `curl`.
7. Build the desktop packages (`node scripts/build-desktop.js linux+win`), create a GitHub release for the tag with the packages, and then delete all older GitHub releases so that only the newest release is available for download (the git tags stay as version history).

**Only the newest release on GitHub:** the releases page always shows only the current release with its download files (AppImage, EXE). Older releases are deleted with the next release. The old git tags stay.

Publish the Preview address again (branch `dev`, `environment: "preview"`, site ID `3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10`):

```bash
git checkout dev
node scripts/build.js
node scripts/check.js
rsync -a --delete index.html styles.css LICENSE manifest.webmanifest sw.js icons js docs images site-assets/
```

Then run the Freebuff Sites tool `deploy` with `siteId: "3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10"`, `environment: "preview"`, `manifestPath: "site-manifest.json"` and a new `requestId` (the `requestId` must be new for every deploy; after an error, use the same `requestId` again). The Public address is published with the same call and `environment: "production"` only at a release from `main`. Check:

```bash
curl -s https://exo-manager-3paeba-preview.freebuff.site/ | grep -o '<span id="app-version">[^<]*' | head -1
```

### Versioning

Every further development is versioned, but not every change gets a release right away. The version is increased only when `dev` is merged into `main` (see "Branch and preview rule"):

1. Develop and commit on `dev`, without a tag or release. Every change gets an entry under `Unreleased` in [`CHANGELOG.md`](CHANGELOG.md).
2. At a release, set the version in [`VERSION`](VERSION) according to Semantic Versioning and turn the entries under `Unreleased` into a release entry with a date.
3. Add a tag `vMAJOR.MINOR.PATCH` to the merge on `main`, for example `git tag v1.0.0`.
4. Push the commit and tag to `main`, publish the Public address from `main` and create the GitHub release with the desktop packages. Older GitHub releases are deleted in the process.

New features increase the MINOR version, bug fixes the PATCH version, incompatible changes the MAJOR version.

### Transparency

Exo-Manager is **owner-curated but AI-generated**.

- **Owner and curation:** Digiseb commissioned the game, defined the requirements and rules, made decisions, reviewed results and approved the releases.
- **AI generation:** Source code, game texts, translations, guide and documentation were created with the AI coding agent **Buffy** on Freebuff.
- **Model used:** **DeepSeek V4.1 Flash**.
- **Inference capacity:** Many thanks to [Freebuff](https://freebuff.com) for providing the inference capacity that made this project possible to build and publish.

### License

Exo-Manager is released under the GNU General Public License, version 3 (`GPL-3.0-only`). See [`LICENSE`](LICENSE).

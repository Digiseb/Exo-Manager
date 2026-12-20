# Exo-Manager

Exo-Manager ist ein kostenloses Aufbau- und Koloniespiel im Browser. Du landest auf einem fremden Planeten, baust Wohnhabitate, Wasserversorgung, Energie, Nahrung und Schutz auf und führst deine Kolonie durch drei Missionen oder ins freie Spiel. Mehrere Spieler können auf einem gemeinsamen Planeten gegeneinander spielen.

Das Spiel läuft vollständig im Browser (HTML, CSS, JavaScript, Canvas). Es gibt keine externen Bibliotheken, keine Schriftarten von außen und keine Build-Werkzeuge.

- **Version:** siehe [`VERSION`](VERSION) – aktuell `1.2.0`
- **Spielbar im Browser:** <https://exo-manager-3paeba.freebuff.site> (ohne Login, mit Online-Multiplayer)
- **Sprachen:** English, Deutsch, Français, Español
- **Lizenz:** GNU GPL v3 – siehe [`LICENSE`](LICENSE)
- **Copyright:** © 2026 Digiseb
- **Spielanleitung:** [`docs/SPIELANLEITUNG.md`](docs/SPIELANLEITUNG.md)
- **Änderungen:** [`CHANGELOG.md`](CHANGELOG.md)

## Schnellstart

### Direkt im Browser spielen

Öffne <https://exo-manager-3paeba.freebuff.site>. Das Spiel läuft ohne Anmeldung. Einzelspieler und Multiplayer funktionieren dort direkt. Konten und Spielstände bleiben im jeweiligen Browser.

### Lokal starten

Voraussetzung ist [Node.js](https://nodejs.org/) (empfohlen Version 18 oder neuer). Es müssen keine Pakete installiert werden.

```bash
git clone https://github.com/Digiseb/Exo-Manager.git
cd Exo-Manager
node server.js
```

Dann öffne `http://localhost:3000` im Browser.

Der Server liefert das Spiel aus und stellt die Multiplayer-Schnittstelle unter `/api/mp/*` bereit. Für einen größeren Bildschirm nutze die Vollbildfunktion des Browsers (F11 unter Windows/Linux, Ctrl+Cmd+F unter macOS). Das Spiel hat keinen eigenen Vollbildknopf.

Ohne Server geht Einzelspieler auch als reine Webseite: `index.html`, `styles.css` und der Ordner `js/` lassen sich mit jedem statischen Webserver ausliefern. Multiplayer braucht immer `node server.js`.

## Funktionen

- Vier Planeten mit eigenen Vorkommen, eigenem Wasserweg und eigener Optik.
- Kampagne mit drei Missionen und freies Spiel (Sandkasten).
- 16 Gebäude, Anschluss und Zaun; Gebäude verbinden sich automatisch, wenn sie nebeneinander stehen.
- Bevölkerung mit Wohnraum, Geburten, Arbeitskräften, Überbelegung und Hygiene.
- Rohstoffe, Energie, Wasser, Sauerstoff, Nahrung, Medizin, Abwasser, Müll, Wartung und Verschleiß.
- Politik mit sechs Optionen für die Kolonie (darunter Familie und Geschlechtertrennung).
- Benutzerkonten und Spielstände im Browser (localStorage), Autosave und bis zu 10 eigene Speicherplätze.
- Multiplayer für 2–4 Spieler mit gemeinsamem Planeten, Handel und 12 Runden.
- Vier Sprachen, Tastaturbedienung und reduzierte Bewegung.

Die vollständige Anleitung steht in [`docs/SPIELANLEITUNG.md`](docs/SPIELANLEITUNG.md).

## Projektstruktur

```text
index.html              Oberfläche und Startseite
styles.css              Gestaltung
server.js               Lokaler Server und Multiplayer-API (nur Node-Bordmittel)
worker.js               Cloudflare-Worker für die Website (Dateien + Multiplayer-API)
site-manifest.json      Vorlage für die Veröffentlichung
js/logic.js             Spiellogik, Regeln, Runden, Prognose
js/render.js            Zeichnen der Karte und Gebäude auf Canvas
js/input.js             Maus, Touch und Tastatur
js/main.js              Verbindet Logik, Zeichnen, Oberfläche und Multiplayer
js/profile.js           Konten, Profil und Speicherstände
js/mp.js                Multiplayer-Client
js/i18n.js              Sprachumschaltung
js/lang/{en,de,fr,es}.js Sprachpakete
docs/SPIELANLEITUNG.md  Spielanleitung und Dokumentation
CHANGELOG.md            Änderungsverlauf
VERSION                 Aktuelle Version
LICENSE                 GNU GPL v3
```

## Server und Einstellungen

`server.js` nutzt nur die Node-Module `http`, `fs`, `path` und `crypto`.

| Umgebungsvariable | Standard | Bedeutung |
| --- | --- | --- |
| `PORT` | `3000` | Port des Servers |
| `HOST` | `0.0.0.0` | Adresse, auf der der Server lauscht |
| `EXO_DATA_DIR` | `./data` | Ordner für die Multiplayer-Daten (`multiplayer.json`) |
| `EXO_OFFLINE_MS` | `15000` | Zeit ohne Lebenszeichen, nach der ein Spieler als abwesend gilt |

Der Ordner `data/` wird nicht versioniert. Multiplayer-Räume werden dort gespeichert und nach längerer Inaktivität aufgeräumt. Benutzerkonten und Einzelspieler-Spielstände bleiben im Browser des Spielers.

## Entwicklung

- Kein Build-Schritt, kein Paketmanager. Änderungen an HTML, CSS oder JS sind sofort sichtbar, nachdem die Seite neu geladen wurde. Bei Änderungen an `server.js` den Server neu starten.
- Alle sichtbaren Texte laufen über die Sprachpakete. Der englische Text im Code ist der Schlüssel; `js/lang/en.js` enthält denselben Schlüssel, `de.js`, `fr.js` und `es.js` nur die Übersetzungen. Die Platzhalter `{name}` müssen in allen vier Paketen gleich sein.
- Keine externen Bibliotheken, CDNs, Schriftarten oder Bilder einbinden.
- Animationen bleiben ruhig; `prefers-reduced-motion` wird beachtet.
- Vor dem Push die geänderten Dateien mit `node --check` prüfen und die geänderte Logik mit Node oder im Browser testen.

## Veröffentlichung

Die Website läuft auf Freebuff Sites:

- Adresse: <https://exo-manager-3paeba.freebuff.site>
- Vorschau: <https://exo-manager-3paeba-preview.freebuff.site>
- Site-ID: `3f6c1a52-8b7d-4e2a-9c41-5a2d7e9b6c10`
- Einstieg: `worker.js` (Cloudflare Worker, ESM)
- Speicher: D1-Datenbank mit dem Binding `DB` (Tabelle `rooms` wird beim ersten Aufruf angelegt)

Für eine neue Veröffentlichung zuerst die öffentlichen Dateien in den nicht versionierten Ordner `site-assets/` kopieren:

```bash
rsync -a --delete index.html styles.css LICENSE js site-assets/
```

Dann `site-manifest.json` mit den Werkzeugen für Freebuff Sites veröffentlichen. `worker.js` und `js/logic.js` sind die Module, `site-assets/` sind die statischen Dateien. Der Worker liefert `/api/mp/*` aus und blockiert interne Dateien wie `/server.js` und `/data/`.

## Versionierung

Jede Weiterentwicklung wird versioniert:

1. Version nach Semantic Versioning in [`VERSION`](VERSION) erhöhen.
2. Änderung in [`CHANGELOG.md`](CHANGELOG.md) unter `Unreleased` oder einer neuen Version eintragen.
3. Änderung committen und mit einem Tag `vMAJOR.MINOR.PATCH` versehen, zum Beispiel `git tag v1.0.0`.
4. Commit und Tag auf `main` pushen.

Neue Funktionen erhöhen die MINOR-Version, Fehlerbehebungen die PATCH-Version, inkompatible Änderungen die MAJOR-Version.

## Lizenz

Exo-Manager steht unter der GNU General Public License, Version 3 (`GPL-3.0-only`). Siehe [`LICENSE`](LICENSE).

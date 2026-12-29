# Exo-Manager – Backlog und Roadmap

Dieser Backlog ist die Arbeitsliste für Vorschläge, die wir übernehmen. Er steht
im Repository, damit alle den Fortschritt sehen. Neue Vorschläge kommen zuerst
hierher, dann wird gearbeitet.

## Arbeitsweise

- Ein Punkt wird von oben nach unten abgearbeitet.
- Vor einem großen Punkt stehen Ziel, Teilschritte, betroffene Dateien und die
  Prüfung hier im Backlog. Große Punkte werden vorher mit dem Auftraggeber
  abgestimmt.
- Jeder Punkt wird auf `dev` umgesetzt und als Preview veröffentlicht. `main`
  und die öffentliche Adresse bekommen nur ein Release, wenn der Auftraggeber
  zustimmt. Reine Fehlerbehebungen gehen sofort mit ins Release.
- Nach jedem Punkt: kleiner Check (`node scripts/build.js` und
  `node scripts/check.js`), Commit auf `dev`, Preview veröffentlichen, Status
  hier aktualisieren.
- Leitplanken: keine externen Bibliotheken, Schriftarten, CDNs oder Bilder im
  Spiel; `server.js` und `worker.js` nutzen nur Node-Bordmittel; sichtbare Texte
  über i18n (44 Sprachen); Anleitungen in `docs/` bleiben von
  `scripts/check.js` prüfbar; Tokens und Passwörter gehören in keine Datei.

Status: **Erledigt**, **In Arbeit**, **Offen**, **Wartet auf Zulieferung** (z. B.
Konto oder Zertifikat von außen).

Stand: 2026-12-24, Version 1.31.0 veröffentlicht (Release v1.31.0; davor 1.29.0).

## Übersicht

| Nr. | Punkt | Status | Aufwand |
| --- | --- | --- | --- |
| 1 | GitHub-Auftritt: Beschreibung, Homepage-Link, Topics | Erledigt | klein |
| 2 | Release-Regel: alte Releases stehen lassen | Erledigt | klein |
| 3 | Spielstand-Sicherung: Export und Import als JSON | Erledigt | klein |
| 4 | PWA: Offline-Modus und Installation | Erledigt | mittel |
| 5 | Multiplayer: Handelsanfragen mit Gegenangebot und gemeinsame Forschung | Erledigt | groß |
| 6 | Freies Spiel mit steigender Schwierigkeit (Endlos) | Erledigt | mittel |
| 7 | Forschungsbaum mit gezielten Upgrades | Erledigt (2026-12-24) | groß |
| 8 | Modding über JSON-Dateien | Erledigt (2026-12-24) | groß |
| 9 | Desktop-Apps: Tauri statt Electron | In Arbeit (Struktur fertig, Bau in der Cloud nicht möglich) | groß |
| 10 | Code-Signing für die Desktop-Apps | Wartet auf Zulieferung | mittel |
| 11 | Echtzeit-Updates im Multiplayer über Server-Sent Events | Erledigt | – |

## Die Punkte im Einzelnen

### 1. GitHub-Auftritt: Beschreibung, Homepage-Link, Topics – Erledigt (2026-12-24)

- **Ziel:** Das Projekt über die GitHub-Suche und über Suchmaschinen besser
  finden.
- **Umgesetzt:** Beschreibung gesetzt, Homepage-Link auf
  <https://exo-manager.freebuff.site> gesetzt, Topics gesetzt: `game`,
  `html5-canvas`, `colony-sim`, `open-source-game`, `browser-game`,
  `strategy-game`, `base-building`, `javascript`, `multiplayer`.
- **Geprüft:** GitHub-API liefert Beschreibung, Homepage und alle neun Topics.
- **Hinweis:** Das sind Einstellungen am Repository, keine Dateien im Code.

### 2. Release-Regel: alte Releases stehen lassen – Erledigt (2026-12-24)

- **Ziel:** Alte Versionen bleiben auf GitHub stehen, damit Links und
  Skripte auf frühere Versionen weiter funktionieren.
- **Regel:** Alte Releases und Tags werden nicht mehr gelöscht. Neue Releases
  kommen oben dazu. Jedes Release hat zwei Dateien mit je rund 130 MB
  (Windows-EXE und Linux-AppImage); deshalb werden Releases nicht künstlich
  vermehrt, alte Einträge aber auch nicht entfernt.
- **Umgesetzt:** Regel hier festgehalten. Im Repository gibt es kein Skript,
  das Releases löscht.

### 3. Spielstand-Sicherung: Export und Import als JSON – Erledigt (2026-12-24)

- **Ziel:** Spielstände und Fortschritt gehen nicht verloren, wenn die
  Browserdaten gelöscht werden oder ein anderes Gerät genutzt wird.
- **Verhalten:** Im Bereich „Gespeicherte Spiele“ gibt es zwei Knöpfe:
  „Spielstände exportieren (JSON)“ lädt eine Sicherungsdatei herunter.
  „Spielstände importieren (JSON)“ liest eine solche Datei wieder ein.
  Die Datei enthält die eigenen Spielstände, den Autosave, den Missions-
  fortschritt, Erfolge und Statistik. Beim Import bleiben vorhandene
  Spielstände erhalten, gleiche Stände werden nicht doppelt übernommen,
  höchstens 10 Spielstände werden gehalten. Profilfortschritt wird nur
  ergänzt (Missionen und Erfolge werden zusammengeführt, Statistik behält den
  höheren Wert), Einstellungen werden nicht überschrieben.
- **Teilschritte:** Sicherung in `js/profile.js` (Export, Import mit Prüfung
  über `isValidState`), Knöpfe und Statuszeile im Startbildschirm, 6 neue
  Texte in 44 Sprachen, Hinweis in README, CHANGELOG und Anleitung (DE/EN).
- **Betroffene Dateien:** `js/profile.js`, `js/main.js`, `index.html`,
  `styles.css`, `js/lang/*.js`, `README.md`, `CHANGELOG.md`,
  `docs/SPIELANLEITUNG.md`, `docs/SPIELANLEITUNG.en.md`.
- **Prüfung:** `node scripts/build.js`, `node scripts/check.js`; lokaler Test:
  Export erzeugen, in einem frischen Konto importieren, keine doppelten
  Spielstände, ungültige Datei wird abgelehnt.
- **Stand:** Umgesetzt. `exportBackup` und `importBackup` in `js/profile.js`,
  Knöpfe und Statuszeile im Bereich „Gespeicherte Spiele“, 6 Texte in 44
  Sprachen, README, CHANGELOG und Anleitung (DE/EN) ergänzt. Build und Check
  laufen ohne Fehler (864 Schlüssel in 44 Sprachen). Node-Test bestanden:
  Export aus Konto A, Import in Konto B (1 Spielstand, Autosave, Profil
  zusammengeführt), zweiter Import ohne Doppel, ungültige Datei abgelehnt,
  höchstens 10 Spielstände behalten. Im Browser noch nicht durchgeklickt.
- **Nicht enthalten:** Online-Synchronisierung zwischen Geräten. Konten liegen
  nur im Browser; ein Sync bräuchte Serverkonten und ein Datenschutzkonzept.

### 4. PWA: Offline-Modus und Installation – Erledigt (2026-12-24)

- **Ziel:** Das Spiel lässt sich auf Handy, Tablet und PC installieren und
  ohne Internet spielen (Einzelspieler). Multiplayer braucht weiter Internet.
- **Teilschritte:**
  1. Web-App-Manifest (`manifest.webmanifest`) mit Name, Farben, Symbolen in
     192 und 512 Pixeln und Anzeige `standalone`.
  2. Symbole als PNG erzeugen (ohne externe Bibliothek, mit den Bordmitteln von
     Node; die Form kommt aus dem vorhandenen SVG-Symbol).
  3. Service Worker (`sw.js`): App-Hülle, Skripte, Gestaltung, Sprachpakete und
     Anleitung im Cache halten; Cache-Name trägt die Version, alte Caches
     werden gelöscht. `/api/` wird nie gecacht.
  4. Registrierung im Spiel; Sprachpakete werden beim Nachladen mitgecacht.
  5. Hinweis in README und Anleitung.
- **Betroffene Dateien:** `index.html`, `sw.js` (neu), `manifest.webmanifest`
  (neu), `icons/` (neu), `js/i18n.js` (Sprachpakete cachen),
  `js/main.js` (Registrierung), `server.js` (MIME-Typen, keine Cachesperre),
  `worker.js` (Kopfzeilen für Manifest und Service Worker),
  `scripts/build-icons.js` (neu), `README.md`, `CHANGELOG.md`.
- **Prüfung:** Build und Check; lokaler Server: Manifest und Service Worker
  werden mit richtigen Typen ausgeliefert; ein Browser-Test zeigt, dass die
  Seite nach dem ersten Laden offline neu lädt. Wichtig: nach jedem Release
  muss sich der Cache-Name ändern, sonst bleiben alte Dateien hängen.
- **Stand:** Umgesetzt. `manifest.webmanifest`, `sw.js`, `icons/` (192, 512,
  maskierbar 512) und `scripts/build-icons.js` sind neu. `scripts/build.js`
  setzt die Version in `sw.js`, `server.js` und `worker.js` liefern Manifest
  und Service Worker richtig aus, `scripts/check.js` prüft auch `sw.js`.
  README, CHANGELOG und Anleitung (DE/EN) ergänzt. Build und Check laufen
  ohne Fehler. Browser-Prüfung auf der Preview (24.12.2026): Service Worker
  ist aktiv, Cache `exo-manager-1.29.0` enthält App-Hülle und geladene
  Sprachpakete; nach `context.setOffline(true)` lud die Seite offline neu und
  zeigte die Startseite mit 44 Sprachknöpfen. Nicht geprüft: Installation auf
  einem echten Handy oder Tablet.
- **Sprachwahl auf der Startseite geprüft (24.12.2026):** Im Browser alle 44
  Sprachknöpfe der Reihe nach angeklickt. Bei allen 44 wurde die Sprache
  gesetzt: `html lang`, `dir` (Arabisch und Hebräisch `rtl`, sonst `ltr`),
  `aria-pressed`, gespeicherter Wert in `localStorage` und die Überschrift
  „Choose your language“ wechselte in die gewählte Sprache. Nach dem Neuladen
  blieb die zuletzt gewählte Sprache (Kroatisch) gesetzt. Keine Fehler
  gefunden, keine Änderung nötig.

### 5. Multiplayer: Handelsanfragen mit Gegenangebot und gemeinsame Forschung – Erledigt (2026-12-24)

- **Ziel:** Mehr Miteinander: Spieler können sich abgestimmt helfen, ohne
  freien Chat.
- **Ideen (werden vor der Umsetzung abgestimmt):**
  - Handelsangebot als Anfrage an einen bestimmten Spieler; der andere kann
    annehmen, ablehnen oder ein Gegenangebot schicken.
  - Gemeinsame Forschung: Mehrere Kolonien zahlen in ein gemeinsames Projekt
    ein; ist die Summe voll, bekommen alle Beteiligten einen Vorteil.
  - Keine Freitext-Nachrichten (keine Moderation, keine Konten im Multiplayer).
- **Betroffene Dateien:** `server.js`, `worker.js`, `js/main.js`,
  `js/mp.js`, `index.html`, `styles.css`, `js/lang/*.js`, Anleitungen,
  `README.md`, `CHANGELOG.md`.
- **Prüfung:** lokaler Mehrspieler-Test wie `/tmp/exo/mp-test.js`; Build und
  Check; Browser-Test mit zwei Spielern.
- **Vorher:** Entwurf mit Regeln und Bildschirmtexten zur Zustimmung.
- **Stand:** Umgesetzt. Regeln in `server.js` und `worker.js`: `tradeOffer`
  nimmt `to` (Spieler-ID) und `counterOf` (Antwort auf ein Angebot an einen
  selbst) an; `tradeAccept` lehnt gezielte Angebote für andere Spieler ab
  (`tradeTarget`). Neue Aktion `researchGive` (1–5 Halbleiter) mit Ziel
  3 je aktive Kolonie (mindestens 2), +4 Zufriedenheit für alle Beitragenden
  bei Erreichen und neuem Ziel danach. Oberfläche: Auswahl „Angebot an“,
  Knopf „Gegenangebot“ an eingehenden Anfragen, Forschungsleiste mit
  Beitragsknopf im Handelsbereich. 11 neue Texte in 44 Sprachen, README,
  CHANGELOG und Anleitung (DE/EN) ergänzt.
- **Geprüft:** Build und Check ohne Fehler (875 Schlüssel, 44 Sprachen).
  Node-Test gegen `server.js` mit drei Spielern bestanden: Ziel 9, Alpha 5
  + Beta 4 Halbleiter → beide +4 Zufriedenheit, Gamma nichts, Ereignis
  `research`; Fehlerfälle (Menge 6, zu wenig Halbleiter) abgelehnt; gezieltes
  Angebot Alpha → Beta, Gamma kann nicht annehmen, Selbstangebot abgelehnt;
  Gegenangebot Beta → Alpha, Gamma kann nicht kontern, Alpha nimmt an, beide
  +3. Nicht geprüft: Klickstrecke im Browser mit zwei echten Spielern.

### 6. Freies Spiel mit steigender Schwierigkeit (Endlos) – Erledigt (2026-12-24)

- **Ziel:** Langzeitmotivation. Das freie Spiel im Einzelspieler läuft schon
  ohne Rundenlimit; neu ist, dass die Gefahren mit der Zeit härter werden.
- **Teilschritte:** Stufen der Schwierigkeit nach Runden (z. B. Chance und
  Stärke von Zwischenfällen, Verbrauch), Anzeige der Stufe in der Oberfläche
  und Prognose, keine Änderung der Kampagne, Multiplayer behält seine feste
  Rundenzahl, eigene Option „Endlos“ in der Modusauswahl.
- **Betroffene Dateien:** `js/logic.js`, `js/main.js`, `index.html`,
  `styles.css`, `js/lang/*.js`, Anleitungen, `README.md`, `CHANGELOG.md`.
- **Prüfung:** Logik-Test über viele Runden (Schwierigkeit steigt, Spiel
  bleibt spielbar), Build und Check.
- **Stand:** Umgesetzt. Neuer Modus `endless` in `GAME_MODES` (nur freies Spiel
  im Einzelspieler; Multiplayer bildet ihn über `normalizeMpGameMode` auf
  Standard ab, feste Rundenzahl bleibt). In `js/logic.js` steigt die Stufe
  alle 8 abgeschlossenen Runden (höchstens Stufe 11): Chance auf
  Zwischenfälle, Tiere, Infektionen und Pandemien ×(1 + 0,12 je Stufe),
  Verbrauch ×(1 + 0,06 je Stufe), Tierangriffe +1 Stärke je Stufe,
  Zwischenfälle ab Stufe 3 mit mehr Todesfällen (höchstens 4 je Fall).
  Oberfläche: „Endlos“ in der Modusauswahl (nicht im Multiplayer), Anzeige
  „Endlos · Stufe {stage}“ in der Rundenanzeige, neue Zeile in der
  Gefahrenleiste mit Stufe und Prognose bis zur nächsten Stufe, Hinweis im
  Missionsfeld. 8 neue Texte in 44 Sprachen, README, CHANGELOG und Anleitung
  (DE/EN) ergänzt.
- **Geprüft:** Build und Check ohne Fehler (883 Schlüssel, 44 Sprachen).
  Node-Test `endless-test.js` bestanden: Endlos über 72 Runden ohne Gebäude
  (Ressourcen aufgefrischt, Politik Sicherheit) → Stufe 1 bis 9, Stufe
  wechselt genau alle 8 Runden, Chancen- und Verbrauchsfaktor steigen
  monoton (Stufe 8: ×1,84 / ×1,42, Stufe 11: ×2,2 / ×1,6), ab Stufe 8 drei
  Zusatztote je Zwischenfall, Deckel bei Stufe 11; Standard, Schnell und
  Schwer über 60 Runden ohne Stufe und mit unveränderten Werten; Kampagne
  ohne Endlos-Daten; Multiplayer-Fallback geprüft (Raum mit „endless“ wird
  Standard mit 16 Runden, „hard“ bleibt 24). Server-Test `mp-mode-test.js`
  bestanden. Nicht geprüft: Klickstrecke im Browser (Modusauswahl, Anzeige
  der Stufe live) und echtes Langzeitspiel mit Gebäuden.

### 7. Forschungsbaum mit gezielten Upgrades – Erledigt (2026-12-24)

- **Ziel:** Forschungspunkte werden in gewählte Verbesserungen investiert
  statt nur alle 10 Punkte automatisch einen Durchbruch zu geben.
- **Entwurf (vor dem Umstellen notiert):**
  - Forschungspunkte aus Forschungslaboren (3 pro Runde mit Strom, 1 ohne)
    sind eine Währung. Der automatische Durchbruch alle 10 Punkte entfällt.
    Stattdessen kauft man im neuen Bereich „Forschungsbaum“ (Seitenleiste,
    Karte unter „Politik“) gezielte, dauerhafte Upgrades. Alte Spielstände
    behalten ihre Punkte; `state.upgrades` fehlt dort und wird als leere
    Liste ergänzt.
  - 4 Zweige mit je 2 Stufen (Stufe 2 setzt Stufe 1 voraus):
    - Energie: „Solaranlagen“ – Solaranlagen +25 % (6 Punkte); „Energienetz“
      – Windräder und Wohnhabitate +25 % Energie (10 Punkte).
    - Gesundheit: „Impfstoff“ – Pandemien halb so wahrscheinlich, 1 Runde
      kürzer, 1 Todesfall weniger, mindestens 1 (6 Punkte); „Kliniknetz“ –
      Kliniken +50 % Medizin und +1 Gesundheit je Klinik (10 Punkte).
    - Erträge: „Bohrgeräte“ – Erz, Silizium und Eis +25 % (6 Punkte);
      „Gewächshaustechnik“ – Gewächshäuser +25 % Nahrung, Recycling-Stationen
      +50 % Metall (10 Punkte).
    - Bau: „Isolierung“ – Bewohner brauchen 20 % weniger Nahrung, Wasser und
      Sauerstoff (6 Punkte); „Wartungsroboter“ – unbezahlte Wartung verursacht
      nur halb so viel Verschleiß (10 Punkte).
  - Wirkung nur im Spielstand, für Kampagne, freies Spiel und Multiplayer
    gleich; im Multiplayer prüft der Server die neue Aktion `upgrade` (gleiche
    Logik in `server.js` und `worker.js`).
  - Oberfläche: Knopf je Upgrade mit Name, Beschreibung, Kosten oder
    „Erforscht“; zu wenig Punkte → Hinweis; Voraussetzung fehlt → gesperrt
    mit „Benötigt {name}“. Die Prognose zeigt die Wirkung über die
    bestehenden Werte (Energie, Verbrauch, Minen, Gewächshaus, Klinik,
    Wartung, Pandemiechance).
  - Betroffene Dateien: `js/logic.js`, `js/main.js`, `index.html`,
    `styles.css`, `js/lang/*.js`, `server.js`, `worker.js`, Anleitungen
    DE/EN, `README.md`, `CHANGELOG.md`. Kein `js/render.js`, weil die Karte
    unverändert bleibt.
  - Prüfung: Logik-Test für Kosten, Voraussetzungen, Wirkung und alten
    Spielstand ohne `upgrades`; Server-Test für die Aktion `upgrade`; Build
    und Check; Browser-Prüfung auf der Preview.
- **Stand (2026-12-24):** Umgesetzt wie entworfen, auf `dev` committet.
  - `js/logic.js`: Zweige/Upgrades (`UPGRADE_BRANCHES`, `UPGRADES`,
    `UPGRADE_ORDER`), `state.upgrades` (alte Spielstände → leere Liste,
    unbekannte/doppelte IDs werden entfernt), `hasUpgrade`,
    `upgradeEffects`, `buyUpgrade` (Fehler: `phase`, `upgradeUnknown`,
    `upgradeOwned`, `upgradeRequires`, `upgradePoints`); alle Effekte in
    `computeFlow`, `eventInfoFor` und `resolveRound`; kein automatischer
    Durchbruch mehr, Forschungspunkte bleiben erhalten. Labor-Kurztext und
    -Beschreibung angepasst.
  - `server.js` und `worker.js`: Aktion `upgrade` mit derselben Prüfung.
  - `js/main.js`, `index.html`, `styles.css`: Karte „Forschungsbaum“ in der
    Seitenleiste nach „Politik“, Punkteanzeige, Knopf je Upgrade (Name,
    Beschreibung, Kosten oder „Erforscht“; gesperrt mit „Benötigt {name}“),
    Hinweis bei zu wenig Punkten, Aktualisierung nach jeder Runde.
  - `js/lang/*.js`: 30 neue Texte in allen 44 Sprachen (maschinell
    übersetzt, nicht muttersprachlich geprüft).
  - `docs/SPIELANLEITUNG.md` und `.en.md`, `README.md` (DE/EN),
    `CHANGELOG.md` ergänzt; übrige 42 Anleitungen unverändert.
- **Geprüft (2026-12-24):**
  - `node scripts/build.js` und `node scripts/check.js`:
    `files=62 packs=44 keys=913 plurals=46 loadtests=4 used=587 guides=44
    fail=0`.
  - Logik-Test `upgrade-test.js` (`UPGRADE_TEST_OK`): Kosten 6/10, alle
    Fehlerfälle, Voraussetzungen, Wirkung aller 8 Upgrades (Energie 80 →
    86 → 94, Verbrauch 60 → 48, Erz 8 → 10/Silizium 3 → 4/Eis 4 → 5,
    Nahrung 40 → 50, Recycling-Metall 1 → 2, Medizin 2 → 3, Klinik-
    Gesundheit 3 → 4, Pandemiechance 0,04 → 0,02, Todesfälle 2 → 1,
    Ausbruch 4 → 3 Runden, Verschleiß 20 → 10), kein Durchbruch-Bonus
    mehr, alter Spielstand ohne `upgrades`, Aufräumen ungültiger IDs,
    Speichern/Laden, Kampagne.
  - Server-Test `mp-upgrade-test.js` (`MP_UPGRADE_TEST_OK`): Aktion
    `upgrade` im Raum lehnt unbekannte ID, fehlende Voraussetzung und zu
    wenig Punkte mit den richtigen Codes ab; andere Aktionen gehen weiter.
  - Browser-Prüfung auf der Preview (neues Bundle per Cache-Abfrage):
    „Forschungsbaum“-Karte vorhanden, 8 Knöpfe in 4 Zweigen, Stufe 2
    gesperrt mit „Benötigt …“ und nicht klickbar; Klick ohne Punkte →
    Hinweis „Nicht genug Forschungspunkte.“; mit 20 Punkten Solaranlagen
    (6 Punkte, Stand 14), Energienetz (10 Punkte, Stand 4) gekauft, beide
    „Erforscht“; Impfstoff mit 4 Punkten abgelehnt; Texte auf Deutsch,
    Französisch und Englisch geprüft. Dabei einen Fehler gefunden und
    behoben (Sprachwechsel beschriftete die Knöpfe nicht neu, Commit
    `2898295`), danach erneut geprüft.
  - Nicht geprüft: Erfolgreicher Kauf über die Multiplayer-Aktion im
    Server (Logik deckt den Kauf ab, im Server nur die Fehlerfälle
    getestet); echte Klickstrecke mit erspielten Forschungspunkten über
    viele Runden; Übersetzungen nicht muttersprachlich geprüft; `worker.js`
    nur mit `node --check` und Codevergleich geprüft, nicht in der Cloud.
- **Ideen:** Zweige wie Energie (Solaranlagen, Windräder), Gesundheit
  (Impfstoff gegen Pandemien, Klinik), Erträge (Minen, Gewächshaus,
  Recycling), Bau (Verbrauch, Haltbarkeit). Der bisherige automatische
  Durchbruch bleibt als Grundlage oder wird ersetzt.
- **Betroffene Dateien:** `js/logic.js`, `js/render.js`, `js/main.js`,
  `index.html`, `styles.css`, `js/lang/*.js`, Anleitungen, `README.md`,
  `CHANGELOG.md`.
- **Prüfung:** Logik-Tests für Kosten, Wirkung und alte Spielstände; Build
  und Check.
- **Vorher:** Entwurf des Baums mit Kosten und Wirkung zur Zustimmung.

### 8. Modding über JSON-Dateien – Erledigt (2026-12-24)

- **Ziel:** Eigene Planeten, Gebäudewerte und Ereigniskarten ohne Änderung am
  Quellcode.
- **Entwurf (vor dem Umstellen notiert):**
  - `mods/` enthält JSON-Dateien; jede Datei ist ein Mod mit `id`, `name`
    und optional `planets`, `buildings`, `events`. Beispiele liegen bei
    (`mods/example-*.json`). Geladen werden nur Daten, nie Code: `JSON.parse`
    und feste Feldlisten, Zahlen werden begrenzt, Texte gekürzt und im Spiel
    als Text behandelt (Namen und Beschreibungen aus Mods laufen nicht durch
    die i18n-Pakete und werden nur maskiert ausgegeben).
  - Planeten: neue Planeten oder geänderte Werte bestehender Planeten (Name,
    Tag, Beschreibung, Atmosphäre, Wasserquelle, Krater, Vorkommen, Farbe).
  - Gebäude: nur Werte bestehender Gebäude ändern (Kosten, Arbeiter, Energie,
    Wohnraum, Verbrauch, Erträge, Texte `card`/`upkeep`/`summary`); keine
    neuen Gebäudetypen, weil Symbole, Baum und Prüfungen fest sind.
  - Ereigniskarten: neue Karten mit 2–4 Entscheidungen und Wirkungen auf
    Vorräte, Zufriedenheit und Gesundheit; sie mischen sich mit den
    Standardkarten in Einzelspieler-Runden.
  - Fehlerbehandlung: eine ungültige Datei (kein JSON oder falsche Felder)
    wird mit Dateiname und Meldung abgelehnt; alle anderen Mods und das Spiel
    laufen weiter. Die Startseite zeigt geladene Mods und Fehler an.
  - Multiplayer: Die Antworten enthalten eine Kennung (Prüfsumme der
    geladenen Mod-Daten). Raum erstellen und Beitreten werden abgelehnt
    (`modsMismatch`), wenn Client und Server verschiedene Daten haben.
  - Laden: `scripts/build.js` erzeugt `js/mods-data.js` aus `mods/*.json`
    für Browser und Worker; `server.js` liest `mods/*.json` direkt (Pfad
    über `EXO_MODS_DIR` änderbar). Gleiche Prüfung und Mischung überall in
    `js/logic.js`.
  - Dazu: Version auf 1.30.0 hochziehen (VERSION, `js/main.js`,
    `index.html`, `desktop/package.json`, `sw.js` über den Build), damit die
    Preview nicht am alten Cache hängt.
- **Teilschritte:** JSON-Dateien in `mods/` (Beispiele liegen bei), Laden
  und Prüfen mit klaren Fehlermeldungen, Mischung mit den Standardwerten,
  gleiche Daten bei allen Spielern im Multiplayer (sonst werden Räume
  abgelehnt), Hinweis in README und Anleitung.
- **Betroffene Dateien:** `js/logic.js`, `js/main.js`, `js/mp.js`,
  `index.html`, `styles.css`, `js/lang/*.js`, `mods/` (neu),
  `scripts/build.js`, `server.js`, `worker.js`, `site-manifest.json`, `VERSION`,
  `desktop/package.json`, Anleitungen DE/EN, `README.md`, `CHANGELOG.md`.
- **Prüfung:** Logik-Test: Beispiel-Mod lädt, fehlerhafte Datei wird mit
  Meldung abgelehnt, Spiel bleibt intakt; Server-Test: Multiplayer-Raum mit
  abweichenden Daten wird abgelehnt; Build und Check; Browser-Prüfung auf
  der Preview (Mod-Planet, Mod-Werte, Fehleranzeige).
- **Stand (2026-12-24):** Umgesetzt wie entworfen, auf `dev` committet
  (`faf5c65`, `b742d77`), Version 1.30.0.
  - `js/logic.js`: Mod-Prüfung und Mischung (`loadMods`, `resetMods`,
    `modInfo`, `modSignature`, `hasMods`); `PLANETS`, `BUILDINGS`,
    `EVENT_CARDS` sind wirksame Tabellen über den unveränderten Basiswerten.
    Planeten neu oder geändert, Gebäude nur Werte bestehender Typen,
    Ereigniskarten neu mit 2–4 Entscheidungen. Ungültige Dateien werden mit
    Dateiname und Meldung abgelehnt, gültige bleiben aktiv.
  - `mods/example-planet.json`, `mods/example-buildings.json`,
    `mods/example-events.json` als Beispiele; `js/mods-data.js` (erzeugt
    von `scripts/build.js`), `site-manifest.json` um dieses Modul ergänzt.
  - `server.js` liest `mods/*.json` direkt (`EXO_MODS_DIR`); `worker.js`
    nutzt `js/mods-data.js`. Raum erstellen, Beitreten und Start prüfen die
    Mod-Kennung (`modsMismatch`); alte Clients ohne Kennung werden nur
    akzeptiert, wenn der Server keine Mods hat.
  - `js/mp.js` sendet die Kennung; `js/main.js` lädt Mods vor dem Profil,
    zeigt Mods und Fehler auf der Startseite (alle Ansichten),
    `mpErrorText` kennt `modsMismatch`; `index.html`, `styles.css` ergänzt.
  - `js/lang/*.js`: 3 neue Texte in allen 44 Sprachen (maschinell, nicht
    muttersprachlich geprüft).
  - Version 1.30.0: `VERSION`, `js/main.js` (`APP_VERSION`), `index.html`
    (`?v=1.30.0`, Versionsanzeige), `desktop/package.json` und Lock,
    `sw.js` (Cache über den Build); README DE/EN, Anleitung DE/EN (Abschnitte
    11 und 14), CHANGELOG ergänzt.
- **Geprüft (2026-12-24):**
  - `node scripts/build.js` (9 Dateien, 3 Mod-Dateien) und
    `node scripts/check.js`: `files=63 packs=44 keys=916 plurals=46
    loadtests=4 used=589 guides=44 fail=0`.
  - Logik-Test `mods-test.js` (`MODS_TEST_OK`): Beispiele laden
    (Kennung `9fbe6e37`, 3 Mods, 0 Fehler), Mod-Planet spielbar (Runde,
    Prognose, Gelände), geänderte Gebäudewerte in der Prognose (Energie 80 →
    85), Mod-Ereigniskarte mit beiden Entscheidungen, 9 Fehlerfälle
    (kaputtes JSON, kein Objekt, unbekanntes Gebäude, Wert außerhalb des
    Bereichs, gesperrtes Feld, ungültige Planeten-ID, doppelte Ereignis-ID,
    unbekannte Wirkung, doppelte Mod-ID) mit Meldungen und ohne Schaden,
    Text mit `<script>` bleibt Text, Signatur stabil und unabhängig von der
    Schlüsselreihenfolge, Planeten-Änderung ohne Verlust anderer Felder,
    Zurücksetzen, unbekannter Planet fällt auf Kepler zurück.
  - Server-Test `mp-mods-test.js` (`MP_MODS_TEST_OK`): mit Mods werden
    Raum erstellen und Beitreten ohne, mit falscher oder mit Basis-Kennung
    abgelehnt (`modsMismatch`), mit Kennung `9fbe6e37` angenommen
    (auch Mod-Planet `ember`), Start und Aktion gehen; ohne Mods wird ein
    alter Client ohne Kennung angenommen, Mod-Kennung abgelehnt.
  - Browser-Prüfung auf der Preview (Version 1.30.0, neues Bundle):
    Startseite zeigt „3 mods loaded · signature 9fbe6e37“ bzw. auf Deutsch
    „3 Mods geladen · Kennung 9fbe6e37“, `Exo.logic` kennt 5 Planeten
    (inkl. `ember`), Solar 30 Energie und 5 Ereigniskarten; freies Spiel auf
    `ember` startet (Atmosphäre ja, Sauerstoff nein, Tiere nein, Ember-2);
    Multiplayer-API auf der Preview: ohne und mit falscher Kennung
    `modsMismatch`, mit Kennung Raum auf `ember` erstellt, Beitreten mit
    falscher Kennung abgelehnt, mit richtiger angenommen, Start ok.
  - Nicht geprüft: Fehlerliste auf der Startseite mit einer wirklich
    kaputten Mod-Datei im Browser (nur Logik-Test; Anzeige im Browser leer,
    weil die Beispiele gültig sind); neues Modul `js/mods-data.js` im
    Worker nur über den Preview-Test (Raum erstellen und Start), nicht
    separat in der Cloud; `EXO_MODS_DIR` im Browser (nur Server);
    Übersetzungen nicht muttersprachlich geprüft.

### 9. Desktop-Apps: Tauri statt Electron – In Arbeit (Struktur fertig, Bau offen)

- **Ziel:** Deutlich kleinere Desktop-Pakete und weniger Arbeitsspeicher.
  Heute: EXE 129,7 MB, AppImage 129,6 MB (v1.29.0).
- **Vorprüfung der Arbeitsumgebung (2026-12-24):** Ein Tauri-Bau ist in
  dieser Cloud-Umgebung nicht möglich. Es gibt kein Rust (`cargo`, `rustc`
  fehlen), kein Root-Recht (`sudo` gesperrt, UID kein Root), keine
  apt-Paketlisten und damit kein `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`
  oder `libsoup-3.0-dev` (pkg-config findet `webkit2gtk-4.1` nicht). Netz
  zu rustup/crates.io ist da, das reicht ohne Systempakete nicht. Deshalb
  wird die Tauri-Struktur so weit wie möglich fertig aufgebaut, aber nicht
  gebaut; Electron bleibt unangetastet, bis die Tauri-Pakete auf allen drei
  Plattformen geprüft sind.
- **Entwurf (vor dem Umstellen notiert):**
  - `desktop-tauri/src-tauri/` mit `Cargo.toml`, `build.rs`,
    `tauri.conf.json`, `src/main.rs` und Symbolen (`icons/`). Tauri 2,
    Abhängigkeiten nur `tauri` und `tauri-build`.
  - Die App bringt keinen Node-Server mit. `src/main.rs` startet einen
    kleinen HTTP-Server nur mit Rust-Bordmitteln (`std::net`) auf
    `127.0.0.1` an einem freien Port und liefert die Spieldateien aus
    `game/` aus (Index, JS, Styles, Sprachen, Anleitung, Bilder); Schutz
    gegen Pfadausbrüche, MIME-Typen, nur GET/HEAD. Er öffnet das Fenster
    (1280×860, Mindestgröße 760×560) auf dieser Adresse und lässt nur
    Navigation zu dieser Adresse zu. Kein `sw.js` im Paket, damit kein
    alter Cache hängt. Multiplayer braucht wie im Browser einen Server;
    der lokale Ping ist nicht vorhanden, also bleibt der Multiplayer-Knopf
    aus. Das ist eine bekannte Lücke gegenüber Electron (dort lief
    `server.js` mit) und wird nach dem ersten Tauri-Bau geprüft.
  - `scripts/build-tauri.js`: kopiert die Spieldateien nach
    `desktop-tauri/src-tauri/game/` (ohne `sw.js`, ohne `worker.js`, ohne
    `data/`), gleicht die Version in `tauri.conf.json`, `Cargo.toml` und
    `Cargo.lock` ab, prüft `cargo` und `cargo tauri` und startet dann
    `cargo tauri build` (linux → AppImage, win → NSIS-Installer, mac → DMG/App).
    `--prepare` richtet nur ein und prüft, ohne zu bauen; `--check` meldet
    nur die fehlenden Voraussetzungen. Dazu `scripts/build-tauri-icons.js`
    (erzeugt `icon.ico` und `icon.icns` aus den vorhandenen PNGs, ohne
    Abhängigkeiten).
  - `desktop-tauri/README.md` nennt Voraussetzungen (Rust, `cargo tauri`
    über `cargo install tauri-cli --locked`, Systempakete je Plattform),
    Bau-Befehle und den Stand.
  - Version auf 1.31.0 (VERSION, `js/main.js`, `index.html`,
    `desktop/package.json` und Lock, `desktop-tauri`-Dateien, `sw.js`
    über den Build), damit die Preview nicht am alten Cache hängt.
  - README DE/EN: Desktop-Abschnitt und Projektstruktur nennen Tauri als
    neuen Weg in Vorbereitung, Electron bleibt derzeit für Downloads.
  - Electron (`desktop/`, `scripts/build-desktop.js`,
    `scripts/build-appimage.js`) bleibt unverändert, bis die Tauri-Pakete
    auf Linux, Windows und macOS gebaut und geprüft sind.
- **Teilschritte:** Prüfen, ob der Bauumgebung Rust und die nötigen
  Systembibliotheken zur Verfügung stehen; Desktop-Hülle in `desktop-tauri/`
  (Rust, lokaler Server wie bisher oder direkt die Dateien), Bau-Skript,
  Umstellung der README, Vergleich der Größe; Electron erst entfernen, wenn
  die Tauri-Pakete auf allen drei Plattformen geprüft sind.
- **Offene Frage:** Tauri braucht die System-WebView (WebView2 unter Windows,
  WebKitGTK unter Linux). Auf älteren Linux-Systemen ist das eine zusätzliche
  Abhängigkeit; Electron bringt alles mit.
- **Betroffene Dateien:** `desktop-tauri/` (neu: `README.md`,
  `src-tauri/Cargo.toml`, `Cargo.lock`, `build.rs`, `tauri.conf.json`,
  `src/main.rs`, `icons/`), `scripts/build-tauri.js`,
  `scripts/build-tauri-icons.js`, `.gitignore`, `VERSION`, `js/main.js`,
  `index.html`, `desktop/package.json`, `desktop/package-lock.json`,
  `sw.js`, `README.md`, `CHANGELOG.md`. `scripts/check.js` und Electron
  (`desktop/main.js`, `scripts/build-desktop.js`,
  `scripts/build-appimage.js`) bleiben unverändert.
- **Prüfung:** Vorprüfung der Umgebung; `node --check` der neuen Skripte;
  `node scripts/build-tauri-icons.js` (PNG-Größen und Aufbau von ICO/ICNS
  nachgemessen); `node scripts/build-tauri.js --prepare` (Spieldateien
  kopiert, Versionen abgeglichen, Konfiguration als JSON geprüft);
  `--check` und `linux` meldet fehlende Voraussetzungen mit Exit-Code 2;
  `node scripts/build.js` und `node scripts/check.js`; `cargo metadata`
  (löst `tauri` 2.13.1, `tauri-build` 2.8.1 und 378 Pakete auf, erzeugt
  `Cargo.lock`); `cargo check` scheitert an fehlendem `glib-2.0`
  (`glib-sys`), also wird `src/main.rs` noch nicht übersetzt. Preview und
  Browser-Kurzprüfung für Version 1.31.0.
- **Stand (2026-12-24):** Die Tauri-Struktur ist fertig aufgebaut und
  vorbereitet, aber **nicht gebaut und nicht geprüft**. Rust wurde zur
  Prüfung nach `/tmp` installiert (nicht Teil des Projekts); damit klappte
  die Abhängigkeitsauflösung, nicht der Bau, weil `glib-2.0`, `gtk+-3.0`
  und `webkit2gtk-4.1` als System-Entwicklungspakete fehlen und es kein
  Root/apt gibt. Die alten Electron-Dateien sind unangetastet.
- **Was zum Bauen auf einem Rechner mit Rust nötig ist:**
  1. Rust über <https://rustup.rs> (ab 1.77, `cargo` und `rustc`).
  2. `cargo install tauri-cli --locked` (für `cargo tauri`).
  3. Systempakete: Linux `sudo apt install libwebkit2gtk-4.1-dev build-essential libgtk-3-dev libsoup-3.0-dev librsvg2-dev libayatana-appindicator3-dev`; Windows WebView2-Runtime und Visual Studio Build Tools (C++); macOS `xcode-select --install`.
  4. Im Projektordner: `node scripts/build.js`, dann `node scripts/build-tauri.js --prepare`, dann `node scripts/build-tauri.js linux` (oder `win`/`mac`; nur auf dem jeweiligen System). Die Pakete liegen danach unter `desktop-tauri/src-tauri/target/release/bundle/`.
- **Offen:** erster Bau und Test der Tauri-Pakete auf Linux, Windows und macOS (Start, Spielen, Speichern, Mods, Anleitung, Sprachwechsel, Symbole, Fenstertitel); Größenvergleich mit Electron (EXE 129,7 MB, AppImage 129,6 MB bei v1.29.0); Multiplayer in der Desktop-App; externe Links; Electron erst entfernen, wenn die Tauri-Pakete auf allen drei Plattformen nachweislich funktionieren. Der Stand 1.31.0 ist auf Zustimmung als Website veröffentlicht (Merge nach `main`, Release v1.31.0 am 2026-12-24); die Tauri-Struktur ist noch nicht gebaut.

### 10. Code-Signing für die Desktop-Apps – Wartet auf Zulieferung

- **Ziel:** Weniger Sicherheitswarnungen unter Windows und macOS.
- **Stand:** Windows könnte über SignPath kostenlos für Open-Source-Projekte
  gehen; dafür braucht es ein Konto und eine Zulassung. macOS braucht ein
  Apple-Developer-Konto (99 USD pro Jahr), sonst bleibt die Warnung.
- **Was ich tun kann:** Bau- und Prüfschritte vorbereiten, Dokumentation
  schreiben. Die Konten und Zertifikate müssen vom Auftraggeber angelegt
  werden; Geheimnisse kommen in die Projekteinstellungen, nicht in Dateien.
- **Reihenfolge:** Erst sinnvoll, wenn Punkt 9 entschieden ist (Tauri oder
  Electron).

### 11. Echtzeit-Updates im Multiplayer über Server-Sent Events – Erledigt

- **Stand:** Schon vorhanden und geprüft. Der Endpunkt
  `/api/mp/rooms/<CODE>/events` liefert einen SSE-Stream (in `server.js` und
  `worker.js`); `js/mp.js` liest ihn und baut die Verbindung bei Abbruch neu
  auf. Nach einem „change“-Signal wird der Spielstand über `state` geholt.
- **Ergebnis:** Kein Handlungsbedarf. WebSockets würden hier nichts
  verbessern.

## Später / Ideen

- Online-Sync für Spielstände (braucht Serverkonten und Datenschutzkonzept).
- Freie Nachrichten im Multiplayer (nur mit Moderation und Konten sinnvoll).

Ideen, die noch nicht auf der Roadmap stehen, sammelt das Ideen-Log im
Backlog-Repository (nicht Teil dieses Repositories):
<https://github.com/Digiseb/buffbacklog/blob/main/projects/exo-manager/ideen-log.md>.
Dort wird nichts umgesetzt: Eine Idee wird erst angefasst, wenn sie als Punkt
hier im Backlog steht und abgestimmt ist. Ins Ideen-Log schauen wir, wenn
eine neue Idee ähnlich ist oder dazu passt.

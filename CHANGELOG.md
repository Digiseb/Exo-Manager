# Changelog

Alle wichtigen Änderungen an Exo-Manager stehen in dieser Datei.

Das Projekt folgt [Semantic Versioning](https://semver.org/lang/de/): `MAJOR.MINOR.PATCH`.
Jede Änderung erhöht die Version in [`VERSION`](VERSION), bekommt einen Eintrag hier und einen Git-Tag `vMAJOR.MINOR.PATCH`.
Neue Funktionen erhöhen `MINOR`, reine Fehlerbehebungen `PATCH`, inkompatible Änderungen `MAJOR`.

## [Unreleased]

Hier sammeln sich die Änderungen bis zum nächsten Release. Beim Release werden sie zu einem Eintrag mit Version und Datum.

## [1.31.0] – 2026-12-24

### Neu

- Desktop-Apps mit Tauri vorbereitet (Punkt 9 im BACKLOG; Tauri-Pakete noch nicht gebaut): neuer Ordner `desktop-tauri/` mit `src-tauri/` (Rust-Hülle für Tauri 2, `Cargo.toml`, `Cargo.lock`, `build.rs`, `tauri.conf.json`, `src/main.rs`, Symbole), `scripts/build-tauri.js`, `scripts/build-tauri-icons.js` und `desktop-tauri/README.md`. Die App startet einen kleinen HTTP-Server nur mit Rust-Bordmitteln auf `127.0.0.1` an einem freien Port, liefert die Spieldateien aus `game/` aus und öffnet das Spiel in einem eigenen Fenster (1280 × 860, mindestens 760 × 560). Kein `sw.js` im Paket. Multiplayer ist in der Tauri-App nicht verfügbar (bekannte Lücke; der Ping wird mit 404 beantwortet, der Knopf bleibt aus). Symbole werden ohne Abhängigkeiten aus `desktop/icon.png` erzeugt (PNG, ICO, ICNS). `node scripts/build-tauri.js --prepare` kopiert die Spieldateien, erzeugt die Symbole und gleicht die Version an; `--check` meldet die Voraussetzungen; `node scripts/build-tauri.js [linux|win|mac]` baut über `cargo tauri build`. Die Electron-App (`desktop/`, `scripts/build-desktop.js`, `scripts/build-appimage.js`) bleibt unverändert, bis die Tauri-Pakete auf allen drei Plattformen gebaut und geprüft sind.
  - **In dieser Cloud-Umgebung nicht baubar:** Es fehlen Root-Rechte und die System-Entwicklungspakete (`glib-2.0`, `gtk+-3.0`, `webkit2gtk-4.1`). Rust ließ sich zur Prüfung zwar nach `/tmp` installieren; `cargo metadata` löst `tauri` 2.13.1 und `tauri-build` 2.8.1 auf und erzeugte `Cargo.lock`, aber `cargo check` bricht schon bei `glib-sys` ab. Die Rust-Datei selbst ist daher noch nicht übersetzt. Nötig zum Bauen auf einem Rechner: Rust (rustup, ab 1.77), `cargo install tauri-cli --locked`, Systempakete (Linux: `libwebkit2gtk-4.1-dev`, `build-essential`, `libgtk-3-dev`, `libsoup-3.0-dev`, `librsvg2-dev`, `libayatana-appindicator3-dev`; Windows: WebView2 und MSVC-Build-Tools; macOS: Xcode Command Line Tools), dann `node scripts/build.js`, `node scripts/build-tauri.js --prepare` und `node scripts/build-tauri.js [linux|win|mac]`. Offen: erster Bau und Test auf Linux, Windows und macOS, Größenvergleich, Multiplayer, externe Links, danach erst Electron entfernen. Version auf 1.31.0 erhöht (Preview).

- Mods über JSON-Dateien: Dateien in `mods/` (drei Beispiele liegen bei) ändern Werte bestehender Gebäude, ändern bestehende Planeten und fügen neue Planeten und Ereigniskarten hinzu. Mods sind reine Daten, nie Code (feste Feldlisten, begrenzte Zahlen, Texte maskiert); ungültige Dateien werden mit Dateiname und Meldung abgelehnt, auf der Startseite angezeigt und stoppen das Spiel nicht. `scripts/build.js` schreibt die Dateien als Daten nach `js/mods-data.js` (Browser und Worker), `server.js` liest `mods/*.json` direkt (`EXO_MODS_DIR`). Im Multiplayer vergleichen Client und Server die Kennung der Mod-Daten; bei Abweichung lehnen Raum erstellen und Beitreten mit `modsMismatch` ab. Dazu 3 neue Texte in 44 Sprachen, Hinweise in README und Anleitung (DE/EN), `EXO_MODS_DIR` und `mods/` in der Anleitung. Version auf 1.30.0 erhöht (VERSION, App, Desktop-Paket, Service-Worker-Cache).
- Forschungsbaum mit gezielten Upgrades: Forschungspunkte aus Forschungslaboren sind jetzt eine Währung; der automatische Durchbruch alle 10 Punkte entfällt. Im neuen Bereich „Forschungsbaum“ in der Seitenleiste kauft man dauerhafte Upgrades in vier Zweigen mit je zwei Stufen (Stufe 2 setzt Stufe 1 voraus): Energie (Solaranlagen +25 %; Energienetz: Windräder und Wohnhabitate +25 %), Gesundheit (Impfstoff: Pandemien halb so wahrscheinlich, 1 Runde kürzer, 1 Todesfall weniger, mindestens 1; Kliniknetz: Kliniken +50 % Medizin und +1 Gesundheit), Erträge (Bohrgeräte: Erz, Silizium und Eis +25 %; Gewächshaustechnik: Gewächshäuser +25 % Nahrung, Recycling +50 % Metall) und Bau (Isolierung: 20 % weniger Verbrauch; Wartungsroboter: halber Verschleiß). Kosten 6 bzw. 10 Punkte. Kauf per Klick, Hinweise bei zu wenig Punkten oder fehlender Voraussetzung; im Multiplayer prüft der Server die neue Aktion `upgrade` (gleiche Logik in `server.js` und `worker.js`). Alte Spielstände behalten ihre Punkte und starten mit leerer Upgradeliste. Dazu 30 neue Texte in 44 Sprachen, Hinweise in README und Anleitung (DE/EN).
- Endlos-Modus für das freie Spiel im Einzelspieler: kein Rundenlimit, alle 8 abgeschlossenen Runden steigt die Stufe (höchstens Stufe 11). Je Stufe werden Zwischenfälle, Tierangriffe, Infektionen und Pandemien um 12 % wahrscheinlicher, der Verbrauch pro Person steigt um 6 %, Tierangriffe werden stärker und ab Stufe 3 kosten Zwischenfälle mehr als einen Bewohner (höchstens 4). Die Gefahrenleiste zeigt die Stufe und die Prognose bis zur nächsten Stufe, die Rundenanzeige „Endlos · Stufe {stage}“. Standard, Schnell, Schwer, Kampagne und Multiplayer bleiben unverändert; im Multiplayer gilt weiter die feste Rundenzahl („Endlos“ wird dort auf Standard abgebildet). Dazu 8 neue Texte in 44 Sprachen und Hinweise in README und Anleitung (DE/EN).
- Mehrspieler-Diplomatie: Angebote lassen sich über „Angebot an“ an alle oder an einen bestimmten Spieler richten; nur der Empfänger kann ein gezieltes Angebot annehmen. Ein Angebot an dich lässt sich mit „Gegenangebot“ beantworten (Ressourcen getauscht, Empfänger ist der Absender). Neu ist außerdem die gemeinsame Forschung: Jede aktive Kolonie erhöht das Ziel um 3 Halbleiter (mindestens 2). Mit „1 Halbleiter beitragen“ zahlen Spieler ein; ist das Ziel erreicht, erhalten alle Beitragenden +4 Zufriedenheit, danach beginnt ein neues Ziel. Dazu 11 neue Texte in 44 Sprachen, Hinweise in README und Anleitung (DE/EN) sowie angepasste Regeln in `server.js` und `worker.js`.
- PWA (Offline-Modus und Installation): `manifest.webmanifest`, Symbole in `icons/` (192 und 512 Pixel, auch maskierbar; erzeugt von `scripts/build-icons.js` ohne Abhängigkeiten) und ein Service Worker `sw.js`. Er speichert Startseite, Gestaltung, Skripte, die Sprachpakete en und de sowie bereits geladene Sprachpakete und Anleitungen im Cache. Nach dem ersten Laden läuft der Einzelspieler auch ohne Internet; Multiplayer braucht weiter den Server. Der Cache-Name trägt die Version aus `VERSION`, `scripts/build.js` setzt sie in `sw.js`; alte Caches werden beim Aktivieren gelöscht. `/api/` wird nie gecacht. `server.js` und `worker.js` liefern Manifest und Service Worker mit passenden Kopfzeilen aus, `scripts/check.js` prüft auch `sw.js`.
- 18 weitere Sprachen: Hebräisch (Rechts-nach-links-Anzeige), Schwedisch, Finnisch, Polnisch, Dänisch, Niederländisch, Estnisch, Lettisch, Litauisch, Maltesisch, Slowakisch, Slowenisch, Tschechisch, Ungarisch, Bulgarisch, Irisch, Rumänisch und Kroatisch. Damit hat Exo-Manager 44 Sprachen. Jede neue Sprache hat ein eigenes Sprachpaket in `js/lang/`, einen Knopf auf der Startseite und eine Anleitung in `docs/`. Die Sprachwechsel-Zeilen und die Sprachliste im Abschnitt „Startseite“ aller Anleitungen sowie README und Projektstruktur sind angepasst.
- Spielstand-Sicherung: Im Bereich „Gespeicherte Spiele“ gibt es die Knöpfe „Spielstände exportieren (JSON)“ und „Spielstände importieren (JSON)“. Die Sicherung enthält die eigenen Spielstände, den Autosave, Missionen, Erfolge und Statistik. Beim Import bleiben vorhandene Spielstände erhalten, gleiche Stände werden nicht doppelt übernommen und höchstens 10 Spielstände gehalten. Profilfortschritt wird nur ergänzt. Dazu 6 neue Texte in 44 Sprachen und Hinweise in README und Anleitung (DE/EN).

### Geändert

- `BACKLOG.md` ist neu: die Roadmap des Projekts mit allen übernommenen Vorschlägen, Status und Arbeitsweise.
- Gemeinsames Spiel statt Wettbewerb: Das Spiel ist auf Miteinander angelegt. Faire Tauschgeschäfte geben beiden Kolonien +3 Zufriedenheit, einseitige Angebote (mehr Wert verlangt als gegeben) kosten den Absender 5 Zufriedenheit. Jedes offene Angebot zeigt „Fairer Handel“ oder „Einseitig“. Am Spielende gibt es keinen einzelnen Sieger mehr; die Übersicht bewertet die Kolonien gemeinsam und zeigt keine Rangplätze. Startseite, Lobby, Missionskarte, Spielende, Meldungen, README und alle 44 Anleitungen sind angepasst.
- Rover: Der Rover fährt nicht mehr auf den Anschlüssen (Weg, Rohr und Kabel) zwischen Basis und Gebäuden. Stattdessen startet er ab und zu am Forschungslabor, fährt über freies Gelände hinaus, hält an einigen Stellen zum Erkunden und kehrt zum Labor zurück. Er meidet Gebäude, Anschlussfelder, Zäune, Gewässer und fremde Felder. Ohne arbeitendes Forschungslabor bleibt er im Labor. Der Rover ist nur Darstellung und ändert keine Spielwerte.

### Behoben

- Anleitungen: Der Abschnitt „Startseite“ nennt jetzt in allen Sprachfassungen 44 Sprachknöpfe statt 26 und weist bei Arabisch und Hebräisch auf die Rechts-nach-links-Anzeige hin. Die README nennt in der Entwickler-Doku jetzt ebenfalls 44 Sprachpakete und 44 Anleitungen.
- Sprachpakete: Falsche oder unpassende Übersetzungen korrigiert, darunter finnische Fälle (Jää, Ruoka, Energia, Jäte), slowakisch „Kov“ und „Kremík“ statt „Kovové“ und „Silikón“, tschechisch „Křemíkový lom“ statt „Silikonový lom“, kroatisch „Otpad“ statt „Gubljenje“, polnisch „Odpady“ statt „Marnować“ sowie getrennte Namen für Wasserwerk und Kläranlage auf Bulgarisch und Slowenisch.
- Anleitungen der 24 EU-Sprachen: Gebäudetabelle, Gebäude-Baum und Politik-Tabelle verwenden jetzt die Namen aus dem Spiel. Falsche Übersetzungen wie „Wasserpflanze“ für das Wasserwerk und englische Reste im Gebäude-Baum sind entfernt.
- `scripts/check.js` prüft zusätzlich die 44er-Sprachliste und die 44 Sprachknöpfe im Abschnitt „Startseite“, alle Anleitungslinks in der README und die Hinweise auf 44 Sprachen.

## [1.29.0] – 2026-12-23

### Neu

- Gebäude-Baum: Gebäude müssen freigespielt werden. Am Anfang ist nur das Sauerstoff-Habitat frei (dazu Anschlussfelder und die Basis). Sobald ein Gebäude gebaut wurde, werden die nächsten frei: Sauerstoff-Habitat → Wohnhabitat, Gewächshaus, Solaranlage, Sicherheitszaun, Wasserwerk und Wasserpumpen; Solaranlage → Windrad; Wohnhabitat → Erzmine; Erzmine → Siliziumbruch, Schmelze; Siliziumbruch + Schmelze → Halbleiterwerk; Wohnhabitat + Gewächshaus → Klinik & Labor; Wasserwerk + Wohnhabitat → Kläranlage; Gewächshaus + Wasserwerk → Recycling-Station; Halbleiterwerk + Klinik & Labor → Forschungslabor. Gesperrte Baukarten zeigen, welches Gebäude fehlt; nach jedem neuen Bau meldet die Hinweiszeile neue Gebäude. Ruinen heben die Freischaltung nicht auf. Alte Spielstände behalten alles, was sie schon gebaut haben. Das Tutorial beginnt jetzt mit dem Sauerstoff-Habitat.

### Geändert

- Übersetzungen vervollständigt: Forschungslabor, Erfolge und Statistik, Ton, Tageszeit und Wetter, Ereigniskarten (Meteorsturm, Händler, Versorgungskapsel, Koloniefest) und weitere Texte waren in 24 Sprachen noch englisch und sind jetzt übersetzt. Die Klingon- und Fijian-Pakete wurden ebenfalls nachgezogen.
- Fehlende englische Schlüssel für Zwischenfall-Titel (z. B. „Wildtierangriff“, „Mord in der Kolonie“, „Sauerstoffleck“) ergänzt und in alle 26 Sprachen übersetzt. Diese Texte erschienen vorher in jeder Sprache englisch.
- Größere Karte: Die Karte hat jetzt 22 × 18 Felder; bei 100 % Zoom sieht man 16 × 12 Felder, also wandert man über die Karte. An den vier Rändern der Karte sitzen transparente Pfeilknöpfe (oben, unten, links, rechts), die den Ausschnitt um je ein Feld verschieben. Ziehen mit Maus oder Finger funktioniert auch bei 100 %. Vorkommen und Krater verteilen sich über die ganze Karte; alte Spielstände werden auf die neue Karte verschoben und behalten ihre Gebäude.
- Mobil: Der Tutorial-Assistent steht jetzt direkt unter der Karte zwischen Karte und Baumenü.
- Anleitungen in allen 26 Sprachen aktualisiert: Abschnitt Gebäude mit dem Baum, neue Kartengröße (22 × 18 Felder, 16 × 12 Felder sichtbar), Pfeilknöpfe am Kartenrand und der mobile Tutorial-Assistent zwischen Karte und Baumenü. README und Tutorial-Reihenfolge angepasst.

## [1.28.0] – 2026-12-21

### Neu

- Kartenzoom und Verschieben: Mit dem Mausrad, einer Zwei-Finger-Geste oder den Tasten `+` und `−` zoomst du die Karte bis 300 % hinein und wieder heraus. Den vergrößerten Ausschnitt verschiebst du per Ziehen mit der linken, rechten oder mittleren Maustaste oder mit einem Finger. Knöpfe unten rechts auf der Karte zeigen den Zoom und setzen ihn auf 100 % zurück (auch Taste `0`). Bauen, Auswählen und die Feldanzeige passen sich dem Zoom an.
- Glücksfälle als positive Ereignisse: Frachter von der Erde (Nahrung, Wasser, Süßigkeiten – Zufriedenheit steigt), Ernte-Segen (mehr Nahrung), Meteorschauer (Metall und Halbleiter), Heiratsboom (Zufriedenheit und Geburtenfortschritt), spontanes Fest (Zufriedenheit, kostet etwas Nahrung) und Genesungstrupp von der Erde (Medikamente und Gesundheit). Höchstens ein Glücksfall pro Runde und nie in derselben Runde wie ein Zwischenfall, Tierangriff, eine Infektion oder Pandemie. Die Gefahrenlage zeigt einen eigenen Eintrag „Glücksfall“ mit Chance, die Rundenmeldung nennt das Ereignis und seine Wirkung.

### Geändert

- Veröffentlichung auf einer Freebuff-Site mit zwei Adressen: Public (`main`) und Preview (`dev`). Die zweite Seite „Exo-Manager Dev“ entfällt; README und Anleitungen in allen 26 Sprachen (Abschnitte Steuerung und Ereignisse), Version aktualisiert.

## [1.27.0] – 2026-12-21

### Neu

- Kometeneinschlag als Zwischenfall: Der Staub verdunkelt den Himmel für 3 Runden. Solaranlagen liefern in dieser Zeit keinen Strom; nur Windräder und Wohnhabitate versorgen die Kolonie (auf Planeten ohne Atmosphäre nur Basis und Wohnhabitate). Ein zweiter Komet während des Staubs wird zum Unfall. Die Gefahrenlage, der Bilanzhinweis und die Rundenmeldung zeigen Runden und Folgen; danach meldet die Runde „Der Staub hat sich gelegt“.
- Erdbeben als Zwischenfall: Viele Gebäude werden auf einmal beschädigt, schwer getroffene stürzen ein und sind danach Ruinen. Sie müssen in ihrer Gebäudeinfo repariert werden. Ein Bewohner kommt ums Leben, Zufriedenheit und Gesundheit sinken. Die Gefahrenlage nennt Erdbeben und Kometeneinschlag; die Politik Sicherheit senkt das Risiko.

### Geändert

- Spielstand-Migration: Alte Spielstände starten ohne Kometenstaub; ungültige Staubdaten werden bereinigt.
- Anleitungen in allen 26 Sprachen (Energie, Ereignisse und Tipps), README und Version aktualisiert.

## [1.26.0] – 2026-12-21

### Neu

- Zwischenfälle als kleine Geschichten aus der Kolonie: Arbeitsunfall, gefährliches Spiel mit tödlichem Ausgang, Mord in der Kolonie, explodierendes Gebäude (wird zur Ruine) und Sauerstoffleck (kostet O₂). Sie können jede Runde eintreten, manche kosten Bewohner das Leben. Die Politik Sicherheit senkt das Risiko und lässt die Wachen einen Mörder fassen. Tutorial bleibt frei davon.
- Pandemie ohne Impfstoff: Bricht aus, dauert 4 Runden und fordert jede Runde Tote, solange keine Isolation angeordnet ist. Überbelegung und schlechte Hygiene erhöhen das Risiko. Während einer Pandemie pausieren Geburten. Die Prognose und die Gefahrenlage zeigen Ausbruch, Runden und erwartete Tote.
- Neue Politik „Quarantäne“: Alle Anlagen laufen nur mit 45 % Leistung (−55 % Produktion), −4 Zufriedenheit pro Runde; dafür breitet sich eine Pandemie viel langsamer aus, die Todesfälle sinken auf einen Bruchteil und der Ausbruch endet nach 2 statt 4 Runden. Ein politisches Mittel gegen Seuchen mit massiven Kosten für die Produktivität.
- Rundenmeldungen, Chronik und Gefahrenlage nennen Zwischenfälle, Pandemie und Quarantäne; die Prognose zeigt zusätzlich die erwartete Leistung in Quarantäne.

### Geändert

- Spielstand-Migration: Alte Spielstände starten ohne Pandemie; ungültige Pandemiedaten werden bereinigt.
- Anleitungen in allen 26 Sprachen (Politik-Tabelle und Abschnitt zu Ereignissen), README und Version aktualisiert.

## [1.25.0] – 2026-12-21

### Neu

- Erwachsene altern: Jeder Erwachsene wird jede Runde um 1 älter und stirbt nach 30 Runden an Altersschwäche. Die Startbevölkerung ist gleichmäßig über diese Spanne verteilt. Die Bevölkerungsprognose zeigt vor jeder Runde die erwarteten Geburten, Alterssterbefälle und den Zuwachs durch Erwachsenwerden; die Rundenmeldung nennt Alterssterbefälle.
- Geburten ohne Wohnraumgrenze: Der Wohnraum begrenzt Geburten nicht mehr. Kinder werden auch bei vollem Wohnraum geboren (der Fortschritt wird nicht mehr bei 95 % gestoppt). Überbelegung ist damit erreichbar und kostet Zufriedenheit, Gesundheit und Hygiene; extreme Überbevölkerung führt in den Gesundheitskollaps.
- Neue Politik „Geburtenkontrolle“: −75 % Geburtenfortschritt, −3 Zufriedenheit pro Runde – ein politisches Mittel gegen Überbevölkerung. Familie, Geschlechtertrennung und Geburtenkontrolle erlauben es, Geburten und Alterssterblichkeit auszubalancieren.
- Überbelegungs-Strafen neu abgestuft: Leichte Überbelegung ist erträglich, extreme Überbevölkerung bleibt tödlich.

### Geändert

- Spielstand-Migration: Alte Spielstände erhalten eine gleichmäßig verteilte Altersliste (`population.adultAges`); der Geburtsfortschritt wird nicht mehr bei 95 % gedeckelt.
- Anleitungen (Deutsch und Englisch vollständig, übrige Sprachen mit neuer Politik-Zeile und Absatz zu Geburten und Alter) und README aktualisiert.

## [1.24.4] – 2026-12-21

### Behoben

- Abwasser-Anzeige zeigt jetzt, welche Kläranlagen wirklich zählen: Die Zeile „Vorrat … · Kläranlagen schaffen … pro Runde“ nennt zusätzlich nicht angeschlossene Anlagen und Ruinen, den halben Ertrag bei Strommangel, die anteilige Leistung bei Personalmangel und den Fall „Reinigung = Neuanfall“ (Vorrat bleibt gleich). Bisher zählte nur die Summe, und zusätzliche Klärwerke ohne Anschluss oder bei Strommangel erhöhten die Kapazität nicht sichtbar.
- Alte Spielstände ohne `nextBuildingId`: Die nächste Gebäude-id wird aus den vorhandenen Gebäuden abgeleitet, damit neue Gebäude keine doppelten ids bekommen.

## [1.24.3] – 2026-12-21

### Geändert

- Erfolge und Statistik stehen jetzt nur noch im Benutzerbereich: Der Knopf sitzt oben rechts beim angemeldeten Benutzer neben „Abmelden“ und öffnet die Ansicht wie bisher. Auf der Hauptstartseite gibt es den Knopf „Erfolge & Statistik“ nicht mehr. Ohne Anmeldung ist die Ansicht nicht erreichbar; die Erfolge gehören weiter zum Benutzerkonto.

## [1.24.2] – 2026-12-21

### Behoben

- Kläranlage und Abwasser: Die Kläranlage reinigt jetzt auch das Abwasser, das in derselben Runde entsteht – wie die Recycling-Station beim Müll –, bis zu ihrer Kapazität. Vorher reinigte sie nur den Bestand vom Rundenanfang. Dadurch widersprachen sich die Anzeigen: Die Kläranlage meldete „Kein Abwasser zu reinigen.“, während die Vorhersage denselben Zulauf als Überlauf zeigte und ein zusätzliches Infektionsrisiko berechnete. Ohne Kläranlage ändert sich nichts, das Abwasser bleibt dann wie bisher liegen.
- Das zurückgewonnene Wasser der Kläranlage fließt weiter in die Wasserverteilung derselben Runde. Reicht es dort für mehr Bewohner, wird die Verteilung wiederholt, bis Wasser, Abwasser und Reinigung zusammenpassen.
- Einen Überlauf zeigt die Vorhersage jetzt nur an, wenn die Kläranlagen wirklich zu wenig Kapazität haben. Reicht die Kapazität, steht der Vorrat auf 0 und die Kläranlage zeigt die tatsächlich gereinigte Menge.

### Dokumentation

- Die README zeigt jetzt Screenshots der Oberfläche (Spielansicht, Ereigniskarte, Erfolge und Statistik) für Desktop und Handy in beiden Sprachfassungen. Die Bilder liegen in `screenshots/`.

## [1.24.1] – 2026-12-21

### Behoben

- Wetteranzeige auf der Karte: Auf schmalen Bildschirmen (bis 1080 px, z. B. Tablet und Handy) steht die Anzeige jetzt in einer eigenen Zeile unter „Sektor“ und „Feld“ und überlappt nicht mehr mit den anderen Anzeigen.
- Statistik auf der Startseite: Die Kacheln werden bei mittleren Breiten (ca. 640–700 px) nicht mehr zu schmal; lange Beschriftungen wie „Abgeschlossene Kampagnenmissionen“ laufen nicht mehr aus der Kachel heraus. Auf dem Handy sind die Texte in Ereigniskarte, Statistik und Erfolgen etwas größer.
- Ton-Schalter: Beim Wechsel der Sprache auf der Startseite oder im Spiel ändert sich auch die Beschriftung des Ton-Knopfs. Die Wetteranzeige wechselt die Sprache ebenfalls.
- Kopfleiste: Unter 1501 px zeigen die Aktionsknöpfe oben nur noch ihr Symbol (mit Tooltip). Dadurch bleiben die Namen der Ressourcen (z. B. „Sauerstoff“, „Bevölkerung“) bei 1280–1440 px lesbar; vorher wurden sie durch den zusätzlichen Ton-Knopf abgeschnitten.
- Rover: Der Rover ist etwas größer und auf der Karte besser zu erkennen.

## [1.24.0] – 2026-12-20

### Hinzugefügt

- Klänge: Alle Geräusche (Bauen, Fehler, Rundenende, Ereignis, Erfolg, Sieg, Niederlage) werden mit der Web Audio API erzeugt – ohne Dateien und ohne externe Quellen. Der Knopf „Ton an / Ton aus“ oben im Kopfbereich schaltet den Ton um; die Einstellung bleibt im Profil gespeichert.
- Bau-Funken und Konfetti: Nach jedem Bau und bei einer gewonnenen Mission sprühen kurze Partikel über der Karte.
- Tageszeit und Wetter auf der Karte: Ein langsamer Tag-Nacht-Wechsel und wechselnder Staub oder Regen ändern nur die Darstellung. Eine kleine Anzeige über der Karte zeigt Tageszeit und Wetter. Reduzierte Bewegung schaltet die Effekte ab.
- Rover: Ein kleiner Rover pendelt auf den Verbindungen zwischen Basis und angeschlossenen Gebäuden.
- Ereigniskarten für Einzelspieler: Ab der zweiten Runde kann nach einer Runde eine Karte erscheinen (nicht im Tutorial und nicht im Multiplayer). Zwei Entscheidungen mit nicht-tödlichen Folgen stehen zur Wahl; die Runde lässt sich erst nach der Wahl fortsetzen. Der Stand bleibt im Spielstand erhalten.
- Forschungslabor: Neues Gebäude in der Kategorie Industrie. Es sammelt Forschungspunkte (+3 pro Runde). Alle 10 Punkte lösen einen Durchbruch mit Bonus an Metall, Halbleitern, Medikamenten und Zufriedenheit aus. Forschungspunkte stehen im Lager.
- Erfolge und Statistik: Sieben Erfolge (z. B. erstes Gebäude, zehn Gebäude, zehn Runden, Ereigniskarte, Missionen) und fünf Zähler. Erfolge erscheinen als Hinweis im Spiel; auf der Startseite öffnet „Erfolge & Statistik“ die Übersicht.

### Geändert

- README nennt die neuen Funktionen und 17 Gebäude (Deutsch und Englisch).
- `js/audio.js` ist neu und wird in `js/app.bundle.js` eingebunden.

## [1.23.1] – 2026-12-20

### Behoben

- Die transparente Bauvorschau und der Rahmen am Mauszeiger fehlten bei vielen Gebäuden (z. B. Klinik, Solaranlage, Windrad, Bergwerk, Schmelze, Halbleiterwerk, Wasserwerk, Kläranlage, Recyclingstation). Ursache war ein Fehler beim Zeichnen der Vorschau, weil die Vorschau nur für einige Gebäudetypen eine Farbe hatte. Jetzt erscheint die Vorschau bei allen Gebäuden.

## [1.23.0] – 2026-12-20

### Hinzugefügt

- Windows-Paket `Exo-Manager-<Version>-x64.exe` (Portable EXE): eine einzelne Datei, die das Spiel in einem eigenen Fenster öffnet. Node.js muss auf dem Rechner nicht installiert sein, eine Installation ist nicht nötig.
- macOS-Pakete `Exo-Manager-<Version>-<Architektur>.dmg` und `.zip` (Apple Silicon und Intel): die App öffnet das Spiel in einem eigenen Fenster, ohne Node.js.
- `scripts/build-desktop.js` baut die Desktop-Apps für Linux, Windows und macOS (`linux`, `win`, `mac`, `all`). Windows kann auch unter Linux gebaut werden (electron-builder nutzt dafür Wine). `scripts/build-appimage.js` ruft es für Linux auf.
- `scripts/check.js` prüft zusätzlich die Windows- und macOS-Ziele in `desktop/package.json`.

### Geändert

- README beschreibt die Desktop-App für Linux, Windows und macOS (Deutsch und Englisch).

## [1.22.0] – 2026-12-20

### Hinzugefügt

- Linux-AppImage `Exo-Manager-<Version>-x86_64.AppImage`: eine einzelne Datei, die das Spiel in einem eigenen Fenster öffnet. Node.js muss auf dem Rechner nicht installiert sein.
- Desktop-Hülle in `desktop/` (Electron): `desktop/main.js` startet den mitgelieferten `server.js` auf `127.0.0.1` an einem freien Port, legt die Multiplayer-Daten im App-Profil ab und öffnet das Spiel im Fenster. Links nach außen öffnen im Standardbrowser; eine zweite Instanz holt das laufende Fenster nach vorn.
- `scripts/build-appimage.js` kopiert die Spieldateien nach `desktop/game`, gleicht die Version in `desktop/package.json` an und baut die AppImage mit electron-builder.
- `scripts/check.js` prüft zusätzlich `desktop/main.js` und die Version in `desktop/package.json`.

### Geändert

- README nennt die AppImage als Startweg für Linux (Deutsch und Englisch).

## [1.21.1] – 2026-12-20

### Geändert
- 15 nicht mehr genutzte i18n-Schlüssel wurden aus allen 26 Sprachpaketen entfernt. Jeder Schlüssel wurde vorher einzeln geprüft: Kein Literal und keine dynamische Verwendung im Code, in `index.html`, im Server oder in den Skripten. Jedes Paket hat jetzt 688 statt 703 Schlüssel.
- Vier nicht genutzte Funktionen wurden entfernt: `formatNumber` und `coverage` aus `js/i18n.js` sowie `listUsers` und `resetAll` aus `js/profile.js` (samt ihren Exporten).

## [1.21.0] – 2026-12-20

### Geändert
- `scripts/build.js` entfernt beim Bündeln Kommentare, Einrückung und Leerzeilen. Zeichenketten, Template-Strings, reguläre Ausdrücke und Zeilenumbrüche bleiben unverändert. Das Bundle schrumpft von 400 KB auf 337 KB roh und von 101 KB auf 84 KB mit gzip; ein kurzer Lizenzhinweis bleibt erhalten.
- `server.js` liefert Textdateien (HTML, JS, CSS, JSON, SVG, Text, Markdown) mit Brotli oder gzip aus, wenn der Browser es annimmt. Bilder bleiben unkomprimiert. Der Inhalt ist nach dem Dekodieren Byte für Byte gleich; der Header `Vary: Accept-Encoding` ist gesetzt.
- README und Anleitungen nennen das Node-Modul `zlib` für die Kompression.

## [1.20.1] – 2026-12-20

### Geändert
- Schlägt das Laden eines Sprachpakets fehl, wechselt das Spiel jetzt auf Englisch (mit `lang="en"` und englischen Texten) statt auf der alten oder einer unvollständigen Sprache stehen zu bleiben.
- `scripts/check.js` testet automatisch mit simuliertem Browser: Beim Start wird nur das gewählte Sprachpaket geladen, ein Sprachwechsel lädt nur das neue Paket nach, ein absichtlich fehlschlagender Ladevorgang fällt auf Englisch zurück, und es gibt keine Konsolenfehler.

## [1.20.0] – 2026-12-20

### Neu
- Pluralformen: 35 Texte mit Zahlen (z. B. „{n} inhabitants“, „{rounds} rounds“, „{count} children born“) wählen die Form jetzt nach der Zahl. `js/i18n.js` nutzt dafür `Intl.PluralRules` und die Formen `zero`, `one`, `two`, `few`, `many` und `other`.
- Die Sprachpakete enthalten die Pluralformen in allen Sprachen mit mehreren Formen, darunter Russisch, Ukrainisch, Griechisch und Arabisch.
- Die Zahl für die Pluralform kommt aus den Platzhaltern (`{count}`, `{n}`, `{rounds}`, `{target}` …); gespeicherte Protokolltexte werden beim Sprachwechsel weiterhin richtig angezeigt.
- `scripts/check.js` prüft die Pluralformen und ihre Platzhalter.

## [1.19.0] – 2026-12-20

### Geändert
- Kleinere Startladung: `js/app.bundle.js` enthält nur noch die Spiele-Skripte. Die 26 Sprachpakete werden nicht mehr mitgebündelt, sondern beim Start und beim Sprachwechsel einzeln als `js/lang/<code>.js` nachgeladen.
- Das Titelbild ist jetzt `images/titelbild.jpg` mit 1200×675 Pixeln und 177 KB statt `images/titelbild.png` mit 1672×941 Pixeln und 2,1 MB. README, alle 26 Anleitungen und das Prüfskript verweisen darauf.
- README und Abschnitt 14 aller 26 Anleitungen beschreiben das Nachladen der Sprachpakete.

## [1.18.0] – 2026-12-20

### Neu
- Benutzernamen dürfen jetzt Buchstaben aller unterstützten Sprachen enthalten, zum Beispiel Arabisch, Hindi, Chinesisch, Russisch, Griechisch und Bengali. Erlaubt sind Buchstaben, Ziffern, '.', '_' und '-'; die Länge von 3 bis 20 Zeichen wird in echten Zeichen gezählt.
- Benutzernamen werden für Anmeldung und Kontoschlüssel Unicode-normalisiert (NFC), damit dieselben Buchstaben auch bei unterschiedlicher Eingabe gefunden werden.

## [1.17.0] – 2026-12-20

### Neu
- `scripts/check.js` prüft ohne Abhängigkeiten die Syntax aller JavaScript-Dateien, die i18n-Schlüssel und Platzhalter (26 Sprachen, 703 Texte) sowie die Struktur aller 26 Anleitungen und ihre Übereinstimmung mit `index.html`, `js/profile.js` und `js/main.js`.
- Die GitHub-Action `.github/workflows/check.yml` führt `node scripts/check.js` bei jedem Push aus.
- Die README beschreibt das Prüfskript und die GitHub-Action.

## [1.16.1] – 2026-12-20

### Geändert
- Die README beschreibt jetzt den Build-Schritt mit `node scripts/build.js` zu `js/app.bundle.js` und nennt alle 26 Sprachen und 26 Anleitungen.
- Die README nennt den Knopf „Spielanleitung lesen“ auf der Startseite.
- Abschnitt 14 aller 26 Anleitungen erklärt das Build-Skript und den Startseiten-Knopf für die Anleitung.

## [1.16.0] – 2026-12-20

### Geändert
- Der Knopf „Spielanleitung lesen“ steht jetzt zwischen der Sprachauswahl und der Auswahl des Spielmodus. Er ist als deutliche, volle Breite gehende Schaltfläche gestaltet, damit er sofort auffällt.
- Die Anleitungen in allen 26 Sprachen beschreiben die neue Position des Knopfs.

## [1.15.0] – 2026-12-20

### Neu
- Elf weitere Sprachen: Kiswahili, हिन्दी (Hindi), Hausa, አማርኛ (Amharisch), Português, Tok Pisin, Vosa Vakaviti (Fidschianisch), Gagana Samoa, Te Reo Māori, Bahasa Indonesia und বাংলা (Bengalisch).
- Jede neue Sprache hat ein vollständiges Sprachpaket (703 Texte) und eine eigene Spielanleitung in `docs/`.
- Startseite, Sprachauswahl im Spiel und die Sprachwechsel-Zeilen der Anleitungen umfassen jetzt 26 Sprachen.

## [1.14.0] – 2026-12-20

### Neu
- Vier weitere Sprachen: Italiano, Українська, Ελληνικά und Latina (Latein).
- Jede neue Sprache hat ein vollständiges Sprachpaket (703 Texte) und eine eigene Spielanleitung in `docs/`.
- Die Sprachknöpfe auf der Startseite, die Auswahl im Spiel und die Sprachwechsel-Zeilen der Anleitungen umfassen jetzt fünfzehn Sprachen.

## [1.13.0] – 2026-12-20

### Neu
- Sieben weitere Sprachen: Türkçe, العربية, Русский, 中文, 日本語, Esperanto und Klingon (romanisiertes tlhIngan Hol).
- Jede neue Sprache hat ein vollständiges Sprachpaket (703 Texte) und eine eigene Spielanleitung in `docs/`.
- Arabisch zeigt die Oberfläche von rechts nach links; die Sprachknöpfe decken jetzt elf Sprachen ab, ebenso die Sprachauswahl im Spiel.

## [1.12.0] – 2026-12-20

### Geändert
- Titelbild ergänzt: `images/titelbild.png` (Nachtkolonie auf Kepler-442 b) erscheint oben im README und in allen vier Sprachfassungen der Spielanleitung.
- Die Anleitung im Spiel zeigt Bilder aus den Markdown-Dateien an (Bild mit Bildunterschrift, volle Breite, ohne externes Laden).
- Die Anleitung nennt auf der Startseite den neuen Knopf „Spielanleitung lesen“.

## [1.11.0] – 2026-12-20

### Geändert
- Die Startseite hat jetzt einen direkten Verweis auf die Spielanleitung: den Knopf „Spielanleitung lesen“ unter den drei Spieloptionen. Er öffnet die Anleitung in der gewählten Sprache, ohne dass ein Spiel gestartet werden muss.

## [1.10.0] – 2026-12-20

### Sparsamer mit Serveranfragen
- Mehrspieler: Die Live-Verbindung liefert Änderungen jetzt in Echtzeit (auch auf der veröffentlichten Website). Solange sie steht, fragt der Client den Spielstand nur noch alle 30 Sekunden zur Sicherheit ab. Ohne Live-Verbindung fragt er alle 4 Sekunden.
- Bricht die Live-Verbindung ab, verbindet der Client mit wachsendem Abstand neu (1,5 bis 20 Sekunden) statt alle 2 Sekunden. Nach drei sehr kurzen Fehlschlägen pausiert er 60 Sekunden und nutzt nur die Abfrage. Auch das Wiederaufnehmen einer Sitzung wartet mit wachsendem Abstand.
- Ist der Tab im Hintergrund oder der Mehrspieler-Bildschirm nicht sichtbar, pausieren Live-Verbindung und Abfragen. Beim Zurückkehren wird sofort abgeglichen.
- Die offene Live-Verbindung hält den Spieler anwesend, damit niemand fälschlich als offline gilt.

### Weniger Dateien und besseres Caching
- Skripte und Sprachdateien werden zu einer Datei gebündelt: `js/app.bundle.js`. Ein Seitenaufruf lädt jetzt nur noch HTML, CSS und dieses eine Skript (3 Dateien statt 14).
- Der Worker setzt Cache-Header: HTML wird kurz geprüft, versionierte Skripte, CSS und Anleitung (`?v=Versionsnummer`) werden ein Jahr unveränderlich im Browser gehalten, die Anleitung sonst einen Tag.
- Die Spielanleitung wird nur noch einmal pro Version geladen und danach aus dem Browser-Cache gelesen.

## [1.9.0] – 2026-12-20

### Barrierefreiheit
- Neuer Knopf „Zur Karte“ über der Karte und Taste `M`: setzt den Fokus direkt auf die Karte und den Tastatur-Cursor. Das hilft nach der Gebäudeauswahl, ohne langes Durchtabben zurückzukommen.
- Eigene Screenreader-Ansage für die Karte: Das erste Feld unter dem Cursor und jede Cursor-Bewegung werden zuverlässig angesagt. Die sichtbare Feldanzeige bleibt dabei stumm, damit nichts doppelt vorgelesen wird.
- Kartenfokus per Tastatur, Screenreader oder Knopf setzt den Cursor jetzt auch dann, wenn der Browser keinen Fokusrahmen per Tastatur erkennt. Ein Mausklick auf die Karte ändert daran nichts.

## [1.8.0] – 2026-12-20

### Geändert
- Neue, aufgeräumte Startseite: kleines „Welcome“, Sprachauswahl als vier Knöpfe (English, Deutsch, Français, Español; English ist vorausgewählt, wenn der Browser keine unterstützte Sprache meldet) und drei große Optionen: „Neues Einzelspiel“, „Einzelspiel weiterspielen“ und „Multiplayer-Modus“.
- Jede Option öffnet ihr eigenes Fenster mit „Zurück“-Knopf. Die Anmeldung bzw. Kontoerstellung erscheint nur noch, wenn ein Einzelspiel gestartet oder fortgesetzt werden soll; der Multiplayer bleibt ohne Konto nutzbar.
- Spielanleitung in allen vier Sprachen an die neue Startseite angepasst.

## [1.7.0] – 2026-12-20

### Geändert

- 16:9-Vollbild für Spiele: Das App-Raster nutzt die gesamte Bildschirmbreite und -höhe (kein 1520-px-Limit mehr, nur kleine Außenabstände). Auf 1920×1080 und 2560×1440 füllt die Oberfläche den Bildschirm.
- Die Karte ist nicht mehr auf 640 px Breite begrenzt und skaliert mit der verfügbaren Höhe und Breite. Bilanz und Seitenleiste wachsen mit; ab 1600 px Breite wird die Seitenleiste zweispaltig (Mission oben über die volle Breite, Kolonie und Politik nebeneinander, Chronik darunter über die volle Breite), Texte und Baukarten sind etwas größer.
- Die Startseite nutzt bis 1880 px Breite.
- Die Canvas-Zeichenauflösung wächst mit der angezeigten Kartengröße, damit die Karte auch im Vollbild scharf bleibt.

## [1.6.0] – 2026-12-20

### Geändert

- Alle Sprachpakete (Deutsch, Französisch, Spanisch) vollständig überarbeitet: einheitliche Begriffe passend zu den Anleitungen (DE u. a. Bewohner, Wohnhabitat, Erzmine, Siliziumbruch, Eisextraktor, Schmelze, Recycling-Station, Sauerstoff-Habitat; FR tour statt manche, durchgehend tu, raccordement, clôture; ES caja de arena, ronda, valla, durchgehend tú), Grammatik, Plural und natürlichere Formulierungen korrigiert.
- Anleitungen in allen vier Sprachen inhaltlich aktualisiert und sprachlich geglättet: Medizinverbrauch nur bei Infektionen, Wartung alle zwei Runden, Rundenzahl der Spielmodi nur im Multiplayer, Vorkommen, Wasserversorgung der Basis, Recycling bei Energiemangel, Zaunregeln, Hygiene durch Müll, Baubereich und Gleichstand im Multiplayer, Sitzungslink und Speicherung im Multiplayer, Nyx-4-Stromversorgung.

### Behoben

- Fehlende Übersetzungsschlüssel ergänzt: „Session link“, „Surface“, „unsuitable“ und die Canvas-2D-Fehlermeldung.
- Chronik-Einträge speichern jetzt Schlüssel und Werte statt fertiger Texte. Sie wechseln beim Sprachwechsel mit und erscheinen auch im Multiplayer in der gewählten Sprache.
- Die Kartenunterzeile (`board-sub`) wird beim Sprachwechsel aktualisiert.
- Die Canvas-Fehlermeldung zeigt in allen Sprachen keinen deutschen Rohtext mehr; sichtbare Fehlermeldungen in der alten Sprache werden beim Sprachwechsel ausgeblendet.
- Deutsches Sprachpaket: Doppelartikel bei Vorkommen und Platzhalterfehler in Opfer-Meldungen behoben.

## [1.5.3] – 2026-12-20

### Geändert

- Politik „Geschlechtertrennung“ senkt zusätzlich zum Geburtenfortschritt (−50 %) die Zufriedenheit um 2 Punkte pro Runde. Beschreibung, Kurztext und Anleitungen in allen vier Sprachen sind angepasst.

## [1.5.2] – 2026-12-20

### Geändert

- Copyright-Hinweis aus der Bauleiste im Spiel entfernt.
- Der Footer der Startseite zeigt jetzt „Exo-Manager (1.5.2) von Digiseb ist Open-Source-Software.“ mit GPLv3- und GitHub-Link; die Versionsnummer kommt aus der Spielkonstante.

## [1.5.1] – 2026-12-20

### Behoben

- Horizontales Überlaufen der Fußzeile in der Bauleiste auf schmalen Desktop-Fenstern: Der Copyright- und GitHub-Text bricht jetzt um, statt die Seite breiter zu machen.

## [1.5.0] – 2026-12-20

### Hinzugefügt

- Barrierefreiheit nach WCAG-Grundsätzen (orientiert am Leitfaden von Aktion Mensch): Sprunglink zum Hauptinhalt, sichtbarer Fokus für alle Bedienelemente, Tastatursteuerung für Planetwahl (Pfeiltasten) und Baukategorien (Pfeiltasten, Home/End), beschriftete Fortschrittsbalken, Screenreader-Hilfe für die Karte mit Feldansage bei Tastaturfokus, beschriftete Mengenfelder im Handel und `aria-label` für reine Symbolknöpfe.
- Mobile: Die Bauleiste steht direkt unter der Karte; Bilanz und Seitenleiste folgen danach. Größere Schrift, größere Touch-Ziele, zwei Baukarten pro Zeile (eine auf sehr schmalen Geräten) und 16-px-Eingabefelder gegen automatischen Zoom.
- Reduzierte Bewegung: Auch die Start-Landeanimation wird bei `prefers-reduced-motion` übersprungen.

### Geändert

- Kontraste und Lesbarkeit verbessert: hellere Platzhalter, weniger Transparenz bei gesperrten oder erledigten Einträgen, Fokusrahmen auch für Links und Formularfelder.
- Die Bauleiste liegt jetzt im Hauptbereich (`main`), damit die Landmarke auf Mobilgeräten erhalten bleibt.
- Anleitungen in vier Sprachen um Screenreader-, Tastatur- und Mobil-Hinweise ergänzt.

## [1.4.0] – 2026-12-20

### Hinzugefügt

- Spielanleitung im Spiel: Der Knopf „Anleitung“ oben im Header öffnet die Anleitung als Overlay in der aktuellen Sprache (Deutsch, English, Français, Español). Schließen mit Knopf, `Esc` oder Klick daneben; die Spiel-Tastenkürzel sind währenddessen gesperrt.
- Die Anleitung wird aus den Markdown-Dateien in `docs/` geladen und ohne externe Bibliotheken sicher dargestellt (Überschriften, Listen, Tabellen, Links, Code). Die Website liefert `docs/` dafür mit aus.
- Fällt das Laden aus (z. B. ohne Server), zeigt das Overlay einen Link zur Online-Anleitung auf GitHub.

### Geändert

- Anleitung in allen vier Sprachen um den Anleitungs-Knopf und den technischen Aufbau ergänzt.
- Veröffentlichungsbefehl in der README kopiert jetzt auch `docs/` in `site-assets/`.

## [1.3.0] – 2026-12-20

### Hinzugefügt

- Drei Spielmodi für freies Spiel und Multiplayer: **Schnell** (8 Runden, viele Startvorräte, hoher Verbrauch), **Standard** (16 Runden, mittlere Vorräte, geringerer Verbrauch) und **Schwer** (24 Runden, wenige Vorräte, geringer Verbrauch, zähes Spiel). Der Host wählt den Modus beim Erstellen eines Multiplayer-Raums; die Kampagne behält feste Werte.
- Spielmodus-Auswahl auf der Startseite für das freie Spiel und für neue Multiplayer-Räume, mit Erklärung des gewählten Modus.
- Session-Link im Multiplayer: In der Lobby und im laufenden Spiel kopiert „Sitzungslink kopieren“ einen Link, mit dem du nach einem Neuladen oder in einem anderen Tab bzw. Browser als derselbe Spieler in deinen Platz zurückkehrst. Der persönliche Zugang steht im URL-Fragment und wird nicht an den Server geschickt.

### Geändert

- Startressourcen im freien Spiel und Multiplayer gesenkt: Standard startet mit 180 O₂, 260 Nahrung, 240 Wasser, 80 Energie, 60 Metall und 8 Halbleitern statt mit den bisherigen hohen Vorräten. So braucht die Station einige Runden zum Aufbau.
- Verbrauch von Nahrung, Wasser und Sauerstoff pro Person im freien Spiel und Multiplayer gesenkt: Standard und Schwer ×0,6, Schnell ×1,0 (bisher ×1,0). Gebäudeunterhalt und Wohnverbrauch bleiben gleich.
- Multiplayer-Rundenzahl richtet sich nach dem Modus (8, 16 oder 24) statt fest 12.
- Wiedereinstieg nach dem Neuladen robuster: bei Netzwerkfehlern versucht der Client es erneut; ein ungültiger oder abgelaufener Session-Link zeigt eine klare Meldung auf der Startseite.
- Anleitung in allen vier Sprachen um Spielmodi, Startvorräte, Verbrauch und Session-Link ergänzt.

## [1.2.2] – 2026-12-20

### Hinzugefügt

- README jetzt zweisprachig (Deutsch und English).
- Transparenz-Bereich in der README: Owner-kuratiert, KI-generiert, Modell DeepSeek V4.1 Flash, Dank an Freebuff für die Inferenz-Kapazität.
- Spielanleitung zusätzlich auf English, Français und Español (`docs/SPIELANLEITUNG.en.md`, `.fr.md`, `.es.md`).

### Geändert

- Kleinere Korrekturen in der Anleitung: Multiplayer auf der Website ohne lokalen Server, Speicherorte klar benannt.

## [1.2.1] – 2026-12-20

### Hinzugefügt

- Link zum GitHub-Repository im Footer (Startseite und Bauleiste), in allen vier Sprachen.
- Kurze Website-Adresse <https://exo-manager.freebuff.site>; die bisherige Adresse leitet dorthin weiter.

## [1.2.0] – 2026-12-20

### Hinzugefügt

- Veröffentlichte Website: <https://exo-manager.freebuff.site> (ohne Login erreichbar, auch für Mobilgeräte).
- `worker.js`: Cloudflare-Worker für die Website. Er liefert die Spieldateien aus und stellt dieselbe Multiplayer-API wie `server.js` bereit; die Räume liegen in der D1-Datenbank `DB`.
- `site-manifest.json` und der nicht versionierte Ordner `site-assets/` als Veröffentlichungsvorlage für Freebuff Sites.
- Die Content-Security-Policy der Website erlaubt das Analyse-Skript der Hosting-Plattform, damit die Browser-Konsole fehlerfrei bleibt.

### Geändert

- README und Spielanleitung beschreiben die veröffentlichte Adresse, den Online-Multiplayer und die Schritte für eine neue Veröffentlichung.

## [1.1.0] – 2026-12-20

### Hinzugefügt

- Politik-Option „Geschlechtertrennung“ (EN „Gender Segregation“): senkt den Geburtenfortschritt um 50 % und ist der Gegenpunkt zu „Familie“.

### Geändert

- Der Bereich „Fokus“ heißt jetzt „Politik“ (EN „Politics“, FR „Politique“, ES „Política“). Texte, Hinweise, Sprachpakete und Anleitung sind angepasst.

## [1.0.0] – 2026-12-20

Erste versionierte Ausgabe von Exo-Manager.

### Hinzugefügt

- Browser-Aufbauspiel mit Canvas-Karte (16 × 12 Felder), Rundenlogik und Speicherung im Browser.
- Vier Planeten mit eigener Optik, eigenem Wasserweg und eigenen Vorkommen: Kepler-442 b (Eis), Gaia-7 (Teiche), Erebus-9 (Tiefbrunnen), Nyx-4 (Eis, keine Atmosphäre).
- Kampagne mit drei Missionen (Landung, Aufbruch, Beständigkeit) und freies Spiel als Sandkasten.
- Gebäude: Wohnhabitat, Sauerstoff-Habitat, Gewächshaus, Klinik & Labor, Solaranlage, Windrad, Erzmine, Siliziumbruch, Eisextraktor, Schmelze, Halbleiterwerk, Wasserwerk, Tiefbrunnenpumpe, Teichpumpe, Kläranlage, Recycling-Station, Anschluss und Zaun.
- Schwerpunkte (ausgeglichen, Versorgung, Ausbau, Sicherheit, Familie).
- Bevölkerung mit Wohnraum, optimaler Belegung, Überbelegung, Kindern, Geburten und Arbeitskräften.
- Arbeitskräfte-Effizienz über alle Arbeitsplätze, Müll und Hygiene, Abwasser, Medizin, Gesundheit und Zufriedenheit.
- Zufallsereignisse (Tierangriffe, Infektionen, Glücksfälle) und feste Ereignisse in Missionen.
- Zaunregeln: Gebäude wirken als Zaunmauer, Zaun auf Gebäuden und am Feldrand schließt die Kolonie.
- Wartung und Verschleiß alle zwei Runden; Reparatur in der Gebäudeinfo, Ruinen.
- Benutzerkonten mit Benutzername und persönlichem Code (lokal im Browser), bis zu 10 Speicherplätze und Autosave.
- Multiplayer über `server.js`: 2–4 Spieler auf einem Planeten, 5-stelliger Raumcode, gemeinsame Vorkommen, Ressourcenhandel, 12 Runden.
- Vier Sprachen: English, Deutsch, Français, Español.
- Tastaturbedienung der Karte, Tastenkürzel 1–6 für Baukarten, `N` für die nächste Runde, Fokusführung, reduzierte Bewegung.
- Sicherheits-Header und Content-Security-Policy im Server, Token nur im Authorization-Header.

### Geändert

- Wasserwerk verarbeitet bis zu 5 Durchläufe pro Runde (Eis oder Pumpen); Pumpen liefern Rohwasser für das Wasserwerk.
- Halbleiter sind knapp: Siliziumbruch liefert 3 Silizium, das Halbleiterwerk braucht 4 Silizium je Halbleiter.
- Erzmine liefert 6 Erz pro Runde; Wasserwerk und Pumpen liefern 10 Wasser je Durchlauf, später auf 20 erhöht.
- Gebäudepanel zeigt tatsächliche Erträge mit Arbeitskräfte-Effizienz und Durchläufen.
- Wasserbedarf der Bewohner richtet sich nach den versorgten Personen, nicht nach der Wohnfläche.
- Lizenz auf GNU GPL v3 umgestellt (SPDX `GPL-3.0-only`), Copyright © 2026 Digiseb.

### Behoben

- Ein einzelner Zaun an einer Feldecke schließt die Kolonie nicht mehr.
- Tastenkürzel wirken nicht mehr auf ein verstecktes Spiel auf der Startseite.
- Server stürzt nicht mehr bei Pfaden mit Null-Byte ab (`/%00`).
- Prototyp-Schlüssel wie `__proto__` oder `toString` werden als Werkzeug und Fokus abgelehnt.
- Geländeerzeugung überschreibt feste Startfelder der Missionen nicht mehr.
- Die Arbeitskräfte-Effizienz wird im Gebäudepanel nicht mehr doppelt angewendet.
- Ein Zaun lässt sich auf einer Teichpumpe setzen.
- Die sechste Industriekarte hat die Taste `6`.
- Offline-Spieler blockieren den Rundenfortschritt im Multiplayer nicht mehr dauerhaft.
- Speicherstände mit ungültigen Werten werden beim Laden bereinigt; defekte Fokuswerte werden zurückgesetzt.
- Fokusverlust nach dem Reparieren, veraltete Sprachlisten im Handel, doppelte Tastenwiederholung und weitere Punkte aus dem Code-Review behoben.

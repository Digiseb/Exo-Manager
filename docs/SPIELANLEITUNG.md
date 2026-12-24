# Exo-Manager – Spielanleitung und Dokumentation

[English](SPIELANLEITUNG.en.md) · **Deutsch** · [Français](SPIELANLEITUNG.fr.md) · [Español](SPIELANLEITUNG.es.md) · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Diese Anleitung beschreibt, wie du Exo-Manager spielst, welche Regeln gelten und wie die Oberfläche aufgebaut ist.

![Titelbild: Eine Nachtkolonie auf Kepler-442 b](../images/titelbild.jpg)

## 1. Ziel des Spiels

Du führst eine Kolonie auf einem fremden Planeten. Im Kampf gegen Hunger, Wassermangel, Sauerstoffmangel, Strommangel, Krankheiten und wilde Tiere wächst deine Siedlung von Runde zu Runde.

- **Kampagne:** drei Missionen, die nacheinander freigeschaltet werden.
  - **Landung** (Tutorial): Ziel 60 Bewohner, kleine Einführung in Gelände, Vorkommen und Anschlüsse.
  - **Aufbruch:** Ziel 75 Bewohner, Start mit vorbereiteten Gebäuden und Zaun.
  - **Beständigkeit:** Ziel 90 Bewohner, große Kolonie bei harten Bedingungen.
- **Freies Spiel:** Sandkasten ohne Missionsziel. Ab 100 Bewohnern gilt das Ziel als erreicht, du kannst aber weiterbauen.
- **Multiplayer:** 2–4 Spieler auf einem gemeinsamen Planeten. Die Rundenzahl kommt aus dem Spielmodus (Schnell 8, Standard 16, Schwer 24); danach spielt ihr zusammen: Es gibt keinen einzelnen Sieger.

Eine Mission ist gewonnen, sobald die Zielbevölkerung erreicht ist. Sie ist verloren, wenn kein Bewohner mehr lebt.

## 2. Startseite

Der Startbildschirm öffnet sich mit einem kleinen „Willkommen“. Wählen Sie dann Ihre Sprache mit den Sprachtasten (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Bei Arabisch und Hebräisch verläuft die Oberfläche von rechts nach links. Wenn der Browser keine unterstützte Sprache meldet, ist Englisch standardmäßig ausgewählt.

Danach wählst du einen von drei Wegen:

- **Neues Einzelspiel:** öffnet die Einrichtung für eine neue Kolonie. Dort legst du Name und Koloniename fest, wählst einen Planeten, im freien Spiel einen Spielmodus und startest die Kampagne oder das freie Spiel. Ohne Konto erscheint zuerst die Anmeldung oder die Kontoerstellung.
- **Einzelspiel weiterspielen:** öffnet die gespeicherten Spiele mit Autosave und bis zu 10 eigenen Speicherplätzen je Konto. Nach fast jeder Aktion speichert das Spiel automatisch. Mit „Speichern“ legst du einen eigenen Platz an. Ohne Konto erscheint zuerst die Anmeldung.
- **Multiplayer-Modus:** öffnet die Multiplayer-Seite. Dort erstellst du einen Raum oder trittst mit einem Raumcode bei. Der Host wählt beim Erstellen den Spielmodus. Auf der veröffentlichten Website läuft der Multiplayer ohne eigenen Server; lokal brauchst du `node server.js`.

Weitere Hinweise:

- **Konten:** Konto anlegen oder mit Benutzername und Code anmelden. Den Code bekommst du einmal angezeigt und er dient als Passwort. Bewahre ihn gut auf. Konten und Spielstände liegen nur im Browser (localStorage). Wenn du die Browserdaten löschst, sind sie weg. Der Multiplayer braucht kein Konto.
- **Kampagne:** Liste der Missionen mit Fortschritt. Eine Mission wird erst frei, wenn die vorige gewonnen wurde.
- **Spielmodus:** Im freien Spiel und im Multiplayer wählst du Schnell, Standard oder Schwer, im freien Spiel zusätzlich Endlos. Der Modus bestimmt Startvorräte und Verbrauch, im Multiplayer auch die Rundenzahl; die Kampagne hat feste Werte.
- **Anleitung auf der Startseite:** Der Knopf „Spielanleitung lesen“ zwischen der Sprachauswahl und den drei Spieloptionen öffnet die Anleitung in der gewählten Sprache, ohne ein Spiel zu starten.
- **Anleitung im Spiel:** Der Knopf „Anleitung“ oben im Header öffnet die Spielanleitung in der gewählten Sprache, ohne das Spiel zu verlassen. Schließen mit „Schließen“, `Esc` oder einem Klick daneben.
- **Sprache:** Die Startseite zeigt 44 Sprachknöpfe; bei Arabisch und Hebräisch läuft die Oberfläche von rechts nach links. Im Spiel wechselst du die Sprache oben rechts. Mit „Zurück“ kommst du von jedem Unterfenster zur Startseite.

## 3. Die Planeten

Jeder Planet hat ein eigenes Gelände, eigene Vorkommen und einen eigenen Wasserweg.

| Planet | Atmosphäre | Wasser | Tiere | Besonderheiten |
| --- | --- | --- | --- | --- |
| Kepler-442 b | dünn, mit Sauerstoff | Eis | ja | Windräder laufen, Zaun nötig, ausgewogene Vorkommen |
| Gaia-7 | atembar | Teiche | ja | Teichpumpen auf Teichfeldern, etwas reichere Vorkommen, weniger Krater |
| Erebus-9 | dicht, ohne Sauerstoff | Tiefbrunnen | nein | Tiefbrunnenpumpen, viele Krater, reiche Erzvorkommen, kein Zaun nötig |
| Nyx-4 | keine | Eis | nein | Windräder gesperrt, Strom kommt nur aus der Basis und Solaranlagen, reiche Siliziumvorkommen, kein Zaun nötig |

Geländearten: **Fels**, **Geröll**, **Sand**, **Krater** und auf Gaia-7 **Teich**. Krater sind immer gesperrt. Vorkommen sind **Erz**, **Silizium** und **Eis** (nur auf Eisplaneten). Jedes Vorkommen kann nur einmal bebaut werden; die Zahl der Vorkommen auf der Karte ist begrenzt.

## 4. Steuerung

- **Maus oder Finger:** In der Bauleiste eine Kategorie wählen, dann eine Baukarte anklicken, dann ein Feld auf der Karte anklicken. Ein Klick auf ein bestehendes Gebäude öffnet die Gebäudeinfo.
- **Abbrechen:** `Esc` oder erneuter Klick auf dieselbe Baukarte.
- **Tastenkürzel:** `1` bis `6` wählen die Baukarten der geöffneten Kategorie. `N` startet die nächste Runde.
- **Karte per Tastatur:** Mit `Tab` die Karte fokussieren, mit den Pfeiltasten den Cursor bewegen, mit `Eingabe` oder `Leertaste` auf dem Feld bauen oder auswählen. Mit `M` oder dem Knopf „Zur Karte“ springst du von überall zurück zur Karte.
- **Screenreader und Fokus:** Mit `Tab` erreichst du alle Knöpfe, Felder und die Karte; der erste Fokus ist „Zum Hauptinhalt springen“. Sichtbare Fokusrahmen zeigen die aktuelle Position. Fortschrittsbalken, Statusmeldungen und das Feld unter dem Karten-Cursor sind für Screenreader ausgezeichnet. Beim Fokus auf die Karte und bei jeder Cursor-Bewegung wird das Feld über eine eigene Ansage vorgelesen. Planet und Baukategorien lassen sich mit den Pfeiltasten wechseln.
- **Mobil:** Auf schmalen Bildschirmen steht die Bauleiste direkt unter der Karte; Bilanz und Seitenleiste folgen darunter. Schriften und Schaltflächen sind größer für bessere Lesbarkeit und Bedienung mit dem Finger. Im Tutorial (Mission Landung) steht der Tutorial-Assistent auf schmalen Bildschirmen direkt unter der Karte zwischen Karte und Baumenü; auf großen Bildschirmen bleibt er in der Seitenleiste.
- Die Tastenkürzel wirken nur im laufenden Spiel und nicht, während du in einem Eingabefeld tippst.
- **Kartenzoom und Karte verschieben:** Die Karte ist 22 × 18 Felder groß; bei 100 % siehst du 16 × 12 Felder und musst über die Karte wandern. Mit dem Mausrad, einer Zwei-Finger-Geste oder den Tasten `+` und `−` zoomst du in die Karte hinein und wieder heraus (bis 300 %). Mit gedrückter linker, rechter oder mittlerer Maustaste (oder einem Finger) verschiebst du den Ausschnitt, auch bei 100 %. Die transparenten Pfeilknöpfe oben, unten, links und rechts am Kartenrand verschieben die Karte um je ein Feld. Die Knöpfe unten rechts zeigen den Zoom und setzen ihn mit einem Klick auf 100 % zurück (Taste `0`).

## 5. Ablauf einer Runde

Eine Runde läuft in fester Reihenfolge ab, sobald du „Nächste Runde“ drückst oder `N` tippst:

1. Gebäude produzieren und verbrauchen Rohstoffe, Energie und Wasser.
2. Nahrung und Sauerstoff werden verbraucht; Mangel senkt Zufriedenheit und Gesundheit. Medizin wird nur bei Infektionen verbraucht.
3. Ereignisse können eintreten (Tierangriffe, Infektionen, Glücksfälle, Zwischenfälle und Pandemien).
4. Alter und Geburten: Erwachsene altern und sterben an Altersschwäche; Kinder werden nach 3 Runden erwachsen und gründen dann Familien. Geburten laufen auch bei vollem Wohnraum weiter.
5. Wartung: Jedes Gebäude bezahlt alle zwei Runden 1 Metall – versetzt, also die eine Hälfte in dieser Runde und die andere in der nächsten. Fehlt Metall, verschleißt das Gebäude und wird bei 0 % zur Ruine.
6. Die Runde steigt um eins.

Die **Prognose** und das **Gleichgewicht** rechts zeigen vor der Runde, was passieren wird. Die Hinweiszeile unter der Karte erklärt Fehler und Folgen.

## 6. Rohstoffe und Anzeigen

**Spielmodi (freies Spiel und Multiplayer):** Der Modus skaliert die Startvorräte und den Verbrauch pro Person. Die Rundenzahl gilt nur im Multiplayer; im freien Spiel gibt es kein Rundenlimit. Die Kampagne nutzt feste Werte.

| Modus | Runden (Multiplayer) | Startvorräte | Verbrauch pro Person |
| --- | --- | --- | --- |
| Schnell | 8 | ×1,5 (270 O₂, 390 Nahrung, 360 Wasser, 120 Energie, 90 Metall, 12 Halbleiter) | ×1,0 |
| Standard | 16 | ×1,0 (180 O₂, 260 Nahrung, 240 Wasser, 80 Energie, 60 Metall, 8 Halbleiter) | ×0,6 |
| Schwer | 24 | ×0,8 (144 O₂, 208 Nahrung, 192 Wasser, 64 Energie, 48 Metall, 6 Halbleiter) | ×0,6 |
| Endlos (nur Einzelspieler) | – | ×1,0 (wie Standard) | ×0,6, je Stufe +6 % |

Der Faktor auf die Startvorräte gilt auch für Medizin, Erz, Silizium und Eis (Standard: 4 / 2 / 2 / 2). Der Verbrauch pro Person gilt für Nahrung, Wasser und Sauerstoff und wird aufgerundet; Gebäudeunterhalt und der Verbrauch von Wohnhabitäten bleiben unverändert. In der Kampagne gilt ×1,0.

**Endlos-Modus (nur freies Spiel im Einzelspieler):** Es gibt kein Rundenlimit. Alle 8 abgeschlossenen Runden steigt die Stufe, höchstens bis Stufe 11. Je Stufe werden Zwischenfälle, Tierangriffe, Infektionen und Pandemien um 12 % wahrscheinlicher, der Verbrauch pro Person steigt um 6 %, Tierangriffe werden stärker und ab Stufe 3 kosten Zwischenfälle mehr als einen Bewohner (höchstens 4). Die Gefahrenleiste zeigt die aktuelle Stufe und die Prognose bis zur nächsten Stufe. Im Multiplayer bleibt die feste Rundenzahl.

- **O₂ (Sauerstoff):** Jeder Bewohner atmet 1 O₂ pro Runde (mal Modusfaktor), jedes Wohnhabitat braucht zusätzlich 1 O₂. Fällt der Vorrat auf 0, stirbt ein Bewohner.
- **Nahrung:** Erwachsene essen 2, Kinder 1 Nahrung pro Runde (mal Modusfaktor). Mangel senkt Zufriedenheit und Gesundheit.
- **Wasser:** Erwachsene brauchen 2, Kinder 1 Wasser pro Runde (mal Modusfaktor). Wasser erreicht nur Bewohner in der Basis und in angeschlossenen Wohnhabitäten. Jedes Wohnhabitat braucht 1 Wasser, Gewächshäuser und Kliniken verbrauchen ebenfalls Wasser. Reicht das Wasser nicht, werden zuerst Menschen, dann Wohnungen, dann Gewächshäuser und Kliniken versorgt.
- **Energie:** Die Basis liefert 20 Energie pro Runde. Bei Energiemangel arbeiten Anlagen mit halber Kraft. Nach einem Kometeneinschlag verdunkelt Staub für 3 Runden den Himmel: Solaranlagen liefern dann keinen Strom, nur Windräder und Wohnhabitate versorgen die Kolonie (auf Planeten ohne Atmosphäre nur Basis und Wohnhabitate).
- **Medizin und Gesundheit:** Die Klinik stellt Medizin her und hebt die Gesundheit. Medizin schützt bei Infektionen.
- **Erz, Silizium, Eis:** Werden in Minen und im Eisextraktor gefördert und in Schmelze, Halbleiterwerk und Wasserwerk verarbeitet.
- **Metall und Halbleiter:** Baumaterial für fast alle Gebäude und für Reparaturen.
- **Abwasser und Müll:** Abwasser entsteht durch Menschen und Wohnungen, Müll durch Menschen und laufende Anlagen. Zu viel Abwasser erhöht das Infektionsrisiko, zu viel Müll senkt die Hygiene.

## 7. Gebäude

Gebäude musst du dir freispielen: Am Anfang ist nur das Sauerstoff-Habitat frei (dazu Anschlussfelder und die Basis). Sobald du ein Gebäude gebaut hast, werden die nächsten frei; eine Ruine hebt die Freischaltung nicht auf. Sauerstoff-Habitat → Wohnhabitat, Gewächshaus, Sicherheitszaun, Solaranlage, Wasserwerk, Eisextraktor/Tiefbrunnenpumpe/Teichpumpe; Solaranlage → Windrad; Wohnhabitat → Erzmine; Erzmine → Siliziumbruch, Schmelze; Siliziumbruch + Schmelze → Halbleiterwerk; Wohnhabitat + Gewächshaus → Klinik & Labor; Wasserwerk + Wohnhabitat → Kläranlage; Gewächshaus + Wasserwerk → Recycling-Station; Halbleiterwerk + Klinik & Labor → Forschungslabor.

**Forschungsbaum:** Forschungslabore liefern Forschungspunkte (3 pro Runde mit Strom, 1 ohne). Die Punkte bleiben erhalten, bis du sie im Bereich „Forschungsbaum“ in der Seitenleiste ausgibst. Es gibt vier Zweige mit je zwei Stufen; die zweite Stufe setzt die erste voraus. Energie: Solaranlagen liefern 25 % mehr Energie; Energienetz bringt Windrädern und Wohnhabitaten 25 % mehr Energie. Gesundheit: Impfstoff macht Pandemien halb so wahrscheinlich, 1 Runde kürzer und kostet 1 Todesfall weniger (mindestens 1); Kliniknetz bringt Kliniken 50 % mehr Medizin und je +1 Gesundheit. Erträge: Bohrgeräte bringen Erzminen, Siliziumbrüchen und Eisextraktoren 25 % mehr; Gewächshaustechnik bringt Gewächshäusern 25 % mehr Nahrung und Recycling-Stationen 50 % mehr Metall. Bau: Isolierung senkt den Verbrauch von Nahrung, Wasser und Sauerstoff um 20 %; Wartungsroboter halbieren den Verschleiß durch unbezahlte Wartung. Die Prognose zeigt die Wirkung sofort. Im Multiplayer prüft der Server jeden Kauf.

Alle Gebäude brauchen eine Verbindung zur Basis, außer die Basis selbst. Gebäude direkt neben der Basis oder neben einem angeschlossenen Gebäude sind automatisch verbunden. Für Lücken verlegst du **Anschlussfelder** (2 Metall). Ein Anschlussfeld trägt Weg, Stromkabel und Wasserrohr gemeinsam. Gebäude reichen den Anschluss weiter. Gebäude werden nie abgerissen; bei 0 % Zustand sind sie Ruinen und können repariert werden.

Werte gelten pro Runde. „Mangel“ bedeutet Energiemangel (halbe Kraft).

| Gebäude | Kosten | Arbeiter | Wirkung | Verbrauch | Gelände |
| --- | --- | --- | --- | --- | --- |
| Wohnhabitat | 6 Metall, 1 Halbleiter | 0 | +15 Energie, +10 Wohnraum, +2 Zufriedenheit | 1 O₂, 1 Wasser | Fels, Geröll |
| Sauerstoff-Habitat | 6 Metall, 2 Halbleiter | 2 | +40 O₂ (Mangel: +20) | 6 Energie | Fels |
| Gewächshaus | 5 Metall, 1 Halbleiter | 2 | +40 Nahrung, +3 O₂ (Mangel: +20, +0) | 10 Wasser, 6 Energie | Geröll, Sand |
| Klinik & Labor | 8 Metall, 2 Halbleiter | 2 | +2 Medizin, +3 Gesundheit (Mangel: +0) | 4 Wasser, 4 Energie | Fels, Geröll |
| Solaranlage | 4 Metall, 2 Halbleiter | 1 | +25 Energie | – | Sand, Geröll |
| Windrad | 5 Metall, 1 Halbleiter | 1 | +20 Energie (nur mit Atmosphäre) | – | Fels, Geröll |
| Erzmine | 6 Metall | 2 | +8 Erz (Mangel: +4) | 6 Energie | Fels, Geröll mit Erz |
| Siliziumbruch | 6 Metall | 2 | +3 Silizium (Mangel: +2) | 6 Energie | Sand, Geröll mit Silizium |
| Eisextraktor | 5 Metall | 2 | +4 Eis (Mangel: +2) | 6 Energie | Fels, Geröll mit Eis |
| Schmelze | 6 Metall | 2 | bis 5 Durchläufe: 4 Erz → 6 Metall (Mangel: 2 Erz → 3 Metall) | 6 Energie | Fels, Geröll |
| Halbleiterwerk | 8 Metall | 2 | bis 5 Durchläufe: 4 Silizium → 1 Halbleiter | 6 Energie | Fels, Geröll |
| Wasserwerk | 6 Metall, 1 Halbleiter | 2 | bis 5 Durchläufe: +20 Wasser je Durchlauf (Mangel: +10); Eis: 2 Eis je Durchlauf; flüssige Planeten: 1 Durchlauf je Pumpe | 6 Energie | Fels, Geröll |
| Tiefbrunnenpumpe | 5 Metall | 2 | liefert 1 Durchlauf Rohwasser für ein Wasserwerk | 6 Energie | Fels, Geröll, Sand (Erebus-9) |
| Teichpumpe | 5 Metall | 2 | liefert 1 Durchlauf Rohwasser für ein Wasserwerk | 6 Energie | nur Teichfeld (Gaia-7) |
| Kläranlage | 8 Metall, 1 Halbleiter | 2 | reinigt 120 Abwasser → 80 Wasser (Mangel: 60 → 40) | 6 Energie | Fels |
| Recycling-Station | 8 Metall, 1 Halbleiter | 2 | reinigt 60 Müll → 2 Metall (Mangel: 30 Müll → 0 Metall) | 6 Energie | Fels, Geröll |
| Anschluss | 2 Metall | 0 | Weg, Kabel und Rohr auf einem Feld | – | kein Krater, kein Teich |
| Sicherheitszaun | 4 Metall | 0 | schließt die Kolonie mit Zaunfeldern, Gebäuden und Feldrand | – | freies Feld (kein Krater, kein Teich) oder Gebäude (auch auf einem Teich) |

Wartung: Jedes betriebsbereite Gebäude bezahlt alle zwei Runden 1 Metall. Ohne Metall steigt der Verschleiß. Reparatur kostet 1 Metall je angefangene 20 % fehlendem Zustand, höchstens 5 Metall.

### Zaunregeln

- Zaunfelder schließen sich an benachbarte Zaunfelder und an Gebäude an.
- Ein Zaun auf einem Gebäude und ein Gebäude auf einem Zaunfeld sind erlaubt. Beides zählt als Mauer.
- Ein Zaun, der am Feldrand endet, ist dort geschlossen.
- Die Kolonie ist sicher, wenn Basis und alle Gebäude innerhalb eines geschlossenen Bereichs liegen und es noch freies Land außerhalb gibt. Ein einzelner Zaun an einer Ecke schließt nichts ab.
- Auf Planeten ohne Tiere (Erebus-9, Nyx-4) wird kein Zaun gebraucht.

## 8. Bevölkerung und Arbeitskräfte

- **Wohnraum:** Die Basis bietet 50 Wohnplätze, jedes Wohnhabitat +10. Die Anzeige zeigt Belegung und Hygiene. 80–100 % der versorgten Kapazität gelten als optimal und bringen Zufriedenheit. Darüber ist Überbelegung und senkt Zufriedenheit, Gesundheit und Hygiene.
- **Wasser und Wohnraum:** Ein nicht angeschlossenes Wohnhabitat zählt nicht als versorgt. Der Wasserbedarf der Bewohner richtet sich nach den versorgten Personen.
- **Kinder, Alter und Geburten:** Erwachsene altern jede Runde um 1 und sterben nach 30 Runden an Altersschwäche (die Startbevölkerung ist gleichmäßig über diese Spanne verteilt). Geburten laufen immer weiter – auch ohne freien Wohnraum; der Wohnraum begrenzt sie nicht. Die Prognose zeigt vor jeder Runde, wie viele Geburten zu erwarten sind und wie viele Erwachsene an Altersschwäche sterben. Kinder werden nach 3 Runden erwachsen. Geburten pausieren nur bei Mangel, Unzufriedenheit unter 50, Gesundheit unter 40 oder während einer Pandemie.
- **Überbelegung:** Geburten ohne neuen Wohnraum führen zu Überbelegung. Das kostet Zufriedenheit, Gesundheit und Hygiene; extreme Überbevölkerung führt in den Gesundheitskollaps. Dagegen helfen neue Wohnhabitate oder eine Politik, die Geburten senkt.
- **Ausgeglichene Sterblichkeit:** Das Ziel ist ein Gleichgewicht aus Geburten und Alterssterbefällen. Familie erhöht die Geburten, Geschlechtertrennung und Geburtenkontrolle senken sie.
- **Arbeitskräfte:** Jedes Gebäude braucht Arbeiter (siehe Tabelle). Reichen die Erwachsenen nicht für alle Arbeitsplätze, arbeiten alle Anlagen anteilig schwächer (Effizienz = Erwachsene ÷ Arbeitsplätze). Die Politik Quarantäne senkt die Leistung aller Anlagen zusätzlich auf 45 %. Die Gebäudeinfo zeigt den tatsächlichen Ertrag und den Prozentwert.
- **Müll und Hygiene:** Menschen und laufende Anlagen erzeugen Müll. Die Recycling-Station reinigt ihn. Über 100 Müll sinkt die Hygiene; bei sehr viel Müll sinkt auch die Gesundheit.

## 9. Politik

Du wählst jederzeit eine Politik. Sie gilt sofort für die nächste Runde.

| Politik | Wirkung |
| --- | --- |
| Ausgewogen | Keine Vor- oder Nachteile |
| Versorgung | +2 Nahrung, +2 Wasser, +1 O₂ pro Runde |
| Ausbau | +25 % Erz, Silizium, Eis, Metall und Halbleiter (aufgerundet) |
| Sicherheit | +2 Gesundheit, Tierangriffe 2 Stufen schwächer, Infektionen brauchen 1 Medizin weniger (mindestens 1) |
| Familie | +50 % Geburtenfortschritt, +1 Zufriedenheit pro Runde |
| Geschlechtertrennung | −50 % Geburtenfortschritt, −2 Zufriedenheit pro Runde (Gegenpunkt zu Familie) |
| Geburtenkontrolle | −75 % Geburtenfortschritt, −3 Zufriedenheit pro Runde (politisches Mittel gegen Überbevölkerung) |
| Quarantäne | −55 % Produktion (alle Anlagen laufen mit 45 % Leistung), −4 Zufriedenheit pro Runde; bremst Pandemien und verkürzt Ausbrüche |

## 10. Ereignisse

Auf Planeten mit Tieren können Tiere angreifen. Ein geschlossener Zaun hält sie fern. Infektionen kosten Medizin und Gesundheit; Kliniken und Hygiene helfen. Die Missionen haben feste Ereignisse in bestimmten Runden; die Prognose zeigt, was in der aktuellen Runde droht.

Kleine Geschichten können die Kolonie jederzeit treffen: ein Arbeitsunfall, ein gefährliches Spiel, ein Mörder, ein explodierendes Gebäude oder ein Sauerstoffleck. Manche kosten Bewohner das Leben. Die Politik Sicherheit senkt das Risiko und die Wachen fangen einen Mörder. Eine Pandemie bricht ohne Impfstoff aus und dauert mehrere Runden. Ohne Isolation fordert sie jede Runde Tote. Die Politik Quarantäne bremst die Ausbreitung, verkürzt den Ausbruch und senkt die Todesfälle auf einen Bruchteil – aber alle Anlagen arbeiten dann nur mit 45 % Leistung (−55 % Produktivität) und die Zufriedenheit sinkt um 4 pro Runde. Während einer Pandemie pausieren Geburten.

Ein Kometeneinschlag verdunkelt den Himmel für 3 Runden: Solaranlagen liefern keinen Strom, nur Windräder und Wohnhabitate versorgen die Kolonie noch (auf Planeten ohne Atmosphäre nur Basis und Wohnhabitate). Ein Erdbeben beschädigt viele Gebäude auf einmal; manche werden zu Ruinen und müssen repariert werden. Die Politik Sicherheit senkt das Risiko für beides.

Glücksfälle sind positive Ereignisse als Gegenstück zu den Zwischenfällen. Es gibt höchstens einen Glücksfall pro Runde, und nie in derselben Runde wie ein Zwischenfall, ein Tierangriff, eine Infektion oder eine Pandemie. Ein Frachter von der Erde bringt Nahrung, Wasser und Süßigkeiten – die Zufriedenheit steigt. Ein Ernte-Segen bringt mehr Nahrung. Ein Meteorschauer liefert Metall und Halbleiter. Ein Heiratsboom hebt die Zufriedenheit und den Geburtenfortschritt. Ein spontanes Fest steigert die Zufriedenheit und kostet etwas Nahrung. Ein Genesungstrupp von der Erde bringt Medikamente und verbessert die Gesundheit. Die Gefahrenlage zeigt die Chance als eigenen Eintrag „Glücksfall“; im Tutorial gibt es keine Glücksfälle.

## 11. Multiplayer

1. Öffne die veröffentlichte Website <https://exo-manager.freebuff.site>. Dort ist der Multiplayer-Server schon dabei. Lokal startest du ihn mit `node server.js` und öffnest das Spiel über die Serveradresse (z. B. `http://localhost:3000`).
2. Auf der Startseite unter „Multiplayer“ Namen eingeben, Planet, Spielerzahl (2–4) und Spielmodus wählen und „Raum anlegen“ drücken. Du bekommst einen 5-stelligen Raumcode.
3. Die anderen Spieler treten mit dem Raumcode bei.
4. Der Host startet das Spiel.

Regeln im Multiplayer:

- Alle spielen auf demselben Planeten. Jedes Feld und jedes Vorkommen kann nur ein Spieler nutzen. Vorkommen haben einen gemeinsamen Vorrat und werden von allen Spielern zusammen abgebaut.
- Jeder Spieler hat eine eigene Basis und einen eigenen Spielstand. Jeder baut in seinem eigenen Bereich; der Server prüft jede Aktion.
- **Handel:** Biete Rohstoffe an oder nimm ein Angebot an. Faire Tauschgeschäfte geben beiden Seiten +3 Zufriedenheit; einseitige Angebote kosten den Absender 5 Zufriedenheit. Pro Spieler sind bis zu 5 offene Angebote möglich.
- **Anfragen und Gegenangebote:** Mit „Angebot an“ richtest du ein Angebot an alle oder an einen bestimmten Spieler. Ein Angebot an dich kann angenommen oder mit „Gegenangebot“ beantwortet werden (Ressourcen getauscht, Empfänger ist der Absender). Nur der Empfänger kann ein gezieltes Angebot annehmen.
- **Gemeinsame Forschung:** Jede aktive Kolonie erhöht das Ziel um 3 Halbleiter (mindestens 2). Mit „1 Halbleiter beitragen“ zahlst du ein. Ist das Ziel erreicht, bekommen alle Beitragenden +4 Zufriedenheit; danach beginnt ein neues Ziel.
- **Runden:** Bist du fertig, drückst du „Bereit für die nächste Runde“. Die Runde beginnt, sobald alle bereit sind. Wer länger als 15 Sekunden kein Lebenszeichen sendet (z. B. weil der Browser geschlossen ist), gilt als bereit und blockiert die Runde nicht. Sind alle Spieler abwesend, läuft keine Runde weiter.
- Die Rundenzahl kommt aus dem Spielmodus: Schnell 8, Standard 16, Schwer 24. Nach der letzten Runde werden die Kolonien gemeinsam bewertet; es gibt keinen einzelnen Sieger.
- Kein Konto nötig: Der Multiplayer merkt sich deinen Platz im Browser. Nach einem Neuladen (F5) kehrst du automatisch in denselben Raum und auf deinen Platz zurück, solange das Spiel läuft.
- **Sitzungslink:** In der Lobby und im laufenden Spiel kopierst du mit „Sitzungslink kopieren“ einen Link, der Raumcode und deinen persönlichen Zugang enthält. Öffne ihn im selben oder in einem anderen Browser (z. B. anderer Tab oder anderes Gerät), um als derselbe Spieler weiterzuspielen. Der Zugang steht im URL-Fragment nach dem `#` und wird nicht als Teil der Adresse an den Server geschickt; das Spiel sendet ihn nur im `Authorization`-Header oder im Anfrage-Body. Teile den Link nicht mit anderen Spielern, sonst übernehmen sie deinen Platz.

- **Mods:** Alle Spieler brauchen dieselben Mod-Dateien. Passen die Daten nicht überein, lehnt der Server das Erstellen oder Beitreten eines Raums ab.

## 12. Speichern und Konten

- Das Spiel speichert automatisch nach jeder Aktion im Browser.
- Mit „Speichern“ legst du zusätzlich einen eigenen Spielstand an (bis zu 10 Stück).
- Mit „Spielstände exportieren (JSON)“ lädst du eine Sicherungsdatei mit deinen Spielständen, Autosave und Profilfortschritt herunter. „Spielstände importieren (JSON)“ liest eine solche Datei wieder ein; vorhandene Spielstände bleiben, gleiche Stände werden nicht doppelt übernommen.
- Konten sind lokal an den Browser gebunden: Benutzername und 8-stelliger Code (Format `XXXX-XXXX`). Der Code wird als Passwort behandelt und nur einmal angezeigt.
- Die Multiplayer-Räume und -Spielstände liegen auf dem Server (lokal im Ordner `data/`, auf der Website in der D1-Datenbank); im Browser werden nur dein Platz und deine Sitzung gemerkt.
- Das Spiel lässt sich im Browser als App installieren (PWA) und dann auch ohne Internet im Einzelspieler nutzen; Multiplayer braucht Internet.

## 13. Tipps für den Start

1. Baue zuerst ein Wohnhabitat für mehr Wohnraum und Zufriedenheit.
2. Sorge für Strom (Solaranlage oder Windrad) und eine Wasserquelle mit Wasserwerk.
3. Baue ein Gewächshaus für Nahrung und ein Sauerstoff-Habitat, bevor die Vorräte knapp werden.
4. Verbinde Gebäude in einer Kette oder setze sie direkt nebeneinander.
5. Halte Metall für Wartung und Reparaturen zurück.
6. Baue auf Planeten mit Tieren einen geschlossenen Zaun um Basis und alle Gebäude, bevor die ersten Tierangriffe kommen.
7. Prüfe vor jeder Runde die Prognose und die Hinweiszeile.
8. Halte Vorräte für eine Pandemie bereit: Quarantäne bremst die Seuche, kostet aber viel Produktion. Die Politik Sicherheit senkt das Risiko von Zwischenfällen.
9. Baue auf Planeten mit Atmosphäre Windräder als Stromreserve: Bei Kometenstaub sind Solaranlagen für 3 Runden still. Halte Metall für Reparaturen nach einem Erdbeben zurück.

## 14. Technischer Aufbau (für Entwickler)

- `js/logic.js` enthält Regeln und Berechnungen und läuft auch in Node (für Server und Tests).
- `js/render.js` zeichnet die Karte. Langsame Animationen laufen über einen Timer statt über jeden Frame.
- `js/main.js` verbindet Oberfläche, Eingabe, Spielstand und Multiplayer.
- `server.js` nutzt nur Node-Bordmittel (`http`, `fs`, `path`, `crypto`, `zlib`) und liefert Sicherheits-Header inklusive Content-Security-Policy. Er ist für lokales Spielen und Tests gedacht.
- `worker.js` bringt dasselbe Spiel und dieselbe Multiplayer-API auf Freebuff Sites (Cloudflare Worker). Räume liegen dort in der D1-Datenbank `DB`.
- Multiplayer-Endpunkte: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Nachrichten für Live-Aktualisierung laufen über Server-Sent Events (Stream), das Token geht im `Authorization`-Header mit.
- Speicherort der lokalen Multiplayer-Daten: `data/multiplayer.json` (änderbar über `EXO_DATA_DIR`).
- `scripts/build.js` bündelt die Skripte aus `js/` ohne Abhängigkeiten zu `js/app.bundle.js` und entfernt dabei Kommentare, Einrückung und Leerzeilen; Zeichenketten, Template-Strings, reguläre Ausdrücke und Zeilenumbrüche bleiben unverändert. Die Sprachpakete in `js/lang/` werden nicht mitgebündelt, sondern beim Start und beim Sprachwechsel einzeln nachgeladen. Nach jeder Änderung an Skripten oder Texten `node scripts/build.js` ausführen.
- Die Anleitung im Spiel und der Startseiten-Knopf „Spielanleitung lesen“ (zwischen Sprachauswahl und Spieloptionen) laden die Markdown-Dateien aus `docs/` (auf der Website unter `/docs/`); ein kleiner Renderer in `js/main.js` wandelt sie in sicheres HTML um.
- **Mods (nur Daten, kein Code):** JSON-Dateien in `mods/` ändern Werte bestehender Gebäude, ändern bestehende Planeten und fügen neue Planeten und Ereigniskarten hinzu; Beispiele liegen bei. `node scripts/build.js` schreibt die Dateien als Daten nach `js/mods-data.js` (für Browser und Worker), `server.js` liest `mods/*.json` direkt (`EXO_MODS_DIR` änderbar). Ungültige Dateien werden mit Dateiname und Meldung abgelehnt und auf der Startseite angezeigt; das Spiel läuft weiter. Im Multiplayer vergleicht der Server die Kennung der Mod-Daten. Texte aus Mods sind nicht übersetzt; erlaubte Felder und Grenzen stehen in `README.md`.
- Versionierung: `VERSION`, `CHANGELOG.md` und Git-Tags `vMAJOR.MINOR.PATCH` (siehe README).

## 15. Lizenz

Exo-Manager – Copyright © 2026 Digiseb. Freie Software unter der GNU General Public License, Version 3 (`GPL-3.0-only`). Siehe [`LICENSE`](../LICENSE).

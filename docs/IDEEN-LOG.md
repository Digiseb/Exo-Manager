# Exo-Manager – Ideen-Log

Dieses Log sammelt Ideen, die noch **nicht** auf der Roadmap stehen. Es ist
kein Auftrag. Solange eine Idee nicht als Punkt im `BACKLOG.md` steht und vom
Auftraggeber abgestimmt ist, wird dazu nichts umgesetzt, nichts geändert und
nichts gebaut.

Wann wir hierher schauen: wenn im Backlog oder in einem Auftrag eine neue
Idee auftaucht, die ähnlich ist oder zusammenpasst. Dann prüfen wir, ob die
alte Idee weiterhilft, ergänzt oder mitgedacht werden sollte.

Neue Einträge kommen unten dazu, mit Datum. Erledigte oder abgelehnte Ideen
bekommen einen kurzen Vermerk und bleiben stehen.

---

## I-1: Fediverse-Konto als zusätzliche Anmeldeoption (SSO) – 2026-12-28

**Status:** Nur Idee. Nicht auf der Roadmap. Nichts umgesetzt.

**Hintergrund:** Das Spiel hat heute nur ein Konto im Browser (Name und Code,
`js/profile.js`). Der Server `server.js` macht bisher nur den Multiplayer
unter `/api/mp/*`. Ein echtes SSO (Anmeldung über einen anderen Dienst)
braucht immer einen Server, der die Rückmeldung des Fediverse-Dienstes
entgegennimmt. Die rein statische Seite allein reicht nicht.

### Möglichkeit 1: Anmeldung mit Mastodon (OAuth 2.0)

Der naheliegende Weg. Mastodon, Pleroma, Akkoma, GoToSocial und teilweise
Pixelfed teilen die Mastodon-Schnittstelle.

Ablauf:
1. Der Spieler gibt seine Instanz ein, z. B. `mastodon.social` oder seine
   eigene.
2. Die Seite fragt die Instanz über die API nach dem Anmelde-Endpunkt und
   registriert sich als App. Mastodon erlaubt das automatisch über
   `POST /api/v1/apps`; eine zentrale Registrierung gibt es nicht.
3. Der Spieler wird zur Instanz weitergeleitet und bestätigt. Wir nutzen
   PKCE (Schutzmaßnahme für öffentliche Apps); Mastodon kann das seit 4.3.
4. Die Instanz schickt einen Code an unseren Server zurück. Der Server
   tauscht ihn gegen ein Zugriffs-Token und fragt `verify_credentials` ab.
   Ergebnis: feste Konto-Kennung und Name.
5. Der Server legt einen eigenen Spielstand/Sitzungscode an und wirft das
   Token weg. Gespeichert wird nur `name@instanz` plus Konto-Kennung.

Berechtigung nur `profile` (nur „wer bist du“), nicht die Beiträge. Token
nicht dauerhaft speichern.

Grenzen:
- Die Kennung ist nur pro Instanz eindeutig, deshalb immer `name@instanz`.
- Wer die Instanz betreibt, kontrolliert das Konto (systembedingt).
- Nicht jeder Fediverse-Dienst spricht die Mastodon-Schnittstelle; Misskey
  und Sharkey nutzen z. B. MiAuth.
- Ein zentrales „Mit Fediverse anmelden“ gibt es nicht.

Aufwand: mittel (Server-Endpunkt für Start und Rückkehr, App-Registrierung
pro Instanz).

### Möglichkeit 2: Profil-Link prüfen (ohne Token)

Der Spieler trägt seine Profil-Adresse ein und setzt in seinem Profil einen
Link auf eine Seite des Spiels. Das Spiel prüft den Link zurück (Muster
`rel="me"`, bekannt von den grünen Häkchen bei Mastodon).

Vorteile: kein Token, keine App-Registrierung, keine Berechtigungen,
funktioniert bei jedem Dienst, der Profil-Links prüft. Ein Server ist nur für
den Abruf nötig.
Nachteile: Der Spieler muss sein Profil bearbeiten; das Verfahren beweist nur
die Kontrolle über das Profil, nicht die Anmeldung im engeren Sinn. Eher eine
Bestätigung.

Aufwand: gering bis mittel.

### Möglichkeit 3: IndieAuth (eigene Domain als Konto)

Der Spieler meldet sich mit seiner eigenen Web-Adresse an. Das Spiel findet
den Anmelde-Endpunkt auf seiner Seite und nutzt ebenfalls OAuth mit PKCE.

Vorteil: offener Standard, passt zu Fediverse-Profilen mit eigener Domain.
Nachteil: nur wenige Spieler haben eine passende Domain und einen
IndieAuth-Endpunkt (Nische).

Aufwand: mittel bis hoch.

### Möglichkeit 4: Fertigen Brücken-Dienst nutzen

„Login with Bridgy“ (angekündigt im Dezember 2026) will Anmeldung mit
Mastodon- oder Pixelfed-Konto für andere Apps anbieten, geplant für Anfang
2027. Das würde die Arbeit pro Instanz abnehmen, ist aber noch nicht
verfügbar und macht von einem dritten Dienst abhängig. Als späterer Zusatz
denkbar.

### Vergleich

| Weg | Aufwand | Dienste | Token nötig | Empfehlung |
| --- | --- | --- | --- | --- |
| Mastodon OAuth | mittel | Mastodon, Pleroma, Akkoma, GoToSocial, teils Pixelfed | ja, kurz | Hauptweg |
| Profil-Link (`rel=me`) | gering–mittel | fast alle | nein | gute Ergänzung |
| IndieAuth | mittel–hoch | eigene Domain | ja, kurz | Nische |
| Login with Bridgy | gering | Mastodon, Pixelfed | über Dritten | ab 2027 prüfen |

### Was in jedem Fall dazugehört

- Server-Endpunkt für Hin- und Rückweg, mit Schutz gegen Missbrauch
  (State-Wert, PKCE, Redirect nur auf die eigene Adresse, Ratenbegrenzung).
- Verknüpfung mit dem bestehenden Konto: lokales Konto (Name/Code) mit dem
  Fediverse-Konto verbinden; Anzeige als `name@instanz`.
- Datenschutz: nur Name und Konto-Kennung speichern, keine Beiträge lesen,
  Token nicht behalten. Die Anmelde-Apps in den Instanzen bleiben widerrufbar.
- Neue Texte für die Anmeldung kommen über i18n in alle 44 Sprachen.

### Möglicher Start, falls die Idee auf die Roadmap kommt

Weg 1 (Mastodon OAuth) als Hauptweg, später Weg 2 als Ergänzung. Vorher ein
Entwurf mit Regeln, Server-Endpunkten und Bildschirmtexten zur Zustimmung.

### Passt zu

- Online-Sync für Spielstände (siehe `BACKLOG.md`, Abschnitt „Später /
  Ideen“): braucht ebenfalls Serverkonten und ein Datenschutzkonzept.
- Konto und Anmeldung im Multiplayer (dort gibt es heute keine Konten).

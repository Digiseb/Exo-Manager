# Exo-Manager als Desktop-App mit Tauri (in Vorbereitung)

Dieser Ordner enthält die Tauri-Hülle für Linux, Windows und macOS. Sie ist
als kleinerer Ersatz für die bisherige Electron-App (`desktop/`) gedacht.
**Stand:** Die Struktur ist fertig, aber noch nicht gebaut und nicht auf den
drei Plattformen geprüft. Deshalb bleiben die Electron-Dateien und
`scripts/build-desktop.js` vorerst bestehen; die Downloads kommen weiter von
dort.

## Was die App macht

- `src-tauri/src/main.rs` startet einen kleinen HTTP-Server nur mit
  Rust-Bordmitteln (`std::net`) auf `127.0.0.1` an einem freien Port.
- Der Server liefert die Spieldateien aus `game/` aus (Index, Skripte,
  Gestaltung, Sprachpakete, Anleitung, Bilder). `sw.js` fehlt absichtlich,
  damit kein alter Cache hängt.
- Danach öffnet die App ein Fenster (1280 × 860, mindestens 760 × 560) auf
  `http://127.0.0.1:<Port>/`. Andere Adressen lässt das Fenster nicht zu.
- Node.js und `server.js` werden nicht mitgeliefert. **Multiplayer ist in der
  Desktop-App nicht verfügbar** (kein Spielserver, `/api/mp/*` antwortet mit
  404). Das ist eine bekannte Lücke gegenüber Electron und offen.

## Voraussetzungen zum Bauen

1. **Rust** ab 1.77 über [rustup](https://rustup.rs) (`cargo`, `rustc`).
2. **Tauri-Befehlszeile:** `cargo install tauri-cli --locked`
   (danach `cargo tauri --version` prüfen).
3. **Systempakete für die WebView:**
   - **Linux (Ubuntu/Debian):**
     `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`
   - **Windows:** WebView2 ist ab Windows 10/11 vorhanden; sonst die
     „WebView2 Runtime“ von Microsoft installieren. Dazu die
     Visual Studio Build Tools mit C++-Workload.
   - **macOS:** Xcode Command Line Tools (`xcode-select --install`);
     WebKit ist im System enthalten.
4. **Netz und Zeit:** Der erste Bau lädt die Rust-Pakete und baut sie; das
   dauert je nach Rechner einige Minuten.

## Bauen

Im Projektordner:

```sh
node scripts/build.js              # Spieldateien bündeln (js/app.bundle.js, js/mods-data.js)
node scripts/build-tauri.js --prepare   # Spieldateien nach src-tauri/game kopieren, Versionen abgleichen, Symbole erzeugen
node scripts/build-tauri.js linux       # oder win, mac; ohne Angabe: die Plattform des Rechners
node scripts/build-tauri.js --check     # nur Voraussetzungen melden (cargo, cargo tauri, Betriebssystem)
```

`node scripts/build-tauri.js` ruft `cargo tauri build` im Ordner
`src-tauri/` auf. Die Pakete landen unter `src-tauri/target/release/bundle/`:

- Linux: AppImage (`bundle/appimage/`)
- Windows: NSIS-Installationsdatei (`bundle/nsis/`)
- macOS: DMG und App (`bundle/dmg/`, `bundle/macos/`)

Ein Ziel für ein anderes Betriebssystem kann nur auf diesem Betriebssystem
gebaut werden (macOS nur auf einem Mac).

## Was noch fehlt (offen)

- Der erste echte Bau auf Linux, Windows und macOS und der Vergleich der
  Dateigrößen mit Electron (EXE 129,7 MB, AppImage 129,6 MB bei v1.29.0).
- Ein Test der fertigen Pakete: Start, Spielen, Speichern, Mods, Anleitung,
  Sprachwechsel, Symbole und Fenstertitel.
- Multiplayer in der Desktop-App (eigener Server oder eingebetteter Server).
- Externe Links (z. B. GitHub, Lizenz) öffnen im Fenster nicht; sie werden
  derzeit nur blockiert.
- Eigene Prüfung der Signierung (Punkt 10 im BACKLOG); unsignierte Pakete
  zeigen unter Windows und macOS die bekannten Warnungen.

## Warum hier nicht gebaut

In der Cloud-Arbeitsumgebung, in der dieser Ordner entstand, fehlen Rust
(`cargo`, `rustc`), Root-Rechte und die apt-Paketlisten; damit fehlen auch
`libwebkit2gtk-4.1-dev` und `libgtk-3-dev`. Ein Bau ist dort nicht möglich.
Details stehen im `BACKLOG.md`, Punkt 9.

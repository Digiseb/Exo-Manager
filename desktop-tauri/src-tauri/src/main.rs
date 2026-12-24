/*
 * Exo-Manager – Desktop-App (Tauri)
 * Copyright (C) 2026 Digiseb · License: GNU GPL v3 (SPDX-License-Identifier: GPL-3.0-only)
 *
 * Startet einen kleinen HTTP-Server nur mit Rust-Bordmitteln auf 127.0.0.1 an
 * einem freien Port, liefert die Spieldateien aus game/ aus und öffnet das
 * Spiel im eigenen Fenster. Node muss auf dem Rechner nicht installiert sein.
 * Multiplayer braucht weiter einen Spielserver und ist in dieser App nicht
 * verfügbar (der Ping wird mit 404 beantwortet, der Knopf bleibt aus).
 */
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::fs;
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::sync::Arc;
use std::thread;
use std::time::Duration;

use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

const INDEX_FILE: &str = "index.html";
const MAX_REQUEST_BYTES: usize = 16 * 1024;

fn content_type(path: &Path) -> &'static str {
    let ext = path
        .extension()
        .and_then(|value| value.to_str())
        .unwrap_or("")
        .to_ascii_lowercase();
    match ext.as_str() {
        "html" => "text/html; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "js" => "text/javascript; charset=utf-8",
        "json" => "application/json; charset=utf-8",
        "webmanifest" => "application/manifest+json; charset=utf-8",
        "md" => "text/markdown; charset=utf-8",
        "svg" => "image/svg+xml",
        "png" => "image/png",
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "ico" => "image/x-icon",
        "woff2" => "font/woff2",
        "txt" => "text/plain; charset=utf-8",
        _ => "application/octet-stream",
    }
}

fn percent_decode(raw: &str) -> Option<String> {
    let bytes = raw.as_bytes();
    let mut out = Vec::with_capacity(bytes.len());
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'%' {
            if i + 2 >= bytes.len() {
                return None;
            }
            let hi = (bytes[i + 1] as char).to_digit(16)?;
            let lo = (bytes[i + 2] as char).to_digit(16)?;
            out.push((hi * 16 + lo) as u8);
            i += 3;
        } else {
            out.push(bytes[i]);
            i += 1;
        }
    }
    String::from_utf8(out).ok()
}

// Bildet eine Anfrage auf eine Datei im Spielordner ab. Nur einfache Pfade ohne
// "..", Laufwerksangaben oder Symlinks nach draußen sind erlaubt.
fn resolve_file(root: &Path, target: &str) -> Option<PathBuf> {
    let decoded = percent_decode(target)?;
    if !decoded.starts_with('/') || decoded.contains('\0') {
        return None;
    }
    let mut path = root.to_path_buf();
    let mut parts = 0;
    for part in decoded.split('/') {
        if part.is_empty() || part == "." {
            continue;
        }
        if part == ".." || part.contains('\\') || part.contains(':') {
            return None;
        }
        path.push(part);
        parts += 1;
    }
    if parts == 0 {
        path.push(INDEX_FILE);
    }
    if !fs::metadata(&path).ok()?.is_file() {
        return None;
    }
    let root_canon = fs::canonicalize(root).ok()?;
    let file_canon = fs::canonicalize(&path).ok()?;
    if !file_canon.starts_with(&root_canon) {
        return None;
    }
    Some(file_canon)
}

fn send(stream: &mut TcpStream, status: &str, mime: &str, body: &[u8], head_only: bool) {
    let header = format!(
        "HTTP/1.1 {}\r\nContent-Type: {}\r\nContent-Length: {}\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\nConnection: close\r\n\r\n",
        status,
        mime,
        body.len()
    );
    let _ = stream.write_all(header.as_bytes());
    if !head_only {
        let _ = stream.write_all(body);
    }
    let _ = stream.flush();
}

fn handle_client(mut stream: TcpStream, root: Arc<PathBuf>) {
    let mut buf = [0u8; MAX_REQUEST_BYTES];
    let read = match stream.read(&mut buf) {
        Ok(n) => n,
        Err(_) => return,
    };
    if read == 0 {
        return;
    }
    let text = String::from_utf8_lossy(&buf[..read]);
    let line = text.lines().next().unwrap_or("");
    let mut words = line.split_whitespace();
    let method = words.next().unwrap_or("");
    let target = words.next().unwrap_or("");
    if method != "GET" && method != "HEAD" {
        send(&mut stream, "405 Method Not Allowed", "text/plain; charset=utf-8", b"Method not allowed", false);
        return;
    }
    let head_only = method == "HEAD";
    let path_only = target.split(|c| c == '?' || c == '#').next().unwrap_or("");
    // Multiplayer gibt es in der Desktop-App nicht: klare Absage statt Fehler.
    if path_only.starts_with("/api/mp/") {
        send(&mut stream, "404 Not Found", "application/json; charset=utf-8", b"{\"ok\":false,\"error\":\"offline\"}", head_only);
        return;
    }
    match resolve_file(&root, path_only) {
        Some(file) => match fs::read(&file) {
            Ok(body) => send(&mut stream, "200 OK", content_type(&file), &body, head_only),
            Err(_) => send(&mut stream, "500 Internal Server Error", "text/plain; charset=utf-8", b"Could not read file", head_only),
        },
        None => send(&mut stream, "404 Not Found", "text/plain; charset=utf-8", b"Not found", head_only),
    }
}

fn start_game_server(root: PathBuf) -> std::io::Result<u16> {
    let listener = TcpListener::bind(("127.0.0.1", 0))?;
    let port = listener.local_addr()?.port();
    let root = Arc::new(root);
    thread::spawn(move || {
        for stream in listener.incoming() {
            match stream {
                Ok(stream) => {
                    let root = Arc::clone(&root);
                    thread::spawn(move || {
                        let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
                        let _ = stream.set_write_timeout(Some(Duration::from_secs(5)));
                        handle_client(stream, root);
                    });
                }
                Err(_) => thread::sleep(Duration::from_millis(50)),
            }
        }
    });
    Ok(port)
}

// Sucht die Spieldateien: im Paket unter resources/game, beim Entwickeln im
// Ordner src-tauri/game (von scripts/build-tauri.js dorthin kopiert).
fn resolve_game_dir(app: &tauri::App) -> Result<PathBuf, String> {
    let mut candidates: Vec<PathBuf> = Vec::new();
    if let Ok(dir) = app.path().resource_dir() {
        candidates.push(dir.join("game"));
        candidates.push(dir.join("_up_").join("game"));
    }
    #[cfg(debug_assertions)]
    {
        candidates.push(PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("game"));
    }
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            candidates.push(dir.join("game"));
            candidates.push(dir.join("resources").join("game"));
        }
    }
    for candidate in &candidates {
        if candidate.join(INDEX_FILE).is_file() {
            return Ok(candidate.clone());
        }
    }
    let tried: Vec<String> = candidates
        .iter()
        .map(|path| path.display().to_string())
        .collect();
    Err(format!(
        "Spiel-Dateien nicht gefunden (game/{}). Gesucht in: {}. Bitte zuerst \"node scripts/build-tauri.js --prepare\" ausführen.",
        INDEX_FILE,
        tried.join(", ")
    ))
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let root = resolve_game_dir(app).map_err(|message| {
                std::io::Error::new(std::io::ErrorKind::NotFound, message)
            })?;
            let port = start_game_server(root)?;
            let origin = format!("http://127.0.0.1:{}/", port);
            let allowed = origin.clone();
            let url = WebviewUrl::External(origin.parse().map_err(|_| {
                std::io::Error::new(std::io::ErrorKind::InvalidInput, "Ungültige Adresse für das Spiel")
            })?);
            WebviewWindowBuilder::new(app, "main", url)
                .title("Exo-Manager")
                .inner_size(1280.0, 860.0)
                .min_inner_size(760.0, 560.0)
                .on_navigation(move |target| target.as_str().starts_with(&allowed))
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("Fehler beim Start von Exo-Manager");
}

# Toast Jump

Geschicklichkeitsspiel: Schleudere deinen Toast durch die Küche nach oben. 20 Levels, Shop, Inventar, Spuren, Leaderboard.
Reines HTML, CSS und JavaScript, kein Build-Schritt, keine Abhängigkeiten.

## Projektstruktur

```
toast-jump/
├── index.html              Startdatei
├── css/style.css           Design
├── js/storage.js           Spielstand + Weitermachen nach Neuladen (localStorage)
├── js/leaderboard.js       Bestenliste (lokal, optional mit eigenem Server)
├── js/game.js              Gameplay, Levels, Shop, Menüs
├── assets/crunchie.png     Währungs-Symbol
├── assets/icons/           Favicon, App-Icons (192, 512, Apple)
├── manifest.webmanifest    Installation auf dem Handy-Homescreen
├── sw.js                   Offline-Cache (Service Worker)
└── README.md
```

## Lokal ausprobieren

`index.html` per Doppelklick öffnen funktioniert. Für alle Funktionen (Offline-Modus, Installation) besser über einen kleinen Server:

```
cd toast-jump
python3 -m http.server 8000      # dann http://localhost:8000 öffnen
```

## Veröffentlichen

Der ganze Ordner ist die Website. Einfach hochladen, zum Beispiel bei:

- **Netlify**: app.netlify.com/drop, Ordner `toast-jump` ins Fenster ziehen.
- **GitHub Pages**: Dateien in ein Repository legen, unter Settings, Pages den Branch `main` und den Ordner `/ (root)` auswählen.
- **Cloudflare Pages / Vercel**: Ordner hochladen oder Repository verbinden, Build-Befehl leer lassen, Ausgabeordner `/`.

Die Seite muss über **HTTPS** erreichbar sein (alle genannten Anbieter machen das automatisch).

## Speichern

Alles liegt im `localStorage` des Browsers (pro Domain und Gerät):

| Schlüssel | Inhalt |
|---|---|
| `toastjump.save.v1` | Crunchies, Toasts, Spuren, freigeschaltete Level, Name, Hell/Dark-Modus, Bestzeiten pro Level |
| `toastjump.run.v1` | das laufende Level (Position des Toasts, Zeit, Checkpoint, zerbrochene Teller …) |
| `toastjump.lb.v1` | lokale Bestenliste (Top 25 Zeiten pro Level) |

- Der Spielstand wird automatisch gespeichert (jede Sekunde, beim Wechsel des Tabs und beim Schließen).
- Nach einem Neuladen erscheint „Willkommen zurück!“ mit **Weiter**, und das Level läuft genau dort weiter.
- Zurücksetzen: Browser-Daten der Seite löschen (oder im Entwicklertool `localStorage.clear()`).
- Der Spielstand gilt nur für diese Domain und diesen Browser. Ein Wechsel der Adresse startet bei null.

## Bestenliste

Standardmäßig lokal: Top 25 Zeiten pro Level auf dem eigenen Gerät. Eine gemeinsame Liste für alle Spieler braucht einen Server.
Trage dafür in `js/leaderboard.js` bei `LB_API` die Adresse deines Servers ein. Er muss zwei Dinge anbieten:

- `GET  {LB_API}/top?level=3` liefert `[{"n":"Name","t":53400}, ...]`, schnellste Zeit zuerst, Zeit in Millisekunden.
- `POST {LB_API}/score` nimmt `{"level":3,"n":"Name","t":53400,"p":"spieler-id"}` entgegen.

(Zum Beispiel mit Firebase, Supabase oder einer kleinen eigenen API. Wer das Level nur durch Manipulation schnell schafft, kann im Browser nicht verhindert werden. Prüfe Zeiten serverseitig.)

## Schriften

Die Schriften „Fraunces“ und „Nunito“ kommen von Google Fonts (Link in `index.html`). Ohne Internet nutzt das Spiel automatisch Georgia bzw. die Systemschrift. Für komplett selbst gehostete Schriften die Dateien herunterladen und per `@font-face` in `css/style.css` einbinden.

## Offline und App-Installation

`sw.js` legt alle Dateien im Cache ab, das Spiel läuft danach auch ohne Internet. **Nach jeder Änderung an Dateien** in `sw.js` die Version `V` erhöhen (z. B. `toastjump-v2`), damit Spieler die neue Fassung bekommen.
Auf dem Handy: Browser-Menü, „Zum Home-Bildschirm“ bzw. „App installieren“.

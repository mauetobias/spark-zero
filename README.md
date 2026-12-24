# spark-zero

Website von Spark Zero. Eine Seite ohne Build-Schritt, alles steckt in `index.html` (Schrift, Styles, Skript).

Hauptadresse: sparkze.ro (Dynadot). sparkzero.de (Strato) leitet dorthin weiter. Ein Push auf `main` ist sofort live.

## Aufbau
- Oben die Reise: ein rundes Labyrinth in WebGL. Scrollen oder "Lass es funken" macht das Licht an, danach steigt die Kamera auf und zeigt die Wege hinaus.
- Ohne WebGL oder JavaScript bleibt der Text lesbar. Bei reduzierter Bewegung gibt es feste Bilder statt Kamerafahrt.
- Schrift: Archivo (SIL Open Font License 1.1), auf die nötigen Zeichen verkleinert und eingebettet. Neue Sonderzeichen vorher prüfen.

## Vor dem Veröffentlichen
- `impressum.html` und `datenschutz.html` sind Platzhalter.
- Die Gründer-Challenge ist vorbereitet, aber mit `hidden` ausgeblendet. Es fehlt der Name.

## Check (check.html, fragen.js)
- Drei Formulare: `#nachfolge` (Übergabe-Check), `#gruenden` (Kurz-Check mit 72-Stunden-Aufgabe), `#aufgabe` (Ergebnis abgeben). Auswertung sofort im Browser.
- Abgeschickt wird nur auf sparkze.ro, an `/api/anfrage` der Zentrale. Dort entsteht eine Aufgabe in „Holding-UG“. Überall sonst läuft die Seite als Vorschau.
- `fragen.js` liegt gleich im Repo zentrale (`web/functions/_fragen.js`). Bei Änderungen `V` erhöhen, kopieren und beide veröffentlichen, zuerst die Zentrale.
- Annahme abschalten: in Cloudflare die Variable `ANFRAGE_AUS` auf `1` setzen.

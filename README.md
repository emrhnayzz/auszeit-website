# Aus:Zeit – Cafe · Pizza & More, Rüthen

Website für das Aus:Zeit, Am Markt 3 in Rüthen: Speisekarte mit Bestellzettel, Öffnungszeiten, Feiern und Anfahrt – auf Deutsch und Englisch.

Die Seite ist statisch: HTML, CSS und JavaScript ohne Build-Schritt und ohne Abhängigkeiten.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html` | die Seite; Startseite und Karte sind zwei Ansichten derselben Datei |
| `css/site.css` | Gestaltung |
| `js/menu.js` | Stammdaten (Adresse, Telefon, Öffnungszeiten) und Speisekarte |
| `js/en.js` | englische Texte |
| `js/az.js` | Bausteine: Öffnungsstatus, Preise, Aufbau der Karte |
| `js/food.js` | gezeichnete Gerichte (SVG) |
| `js/site.js` | Seitenlogik: Bühne, Karte, Bestellzettel, Sprache |
| `img/` | Fotos in voller Größe (AVIF, dazu JPEG als Ausweichformat) |
| `img/klein/` | kleine Fassungen für Kacheln, Karten und Handy |
| `video/` | kurze Clips zu den Titelbildern (MP4, ohne Ton) |

## Lokal ansehen

```sh
python3 -m http.server 8000
```

Danach <http://localhost:8000> öffnen.

## Inhalte pflegen

- Gerichte, Zutaten, Preise und Öffnungszeiten stehen in `js/menu.js`. Die Suche auf der Karte findet auch Zutaten.
- Nach welchen Zutaten sich die Karte filtern lässt, steht in der Liste `ZUTAT` in `js/az.js`. Die Filter lesen Name und Zutatenzeile der Gerichte, neue Gerichte sind also von selbst dabei.
- Englische Übersetzungen stehen in `js/en.js`; fehlt ein Eintrag, bleibt der deutsche Text stehen.
- Ein neues Foto braucht drei Dateien gleichen Namens: `img/name.avif`, `img/name.jpg` und `img/klein/name.avif`. Der Name kommt in die Liste `FOTOS` in `js/site.js`.
- Nach jeder Änderung an CSS oder JavaScript die Nummer hinter `?v=` in `index.html` erhöhen. Sonst zeigen Browser noch eine Weile die alte Fassung.

## Bildnachweise

Die Fotos vom Lokal (bei „Über uns“, bei den Feiern und an der Anfahrt) stammen von Aus:Zeit. Alle anderen Fotos stammen von [Unsplash](https://unsplash.com) (Unsplash-Lizenz) und sind teils bearbeitet. Es sind Symbolfotos: Sie zeigen nicht die Gerichte des Hauses. Die Quellen der Titelbilder stehen als Kommentar in `js/site.js`.

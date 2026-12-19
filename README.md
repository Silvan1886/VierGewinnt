# Vier gewinnt

Ein Browserspiel für zwei Personen, entwickelt mit HTML, CSS und JavaScript als Projekt für das Modul WEB an der ZHAW.

Zwei Spieler:innen setzen abwechselnd rote und blaue Spielsteine in ein Raster mit 7 Spalten und 6 Reihen. Ein Stein fällt in einer Spalte bis zum tiefsten freien Feld. Wer zuerst vier eigene Steine waagrecht, senkrecht oder diagonal verbindet, gewinnt.

## Teammitglieder

- Loric Hofmann
- Silvan Studer
- Liam Morgenthaler

## Bereitgestelltes Projektergebnis

https://silvan1886.github.io/VierGewinnt/

## Git-Repository

https://github.com/Silvan1886/VierGewinnt

## Projektbeschreibung

Der Code ist in Model, View und Controller getrennt:

- `model.js` – reine Spiellogik und Spielzustand (ohne DOM-Zugriff) mit unveränderlichen Datenstrukturen: Jeder Zug erzeugt ein neues Spielfeld, statt das bestehende zu verändern. Enthält auch die Gewinn- und Unentschieden-Erkennung.
- `view.js` – eine kleine SJDON-artige `render`-Funktion sowie die Komponenten `Board`, `Field` und `Status` zur Darstellung von Spielfeld und Statuszeile (inkl. Spalten-Vorschau und Hervorhebung der Gewinnreihe).
- `main.js` – Controller, der Model und View verbindet: behandelt Klicks und verwaltet den Undo-Verlauf.
- `index.html` – Seitenstruktur; lädt die Skripte als klassische Scripts, damit das Spiel auch per Doppelklick startet.
- `style.css` – Darstellung des Spielfelds und der Spielsteine.

Die Spielsteine werden beim Klick auf eine Spalte gesetzt. Nach jedem Zug wird geprüft, ob der aktuelle Spieler vier Steine in einer Reihe (horizontal, vertikal oder diagonal) hat; ist das der Fall, endet das Spiel und der Gewinner wird angezeigt. Füllt sich das Spielfeld ohne Gewinner, wird ein Unentschieden angezeigt.

## Starten und spielen

Öffne `src/index.html` per Doppelklick im Browser. Rot beginnt. Klickt abwechselnd auf eine Spalte, um einen Stein einzuwerfen. Wer zuerst vier eigene Steine waagrecht, senkrecht oder diagonal verbindet, gewinnt.

Mit **Rückgängig** nimmst du den letzten Zug zurück. **Neues Spiel** leert das Brett und startet die nächste Partie.

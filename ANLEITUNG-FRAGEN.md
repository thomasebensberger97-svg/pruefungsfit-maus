# Neue Fragen ins Spiel bringen

Alle Fragen stehen in der Textdatei **2026_11_28_AllAP.txt**. Das Spiel liest genau diese Datei. Neue Fragen schreibst du also einfach in die Textdatei und lädst sie danach ins Spiel.

## 1. Eine neue Frage schreiben

Kopiere einen vorhandenen Block und ändere ihn. Wichtig:

- `[FRAGE]` und `[/FRAGE]` stehen **ganz am Zeilenanfang** (ohne Leerzeichen davor). Eingerückte Blöcke liest das Spiel absichtlich nicht – so funktionieren die Beispiele in der Beschreibung.
- Jede Zeile hat die Form `FELD: Wert`. Geht ein Wert über mehrere Zeilen, beginnt die nächste Zeile mit **zwei Leerzeichen**.
- Die `ID` muss eindeutig sein, z. B. `HOTEL-4-021` (TAG-LEVEL-Nummer). Einfach die letzte Nummer im Pool weiterzählen.
- `LEVEL` ist 1 bis 5.
- `BERUFE` nennt alle Welten, in denen die Frage vorkommen soll, durch Komma getrennt: `FKG-RS, FKG-SG, REVA, FMSG, HOFA, KHM, FKK, KOCH` oder `WISO`.
- `BEREICH` ist der Code für den Übungsmodus (Liste in Abschnitt 3.2 der Datei, z. B. `KAL`, `HYG`, `WIS-ARB`).
- `THEMA` ist ein kurzes Stichwort. Fragen mit gleichem Thema werden als Ersatzfragen bevorzugt.
- `TYP: MC1` = genau eine richtige Antwort, `TYP: MC2` = genau zwei richtige (dann 5 Antworten und „(2 Antworten)“ in die Frage schreiben).
- Antworten mit `A)`, `B)`, `C)`, `D)` (bei Bedarf `E)`).
- `LOESUNG: C` bzw. `LOESUNG: A, D`.
- `ERKLAERUNG` beginnt mit „Laut …“ und sagt, **warum** die Antwort richtig ist.
- `QUELLE`: Gesetz, Verordnung oder Fachgebiet.

```
[FRAGE]
ID: HOTEL-3-057
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Belegungsquote
TYP: MC1
SITUATION: Ein Hotel hat 120 Zimmer. Gestern waren 90 Zimmer belegt.
FRAGE: Wie hoch war die Zimmerbelegung?
A) 30 %
B) 75 %
C) 90 %
D) 133 %
LOESUNG: B
ERKLAERUNG: Laut Hotelkennzahlen: Belegung = belegte Zimmer : verfügbare
  Zimmer x 100 = 90 : 120 x 100 = 75 %.
QUELLE: Hotelkennzahlen
[/FRAGE]
```

Tipp: Die falschen Antworten ähnlich lang und ähnlich fachlich formulieren, damit die richtige nicht sofort auffällt. Die Reihenfolge der Antworten ist egal – das Spiel mischt sie bei jeder Anzeige neu.

## 2. Die Datei ins Spiel laden

**Für alle Schülerinnen und Schüler (dauerhaft):**

1. Öffne im Projektordner die Datei `src/data/fragen.js`.
2. Lösche den alten Text zwischen den beiden Backticks (`` ` ``) und füge den **kompletten** neuen Text der Fragendatei ein. Der Text darf keine Backticks und kein `${` enthalten.
3. Speichern und die Seite neu veröffentlichen (siehe README, Abschnitt „Deploy“). In `sw.js` die Versionsnummer bei `CACHE = 'ebimaus-v4'` um eins erhöhen (z. B. `ebimaus-v5`), damit installierte Handys die neuen Fragen sicher holen.

**Nur zum Ausprobieren (nur in diesem Browser):**

1. Auf dem Startbildschirm das Logo „Prüfungsfit“ lange gedrückt halten, Code **2026** eingeben.
2. ⚙️ Einstellungen → Lehrkraft-Bereich → **Fragendatei laden** und die Textdatei auswählen.
3. „Eingebaute Fragen verwenden“ schaltet wieder zurück.

## 3. Kontrolle

- Im Lehrkraft-Bereich steht, wie viele Fragen eingelesen wurden, und ob es Hinweise gibt.
- Ausführlicher in der **Browser-Konsole** (PC: F12 → Konsole): eine Tabelle mit der Zahl der Fragen je Welt und Level sowie Warnungen für fehlerhafte Blöcke (fehlende `LOESUNG`, Lösungsbuchstabe ohne Antwort, doppelte `ID` usw.).
- Fehlerhafte Fragen werden übersprungen – das Spiel stürzt nicht ab.
- Für den Storymodus braucht jedes Level einer Welt **mindestens 20 Fragen**, besser 30 oder mehr (der Rest sind Ersatzfragen). Hat ein Level weniger, warnt die Konsole.


## Rechenaufgaben (TYP: RECHNEN)

Statt Antworten A) bis D) gibt es bei Rechenaufgaben diese Felder:

- `TYP: RECHNEN`
- `EINHEIT:` die Einheit hinter dem Eingabefeld, z. B. `€`, `%`, `kg` (`-` = keine)
- `LOESUNG:` die richtige Zahl im deutschen Format, z. B. `20,52` oder `4.500`
- `TOLERANZ:` erlaubte Abweichung, z. B. `0,01` bei Euro-Beträgen, `0` bei ganzen Zahlen
- `TIPP:` die Formel, die man mit dem 💡-Knopf sehen kann
- `ERKLAERUNG:` der Rechenweg, beginnt mit „Laut …“

```
[FRAGE]
ID: KUECHE-4-040
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Inklusivpreis mit Faktor
TYP: RECHNEN
SITUATION: Der Materialeinsatz eines Hauptgerichts beträgt 5,40 €.
  Kalkuliert wird mit dem Faktor 3,8.
FRAGE: Wie hoch ist der Inklusivpreis?
EINHEIT: €
LOESUNG: 20,52
TOLERANZ: 0,01
TIPP: Inklusivpreis = Materialeinsatz x Kalkulationsfaktor
ERKLAERUNG: Laut Küchenkalkulation: 5,40 € x 3,8 = 20,52 €.
QUELLE: Küchenkalkulation
[/FRAGE]
```

## Fachwörter, Bosse und Erfolge

- **Fachwörter** stehen in `[GLOSSAR]`-Blöcken (Abschnitt 7 der Datei). Ein neues Wort: die fünf Zeilen `BEGRIFF`, `ARTIKEL`, `PLURAL`, `ERKLAERUNG`, `BEISPIEL` in den passenden Block kopieren und mit einer Zeile `---` abschließen. `–` bei ARTIKEL oder PLURAL heißt: gibt es nicht.
- **Bosse** stehen in `[BOSS]`-Blöcken (Abschnitt 8). Dort kann man Namen, Spruch, Bereiche, Anzahl der Fragen und Leben ändern.
- **Erfolge** stehen in `[ERFOLG]`-Blöcken (Abschnitt 9). Die Bedingungen selbst sind im Spiel fest eingebaut; Namen und Texte kommen aus der Datei.
- Im Text der Datei dürfen keine Backticks (`` ` ``), keine Backslashes und nicht die Zeichenfolge `$` + `{` vorkommen.

// =============================================================================
//  FRAGENDATEI (Inhalt von 2026_11_28_AllAP.txt, unveraendert)
//
//  So kommen neue Fragen ins Spiel:
//  1. Den kompletten neuen Text der Fragendatei zwischen die beiden
//     Backticks unten einfuegen (alten Text vorher loeschen).
//  2. Im Text duerfen keine Backticks, keine Backslashes und keine
//     Zeichenfolge "$" + "{" vorkommen.
//  3. Datei speichern und die Seite neu veroeffentlichen.
//  Alternativ: Einstellungen -> Lehrkraft-Bereich -> "Fragendatei laden"
//  (gilt nur in diesem Browser).
// =============================================================================
export const FRAGEN_TXT = String.raw`################################################################################
#  2026_11_28_AllAP
#  Daten für das Lernspiel "Prüfungsfit mit der Maus" (Stadtparkhotel)
#  IHK-Prüfungen im Gastgewerbe (Ausbildungsordnung 2022) + WiSo
#  Stand: 28.11.2026 (Version 5: 737 Fragen, 216 Fachwörter, Bosskämpfe)
#  Berufsschule 3 Nürnberg
################################################################################

================================================================================
0. HINWEISE ZUR DATEI
================================================================================

Zweck:
  Diese Datei ist die Grundlage für das Handyspiel "Prüfungsfit mit der
  Maus". Die Maus mit
  Kochmütze läuft durch das Stadtparkhotel. An jeder Station kommt eine
  Multiple-Choice-Frage. Nur bei richtiger Antwort läuft die Maus weiter.
  Am Ende von Level 5 wartet der Käse = Prüfung geschafft.

Neu in Version 5 (gegenüber Version 4):
  - RECHENAUFGABEN mit Zahleneingabe (TYP: RECHNEN), wie in der echten
    Abschlussprüfung: Kalkulation, Lagerkennzahlen, Hotelkennzahlen,
    Getränke, Bankett, Lohn und Sozialversicherung (Abschnitt 1.6).
  - FACHWÖRTER-SPIEL im Übungsmodus jeder Welt (auch WiSo): Lernkarten
    mit Artikel, Plural, Erklärung in einfacher Sprache und Beispielsatz.
    Stufe 1 = richtige Erklärung ankreuzen, Stufe 2 = selbst erklären
    und mit der Karte vergleichen. Besonders für Schülerinnen und
    Schüler mit Deutsch als Zweitsprache (Abschnitte 1.7 und 7).
  - LEVEL 6 BOSSKÄMPFE: je Welt 4 Bosse (passende Personen aus dem
    Beruf), jeder Boss = eine kleine Abschlussprüfung auf AP-Niveau.
    3 falsche Antworten = Bosskampf verloren (Abschnitte 1.8 und 8).
  - ERFOLGE: 3 neue Freischaltungen schon in frühen Leveln (Level 1,
    Level 3, Fachwörter) zusätzlich zu den goldenen Clogs (Abschnitt 9).

Neu in Version 4 (gegenüber Version 3):
  - ALLE Fragen sind Multiple Choice (MC1 = 1 richtige, MC2 = 2 richtige).
    Offene Aufgaben, Rechenaufgaben und Reihenfolgen wurden in MC
    umgebaut: Bei Rechnungen sind die falschen Antworten typische
    Rechenfehler (z. B. Prozent falsch aufgeschlagen, Netto statt Brutto).
  - Jede Frage hat eine ERKLAERUNG, die mit "Laut ..." beginnt (Gesetz,
    Verordnung, Fachkunde) und sagt, WARUM die Antwort richtig ist.
  - Jeder Beruf hat das gleiche Menü: Storymodus mit Level 1 bis 5
    (je 20 Stationen) und Übungsmodus nach Bereichen (je 5–6 Fragen).
  - Level 5 = prüfungsreif: schwere Rechnungen, Rechtsfälle und
    "Fallen" auf Abschlussprüfungsniveau.
  - Neue WiSo-Welt auf dem Startbildschirm mit den Fragen aus dem
    WiSo-Prüfungstrainer (234 Fragen, 11 Prüfungssätze) und 10 neuen
    Fragen mit zwei richtigen Antworten.
  - Mehr Fragen pro Level, damit nach einer falschen Antwort bis zu
    drei Ersatzfragen kommen können (Regel in Abschnitt 1.4).
  - Die falschen Antworten wurden überarbeitet und die Antwortlängen
    angeglichen, damit die richtige Lösung nicht sofort ins Auge fällt.
  - 40 neue MC2-Fragen (2 richtige aus 5), erkennbar am Zusatz
    "(2 Antworten)" in der FRAGE und an TYP: MC2. Richtig ist die
    Antwort nur, wenn genau beide richtigen gewählt sind.

WICHTIG – Urheberrecht:
  Die Original-Aufgaben der IHK (ZPA/AkA) dürfen nicht vervielfältigt
  werden. Alle Berufsfragen in dieser Datei sind NEU formuliert (eigene
  Situationen, Zahlen und Antworten, gleiches Niveau und gleiche Themen).
  Die WiSo-Fragen stammen aus dem eigenen WiSo-Prüfungstrainer der Schule.

Gesetzliche Zahlen (Stand 2026, jedes Jahr im Januar prüfen):
  Mindestlohn 13,90 €/Std., Mindestausbildungsvergütung 1. Jahr 724 €,
  Mehrwertsteuer Speisen 7 % (seit 01.01.2026 dauerhaft), Getränke 19 %,
  Übernachtung 7 %. Meldeschein: deutsche Gäste seit 01.01.2025 befreit.

Umfang Version 5:
  737 Fragen gesamt: 677 Multiple Choice und 60 Rechenaufgaben.
  Davon 483 Berufsfragen und 254 WiSo-Fragen
  (234 aus dem WiSo-Prüfungstrainer, der Rest neu).
  40 MC-Fragen mit 2 richtigen Antworten (MC2), 42 mit 5 Antworten.
  216 Fachwörter in 21 Bereichen, 36 Bosse, 4 Erfolge.

================================================================================
1. SPIELSTRUKTUR
================================================================================

1.1 Startbildschirm (Hochformat, für das Handy gebaut)
  - Maus gestalten (Fell, Kochmütze, Kleidung, Schuhe, Zubehör)
  - Kachel je Beruf (8 Berufswelten, siehe 3.)
  - Kachel "Wirtschaft und Soziales" (WiSo-Welt, für alle Berufe)
  - Käsesammlung (gewonnene Käse je Welt und Level, Boss-Pokale)
  - Erfolge (freigeschaltete Belohnungen, siehe Abschnitt 9)

1.2 Menü in JEDER Welt (gleich aufgebaut)
  STORYMODUS   Level 1 bis 5, je 20 Stationen
               Level 1 Grundlagen
               Level 2 Zwischenprüfungsniveau
               Level 3 Anwendung (3-jährige Berufe: Teil 1 / GAP 1)
               Level 4 Abschlussprüfungsniveau
               Level 5 Prüfungsreif (schwerste Fragen, Rechnen, Recht)
               Ein Level wird frei, wenn das vorige mit mindestens
               1 Stern (50 %) geschafft ist.
               Am Ende jedes Levels: ein Stück Käse.
               Am Ende von Level 5: der große Käse = "Prüfung bestanden".
  LEVEL 6      BOSSKÄMPFE (wird frei, wenn Level 5 mindestens 1 Stern hat)
               4 Bosse nacheinander, siehe 1.8 und Abschnitt 8.
  ÜBUNGSMODUS  Liste der Bereiche (BEREICH-Codes, siehe 3.2) der Welt.
               Ein Durchgang = 5 bis 6 zufällige Fragen aus diesem Bereich,
               aus allen Leveln, leichte Fragen zuerst.
               Gleiche Regeln (Feedback, Ersatzfragen), aber kein Käse,
               nur eine Auswertung "x von 6 richtig".
               Zusätzlich: "Nur Rechenaufgaben" (6 Rechenaufgaben der Welt)
               und das FACHWÖRTER-SPIEL (siehe 1.7).

1.3 Welche Fragen gehören zu einer Welt?
  Jede Frage hat das Feld BERUFE. Eine Frage erscheint in jeder Welt,
  deren Kürzel dort steht. Die Story-Level ziehen nur Fragen mit dem
  passenden LEVEL. Die Tabelle in Abschnitt 5 zeigt, wie viele Fragen
  je Welt und Level vorhanden sind (immer mindestens 20 + Reserve).

1.4 Ablauf einer Station und Ersatzfragen-Regel
  1. Die Maus läuft auf ein Hindernis zu, das Spiel hält an, die Frage
     erscheint (FRAGE, darüber kurz die SITUATION).
  2. Antwort richtig:
       - grünes Feedback: "Richtig! " + ERKLAERUNG (beginnt mit "Laut ...")
       - die Maus überwindet das Hindernis (springen, ducken, ...)
  3. Antwort falsch:
       - rotes Feedback: gewählte Antwort rot, richtige Antwort grün,
         dazu die ERKLAERUNG ("Laut ...")
       - die Maus bleibt stehen, es kommt eine ERSATZFRAGE
  4. Ersatzfrage = andere Frage aus demselben Pool (gleiche Welt,
     gleiches LEVEL), Auswahl in dieser Reihenfolge:
       a) gleiches THEMA,  b) gleicher BEREICH,  c) beliebige Frage
       des Levels, die in diesem Durchgang noch nicht kam.
     Höchstens 3 Ersatzfragen nacheinander. Ist auch die dritte falsch,
     kommt die URSPRUNGSFRAGE noch einmal (Antworten neu gemischt).
     Sie wird so lange wiederholt, bis sie richtig beantwortet ist.
     Ist dagegen eine Ersatzfrage richtig, gilt die Station als gelöst
     und die Maus läuft weiter. Jede Frage kommt pro Durchgang nur
     einmal vor (außer der Ursprungsfrage).
  5. Die Antworten werden bei jeder Anzeige neu gemischt, damit man
     sich keine Buchstaben merkt.

1.5 Punkte und Bestehen (Storymodus)
  Jede Station: 5 Punkte beim ersten Versuch, 3 Punkte nach Ersatzfragen,
  1 Punkt, wenn die Ursprungsfrage erst beim zweiten Mal stimmt.
  Level-Ergebnis = Punkte : (20 x 5) x 100 %. Sterne:
  3 Sterne ab 90 %, 2 Sterne ab 67 %, 1 Stern ab 50 % (IHK-Grenze).
  IHK-Notenschlüssel als Info: 1 ab 92, 2 ab 81, 3 ab 67, 4 ab 50,
  5 ab 30, 6 unter 30 Punkten.

1.6 Rechenaufgaben (TYP: RECHNEN)
  - Statt Antwortknöpfen erscheint ein Eingabefeld mit Zahlentastatur
    (Handy: inputmode="decimal") und daneben die EINHEIT (z. B. €, %, kg).
  - Komma und Punkt als Dezimalzeichen sind erlaubt. Tausenderpunkte
    braucht man nicht. Die Antwort ist richtig, wenn sie höchstens um
    TOLERANZ von LOESUNG abweicht (0,01 bei Euro-Beträgen).
  - Knopf "Tipp" zeigt die Formel aus TIPP (im Storymodus kostet der
    Tipp 1 Punkt, im Bosskampf gibt es keinen Tipp).
  - Nach der Antwort: richtige Lösung mit Einheit und der Rechenweg aus
    ERKLAERUNG. Ersatzfragen-Regel wie bei MC; als Ersatz für eine
    Rechenaufgabe kommt bevorzugt wieder eine Rechenaufgabe.
  - Im Storymodus kommen je Level 2–3 Rechenaufgaben vor (wenn die Welt
    im Level welche hat), in Level 4 und 5 mindestens 3.

1.7 Fachwörter-Spiel (im Übungsmodus jeder Welt)
  Daten: Abschnitt 7 ([GLOSSAR]-Blöcke je BEREICH). Eine Welt nutzt alle
  Glossar-Blöcke, deren BERUFE ihr Kürzel enthalten.
  Ablauf: Bereich wählen (oder "Alle Fachwörter"), dann Lernkarten.
  STUFE 1 "Erkennen" (Ankreuzen):
    Karte zeigt BEGRIFF mit ARTIKEL und PLURAL, Lautsprecher-Knopf liest
    den Begriff vor (Sprachausgabe Deutsch). Darunter 4 Erklärungen:
    die richtige + 3 Erklärungen anderer Begriffe aus demselben Bereich.
    Danach Rückmeldung mit BEISPIEL-Satz. 10 Karten pro Runde.
  STUFE 2 "Erklären" (wird je Bereich frei ab 80 % in Stufe 1):
    Karte zeigt nur den BEGRIFF. Der Schüler erklärt ihn laut oder
    tippt eine kurze Erklärung (freiwillig), dann "Karte umdrehen":
    ERKLAERUNG und BEISPIEL erscheinen. Selbsteinschätzung:
    "Gewusst" / "Fast" / "Nicht gewusst". Nicht Gewusstes kommt in der
    Runde nochmal (Lernkartei-Prinzip). Zusätzlich jede 3. Karte
    umgekehrt: Erklärung lesen, richtigen Begriff aus 4 ankreuzen.
  Ein Begriff gilt als "gemeistert", wenn er in Stufe 1 zweimal richtig
  und in Stufe 2 einmal "Gewusst" war. Fortschritt je Bereich als Balken.
  Option "Sprachhilfe": Zusätzlich Artikel farbig (der blau, die rot,
  das grün) und Silbentrennung bei langen Wörtern.

1.8 Level 6 – Bosskämpfe
  Daten: Abschnitt 8 ([BOSS]-Blöcke). Je Welt 4 Bosse nacheinander.
  Boss 1 wird frei, wenn Level 5 der Welt mindestens 1 Stern hat; jeder
  weitere Boss nach dem Sieg über den vorigen.
  Ablauf eines Bosskampfs = eine kleine Abschlussprüfung:
    - 12 Fragen aus den BEREICHE des Bosses, nur LEVEL 4 und 5
      (Rechenaufgaben auch Level 3), davon mindestens RECHNEN_MIN
      Rechenaufgaben (steht im Boss-Block, meist 3). Bei WISO_FRAGEN > 0 kommen so viele WiSo-Fragen
      (Level 4–5) dazu, wie im Feld steht.
    - Die Maus hat 3 Leben (3 Käseherzen). Jede falsche Antwort kostet
      ein Leben. Nach 3 falschen Antworten ist der Kampf VERLOREN.
    - Keine Ersatzfragen, keine Tipps. Feedback mit Erklärung kommt aber
      nach jeder Frage, damit man daraus lernt.
    - Jede richtige Antwort = ein Treffer: die Lebensleiste des Bosses
      sinkt um 1/12. Nach 12 Fragen mit höchstens 2 Fehlern ist der Boss
      besiegt.
    - Verloren: "Fast! Übe diese Themen ..." mit den Bereichen der
      Fehler und Knopf "Nochmal kämpfen" (neue Fragen-Auswahl).
  Belohnung: Boss-Medaille in der Käsesammlung. Alle 4 Bosse einer Welt
  besiegt = "Meister-Pokal" und Urkunde "Prüfungsfit-Meister".

1.9 Erfolge (Freischaltungen für die Maus)
  Siehe Abschnitt 9. Beim Freischalten: kurze Einblendung mit Konfetti
  "Neu freigeschaltet: ..." und Knopf "Gleich anziehen".

================================================================================
2. DATENFORMAT DER FRAGEN
================================================================================

Jede Frage steht zwischen "[FRAGE]" und "[/FRAGE]". Jede Zeile hat die
Form  FELD: Wert. Lange Werte gehen in eingerückten Folgezeilen weiter
(zwei Leerzeichen am Zeilenanfang = gehört zur Zeile davor).

  ID:          eindeutige Kennung TAG-LEVEL-Nummer, z. B. HOTEL-4-007
  LEVEL:       1 bis 5
  TAGS:        Themenwelt der Frage (WARE, SERVICE, SYSTEM, VERANST,
               KUECHE, HOTEL, WISO)
  BERUFE:      Kürzel aller Welten, in denen die Frage vorkommt
  BEREICH:     Code für den Übungsmodus (Liste in 3.2)
  THEMA:       Stichwort; wichtig für die Ersatzfragen-Regel
  TYP:         MC1 (eine richtige), MC2 (zwei richtige) oder
               RECHNEN (Zahl eingeben)
  SITUATION:   (optional) kurze Handlungssituation
  FRAGE:       die Frage
  A) bis D)    Antworten (bei manchen WiSo-Fragen auch E), nur bei MC
  LOESUNG:     MC: Buchstabe(n) der richtigen Antwort(en), z. B. "B" oder
               "A, D"; RECHNEN: die richtige Zahl, z. B. "20,52"
  EINHEIT:     nur RECHNEN: Einheit hinter dem Eingabefeld ("-" = keine)
  TOLERANZ:    nur RECHNEN: erlaubte Abweichung, z. B. "0,01"
  TIPP:        nur RECHNEN: Formel als Hilfe
  ERKLAERUNG:  Begründung, beginnt mit "Laut ..."
  QUELLE:      Gesetz, Verordnung oder Fachgebiet (bei WiSo zusätzlich
               der Prüfungssatz aus dem WiSo-Trainer)

Beispiel (eingerückt, damit es nicht als echte Frage gelesen wird):
    [FRAGE]
    ID: HOTEL-3-001
    LEVEL: 3
    TAGS: HOTEL
    BERUFE: HOFA, KHM
    BEREICH: HOT
    THEMA: Belegungsquote
    TYP: MC1
    SITUATION: Ein Hotel hat 80 Zimmer. Gestern waren 64 Zimmer belegt.
    FRAGE: Wie hoch war die Zimmerbelegung?
    A) 16 %
    B) 64 %
    C) 125 %
    D) 80 %
    LOESUNG: D
    ERKLAERUNG: Laut Hotelkennzahlen: Belegung = belegte Zimmer : verfügbare
      Zimmer x 100 = 64 : 80 x 100 = 80 %.
    QUELLE: Hotelkennzahlen
    [/FRAGE]

Beispiel einer Rechenaufgabe:
    [FRAGE]
    ID: KUECHE-4-023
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

Weitere Blockarten in dieser Datei (gleiche Regeln: Zeilenanfang,
FELD: Wert, Folgezeilen mit zwei Leerzeichen):
  [GLOSSAR] ... [/GLOSSAR]  Fachwörter eines Bereichs (Abschnitt 7).
     Kopf: BEREICH, NAME, BERUFE. Danach je Begriff die Felder BEGRIFF,
     ARTIKEL ("–" = kein Nomen), PLURAL ("–" = kein üblicher Plural),
     ERKLAERUNG, BEISPIEL, abgeschlossen mit einer Zeile "---".
  [BOSS] ... [/BOSS]  ein Boss (Abschnitt 8): WELT, NR, NAME, ROLLE,
     PRUEFUNGSBEREICH, BEREICHE ("ALLE" = alle Bereiche der Welt),
     FRAGEN, RECHNEN_MIN, WISO_FRAGEN, LEBEN, SPRUCH, AUSSEHEN.
  [ERFOLG] ... [/ERFOLG]  eine Freischaltung (Abschnitt 9): ID, NAME,
     BEDINGUNG, KATEGORIE, BESCHREIBUNG.

Hinweis für das Spiel: Die Reihenfolge A–D in der Datei ist schon
gemischt. Das Spiel mischt bei der Anzeige trotzdem neu und merkt sich
dabei, welche Antworten laut LOESUNG richtig sind.

================================================================================
3. WELTEN, TAGS UND BEREICHE
================================================================================

3.1 Berufswelten (Startbildschirm) und welche TAGS sie nutzen

  FKG-RS  Fachkraft für Gastronomie – Restaurantservice (6132)
          TAGS: WARE, SERVICE
  FKG-SG  Fachkraft für Gastronomie – Systemgastronomie (6133)
          TAGS: WARE, SERVICE, SYSTEM
  REVA    Fachmann/-frau für Restaurants und Veranstaltungsgastronomie (6134)
          TAGS: WARE, SERVICE, VERANST
  FMSG    Fachmann/-frau für Systemgastronomie (6135)
          TAGS: WARE, SERVICE, SYSTEM
  HOFA    Hotelfachmann/-frau (6136)
          TAGS: WARE, SERVICE, VERANST, HOTEL
  KHM     Kaufmann/-frau für Hotelmanagement (6137)
          TAGS: WARE, SERVICE, VERANST, HOTEL
  FKK     Fachkraft Küche (6138)
          TAGS: WARE, KUECHE
  KOCH    Koch/Köchin (6139)
          TAGS: WARE, KUECHE
  WISO    Wirtschafts- und Sozialkunde (Prüfungsbereich in allen Berufen)
          TAGS: WISO

3.2 Bereiche für den Übungsmodus (BEREICH-Code = Name)
  HYG      Hygiene und Arbeitsschutz
  WAR      Warenwirtschaft und Lager
  SER      Service und Gästebetreuung
  GET      Getränkekunde
  SPE      Speisen und Küchentechnik
  KAL      Kalkulation und Rechnen
  VER      Verkauf und Reklamation
  VEA      Veranstaltungen
  SYS      Systemgastronomie
  HOT      Hotelbetrieb
  WIS-AUS  Berufsausbildung
  WIS-ARB  Arbeitsrecht
  WIS-SCH  Arbeits- und Jugendschutz
  WIS-ENT  Entgelt und Lohnabrechnung
  WIS-SOZ  Sozialversicherung
  WIS-MIT  Mitbestimmung und Tarif
  WIS-VER  Verbraucher und Verträge
  WIS-UNT  Unternehmen und Rechtsformen
  WIS-VWL  Wirtschaftsordnung und VWL
  WIS-WEI  Weiterbildung und Europa
  WIS-NAC  Nachhaltigkeit

3.3 Bereiche je Welt (Anzahl Fragen)
  FKG-RS  GET 32, HYG 26, KAL 36, SER 37, VER 13, WAR 24
  FKG-SG  GET 32, HYG 26, KAL 51, SER 37, SYS 37, VER 13, WAR 24
  REVA    GET 32, HYG 26, KAL 48, SER 37, VEA 40, VER 13, WAR 24
  FMSG    GET 32, HYG 26, KAL 51, SER 37, SYS 37, VER 13, WAR 24
  HOFA    GET 32, HOT 89, HYG 26, KAL 48, SER 37, VEA 40, VER 13, WAR 24
  KHM     GET 32, HOT 89, HYG 26, KAL 48, SER 37, VEA 40, VER 13, WAR 24
  FKK     HYG 33, KAL 38, SPE 92, WAR 24
  KOCH    HYG 33, KAL 38, SPE 92, WAR 24
  WISO    WIS-ARB 28, WIS-AUS 34, WIS-ENT 30, WIS-MIT 18, WIS-NAC 7, WIS-SCH 22, WIS-SOZ 27, WIS-UNT 20, WIS-VER 30, WIS-VWL 25, WIS-WEI 13

================================================================================
4. BERUFE UND ECHTE PRÜFUNGEN (AO 2022) – HINTERGRUND
================================================================================

Dauer, Gewichtung und Art laut Ausbildungsordnung vom 09.03.2022 und
IHK-Prüfungsinformationen. Anzahl und Art der Aufgaben laut den
Original-Aufgabensätzen 2023–2026. 

Bestehensregeln (gelten für alle Berufe einer Gruppe):

  BESTEHEN_2J (Fachkraft für Gastronomie, Fachkraft Küche):
    - Gesamtergebnis mindestens "ausreichend" (>= 50 Punkte)
    - in mindestens zwei Prüfungsbereichen mindestens "ausreichend"
    - in keinem Prüfungsbereich "ungenügend" (< 30 Punkte)

  BESTEHEN_3J (alle 3-jährigen Berufe mit gestreckter Prüfung):
    - Gesamtergebnis aus Teil 1 und Teil 2 mindestens "ausreichend"
    - Ergebnis von Teil 2 mindestens "ausreichend"
    - in mindestens drei Prüfungsbereichen von Teil 2 mindestens
      "ausreichend"
    - in keinem Prüfungsbereich von Teil 2 "ungenügend"

Wechsel zwischen den Berufen (für eine "Karriere"-Funktion im Spiel):
  Wer die Fachkraft für Gastronomie bestanden hat, kann die Ausbildung
  zum Fachmann für Restaurants und Veranstaltungsgastronomie bzw. für
  Systemgastronomie fortsetzen; die Fachkraft Küche kann zum Koch
  weitermachen. Wer umgekehrt den 3-jährigen Beruf nicht besteht, kann
  unter bestimmten Bedingungen den Abschluss des 2-jährigen Berufs
  erhalten.

--------------------------------------------------------------------------------
[BERUF]
ID: FKG-RS
NAME: Fachkraft für Gastronomie – Schwerpunkt Restaurantservice
KENNZIFFER: 6132 (Zwischenprüfung: 6131)
DAUER_AUSBILDUNG: 2 Jahre
MODELLBETRIEB: Restaurant "Zum Schloss" (Landgasthof mit Mittagstisch,
               Familienfeiern, Terrasse)
BESTEHEN: BESTEHEN_2J
LEVEL_1: Zwischenprüfung (zählt nicht zur Endnote)
  STATION: Wirtschaftsdienst – schriftlicher Teil
    ART: SCHRIFTLICH | DAUER: 60
    FORMAT: 30 gebundene Aufgaben
  STATION: Wirtschaftsdienst – praktischer Teil
    ART: PRAKTISCH | DAUER: 60
LEVEL_2: Abschlussprüfung
  STATION: Produktion und Service (Schwerpunkt Restaurantservice)
    GEWICHTUNG: 60 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 90 inkl. situativem Fachgespräch
             (höchstens 10)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             FORMAT: 3 ungebundene Aufgaben, 100 Punkte
  STATION: Gasterlebnis, Verkaufsförderung und Warenlagerung
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 30 %
    FORMAT: 35 gebundene Aufgaben
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
    FORMAT: 30 gebundene Aufgaben
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: FKG-SG
NAME: Fachkraft für Gastronomie – Schwerpunkt Systemgastronomie
KENNZIFFER: 6133 (Zwischenprüfung: 6131)
DAUER_AUSBILDUNG: 2 Jahre
MODELLBETRIEB: Systemgastronomie "FRIENDS" (Burger, Bowls, Kaffeebar,
               Außer-Haus-Verkauf, Lieferdienst)
BESTEHEN: BESTEHEN_2J
LEVEL_1: Zwischenprüfung (zählt nicht zur Endnote)
  STATION: Wirtschaftsdienst – schriftlicher Teil
    ART: SCHRIFTLICH | DAUER: 60
  STATION: Wirtschaftsdienst – praktischer Teil
    ART: PRAKTISCH | DAUER: 60
LEVEL_2: Abschlussprüfung
  STATION: Produktion und Service (Schwerpunkt Systemgastronomie)
    GEWICHTUNG: 60 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 90 inkl. Fachgespräch (höchstens 10)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             FORMAT: 4 ungebundene Aufgaben, 100 Punkte
  STATION: Gasterlebnis, Verkaufsförderung und Warenlagerung
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 30 %
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: FKK
NAME: Fachkraft Küche
KENNZIFFER: 6138
DAUER_AUSBILDUNG: 2 Jahre
MODELLBETRIEB: Hotel und Restaurant "Zum Ammenberg" (Restaurant,
               Bankett, Catering für Feste)
BESTEHEN: BESTEHEN_2J
LEVEL_1: Zwischenprüfung "Küchentechnische Praxis" (zählt nicht zur
         Endnote, 3. Ausbildungshalbjahr)
  STATION: Küchentechnische Praxis – schriftlicher Teil
    ART: SCHRIFTLICH | DAUER: 45 | Anteil an der ZP: 20 %
    FORMAT: 22 gebundene Aufgaben
  STATION: Küchentechnische Praxis – praktischer Teil
    ART: PRAKTISCH | DAUER: 90 | Anteil an der ZP: 80 %
    (ID PRAXIS-FKK-ZP: Salate, Eierspeisen oder einfache
          Gemüsegerichte zubereiten und anrichten)
LEVEL_2: Abschlussprüfung
  STATION: Zubereiten von einfachen Speisen und Gerichten
    GEWICHTUNG: 70 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 240
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             FORMAT: 3 ungebundene Aufgaben
  STATION: Produkte und Lagerhaltung
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 20 %
    FORMAT: 32 gebundene Aufgaben
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: KOCH
NAME: Koch/Köchin
KENNZIFFER: 6139
DAUER_AUSBILDUNG: 3 Jahre (gestreckte Abschlussprüfung)
MODELLBETRIEB: Hotel und Restaurant "Zur Waldburg" (À-la-carte,
               Bankett, Außer-Haus-Feiern)
BESTEHEN: BESTEHEN_3J
ZUSATZQUALIFIKATION: "Vertiefung für vegetarische und vegane Küche"
               (gesonderte Prüfung, 4 ungebundene Aufgaben, 90 Minuten)
LEVEL_1: Abschlussprüfung Teil 1 (4. Ausbildungshalbjahr, 25 % der Endnote)
  STATION: Zubereiten von einfachen Speisen und Gerichten
    GEWICHTUNG: 25 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 240 inkl. auftragsbezogenem
             Fachgespräch (15)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             HINWEIS: gleicher schriftlicher Aufgabensatz wie die
             Abschlussprüfung Fachkraft Küche
LEVEL_2: Abschlussprüfung Teil 2 (Ende der Ausbildung, 75 % der Endnote)
  STATION: Planen, Zubereiten und Präsentieren eines Drei-Gänge-Menüs
    ART: PRAKTISCH | DAUER: 360 | GEWICHTUNG: 35 %
   
  STATION: Produkte, Lagerhaltung und Warenwirtschaft
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 15 %
  STATION: Technologie, Gästeinformation und Arbeiten im Team
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 15 %
    FORMAT: 4 ungebundene Aufgaben rund um eine Veranstaltung
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: REVA
NAME: Fachmann/Fachfrau für Restaurants und Veranstaltungsgastronomie
KENNZIFFER: 6134
DAUER_AUSBILDUNG: 3 Jahre (gestreckte Abschlussprüfung)
MODELLBETRIEB: Restaurant und Veranstaltungszentrum "Beck" (Restaurant,
               Bankettsaal, Tagungen, Hochzeiten)
BESTEHEN: BESTEHEN_3J
ZUSATZQUALIFIKATION: "Bar und Wein"
LEVEL_1: Abschlussprüfung Teil 1 (25 % der Endnote)
  STATION: Produktion und Service
    GEWICHTUNG: 25 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 90 inkl. Fachgespräch (höchstens 10)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             FORMAT: 4 ungebundene Aufgaben
             HINWEIS: gemeinsamer Aufgabensatz mit Fachmann
             Systemgastronomie (GAP 1) und Fachkraft Gastronomie
             Schwerpunkt Systemgastronomie (AP)
LEVEL_2: Abschlussprüfung Teil 2 (75 % der Endnote)
  STATION: Gasterlebnis, Verkaufsförderung, Produktkompetenz und
           Warenlagerung
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 20 %
    FORMAT: 33 gebundene Aufgaben
  STATION: Veranstaltungsplanung, Restaurant- und Bankettservice
    GEWICHTUNG: 35 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 240 (Vier-Gänge-Menü-Service,
             davon 30 Minuten Ablaufplan)
    TEIL B – ART: SCHRIFTLICH | DAUER: 90
             FORMAT: 3 ungebundene Aufgaben
  STATION: Teamkommunikation und Gesprächsführung
    ART: MÜNDLICH | DAUER: 10 Vorbereitung + höchstens 20
         Gesprächssimulation | GEWICHTUNG: 10 %
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: FMSG
NAME: Fachmann/Fachfrau für Systemgastronomie
KENNZIFFER: 6135
DAUER_AUSBILDUNG: 3 Jahre (gestreckte Abschlussprüfung)
MODELLBETRIEB: Systemgastronomie "FRIENDS" (Filiale mit 25 Mitarbeitern,
               Franchise)
BESTEHEN: BESTEHEN_3J
LEVEL_1: Abschlussprüfung Teil 1 (25 % der Endnote)
  STATION: Produktion und Service
    GEWICHTUNG: 25 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 90 inkl. Fachgespräch (höchstens 10)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
LEVEL_2: Abschlussprüfung Teil 2 (75 % der Endnote)
  STATION: Gasterlebnis, Verkaufsförderung, Marketing und Warenlagerung
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 20 %
  STATION: Personal- und Warenwirtschaft sowie Steuerung und Kontrolle
           in der Systemgastronomie
    ART: SCHRIFTLICH | DAUER: 120 | GEWICHTUNG: 20 %
    FORMAT: 3 ungebundene Aufgaben
  STATION: Betriebliche Abläufe in der Systemgastronomie
    ART: PRAKTISCH | DAUER: 90 inkl. auftragsbezogenem Fachgespräch
         (höchstens 10) | GEWICHTUNG: 25 %
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: HOFA
NAME: Hotelfachmann/Hotelfachfrau
KENNZIFFER: 6136
DAUER_AUSBILDUNG: 3 Jahre (gestreckte Abschlussprüfung)
MODELLBETRIEB: "Hotel Mainblick" (4-Sterne-Stadthotel mit 180 Zimmern,
               Restaurant, Tagungsräumen, Wellness)
BESTEHEN: BESTEHEN_3J
ZUSATZQUALIFIKATION: "Bar und Wein"
LEVEL_1: Abschlussprüfung Teil 1 (nach ca. 18 Monaten, 25 % der Endnote)
  STATION: Aufgaben am Empfang und gastronomische Angebote
    GEWICHTUNG: 25 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 60 für zwei Arbeitsaufgaben inkl.
             situativem Fachgespräch (höchstens 15)
             (ID PRAXIS-HOTEL-T1)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
             FORMAT: 5 ungebundene Aufgaben
             HINWEIS: gleicher Aufgabensatz wie Kaufmann/-frau für
             Hotelmanagement
LEVEL_2: Abschlussprüfung Teil 2 (75 % der Endnote)
  STATION: Veranstaltungen und Food-and-Beverage-Management
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 15 %
    FORMAT: 28–30 gebundene Aufgaben
  STATION: Revenue-Management, Marketing und Verkauf
    ART: SCHRIFTLICH | DAUER: 120 | GEWICHTUNG: 25 %
    FORMAT: 3–4 ungebundene Aufgaben
  STATION: Organisation des Beherbergungsbetriebes
    ART: MÜNDLICH | DAUER: 15 Vorbereitung + höchstens 20 fallbezogenes
         Fachgespräch | GEWICHTUNG: 25 %
    THEMEN: Reservierung, Empfangsbereich oder Housekeeping-Management
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
[/BERUF]

--------------------------------------------------------------------------------
[BERUF]
ID: KHM
NAME: Kaufmann/Kauffrau für Hotelmanagement
KENNZIFFER: 6137
DAUER_AUSBILDUNG: 3 Jahre (gestreckte Abschlussprüfung)
MODELLBETRIEB: "Hotel Mainblick" (wie Hotelfach)
BESTEHEN: BESTEHEN_3J
ZUSATZQUALIFIKATION: "Bar und Wein"
LEVEL_1: Abschlussprüfung Teil 1 (25 % der Endnote)
  STATION: Aufgaben am Empfang und gastronomische Angebote
    GEWICHTUNG: 25 % (davon praktisch 70 %, schriftlich 30 %)
    TEIL A – ART: PRAKTISCH | DAUER: 60 inkl. Fachgespräch (höchstens 15)
    TEIL B – ART: SCHRIFTLICH | DAUER: 60
LEVEL_2: Abschlussprüfung Teil 2 (75 % der Endnote)
  STATION: Warenwirtschaft, Einkauf und Kalkulation
    ART: SCHRIFTLICH | DAUER: 90 | GEWICHTUNG: 15 %
    FORMAT: gebundene und ungebundene Aufgaben
  STATION: Revenue-Management, Marketing und kaufmännische Steuerung
    ART: SCHRIFTLICH | DAUER: 120 | GEWICHTUNG: 25 %
    FORMAT: ungebundene Aufgaben
  STATION: Personalwirtschaft
    ART: MÜNDLICH | DAUER: 15 Vorbereitung + höchstens 20 fallbezogenes
         Fachgespräch | GEWICHTUNG: 25 %
  STATION: Wirtschafts- und Sozialkunde
    ART: SCHRIFTLICH | DAUER: 60 | GEWICHTUNG: 10 %
  HINWEIS: Für Teil 2 lagen keine Original-Aufgabensätze vor. Die Pools
           WEK, RMKS und PERS sind nach der Ausbildungsordnung erstellt.
[/BERUF]

[WELT]
ID: WISO
NAME: Wirtschafts- und Sozialkunde
KENNZIFFER: in allen Berufen Teil der Abschlussprüfung
GEWICHTUNG: 10 % der Abschlussprüfung, schriftlich 60 Minuten,
            ca. 30 gebundene Aufgaben
INHALT: Ausbildung, Arbeitsrecht, Arbeits- und Jugendschutz, Entgelt,
        Sozialversicherung, Mitbestimmung und Tarif, Verbraucher und
        Verträge, Unternehmen, VWL, Weiterbildung, Nachhaltigkeit
FRAGEN: 234 aus dem WiSo-Prüfungstrainer + 10 MC2-Fragen (Prüfungssätze ap-w2324 bis
        ap-s26 und Testprüfungen tp-1 bis tp-5), Level nach Schwierigkeit
        verteilt (Testprüfungen eher Level 1–2, Abschlussprüfungen 2–5)
[/WELT]

================================================================================
5. KONTROLLE UND STATISTIK
================================================================================

Fragen je Welt und Level (MC + Rechnen; Story braucht 20 pro Level,
Rest = Ersatzfragen):

  Welt      L1   L2   L3   L4   L5
  FKG-RS     30   34   36   34   34
  FKG-SG     39   44   47   45   45
  REVA       39   44   47   45   45
  FMSG       39   44   47   45   45
  HOFA       55   61   65   64   64
  KHM        55   61   65   64   64
  FKK        34   38   39   38   38
  KOCH       34   38   39   38   38
  WISO       50   51   52   51   50

Rechenaufgaben je Welt (Level 1–5):
  FKG-RS      0    4    5    5    4
  FKG-SG      0    5    7    7    6
  REVA        0    5    7    7    6
  FMSG        0    5    7    7    6
  HOFA        0    6    9   10    9
  KHM         0    6    9   10    9
  FKK         0    4    5    5    5
  KOCH        0    4    5    5    5
  WISO        1    2    3    2    2

Bosskämpfe: Größe des Fragenpools je Boss (Fragen / davon Rechnen):
  FKG-RS  B1: 22/0  B2: 17/3  B3: 43/11  B4: 73/14
  FKG-SG  B1: 22/3  B2: 52/17  B3: 28/0  B4: 97/20
  REVA    B1: 52/17  B2: 22/0  B3: 52/19  B4: 97/20
  FMSG    B1: 22/3  B2: 61/20  B3: 28/0  B4: 97/20
  HOFA    B1: 40/8  B2: 37/1  B3: 83/24  B4: 137/28
  KHM     B1: 46/19  B2: 46/8  B3: 79/9  B4: 137/28
  FKK     B1: 32/0  B2: 20/3  B3: 61/12  B4: 81/15
  KOCH    B1: 32/0  B2: 49/15  B3: 43/0  B4: 81/15
  WISO    B1: 17/0  B2: 39/1  B3: 15/2  B4: 33/4

Fachwörter: 216 Begriffe in 21 Bereichen: HYG 14, WAR 12, KAL 12, SER 12, GET 12, VER 10, SYS 12, VEA 12, SPE 18, HOT 14, WIS-AUS 8, WIS-ARB 8, WIS-SCH 8, WIS-ENT 8, WIS-SOZ 8, WIS-MIT 8, WIS-VER 8, WIS-UNT 8, WIS-VWL 8, WIS-WEI 8, WIS-NAC 8

Lösungsbuchstaben (erste richtige Antwort): A 176, B 175, C 161, D 165
Richtige Antwort ist die längste: 37 % der MC-Fragen.
  (Das Spiel zeigt die Antworten in zufälliger Reihenfolge. Wer neue
  Fragen schreibt, sollte die falschen Antworten ähnlich lang und
  ähnlich fachlich formulieren.)
Alle IDs eindeutig, jede Frage mit 4 oder 5 Antworten, 1 oder 2
richtigen, Erklärung mit "Laut ..." und Quelle (automatisch geprüft).
Alle Rechenaufgaben wurden per Programm nachgerechnet (Lösung und
Rechenweg in der Erklärung stimmen überein).

================================================================================
6. FRAGENPOOL
================================================================================

--------------------------------------------------------------------------------
# WELT/TAG WARE – LEVEL 1   (Warenwirtschaft, Hygiene, Lager (alle Berufe))
--------------------------------------------------------------------------------
[FRAGE]
ID: WARE-1-001
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Personalhygiene
TYP: MC1
SITUATION: Du beginnst deine erste Schicht in der Küche des Stadtparkhotels.
FRAGE: Was musst du vor Arbeitsbeginn als Erstes tun?
A) Die Hände mit Desinfektionsmittel einreiben, Ringe dürfen bleiben
B) Schmuck an Händen und Unterarmen ablegen und die Hände gründlich waschen
C) Die Hände nur waschen, wenn sie sichtbar schmutzig sind
D) Die Arbeitskleidung erst anziehen, wenn die ersten Gäste kommen
LOESUNG: B
ERKLAERUNG: Laut Hygieneleitlinie des Gastgewerbes beginnt jede Schicht mit
  sauberer Arbeitskleidung, abgelegtem Schmuck und gründlichem Händewaschen.
  Unter Ringen sammeln sich Keime, die Desinfektionsmittel nicht sicher
  erreicht.
QUELLE: Lebensmittelhygiene-Verordnung (LMHV) / Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-1-002
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Personalhygiene
TYP: MC1
SITUATION: Ein Kollege hat seit gestern Durchfall und Erbrechen, möchte aber
  trotzdem in der Küche arbeiten.
FRAGE: Wie ist die Lage richtig zu beurteilen?
A) Er darf nicht mit offenen Lebensmitteln arbeiten und muss das der
   Vorgesetzten melden.
B) Er darf weiterarbeiten, wenn er durchgehend Einmalhandschuhe und
   Mundschutz trägt.
C) Er darf nur am Spülplatz arbeiten und muss das nicht weiter melden.
D) Er darf arbeiten, wenn er sich die Hände nach jedem Toilettengang
   desinfiziert.
LOESUNG: A
ERKLAERUNG: Laut § 42 Infektionsschutzgesetz dürfen Personen mit
  ansteckenden Magen-Darm-Erkrankungen nicht mit Lebensmitteln arbeiten. Sie
  müssen das dem Arbeitgeber melden. Auch der Spülplatz ist ein
  Lebensmittelbereich.
QUELLE: Infektionsschutzgesetz (IfSG) § 42
[/FRAGE]
[FRAGE]
ID: WARE-1-003
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Wundversorgung
TYP: MC1
SITUATION: Beim Schneiden hast du dich leicht in den Finger geschnitten.
FRAGE: Wie versorgst du die kleine Wunde, bevor du weiterarbeitest?
A) Mit einem hautfarbenen Stoffpflaster abdecken und die Hände danach
   gründlich waschen
B) Mit einem sauberen Küchentuch umwickeln und Handschuhe nur bei Fleisch
   tragen
C) Unter kaltes Wasser halten, desinfizieren und ohne Abdeckung
   weiterarbeiten
D) Mit einem wasserdichten, farbigen Pflaster abdecken und einen
   Einmalhandschuh darüber ziehen
LOESUNG: D
ERKLAERUNG: Laut Hygieneleitlinie werden Wunden an den Händen wasserdicht
  und auffällig (meist blau) abgedeckt. Fällt das Pflaster ab, sieht man es
  sofort im Essen. Der Handschuh schützt zusätzlich.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-1-004
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: FIFO
TYP: MC1
SITUATION: Es wird frischer Joghurt geliefert. Im Kühlschrank steht noch
  Joghurt von letzter Woche.
FRAGE: Wie räumst du richtig ein?
A) Neue Ware hinter die ältere Ware stellen
B) Neue Ware vor die ältere Ware stellen, damit sie gesehen wird
C) Alte und neue Ware mischen, damit alles gleich schnell verbraucht wird
D) Alte Ware vorsorglich entsorgen
LOESUNG: A
ERKLAERUNG: Laut FIFO-Prinzip (first in – first out) wird zuerst entnommen,
  was zuerst eingelagert wurde. Deshalb steht ältere Ware vorne.
QUELLE: Grundsätze der Lagerhaltung
[/FRAGE]
[FRAGE]
ID: WARE-1-005
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lagertemperatur
TYP: MC1
SITUATION: Eine Lieferung Tiefkühlgemüse muss eingeräumt werden.
FRAGE: Bei welcher Temperatur muss Tiefkühlware gelagert werden?
A) -18 °C oder kälter
B) -12 °C oder kälter
C) 0 °C bis -5 °C
D) -10 °C oder kälter
LOESUNG: A
ERKLAERUNG: Laut Tiefkühl-Lebensmittelverordnung muss tiefgefrorene Ware
  durchgehend bei -18 °C oder kälter gehalten werden. Nur beim Transport
  sind kurze Schwankungen bis -15 °C erlaubt.
QUELLE: Tiefkühl-Lebensmittelverordnung (TLMV)
[/FRAGE]
[FRAGE]
ID: WARE-1-006
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: MHD und Verbrauchsdatum
TYP: MC1
SITUATION: Auf frischem Geflügel steht "zu verbrauchen bis 12.05.". Heute
  ist der 13.05.
FRAGE: Was gilt für die Ware?
A) Sie darf nicht mehr verwendet werden.
B) Sie darf noch gegart, aber nicht roh verwendet werden.
C) Sie darf nach Geruchs- und Sichtprobe noch verwendet werden.
D) Sie darf noch 2 Tage verwendet werden, wenn sie gekühlt war.
LOESUNG: A
ERKLAERUNG: Laut LMIV Artikel 24 gilt ein abgelaufenes Verbrauchsdatum als
  nicht mehr sicher. Anders als beim Mindesthaltbarkeitsdatum darf die Ware
  nicht mehr verwendet oder verkauft werden.
QUELLE: Lebensmittelinformationsverordnung (LMIV) Art. 24
[/FRAGE]
[FRAGE]
ID: WARE-1-007
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Reinigungsmittel
TYP: MC1
SITUATION: Ein Kollege möchte Entkalker in eine leere Wasserflasche
  umfüllen, damit er handlicher ist.
FRAGE: Wie bewertest du das?
A) Das ist verboten, Reiniger gehören nie in Lebensmittelflaschen.
B) Das ist erlaubt, wenn er den Namen mit Kugelschreiber auf die Flasche
   schreibt.
C) Das ist erlaubt, wenn die Flasche gut ausgespült wurde.
D) Das ist erlaubt, wenn die Flasche nicht im Kühlschrank steht.
LOESUNG: A
ERKLAERUNG: Laut Gefahrstoffverordnung dürfen Gefahrstoffe nicht in
  Behältern aufbewahrt werden, die mit Lebensmitteln verwechselt werden
  können. Unfälle durch Verwechslung sind in Küchen häufig.
QUELLE: Gefahrstoffverordnung / CLP-Verordnung
[/FRAGE]
[FRAGE]
ID: WARE-1-008
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Arbeitskleidung
TYP: MC1
SITUATION: Für die Arbeit in der Küche wählst du deine Schuhe aus.
FRAGE: Welche Schuhe sind vorgeschrieben?
A) Geschlossene, rutschhemmende Sicherheitsschuhe
B) Clogs aus Gummi ohne Fersenriemen
C) Bequeme Hausschuhe, die nur in der Küche getragen werden
D) Saubere Turnschuhe mit offener Ferse
LOESUNG: A
ERKLAERUNG: Laut Regeln der Berufsgenossenschaft (DGUV) für Küchen sind
  geschlossene, rutschhemmende Schuhe Pflicht. Sie schützen vor Ausrutschen,
  heißen Flüssigkeiten und herabfallenden Messern.
QUELLE: Hygieneleitlinie Gastgewerbe / DGUV-Regel Gastronomie
[/FRAGE]
[FRAGE]
ID: WARE-1-009
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Warenannahme
TYP: MC1
SITUATION: Der Lieferant bringt Kisten mit Gemüse und Molkereiprodukten.
FRAGE: Was prüfst du bei der Annahme zuerst?
A) Pünktlichkeit des Lieferanten, Preis auf der Rechnung und Sauberkeit des
   Fahrzeugs
B) Anzahl der Kisten, Stapelhöhe und Sauberkeit der Verpackung
C) Menge laut Lieferschein, Zustand der Ware und Temperatur der Kühlware
D) Preis laut Rechnung, Rabatt und Zahlungsziel des Lieferanten
LOESUNG: C
ERKLAERUNG: Laut HACCP-Konzept ist die Warenannahme ein wichtiger
  Kontrollpunkt. Menge, Qualität, Verpackung und Temperatur werden geprüft
  und dokumentiert, bevor die Ware ins Lager kommt.
QUELLE: Lebensmittelhygiene-Verordnung / HACCP
[/FRAGE]
[FRAGE]
ID: WARE-1-010
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Schädlinge
TYP: MC1
SITUATION: Im Trockenlager entdeckst du angefressene Mehltüten und
  Kotspuren.
FRAGE: Was ist zu tun?
A) Die beschädigten Tüten aussortieren und die übrige Ware weiter verwenden
B) Mausefallen aufstellen und abwarten
C) Das Mehl sieben und für Gebäck verwenden
D) Ware entsorgen, melden, Schädlingsbekämpfer holen, dokumentieren
LOESUNG: D
ERKLAERUNG: Laut EU-Lebensmittelhygieneverordnung 852/2004 müssen Betriebe
  Schädlinge wirksam bekämpfen. Befallene Ware ist zu entsorgen, eine
  Fachfirma wird beauftragt und alles dokumentiert.
QUELLE: Lebensmittelhygiene-Verordnung (EG) Nr. 852/2004
[/FRAGE]
[FRAGE]
ID: WARE-1-011
LEVEL: 1
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Personalhygiene MC2
TYP: MC2
SITUATION: Lena beginnt ihre Schicht in der Küche.
FRAGE: Welche zwei Maßnahmen gehören zur Personalhygiene? (2 Antworten)
A) Hände nur nach dem Toilettengang waschen
B) Arbeitskleidung schon zu Hause anziehen
C) Saubere Arbeitskleidung nur im Betrieb tragen
D) Lange Fingernägel mit Nagellack schützen
E) Schmuck und Uhr vor Arbeitsbeginn ablegen
LOESUNG: C, E
ERKLAERUNG: Laut Hygieneleitlinie und VO (EG) 852/2004 Anhang II müssen
  Schmuck und Uhren abgelegt werden, weil sich darunter Keime sammeln.
  Arbeitskleidung wird nur im Betrieb getragen. Hände wäscht man vor
  Arbeitsbeginn, nach Pausen, nach rohen Lebensmitteln und nach dem
  Toilettengang.
QUELLE: Hygieneleitlinie / VO (EG) 852/2004
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WARE – LEVEL 2   (Warenwirtschaft, Hygiene, Lager (alle Berufe))
--------------------------------------------------------------------------------
[FRAGE]
ID: WARE-2-001
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Kreuzkontamination
TYP: MC1
SITUATION: Auf deinem Arbeitsplatz liegen rohe Hähnchenbrust und ein
  fertiger Salat.
FRAGE: Welche Arbeitsweise verhindert eine Kreuzkontamination?
A) Beides auf demselben Brett schneiden, wenn das Hähnchen danach gut
   durchgegart wird
B) Das Brett nach dem Hähnchen nur mit Küchenpapier abwischen
C) Getrennte Bretter und Messer verwenden und den Arbeitsplatz zwischendurch
   reinigen
D) Erst den Salat, dann das Hähnchen auf demselben Brett schneiden, ohne
   Reinigung
LOESUNG: C
ERKLAERUNG: Laut Hygieneleitlinie gelangen bei Kreuzkontamination Keime von
  rohen Lebensmitteln auf verzehrfertige Speisen. Getrennte, farbig
  gekennzeichnete Bretter und Reinigung verhindern das. Der Salat wird nicht
  mehr erhitzt.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-2-002
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lagertemperatur
TYP: MC1
SITUATION: Im Kühlhaus werden Hackfleisch, Geflügel und Milchprodukte
  gelagert.
FRAGE: Bei welcher Höchsttemperatur ist Hackfleisch zu lagern?
A) +5 °C
B) +2 °C
C) +7 °C
D) +4 °C
LOESUNG: B
ERKLAERUNG: Laut VO (EG) Nr. 853/2004 ist Hackfleisch höchstens bei +2 °C zu
  lagern, weil es durch die große Oberfläche besonders schnell verdirbt. Für
  frisches Geflügel gelten höchstens +4 °C.
QUELLE: VO (EG) Nr. 853/2004 / DIN 10508
[/FRAGE]
[FRAGE]
ID: WARE-2-003
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Eier
TYP: MC1
SITUATION: Auf einem Ei steht der Code 0-DE-1234561.
FRAGE: Was bedeutet die erste Ziffer 0?
A) Das Ei wurde am Legetag verpackt.
B) Das Ei ist aus Bio-Haltung.
C) Das Ei ist Gewichtsklasse S.
D) Das Ei stammt aus Freilandhaltung.
LOESUNG: B
ERKLAERUNG: Laut EU-Vermarktungsnorm für Eier steht die erste Ziffer für die
  Haltungsform: 0 = ökologisch, 1 = Freiland, 2 = Boden, 3 = Käfig
  (Kleingruppe). Danach folgen Land und Betrieb.
QUELLE: Vermarktungsnormen für Eier (VO (EG) Nr. 589/2008)
[/FRAGE]
[FRAGE]
ID: WARE-2-004
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Allergene
TYP: MC1
SITUATION: Auf der Tageskarte soll die Allergenkennzeichnung ergänzt werden.
FRAGE: Welche Zutat gehört NICHT zu den 14 kennzeichnungspflichtigen
  Hauptallergenen?
A) Sesam
B) Senf
C) Sellerie
D) Tomaten
LOESUNG: D
ERKLAERUNG: Laut LMIV Anhang II gibt es 14 Hauptallergene, darunter
  Sellerie, Senf, Sesam, Gluten, Eier, Milch, Nüsse und Fisch. Tomaten
  gehören nicht dazu, auch wenn manche Menschen sie nicht vertragen.
QUELLE: Lebensmittelinformationsverordnung (LMIV) Anhang II
[/FRAGE]
[FRAGE]
ID: WARE-2-005
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Reinigung und Desinfektion
TYP: MC1
SITUATION: Am Abend wird die Arbeitsfläche gereinigt und desinfiziert.
FRAGE: Welche Reihenfolge ist richtig?
A) Reinigen – desinfizieren – grob säubern – nachspülen bzw. trocknen lassen
B) Grob säubern – reinigen – zwischenspülen – desinfizieren – trocknen
   lassen
C) Grob säubern – desinfizieren – reinigen – zwischenspülen – trocknen
   lassen
D) Grob säubern – reinigen – desinfizieren – trocknen lassen –
   zwischenspülen
LOESUNG: B
ERKLAERUNG: Laut Hygieneleitlinie wirkt Desinfektionsmittel nur auf sauberen
  Flächen. Schmutz und Fett würden die Keime schützen. Deshalb wird erst
  gereinigt und gespült, dann desinfiziert.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-2-006
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lagerung Kühlraum
TYP: MC1
SITUATION: Im Kühlraum sollen rohes Fleisch, Desserts und gegarte Beilagen
  gelagert werden.
FRAGE: Wie ordnest du die Regale richtig?
A) Verzehrfertige Speisen oben, rohes Fleisch abgedeckt ganz unten
B) Desserts direkt auf den Boden, damit sie nicht umfallen
C) Alles nach Größe sortiert, Abdecken ist bei Kühlung nicht nötig
D) Rohes Fleisch oben, damit es am kältesten liegt
LOESUNG: A
ERKLAERUNG: Laut Hygieneleitlinie darf Fleischsaft nie auf verzehrfertige
  Speisen tropfen. Deshalb liegt rohe Ware unten und alles ist abgedeckt.
  Auf dem Boden wird gar nichts gelagert.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-2-007
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Warenanforderung
TYP: MC1
SITUATION: Für den Abendservice brauchst du aus dem Magazin 2 Kisten
  Mineralwasser.
FRAGE: Welcher Beleg dokumentiert die Entnahme aus dem Lager?
A) Wareneingangsschein (Annahmeprotokoll)
B) Lieferschein des Lieferanten
C) Bestellschein (Bestellvorschlag)
D) Warenanforderungsschein
LOESUNG: D
ERKLAERUNG: Laut Grundsätzen der Warenwirtschaft wird jede Entnahme mit
  einem Warenanforderungsschein belegt. So stimmen Lagerbestand und
  Lagerkartei überein und Verbräuche sind nachvollziehbar.
QUELLE: Grundsätze der Warenwirtschaft
[/FRAGE]
[FRAGE]
ID: WARE-2-008
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Mängelrüge
TYP: MC1
SITUATION: Bei der Lieferung stellst du fest, dass 3 Kisten Tomaten
  Druckstellen und Schimmel haben.
FRAGE: Wann muss der Betrieb diesen offenen Mangel melden?
A) Erst bei Bezahlung der Rechnung im Rahmen des Zahlungsziels
B) Innerhalb von 14 Tagen nach Lieferung
C) Unverzüglich, also sofort bei der Annahme bzw. Prüfung
D) Innerhalb der zweijährigen Gewährleistungsfrist
LOESUNG: C
ERKLAERUNG: Laut § 377 HGB muss ein Kaufmann offene Mängel unverzüglich
  rügen, sonst gilt die Ware als genehmigt. Am besten wird der Mangel gleich
  auf dem Lieferschein vermerkt.
QUELLE: Handelsgesetzbuch (HGB) § 377
[/FRAGE]
[FRAGE]
ID: WARE-2-009
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Infektionsschutz Belehrung
TYP: MC1
SITUATION: Eine neue Aushilfe soll am Wochenende im Frühstücksservice mit
  offenen Lebensmitteln arbeiten.
FRAGE: Was braucht sie vor dem ersten Arbeitstag?
A) Ein ärztliches Attest über ihre Gesundheit, das nicht älter als 1 Jahr
   ist
B) Einen Erste-Hilfe-Kurs
C) Eine Belehrung nach § 43 IfSG, nicht älter als 3 Monate
D) Nur eine mündliche Einweisung durch den Küchenchef
LOESUNG: C
ERKLAERUNG: Laut § 43 Infektionsschutzgesetz braucht jeder, der erstmals mit
  Lebensmitteln arbeitet, die Bescheinigung über die Erstbelehrung
  (Gesundheitsamt oder beauftragter Arzt). Sie darf bei Arbeitsbeginn
  höchstens 3 Monate alt sein.
QUELLE: Infektionsschutzgesetz (IfSG) § 43
[/FRAGE]
[FRAGE]
ID: WARE-2-010
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Arbeitssicherheit
TYP: MC1
SITUATION: Ein Kollege trägt eine schwere Getränkekiste aus dem Keller.
FRAGE: Welche Hebetechnik schont den Rücken?
A) Beim Anheben den Oberkörper drehen
B) Mit gestreckten Beinen und rundem Rücken schnell anheben
C) Last weit vom Körper halten, damit sie nicht schmutzig macht
D) Aus den Knien heben, Rücken gerade, Last nah am Körper
LOESUNG: D
ERKLAERUNG: Laut Regeln der Berufsgenossenschaft (DGUV) werden Lasten mit
  geradem Rücken aus den Knien gehoben und nah am Körper getragen. Drehen
  unter Last schadet den Bandscheiben.
QUELLE: DGUV-Regeln / Arbeitsschutzgesetz
[/FRAGE]
[FRAGE]
ID: WARE-2-011
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Wareneingang MC2
TYP: MC2
SITUATION: Eine Lieferung Tiefkühlware kommt an.
FRAGE: Welche zwei Prüfungen sind bei der Annahme Pflicht? (2 Antworten)
A) Temperatur der Ware messen
B) Menge mit dem Lieferschein vergleichen
C) Nur die Anzahl der Paletten zählen
D) Die Rechnung sofort bar bezahlen
E) Preis mit der Speisekarte vergleichen
LOESUNG: A, B
ERKLAERUNG: Laut Warenwirtschaft und HGB § 377 muss die Ware unverzüglich
  geprüft werden: Menge, Zustand und bei Kühl- und Tiefkühlware die
  Temperatur (Tiefkühlware höchstens -18 °C). Mängel werden auf dem
  Lieferschein vermerkt.
QUELLE: Warenwirtschaft / HGB § 377
[/FRAGE]
[FRAGE]
ID: WARE-2-012
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Prozentrechnung Rabatt
TYP: RECHNEN
SITUATION: Ein Lieferant bietet Servietten für 240,00 € netto an und gewährt
  15 % Rabatt.
FRAGE: Wie viel Euro beträgt der Rabatt?
EINHEIT: €
LOESUNG: 36,00
TOLERANZ: 0,01
TIPP: Rabatt = Listenpreis x Prozentsatz : 100
ERKLAERUNG: Laut kaufmännischem Rechnen: 240,00 € x 15 : 100 = 36,00 €.
QUELLE: Kaufmännisches Rechnen
[/FRAGE]
[FRAGE]
ID: WARE-2-013
LEVEL: 2
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Mindestbestand
TYP: RECHNEN
SITUATION: Täglich werden 12 Flaschen Olivenöl verbraucht. Die Lieferzeit
  beträgt 4 Tage, der eiserne Bestand 10 Flaschen.
FRAGE: Bei welchem Bestand (Meldebestand) muss nachbestellt werden?
EINHEIT: Flaschen
LOESUNG: 58
TOLERANZ: 0
TIPP: Meldebestand = Tagesverbrauch x Lieferzeit + Mindestbestand
ERKLAERUNG: Laut Lagerkennzahlen: 12 x 4 + 10 = 58 Flaschen.
QUELLE: Lagerkennzahlen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WARE – LEVEL 3   (Warenwirtschaft, Hygiene, Lager (alle Berufe))
--------------------------------------------------------------------------------
[FRAGE]
ID: WARE-3-001
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: HACCP
TYP: MC1
SITUATION: Der Betrieb überarbeitet sein Eigenkontrollsystem.
FRAGE: Was ist ein kritischer Kontrollpunkt (CCP) im HACCP-Konzept?
A) Jeder Ort, an dem Lebensmittel gelagert oder verarbeitet werden, z. B.
   das Trockenlager
B) Die regelmäßige amtliche Kontrolle durch die Lebensmittelüberwachung im
   Betrieb
C) Ein Arbeitsschritt, bei dem die Hygiene nur durch Sichtkontrolle geprüft
   wird, z. B. die Reinigung
D) Ein Prozessschritt, an dem eine Gefahr gezielt beherrscht werden muss, z.
   B. die Kerntemperatur beim Garen
LOESUNG: D
ERKLAERUNG: Laut Artikel 5 der VO (EG) 852/2004 müssen Betriebe ein HACCP-
  Konzept haben. Ein CCP ist ein Schritt, an dem eine Gefahr verhindert oder
  auf ein sicheres Maß gesenkt wird, mit Grenzwert und Kontrolle.
QUELLE: VO (EG) Nr. 852/2004 Art. 5
[/FRAGE]
[FRAGE]
ID: WARE-3-002
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Heißhalten
TYP: MC1
SITUATION: Am Mittagsbuffet stehen warme Speisen in Chafing Dishes.
FRAGE: Welche Mindesttemperatur müssen die Speisen haben?
A) 50 °C
B) 65 °C
C) 80 °C
D) 55 °C
LOESUNG: B
ERKLAERUNG: Laut DIN 10508 und Hygieneleitlinie müssen warm gehaltene
  Speisen mindestens 65 °C haben. Darunter können sich Keime wie Bacillus
  cereus vermehren. Höhere Temperaturen sind möglich, schaden aber der
  Qualität.
QUELLE: DIN 10508 / Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-3-003
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Abkühlen
TYP: MC1
SITUATION: Ein großer Topf Gulasch soll für morgen abgekühlt werden.
FRAGE: Wie kühlst du hygienisch richtig ab?
A) Im großen Topf in den Tiefkühler stellen, weil dort die Temperatur am
   schnellsten sinkt
B) Im großen Topf mit Deckel auf der Arbeitsfläche lassen, bis er handwarm
   ist, dann kühlen
C) In flache Gastronormbehälter umfüllen und schnell herunterkühlen, z. B.
   im Schnellkühler
D) Den heißen Topf sofort mit Deckel in den Kühlraum stellen, damit die
   Kühlkette nicht unterbrochen wird
LOESUNG: C
ERKLAERUNG: Laut Hygieneleitlinie müssen Speisen schnell durch den
  kritischen Bereich zwischen etwa 65 °C und 10 °C gebracht werden. Flache
  Behälter kühlen viel schneller ab als große Töpfe. Heiße Töpfe im Kühlraum
  erwärmen die übrige Ware.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-3-004
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Meldebestand
TYP: MC1
SITUATION: Täglich werden 6 Liter Sahne verbraucht. Die Lieferzeit beträgt 3
  Tage, der Mindestbestand 8 Liter.
FRAGE: Bei welchem Bestand muss nachbestellt werden (Meldebestand)?
A) 26 Liter
B) 34 Liter
C) 24 Liter
D) 18 Liter
LOESUNG: A
ERKLAERUNG: Laut Formel der Lagerhaltung gilt: Meldebestand = Tagesverbrauch
  x Lieferzeit + Mindestbestand = 6 x 3 + 8 = 26 Liter.
QUELLE: Grundsätze der Lagerhaltung
[/FRAGE]
[FRAGE]
ID: WARE-3-005
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Durchschnittlicher Lagerbestand
TYP: MC1
SITUATION: Lagerkartei Orangensaft: Anfangsbestand 30 Flaschen,
  Monatsendbestände Jan 24, Feb 18, Mär 36, Apr 22.
FRAGE: Wie hoch ist der durchschnittliche Lagerbestand? (Formel:
  Anfangsbestand + 4 Endbestände, geteilt durch 5)
A) 26 Flaschen
B) 32,5 Flaschen
C) 130 Flaschen
D) 25 Flaschen
LOESUNG: A
ERKLAERUNG: Laut Formel gilt: (30 + 24 + 18 + 36 + 22) : 5 = 130 : 5 = 26
  Flaschen. Wer nur durch 4 teilt, erhält ein falsches Ergebnis.
QUELLE: Grundsätze der Lagerkennzahlen
[/FRAGE]
[FRAGE]
ID: WARE-3-006
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Allergeninformation lose Ware
TYP: MC1
SITUATION: Ein Gast fragt im Restaurant nach Allergenen im Tagesgericht.
FRAGE: Welche Form der Allergeninformation ist bei loser Ware zulässig?
A) Eine Kennzeichnung ist nur bei vorverpackter Ware vorgeschrieben, nicht
   bei loser Ware
B) Ein allgemeiner Hinweis "Unsere Speisen können Allergene enthalten" auf
   der Karte
C) Mündliche Auskunft, wenn eine schriftliche Dokumentation vorliegt und auf
   Nachfrage einsehbar ist
D) Mündliche Auskunft durch den Koch, der die Rezepte kennt, ohne
   schriftliche Unterlage
LOESUNG: C
ERKLAERUNG: Laut LMIDV dürfen Allergene bei loser Ware auch mündlich
  mitgeteilt werden. Dann muss aber eine schriftliche Dokumentation
  vorhanden sein und es braucht einen deutlichen Hinweis darauf.
QUELLE: Lebensmittelinformations-Durchführungsverordnung (LMIDV)
[/FRAGE]
[FRAGE]
ID: WARE-3-007
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Inventur
TYP: MC1
SITUATION: Zum Jahresende werden im Hotel alle Bestände gezählt.
FRAGE: Warum ist die Inventur gesetzlich vorgeschrieben?
A) Weil die IHK die Bestände zur Überprüfung der Ausbildungsbetriebe
   anfordert
B) Weil das Gesundheitsamt die Lagerbestände und Haltbarkeitsdaten jährlich
   kontrolliert
C) Weil der Wareneinsatz sonst nicht für die Mehrwertsteuererklärung
   berechnet werden kann
D) Weil Kaufleute zum Jahresabschluss ihr Vermögen und ihre Schulden genau
   feststellen müssen
LOESUNG: D
ERKLAERUNG: Laut § 240 HGB muss jeder Kaufmann zu Beginn und am Ende jedes
  Geschäftsjahres ein Inventar aufstellen. Die Inventur ist die körperliche
  Bestandsaufnahme dafür.
QUELLE: Handelsgesetzbuch (HGB) § 240
[/FRAGE]
[FRAGE]
ID: WARE-3-008
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Eier lagern
TYP: MC1
SITUATION: Für das Frühstück wird eine größere Menge Eier eingelagert.
FRAGE: Ab welchem Tag nach dem Legen müssen Eier gekühlt werden?
A) Ab dem 28. Tag
B) Ab dem 18. Tag
C) Ab dem 7. Tag
D) Gar nicht, Eier werden immer ungekühlt gelagert
LOESUNG: B
ERKLAERUNG: Laut Tierische Lebensmittel-Hygieneverordnung müssen Eier ab dem
  18. Tag nach dem Legen bei +5 bis +8 °C gekühlt werden. Das
  Mindesthaltbarkeitsdatum liegt bei höchstens 28 Tagen nach dem Legen.
QUELLE: Vermarktungsnormen für Eier / Tierische Lebensmittel-
  Hygieneverordnung
[/FRAGE]
[FRAGE]
ID: WARE-3-009
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Bestellmenge
TYP: MC1
SITUATION: Der Höchstbestand für Rapsöl beträgt 80 Liter, im Lager sind noch
  23 Liter. Öl gibt es nur in 10-Liter-Kanistern.
FRAGE: Wie viele Kanister darfst du höchstens bestellen?
A) 5 Kanister
B) 8 Kanister
C) 57 Kanister
D) 6 Kanister
LOESUNG: A
ERKLAERUNG: Laut Lagerplanung darf der Höchstbestand nicht überschritten
  werden: 80 – 23 = 57 Liter Platz. 57 : 10 = 5,7, also höchstens 5
  Kanister. Mit 6 Kanistern wären es 83 Liter.
QUELLE: Grundsätze der Lagerhaltung
[/FRAGE]
[FRAGE]
ID: WARE-3-010
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Temperaturkontrolle
TYP: MC1
SITUATION: Morgens zeigt das Thermometer im Kühlraum +11 °C. Gestern Abend
  waren es +3 °C.
FRAGE: Was ist die richtige Reaktion?
A) Die Kühlung kurz ausschalten und neu starten, dann die Ware normal
   weiterverwenden
B) Die Ware in den Tiefkühler umräumen und die Temperatur am nächsten Tag
   erneut prüfen
C) Die Temperatur in die Liste eintragen und bei der nächsten Kontrolle
   wieder messen
D) Vorgesetzte informieren, Ware prüfen, Technik rufen, dokumentieren
LOESUNG: D
ERKLAERUNG: Laut HACCP-Konzept muss bei einer Grenzwertüberschreitung eine
  Korrekturmaßnahme folgen. Die Ware wird bewertet (ggf. entsorgt), der
  Fehler behoben und alles dokumentiert.
QUELLE: HACCP / VO (EG) Nr. 852/2004
[/FRAGE]
[FRAGE]
ID: WARE-3-011
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Allergene MC2
TYP: MC2
SITUATION: Eine Speise enthält Weizenmehl, Sahne, Zucker, Äpfel und Zimt.
FRAGE: Welche zwei Zutaten sind Hauptallergene nach LMIV? (2 Antworten)
A) Weizenmehl
B) Sahne
C) Zimt
D) Äpfel
E) Zucker
LOESUNG: A, B
ERKLAERUNG: Laut LMIV Anhang II gehören glutenhaltiges Getreide (Weizen) und
  Milch einschließlich Laktose (Sahne) zu den 14 Hauptallergenen. Zucker,
  Äpfel und Zimt sind nicht kennzeichnungspflichtig.
QUELLE: LMIV Anhang II
[/FRAGE]
[FRAGE]
ID: WARE-3-012
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Bezugspreis
TYP: RECHNEN
SITUATION: Listenpreis 800,00 €, Rabatt 10 %, Skonto 2 %, Bezugskosten 25,00
  €.
FRAGE: Wie hoch ist der Bezugspreis (Einstandspreis)?
EINHEIT: €
LOESUNG: 730,60
TOLERANZ: 0,01
TIPP: Listenpreis – Rabatt = Zieleinkaufspreis – Skonto = Bareinkaufspreis +
  Bezugskosten
ERKLAERUNG: Laut Bezugskalkulation: 800,00 € – 10 % = 720,00 €; – 2 % Skonto
  = 705,60 €; + 25,00 € = 730,60 €.
QUELLE: Kaufmännisches Rechnen (Bezugskalkulation)
[/FRAGE]
[FRAGE]
ID: WARE-3-013
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Durchschnittlicher Lagerbestand
TYP: RECHNEN
SITUATION: Jahresanfangsbestand Wein: 4.200 €. Die 12 Monatsendbestände
  ergeben zusammen 50.400 €.
FRAGE: Wie hoch ist der durchschnittliche Lagerbestand in €?
EINHEIT: €
LOESUNG: 4.200,00
TOLERANZ: 0,01
TIPP: Ø Bestand = (Anfangsbestand + 12 Monatsendbestände) : 13
ERKLAERUNG: Laut Lagerkennzahlen: (4.200 € + 50.400 €) : 13 = 4.200,00 €.
QUELLE: Lagerkennzahlen
[/FRAGE]
[FRAGE]
ID: WARE-3-014
LEVEL: 3
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Umschlagshäufigkeit
TYP: RECHNEN
SITUATION: Wareneinsatz Getränke im Jahr: 63.000 €. Durchschnittlicher
  Lagerbestand: 4.500 €.
FRAGE: Wie oft wird das Lager im Jahr umgeschlagen?
EINHEIT: mal
LOESUNG: 14
TOLERANZ: 0
TIPP: Umschlagshäufigkeit = Wareneinsatz : Ø Lagerbestand
ERKLAERUNG: Laut Lagerkennzahlen: 63.000 € : 4.500 € = 14 mal.
QUELLE: Lagerkennzahlen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WARE – LEVEL 4   (Warenwirtschaft, Hygiene, Lager (alle Berufe))
--------------------------------------------------------------------------------
[FRAGE]
ID: WARE-4-001
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Bezugspreis
TYP: MC1
SITUATION: Ein Lieferant bietet Servietten an: Listenpreis 600 €, 10 %
  Rabatt, 2 % Skonto, Versand 18 €.
FRAGE: Wie hoch ist der Bezugspreis?
A) 546,00 €
B) 547,20 €
C) 558,00 €
D) 525,20 €
LOESUNG: B
ERKLAERUNG: Laut Schema der Bezugskalkulation: 600 € – 10 % = 540 €
  (Zieleinkaufspreis), – 2 % Skonto (10,80 €) = 529,20 € (Bareinkaufspreis),
  + 18 € Bezugskosten = 547,20 € Bezugspreis.
QUELLE: Grundsätze der Bezugskalkulation
[/FRAGE]
[FRAGE]
ID: WARE-4-002
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Angebotsvergleich
TYP: MC1
SITUATION: Angebot A: 1,80 €/kg, frei Haus. Angebot B: 1,65 €/kg, Fracht 40
  € pauschal. Benötigt werden 200 kg.
FRAGE: Welche Aussage ist richtig?
A) Angebot B ist um 30 € günstiger.
B) Angebot B ist um 10 € günstiger.
C) Beide Angebote kosten gleich viel.
D) Angebot A ist um 10 € günstiger.
LOESUNG: D
ERKLAERUNG: Laut Angebotsvergleich zählt der Bezugspreis: A = 200 x 1,80 € =
  360 €. B = 200 x 1,65 € = 330 € + 40 € = 370 €. A ist also 10 € günstiger,
  obwohl der Kilopreis höher ist.
QUELLE: Grundsätze der Bezugskalkulation
[/FRAGE]
[FRAGE]
ID: WARE-4-003
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Lagerumschlag
TYP: MC1
SITUATION: Der Wareneinsatz im Weinlager betrug im Jahr 72.000 €, der
  durchschnittliche Lagerbestand 12.000 €.
FRAGE: Wie hoch ist die durchschnittliche Lagerdauer (Jahr = 360 Tage)?
A) 6 Tage
B) 30 Tage
C) 60 Tage
D) 120 Tage
LOESUNG: C
ERKLAERUNG: Laut Kennzahlenformel: Umschlagshäufigkeit = 72.000 : 12.000 =
  6. Durchschnittliche Lagerdauer = 360 : 6 = 60 Tage.
QUELLE: Grundsätze der Lagerkennzahlen
[/FRAGE]
[FRAGE]
ID: WARE-4-004
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lagerkennzahlen Bewertung
TYP: MC1
SITUATION: Die Umschlagshäufigkeit im Getränkelager ist von 12 auf 8
  gesunken.
FRAGE: Was bedeutet das für den Betrieb?
A) Die Ware wird häufiger nachbestellt, dadurch steigen nur die
   Bestellkosten.
B) Der Lagerbestand ist gesunken, deshalb droht eine Lieferlücke bei
   Hauptartikeln.
C) Die Ware wird schneller verkauft, dadurch sinken Lagerkosten und
   Kapitalbindung.
D) Die Ware liegt länger im Lager, es ist mehr Kapital gebunden und das
   Verderbrisiko steigt.
LOESUNG: D
ERKLAERUNG: Laut Lagerkennzahlen bedeutet eine niedrigere
  Umschlagshäufigkeit eine längere Lagerdauer (hier 45 statt 30 Tage). Das
  bindet Geld, verursacht Lagerkosten und erhöht das Risiko von Schwund.
QUELLE: Grundsätze der Lagerkennzahlen
[/FRAGE]
[FRAGE]
ID: WARE-4-005
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Versteckter Mangel
TYP: MC1
SITUATION: Zwei Wochen nach der Lieferung stellt sich heraus, dass eine
  Kaffeemaschine einen inneren Defekt hat, der vorher nicht erkennbar war.
FRAGE: Was muss der Betrieb tun?
A) Bis zum Ende der 2-jährigen Gewährleistung warten und dann rügen
B) Den Kaufpreis sofort eigenständig um die Hälfte kürzen
C) Den Mangel sofort nach Entdeckung beim Lieferanten rügen
D) Nichts mehr, weil die Ware bei Lieferung nicht gerügt wurde
LOESUNG: C
ERKLAERUNG: Laut § 377 HGB müssen versteckte Mängel unverzüglich nach ihrer
  Entdeckung gerügt werden. Die Gewährleistung beträgt nach § 438 BGB
  grundsätzlich 2 Jahre. Zuerst kann der Betrieb Nacherfüllung verlangen.
QUELLE: BGB § 438 / HGB § 377
[/FRAGE]
[FRAGE]
ID: WARE-4-006
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: CCP Grenzwerte
TYP: MC1
SITUATION: Für den CCP "Garen von Geflügel" wird im HACCP-Plan ein Grenzwert
  festgelegt.
FRAGE: Welcher Eintrag ist fachlich richtig?
A) Kerntemperatur mindestens 55 °C für 2 Minuten, mit Einstichthermometer
   messen
B) Oberflächentemperatur 72 °C, mit Infrarotthermometer messen und
   dokumentieren
C) Kerntemperatur mind. 72 °C für 2 Minuten, mit Einstichthermometer messen
D) Kerntemperatur mindestens 65 °C für 10 Minuten, Kontrolle durch Anschnitt
LOESUNG: C
ERKLAERUNG: Laut gängiger Hygieneleitlinie werden Salmonellen bei einer
  Kerntemperatur von mindestens 72 °C über 2 Minuten sicher abgetötet. Ein
  CCP braucht einen messbaren Grenzwert und eine Dokumentation.
QUELLE: HACCP / Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-4-007
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Kennzeichnung Zusatzstoffe
TYP: MC1
SITUATION: Auf der Speisekarte steht hinter dem Kartoffelsalat eine Fußnote
  "mit Konservierungsstoff".
FRAGE: Warum ist diese Angabe nötig?
A) Bestimmte Zusatzstoffe müssen auch bei loser Ware auf der Karte kenntlich
   gemacht werden.
B) Sie ersetzt die Kennzeichnung der 14 Hauptallergene auf der Karte.
C) Sie ist eine freiwillige Angabe, die auf die längere Haltbarkeit
   hinweisen soll.
D) Sie ist nur vorgeschrieben, wenn der Salat vorverpackt verkauft wird.
LOESUNG: A
ERKLAERUNG: Laut Lebensmittelzusatzstoff-Durchführungsverordnung müssen
  Zusatzstoffe wie Konservierungsstoffe, Farbstoffe oder
  Geschmacksverstärker auch bei loser Ware, z. B. auf der Speisekarte,
  angegeben werden. Die Allergenkennzeichnung ist zusätzlich nötig.
QUELLE: Lebensmittelzusatzstoff-Durchführungsverordnung (LMZDV)
[/FRAGE]
[FRAGE]
ID: WARE-4-008
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Inventurdifferenz
TYP: MC1
SITUATION: Laut Kassensystem müssten 64 Flaschen Apfelschorle im Lager sein.
  Gezählt werden 56.
FRAGE: Wie hoch ist die Inventurdifferenz in Prozent des Sollbestands?
A) 87,5 %
B) 8,0 %
C) 12,5 %
D) 14,3 %
LOESUNG: C
ERKLAERUNG: Laut Kennzahlenrechnung: 64 – 56 = 8 Flaschen Differenz. 8 : 64
  x 100 = 12,5 %. Grundwert ist der Sollbestand, nicht der gezählte Bestand
  (sonst 14,3 %).
QUELLE: Grundsätze der Warenwirtschaft
[/FRAGE]
[FRAGE]
ID: WARE-4-009
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lieferantenauswahl
TYP: MC1
SITUATION: Ein neuer Lieferant für Fisch wird gesucht. Zwei Angebote haben
  fast denselben Preis.
FRAGE: Welches Kriterium ist für die Entscheidung bei Frischfisch besonders
  wichtig?
A) Zuverlässige Kühlkette und Lieferpünktlichkeit
B) Möglichst lange Zahlungsziele
C) Die Anzahl der Mitarbeiter des Lieferanten
D) Die Farbe der Lieferfahrzeuge
LOESUNG: A
ERKLAERUNG: Laut Grundsätzen der Beschaffung zählen neben dem Preis vor
  allem Qualität und Zuverlässigkeit. Bei Frischfisch ist eine lückenlose
  Kühlkette entscheidend für Sicherheit und Qualität.
QUELLE: Grundsätze der Beschaffung
[/FRAGE]
[FRAGE]
ID: WARE-4-010
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Rückverfolgbarkeit
TYP: MC1
SITUATION: Das Gesundheitsamt fragt nach einem Rückruf, von welchem
  Lieferanten die Eier vom 3. März stammen.
FRAGE: Welche Pflicht hat der Betrieb?
A) Er muss nachweisen können, von wem er die Ware bezogen hat (eine Stufe
   zurück).
B) Er muss nachweisen, an welche Gäste er das Fleisch verkauft hat (eine
   Stufe vor).
C) Er muss den gesamten Weg bis zum Erzeugerbetrieb selbst dokumentieren.
D) Er muss nur die Rechnungen der letzten drei Monate aufbewahren.
LOESUNG: A
ERKLAERUNG: Laut Artikel 18 der VO (EG) 178/2002 müssen Lebensmittelbetriebe
  ihre Lieferanten (eine Stufe zurück) und gewerblichen Abnehmer nachweisen
  können. Lieferscheine und Rechnungen sind dafür wichtig.
QUELLE: VO (EG) Nr. 178/2002 Art. 18
[/FRAGE]
[FRAGE]
ID: WARE-4-011
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Lagerkennzahlen MC2
TYP: MC2
SITUATION: Die Umschlagshäufigkeit des Weinlagers ist von 6 auf 4 gesunken.
FRAGE: Welche zwei Folgen hat das? (2 Antworten)
A) Die durchschnittliche Lagerdauer steigt.
B) Im Lager ist mehr Kapital gebunden.
C) Die Lagerdauer bleibt unverändert.
D) Der Wein wird schneller verkauft.
E) Die Lagerkosten sinken deutlich.
LOESUNG: A, B
ERKLAERUNG: Laut Lagerkennzahlen ist die Lagerdauer = 360 :
  Umschlagshäufigkeit. Sie steigt von 60 auf 90 Tage. Ware liegt länger,
  dadurch ist mehr Kapital gebunden und die Lagerkosten steigen.
QUELLE: Warenwirtschaft (Lagerkennzahlen)
[/FRAGE]
[FRAGE]
ID: WARE-4-012
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Lagerdauer
TYP: RECHNEN
SITUATION: Die Umschlagshäufigkeit für Spirituosen beträgt 8.
FRAGE: Wie viele Tage liegt eine Flasche durchschnittlich im Lager (Jahr =
  360 Tage)?
EINHEIT: Tage
LOESUNG: 45
TOLERANZ: 0
TIPP: Ø Lagerdauer = 360 : Umschlagshäufigkeit
ERKLAERUNG: Laut Lagerkennzahlen: 360 : 8 = 45 Tage.
QUELLE: Lagerkennzahlen
[/FRAGE]
[FRAGE]
ID: WARE-4-013
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Skonto-Ersparnis
TYP: RECHNEN
SITUATION: Rechnungsbetrag 3.450,00 €, zahlbar in 30 Tagen netto oder
  innerhalb von 10 Tagen mit 3 % Skonto.
FRAGE: Wie viel Euro spart der Betrieb bei Zahlung mit Skonto?
EINHEIT: €
LOESUNG: 103,50
TOLERANZ: 0,01
TIPP: Skonto = Rechnungsbetrag x Skontosatz : 100
ERKLAERUNG: Laut kaufmännischem Rechnen: 3.450,00 € x 3 : 100 = 103,50 €.
QUELLE: Kaufmännisches Rechnen
[/FRAGE]
[FRAGE]
ID: WARE-4-014
LEVEL: 4
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Lagerzinsen
TYP: RECHNEN
SITUATION: Ø Lagerbestand 6.000 €, Lagerdauer 45 Tage, Zinssatz 8 % pro
  Jahr.
FRAGE: Wie hoch sind die Lagerzinsen (Jahr = 360 Tage)?
EINHEIT: €
LOESUNG: 60,00
TOLERANZ: 0,01
TIPP: Zinsen = Kapital x Zinssatz x Tage : (100 x 360)
ERKLAERUNG: Laut Lagerkennzahlen: 6.000 € x 8 x 45 : (100 x 360) = 60,00 €.
QUELLE: Lagerkennzahlen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WARE – LEVEL 5   (Warenwirtschaft, Hygiene, Lager (alle Berufe))
--------------------------------------------------------------------------------
[FRAGE]
ID: WARE-5-001
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Bezugskalkulation rückwärts
TYP: MC1
SITUATION: Der Bareinkaufspreis für eine Lieferung Tischwäsche beträgt 1.176
  €. Der Lieferant hatte 2 % Skonto gewährt.
FRAGE: Wie hoch war der Zieleinkaufspreis?
A) 1.152,48 €
B) 1.180,00 €
C) 1.199,52 €
D) 1.200,00 €
LOESUNG: D
ERKLAERUNG: Laut Bezugskalkulation ist der Bareinkaufspreis 98 % des
  Zieleinkaufspreises. Also: 1.176 € : 98 x 100 = 1.200 €. Wer 2 % auf 1.176
  € aufschlägt (1.199,52 €), rechnet vom falschen Grundwert.
QUELLE: Grundsätze der Bezugskalkulation
[/FRAGE]
[FRAGE]
ID: WARE-5-002
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Putzverlust Bestellung
TYP: MC1
SITUATION: Für 60 Portionen Spargel brauchst du je 250 g geschälten Spargel.
  Der Schälverlust beträgt 25 %.
FRAGE: Wie viel kg ungeschälten Spargel musst du bestellen?
A) 20 kg
B) 18 kg
C) 18,75 kg
D) 15 kg
LOESUNG: A
ERKLAERUNG: Laut Küchenkalkulation: 60 x 250 g = 15 kg geschälter Spargel =
  75 % der Rohware. 15 kg : 75 x 100 = 20 kg. Wer 25 % auf 15 kg aufschlägt
  (18,75 kg), rechnet vom falschen Grundwert.
QUELLE: Grundsätze der Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: WARE-5-003
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Wareneinsatz Inventur
TYP: MC1
SITUATION: Getränkelager im Mai: Anfangsbestand 4.200 €, Zugänge 9.800 €,
  Endbestand 3.600 €.
FRAGE: Wie hoch war der Wareneinsatz im Mai?
A) 9.200 €
B) 13.400 €
C) 10.400 €
D) 17.600 €
LOESUNG: C
ERKLAERUNG: Laut Warenwirtschaft gilt: Wareneinsatz = Anfangsbestand +
  Zugänge – Endbestand = 4.200 + 9.800 – 3.600 = 10.400 €.
QUELLE: Grundsätze der Warenwirtschaft
[/FRAGE]
[FRAGE]
ID: WARE-5-004
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Gefahrenanalyse
TYP: MC1
SITUATION: Für ein neues Gericht "Tatar vom Rind" wird eine Gefahrenanalyse
  erstellt.
FRAGE: Welcher Schritt ist hier der wichtigste kritische Kontrollpunkt?
A) Lückenlose Kühlung bei höchstens +2 °C
B) Die Lagerung des Fleisches bei höchstens +7 °C am Vortag
C) Das Erreichen von mindestens 72 °C Kerntemperatur beim Garen
D) Das Waschen des Fleisches vor dem Hacken unter fließendem Wasser
LOESUNG: A
ERKLAERUNG: Laut HACCP-Grundsätzen gibt es bei roh verzehrten Speisen keinen
  Erhitzungsschritt, der Keime abtötet. Deshalb wird die Gefahr über die
  durchgehende Kühlung (Hackfleisch-Grenzwert +2 °C) und kurze Standzeiten
  beherrscht.
QUELLE: HACCP-Grundsätze (Codex Alimentarius)
[/FRAGE]
[FRAGE]
ID: WARE-5-005
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: Optimale Bestellmenge
TYP: MC1
SITUATION: Die Einkäuferin bestellt Wein künftig nur noch einmal im Jahr
  statt monatlich, wegen 8 % Mengenrabatt.
FRAGE: Welcher Nachteil muss gegen den Rabatt abgewogen werden?
A) Ein geringerer Rabatt bei der nächsten Bestellung
B) Höhere Bestellkosten, weil öfter bestellt werden muss
C) Höhere Kapitalbindung und Lagerkosten sowie ein höheres Risiko von
   Schwund
D) Eine höhere Umschlagshäufigkeit, die das Lager stärker auslastet
LOESUNG: C
ERKLAERUNG: Laut Lagerplanung sinken bei großen Bestellmengen die
  Bestellkosten, dafür steigen Lagerkosten und Kapitalbindung. Die optimale
  Bestellmenge liegt dort, wo die Summe beider Kosten am niedrigsten ist.
QUELLE: Grundsätze der Lagerhaltung
[/FRAGE]
[FRAGE]
ID: WARE-5-006
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Lebensmittelkontrolle
TYP: MC1
SITUATION: Bei einer amtlichen Kontrolle werden schwere Hygienemängel
  festgestellt.
FRAGE: Welche Folge ist rechtlich möglich?
A) Die Behörde darf nur eine mündliche Verwarnung aussprechen.
B) Die Behörde muss erst den Betriebsrat fragen.
C) Die Behörde kann die Schließung anordnen und die Verstöße öffentlich
   machen.
D) Die Kontrolle hat keine Folgen, wenn der Betrieb Mitglied im DEHOGA ist.
LOESUNG: C
ERKLAERUNG: Laut LFGB und EU-Kontrollverordnung kann die
  Lebensmittelüberwachung bei schweren Mängeln Bußgelder verhängen, den
  Betrieb schließen und nach § 40 LFGB bestimmte Verstöße veröffentlichen.
QUELLE: VO (EU) 2017/625 / Lebensmittel- und Futtermittelgesetzbuch (LFGB)
[/FRAGE]
[FRAGE]
ID: WARE-5-007
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Skonto lohnt sich
TYP: MC1
SITUATION: Rechnung über 5.000 €: zahlbar in 10 Tagen mit 2 % Skonto oder in
  30 Tagen netto. Das Hotel müsste für die Skontozahlung kurz sein Konto
  überziehen (12 % Zinsen im Jahr).
FRAGE: Lohnt sich die Skontozahlung?
A) Ja, aber nur, weil der Jahreszins des Kontokorrents unter 2 % liegt.
B) Nein, Skonto lohnt sich nur, wenn kein Kredit genutzt wird.
C) Nein, die Zinsen von rund 333 € sind höher als der Skonto.
D) Ja, 100 € Skonto sind mehr als rund 33 € Überziehungszinsen für 20 Tage.
LOESUNG: D
ERKLAERUNG: Laut Finanzierungsrechnung: Skonto = 2 % von 5.000 € = 100 €.
  Zinsen für 20 Tage: 4.900 € x 12 % x 20 : 360 ≈ 32,67 €. Die Skontozahlung
  spart also rund 67 €.
QUELLE: Grundsätze der Finanzierung
[/FRAGE]
[FRAGE]
ID: WARE-5-008
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Allergenmanagement
TYP: MC1
SITUATION: Ein Gast mit schwerer Nussallergie bestellt ein Dessert. In der
  Pâtisserie wird mit Haselnüssen gearbeitet.
FRAGE: Welche Maßnahme ist fachlich am besten?
A) Mit gereinigtem Werkzeug und Platz nussfrei zubereiten und gekennzeichnet
   servieren
B) Die Nüsse vom fertigen Dessert sorgfältig abnehmen und das Dessert ohne
   Nüsse servieren
C) Ein Dessert ohne Nüsse in der Rezeptur wählen und wie gewohnt am Pass
   anrichten
D) Ein Dessert mit Mandeln statt Haselnüssen wählen, da Mandeln kein
   Allergen sind
LOESUNG: A
ERKLAERUNG: Laut Hygieneleitlinie reichen bei schweren Allergien schon
  Spuren. Deshalb müssen Kreuzkontakte durch Werkzeug, Flächen und Hände
  vermieden werden. Das Entfernen von Nüssen reicht nie.
QUELLE: LMIV / Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: WARE-5-009
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: WAR
THEMA: ABC-Analyse
TYP: MC1
SITUATION: In der Warenwirtschaft wird eine ABC-Analyse durchgeführt.
FRAGE: Welche Waren gehören zur A-Gruppe?
A) Artikel, die am häufigsten bestellt werden, z. B. Brötchen und Kaffee
B) Wenige Artikel mit einem sehr hohen Anteil am gesamten Einkaufswert, z.
   B. Fleisch und Wein
C) Artikel mit kurzem Mindesthaltbarkeitsdatum, z. B. Milchprodukte und
   Salate
D) Viele Artikel mit geringem Einkaufswert, z. B. Gewürze, Servietten und
   Reinigungsmittel
LOESUNG: B
ERKLAERUNG: Laut ABC-Analyse machen A-Güter etwa 10–20 % der Artikel, aber
  etwa 70–80 % des Wertes aus. Sie werden besonders genau geplant und
  kontrolliert.
QUELLE: Grundsätze der Materialwirtschaft
[/FRAGE]
[FRAGE]
ID: WARE-5-010
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: Listerien
TYP: MC1
SITUATION: Im Kühlraum wird geräucherter Lachs über das Verbrauchsdatum
  hinaus aufbewahrt, weil er "noch gut aussieht".
FRAGE: Warum ist das besonders gefährlich?
A) Listerien werden erst bei Temperaturen über 10 °C aktiv und verändern
   dann den Geruch.
B) Listerien bilden beim Räuchern Gifte, die man nur am Geschmack erkennt.
C) Listerien vermehren sich auch im Kühlschrank, unsichtbar und geruchlos.
D) Listerien werden durch das Kalträuchern abgetötet, aber ihre Sporen
   bleiben.
LOESUNG: C
ERKLAERUNG: Laut Bundesinstitut für Risikobewertung vermehren sich Listerien
  auch bei +4 °C. Sie sind besonders für Schwangere und ältere Menschen
  gefährlich. Ein Verbrauchsdatum ist deshalb strikt einzuhalten.
QUELLE: Bundesinstitut für Risikobewertung (BfR)
[/FRAGE]
[FRAGE]
ID: WARE-5-011
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: HYG
THEMA: HACCP MC2
TYP: MC2
SITUATION: Der Betrieb überarbeitet sein HACCP-Konzept.
FRAGE: Welche zwei Aussagen zu HACCP sind richtig? (2 Antworten)
A) HACCP gilt nur für Betriebe mit mehr als 10 Mitarbeitern.
B) Für jeden CCP werden Grenzwerte und Korrekturmaßnahmen festgelegt.
C) Die Dokumentation ist freiwillig und nur Empfehlung.
D) Die Kontrolle übernimmt allein das Gesundheitsamt.
E) Das Konzept wird angepasst, wenn sich Abläufe ändern.
LOESUNG: B, E
ERKLAERUNG: Laut VO (EG) 852/2004 Art. 5 müssen alle Lebensmittelbetriebe
  ein Verfahren nach HACCP-Grundsätzen einrichten: Gefahren analysieren, CCP
  mit Grenzwerten und Korrekturmaßnahmen festlegen, dokumentieren und bei
  Änderungen anpassen. Verantwortlich ist der Betrieb selbst.
QUELLE: VO (EG) 852/2004 Art. 5 (HACCP)
[/FRAGE]
[FRAGE]
ID: WARE-5-012
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Skonto als Jahreszins
TYP: RECHNEN
SITUATION: Ein Lieferant gewährt 2 % Skonto bei Zahlung in 10 Tagen, sonst
  Zahlungsziel 30 Tage.
FRAGE: Welchem Jahreszinssatz entspricht der Skonto (Faustformel, Jahr = 360
  Tage)?
EINHEIT: %
LOESUNG: 36
TOLERANZ: 0
TIPP: Jahreszins ≈ Skontosatz x 360 : (Zahlungsziel – Skontofrist)
ERKLAERUNG: Laut kaufmännischem Rechnen: 2 x 360 : (30 – 10) = 36 %. Skonto
  lohnt sich fast immer.
QUELLE: Kaufmännisches Rechnen
[/FRAGE]
[FRAGE]
ID: WARE-5-013
LEVEL: 5
TAGS: WARE
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEREICH: KAL
THEMA: Bezugspreis rückwärts
TYP: RECHNEN
SITUATION: Der Bareinkaufspreis nach 2 % Skonto beträgt 1.470,00 €. Vorher
  wurden 25 % Rabatt abgezogen.
FRAGE: Wie hoch war der Listenpreis?
EINHEIT: €
LOESUNG: 2.000,00
TOLERANZ: 0,01
TIPP: Rückwärts rechnen: Bareinkaufspreis : 0,98 = Zieleinkaufspreis; : 0,75
  = Listenpreis
ERKLAERUNG: Laut Bezugskalkulation: 1.470,00 € : 0,98 = 1.500,00 €; 1.500,00
  € : 0,75 = 2.000,00 €.
QUELLE: Kaufmännisches Rechnen (Bezugskalkulation)
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SERVICE – LEVEL 1   (Service und Getränke)
--------------------------------------------------------------------------------
[FRAGE]
ID: SERVICE-1-001
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Grundgedeck
TYP: MC1
SITUATION: Du deckst im Restaurant ein Grundgedeck für ein Hauptgericht.
FRAGE: Wie liegt das Besteck richtig?
A) Gabel links, Messer rechts mit der Schneide zum Teller
B) Messer und Gabel beide rechts nebeneinander
C) Gabel links, Messer rechts mit der Schneide nach außen
D) Gabel rechts, Messer links mit der Schneide nach außen
LOESUNG: A
ERKLAERUNG: Laut Servicekunde liegt die Gabel links und das Messer rechts,
  die Schneide zeigt zum Gedeckplatz. So greift der Gast sicher zu und
  verletzt sich nicht.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-002
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Einsetzen
TYP: MC1
SITUATION: Du servierst einem Gast den vorbereiteten Teller mit dem
  Hauptgang.
FRAGE: Von welcher Seite setzt du den Teller in der Regel ein?
A) Von links mit der rechten Hand
B) Von rechts mit der rechten Hand
C) Von vorne über den Tisch
D) Von links mit der linken Hand
LOESUNG: B
ERKLAERUNG: Laut Servicekunde werden Teller (Tellerservice) von rechts mit
  der rechten Hand eingesetzt und auch von rechts ausgehoben. Von links wird
  nur bei Platten oder Beilagen vorgelegt.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-003
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Gläser
TYP: MC1
SITUATION: Ein Gast bestellt ein Glas Sekt zum Aperitif.
FRAGE: Welches Glas wählst du?
A) Becherglas
B) Bierpokal
C) Sektflöte
D) Cognacschwenker
LOESUNG: C
ERKLAERUNG: Laut Getränkekunde hält die schmale, hohe Sektflöte die
  Kohlensäure lange im Glas und zeigt das Perlage-Spiel. Breite Gläser
  lassen den Sekt schnell schal werden.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-1-004
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Begrüßung
TYP: MC1
SITUATION: Eine Familie betritt das Restaurant "Zum Schloss". Du bist gerade
  am Nachbartisch beschäftigt.
FRAGE: Wie verhältst du dich richtig?
A) Die Gäste bitten, später wiederzukommen
B) Laut durch den Raum rufen, dass sie sich irgendwo hinsetzen sollen
C) Blickkontakt, kurz begrüßen und zeigen, dass du gleich kommst
D) Die Gäste nicht beachten, bis du fertig bist
LOESUNG: C
ERKLAERUNG: Laut Servicekunde entscheidet der erste Eindruck. Ein kurzer
  Blickkontakt und ein freundliches Signal zeigen dem Gast, dass er gesehen
  wird, auch wenn man noch beschäftigt ist.
QUELLE: Servicekunde / Gästeorientierung
[/FRAGE]
[FRAGE]
ID: SERVICE-1-005
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Mise en place
TYP: MC1
SITUATION: Vor dem Mittagsservice bereitest du die Servicestation (Office)
  vor.
FRAGE: Was versteht man unter "Mise en place"?
A) Die Planung des Personaleinsatzes für den Abend
B) Das Abräumen und Vorbereiten der Tische nach dem Service
C) Die Abrechnung mit dem Gast und das Kassieren
D) Alle Vorbereitungen für einen reibungslosen Service
LOESUNG: D
ERKLAERUNG: Laut Servicekunde bedeutet Mise en place (frz. "an den Platz
  stellen") das Bereitstellen von Besteck, Gläsern, Servietten, Menagen und
  Arbeitsmitteln vor dem Service.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-006
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffee
TYP: MC1
SITUATION: Ein Gast bestellt einen Espresso.
FRAGE: Welche Zubereitung ist richtig?
A) Mittelfein gemahlener Kaffee wird mit kochendem Wasser im Filter langsam
   aufgebrüht.
B) Grob gemahlener Kaffee wird etwa 4 Minuten in heißem Wasser gezogen und
   dann gepresst.
C) Fein gemahlener Kaffee wird mit Wasser und Zucker in einem Kännchen
   aufgekocht.
D) Heißes Wasser wird mit Druck in ca. 25 Sekunden durch feines Pulver
   gepresst.
LOESUNG: D
ERKLAERUNG: Laut Getränkekunde entsteht Espresso unter etwa 9 bar Druck in
  rund 25 Sekunden. Daraus ergibt sich die typische Crema. Das Ziehen lassen
  gehört zur French Press.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-1-007
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Tischwäsche
TYP: MC1
SITUATION: Du legst eine neue Tischdecke auf einen eckigen Tisch.
FRAGE: Was liegt in der Regel unter der Tischdecke?
A) Eine Deckserviette (Mitteldecke)
B) Ein Molton (Tischtuchunterlage)
C) Ein Tischläufer
D) Ein Moltonläufer aus Kunststoff
LOESUNG: B
ERKLAERUNG: Laut Servicekunde dämpft der Molton Geräusche, schützt die
  Tischplatte und lässt die Decke schöner fallen. Ein Läufer liegt dagegen
  dekorativ auf der Decke.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-008
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Biergläser
TYP: MC1
SITUATION: Ein Gast bestellt ein Pils vom Fass.
FRAGE: Wie sollte das Bierglas vor dem Zapfen vorbereitet sein?
A) Mit heißem Wasser vorgewärmt
B) Mit einem trockenen Tuch innen nachpoliert
C) Mit einem Tropfen Spülmittel benetzt, damit der Schaum hält
D) Sauber, fettfrei und kurz mit kaltem Wasser vorgespült
LOESUNG: D
ERKLAERUNG: Laut Getränkekunde zerstören Fett- und Spülmittelreste den
  Bierschaum. Das kalte Vorspülen kühlt das Glas und sorgt für ein
  gleichmäßiges Einlaufen.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-1-009
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Ausheben
TYP: MC1
SITUATION: An einem Vierertisch hat ein Gast schon fertig gegessen, die
  anderen essen noch.
FRAGE: Wann hebst du die Teller in der Regel aus?
A) Wenn alle Gäste am Tisch fertig sind
B) Wenn der nächste Gang schon bereitsteht
C) Sofort beim ersten Gast, damit der Tisch ordentlich aussieht
D) Erst wenn die Gäste darum bitten
LOESUNG: A
ERKLAERUNG: Laut Servicekunde wird gewartet, bis alle Gäste fertig sind
  (Besteck in Fertig-Stellung). So fühlt sich niemand gedrängt. Ausnahme:
  Ein Gast bittet ausdrücklich darum.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-010
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Zahlungsarten
TYP: MC1
SITUATION: Ein Gast möchte mit dem Smartphone bezahlen.
FRAGE: Wie wird diese Zahlungsart genannt?
A) Barzahlung
B) Zahlung auf Rechnung
C) Mobile Payment (kontaktloses Bezahlen)
D) Lastschrift per Überweisungsträger
LOESUNG: C
ERKLAERUNG: Laut Zahlungsverkehr wird beim Mobile Payment eine hinterlegte
  Karte über das Smartphone oder die Smartwatch kontaktlos am Terminal
  genutzt. Es ist eine bargeldlose Zahlung.
QUELLE: Servicekunde / Zahlungsverkehr
[/FRAGE]
[FRAGE]
ID: SERVICE-1-011
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Alkoholfreie Getränke
TYP: MC1
SITUATION: Ein Kind möchte eine Apfelschorle.
FRAGE: Wie heißt die richtige Verkehrsbezeichnung für eine Mischung aus
  Apfelsaft und Mineralwasser?
A) Fruchtsaftgetränk
B) Fruchtnektar
C) Limonade
D) Fruchtsaftschorle
LOESUNG: D
ERKLAERUNG: Laut Leitsätzen für Erfrischungsgetränke ist eine Mischung aus
  Fruchtsaft und Wasser eine Fruchtsaftschorle. Nektar und Fruchtsaftgetränk
  haben einen festgelegten, geringeren Fruchtanteil mit Zucker und Wasser.
QUELLE: Leitsätze für Erfrischungsgetränke / Fruchtsaftverordnung
[/FRAGE]
[FRAGE]
ID: SERVICE-1-012
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Telefon
TYP: MC1
SITUATION: Das Telefon im Restaurant klingelt.
FRAGE: Welche Meldung ist fachgerecht?
A) "Hallo, hier ist Ali vom Schloss. Was gibt's?"
B) "Restaurant Zum Schloss, guten Tag, Sie sprechen mit Ali Demir. Was kann
   ich für Sie tun?"
C) "Guten Tag, Restaurant Zum Schloss. Bleiben Sie bitte kurz dran!" (sofort
   Warteschleife)
D) "Restaurant Zum Schloss, guten Tag. Wer spricht da, bitte?"
LOESUNG: B
ERKLAERUNG: Laut Kommunikationsregeln im Service gehören zur Meldung Gruß,
  Name des Betriebs, eigener Name und ein Hilfsangebot. So weiß der Anrufer
  sofort, mit wem er spricht.
QUELLE: Servicekunde / Kommunikation
[/FRAGE]
[FRAGE]
ID: SERVICE-1-013
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Gästewünsche
TYP: MC1
SITUATION: Ein Gast sagt, er isst vegan.
FRAGE: Welche Zutat darf in seinem Gericht NICHT enthalten sein?
A) Tofu
B) Olivenöl
C) Butter
D) Linsen
LOESUNG: C
ERKLAERUNG: Laut Ernährungslehre verzichten Veganer auf alle tierischen
  Produkte, also auch auf Milch, Butter, Eier und Honig. Vegetarier essen
  dagegen Milchprodukte und Eier.
QUELLE: Servicekunde / Gästeorientierung
[/FRAGE]
[FRAGE]
ID: SERVICE-1-014
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Bier Ausschank
TYP: MC1
SITUATION: Du zapfst ein Pils.
FRAGE: Was ist beim Zapfen richtig?
A) Das Glas senkrecht halten und den Zapfhahn in das Bier eintauchen lassen
B) Glas schräg halten, anzapfen, feste Schaumkrone aufsetzen
C) Das Glas randvoll ohne Schaum füllen und erst am Tisch nachschäumen
   lassen
D) Den Schaum mit einem Messer abstreifen und mit kaltem Wasser auffüllen
LOESUNG: B
ERKLAERUNG: Laut Getränkekunde wird ein Pils schräg angezapft und mit einer
  festen Schaumkrone vollendet. Der Zapfhahn darf das Bier nicht berühren
  (Hygiene).
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-1-015
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Serviette
TYP: MC1
SITUATION: Beim Eindecken legst du die Stoffserviette auf.
FRAGE: Wo liegt die Serviette beim Grundgedeck üblicherweise?
A) Im Wasserglas, kunstvoll gefaltet
B) Rechts neben dem Messer
C) Mittig auf dem Platzteller
D) Links neben der Gabel unter dem Brotteller
LOESUNG: C
ERKLAERUNG: Laut Servicekunde liegt die gefaltete Serviette in der
  Gedeckmitte oder auf dem Platzteller. Servietten in Gläsern gelten heute
  als unhygienisch.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-1-016
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Reinigung Gastraum
TYP: MC1
SITUATION: Nach dem Service reinigst du die Tische im Restaurant.
FRAGE: Welches Vorgehen ist hygienisch richtig?
A) Tische mit dem gleichen Tuch wie die Stühle und Fensterbänke abwischen
B) Tische mit frischem Reinigungstuch und Reinigerlösung abwischen, Tücher
   regelmäßig wechseln
C) Tische mit einem feuchten Tuch abwischen, das Tuch für alle Tische des
   Abends benutzen
D) Tische mit Desinfektionsmittel einsprühen und mit dem Geschirrtuch
   trocknen
LOESUNG: B
ERKLAERUNG: Laut Hygieneleitlinie werden für Tische, Geschirr und Böden
  getrennte, farbig gekennzeichnete Tücher verwendet. Verschmutzte Tücher
  verteilen Keime.
QUELLE: Servicekunde / Hygieneleitlinie
[/FRAGE]
[FRAGE]
ID: SERVICE-1-017
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Weinglas
TYP: MC1
SITUATION: Für einen Rotwein wählst du das Glas.
FRAGE: Wie sollte ein Rotweinglas im Vergleich zum Weißweinglas sein?
A) Ohne Stiel, damit der Wein durch die Hand angewärmt wird
B) Kleiner und schmaler, damit der Wein länger kühl bleibt
C) Größer, mit bauchigem Kelch, damit sich das Aroma entfalten kann
D) Gleich groß, aber mit dickerem Glas, damit es wärmer bleibt
LOESUNG: C
ERKLAERUNG: Laut Getränkekunde braucht Rotwein mehr Luftkontakt. Ein großer,
  bauchiger Kelch hilft, die Aromen zu entfalten. Weißweingläser sind
  kleiner, damit der Wein kühl bleibt.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-1-018
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Abrechnung
TYP: MC1
SITUATION: Drei Gäste haben je ein Tagesgericht für 13,50 € gegessen. Sie
  zahlen zusammen mit einem 50-Euro-Schein.
FRAGE: Wie viel Wechselgeld gibst du heraus?
A) 10,50 €
B) 13,50 €
C) 9,50 €
D) 36,50 €
LOESUNG: C
ERKLAERUNG: Laut Rechnung: 3 x 13,50 € = 40,50 €. 50,00 € – 40,50 € = 9,50 €
  Wechselgeld. Das Rückgeld wird dem Gast vorgezählt.
QUELLE: Servicekunde / Zahlungsverkehr
[/FRAGE]
[FRAGE]
ID: SERVICE-1-019
LEVEL: 1
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Eindecken MC2
TYP: MC2
SITUATION: Du deckst ein Grundgedeck ein.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Das Messer liegt links neben der Gabel.
B) Das Messer liegt rechts, die Schneide zeigt nach innen.
C) Die Schneide des Messers zeigt nach außen.
D) Das Wasserglas steht links über der Gabel.
E) Die Gabel liegt links neben dem Gedeckplatz.
LOESUNG: B, E
ERKLAERUNG: Laut Fachkunde Service liegt das Messer rechts mit der Schneide
  zum Teller, die Gabel links. Das Richtglas steht rechts über der
  Messerspitze.
QUELLE: Fachkunde Service
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SERVICE – LEVEL 2   (Service und Getränke)
--------------------------------------------------------------------------------
[FRAGE]
ID: SERVICE-2-001
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Richtglas
TYP: MC1
SITUATION: Zum Menü werden Weißwein, Rotwein und Wasser serviert. Rotwein
  gehört zum Hauptgang.
FRAGE: Wo steht das Richtglas?
A) Ganz rechts neben dem Suppenlöffel
B) In der Mitte über dem Platzteller
C) Über der Gabel links
D) Über der Spitze des Hauptgangmessers
LOESUNG: D
ERKLAERUNG: Laut Servicekunde ist das Richtglas das Glas zum Hauptgang. Es
  steht über der Messerspitze des Hauptgangbestecks, alle anderen Gläser
  werden danach ausgerichtet.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-2-002
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Servicearten
TYP: MC1
SITUATION: Beim Bankett werden die Speisen auf Platten gebracht und die
  Servicekraft legt sie den Gästen vor.
FRAGE: Wie heißt diese Serviceart?
A) Guéridonservice (Service vom Beistelltisch)
B) Tellerservice (amerikanischer Service)
C) Plattenservice zur Selbstbedienung (französischer Service)
D) Plattenservice mit Vorlegen (englischer Service)
LOESUNG: D
ERKLAERUNG: Laut Servicekunde legt beim englischen Service die Servicekraft
  von der Platte vor. Beim französischen Service bedient sich der Gast
  selbst von der angereichten Platte. Beim Tellerservice wird in der Küche
  angerichtet.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-2-003
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffeespezialitäten
TYP: MC1
SITUATION: Ein Gast fragt nach dem Unterschied zwischen Cappuccino und Latte
  macchiato.
FRAGE: Welche Aussage ist richtig?
A) Latte macchiato hat deutlich mehr Milch und wird geschichtet im Glas
   serviert.
B) Latte macchiato hat mehr Milchschaum als Milch und wird in der Tasse
   serviert.
C) Cappuccino hat mehr Milch und wird geschichtet im Glas serviert.
D) Beide haben gleich viel Milch, nur das Gefäß ist unterschiedlich.
LOESUNG: A
ERKLAERUNG: Laut Getränkekunde besteht Cappuccino etwa zu gleichen Teilen
  aus Espresso, heißer Milch und Milchschaum. Latte macchiato ist ein großes
  Milchgetränk, in das der Espresso gegossen wird, sodass Schichten
  entstehen.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-2-004
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Bierarten
TYP: MC1
SITUATION: Ein Gast wünscht ein obergäriges, naturtrübes Bier.
FRAGE: Welche Empfehlung passt?
A) Helles
B) Pils
C) Export
D) Hefeweizen
LOESUNG: D
ERKLAERUNG: Laut Getränkekunde wird Weizenbier mit obergäriger Hefe gebraut,
  Hefeweizen ist unfiltriert und damit trüb. Pils, Export und Helles sind
  untergärig.
QUELLE: Getränkekunde / Vorläufiges Biergesetz
[/FRAGE]
[FRAGE]
ID: SERVICE-2-005
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Weinbezeichnung
TYP: MC1
SITUATION: Ein Gast fragt, was "trocken" auf dem Weinetikett bedeutet.
FRAGE: Welche Erklärung ist richtig?
A) Der Wein hat höchstens 45 g Restzucker pro Liter und schmeckt lieblich.
B) Der Wein hat einen besonders geringen Alkoholgehalt von unter 9 %.
C) Der Wein wurde ohne Zusatz von Schwefel ausgebaut.
D) Der Wein hat nur wenig Restzucker, in der Regel höchstens 9 g pro Liter.
LOESUNG: D
ERKLAERUNG: Laut Weinrecht darf ein trockener Wein bis 4 g/l Restzucker
  haben, bei ausreichend Säure bis 9 g/l. Halbtrocken liegt darüber. Mit
  Alkohol oder Alter hat der Begriff nichts zu tun.
QUELLE: Weingesetz / Weinverordnung
[/FRAGE]
[FRAGE]
ID: SERVICE-2-006
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Jugendschutz
TYP: MC1
SITUATION: Zwei 16-Jährige ohne Eltern bestellen am Abend jeweils ein Bier
  und einen Wodka-Lemon.
FRAGE: Was darfst du ausschenken?
A) Nichts, Alkohol erst ab 18
B) Nur den Wodka-Lemon, weil er mit Limonade gemischt ist
C) Beides, weil sie mit 16 alles trinken dürfen
D) Nur das Bier, den Wodka-Lemon nicht
LOESUNG: D
ERKLAERUNG: Laut § 9 Jugendschutzgesetz dürfen Jugendliche ab 16 Bier, Wein
  und Sekt trinken. Branntweinhaltige Getränke, auch gemischt, sind erst ab
  18 erlaubt.
QUELLE: Jugendschutzgesetz (JuSchG) § 9
[/FRAGE]
[FRAGE]
ID: SERVICE-2-007
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Preisangabe
TYP: MC1
SITUATION: Die neue Getränkekarte wird gestaltet.
FRAGE: Was muss bei den Preisen angegeben werden?
A) Nettopreise ohne Mehrwertsteuer, die Steuer wird auf der Rechnung
   ausgewiesen
B) Endpreise inklusive Mehrwertsteuer, aber ohne Bedienungsgeld und ohne
   Mengenangabe
C) Endpreise inklusive Bedienung, die Mehrwertsteuer wird gesondert
   ausgewiesen
D) Endpreise einschließlich Mehrwertsteuer und Bedienung, bei Getränken mit
   Mengenangabe
LOESUNG: D
ERKLAERUNG: Laut Preisangabenverordnung müssen Gaststätten Endpreise
  angeben, die Mehrwertsteuer und Bedienungsgeld enthalten. Bei Getränken
  muss die Menge (z. B. 0,3 l) dabeistehen.
QUELLE: Preisangabenverordnung (PAngV)
[/FRAGE]
[FRAGE]
ID: SERVICE-2-008
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Zusatzverkauf
TYP: MC1
SITUATION: Ein Gast bestellt ein Steak.
FRAGE: Welche Formulierung ist ein gelungener Zusatzverkauf?
A) "Darf es sonst noch etwas sein? Wir haben auch Wein auf der Karte."
B) "Unser Wein ist leider etwas teurer, aber er ist wirklich gut. Wollen Sie
   einen?"
C) "Dazu passt unser Spätburgunder. Darf ich Ihnen ein Glas bringen?"
D) "Möchten Sie zum Essen auch noch etwas trinken, oder bleibt es beim
   Wasser?"
LOESUNG: C
ERKLAERUNG: Laut Verkaufskunde wirken konkrete, positive Empfehlungen mit
  Bezug zur Bestellung. Geschlossene oder negative Fragen machen ein "Nein"
  wahrscheinlich.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-2-009
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Reklamation
TYP: MC1
SITUATION: Ein Gast beschwert sich, dass seine Suppe lauwarm ist.
FRAGE: Welche Reaktion ist am besten?
A) Die Suppe in der Mikrowelle am Tisch nachwärmen
B) Dem Gast sagen, dass andere Gäste sich nicht beschwert haben
C) Erklären, dass die Küche gerade sehr viel zu tun hat
D) Entschuldigen, die Suppe sofort mitnehmen und eine heiße neue bringen
LOESUNG: D
ERKLAERUNG: Laut Beschwerdemanagement erwartet der Gast eine schnelle Lösung
  statt Rechtfertigungen. Entschuldigen, handeln und danach freundlich
  nachfragen, ob nun alles passt.
QUELLE: Verkaufskunde / Beschwerdemanagement
[/FRAGE]
[FRAGE]
ID: SERVICE-2-010
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Frühstück
TYP: MC1
SITUATION: Ein Gast bestellt ein Frühstück à la carte mit weich gekochtem
  Ei.
FRAGE: Was gehört zusätzlich zum Frühstücksgedeck?
A) Dessertgabel
B) Suppentasse
C) Eierbecher mit Eierlöffel
D) Fischbesteck
LOESUNG: C
ERKLAERUNG: Laut Servicekunde wird zum gekochten Ei ein Eierbecher mit
  Eierlöffel eingedeckt. Eierlöffel sind oft aus Kunststoff oder Horn, weil
  Silber durch den Schwefel im Ei anläuft.
QUELLE: Servicekunde (Frühstücksservice)
[/FRAGE]
[FRAGE]
ID: SERVICE-2-011
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Silberbesteck
TYP: MC1
SITUATION: Das Silberbesteck ist schwarz angelaufen.
FRAGE: Wodurch wird das Anlaufen verursacht?
A) Durch zu kaltes Spülwasser und zu wenig Klarspüler
B) Durch zu häufiges Polieren mit dem Poliertuch
C) Durch Schwefelverbindungen, z. B. aus Eiern oder der Luft
D) Durch Lagerung in feuchten Besteckkästen aus Holz
LOESUNG: C
ERKLAERUNG: Laut Materialkunde reagiert Silber mit Schwefel zu dunklem
  Silbersulfid. Deshalb wird Silber nicht zu Eierspeisen verwendet und
  regelmäßig gereinigt.
QUELLE: Materialkunde Service
[/FRAGE]
[FRAGE]
ID: SERVICE-2-012
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Rechnung Mehrwertsteuer
TYP: MC1
SITUATION: Eine Rechnung enthält Getränke für 23,80 € brutto (19 % MwSt).
FRAGE: Wie hoch ist der darin enthaltene Mehrwertsteuerbetrag?
A) 4,52 €
B) 3,80 €
C) 1,67 €
D) 20,00 €
LOESUNG: B
ERKLAERUNG: Laut Umsatzsteuergesetz gilt für Getränke 19 %. Netto = 23,80 €
  : 1,19 = 20,00 €, Mehrwertsteuer = 3,80 €. Wer 19 % von 23,80 € rechnet
  (4,52 €), nimmt den falschen Grundwert.
QUELLE: Umsatzsteuergesetz (UStG) § 12
[/FRAGE]
[FRAGE]
ID: SERVICE-2-013
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffeeservice
TYP: MC1
SITUATION: Du servierst eine Tasse Kaffee.
FRAGE: Wie wird die Tasse fachgerecht eingesetzt?
A) Von rechts, Henkel zeigt nach rechts, Löffel auf der Untertasse
B) Von links, Henkel zeigt nach rechts, Löffel neben der Untertasse
C) Von rechts, Henkel zeigt zum Gast, Löffel in der Tasse
D) Von links, Henkel zeigt nach links, Löffel auf der Untertasse
LOESUNG: A
ERKLAERUNG: Laut Servicekunde wird die Kaffeetasse von rechts eingesetzt,
  der Henkel zeigt nach rechts (etwa auf 4 Uhr), der Löffel liegt auf der
  Untertasse. So kann der Gast bequem greifen.
QUELLE: Servicekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-2-014
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Gästetypen
TYP: MC1
SITUATION: Ein Stammgast ist eilig und hat nur 30 Minuten Mittagspause.
FRAGE: Wie berätst du ihn am besten?
A) Ein Gericht mit langer Garzeit empfehlen, weil es die Spezialität des
   Hauses ist
B) Das 5-Gänge-Menü ausführlich erklären, damit er die Spezialitäten
   kennenlernt
C) Ihm zuerst die Getränkekarte bringen und später für die Speisen
   wiederkommen
D) Schnell zubereitete Gerichte empfehlen und die Bestellung zügig aufnehmen
LOESUNG: D
ERKLAERUNG: Laut Verkaufskunde richtet sich die Beratung nach dem Gästetyp.
  Eilige Gäste schätzen kurze, klare Empfehlungen und schnellen Service.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-2-015
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Datenschutz Gäste
TYP: MC1
SITUATION: Für einen Newsletter sollen Gäste ihre E-Mail-Adresse auf einem
  Formular angeben.
FRAGE: Was ist rechtlich nötig?
A) Ein Hinweis in den AGB, dass die Daten auch an Partnerfirmen gehen
B) Keine, wenn die Gäste ihre Adresse freiwillig auf die Karte schreiben
C) Eine Unterschrift des Geschäftsführers unter dem Verzeichnis der Adressen
D) Eine freiwillige Einwilligung mit Information über den Zweck der Nutzung
LOESUNG: D
ERKLAERUNG: Laut DSGVO dürfen personenbezogene Daten wie E-Mail-Adressen nur
  mit Rechtsgrundlage verarbeitet werden, z. B. mit einer freiwilligen
  Einwilligung. Der Gast muss wissen, wofür die Daten genutzt werden.
QUELLE: Datenschutz-Grundverordnung (DSGVO) Art. 6
[/FRAGE]
[FRAGE]
ID: SERVICE-2-016
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Wassertypen
TYP: MC1
SITUATION: Ein Gast fragt nach dem Unterschied zwischen Mineralwasser und
  Tafelwasser.
FRAGE: Welche Aussage ist richtig?
A) Quellwasser und Mineralwasser sind rechtlich das Gleiche und brauchen
   keine Anerkennung.
B) Tafelwasser stammt aus einer amtlich anerkannten Quelle und ist
   hochwertiger als Mineralwasser.
C) Natürliches Mineralwasser stammt aus einer unterirdischen, geschützten
   Quelle und ist amtlich anerkannt.
D) Natürliches Mineralwasser darf aus aufbereitetem Leitungswasser
   hergestellt werden.
LOESUNG: C
ERKLAERUNG: Laut Mineral- und Tafelwasser-Verordnung braucht natürliches
  Mineralwasser eine amtliche Anerkennung und muss am Quellort abgefüllt
  werden. Tafelwasser ist ein hergestelltes Gemisch, z. B. aus Trinkwasser
  und Zusätzen.
QUELLE: Mineral- und Tafelwasser-Verordnung
[/FRAGE]
[FRAGE]
ID: SERVICE-2-017
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: IT-Sicherheit
TYP: MC1
SITUATION: An der Kasse erscheint eine E-Mail: "Ihr Kassensystem wird
  gesperrt. Bestätigen Sie hier Ihr Passwort."
FRAGE: Wie reagierst du richtig?
A) Nicht klicken, kein Passwort eingeben, Vorgesetzte informieren
B) Die E-Mail an alle Kollegen weiterleiten
C) Den Link öffnen, um zu prüfen, ob er echt ist
D) Schnell das Passwort eingeben, damit die Kasse nicht gesperrt wird
LOESUNG: A
ERKLAERUNG: Laut BSI handelt es sich um Phishing: Betrüger wollen
  Zugangsdaten stehlen. Seriöse Anbieter fragen nie per E-Mail nach
  Passwörtern.
QUELLE: BSI-Empfehlungen
[/FRAGE]
[FRAGE]
ID: SERVICE-2-018
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Spirituosen Grundstoffe
TYP: MC1
SITUATION: Ein Gast möchte nach dem Essen einen Obstbrand.
FRAGE: Welche Spirituose ist ein Obstbrand?
A) Grappa
B) Korn
C) Gin
D) Kirschwasser
LOESUNG: D
ERKLAERUNG: Laut EU-Spirituosenverordnung wird Obstbrand ausschließlich aus
  vergorenem Obst destilliert, z. B. Kirschwasser oder Williams-Christ. Korn
  ist aus Getreide, Grappa aus Trester, Gin ist ein aromatisierter
  Getreidealkohol.
QUELLE: Spirituosen-Verordnung (EU) 2019/787
[/FRAGE]
[FRAGE]
ID: SERVICE-2-019
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffeespezialitäten MC2
TYP: MC2
SITUATION: Gäste fragen nach Kaffeespezialitäten mit Milch.
FRAGE: Welche zwei Getränke enthalten Espresso und Milch? (2 Antworten)
A) Cappuccino
B) Americano
C) Espresso doppio
D) Ristretto
E) Latte macchiato
LOESUNG: A, E
ERKLAERUNG: Laut Getränkekunde besteht Cappuccino aus Espresso, heißer Milch
  und Milchschaum, Latte macchiato hat mehr Milch und wird geschichtet.
  Americano ist Espresso mit heißem Wasser, Doppio und Ristretto sind reiner
  Espresso.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-2-020
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Gläser pro Flasche
TYP: RECHNEN
SITUATION: Eine Flasche Weißwein enthält 0,75 l. Ausgeschenkt wird im
  0,1-l-Glas.
FRAGE: Wie viele Gläser erhältst du aus 6 Flaschen?
EINHEIT: Gläser
LOESUNG: 45
TOLERANZ: 0
TIPP: Gläser = Gesamtmenge : Glasinhalt
ERKLAERUNG: Laut Getränkekalkulation: 6 x 0,75 l = 4,5 l; 4,5 l : 0,1 l = 45
  Gläser.
QUELLE: Getränkekalkulation
[/FRAGE]
[FRAGE]
ID: SERVICE-2-021
LEVEL: 2
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Rechnung teilen
TYP: RECHNEN
SITUATION: Vier Gäste möchten die Rechnung über 134,80 € zu gleichen Teilen
  bezahlen.
FRAGE: Wie viel bezahlt jeder Gast?
EINHEIT: €
LOESUNG: 33,70
TOLERANZ: 0,01
TIPP: Anteil = Rechnungsbetrag : Anzahl der Gäste
ERKLAERUNG: Laut kaufmännischem Rechnen: 134,80 € : 4 = 33,70 €.
QUELLE: Kaufmännisches Rechnen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SERVICE – LEVEL 3   (Service und Getränke)
--------------------------------------------------------------------------------
[FRAGE]
ID: SERVICE-3-001
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Menügedeck
TYP: MC1
SITUATION: Für das Menü "Vorspeise – Suppe – Fisch – Fleisch – Dessert" wird
  eingedeckt.
FRAGE: Wie liegt das Besteck rechts vom Platzteller von außen nach innen?
A) Suppenlöffel, Vorspeisenmesser, Fleischmesser, Fischmesser
B) Fischmesser, Vorspeisenmesser, Suppenlöffel, Fleischmesser
C) Fleischmesser, Fischmesser, Suppenlöffel, Vorspeisenmesser
D) Vorspeisenmesser, Suppenlöffel, Fischmesser, Fleischmesser
LOESUNG: D
ERKLAERUNG: Laut Servicekunde wird von außen nach innen in der Reihenfolge
  der Gänge eingedeckt. Der Gast nimmt so immer das äußerste Besteck. Das
  Dessertbesteck liegt oberhalb des Gedecks.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-3-002
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Guéridonservice
TYP: MC1
SITUATION: Im Restaurant wird ein Steak am Tisch tranchiert und angerichtet.
FRAGE: Wie heißt diese Serviceform und welcher Vorteil ist typisch?
A) Guéridonservice – er ist ein Erlebnis für den Gast und rechtfertigt
   höhere Preise.
B) Buffetservice – die Speisen werden vor dem Gast flambiert.
C) Plattenservice – der Gast bedient sich selbst von der Platte.
D) Tellerservice – er ist besonders festlich und erlaubt das Tranchieren am
   Tisch.
LOESUNG: A
ERKLAERUNG: Laut Servicekunde wird beim Guéridonservice am Beistelltisch vor
  dem Gast zubereitet, tranchiert oder flambiert. Das ist personal- und
  zeitaufwendig, aber ein besonderes Gästeerlebnis.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-3-003
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Weinservice
TYP: MC1
SITUATION: Ein Gast bestellt eine Flasche Weißwein.
FRAGE: Welche Reihenfolge beim Weinservice ist richtig?
A) Flasche öffnen – allen einschenken – Besteller probiert zum Schluss
B) Flasche präsentieren – alle Gläser voll einschenken – Korken servieren
C) Probeschluck beim Gastgeber ohne Präsentation – Flasche abstellen – Gäste
   schenken selbst ein
D) Flasche präsentieren – öffnen – Probeschluck beim Besteller – Gäste
   einschenken – Besteller zuletzt
LOESUNG: D
ERKLAERUNG: Laut Servicekunde wird die Flasche zuerst dem Besteller gezeigt
  (Name, Jahrgang), dann geöffnet. Nach dem Probeschluck werden die Gäste
  bedient, der Besteller zuletzt.
QUELLE: Servicekunde / Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-004
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Weintemperatur
TYP: MC1
SITUATION: Du servierst einen kräftigen Rotwein und einen trockenen
  Weißwein.
FRAGE: Welche Serviertemperaturen sind richtig?
A) Rotwein 8–10 °C, Weißwein 16–18 °C
B) Rotwein 20–24 °C, Weißwein 2–4 °C
C) Rotwein 16–18 °C, Weißwein 8–12 °C
D) Beide bei Zimmertemperatur
LOESUNG: C
ERKLAERUNG: Laut Getränkekunde werden kräftige Rotweine leicht temperiert
  (16–18 °C), trockene Weißweine gekühlt (8–12 °C) serviert. Zu warm wirkt
  Alkohol aufdringlich, zu kalt gehen Aromen verloren.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-005
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Rebsorten
TYP: MC1
SITUATION: Ein Gast fragt nach einem typischen Weißwein aus Franken im
  Bocksbeutel.
FRAGE: Welche Rebsorte empfiehlst du?
A) Dornfelder
B) Silvaner
C) Trollinger
D) Spätburgunder
LOESUNG: B
ERKLAERUNG: Laut Weinkunde ist der Silvaner die Leitrebsorte Frankens und
  wird traditionell im Bocksbeutel abgefüllt. Dornfelder, Trollinger und
  Spätburgunder sind Rotweinsorten.
QUELLE: Weinkunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-006
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Aperitif und Digestif
TYP: MC1
SITUATION: Eine Gästegruppe möchte vor dem Essen etwas Appetitanregendes
  trinken.
FRAGE: Welches Getränk ist ein klassischer Aperitif?
A) Süßer Sherry (Cream)
B) Trockener Sherry (Fino)
C) Grappa aus dem Barrique
D) Irish Coffee mit Sahne
LOESUNG: B
ERKLAERUNG: Laut Getränkekunde regen Aperitifs mit herbem, trockenem oder
  bitterem Geschmack den Appetit an, z. B. Fino Sherry, Sekt oder Campari.
  Grappa ist ein Digestif nach dem Essen.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-007
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Verkaufsgespräch Phasen
TYP: MC1
SITUATION: Du schulst eine neue Kollegin im Verkaufsgespräch am Tisch.
FRAGE: Welche Reihenfolge der Phasen ist richtig?
A) Kontakt – Bedarfsermittlung – Angebot/Beratung – Einwandbehandlung –
   Abschluss
B) Kontakt – Abschluss – Angebot – Bedarfsermittlung – Einwandbehandlung
C) Bedarfsermittlung – Abschluss – Kontakt – Angebot – Einwandbehandlung
D) Angebot – Kontakt – Abschluss – Bedarfsermittlung – Einwandbehandlung
LOESUNG: A
ERKLAERUNG: Laut Verkaufskunde wird zuerst Kontakt aufgebaut, dann mit
  offenen Fragen der Bedarf ermittelt. Erst danach folgen passende
  Empfehlungen, die Behandlung von Einwänden und der Abschluss.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-008
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Fragetechnik
TYP: MC1
SITUATION: Du möchtest herausfinden, worauf ein Gast heute Appetit hat.
FRAGE: Welche Frage ist eine offene Frage?
A) "Worauf haben Sie heute Appetit?"
B) "Darf es das Tagesgericht sein?"
C) "Nehmen Sie das Menü?"
D) "Möchten Sie Fisch?"
LOESUNG: A
ERKLAERUNG: Laut Verkaufskunde beginnen offene Fragen mit einem W-Wort und
  lassen eine ausführliche Antwort zu. Geschlossene Fragen können nur mit Ja
  oder Nein beantwortet werden.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-009
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Reklamation Ablauf
TYP: MC1
SITUATION: Ein Gast beschwert sich, dass sein Steak zu durch ist.
FRAGE: Welche Reihenfolge im Reklamationsgespräch ist richtig?
A) Zuhören – entschuldigen – Lösung anbieten und umsetzen – bedanken –
   intern weitergeben
B) Zuhören – Gründe erklären – entschuldigen – bedanken – Lösung anbieten
C) Entschuldigen – Gründe erklären – Lösung anbieten – bedanken – intern
   weitergeben
D) Lösung anbieten – zuhören – entschuldigen – intern weitergeben – bedanken
LOESUNG: A
ERKLAERUNG: Laut Beschwerdemanagement lässt man den Gast zuerst ausreden,
  zeigt Verständnis und entschuldigt sich. Dann folgt eine schnelle Lösung.
  Die interne Weitergabe hilft, Fehler künftig zu vermeiden.
QUELLE: Verkaufskunde / Beschwerdemanagement
[/FRAGE]
[FRAGE]
ID: SERVICE-3-010
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Getränkemenge Sektempfang
TYP: MC1
SITUATION: Für einen Sektempfang mit 90 Gästen rechnest du mit 2 Gläsern zu
  je 0,1 l pro Person. Eine Flasche hat 0,75 l.
FRAGE: Wie viele Flaschen stellst du mindestens bereit?
A) 12 Flaschen
B) 23 Flaschen
C) 24 Flaschen
D) 18 Flaschen
LOESUNG: C
ERKLAERUNG: Laut Mengenrechnung: 90 x 2 x 0,1 l = 18 l. 18 l : 0,75 l = 24
  Flaschen. Bei krummen Ergebnissen wird immer aufgerundet.
QUELLE: Kalkulation Service
[/FRAGE]
[FRAGE]
ID: SERVICE-3-011
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Schankverlust
TYP: MC1
SITUATION: Aus einem 50-Liter-Fass werden 0,5-l-Gläser gezapft. Der
  Schankverlust beträgt 4 %.
FRAGE: Wie viele volle Gläser erhältst du?
A) 100 Gläser
B) 96 Gläser
C) 92 Gläser
D) 104 Gläser
LOESUNG: B
ERKLAERUNG: Laut Getränkekalkulation: 50 l x 96 % = 48 l verkaufsfähige
  Menge. 48 l : 0,5 l = 96 Gläser.
QUELLE: Kalkulation Getränke
[/FRAGE]
[FRAGE]
ID: SERVICE-3-012
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Rechnung teilen
TYP: MC1
SITUATION: Vier Gäste teilen eine Rechnung über 146,80 €. Jeder rundet
  seinen Anteil inklusive Trinkgeld auf volle 40 € auf.
FRAGE: Wie viel Trinkgeld bleibt insgesamt?
A) 13,20 €
B) 33,20 €
C) 6,80 €
D) 3,30 €
LOESUNG: A
ERKLAERUNG: Laut Rechnung: 4 x 40 € = 160 €. 160,00 € – 146,80 € = 13,20 €
  Trinkgeld. Pro Gast sind das 3,30 €.
QUELLE: Kalkulation Service
[/FRAGE]
[FRAGE]
ID: SERVICE-3-013
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Allergie im Service
TYP: MC1
SITUATION: Ein Gast mit Zöliakie fragt, welches Dessert er essen kann.
FRAGE: Wie gehst du vor?
A) Allergendokumentation prüfen bzw. in der Küche nachfragen und nur sichere
   Desserts empfehlen
B) Ein Dessert ohne Mehl aus dem Gedächtnis empfehlen und den Koch nicht
   weiter stören
C) Ein Dessert empfehlen und die Küche bitten, die Streusel einfach
   wegzulassen
D) Ein Dessert mit Dinkelmehl empfehlen, weil Dinkel besser verträglich ist
LOESUNG: A
ERKLAERUNG: Laut LMIV und LMIDV muss die Allergeninformation verlässlich und
  dokumentiert sein. Bei Zöliakie schaden schon Spuren von Gluten. Raten
  oder Weglassen einzelner Zutaten reicht nicht.
QUELLE: LMIV / LMIDV
[/FRAGE]
[FRAGE]
ID: SERVICE-3-014
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Kassenabschluss
TYP: MC1
SITUATION: Beim Kassenabschluss zeigt das System 1.420 € Umsatz, davon 980 €
  Kartenzahlungen. Der Wechselgeldbestand zu Beginn war 200 €.
FRAGE: Wie viel Bargeld muss in der Kasse sein?
A) 1.180 €
B) 440 €
C) 1.620 €
D) 640 €
LOESUNG: D
ERKLAERUNG: Laut Kassenführung: Bareinnahmen = 1.420 € – 980 € = 440 €.
  Soll-Bestand = 440 € + 200 € Wechselgeld = 640 €. Differenzen werden im
  Kassenbericht dokumentiert.
QUELLE: Kassensicherungsverordnung (KassenSichV) / Abgabenordnung
[/FRAGE]
[FRAGE]
ID: SERVICE-3-015
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Kassenbeleg
TYP: MC1
SITUATION: Ein Gast sagt, er braucht keinen Bon.
FRAGE: Was gilt für den Betrieb?
A) Der Beleg muss trotzdem erstellt und angeboten werden.
B) Bei Barzahlung muss kein Beleg erstellt werden.
C) Der Beleg ist nur bei Kartenzahlung nötig.
D) Der Beleg ist nur bei Beträgen über 250 € nötig.
LOESUNG: A
ERKLAERUNG: Laut § 146a Abgabenordnung besteht eine Belegausgabepflicht:
  Jeder Verkauf über ein elektronisches Kassensystem erzeugt einen Beleg,
  der dem Gast zur Verfügung gestellt werden muss. Der Gast muss ihn aber
  nicht mitnehmen.
QUELLE: Abgabenordnung § 146a (Belegausgabepflicht)
[/FRAGE]
[FRAGE]
ID: SERVICE-3-016
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffeesorten
TYP: MC1
SITUATION: Ein Gast fragt, warum euer Espresso so mild ist.
FRAGE: Welche Erklärung ist fachlich richtig?
A) Je heller die Röstung, desto bitterer und kräftiger schmeckt der Kaffee.
B) Robusta-Bohnen enthalten weniger Koffein und schmecken milder als
   Arabica-Bohnen.
C) Arabica und Robusta unterscheiden sich nur im Anbaugebiet, nicht im
   Geschmack.
D) Arabica-Bohnen enthalten weniger Koffein und schmecken milder als
   Robusta-Bohnen.
LOESUNG: D
ERKLAERUNG: Laut Getränkekunde sind Arabica-Bohnen aromatischer und milder,
  Robusta hat etwa doppelt so viel Koffein und schmeckt kräftiger. Eine
  Espressotasse enthält wegen der kleinen Menge meist weniger Koffein als
  eine Tasse Filterkaffee.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-3-017
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Bierherstellung
TYP: MC1
SITUATION: Ein Gast fragt, woraus Bier nach deutschem Reinheitsgebot
  besteht.
FRAGE: Welche Zutaten sind richtig?
A) Wasser, Weizen, Hopfen und Kohlensäure
B) Wasser, Gerste, Zucker und Hefe
C) Malz, Hopfen, Hefe und Aromastoffe
D) Wasser, Malz, Hopfen und Hefe
LOESUNG: D
ERKLAERUNG: Laut Vorläufigem Biergesetz darf untergäriges Bier nur aus
  Wasser, Gerstenmalz, Hopfen und Hefe gebraut werden. Für obergärige Biere
  sind auch andere Malze wie Weizenmalz erlaubt.
QUELLE: Vorläufiges Biergesetz (Reinheitsgebot)
[/FRAGE]
[FRAGE]
ID: SERVICE-3-018
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Tellerservice Vorteile
TYP: MC1
SITUATION: Für eine Hochzeit wird zwischen Tellerservice und Plattenservice
  entschieden.
FRAGE: Was ist ein typischer Vorteil des Tellerservice?
A) Gleichmäßige Präsentation und genaue Portionen
B) Ein Nachservice von der Platte ist ohne zusätzlichen Aufwand möglich
C) Der Gast kann sich die Menge an Beilagen selbst von der Platte nehmen
D) Er wirkt besonders festlich, weil vor dem Gast tranchiert wird
LOESUNG: A
ERKLAERUNG: Laut Servicekunde wird beim Tellerservice in der Küche
  angerichtet. Das spart Zeit und sichert gleiche Portionen. Selbstbedienung
  von der Platte und Nachservice sind Vorteile des Plattenservice.
QUELLE: Servicekunde (Fachpraxis Restaurant)
[/FRAGE]
[FRAGE]
ID: SERVICE-3-019
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Fleckenentfernung
TYP: MC1
SITUATION: Auf einer Tischdecke aus Baumwolle ist frischer Rotwein.
FRAGE: Was ist die beste Sofortmaßnahme?
A) Mit heißem Wasser übergießen, damit sich der Rotwein schneller löst
B) Mit Mineralwasser von innen nach außen kräftig reiben
C) Mit Salz bestreuen und kräftig mit einer Bürste einreiben
D) Mit kaltem Wasser von außen nach innen ausspülen bzw. abtupfen
LOESUNG: D
ERKLAERUNG: Laut Materialkunde werden frische Flecken kalt und von außen
  nach innen behandelt. Heißes Wasser fixiert Farbstoffe, Reiben drückt den
  Fleck in die Fasern.
QUELLE: Materialkunde Textilien
[/FRAGE]
[FRAGE]
ID: SERVICE-3-020
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Preisangaben MC2
TYP: MC2
SITUATION: Die neue Getränkekarte wird geprüft.
FRAGE: Welche zwei Angaben schreibt die Preisangabenverordnung vor? (2
  Antworten)
A) Endpreise einschließlich Mehrwertsteuer
B) Die Menge bei Getränken, z. B. 0,3 l
C) Die Preise auch in US-Dollar
D) Den Alkoholgehalt jedes Getränks
E) Den Einkaufspreis jedes Getränks
LOESUNG: A, B
ERKLAERUNG: Laut PAngV § 7 müssen Gaststätten Endpreise inklusive
  Umsatzsteuer und Bedienung angeben, bei Getränken mit Mengenangabe. Ein
  Preisverzeichnis muss auch am Eingang aushängen.
QUELLE: Preisangabenverordnung (PAngV) § 7
[/FRAGE]
[FRAGE]
ID: SERVICE-3-021
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Mehrwertsteuer herausrechnen
TYP: RECHNEN
SITUATION: Eine Getränkerechnung beträgt 47,60 € brutto (19 % MwSt).
FRAGE: Wie viel Euro Mehrwertsteuer sind enthalten?
EINHEIT: €
LOESUNG: 7,60
TOLERANZ: 0,01
TIPP: MwSt = Bruttobetrag : 119 x 19
ERKLAERUNG: Laut UStG: 47,60 € : 1,19 = 40,00 € netto; 47,60 € – 40,00 € =
  7,60 €.
QUELLE: UStG § 12
[/FRAGE]
[FRAGE]
ID: SERVICE-3-022
LEVEL: 3
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Glaspreis
TYP: RECHNEN
SITUATION: Eine Flasche Sekt (0,75 l) kostet 7,50 € Einkauf netto.
  Kalkuliert wird mit dem Faktor 4, ausgeschenkt im 0,1-l-Glas.
FRAGE: Wie hoch ist der Verkaufspreis pro Glas (auf 2 Stellen gerundet)?
EINHEIT: €
LOESUNG: 4,00
TOLERANZ: 0,01
TIPP: Flaschenpreis = Einkauf x Faktor; Glaspreis = Flaschenpreis : Anzahl
  Gläser
ERKLAERUNG: Laut Getränkekalkulation: 7,50 € x 4 = 30,00 €; 0,75 l : 0,1 l =
  7,5 Gläser; 30,00 € : 7,5 = 4,00 €.
QUELLE: Getränkekalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SERVICE – LEVEL 4   (Service und Getränke)
--------------------------------------------------------------------------------
[FRAGE]
ID: SERVICE-4-001
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Qualitätsstufen Wein
TYP: MC1
SITUATION: Ein Gast fragt nach dem Unterschied zwischen Qualitätswein und
  Prädikatswein.
FRAGE: Welche Aussage ist richtig?
A) Prädikatsweine dürfen aus mehreren Anbaugebieten verschnitten werden.
B) Prädikatsweine dürfen nicht mit Zucker angereichert werden.
C) Qualitätsweine dürfen nicht angereichert werden, Prädikatsweine schon.
D) Prädikatsweine sind immer süßer als Qualitätsweine.
LOESUNG: B
ERKLAERUNG: Laut Weingesetz müssen Prädikatsweine (z. B. Kabinett, Spätlese,
  Auslese) ihr Mostgewicht ohne Anreicherung erreichen. Qualitätsweine
  dürfen angereichert werden. Beide stammen aus einem bestimmten
  Anbaugebiet.
QUELLE: Weingesetz
[/FRAGE]
[FRAGE]
ID: SERVICE-4-002
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Prädikatsstufen
TYP: MC1
SITUATION: Auf der Weinkarte stehen Kabinett, Spätlese, Auslese und
  Beerenauslese.
FRAGE: Wonach richtet sich die Prädikatsstufe?
A) Nach der Dauer der Lagerung im Holzfass
B) Nach dem Mostgewicht bei der Lese
C) Nach dem Alkoholgehalt des fertigen Weins
D) Nach dem Restzuckergehalt nach der Gärung
LOESUNG: B
ERKLAERUNG: Laut Weingesetz bestimmt das Mostgewicht in Grad Oechsle die
  Prädikatsstufe. Eine Spätlese kann trocken ausgebaut sein, die Stufe sagt
  nichts über die Süße im Glas aus.
QUELLE: Weingesetz
[/FRAGE]
[FRAGE]
ID: SERVICE-4-003
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Schaumwein
TYP: MC1
SITUATION: Ein Gast bestellt Champagner, im Haus gibt es nur einen Crémant
  aus dem Elsass.
FRAGE: Wie berätst du richtig?
A) Einen Prosecco anbieten und erklären, dass er wie Champagner in der
   Flasche vergoren wird
B) Erklären, dass Champagner aus der Champagne stammen muss, und Crémant
   anbieten
C) Den Crémant als Champagner servieren, weil er nach der gleichen Methode
   hergestellt wird
D) Erklären, dass Champagner nur ein französischer Name für jeden Sekt aus
   Frankreich ist
LOESUNG: B
ERKLAERUNG: Laut EU-Weinrecht ist "Champagner" eine geschützte
  Herkunftsbezeichnung. Crémant wird ebenfalls in traditioneller
  Flaschengärung hergestellt und ist eine gute Alternative, darf aber nicht
  als Champagner verkauft werden.
QUELLE: Weinrecht / EU-Weinmarktordnung
[/FRAGE]
[FRAGE]
ID: SERVICE-4-004
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Spirituosenkunde
TYP: MC1
SITUATION: An der Bar fragt ein Gast nach Grundstoff und Herkunft
  verschiedener Spirituosen.
FRAGE: Welche Zuordnung ist richtig?
A) Grappa – Trauben­saft – Spanien
B) Calvados – Apfel – Frankreich
C) Cognac – Getreide – Schottland
D) Tequila – Zuckerrohr – Kuba
LOESUNG: B
ERKLAERUNG: Laut EU-Spirituosenverordnung wird Calvados aus Äpfeln (und
  Birnen) in der Normandie gebrannt. Tequila stammt aus Agave (Mexiko),
  Cognac aus Wein (Frankreich), Grappa aus Trester (Italien).
QUELLE: Spirituosen-Verordnung (EU) 2019/787
[/FRAGE]
[FRAGE]
ID: SERVICE-4-005
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Mehrwertsteuer Speisen 2026
TYP: MC1
SITUATION: Ein Gast zahlt für ein Menü 32,10 € und für eine Flasche Wasser
  5,95 € (Bruttopreise, Verzehr im Restaurant).
FRAGE: Wie hoch ist der Nettobetrag der Rechnung? (Speisen 7 %, Getränke 19
  %)
A) 35,00 €
B) 33,25 €
C) 32,40 €
D) 31,96 €
LOESUNG: A
ERKLAERUNG: Laut Umsatzsteuergesetz gelten seit 01.01.2026 für Speisen
  dauerhaft 7 %, für Getränke 19 %. Netto: 32,10 € : 1,07 = 30,00 € und 5,95
  € : 1,19 = 5,00 €, zusammen 35,00 €.
QUELLE: Umsatzsteuergesetz (UStG) § 12, Stand 2026
[/FRAGE]
[FRAGE]
ID: SERVICE-4-006
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Wareneinsatz Getränk
TYP: MC1
SITUATION: Eine Flasche Weißwein (0,75 l) kostet im Einkauf 7,50 €. Ein Glas
  (0,15 l) wird für 7,00 € verkauft.
FRAGE: Wie hoch ist der Wareneinsatz pro Glas?
A) 2,25 €
B) 1,13 €
C) 1,50 €
D) 1,05 €
LOESUNG: C
ERKLAERUNG: Laut Getränkekalkulation: 0,75 l : 0,15 l = 5 Gläser pro
  Flasche. 7,50 € : 5 = 1,50 € Wareneinsatz pro Glas.
QUELLE: Kalkulation Getränke
[/FRAGE]
[FRAGE]
ID: SERVICE-4-007
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Getränkekalkulation Faktor
TYP: MC1
SITUATION: Ein Cocktail hat einen Wareneinsatz von 2,40 €. Die Bar
  kalkuliert mit einem Faktor von 4,5 auf den Wareneinsatz.
FRAGE: Wie hoch ist der Verkaufspreis?
A) 12,85 €
B) 9,90 €
C) 10,80 €
D) 6,90 €
LOESUNG: C
ERKLAERUNG: Laut Kalkulation mit Faktor: Inklusivpreis = Wareneinsatz x
  Kalkulationsfaktor = 2,40 € x 4,5 = 10,80 €.
QUELLE: Kalkulation Getränke
[/FRAGE]
[FRAGE]
ID: SERVICE-4-008
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Einwandbehandlung
TYP: MC1
SITUATION: Ein Gast sagt: "Der Wein ist mir zu teuer."
FRAGE: Welche Reaktion entspricht der Ja-aber-Methode?
A) "Ich verstehe Sie. Dafür ist er aus Handlese und passt perfekt zu Ihrem
   Wild."
B) "Da haben Sie recht, er ist teuer. Dann nehmen Sie lieber den Hauswein."
C) "Ja, der Preis ist hoch, aber das ist bei uns nicht verhandelbar."
D) "Ja, aber andere Gäste bestellen ihn trotzdem gerne."
LOESUNG: A
ERKLAERUNG: Laut Verkaufskunde nimmt die Ja-aber-Methode den Einwand ernst
  und stellt dann einen Nutzen dagegen. So fühlt sich der Gast verstanden
  und erhält ein Argument.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-4-009
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Beschwerde Wiedergutmachung
TYP: MC1
SITUATION: Ein Stammgast musste 45 Minuten auf seinen Hauptgang warten und
  ist verärgert.
FRAGE: Welche Wiedergutmachung ist angemessen?
A) Entschuldigung, Erklärung und z. B. ein Dessert aufs Haus
B) Den gesamten Abend für den ganzen Tisch kostenlos anbieten, ohne
   Rücksprache
C) Einen Gutschein über 50 % auf den nächsten Besuch, aber keine
   Entschuldigung
D) Sich entschuldigen und erklären, dass der Koch neu ist und noch lernt
LOESUNG: A
ERKLAERUNG: Laut Beschwerdemanagement soll die Wiedergutmachung zum Ärger
  passen. Eine ehrliche Entschuldigung und eine kleine Geste stellen das
  Vertrauen meist wieder her, ohne den Betrieb unnötig zu belasten.
QUELLE: Verkaufskunde / Beschwerdemanagement
[/FRAGE]
[FRAGE]
ID: SERVICE-4-010
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Barrierefreiheit
TYP: MC1
SITUATION: Ein Gast im Rollstuhl reserviert einen Tisch.
FRAGE: Welche Vorbereitung ist am sinnvollsten?
A) Einen Tisch mit Bank wählen und den Gast bitten, sich umzusetzen
B) Einen Tisch in der Mitte wählen, aber alle Stühle stehen lassen
C) Einen ruhigen Tisch auf der Empore reservieren und beim Treppensteigen
   helfen
D) Tisch ohne Stufen wählen, einen Stuhl entfernen, Weg freihalten
LOESUNG: D
ERKLAERUNG: Laut Grundsätzen der Gästeorientierung und Barrierefreiheit wird
  ein stufenlos erreichbarer Tisch vorbereitet, an dem der Rollstuhl Platz
  hat. Der Gast entscheidet selbst, ob er sitzen bleibt.
QUELLE: Gästeorientierung / Behindertengleichstellung
[/FRAGE]
[FRAGE]
ID: SERVICE-4-011
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Frühstücksbuffet Hygiene
TYP: MC1
SITUATION: Am Frühstücksbuffet wird die Schale mit Rührei leer.
FRAGE: Was ist hygienisch richtig?
A) Den Rest in eine kleinere Schale umfüllen und frisches Rührei daneben
   stellen
B) Die Schale bis zum Ende des Buffets stehen lassen und dann alles
   entsorgen
C) Frisches Rührei auf den Rest in der Schale geben und umrühren
D) Die Schale gegen eine saubere, neu gefüllte Schale austauschen
LOESUNG: D
ERKLAERUNG: Laut Hygieneleitlinie wird Buffetware nicht nachgefüllt, sondern
  ausgetauscht. So vermischt sich frische Ware nicht mit älterer, und
  Standzeiten bleiben nachvollziehbar.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: SERVICE-4-012
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffee Extraktion
TYP: MC1
SITUATION: Der Espresso läuft in 10 Sekunden durch, schmeckt sauer und hat
  kaum Crema.
FRAGE: Was ist die wahrscheinlichste Ursache?
A) Die Tasse war vorgewärmt.
B) Der Kaffee ist zu fein gemahlen.
C) Der Kaffee ist zu grob gemahlen.
D) Es wurde zu viel Kaffeepulver verwendet.
LOESUNG: C
ERKLAERUNG: Laut Getränkekunde läuft das Wasser bei zu grobem Mahlgrad zu
  schnell durch, der Espresso wird unterextrahiert (sauer, dünn, wenig
  Crema). Ziel sind etwa 25 Sekunden.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-4-013
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Alkoholfreie Begleitung
TYP: MC1
SITUATION: Ein Gast trinkt keinen Alkohol und möchte zum Wildgericht ein
  passendes Getränk.
FRAGE: Welche Empfehlung passt fachlich am besten?
A) Eine Cola, weil sie farblich zum Rotwein passt
B) Ein Apfelsaft naturtrüb, weil er zu Wild passt
C) Roter Traubensaft als Schorle oder entalkoholisierter Rotwein
D) Ein Tonic Water mit Gurke, weil es herb ist wie Rotwein
LOESUNG: C
ERKLAERUNG: Laut Getränkekunde sollte die Begleitung zum kräftigen Gericht
  passen. Roter Traubensaft oder entalkoholisierter Rotwein bringen ähnliche
  Fruchtaromen und Gerbstoffe wie ein Rotwein.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-4-014
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Arbeitsschutz Service
TYP: MC1
SITUATION: Beim Abräumen tragen Kollegen sehr hohe Stapel Teller.
FRAGE: Welche Regel schützt vor Unfällen?
A) Nur so viel tragen, dass man sicher sieht und greift, Wege freihalten
B) Beim Tragen rennen, damit es schneller geht
C) Teller auf dem Unterarm stapeln, bis er voll ist
D) Möglichst viele Teller auf einmal tragen, um Zeit zu sparen
LOESUNG: A
ERKLAERUNG: Laut Regeln der Berufsgenossenschaft sind Stolpern und Stürze
  die häufigsten Unfälle im Gastgewerbe. Sicht auf den Weg und angemessene
  Lasten verhindern sie.
QUELLE: DGUV-Regeln / Arbeitsschutzgesetz
[/FRAGE]
[FRAGE]
ID: SERVICE-4-015
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Trinkgeld und Kasse
TYP: MC1
SITUATION: Eine Servicekraft erhält im Monat 300 € Trinkgeld direkt vom
  Gast.
FRAGE: Wie ist das Trinkgeld steuerlich zu behandeln?
A) Es muss mit 19 % Mehrwertsteuer abgerechnet werden.
B) Es gehört automatisch dem Betrieb.
C) Es ist ab 50 € im Monat lohnsteuerpflichtig.
D) Freiwilliges Trinkgeld für Angestellte ist steuerfrei.
LOESUNG: D
ERKLAERUNG: Laut § 3 Nr. 51 Einkommensteuergesetz sind freiwillige
  Trinkgelder, die Gäste Arbeitnehmern zusätzlich zum Preis geben,
  steuerfrei. Für den Inhaber selbst gilt das nicht.
QUELLE: Einkommensteuergesetz § 3 Nr. 51
[/FRAGE]
[FRAGE]
ID: SERVICE-4-016
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Bier lagern
TYP: MC1
SITUATION: Im Getränkelager stehen Bierfässer direkt neben der Heizung.
FRAGE: Warum ist das falsch?
A) Durch Wärme steigt der Alkoholgehalt im Fass deutlich an.
B) Bierfässer müssen bei unter 0 °C gelagert werden, sonst gären sie nach.
C) Bierfässer müssen liegend gelagert werden, damit der Spund feucht bleibt.
D) Wärme und Schwankungen schaden Geschmack und Haltbarkeit.
LOESUNG: D
ERKLAERUNG: Laut Getränkekunde wird Bier kühl (ca. 5–8 °C), dunkel und
  gleichmäßig gelagert. Wärme lässt es schneller altern und die
  Schaumbildung beim Zapfen leidet.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: SERVICE-4-017
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Beschwerde Online
TYP: MC1
SITUATION: Ein Gast hat online eine unsachliche 1-Stern-Bewertung
  geschrieben.
FRAGE: Wie reagiert der Betrieb am besten?
A) Sachlich antworten und erklären, dass der Gast im Unrecht ist
B) Sachlich antworten, danken, wo berechtigt entschuldigen, Gespräch
   anbieten
C) Die Bewertung ignorieren, damit sie schnell nach unten rutscht
D) Den Gast bitten, die Bewertung gegen einen Gutschein zu löschen
LOESUNG: B
ERKLAERUNG: Laut Grundsätzen des Online-Reputationsmanagements lesen andere
  Gäste die Antworten mit. Eine sachliche Reaktion wirkt professionell.
  Gefälschte Bewertungen sind unlauter und verboten.
QUELLE: Verkaufskunde / Online-Reputation
[/FRAGE]
[FRAGE]
ID: SERVICE-4-018
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Jugendschutz MC2
TYP: MC2
SITUATION: Eine Gruppe 16-Jähriger ohne Eltern sitzt um 21 Uhr im
  Restaurant.
FRAGE: Welche zwei Getränke darfst du ihnen verkaufen? (2 Antworten)
A) Ein Glas Weißwein
B) Ein Radler
C) Einen Gin Tonic
D) Ein alkoholisches Mixgetränk aus Rum
E) Einen Kräuterlikör
LOESUNG: A, B
ERKLAERUNG: Laut JuSchG § 9 dürfen Jugendliche ab 16 Bier, Wein, Sekt und
  Mischungen daraus trinken. Spirituosen und spirituosenhaltige Getränke
  sind erst ab 18 erlaubt. Bis 24 Uhr dürfen sie sich nach § 4 auch ohne
  Eltern aufhalten.
QUELLE: Jugendschutzgesetz §§ 4, 9
[/FRAGE]
[FRAGE]
ID: SERVICE-4-019
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Bierausschank
TYP: RECHNEN
SITUATION: Ein 50-l-Fass Pils kostet 95,00 € netto. Der Schankverlust
  beträgt 4 %, ausgeschenkt wird im 0,4-l-Glas.
FRAGE: Wie viele Gläser erhältst du aus einem Fass?
EINHEIT: Gläser
LOESUNG: 120
TOLERANZ: 0
TIPP: Nutzbare Menge = Fassinhalt – Schankverlust; Gläser = nutzbare Menge :
  Glasinhalt
ERKLAERUNG: Laut Getränkekalkulation: 50 l x 96 % = 48 l; 48 l : 0,4 l = 120
  Gläser.
QUELLE: Getränkekalkulation
[/FRAGE]
[FRAGE]
ID: SERVICE-4-020
LEVEL: 4
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Materialeinsatz pro Glas Bier
TYP: RECHNEN
SITUATION: Ein 50-l-Fass kostet 95,00 € netto. Nach 4 % Schankverlust
  bleiben 120 Gläser à 0,4 l.
FRAGE: Wie hoch ist der Materialeinsatz pro Glas (auf 2 Stellen)?
EINHEIT: €
LOESUNG: 0,79
TOLERANZ: 0,01
TIPP: Materialeinsatz pro Glas = Fasspreis : Anzahl Gläser
ERKLAERUNG: Laut Getränkekalkulation: 95,00 € : 120 = 0,79 €.
QUELLE: Getränkekalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SERVICE – LEVEL 5   (Service und Getränke)
--------------------------------------------------------------------------------
[FRAGE]
ID: SERVICE-5-001
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Kalkulation Menüpreis
TYP: MC1
SITUATION: Materialkosten eines Menüs: 9,60 €. Gemeinkostenzuschlag 150 %,
  Gewinnzuschlag 20 %, Mehrwertsteuer 7 % (Speisen).
FRAGE: Wie hoch ist der Inklusivpreis (auf Cent gerundet)?
A) 29,95 €
B) 28,80 €
C) 32,77 €
D) 30,82 €
LOESUNG: D
ERKLAERUNG: Laut Kalkulationsschema: 9,60 € + 150 % = 24,00 € Selbstkosten,
  + 20 % = 28,80 € Nettopreis, + 7 % MwSt = 30,82 €.
QUELLE: Kalkulation (Gastgewerbe)
[/FRAGE]
[FRAGE]
ID: SERVICE-5-002
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Kalkulationsfaktor ermitteln
TYP: MC1
SITUATION: Ein Restaurant kalkuliert: Gemeinkosten 140 %, Gewinn 15 %,
  Mehrwertsteuer 7 %.
FRAGE: Wie hoch ist der Kalkulationsfaktor (auf zwei Stellen)?
A) 2,76
B) 2,95
C) 2,62
D) 2,55
LOESUNG: B
ERKLAERUNG: Laut Kalkulation gilt: Faktor = 2,4 (für 140 % Gemeinkosten) x
  1,15 x 1,07 = 2,95. Mit dem Faktor kann jeder Materialeinsatz direkt in
  den Inklusivpreis umgerechnet werden.
QUELLE: Kalkulation (Gastgewerbe)
[/FRAGE]
[FRAGE]
ID: SERVICE-5-003
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Rückwärtskalkulation
TYP: MC1
SITUATION: Ein Lunch soll inklusive 7 % Mehrwertsteuer 16,05 € kosten. Der
  Betrieb rechnet mit 25 % Gewinn und 100 % Gemeinkosten.
FRAGE: Wie hoch darf der Materialeinsatz höchstens sein?
A) 8,03 €
B) 6,42 €
C) 5,61 €
D) 6,00 €
LOESUNG: D
ERKLAERUNG: Laut Rückwärtskalkulation: 16,05 € : 1,07 = 15,00 € netto, :
  1,25 = 12,00 € Selbstkosten, : 2,00 = 6,00 € Materialeinsatz.
QUELLE: Kalkulation (Gastgewerbe)
[/FRAGE]
[FRAGE]
ID: SERVICE-5-004
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Wein und Speisen
TYP: MC1
SITUATION: Zu einem gebratenen Zanderfilet mit Beurre blanc wird ein Wein
  empfohlen.
FRAGE: Welche Empfehlung ist fachlich am stimmigsten?
A) Ein schwerer, gerbstoffreicher Rotwein, z. B. Cabernet Sauvignon
B) Ein edelsüßer Wein, z. B. Trockenbeerenauslese
C) Ein Portwein
D) Ein trockener, eleganter Weißwein mit frischer Säure, z. B. Weißburgunder
LOESUNG: D
ERKLAERUNG: Laut Weinkunde passen zu feinem Fisch mit Buttersauce trockene
  Weißweine mit frischer Säure. Kräftige Gerbstoffe im Rotwein können mit
  Fisch metallisch schmecken, süße Weine überdecken das Gericht.
QUELLE: Weinkunde (Food Pairing)
[/FRAGE]
[FRAGE]
ID: SERVICE-5-005
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Weinfehler
TYP: MC1
SITUATION: Ein Gast reklamiert, sein Wein rieche muffig nach feuchtem
  Keller.
FRAGE: Welcher Weinfehler liegt wahrscheinlich vor und wie reagierst du?
A) Weinstein – das ist ein Qualitätsmerkmal, nichts unternehmen
B) Zu hohe Temperatur – den Wein kurz in den Kühler stellen
C) Korkschmecker (TCA) – die Flasche zurücknehmen und eine neue anbieten
D) Zu viel Säure – Zucker in das Glas geben
LOESUNG: C
ERKLAERUNG: Laut Weinkunde verursacht die Verbindung TCA aus dem Korken
  einen muffigen Geruch. Das ist ein echter Fehler, die Flasche wird
  ersetzt. Weinstein-Kristalle sind dagegen harmlos.
QUELLE: Weinkunde
[/FRAGE]
[FRAGE]
ID: SERVICE-5-006
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Cocktailtechnik
TYP: MC1
SITUATION: An der Bar wird ein Whiskey Sour mit Zitronensaft, Zuckersirup
  und Eiweiß zubereitet.
FRAGE: Welche Technik ist richtig?
A) Im Rührglas mit Eis rühren, damit er klar und kalt bleibt
B) Im Mixer mit Crushed Ice pürieren (Frozen)
C) Im Glas auf Eis aufbauen, ohne zu mischen (Build)
D) Im Shaker kräftig schütteln, dann auf Eis abseihen
LOESUNG: D
ERKLAERUNG: Laut Barkunde werden Drinks mit Säften, Sahne oder Eiweiß
  geschüttelt, damit sich die Zutaten verbinden und Schaum entsteht. Klare
  Drinks aus Spirituosen, z. B. Martini, werden gerührt.
QUELLE: Barkunde
[/FRAGE]
[FRAGE]
ID: SERVICE-5-007
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Upselling Kennzahl
TYP: MC1
SITUATION: An einem Abend hatte das Restaurant 120 Gäste und einen Umsatz
  von 5.400 €. Durch gezielte Empfehlungen soll der Durchschnittsbon um 10 %
  steigen.
FRAGE: Wie hoch soll der Durchschnittsbon künftig sein?
A) 54,00 €
B) 45,00 €
C) 50,00 €
D) 49,50 €
LOESUNG: D
ERKLAERUNG: Laut Kennzahlenrechnung: Durchschnittsbon = 5.400 € : 120 =
  45,00 €. Plus 10 % = 49,50 €.
QUELLE: Verkaufskunde / Kennzahlen
[/FRAGE]
[FRAGE]
ID: SERVICE-5-008
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Preisangabe Rechtsfolge
TYP: MC1
SITUATION: Ein Restaurant schreibt auf die Karte: "Alle Preise zzgl. 10 %
  Service".
FRAGE: Wie ist das rechtlich zu bewerten?
A) Zulässig, wenn der Zuschlag nur für Gruppen ab acht Personen gilt
B) Zulässig, wenn der Hinweis gut lesbar unter der Karte steht
C) Unzulässig, weil Endpreise inklusive Bedienung anzugeben sind
D) Zulässig, weil das Bedienungsgeld freiwillig gezahlt werden kann
LOESUNG: C
ERKLAERUNG: Laut Preisangabenverordnung müssen Gaststätten Endpreise
  einschließlich Bedienungsgeld und Steuern angeben. Ein Zuschlag auf der
  Rechnung ist eine Ordnungswidrigkeit.
QUELLE: Preisangabenverordnung (PAngV) / Ordnungswidrigkeitenrecht
[/FRAGE]
[FRAGE]
ID: SERVICE-5-009
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Jugendschutz Aufenthalt
TYP: MC1
SITUATION: Ein 15-Jähriger sitzt um 23 Uhr allein im Restaurant und trinkt
  Cola.
FRAGE: Was gilt nach dem Jugendschutzgesetz?
A) Er darf bleiben, weil Restaurants nicht unter das Jugendschutzgesetz
   fallen.
B) Er darf bis 24 Uhr bleiben, wenn er ein Getränk verzehrt.
C) Ohne sorgeberechtigte oder erziehungsbeauftragte Person darf er nicht
   bleiben.
D) Er darf bleiben, solange er keinen Alkohol bestellt.
LOESUNG: C
ERKLAERUNG: Laut § 4 JuSchG dürfen sich Jugendliche unter 16 ohne Begleitung
  nur zur Einnahme einer Mahlzeit oder eines Getränks zwischen 5 und 23 Uhr
  in Gaststätten aufhalten. Ab 16 gilt die Grenze 24 Uhr.
QUELLE: Jugendschutzgesetz (JuSchG) § 4
[/FRAGE]
[FRAGE]
ID: SERVICE-5-010
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Gästezufriedenheit Auswertung
TYP: MC1
SITUATION: Von 300 ausgegebenen Fragebögen kommen 240 zurück. 36 Gäste
  bemängeln die Wartezeit.
FRAGE: Wie hoch ist der Anteil der Kritik an der Wartezeit und wie hoch die
  Rücklaufquote?
A) 12 % Kritik, 75 % Rücklauf
B) 12 % Kritik, 80 % Rücklauf
C) 15 % Kritik, 60 % Rücklauf
D) 15 % Kritik, 80 % Rücklauf
LOESUNG: D
ERKLAERUNG: Laut Statistik: Kritik = 36 : 240 x 100 = 15 % (Grundwert sind
  die zurückgekommenen Bögen). Rücklaufquote = 240 : 300 x 100 = 80 %.
QUELLE: Marketing / Statistik
[/FRAGE]
[FRAGE]
ID: SERVICE-5-011
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Sekt Geschmacksangaben
TYP: MC1
SITUATION: Ein Gast möchte einen möglichst trockenen Sekt.
FRAGE: Welche Geschmacksangabe ist die trockenste?
A) Extra dry
B) Brut nature
C) Demi-sec (halbtrocken)
D) Dry (trocken)
LOESUNG: B
ERKLAERUNG: Laut EU-Weinrecht für Schaumwein gilt von trocken nach süß: Brut
  nature, Extra brut, Brut, Extra dry, Dry, Demi-sec, Doux. "Extra dry" ist
  also süßer als "Brut".
QUELLE: EU-Weinrecht (Schaumwein)
[/FRAGE]
[FRAGE]
ID: SERVICE-5-012
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Datenschutz Kartendaten
TYP: MC1
SITUATION: Ein Kollege notiert Kreditkartennummern von Stammgästen auf einem
  Zettel unter der Kasse.
FRAGE: Wie ist das zu bewerten?
A) Zulässig, wenn die Gäste Stammgäste sind und zugestimmt haben.
B) Zulässig, wenn die Prüfziffer auf der Rückseite nicht notiert wird.
C) Zulässig, wenn der Zettel nach Dienstschluss im Tresor eingeschlossen
   wird.
D) Unzulässig, Kartendaten dürfen nie notiert werden.
LOESUNG: D
ERKLAERUNG: Laut DSGVO und den Sicherheitsstandards der Kartenbranche (PCI)
  dürfen vollständige Kartendaten nicht ungeschützt gespeichert werden. Der
  Betrieb haftet bei Missbrauch.
QUELLE: DSGVO / PCI-Standard
[/FRAGE]
[FRAGE]
ID: SERVICE-5-013
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Kaffee Kalkulation
TYP: MC1
SITUATION: 1 kg Espressobohnen kostet 24 €. Pro Espresso werden 8 g
  verwendet. Der Espresso wird für 2,60 € verkauft.
FRAGE: Wie hoch ist der Wareneinsatz für den Kaffee in Prozent des
  Verkaufspreises (ohne Zucker/Milch)?
A) ca. 9,2 %
B) ca. 19,2 %
C) ca. 3,1 %
D) ca. 7,4 %
LOESUNG: D
ERKLAERUNG: Laut Getränkekalkulation: 24 € : 1000 g x 8 g = 0,192 € pro
  Espresso. 0,192 € : 2,60 € x 100 ≈ 7,4 %.
QUELLE: Kalkulation Getränke
[/FRAGE]
[FRAGE]
ID: SERVICE-5-014
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: VER
THEMA: Verkaufspsychologie
TYP: MC1
SITUATION: Auf der Weinkarte steht neben einem Wein für 39 € und einem für
  49 € ein sehr teurer Wein für 120 €.
FRAGE: Welche Wirkung soll der sehr teure Wein haben?
A) Er soll den Umsatz vor allem durch häufige Bestellungen dieses Weins
   steigern.
B) Der mittlere Wein wirkt im Vergleich preiswert und wird häufiger bestellt
   (Ankereffekt).
C) Er soll Gäste zu den günstigsten Weinen der Karte lenken.
D) Er soll zeigen, dass alle Weine der Karte im Preis gleichwertig sind.
LOESUNG: B
ERKLAERUNG: Laut Verkaufspsychologie wirkt ein hoher Preis als Anker.
  Daneben erscheinen mittlere Preise attraktiv. Viele Gäste wählen dann
  nicht den günstigsten Wein.
QUELLE: Verkaufskunde
[/FRAGE]
[FRAGE]
ID: SERVICE-5-015
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Haftung Garderobe
TYP: MC1
SITUATION: Ein Restaurantgast hängt seinen Mantel an die offene Garderobe.
  Nach dem Essen ist der Mantel weg.
FRAGE: Wann haftet der Wirt am ehesten?
A) Wenn er den Mantel gegen Garderobenmarke in Obhut genommen hat
B) Nie, wenn ein Schild "Für Garderobe keine Haftung" hängt
C) Nur, wenn der Mantel nachweislich neu und teuer war
D) Immer, sobald ein Gast seinen Mantel an die Garderobe hängt
LOESUNG: A
ERKLAERUNG: Laut BGB haftet ein Gastwirt bei offener Garderobe meist nicht.
  Nimmt er die Sachen aber in Verwahrung (z. B. bewachte Garderobe mit
  Marke), entsteht ein Verwahrungsvertrag mit Haftung. Die strenge
  Gastwirtshaftung nach § 701 BGB gilt für Beherbergungsbetriebe.
QUELLE: BGB §§ 701 ff. / Verwahrung
[/FRAGE]
[FRAGE]
ID: SERVICE-5-016
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: GET
THEMA: Spirituosen Alkoholgehalt
TYP: MC1
SITUATION: Ein Gast fragt, ab wie viel Prozent ein Getränk als Spirituose
  gilt.
FRAGE: Welcher Mindestalkoholgehalt gilt laut EU-Recht für Spirituosen
  allgemein?
A) 10 % vol
B) 40 % vol
C) 15 % vol
D) 32 % vol
LOESUNG: C
ERKLAERUNG: Laut EU-Spirituosenverordnung haben Spirituosen mindestens 15 %
  vol. Für einzelne Kategorien gelten höhere Werte, z. B. Wodka und Gin
  mindestens 37,5 % vol, Likör mindestens 15 % vol.
QUELLE: Spirituosen-Verordnung (EU) 2019/787
[/FRAGE]
[FRAGE]
ID: SERVICE-5-017
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Personaleinsatz Service
TYP: MC1
SITUATION: Für ein Bankett mit 160 Gästen plant der Betrieb eine
  Servicekraft pro 16 Gäste beim Tellerservice und zusätzlich 2 Kräfte für
  Getränke.
FRAGE: Wie viele Servicekräfte werden eingeplant?
A) 12
B) 10
C) 18
D) 11
LOESUNG: A
ERKLAERUNG: Laut Personalplanung: 160 : 16 = 10 Kräfte für den
  Speisenservice, plus 2 für Getränke = 12 Servicekräfte.
QUELLE: Kennzahlen Service
[/FRAGE]
[FRAGE]
ID: SERVICE-5-018
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: SER
THEMA: Garstufen
TYP: MC1
SITUATION: Ein Gast bestellt sein Steak "medium".
FRAGE: Welche Kerntemperatur passt zur Garstufe medium?
A) ca. 45–48 °C, innen roh
B) ca. 65–70 °C, durchgebraten
C) ca. 75–80 °C, grau
D) ca. 55–60 °C, innen rosa
LOESUNG: D
ERKLAERUNG: Laut Fachkunde Fleisch ist ein Rindersteak bei etwa 45–50 °C
  rare (blutig), bei 55–60 °C medium (rosa) und über 65 °C well done
  (durch).
QUELLE: Fachkunde Fleisch
[/FRAGE]
[FRAGE]
ID: SERVICE-5-019
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Getränkekalkulation MC2
TYP: MC2
SITUATION: Eine Flasche Wein (0,75 l) kostet im Einkauf 6,00 € netto. Der
  Betrieb kalkuliert mit dem Faktor 3,5 auf den Bruttopreis. Ausgeschenkt
  werden 0,15-l-Gläser.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Aus einer Flasche werden 6 Gläser ausgeschenkt.
B) Die Flasche kostet auf der Karte 21,00 €.
C) Ein Glas kostet auf der Karte 3,50 €.
D) Die Flasche kostet auf der Karte 24,99 €.
E) Aus einer Flasche werden 5 Gläser ausgeschenkt.
LOESUNG: B, E
ERKLAERUNG: Laut Getränkekalkulation: 6,00 € x 3,5 = 21,00 €. 0,75 l : 0,15
  l = 5 Gläser. Ein Glas kostet damit 21,00 € : 5 = 4,20 €.
QUELLE: Getränkekalkulation
[/FRAGE]
[FRAGE]
ID: SERVICE-5-020
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Cocktailkalkulation
TYP: RECHNEN
SITUATION: Ein Cocktail enthält 4 cl Rum (Flasche 0,7 l = 14,00 €), 2 cl
  Limettensaft (1 l = 6,00 €) und 1 cl Sirup (0,7 l = 7,00 €).
  Kalkulationsfaktor 4,5.
FRAGE: Wie hoch ist der Inklusivpreis (auf 2 Stellen)?
EINHEIT: €
LOESUNG: 4,59
TOLERANZ: 0,01
TIPP: Kosten je Zutat = Menge : Flascheninhalt x Flaschenpreis; Summe x
  Faktor
ERKLAERUNG: Laut Getränkekalkulation: Rum 0,80 € + Limette 0,12 € + Sirup
  0,10 € = 1,02 €; 1,02 € x 4,5 = 4,59 €.
QUELLE: Getränkekalkulation
[/FRAGE]
[FRAGE]
ID: SERVICE-5-021
LEVEL: 5
TAGS: SERVICE
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEREICH: KAL
THEMA: Umsatzanteil
TYP: RECHNEN
SITUATION: Tagesumsatz 3.840 €. Davon entfallen 1.152 € auf Getränke.
FRAGE: Wie hoch ist der Getränkeanteil am Umsatz in Prozent?
EINHEIT: %
LOESUNG: 30
TOLERANZ: 0
TIPP: Anteil = Teilwert : Grundwert x 100
ERKLAERUNG: Laut Kennzahlenrechnung: 1.152 € : 3.840 € x 100 = 30 %.
QUELLE: Kennzahlen Service
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SYSTEM – LEVEL 1   (Systemgastronomie)
--------------------------------------------------------------------------------
[FRAGE]
ID: SYSTEM-1-001
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Produktstandard
TYP: MC1
SITUATION: Bei FRIENDS wird jeder Burger nach einer Bildkarte mit festen
  Mengen und Reihenfolgen hergestellt.
FRAGE: Was ist der wichtigste Vorteil solcher Produktstandards?
A) Die Burger werden dadurch automatisch billiger im Einkauf.
B) Jeder Gast bekommt in jeder Filiale die gleiche Qualität und Portion.
C) Die Gäste können keine Sonderwünsche mehr äußern.
D) Jeder Mitarbeiter kann den Burger nach eigenem Geschmack gestalten.
LOESUNG: B
ERKLAERUNG: Laut Grundprinzip der Systemgastronomie sichern Standards
  gleiche Qualität, Portionsgröße und Kosten in allen Filialen. Das schafft
  Vertrauen bei den Gästen und erleichtert die Einarbeitung.
QUELLE: Systemgastronomie (Standards)
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-002
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Servicearten
TYP: MC1
SITUATION: Bei FRIENDS bestellen Gäste an der Theke und nehmen ihr Tablett
  selbst mit.
FRAGE: Wie heißt diese Serviceart?
A) Counterservice
B) Guéridonservice
C) Plattenservice
D) Tellerservice
LOESUNG: A
ERKLAERUNG: Laut Servicekonzepten der Systemgastronomie bestellt und
  empfängt der Gast beim Counterservice an der Theke. Das ist schnell und
  personalsparend.
QUELLE: Systemgastronomie (Servicekonzepte)
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-003
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Frittieren
TYP: MC1
SITUATION: Pommes frites werden bei FRIENDS frittiert.
FRAGE: Was versteht man unter Frittieren?
A) Garen im Ofen mit Umluft bei 250 °C
B) Garen in Wasserdampf bei 100 °C
C) Garen schwimmend in heißem Fett bei etwa 160–175 °C
D) Garen in wenig Fett in der Pfanne bei 120 °C
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik wird beim Frittieren das Gargut vollständig
  in heißes Fett (ca. 160–175 °C) getaucht. Über 175 °C entsteht vermehrt
  Acrylamid.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-004
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Haltezeit
TYP: MC1
SITUATION: Pommes frites dürfen bei FRIENDS höchstens 7 Minuten in der
  Warmhaltestation liegen.
FRAGE: Was passiert nach Ablauf der Haltezeit?
A) Die Ware wird entsorgt und als Abfall gebucht.
B) Die Ware wird an Mitarbeiter verkauft.
C) Die Ware wird erneut frittiert.
D) Die Ware wird nachgesalzen und weiter verkauft.
LOESUNG: A
ERKLAERUNG: Laut Standards der Systemgastronomie sichern Haltezeiten
  Qualität (knusprig, warm) und Hygiene. Abgelaufene Ware wird entsorgt und
  erfasst, damit die Warenwirtschaft stimmt.
QUELLE: Systemgastronomie (Standards)
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-005
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Vegane Milchalternativen
TYP: MC1
SITUATION: Ein Gast möchte seinen Cappuccino mit Hafer statt Kuhmilch.
FRAGE: Wie heißt das Produkt korrekt auf der Karte?
A) Hafermilch
B) Pflanzenmilch
C) Haferdrink
D) Vegane Milch
LOESUNG: C
ERKLAERUNG: Laut EU-Lebensmittelrecht ist die Bezeichnung "Milch" Produkten
  tierischen Ursprungs vorbehalten. Pflanzliche Alternativen heißen deshalb
  z. B. Haferdrink oder Sojadrink.
QUELLE: Lebensmittelrecht (geschützte Bezeichnung Milch)
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-006
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Mehrweg
TYP: MC1
SITUATION: Ein Gast nimmt einen Salat zum Mitnehmen.
FRAGE: Was muss FRIENDS laut Verpackungsgesetz anbieten?
A) Eine Mehrwegverpackung als Alternative zur Einwegverpackung
B) Eine Papiertüte als umweltfreundliche Alternative zur Plastiktüte
C) Eine kostenlose Einwegverpackung für alle Speisen
D) Eine Kühltasche für Lieferungen über 30 Minuten
LOESUNG: A
ERKLAERUNG: Laut § 33 Verpackungsgesetz müssen Betriebe für Speisen und
  Getränke zum Mitnehmen eine Mehrwegalternative anbieten. Sie darf nicht
  teurer sein als die Einwegverpackung, ein Pfand ist erlaubt.
QUELLE: Verpackungsgesetz (VerpackG) § 33
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-007
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Checkliste Öffnung
TYP: MC1
SITUATION: Du übernimmst die Frühschicht und öffnest die Filiale.
FRAGE: Was gehört als Erstes auf die Öffnungs-Checkliste?
A) Die Bestellung für die nächste Lieferung vorbereiten
B) Den Dienstplan für die nächste Woche aushängen
C) Kühltemperaturen prüfen und dokumentieren
D) Die Abrechnung des Vortages an die Zentrale senden
LOESUNG: C
ERKLAERUNG: Laut Standards und HACCP wird vor der Öffnung geprüft, ob die
  Kühlkette über Nacht eingehalten wurde. Erst dann wird die Ware verwendet.
QUELLE: Systemgastronomie (Standards)
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-008
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Convenience
TYP: MC1
SITUATION: FRIENDS nutzt vorgeschnittenen Salat und fertige Saucen.
FRAGE: Wie nennt man solche vorgefertigten Produkte?
A) Halbware ohne Bearbeitung
B) Convenience-Produkte
C) Frischware erster Stufe
D) Rohware
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik sind Convenience-Produkte Lebensmittel mit
  eingebauter Arbeitsleistung, z. B. vorgeschnitten, vorgegart oder fertig
  gewürzt. Sie sparen Zeit und sichern gleichbleibende Qualität.
QUELLE: Küchentechnik / Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-1-009
LEVEL: 1
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Systemgastronomie Merkmale MC2
TYP: MC2
SITUATION: Ein neuer Mitarbeiter fragt, was Systemgastronomie ausmacht.
FRAGE: Welche zwei Merkmale sind typisch? (2 Antworten)
A) Mehrere Filialen mit gleichem Konzept
B) Einheitliche Produkte nach festen Standards
C) Rezepte entwickelt jeder Koch selbst
D) Jede Filiale hat eine eigene Speisekarte
E) Es gibt keine festgelegten Abläufe
LOESUNG: A, B
ERKLAERUNG: Laut Fachkunde Systemgastronomie arbeiten die Betriebe nach
  einem einheitlichen Konzept mit standardisierten Produkten und Abläufen,
  meist mit vielen Filialen oder als Franchise.
QUELLE: Fachkunde Systemgastronomie
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SYSTEM – LEVEL 2   (Systemgastronomie)
--------------------------------------------------------------------------------
[FRAGE]
ID: SYSTEM-2-001
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Convenience Nachteile
TYP: MC1
SITUATION: Die Filialleitung prüft, mehr Convenience-Produkte einzusetzen.
FRAGE: Welcher Nachteil ist typisch?
A) Höherer Einkaufspreis und oft mehr Verpackungsmüll
B) Stärker schwankende Qualität
C) Mehr Personal für die Vorbereitung
D) Längere Zubereitungszeit beim Fertigstellen
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik spart Convenience Arbeitszeit und bringt
  gleichbleibende Qualität, kostet aber im Einkauf mehr. Häufig fallen
  zusätzliche Verpackungen und Zusatzstoffe an.
QUELLE: Küchentechnik / Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-002
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Drive-in
TYP: MC1
SITUATION: Die Filiale hat einen Drive-in-Schalter.
FRAGE: Welche Kennzahl ist hier besonders wichtig?
A) Die Zahl der Reservierungen pro Tag
B) Die Service-Zeit bis zur Übergabe
C) Die Zahl der Sitzplätze im Gastraum
D) Die Verweildauer am Tisch
LOESUNG: B
ERKLAERUNG: Laut Kennzahlen der Systemgastronomie erwarten Drive-in-Gäste
  vor allem Schnelligkeit. Die Service-Zeit wird gemessen und mit Zielwerten
  verglichen.
QUELLE: Systemgastronomie (Servicekonzepte)
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-003
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Kerntemperatur Patty
TYP: MC1
SITUATION: Rindfleisch-Pattys werden auf dem Grill gegart.
FRAGE: Warum wird bei Pattys die Kerntemperatur kontrolliert?
A) Weil Keime im Hackfleisch innen nur durch ausreichende Hitze abgetötet
   werden
B) Weil Pattys bei zu niedriger Kerntemperatur zu viel Fett und Saft
   verlieren
C) Weil die Systemzentrale die Bräunung über die Kerntemperatur steuert
D) Weil Hackfleisch außen keimfrei ist und nur innen braun werden muss
LOESUNG: A
ERKLAERUNG: Laut Hygieneleitlinie werden beim Hackfleisch Keime von der
  Oberfläche ins Innere verteilt. Deshalb muss es durchgegart und die
  Kerntemperatur kontrolliert werden.
QUELLE: Hygieneleitlinie / Systemstandards
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-004
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Kundenorientierung Spitze
TYP: MC1
SITUATION: Zur Mittagszeit steht eine lange Schlange an der Kasse.
FRAGE: Welche Maßnahme verkürzt die Wartezeit am wirksamsten?
A) Gästen Gutscheine geben, damit sie später wiederkommen
B) Mehr Mitarbeiter in die Küche stellen und die Kassen unverändert lassen
C) Eine zusätzliche Kasse öffnen und Gäste auf Bestellterminals hinweisen
D) Die Karte für die Mittagszeit ohne Hinweis kürzen
LOESUNG: C
ERKLAERUNG: Laut Grundsätzen der Gästeorientierung wird das Personal in
  Spitzenzeiten flexibel eingesetzt. Bestellterminals und Apps entlasten
  zusätzlich die Kasse.
QUELLE: Systemgastronomie (Gästeorientierung)
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-005
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Upselling Theke
TYP: MC1
SITUATION: Ein Gast bestellt einen Burger.
FRAGE: Welche Frage ist ein gutes Upselling?
A) "Darf es sonst noch etwas sein, oder war's das?"
B) "Getränke können Sie sich am Automaten selbst holen."
C) "Wollen Sie wirklich nur den Burger, ohne alles?"
D) "Möchten Sie das als Menü mit Pommes und Getränk?"
LOESUNG: D
ERKLAERUNG: Laut Verkaufskunde verbindet gutes Upselling ein konkretes
  Angebot mit einem Vorteil für den Gast. Fragen, die ein Nein nahelegen,
  wirken abschreckend.
QUELLE: Verkaufskunde Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-006
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Rohware für Bowls
TYP: MC1
SITUATION: Für eine Bowl werden 150 g gegarter Reis verwendet. Aus 1 kg
  Rohreis werden 2,5 kg gegarter Reis. Es werden 120 Bowls erwartet.
FRAGE: Wie viel kg Rohreis brauchst du?
A) 45 kg
B) 6,0 kg
C) 18 kg
D) 7,2 kg
LOESUNG: D
ERKLAERUNG: Laut Mengenrechnung: 120 x 150 g = 18 kg gegarter Reis. 18 kg :
  2,5 = 7,2 kg Rohreis.
QUELLE: Kalkulation Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-007
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Lieferservice Hygiene
TYP: MC1
SITUATION: FRIENDS liefert Bowls und Burger mit eigenen Fahrern aus.
FRAGE: Welche Regel ist beim Lieferservice besonders wichtig?
A) Speisen offen transportieren, damit sie nicht schwitzen
B) Warme und kalte Speisen in einer Box, damit nichts verrutscht
C) Lieferboxen nur einmal pro Woche reinigen
D) Warme und kalte Speisen getrennt in sauberen Isolierboxen transportieren
LOESUNG: D
ERKLAERUNG: Laut Hygieneleitlinie muss auch beim Transport die Temperatur
  gehalten werden: warm über 65 °C, kalt gekühlt. Saubere, getrennte
  Isolierboxen verhindern Keimvermehrung.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-008
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Franchise
TYP: MC1
SITUATION: Die Filiale von FRIENDS wird von einem selbstständigen
  Unternehmer geführt, der Markenname und Konzept nutzt.
FRAGE: Wie nennt man diese Betriebsform?
A) Genossenschaft
B) Filialbetrieb im Eigentum der Zentrale
C) Einzelunternehmen ohne Vertrag
D) Franchising
LOESUNG: D
ERKLAERUNG: Laut Betriebsformenlehre zahlt beim Franchising der
  Franchisenehmer Gebühren und nutzt dafür Marke, Konzept und Know-how des
  Franchisegebers. Er bleibt rechtlich selbstständig.
QUELLE: Systemgastronomie (Betriebsformen)
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-009
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Haltezeit MC2
TYP: MC2
SITUATION: Pommes frites liegen unter der Wärmebrücke.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Ältere Pommes werden unter frische gemischt.
B) Nach Ablauf der Haltezeit werden sie entsorgt.
C) Die Haltezeit gilt nur bei vollen Behältern.
D) Nach der Haltezeit werden sie neu frittiert.
E) Die Haltezeit wird mit einem Timer überwacht.
LOESUNG: B, E
ERKLAERUNG: Laut Systemstandard sichern Haltezeiten Qualität und Hygiene.
  Sie werden mit Timern überwacht. Abgelaufene Produkte werden entsorgt und
  als Abfall erfasst.
QUELLE: Systemstandard / Hygieneleitlinie
[/FRAGE]
[FRAGE]
ID: SYSTEM-2-010
LEVEL: 2
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Durchschnittsbon
TYP: RECHNEN
SITUATION: Am Samstag: 1.250 Gäste (Transaktionen), Umsatz 11.875 €.
FRAGE: Wie hoch ist der Durchschnittsbon?
EINHEIT: €
LOESUNG: 9,50
TOLERANZ: 0,01
TIPP: Durchschnittsbon = Umsatz : Anzahl Transaktionen
ERKLAERUNG: Laut Kennzahlen: 11.875 € : 1.250 = 9,50 €.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SYSTEM – LEVEL 3   (Systemgastronomie)
--------------------------------------------------------------------------------
[FRAGE]
ID: SYSTEM-3-001
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Wareneinsatz Wrap
TYP: MC1
SITUATION: Ein Wrap enthält 100 g Hähnchenstreifen (9,00 €/kg), eine
  Tortilla (0,25 €), 50 g Salat (4,00 €/kg) und 30 g Sauce (5,00 €/kg).
FRAGE: Wie hoch ist der Wareneinsatz pro Wrap?
A) 1,65 €
B) 1,50 €
C) 1,35 €
D) 1,25 €
LOESUNG: B
ERKLAERUNG: Laut Kalkulation: 0,1 kg x 9,00 € = 0,90 €; Tortilla 0,25 €;
  0,05 kg x 4,00 € = 0,20 €; 0,03 kg x 5,00 € = 0,15 €. Summe = 1,50 €.
QUELLE: Kalkulation Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-002
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Wareneinsatzquote
TYP: MC1
SITUATION: Die Filiale hatte im Monat 96.000 € Nettoumsatz und 28.800 €
  Wareneinsatz.
FRAGE: Wie hoch ist die Wareneinsatzquote?
A) 33,3 %
B) 25 %
C) 3,3 %
D) 30 %
LOESUNG: D
ERKLAERUNG: Laut Kennzahlenformel: Wareneinsatzquote = Wareneinsatz :
  Nettoumsatz x 100 = 28.800 : 96.000 x 100 = 30 %.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-003
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Personalkostenquote
TYP: MC1
SITUATION: Im März lag der Nettoumsatz bei 80.000 €, die Personalkosten bei
  22.400 €.
FRAGE: Wie hoch ist die Personalkostenquote?
A) 22,4 %
B) 28 %
C) 35,7 %
D) 24 %
LOESUNG: B
ERKLAERUNG: Laut Kennzahlenformel: Personalkostenquote = Personalkosten :
  Nettoumsatz x 100 = 22.400 : 80.000 x 100 = 28 %.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-004
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Job-Rotation
TYP: MC1
SITUATION: Mitarbeiter wechseln wöchentlich zwischen Kasse, Grill und Drive-
  in.
FRAGE: Welcher Vorteil der Job-Rotation ist am wichtigsten für die Filiale?
A) Jeder Mitarbeiter wird zum Spezialisten für genau eine Station.
B) Mitarbeiter sind flexibel einsetzbar.
C) Die Personalkosten sinken, weil weniger Personal nötig ist.
D) Die Einarbeitung neuer Mitarbeiter fällt dadurch komplett weg.
LOESUNG: B
ERKLAERUNG: Laut Personalführung bedeutet Job-Rotation einen planmäßigen
  Arbeitsplatzwechsel. Das erweitert das Wissen, verringert Monotonie und
  macht den Personaleinsatz flexibler.
QUELLE: Personalführung
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-005
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Inventurdifferenz Ursachen
TYP: MC1
SITUATION: Bei der Monatsinventur fehlen 15 kg Pommes frites gegenüber dem
  Sollbestand.
FRAGE: Welche Ursache ist am wahrscheinlichsten, wenn alle Lieferungen
  stimmen?
A) Die Kasse hat zu viele Pommes verbucht.
B) Der Lieferant hat zu viel geliefert.
C) Portionen wurden größer ausgegeben als im Standard vorgesehen.
D) Es wurden mehr Pommes verkauft als im System gebucht, weil die Preise
   gestiegen sind.
LOESUNG: C
ERKLAERUNG: Laut Warenwirtschaft entstehen Fehlmengen u. a. durch zu große
  Portionen, nicht gebuchten Abfall, Personalessen oder Diebstahl. Standards
  und Abfallerfassung helfen, sie zu senken.
QUELLE: Warenwirtschaft Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-006
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Einzel- und Gemeinkosten
TYP: MC1
SITUATION: Für die Kalkulation eines neuen Burgers werden Kosten aufgeteilt.
FRAGE: Welche Kosten sind Einzelkosten?
A) Bun, Patty und Verpackung des Burgers
B) Gehalt der Filialleitung und Werbekosten
C) Strom und Wasser für den ganzen Betrieb
D) Miete der Filiale und Leasingrate der Fritteuse
LOESUNG: A
ERKLAERUNG: Laut Kostenrechnung lassen sich Einzelkosten einem Produkt
  direkt zuordnen. Gemeinkosten wie Miete, Gehälter der Leitung oder Strom
  fallen für den ganzen Betrieb an und werden verteilt.
QUELLE: Kostenrechnung
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-007
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Feedback-Regeln
TYP: MC1
SITUATION: Ein Mitarbeiter hält die Burger-Standards nicht ein. Die
  Schichtleitung führt ein Gespräch.
FRAGE: Welche Aussage entspricht einem konstruktiven Feedback?
A) "Beim Classic fehlte heute die Sauce. Wie können wir das sicherstellen?"
B) "Alle anderen schaffen das, nur bei dir gibt es dauernd Probleme."
C) "Du vergisst immer die Sauce. Das muss jetzt endlich aufhören."
D) "Beim Classic fehlte die Sauce. Wenn das noch mal passiert, gibt es eine
   Abmahnung."
LOESUNG: A
ERKLAERUNG: Laut Regeln der Personalführung beschreibt konstruktives
  Feedback konkretes Verhalten, nutzt Ich-Botschaften und sucht gemeinsam
  eine Lösung. Verallgemeinerungen ("immer") und Drohungen demotivieren.
QUELLE: Personalführung
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-008
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Eigentumsvorbehalt
TYP: MC1
SITUATION: Auf der Rechnung für eine neue Fritteuse steht: "Die Ware bleibt
  bis zur vollständigen Bezahlung unser Eigentum."
FRAGE: Was bedeutet das?
A) FRIENDS ist Besitzer, der Lieferant bleibt Eigentümer bis zur Zahlung.
B) FRIENDS ist sofort Eigentümer und Besitzer der Fritteuse.
C) FRIENDS darf die Fritteuse erst nach vollständiger Zahlung benutzen.
D) FRIENDS ist Eigentümer, der Lieferant bleibt Besitzer bis zur Zahlung.
LOESUNG: A
ERKLAERUNG: Laut § 449 BGB bleibt beim Eigentumsvorbehalt der Verkäufer
  Eigentümer (rechtliche Herrschaft), bis der Preis bezahlt ist. Der Käufer
  ist Besitzer (tatsächliche Herrschaft) und darf die Sache nutzen.
QUELLE: BGB § 449
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-009
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Kennzahlen MC2
TYP: MC2
SITUATION: Die Filiale hatte im Monat 120.000 € Umsatz, 36.000 €
  Wareneinsatz und 30.000 € Personalkosten.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Die Personalkostenquote beträgt 25 %.
B) Die Prime Costs betragen 66 %.
C) Die Personalkostenquote beträgt 30 %.
D) Die Wareneinsatzquote beträgt 36 %.
E) Die Wareneinsatzquote beträgt 30 %.
LOESUNG: A, E
ERKLAERUNG: Laut Kennzahlenrechnung: 36.000 : 120.000 = 30 % Wareneinsatz,
  30.000 : 120.000 = 25 % Personalkosten. Die Prime Costs betragen zusammen
  55 %.
QUELLE: Betriebswirtschaft Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-010
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Personalkostenquote
TYP: RECHNEN
SITUATION: Monatsumsatz 95.000 €, Personalkosten 26.600 €.
FRAGE: Wie hoch ist die Personalkostenquote in Prozent?
EINHEIT: %
LOESUNG: 28
TOLERANZ: 0
TIPP: Quote = Personalkosten : Umsatz x 100
ERKLAERUNG: Laut Kennzahlen: 26.600 € : 95.000 € x 100 = 28 %.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-3-011
LEVEL: 3
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Produktivität
TYP: RECHNEN
SITUATION: In einer Schicht werden 3.360 € Umsatz mit 48 Mitarbeiterstunden
  erzielt.
FRAGE: Wie hoch ist der Umsatz pro Mitarbeiterstunde?
EINHEIT: €
LOESUNG: 70,00
TOLERANZ: 0,01
TIPP: Umsatz pro Stunde = Umsatz : Mitarbeiterstunden
ERKLAERUNG: Laut Kennzahlen: 3.360 € : 48 = 70,00 €.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SYSTEM – LEVEL 4   (Systemgastronomie)
--------------------------------------------------------------------------------
[FRAGE]
ID: SYSTEM-4-001
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Umsatz je Arbeitsstunde
TYP: MC1
SITUATION: Am Samstag wurden 7.200 € Nettoumsatz erzielt. Eingesetzt waren
  15 Mitarbeiter mit je 8 Stunden.
FRAGE: Wie hoch ist der Umsatz je Arbeitsstunde?
A) 60,00 €
B) 900,00 €
C) 480,00 €
D) 54,00 €
LOESUNG: A
ERKLAERUNG: Laut Kennzahlenformel: Arbeitsstunden = 15 x 8 = 120. Umsatz je
  Arbeitsstunde = 7.200 € : 120 = 60,00 €.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-002
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Personaleinsatzplanung
TYP: MC1
SITUATION: Für Freitag werden 9.600 € Umsatz erwartet. Zielwert: 80 € Umsatz
  je Arbeitsstunde.
FRAGE: Wie viele Arbeitsstunden dürfen höchstens eingeplant werden?
A) 96 Stunden
B) 150 Stunden
C) 768 Stunden
D) 120 Stunden
LOESUNG: D
ERKLAERUNG: Laut Personaleinsatzplanung: Arbeitsstunden = erwarteter Umsatz
  : Zielwert = 9.600 € : 80 € = 120 Stunden.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-003
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Durchschnittsbon
TYP: MC1
SITUATION: An einem Tag wurden 1.350 Bestellungen mit 14.850 € Umsatz
  abgerechnet.
FRAGE: Wie hoch ist der Durchschnittsbon?
A) 13,50 €
B) 11,00 €
C) 10,50 €
D) 9,09 €
LOESUNG: B
ERKLAERUNG: Laut Kennzahlenformel: Durchschnittsbon = Umsatz : Anzahl der
  Bons = 14.850 € : 1.350 = 11,00 €.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-004
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Deckungsbeitrag
TYP: MC1
SITUATION: Ein Menü wird für 8,90 € netto verkauft. Variable Kosten (Ware,
  Verpackung) betragen 3,40 €. Die Fixkosten der Filiale liegen bei 55.000 €
  im Monat.
FRAGE: Wie viele Menüs müssen verkauft werden, damit die Fixkosten gedeckt
  sind?
A) 10.000 Menüs
B) 16.176 Menüs
C) 5.500 Menüs
D) 6.180 Menüs
LOESUNG: A
ERKLAERUNG: Laut Deckungsbeitragsrechnung: Deckungsbeitrag = 8,90 € – 3,40 €
  = 5,50 € pro Menü. Break-even = 55.000 € : 5,50 € = 10.000 Menüs.
QUELLE: Kostenrechnung
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-005
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Leasing
TYP: MC1
SITUATION: Ein neuer Kombidämpfer soll geleast statt gekauft werden.
FRAGE: Welcher Vorteil spricht für das Leasing?
A) Das Gerät geht sofort in das Eigentum der Filiale über.
B) Leasing ist auf die gesamte Laufzeit gerechnet immer günstiger als ein
   Kauf.
C) Es ist kein hohes Startkapital nötig und die Raten sind gut planbar.
D) Die Filiale kann den Vertrag jederzeit ohne Kosten kündigen.
LOESUNG: C
ERKLAERUNG: Laut Finanzierungslehre schont Leasing die Liquidität, weil
  keine große Anschaffungssumme anfällt. Insgesamt ist es meist teurer als
  der Kauf, und der Leasinggeber bleibt Eigentümer.
QUELLE: Finanzierung
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-006
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Kontrolle Soll-Ist
TYP: MC1
SITUATION: Die Filialleitung vergleicht täglich geplante und tatsächliche
  Kennzahlen.
FRAGE: Welches Ziel hat dieser Soll-Ist-Vergleich?
A) Die Kennzahlen der Konkurrenz ermitteln
B) Abweichungen früh erkennen und gegensteuern
C) Mitarbeiter nachträglich bestrafen
D) Die Steuererklärung ersetzen
LOESUNG: B
ERKLAERUNG: Laut Controlling ist Kontrolle der Vergleich von Soll und Ist.
  Erst wenn Abweichungen erkannt werden, kann man Ursachen finden und
  Maßnahmen ableiten.
QUELLE: Controlling
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-007
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Einarbeitung
TYP: MC1
SITUATION: Drei neue Aushilfen beginnen nächste Woche in der Küche von
  FRIENDS.
FRAGE: Was muss vor dem ersten Einsatz mit offenen Lebensmitteln vorliegen?
A) Ein Gesundheitszeugnis vom Hausarzt
B) Ein Nachweis über die Hygieneschulung nach HACCP
C) Ein Erste-Hilfe-Schein
D) Die Belehrung nach § 43 Infektionsschutzgesetz
LOESUNG: D
ERKLAERUNG: Laut § 43 Infektionsschutzgesetz braucht jeder, der erstmals mit
  offenen Lebensmitteln arbeitet, die Bescheinigung über die Erstbelehrung.
  Danach belehrt der Arbeitgeber alle zwei Jahre.
QUELLE: Personalführung / IfSG § 43
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-008
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Nachhaltigkeit sozial
TYP: MC1
SITUATION: FRIENDS möchte als fairer Arbeitgeber bekannt werden.
FRAGE: Welche Maßnahme gehört zur sozialen Nachhaltigkeit?
A) Regionale Lieferanten bevorzugen, um Transportwege zu sparen
B) Mehrwegbecher einführen und Verpackungen reduzieren
C) Weiterbildungen anbieten und verlässliche Dienstpläne erstellen
D) LED-Beleuchtung einbauen und Energie sparen
LOESUNG: C
ERKLAERUNG: Laut Nachhaltigkeitslehre hat Nachhaltigkeit drei Säulen:
  ökologisch (z. B. Mehrweg, Energie), ökonomisch und sozial (z. B. faire
  Arbeitsbedingungen, Weiterbildung, Gesundheit der Mitarbeiter).
QUELLE: Nachhaltigkeit (Corporate Social Responsibility)
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-009
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Franchise MC2
TYP: MC2
SITUATION: Ein Unternehmer überlegt, ein Franchise zu übernehmen.
FRAGE: Welche zwei Aussagen zum Franchising sind richtig? (2 Antworten)
A) Der Franchisenehmer bleibt rechtlich selbstständig.
B) Der Franchisegeber trägt das Risiko der Filiale.
C) Der Franchisenehmer zahlt Gebühren an den Franchisegeber.
D) Der Franchisenehmer ist Angestellter der Zentrale.
E) Der Franchisenehmer darf die Karte frei gestalten.
LOESUNG: A, C
ERKLAERUNG: Laut Franchiserecht nutzt der rechtlich selbstständige
  Franchisenehmer Marke und Konzept des Franchisegebers gegen Einstiegs- und
  laufende Gebühren. Er trägt das unternehmerische Risiko und muss die
  Systemstandards einhalten.
QUELLE: Franchiserecht / Fachkunde Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-010
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Prime Costs
TYP: RECHNEN
SITUATION: Umsatz 120.000 €, Wareneinsatz 34.800 €, Personalkosten 32.400 €.
FRAGE: Wie hoch sind die Prime Costs in Prozent vom Umsatz?
EINHEIT: %
LOESUNG: 56
TOLERANZ: 0
TIPP: Prime Costs = (Wareneinsatz + Personalkosten) : Umsatz x 100
ERKLAERUNG: Laut Kennzahlen: (34.800 € + 32.400 €) : 120.000 € x 100 = 56 %.
QUELLE: Kennzahlen Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-4-011
LEVEL: 4
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Franchisegebühr
TYP: RECHNEN
SITUATION: Die laufende Franchisegebühr beträgt 5 % vom Nettoumsatz, die
  Werbeumlage 4 %. Nettoumsatz im Monat: 86.000 €.
FRAGE: Wie viel Euro zahlt die Filiale insgesamt an die Zentrale?
EINHEIT: €
LOESUNG: 7.740,00
TOLERANZ: 0,01
TIPP: Abgabe = Nettoumsatz x (Gebühr + Werbeumlage) : 100
ERKLAERUNG: Laut Franchisevertrag: 86.000 € x 9 % = 7.740,00 €.
QUELLE: Franchisevertrag / Kennzahlen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG SYSTEM – LEVEL 5   (Systemgastronomie)
--------------------------------------------------------------------------------
[FRAGE]
ID: SYSTEM-5-001
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Verkaufspreis aus Quote
TYP: MC1
SITUATION: Ein neuer Burger hat einen Wareneinsatz von 2,70 €. Der Betrieb
  kalkuliert mit 30 % Wareneinsatzquote vom Nettopreis. Speisen: 7 % MwSt
  (Stand 2026).
FRAGE: Wie hoch ist der Bruttoverkaufspreis?
A) 9,63 €
B) 10,71 €
C) 9,00 €
D) 3,51 €
LOESUNG: A
ERKLAERUNG: Laut Kalkulation: Nettopreis = 2,70 € : 30 x 100 = 9,00 €.
  Bruttopreis = 9,00 € x 1,07 = 9,63 €. Mit 19 % (10,71 €) wäre der
  Steuersatz für Speisen falsch.
QUELLE: Kalkulation Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-002
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Kennzahlen Interpretation
TYP: MC1
SITUATION: Woche 1: Umsatz 40.000 €, Personalkosten 11.200 €. Woche 2:
  Umsatz 36.000 €, Personalkosten 11.160 €.
FRAGE: Welche Aussage ist richtig?
A) Die Personalkostenquote ist von 28 % auf 30 % gestiegen, weil die Löhne
   erhöht wurden.
B) Die Personalkostenquote ist gleich geblieben, weil die Personalkosten
   gleich geblieben sind.
C) Die Personalkostenquote ist von 28 % auf 25 % gesunken, weil der Umsatz
   gestiegen ist.
D) Die Quote ist von 28 % auf 31 % gestiegen, der Personaleinsatz passt
   nicht zum Umsatz.
LOESUNG: D
ERKLAERUNG: Laut Kennzahlenrechnung: Woche 1 = 11.200 : 40.000 = 28 %, Woche
  2 = 11.160 : 36.000 = 31 %. Obwohl die Kosten leicht gesunken sind, ist
  die Quote gestiegen, weil der Umsatz stärker gefallen ist.
QUELLE: Controlling
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-003
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Abweichungsanalyse
TYP: MC1
SITUATION: Geplant war eine Wareneinsatzquote von 29 %. Bei 120.000 €
  Nettoumsatz betrug der Wareneinsatz 37.200 €.
FRAGE: Wie hoch ist die Abweichung vom Ziel in Euro?
A) 1.200 € zu viel Wareneinsatz
B) 2.400 € zu viel Wareneinsatz
C) 3.720 € zu viel Wareneinsatz
D) 2.400 € zu wenig Wareneinsatz
LOESUNG: B
ERKLAERUNG: Laut Abweichungsanalyse: Soll-Wareneinsatz = 29 % von 120.000 €
  = 34.800 €. Ist = 37.200 €. Abweichung = 2.400 € zu viel (Ist-Quote 31 %).
QUELLE: Controlling
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-004
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Personalbedarf Arbeitsrecht
TYP: MC1
SITUATION: In der Spätschicht bis 24 Uhr soll eine 17-jährige Auszubildende
  an der Kasse arbeiten.
FRAGE: Bis wann darf sie laut Jugendarbeitsschutzgesetz im
  Gaststättengewerbe höchstens beschäftigt werden?
A) Bis 20 Uhr
B) Bis 22 Uhr
C) Bis 23 Uhr
D) Bis 24 Uhr
LOESUNG: B
ERKLAERUNG: Laut § 14 Jugendarbeitsschutzgesetz dürfen Jugendliche über 16
  Jahre im Gaststättengewerbe bis 22 Uhr beschäftigt werden. Danach muss die
  Schichtplanung andere Mitarbeiter einsetzen.
QUELLE: Arbeitszeitgesetz (ArbZG) / JArbSchG
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-005
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Lieferantenbewertung
TYP: MC1
SITUATION: Zwei Salatlieferanten werden mit einer Punktetabelle bewertet:
  Preis (Gewicht 40 %), Qualität (40 %), Liefertreue (20 %). Lieferant A: 8
  / 6 / 10 Punkte, Lieferant B: 6 / 9 / 7 Punkte.
FRAGE: Welcher Lieferant hat die höhere gewichtete Punktzahl?
A) Lieferant A mit 7,6 Punkten
B) Lieferant B mit 7,4 Punkten
C) Lieferant A mit 8,0 Punkten
D) Beide haben 7,4 Punkte
LOESUNG: A
ERKLAERUNG: Laut Nutzwertanalyse: A = 8 x 0,4 + 6 x 0,4 + 10 x 0,2 = 3,2 +
  2,4 + 2,0 = 7,6. B = 6 x 0,4 + 9 x 0,4 + 7 x 0,2 = 2,4 + 3,6 + 1,4 = 7,4.
  Lieferant A ist also besser.
QUELLE: Beschaffung
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-006
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Arbeitszeit Schichtplan
TYP: MC1
SITUATION: Ein volljähriger Mitarbeiter hat Spätschicht bis 23 Uhr. Am
  nächsten Tag soll er die Frühschicht übernehmen.
FRAGE: Wann darf er frühestens wieder anfangen, wenn die Ruhezeit im
  Gastgewerbe auf 10 Stunden verkürzt (und später ausgeglichen) wird?
A) Um 6 Uhr
B) Um 7 Uhr
C) Um 9 Uhr
D) Um 10 Uhr
LOESUNG: C
ERKLAERUNG: Laut § 5 Arbeitszeitgesetz beträgt die Ruhezeit grundsätzlich 11
  Stunden, im Gastgewerbe kann sie auf 10 Stunden verkürzt werden, wenn sie
  innerhalb eines Monats ausgeglichen wird. 23 Uhr + 10 Stunden = 9 Uhr.
QUELLE: Arbeitszeitgesetz (ArbZG) § 5
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-007
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Personalkosten senken
TYP: MC1
SITUATION: Die Personalkostenquote liegt dauerhaft 4 Prozentpunkte über dem
  Ziel. Der Umsatz ist stabil.
FRAGE: Welche Maßnahme ist am sinnvollsten?
A) Die Öffnungszeiten verlängern, um mehr Umsatz zu machen
B) Den Dienstplan stündlich an die Umsatzprognose anpassen
C) Mehr Aushilfen einstellen, um teure Vollzeitkräfte zu ersetzen
D) Allen Mitarbeitern die Stunden pauschal um 10 % kürzen
LOESUNG: B
ERKLAERUNG: Laut Controlling wird Personal am besten nach Umsatz je Stunde
  geplant. So sinkt die Quote, ohne Löhne zu kürzen. Lohnkürzungen wären
  arbeitsrechtlich nicht einseitig möglich.
QUELLE: Controlling / Personalführung
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-008
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Abfallquote
TYP: MC1
SITUATION: Bei Salaten liegt die Abfallquote bei 9 %. Ziel sind 4 %. Der
  Wareneinsatz für Salate beträgt 6.000 € im Monat.
FRAGE: Wie viel Euro könnten monatlich gespart werden, wenn das Ziel
  erreicht wird?
A) 540 €
B) 500 €
C) 240 €
D) 300 €
LOESUNG: D
ERKLAERUNG: Laut Warenwirtschaft: Abfall jetzt 9 % von 6.000 € = 540 €, Ziel
  4 % = 240 €. Ersparnis = 540 € – 240 € = 300 €.
QUELLE: Warenwirtschaft Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-009
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Arbeitszeit MC2
TYP: MC2
SITUATION: Ein volljähriger Mitarbeiter arbeitet heute 9,5 Stunden (ohne
  Pausen) und hört um 22:00 Uhr auf.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Er braucht mindestens 45 Minuten Pause.
B) Bis zum nächsten Dienstbeginn braucht er 11 Stunden Ruhe.
C) Er darf am nächsten Tag um 4:00 Uhr anfangen.
D) Eine Pause ist bei 9 Stunden freiwillig.
E) Er braucht nur 30 Minuten Pause.
LOESUNG: A, B
ERKLAERUNG: Laut ArbZG § 4 sind bei mehr als 9 Stunden Arbeit 45 Minuten
  Pause nötig. Nach § 5 gilt eine Ruhezeit von 11 Stunden (im Gastgewerbe
  unter Bedingungen 10 Stunden). Ein Beginn um 4:00 Uhr wäre zu früh.
QUELLE: Arbeitszeitgesetz §§ 3, 4, 5
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-010
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: SYS
THEMA: Personaleinsatz planen
TYP: RECHNEN
SITUATION: Für 12–13 Uhr werden 1.820 € Umsatz erwartet. Ziel-Produktivität:
  65 € Umsatz pro Mitarbeiterstunde.
FRAGE: Wie viele Mitarbeiter werden in dieser Stunde benötigt?
EINHEIT: Mitarbeiter
LOESUNG: 28
TOLERANZ: 0
TIPP: Mitarbeiter = erwarteter Umsatz : Ziel-Produktivität
ERKLAERUNG: Laut Personalplanung: 1.820 € : 65 € = 28 Mitarbeiter.
QUELLE: Personalplanung Systemgastronomie
[/FRAGE]
[FRAGE]
ID: SYSTEM-5-011
LEVEL: 5
TAGS: SYSTEM
BERUFE: FKG-SG, FMSG
BEREICH: KAL
THEMA: Wareneinsatz Inventur
TYP: RECHNEN
SITUATION: Anfangsbestand 5.400 €, Lieferungen 28.900 €, Endbestand 4.700 €,
  Nettoumsatz 92.500 €.
FRAGE: Wie hoch ist die Wareneinsatzquote in Prozent?
EINHEIT: %
LOESUNG: 32
TOLERANZ: 0
TIPP: Wareneinsatz = Anfangsbestand + Zugänge – Endbestand; Quote =
  Wareneinsatz : Umsatz x 100
ERKLAERUNG: Laut Warenwirtschaft: 5.400 € + 28.900 € – 4.700 € = 29.600 €;
  29.600 € : 92.500 € x 100 = 32 %.
QUELLE: Warenwirtschaft
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG VERANST – LEVEL 1   (Veranstaltungen und Bankett)
--------------------------------------------------------------------------------
[FRAGE]
ID: VERANST-1-001
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Tafelformen
TYP: MC1
SITUATION: Für eine Familienfeier mit 20 Personen soll eine Tafel gestellt
  werden, an der alle den Gastgeber am Kopfende sehen.
FRAGE: Welche Tafelform ist am besten geeignet?
A) Reihenbestuhlung
B) Parlamentarische Bestuhlung
C) U-Tafel
D) Blocktafel
LOESUNG: C
ERKLAERUNG: Laut Veranstaltungskunde sitzen bei der U-Tafel alle Gäste an
  den Außenseiten mit Blick zum Kopfende. Parlamentarische und
  Reihenbestuhlung sind Tagungsformen.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-002
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Stehempfang
TYP: MC1
SITUATION: Eine Firma lädt zu einem Empfang mit Fingerfood und Getränken
  ein, die Gäste stehen.
FRAGE: Wie heißt diese Veranstaltungsform?
A) Stehempfang
B) Seminar
C) Gala-Dinner
D) Bankett mit Tischservice
LOESUNG: A
ERKLAERUNG: Laut Veranstaltungskunde stehen die Gäste beim Stehempfang an
  Stehtischen. Häppchen werden gereicht oder an Stationen angeboten. Das
  fördert Gespräche.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-003
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Function Sheet
TYP: MC1
SITUATION: Für eine Hochzeit wird ein Function Sheet erstellt.
FRAGE: Wozu dient es?
A) Es ist die Menükarte, die auf den Tischen der Gäste liegt.
B) Es informiert alle Abteilungen über den Ablauf.
C) Es ist die Auftragsbestätigung mit Rechnung für den Kunden.
D) Es ist der Dienstplan von Küche und Service für die Woche.
LOESUNG: B
ERKLAERUNG: Laut Veranstaltungskunde ist das Function Sheet (Bankettauftrag)
  die zentrale interne Arbeitsanweisung. Jede Abteilung weiß dadurch, was
  wann zu tun ist.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-004
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Bestuhlung Vortrag
TYP: MC1
SITUATION: Für einen Vortrag mit 150 Zuhörern ohne Schreibmöglichkeit wird
  ein Saal gestellt.
FRAGE: Welche Bestuhlung nutzt den Platz am besten?
A) Reihenbestuhlung
B) U-Form
C) Parlamentarische Bestuhlung
D) Bankett rund
LOESUNG: A
ERKLAERUNG: Laut Veranstaltungskunde passen bei der Reihenbestuhlung die
  meisten Personen in den Raum. Parlamentarisch bedeutet Reihen mit Tischen,
  das braucht mehr Platz.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-005
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Briefing
TYP: MC1
SITUATION: Vor dem Bankett informiert der Bankettleiter das Serviceteam über
  Ablauf und Besonderheiten.
FRAGE: Wie heißt diese Besprechung?
A) Debriefing
B) Upselling
C) Check-in
D) Briefing
LOESUNG: D
ERKLAERUNG: Laut Veranstaltungskunde ist das Briefing die Einweisung vor der
  Veranstaltung. Das Debriefing ist die Nachbesprechung danach.
QUELLE: Veranstaltungskunde / Teamführung
[/FRAGE]
[FRAGE]
ID: VERANST-1-006
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Fingerfood
TYP: MC1
SITUATION: Zum Sektempfang soll auch ein veganes Fingerfood angeboten
  werden.
FRAGE: Welches Angebot ist vegan?
A) Mini-Quiche mit Lauch
B) Tomaten-Mozzarella-Spieß
C) Lachs-Canapé
D) Gemüsesticks mit Hummus
LOESUNG: D
ERKLAERUNG: Laut Ernährungslehre enthält vegane Kost keine tierischen
  Produkte. Quiche enthält Eier und Sahne, Mozzarella ist Käse, Lachs ist
  Fisch. Hummus besteht aus Kichererbsen und Sesam.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-007
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Tagungspauschale
TYP: MC1
SITUATION: Ein Kunde fragt nach einer Tagungspauschale.
FRAGE: Was ist darin üblicherweise enthalten?
A) Raummiete, Abendessen und alle Getränke an der Hotelbar
B) Raummiete, Standardtechnik, Kaffeepausen, Mittagessen und Tagungsgetränke
C) Übernachtung, Frühstück und Abendessen für alle Teilnehmer
D) Raummiete und Standardtechnik, Verpflegung wird extra berechnet
LOESUNG: B
ERKLAERUNG: Laut Veranstaltungskunde ist die Tagungspauschale ein Paketpreis
  pro Person und Tag. Sie macht die Kosten für den Kunden gut planbar.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-1-008
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Dekoration Sicherheit
TYP: MC1
SITUATION: Für ein Herbstfest werden Kerzen und Strohballen als Dekoration
  geplant.
FRAGE: Welche Regel ist zu beachten?
A) Kerzen dürfen überall stehen, wenn ein Feuerlöscher im Raum ist
B) Dekoration ist frei wählbar, Brandschutz gilt nur für die Technik
C) Deko schwer entflammbar, Kerzen nur in Windlichtern
D) Strohballen sind erlaubt, wenn sie nicht direkt vor der Tür stehen
LOESUNG: C
ERKLAERUNG: Laut Brandschutzvorschriften für Versammlungsstätten müssen
  Dekorationen schwer entflammbar sein. Fluchtwege und Notausgänge sind
  immer freizuhalten.
QUELLE: Versammlungsstättenverordnung / Brandschutz
[/FRAGE]
[FRAGE]
ID: VERANST-1-009
LEVEL: 1
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Tafelformen MC2
TYP: MC2
SITUATION: Für eine Feier mit 40 Gästen wird die Tafel geplant.
FRAGE: Welche zwei Begriffe sind Tafelformen? (2 Antworten)
A) U-Tafel
B) Reihenbestuhlung
C) Stehempfang
D) T-Tafel
E) Parlamentarische Bestuhlung
LOESUNG: A, D
ERKLAERUNG: Laut Fachkunde Veranstaltungen sind lange Tafel, T-Tafel,
  U-Tafel und E-Tafel Tafelformen. Reihen- und parlamentarische Bestuhlung
  sind Bestuhlungsarten für Vorträge, der Stehempfang ist eine
  Veranstaltungsform.
QUELLE: Fachkunde Veranstaltungen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG VERANST – LEVEL 2   (Veranstaltungen und Bankett)
--------------------------------------------------------------------------------
[FRAGE]
ID: VERANST-2-001
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Bankettauftrag Inhalte
TYP: MC1
SITUATION: Familie Kern bucht im Veranstaltungszentrum eine Goldene
  Hochzeit.
FRAGE: Welche Angabe ist im Bankettauftrag unverzichtbar?
A) Die Lieblingsfarbe der Gastgeberin
B) Personenzahl, Datum, Uhrzeit, Raum und Menü
C) Die Namen aller Mitarbeiter der Küche
D) Das Wetter am Veranstaltungstag
LOESUNG: B
ERKLAERUNG: Laut Veranstaltungskunde enthält der Bankettauftrag alle
  Angaben, die für Planung und Abrechnung nötig sind: Veranstalter, Anlass,
  Datum, Zeiten, Personenzahl, Raum, Tafelform, Menü, Getränke,
  Sonderwünsche, Preise.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-2-002
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Bankettservice Regeln
TYP: MC1
SITUATION: 8 Servicekräfte bedienen eine Tafel mit 80 Gästen.
FRAGE: Welche Regel gilt beim Bankettservice?
A) Jede Servicekraft serviert, sobald ihr Teller fertig ist.
B) Die Gastgeber werden zuerst und die Ehrengäste zuletzt bedient.
C) Zuerst werden die Gäste bedient, die am nächsten zur Küche sitzen.
D) Alle Gäste werden auf ein Zeichen gleichzeitig bedient, Ehrengäste
   zuerst.
LOESUNG: D
ERKLAERUNG: Laut Servicekunde wird beim Bankett im Gleichschritt serviert,
  damit alle Gäste zur selben Zeit essen. Ehrengäste werden zuerst, die
  Gastgeber zuletzt bedient.
QUELLE: Servicekunde (Bankett)
[/FRAGE]
[FRAGE]
ID: VERANST-2-003
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Getränkepauschale
TYP: MC1
SITUATION: Eine Hochzeit bucht eine Getränkepauschale für 5 Stunden.
FRAGE: Was bedeutet das?
A) Die Gäste zahlen ihre Getränke selbst, der Veranstalter nur das Essen.
B) Festgelegte Getränke sind für diese Zeit zu einem Festpreis pro Person
   enthalten.
C) Alle Getränke der Karte sind ohne zeitliche Begrenzung im Preis
   enthalten.
D) Alle Getränke werden einzeln nach Verbrauch am Ende abgerechnet.
LOESUNG: B
ERKLAERUNG: Laut Veranstaltungskunde vereinbart die Getränkepauschale einen
  Preis pro Person für ein festgelegtes Sortiment und eine feste Zeit.
  Darüber hinaus wird meist nach Verbrauch berechnet.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-2-004
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Getränkebedarf Bankett
TYP: MC1
SITUATION: Für 60 Gäste wird zum Essen mit 0,3 l Wein pro Person gerechnet.
  Flaschen haben 0,75 l.
FRAGE: Wie viele Flaschen Wein werden benötigt?
A) 18 Flaschen
B) 30 Flaschen
C) 20 Flaschen
D) 24 Flaschen
LOESUNG: D
ERKLAERUNG: Laut Mengenrechnung: 60 x 0,3 l = 18 l. 18 l : 0,75 l = 24
  Flaschen.
QUELLE: Kalkulation Veranstaltung
[/FRAGE]
[FRAGE]
ID: VERANST-2-005
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Menüregeln
TYP: MC1
SITUATION: Ein Kollege plant: Champignoncremesuppe – Schweinefilet in
  Champignonrahm – Champignon-Tarte.
FRAGE: Wie ist das Menü zu bewerten?
A) Schlecht, weil ein Menü immer mit einer Suppe beginnen muss
B) Schlecht, weil sich die Hauptzutat Champignon in jedem Gang wiederholt
C) Gut, weil alle Gänge mit Rahmsauce gleich aufwendig sind
D) Gut, weil das einheitliche Thema Pilze das Menü stimmig macht
LOESUNG: B
ERKLAERUNG: Laut Menülehre sollen sich Hauptzutaten, Garverfahren und Farben
  nicht wiederholen. Ein gutes Menü wechselt zwischen leicht und kräftig und
  steigert sich zum Hauptgang.
QUELLE: Speisenkunde (Menülehre)
[/FRAGE]
[FRAGE]
ID: VERANST-2-006
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Digestif
TYP: MC1
SITUATION: Nach dem Hochzeitsmenü sollen Digestifs angeboten werden.
FRAGE: Welche Spirituose wird aus Trester hergestellt?
A) Calvados
B) Cognac
C) Grappa
D) Kirschwasser
LOESUNG: C
ERKLAERUNG: Laut EU-Spirituosenverordnung wird Grappa aus den festen
  Rückständen der Weinherstellung (Trester) gebrannt. Calvados ist aus
  Äpfeln, Kirschwasser aus Kirschen, Cognac aus Wein.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: VERANST-2-007
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Debriefing
TYP: MC1
SITUATION: Nach einer großen Firmenfeier trifft sich das Team zur
  Nachbesprechung.
FRAGE: Was ist das Ziel des Debriefings?
A) Die Trinkgelder fair auf alle Mitarbeiter verteilen
B) Dem Kunden die Rechnung und die Mehrkosten erklären
C) Abläufe bewerten und Verbesserungen für das nächste Mal festhalten
D) Die Arbeitszeiten aller Mitarbeiter für die Abrechnung erfassen
LOESUNG: C
ERKLAERUNG: Laut Veranstaltungskunde dient die Nachbesprechung der
  Qualitätssicherung. Erkenntnisse werden dokumentiert, damit die nächste
  Veranstaltung besser läuft.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-2-008
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Allergie Bankett
TYP: MC1
SITUATION: Für ein Bankett meldet ein Gast vorab eine Nussallergie.
FRAGE: Was ist zu tun?
A) Nur die Küche informieren, der Service muss davon nichts wissen
B) Im Function Sheet vermerken und Küche und Service informieren
C) Am Veranstaltungstag vor Ort mit dem Gast klären, was er essen kann
D) Ein vegetarisches Gericht vorsehen, das ist für Allergiker immer sicher
LOESUNG: B
ERKLAERUNG: Laut LMIV-Grundsätzen und Veranstaltungskunde muss die
  Information alle Beteiligten sicher erreichen. Der Vermerk im Function
  Sheet und eine Markierung am Platz verhindern Verwechslungen.
QUELLE: LMIV / Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-2-009
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Function Sheet MC2
TYP: MC2
SITUATION: Für eine Tagung wird das Function Sheet erstellt.
FRAGE: Welche zwei Angaben gehören hinein? (2 Antworten)
A) Technik und Bestuhlung
B) Gehälter der Servicekräfte
C) Bewertungen anderer Tagungshotels
D) Privatadresse jedes Teilnehmers
E) Zeitlicher Ablauf und Raum
LOESUNG: A, E
ERKLAERUNG: Laut Fachkunde Veranstaltungen enthält das Function Sheet alle
  Infos für die Abteilungen: Termin, Ablauf, Raum, Bestuhlung, Technik,
  Speisen, Getränke und Besonderheiten.
QUELLE: Fachkunde Veranstaltungen
[/FRAGE]
[FRAGE]
ID: VERANST-2-010
LEVEL: 2
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Tischbedarf
TYP: RECHNEN
SITUATION: Zu einer Feier kommen 86 Gäste. An einem runden Tisch sitzen 10
  Personen.
FRAGE: Wie viele runde Tische brauchst du mindestens?
EINHEIT: Tische
LOESUNG: 9
TOLERANZ: 0
TIPP: Tische = Gäste : Plätze pro Tisch, immer aufrunden
ERKLAERUNG: Laut Veranstaltungsplanung: 86 : 10 = 8,6, aufgerundet 9 Tische.
QUELLE: Fachkunde Veranstaltungen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG VERANST – LEVEL 3   (Veranstaltungen und Bankett)
--------------------------------------------------------------------------------
[FRAGE]
ID: VERANST-3-001
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Veranstaltungsrechnung
TYP: MC1
SITUATION: Für 70 Gäste kostet das Menü 46 € pro Person und die
  Getränkepauschale 28 € pro Person. Die Dekoration kostet pauschal 350 €.
  Der Kunde hat 2.000 € angezahlt.
FRAGE: Wie hoch ist der Restbetrag?
A) 3.180 €
B) 3.530 €
C) 3.880 €
D) 5.530 €
LOESUNG: B
ERKLAERUNG: Laut Rechnung: 70 x (46 € + 28 €) = 5.180 €, + 350 € = 5.530 €,
  – 2.000 € Anzahlung = 3.530 € Restbetrag.
QUELLE: Kalkulation Veranstaltung
[/FRAGE]
[FRAGE]
ID: VERANST-3-002
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Stornobedingungen
TYP: MC1
SITUATION: Ein Kunde storniert seine Hochzeit drei Wochen vor dem Termin.
FRAGE: Wovon hängt ab, wie viel er zahlen muss?
A) Ein Rücktritt ist immer kostenlos
B) Er muss in jedem Fall den vollen Preis zahlen
C) Von den im Vertrag vereinbarten Stornobedingungen
D) Allein vom Wetter am geplanten Tag
LOESUNG: C
ERKLAERUNG: Laut BGB gelten die vertraglich vereinbarten Bedingungen. Ohne
  Regelung kann der Betrieb den Preis verlangen, muss sich aber ersparte
  Aufwendungen und eine anderweitige Vermietung anrechnen lassen.
QUELLE: BGB / Veranstaltungsvertrag
[/FRAGE]
[FRAGE]
ID: VERANST-3-003
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Option
TYP: MC1
SITUATION: Ein Kunde möchte den Saal für den 14. Juni reservieren, ist sich
  aber noch nicht sicher.
FRAGE: Was bedeutet es, wenn eine Option bis 1. März eingeräumt wird?
A) Der Saal wird bis 1. März geblockt, danach verfällt er ohne Zusage.
B) Der Kunde erhält bei Buchung bis 1. März einen Frühbucherrabatt.
C) Der Kunde hat den Saal fest gebucht und muss bis 1. März bezahlen.
D) Der Saal kann bis 1. März trotzdem an andere Kunden vergeben werden.
LOESUNG: A
ERKLAERUNG: Laut Veranstaltungskunde ist eine Option eine befristete,
  unverbindliche Vorreservierung. Bis zum Optionsdatum wird der Raum nicht
  anderweitig vergeben.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-3-004
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Gästebefragung Methode
TYP: MC1
SITUATION: Nach einer Feier soll die Zufriedenheit ermittelt werden. Man
  überlegt zwischen Online-Umfrage und persönlicher Befragung.
FRAGE: Was ist ein typischer Vorteil der Online-Umfrage?
A) Sie hat immer die höchste Rücklaufquote.
B) Die Antworten sind ausführlicher.
C) Sie ist günstig und schnell auszuwerten.
D) Man kann direkt nachfragen.
LOESUNG: C
ERKLAERUNG: Laut Marketinglehre sind Online-Umfragen kostengünstig und
  automatisch auswertbar. Nachteile: geringere Rücklaufquote, keine
  Rückfragen. Persönliche Befragungen sind aufwendiger, liefern aber mehr
  Rücklauf.
QUELLE: Marketing
[/FRAGE]
[FRAGE]
ID: VERANST-3-005
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Ablaufplan
TYP: MC1
SITUATION: Eine Hochzeitsfeier beginnt um 17 Uhr.
FRAGE: Welche Reihenfolge ist im Ablaufplan sinnvoll?
A) Begrüßung – Sektempfang – Hauptgang – Vorspeise und Suppe – Tanz – Torte
   und Dessert
B) Sektempfang – Vorspeise und Suppe – Tanz – Begrüßung – Hauptgang – Torte
   und Dessert
C) Sektempfang – Begrüßung – Hauptgang – Vorspeise und Suppe – Torte und
   Dessert – Tanz
D) Sektempfang – Begrüßung – Vorspeise und Suppe – Hauptgang – Torte und
   Dessert – Tanz
LOESUNG: D
ERKLAERUNG: Laut Veranstaltungskunde folgt der Ablauf dem Rhythmus der
  Feier: Empfang, Begrüßung, Menüfolge in der richtigen Reihenfolge, danach
  Torte, Dessert und Unterhaltung.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-3-006
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Weinservice Bankett
TYP: MC1
SITUATION: Beim Bankett gibt es zum Fisch Weißwein und zum Fleisch Rotwein.
FRAGE: Wann wird der Rotwein eingeschenkt?
A) Erst nach dem Dessert
B) Kurz bevor der Fleischgang serviert wird
C) Gleichzeitig mit dem Weißwein zur Vorspeise
D) Gleich beim Sektempfang
LOESUNG: B
ERKLAERUNG: Laut Servicekunde wird der Wein vor dem passenden Gang
  eingeschenkt, damit der Gast ihn zum ersten Bissen hat. Leere Gläser des
  vorherigen Gangs werden ausgehoben.
QUELLE: Servicekunde (Bankett)
[/FRAGE]
[FRAGE]
ID: VERANST-3-007
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Raumbedarf
TYP: MC1
SITUATION: Für einen Stehempfang rechnet man mit 0,8 m² pro Person, für ein
  Bankett mit runden Tischen mit 1,5 m² pro Person. Der Saal hat 180 m².
FRAGE: Wie viele Gäste passen jeweils höchstens hinein?
A) Stehempfang 225, Bankett 120
B) Stehempfang 225, Bankett 135
C) Stehempfang 144, Bankett 270
D) Stehempfang 180, Bankett 180
LOESUNG: A
ERKLAERUNG: Laut Raumplanung: Stehempfang 180 m² : 0,8 m² = 225 Gäste,
  Bankett 180 m² : 1,5 m² = 120 Gäste.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-3-008
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Aperitif Bankett
TYP: MC1
SITUATION: Zum Sektempfang soll auch ein alkoholfreier Aperitif angeboten
  werden.
FRAGE: Welches Angebot passt am besten?
A) Alkoholfreier Sekt oder ein alkoholfreier Bitter-Aperitif mit Tonic
B) Ein Radler, weil es weniger Alkohol als Sekt hat
C) Ein Glas Prosecco, weil er nur wenig Alkohol hat
D) Ein Glas Traubensaft pur, weil es farblich zum Sekt passt
LOESUNG: A
ERKLAERUNG: Laut Getränkekunde soll ein Aperitif herb, prickelnd oder leicht
  bitter sein und den Appetit anregen. Alkoholfreie Varianten erfüllen das
  ebenso.
QUELLE: Getränkekunde
[/FRAGE]
[FRAGE]
ID: VERANST-3-009
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Bankettkalkulation MC2
TYP: MC2
SITUATION: Ein Menü kostet 48 € pro Person. 60 Gäste sind fest gebucht, das
  Hotel gewährt 5 % Rabatt.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Ohne Rabatt beträgt der Menüumsatz 2.880 €.
B) Mit Rabatt beträgt der Umsatz 2.880 €.
C) Mit Rabatt kostet ein Menü 43,00 €.
D) Der Rabatt beträgt 240 €.
E) Der Rabatt beträgt 144 €.
LOESUNG: A, E
ERKLAERUNG: Laut Bankettkalkulation: 60 x 48 € = 2.880 €. 5 % davon sind 144
  €. Mit Rabatt bleiben 2.736 €, das sind 45,60 € pro Person.
QUELLE: Bankettkalkulation
[/FRAGE]
[FRAGE]
ID: VERANST-3-010
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Bankettpreis
TYP: RECHNEN
SITUATION: Menü 52,00 € pro Person, Getränkepauschale 28,00 € pro Person, 70
  Gäste, Raummiete 350,00 €.
FRAGE: Wie hoch ist der Gesamtpreis der Veranstaltung?
EINHEIT: €
LOESUNG: 5.950,00
TOLERANZ: 0,01
TIPP: Gesamt = Gäste x (Menü + Pauschale) + Raummiete
ERKLAERUNG: Laut Bankettkalkulation: 70 x 80,00 € = 5.600,00 € + 350,00 € =
  5.950,00 €.
QUELLE: Bankettkalkulation
[/FRAGE]
[FRAGE]
ID: VERANST-3-011
LEVEL: 3
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Anzahlung
TYP: RECHNEN
SITUATION: Der Veranstaltungsvertrag beträgt 8.400 €. Vereinbart sind 30 %
  Anzahlung.
FRAGE: Wie hoch ist die Anzahlung?
EINHEIT: €
LOESUNG: 2.520,00
TOLERANZ: 0,01
TIPP: Anzahlung = Vertragssumme x Prozentsatz : 100
ERKLAERUNG: Laut Bankettkalkulation: 8.400 € x 30 : 100 = 2.520,00 €.
QUELLE: Bankettkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG VERANST – LEVEL 4   (Veranstaltungen und Bankett)
--------------------------------------------------------------------------------
[FRAGE]
ID: VERANST-4-001
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Hochzeitspaket Rabatt
TYP: MC1
SITUATION: Ein Hochzeitspaket kostet 92 € pro Person. Für 80 Gäste gibt es 5
  % Rabatt. Die Anzahlung beträgt 30 % des rabattierten Preises.
FRAGE: Wie hoch ist die Anzahlung?
A) 6.992,00 €
B) 2.097,60 €
C) 2.318,40 €
D) 2.208,00 €
LOESUNG: B
ERKLAERUNG: Laut Rechnung: 80 x 92 € = 7.360 €, – 5 % (368 €) = 6.992 €.
  Anzahlung 30 % = 2.097,60 €.
QUELLE: Kalkulation Veranstaltung
[/FRAGE]
[FRAGE]
ID: VERANST-4-002
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Haftung Fremdleistung
TYP: MC1
SITUATION: Der Kunde bringt für seine Feier einen eigenen DJ mit, der eine
  Wand beschädigt.
FRAGE: Wer haftet in der Regel gegenüber dem Betrieb?
A) Immer der Betrieb, weil er die Räume vermietet
B) Alle Gäste der Feier gemeinsam zu gleichen Teilen
C) Der Veranstalter bzw. der Verursacher, wenn das im Vertrag so geregelt
   ist
D) Niemand, weil Schäden bei Feiern über die Haftpflicht des Betriebs laufen
LOESUNG: C
ERKLAERUNG: Laut BGB haftet, wer einen Schaden schuldhaft verursacht. Im
  Bankettvertrag wird meist geregelt, dass der Veranstalter für Schäden
  durch seine Gäste und Fremdleister einsteht.
QUELLE: BGB / Veranstaltungsvertrag
[/FRAGE]
[FRAGE]
ID: VERANST-4-003
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Sitzordnung
TYP: MC1
SITUATION: Bei einem Firmenjubiläum sitzen Geschäftsführer, Ehrengäste und
  Ehepartner an einer Ehrentafel.
FRAGE: Wo wird der wichtigste Ehrengast traditionell platziert?
A) Am anderen Ende der Tafel
B) Links neben dem Gastgeber
C) Rechts neben dem Gastgeber
D) An einem Einzeltisch
LOESUNG: C
ERKLAERUNG: Laut Protokoll gilt der Platz rechts vom Gastgeber als
  Ehrenplatz. Weitere Gäste werden nach Rang abwechselnd rechts und links
  platziert.
QUELLE: Veranstaltungskunde / Protokoll
[/FRAGE]
[FRAGE]
ID: VERANST-4-004
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Personalplanung Bankett
TYP: MC1
SITUATION: Für ein Gala-Dinner mit 240 Gästen plant der Bankettleiter eine
  Servicekraft pro 12 Gäste und zusätzlich eine Kraft je 40 Gäste für
  Getränke.
FRAGE: Wie viele Servicekräfte werden benötigt?
A) 24
B) 32
C) 26
D) 20
LOESUNG: C
ERKLAERUNG: Laut Personalplanung: 240 : 12 = 20 Kräfte für Speisen, 240 : 40
  = 6 für Getränke, zusammen 26.
QUELLE: Veranstaltungskunde
[/FRAGE]
[FRAGE]
ID: VERANST-4-005
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Preis pro Person
TYP: MC1
SITUATION: Eine Tagung für 25 Personen kostet: Raummiete 500 €, Technik 150
  €, Pausen und Mittagessen 38 € pro Person.
FRAGE: Wie hoch sind die Kosten pro Person?
A) 38 €
B) 1.600 €
C) 64 €
D) 26 €
LOESUNG: C
ERKLAERUNG: Laut Rechnung: Pauschalen 500 € + 150 € = 650 €, : 25 = 26 € pro
  Person. Plus 38 € Verpflegung = 64 € pro Person.
QUELLE: Kalkulation Veranstaltung
[/FRAGE]
[FRAGE]
ID: VERANST-4-006
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Menükarte Rechtschreibung
TYP: MC1
SITUATION: Auf einer Menükarte steht "Rinderkraftbrühe mit Eierstich,
  Rinderroulade mit Rotkohl, Crème brûlée".
FRAGE: Was ist fachlich zu bemängeln?
A) Rind wiederholt sich in Suppe und Hauptgang
B) Eine Suppe darf nie vor dem Hauptgang kommen
C) Rotkohl passt nicht zur Roulade
D) "Crème brûlée" ist falsch geschrieben
LOESUNG: A
ERKLAERUNG: Laut Menülehre soll sich die Hauptzutat nicht wiederholen.
  Rinderkraftbrühe und Rinderroulade stammen beide vom Rind. Eine
  Gemüsebrühe oder Geflügelkraftbrühe wäre besser.
QUELLE: Speisenkunde (Menülehre)
[/FRAGE]
[FRAGE]
ID: VERANST-4-007
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Nachhaltige Veranstaltung
TYP: MC1
SITUATION: Ein Kunde wünscht eine "Green Wedding".
FRAGE: Welche Maßnahme ist am wirkungsvollsten?
A) Erdbeeren im Dezember einfliegen lassen
B) Mehr Einwegdekoration verwenden
C) Regionale Speisen und Mehrweggeschirr
D) Alle Getränke in kleinen Einwegflaschen anbieten
LOESUNG: C
ERKLAERUNG: Laut Grundsätzen nachhaltiger Veranstaltungen verringern
  regionale und saisonale Produkte Transportwege, Mehrweg vermeidet Abfall.
  Weitere Maßnahmen: Leitungswasser in Karaffen, Reste spenden.
QUELLE: Nachhaltigkeit Veranstaltungen
[/FRAGE]
[FRAGE]
ID: VERANST-4-008
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Gästebefragung Auswertung
TYP: MC1
SITUATION: Nach 10 Veranstaltungen liegen 400 Bewertungen vor. 60 Gäste
  kritisieren die Lautstärke der Musik.
FRAGE: Wie viel Prozent sind das?
A) 15 %
B) 6 %
C) 60 %
D) 1,5 %
LOESUNG: A
ERKLAERUNG: Laut Prozentrechnung: 60 : 400 x 100 = 15 %. Das Ergebnis sollte
  im Team besprochen und z. B. mit dem DJ für künftige Feiern geklärt
  werden.
QUELLE: Marketing / Statistik
[/FRAGE]
[FRAGE]
ID: VERANST-4-009
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Brandschutz MC2
TYP: MC2
SITUATION: Im Saal findet eine Feier mit 180 Gästen statt.
FRAGE: Welche zwei Regeln gelten für die Sicherheit? (2 Antworten)
A) Notausgänge dürfen mit Deko verhängt werden.
B) Kerzen ohne Windlicht sind auf Tischen erlaubt.
C) Notausgänge müssen frei und gekennzeichnet sein.
D) Bei Feiern dürfen Fluchtwege zugestellt werden.
E) Die zugelassene Personenzahl darf nicht überschritten werden.
LOESUNG: C, E
ERKLAERUNG: Laut Versammlungsstättenverordnung müssen Rettungswege frei und
  gekennzeichnet bleiben, Dekorationen schwer entflammbar sein und die
  zugelassene Besucherzahl eingehalten werden.
QUELLE: Versammlungsstättenverordnung
[/FRAGE]
[FRAGE]
ID: VERANST-4-010
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Servicepersonal
TYP: RECHNEN
SITUATION: Beim gesetzten Menü betreut eine Servicekraft 12 Gäste. Erwartet
  werden 150 Gäste.
FRAGE: Wie viele Servicekräfte werden mindestens benötigt?
EINHEIT: Servicekräfte
LOESUNG: 13
TOLERANZ: 0
TIPP: Servicekräfte = Gäste : Gäste pro Kraft, immer aufrunden
ERKLAERUNG: Laut Veranstaltungsplanung: 150 : 12 = 12,5, aufgerundet 13
  Servicekräfte.
QUELLE: Fachkunde Veranstaltungen
[/FRAGE]
[FRAGE]
ID: VERANST-4-011
LEVEL: 4
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Stornogebühr Bankett
TYP: RECHNEN
SITUATION: Eine Feier für 60 Personen zu 75,00 € wird 3 Wochen vorher
  abgesagt. Laut Stornostaffel werden 40 % berechnet.
FRAGE: Wie hoch ist die Stornogebühr?
EINHEIT: €
LOESUNG: 1.800,00
TOLERANZ: 0,01
TIPP: Stornogebühr = Gäste x Preis x Stornosatz : 100
ERKLAERUNG: Laut Vertrag: 60 x 75,00 € = 4.500,00 €; davon 40 % = 1.800,00
  €.
QUELLE: Veranstaltungsvertrag / BGB § 537
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG VERANST – LEVEL 5   (Veranstaltungen und Bankett)
--------------------------------------------------------------------------------
[FRAGE]
ID: VERANST-5-001
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Gesamtkalkulation Bankett
TYP: MC1
SITUATION: Ein Bankett für 120 Personen: Menü-Materialeinsatz 14 € pro
  Person, Kalkulationsfaktor 3,2. Raummiete 600 € pauschal.
FRAGE: Wie hoch ist der Angebotspreis insgesamt?
A) 5.376 €
B) 7.296 €
C) 2.280 €
D) 5.976 €
LOESUNG: D
ERKLAERUNG: Laut Kalkulation: Menüpreis = 14 € x 3,2 = 44,80 € pro Person.
  120 x 44,80 € = 5.376 €, + 600 € Raummiete = 5.976 €.
QUELLE: Kalkulation Veranstaltung
[/FRAGE]
[FRAGE]
ID: VERANST-5-002
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Stornierung Rechtslage
TYP: MC1
SITUATION: Ein Veranstalter sagt eine Feier ohne vertragliche Stornoregel
  kurzfristig ab. Der Saal kann nicht mehr vermietet werden.
FRAGE: Was kann der Betrieb grundsätzlich verlangen?
A) Nichts, weil im Vertrag keine Stornoregel vereinbart wurde
B) Den vereinbarten Preis abzüglich ersparter Aufwendungen
C) Nur eine pauschale Bearbeitungsgebühr von 10 % ohne Nachweis
D) Den doppelten Preis als Vertragsstrafe
LOESUNG: B
ERKLAERUNG: Laut BGB behält der Betrieb bei Absage durch den Kunden seinen
  Anspruch auf die Vergütung, muss sich aber ersparte Aufwendungen (z. B.
  Wareneinsatz) und anderweitige Einnahmen anrechnen lassen.
QUELLE: BGB § 537 / § 648
[/FRAGE]
[FRAGE]
ID: VERANST-5-003
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Versammlungsstätte
TYP: MC1
SITUATION: Der Bankettsaal ist für 200 Personen zugelassen. Der Kunde möchte
  230 Gäste einladen.
FRAGE: Was gilt?
A) Mit zusätzlichem Servicepersonal darf die Zahl überschritten werden.
B) Bis zu 20 % mehr Gäste sind erlaubt, wenn genügend Stühle da sind.
C) Die zugelassene Personenzahl darf nie überschritten werden.
D) Die Zahl gilt nur bei Stehempfängen, nicht bei bestuhlten Feiern.
LOESUNG: C
ERKLAERUNG: Laut Versammlungsstättenverordnung richtet sich die Höchstzahl
  nach Rettungswegen und Brandschutz. Eine Überschreitung gefährdet
  Menschenleben und ist unzulässig.
QUELLE: Versammlungsstättenverordnung (VStättVO)
[/FRAGE]
[FRAGE]
ID: VERANST-5-004
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Wein zum Menü
TYP: MC1
SITUATION: Menü: Ziegenkäse-Salat – Rehrücken mit Preiselbeeren – Crème
  brûlée.
FRAGE: Welche Weinbegleitung ist fachlich am stimmigsten?
A) Zu allen Gängen derselbe trockene Riesling
B) Sauvignon Blanc – kräftiger Spätburgunder – edelsüße Auslese
C) Edelsüße Auslese – Sauvignon Blanc – kräftiger Spätburgunder
D) Kräftiger Spätburgunder – edelsüße Auslese – Sauvignon Blanc
LOESUNG: B
ERKLAERUNG: Laut Weinkunde passt frischer Sauvignon Blanc zu Ziegenkäse, ein
  kräftiger Rotwein zu Wild und ein Süßwein zum Dessert. Der Wein sollte
  mindestens so süß sein wie das Dessert.
QUELLE: Weinkunde (Food Pairing)
[/FRAGE]
[FRAGE]
ID: VERANST-5-005
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Deckungsbeitrag Veranstaltung
TYP: MC1
SITUATION: Eine Firmenfeier bringt 9.800 € Nettoumsatz. Variable Kosten
  (Ware, Aushilfen) betragen 4.100 €. Anteilige Fixkosten des Saals: 2.300
  €.
FRAGE: Wie hoch ist der Deckungsbeitrag der Veranstaltung?
A) 2.300 €
B) 7.500 €
C) 5.700 €
D) 3.400 €
LOESUNG: C
ERKLAERUNG: Laut Deckungsbeitragsrechnung: Deckungsbeitrag = Umsatz –
  variable Kosten = 9.800 € – 4.100 € = 5.700 €. Nach Abzug der Fixkosten
  bleiben 3.400 € Gewinn.
QUELLE: Kostenrechnung
[/FRAGE]
[FRAGE]
ID: VERANST-5-006
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Sitzplan Rang
TYP: MC1
SITUATION: An einer langen Ehrentafel sitzt der Gastgeber in der Mitte. Es
  gibt zwei Ehrengäste: einen Minister und einen Bürgermeister.
FRAGE: Wie werden sie nach Protokoll platziert?
A) Minister rechts vom Gastgeber, Bürgermeister links vom Gastgeber
B) Minister rechts vom Gastgeber, Bürgermeister rechts neben dem Minister
C) Minister gegenüber dem Gastgeber, Bürgermeister rechts vom Gastgeber
D) Bürgermeister rechts vom Gastgeber, Minister links vom Gastgeber
LOESUNG: A
ERKLAERUNG: Laut Protokoll erhält der ranghöchste Gast den Platz rechts vom
  Gastgeber, der zweithöchste den Platz links. Ein Minister steht im Rang
  über einem Bürgermeister.
QUELLE: Veranstaltungskunde / Protokoll
[/FRAGE]
[FRAGE]
ID: VERANST-5-007
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Bankettvertrag Personenzahl
TYP: MC1
SITUATION: Im Vertrag steht: "Die endgültige Personenzahl ist 5 Tage vorher
  verbindlich mitzuteilen. Abweichungen nach unten bis 5 % werden nicht
  berechnet." Gemeldet: 100 Personen, gekommen: 90.
FRAGE: Für wie viele Personen kann der Betrieb das Menü berechnen?
A) 95 Personen
B) 90 Personen
C) 100 Personen
D) 105 Personen
LOESUNG: A
ERKLAERUNG: Laut Vertragsklausel wird eine Abweichung bis 5 % (5 Personen)
  toleriert. Bei 90 statt 100 Gästen kann daher für 95 Personen berechnet
  werden.
QUELLE: Veranstaltungsvertrag
[/FRAGE]
[FRAGE]
ID: VERANST-5-008
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Veranstaltungsmarketing
TYP: MC1
SITUATION: Das Veranstaltungszentrum will mehr Firmenweihnachtsfeiern
  verkaufen.
FRAGE: Welche Maßnahme gehört zur Kommunikationspolitik?
A) Den Verkauf über eine Eventplattform mit Provision starten
B) Den Preis des Weihnachtsbuffets für Firmen um 10 % senken
C) Ein neues Menü mit Gans und regionalen Beilagen entwickeln
D) Ein Mailing mit Paketangebot an regionale Firmen versenden
LOESUNG: D
ERKLAERUNG: Laut Marketing-Mix gehören Werbung, Mailings und Social Media
  zur Kommunikationspolitik. Preissenkung ist Preispolitik, ein neues Menü
  Produktpolitik, Vertriebswege sind Distributionspolitik.
QUELLE: Marketing (Marketing-Mix)
[/FRAGE]
[FRAGE]
ID: VERANST-5-009
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: VEA
THEMA: Storno Veranstaltung MC2
TYP: MC2
SITUATION: Eine Hochzeit mit 80 Gästen wird zwei Wochen vorher abgesagt. Im
  Vertrag ist eine Stornostaffel vereinbart.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Ohne Feier muss das Paar gar nichts zahlen.
B) Das Hotel muss die Anzahlung voll zurückgeben.
C) Ersparte Aufwendungen werden berücksichtigt.
D) Das Hotel darf den doppelten Preis verlangen.
E) Die vereinbarte Stornogebühr kann verlangt werden.
LOESUNG: C, E
ERKLAERUNG: Laut BGB § 537 und Vertrag bleibt der Kunde zur Zahlung
  verpflichtet. Eine vereinbarte Stornostaffel pauschaliert den Anspruch;
  ersparte Aufwendungen (z. B. nicht gekaufte Waren) sind darin
  berücksichtigt.
QUELLE: BGB § 537 / Veranstaltungsvertrag
[/FRAGE]
[FRAGE]
ID: VERANST-5-010
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Gruppenpreis mit Freiplatz
TYP: RECHNEN
SITUATION: Eine Busgruppe mit 46 Personen bucht ein Menü zu 34,00 €. Pro 15
  zahlende Personen gibt es einen Freiplatz (für 45 Gäste also 3).
FRAGE: Wie hoch ist der Umsatz aus dem Menü?
EINHEIT: €
LOESUNG: 1.462,00
TOLERANZ: 0,01
TIPP: Zahlende Gäste = Gäste – Freiplätze; Umsatz = Zahlende x Preis
ERKLAERUNG: Laut Bankettkalkulation: 46 – 3 = 43 zahlende Gäste; 43 x 34,00
  € = 1.462,00 €.
QUELLE: Bankettkalkulation
[/FRAGE]
[FRAGE]
ID: VERANST-5-011
LEVEL: 5
TAGS: VERANST
BERUFE: HOFA, KHM, REVA
BEREICH: KAL
THEMA: Deckungsbeitrag Veranstaltung
TYP: RECHNEN
SITUATION: Eine Tagung bringt 9.800 € Nettoumsatz. Variable Kosten: Waren
  2.940 €, Aushilfen 1.260 €.
FRAGE: Wie hoch ist der Deckungsbeitrag?
EINHEIT: €
LOESUNG: 5.600,00
TOLERANZ: 0,01
TIPP: Deckungsbeitrag = Umsatz – variable Kosten
ERKLAERUNG: Laut Bankettkalkulation: 9.800 € – 2.940 € – 1.260 € = 5.600,00
  €.
QUELLE: Bankettkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG KUECHE – LEVEL 1   (Küche)
--------------------------------------------------------------------------------
[FRAGE]
ID: KUECHE-1-001
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Schnittformen
TYP: MC1
SITUATION: Für eine klare Suppe sollen Karotten in sehr kleine, gleichmäßige
  Würfel (2–3 mm) geschnitten werden.
FRAGE: Wie heißt diese Schnittform?
A) Julienne
B) Brunoise
C) Paysanne
D) Macédoine
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik sind Brunoise feine Würfel von 2–3 mm.
  Julienne sind feine Streifen, Paysanne dünne Blättchen, Macédoine größere
  Würfel von etwa 5 mm.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-002
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Schnittformen
TYP: MC1
SITUATION: Lauch soll für eine Garnitur in feine, etwa 1 mm dünne Streifen
  geschnitten werden.
FRAGE: Wie heißt diese Schnittform?
A) Julienne
B) Chiffonade
C) Mirepoix
D) Brunoise
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik sind Julienne feine Streifen von Gemüse.
  Chiffonade bezeichnet feine Streifen von Blattgemüse oder Kräutern, z. B.
  Basilikum. Mirepoix ist grob gewürfeltes Röstgemüse.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-003
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Messertechnik
TYP: MC1
SITUATION: Du schneidest Zwiebeln mit dem Kochmesser.
FRAGE: Welche Haltung schützt die Finger am besten?
A) Krallengriff: Fingerkuppen nach innen, das Messer führt an den
   Fingerknöcheln entlang
B) Zwiebel in der Hand halten und vorsichtig zum Körper hin schneiden
C) Finger flach auf das Schneidgut legen und das Messer langsam führen
D) Fingerkuppen gestreckt halten, das Messer führt an den Fingernägeln
   entlang
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik und Regeln der Berufsgenossenschaft schützt
  der Krallengriff vor Schnittverletzungen. Geschnitten wird immer auf einem
  rutschfesten Brett.
QUELLE: Küchentechnik / DGUV-Regel Küchen
[/FRAGE]
[FRAGE]
ID: KUECHE-1-004
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garverfahren
TYP: MC1
SITUATION: Brokkoli soll als Beilage schonend gegart werden, damit Farbe und
  Vitamine erhalten bleiben.
FRAGE: Welches Garverfahren ist am besten geeignet?
A) Kochen in viel Wasser über 20 Minuten
B) Frittieren
C) Schmoren
D) Dämpfen
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik gart Dämpfen im Wasserdampf ohne direkten
  Wasserkontakt. Dabei werden wasserlösliche Vitamine und Mineralstoffe am
  wenigsten ausgelaugt.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-005
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Blanchieren
TYP: MC1
SITUATION: Grüne Bohnen werden blanchiert und danach in Eiswasser gelegt.
FRAGE: Warum werden sie in Eiswasser abgeschreckt?
A) Damit der Garprozess stoppt und die grüne Farbe erhalten bleibt
B) Damit sie weicher werden und schneller fertig garen
C) Damit sie mehr Salz aufnehmen und kräftiger schmecken
D) Damit sich die Vitamine besser lösen und ins Wasser übergehen
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik werden Lebensmittel beim Blanchieren kurz in
  kochendes Wasser gegeben. Das Abschrecken stoppt das Weitergaren, Farbe
  und Biss bleiben erhalten.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-006
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kartoffelsorten
TYP: MC1
SITUATION: Für Kartoffelsalat werden Kartoffeln ausgewählt.
FRAGE: Welche Kocheigenschaft ist am besten geeignet?
A) Vorwiegend mehligkochend
B) Mehligkochend
C) Egal, alle Sorten sind gleich
D) Festkochend
LOESUNG: D
ERKLAERUNG: Laut Warenkunde zerfallen festkochende Kartoffeln nicht und
  behalten ihre Schnittform. Mehligkochende Sorten eignen sich für Püree,
  Klöße und Suppen.
QUELLE: Warenkunde Kartoffeln
[/FRAGE]
[FRAGE]
ID: KUECHE-1-007
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Salatzubereitung
TYP: MC1
SITUATION: Du bereitest Feldsalat für das Mittagsbuffet vor.
FRAGE: Welche Reihenfolge ist richtig?
A) Kurz waschen – marinieren – putzen – kühl stellen – servieren
B) Putzen – lange wässern – trockenschleudern – marinieren – kühl stellen
C) Putzen – marinieren – kurz waschen – trockenschleudern – kühl stellen
D) Putzen – kurz waschen – trockenschleudern – kühl stellen – marinieren
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik wird erst geputzt und dann kurz gewaschen,
  damit wenig Nährstoffe verloren gehen. Mariniert wird kurz vor dem
  Servieren, sonst fällt der Salat zusammen.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-008
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vinaigrette
TYP: MC1
SITUATION: Für den Salat wird eine Vinaigrette hergestellt.
FRAGE: Welche Grundzutaten gehören hinein?
A) Eigelb, geklärte Butter und Zitrone
B) Essig, Öl, Salz und Pfeffer
C) Mayonnaise, Joghurt und Zitronensaft
D) Sahne, Butter und etwas Mehl
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik ist die Vinaigrette eine Salatsauce aus Essig
  und Öl (meist im Verhältnis 1 : 3) mit Salz und Pfeffer. Senf hilft, die
  Zutaten zu verbinden.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-009
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Eier kochen
TYP: MC1
SITUATION: Ein Gast bestellt ein wachsweiches Frühstücksei (Größe M).
FRAGE: Wie lange wird es etwa ab dem Einlegen in sprudelnd kochendes Wasser
  gekocht?
A) 1–2 Minuten
B) 5–6 Minuten
C) 12–15 Minuten
D) 9–10 Minuten
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik ist ein Ei der Größe M nach etwa 5–6 Minuten
  wachsweich, nach 3–4 Minuten weich und nach 9–10 Minuten hart.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-010
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Pochieren
TYP: MC1
SITUATION: Für das Frühstück werden Eier pochiert.
FRAGE: Was ist richtig?
A) Eier in kaltem Essigwasser aufsetzen und langsam bis zum Kochen erhitzen
B) Eier in siedendes Essigwasser ohne Salz geben, 3–4 Minuten garziehen
C) Eier in stark sprudelndes Salzwasser gleiten lassen und 6–7 Minuten garen
D) Eier in siedendes Wasser mit viel Salz gleiten lassen und 8 Minuten
   garziehen lassen
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik wird beim Pochieren knapp unter dem
  Siedepunkt gegart. Essig lässt das Eiweiß schneller stocken, Salz würde es
  eher zerfließen lassen.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-011
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Brandschutz Fett
TYP: MC1
SITUATION: In einer Pfanne entzündet sich das Fett.
FRAGE: Wie reagierst du richtig?
A) Mit einem Glas Wasser schnell löschen
B) Die brennende Pfanne schnell ins Spülbecken tragen
C) Hitze aus und mit Deckel oder Fettbrandlöscher (Klasse F) ersticken
D) Mit einem ABC-Pulverlöscher aus kurzer Distanz direkt ins Fett sprühen
LOESUNG: C
ERKLAERUNG: Laut Brandschutzregeln führt Wasser auf brennendem Fett zu einer
  Fettexplosion. Fettbrände werden erstickt. Mehl kann Staubexplosionen
  verursachen.
QUELLE: DGUV-Regel Küchen / Brandschutz
[/FRAGE]
[FRAGE]
ID: KUECHE-1-012
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Küchenbrigade
TYP: MC1
SITUATION: In der Küche des Hotels werden die Posten französisch benannt.
FRAGE: Welcher Posten ist für kalte Speisen zuständig?
A) Saucier
B) Pâtissier
C) Gardemanger
D) Entremetier
LOESUNG: C
ERKLAERUNG: Laut Küchenorganisation ist der Gardemanger für die kalte Küche
  (Vorspeisen, Salate, Aufschnitt) zuständig. Der Saucier macht Saucen, der
  Entremetier Beilagen, der Pâtissier Desserts und Gebäck.
QUELLE: Küchenorganisation
[/FRAGE]
[FRAGE]
ID: KUECHE-1-013
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Küchenbrigade
TYP: MC1
SITUATION: Ein neuer Kollege fragt, wer im Restaurant für Süßspeisen und
  Gebäck zuständig ist.
FRAGE: Wie heißt dieser Posten?
A) Gardemanger
B) Pâtissier
C) Poissonnier
D) Rôtisseur
LOESUNG: B
ERKLAERUNG: Laut Küchenorganisation ist der Pâtissier (Küchenkonditor) für
  Desserts, Gebäck und Eis zuständig. Der Rôtisseur brät, der Poissonnier
  bereitet Fisch zu.
QUELLE: Küchenorganisation
[/FRAGE]
[FRAGE]
ID: KUECHE-1-014
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Gemüse waschen
TYP: MC1
SITUATION: Karotten werden für Rohkost vorbereitet.
FRAGE: Warum wäscht man Gemüse kurz und im Ganzen, also vor dem Schneiden?
A) Damit wasserlösliche Vitamine und Mineralstoffe nicht ausgeschwemmt
   werden
B) Damit es mehr Wasser aufnimmt und dadurch frischer wirkt
C) Damit Schmutz nicht in die Schnittflächen gelangt und es heller bleibt
D) Damit es nach dem Schneiden schneller trocknet und knackig bleibt
LOESUNG: A
ERKLAERUNG: Laut Ernährungslehre gehen beim Waschen zerkleinerter Ware viele
  wasserlösliche Vitamine (z. B. Vitamin C) verloren. Deshalb erst waschen,
  dann schneiden.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-1-015
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kartoffelpüree
TYP: MC1
SITUATION: Du willst ein lockeres Kartoffelpüree herstellen.
FRAGE: Welches Gerät verwendest du?
A) Standmixer
B) Fleischwolf
C) Kartoffelpresse oder Passiergerät
D) Pürierstab auf höchster Stufe
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik zerstören Pürierstab und Mixer die
  Stärkezellen, das Püree wird klebrig. Mit Presse oder Passiergerät bleibt
  es locker.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-016
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Reinigung Aufschnittmaschine
TYP: MC1
SITUATION: Du möchtest die Aufschnittmaschine reinigen.
FRAGE: Was tust du zuerst?
A) Die Maschine laufen lassen, damit Reste abgeschleudert werden
B) Die Maschine unter fließendes Wasser halten
C) Das Messer mit einem feuchten Tuch abwischen
D) Gerät ausschalten und den Netzstecker ziehen
LOESUNG: D
ERKLAERUNG: Laut Regeln der Berufsgenossenschaft werden Maschinen vor der
  Reinigung vom Strom getrennt. Das Messer wird mit Schnittschutzhandschuhen
  von innen nach außen gereinigt.
QUELLE: DGUV-Regel Küchen
[/FRAGE]
[FRAGE]
ID: KUECHE-1-017
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kräuter
TYP: MC1
SITUATION: Für eine Tomatensauce nach italienischer Art suchst du ein
  passendes Kraut.
FRAGE: Welches Kraut passt am besten?
A) Kerbel
B) Liebstöckel
C) Dill
D) Basilikum
LOESUNG: D
ERKLAERUNG: Laut Warenkunde ist Basilikum ein typisches Kraut der
  italienischen Küche und harmoniert mit Tomaten. Dill passt z. B. zu Fisch
  und Gurken.
QUELLE: Warenkunde Kräuter
[/FRAGE]
[FRAGE]
ID: KUECHE-1-018
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Grundbrühe
TYP: MC1
SITUATION: Für eine Kraftbrühe werden Rinderknochen angesetzt.
FRAGE: Wie setzt du die Knochen richtig an?
A) Mit kaltem Wasser aufsetzen, langsam aufkochen und den Schaum abschöpfen
B) Mit heißem Wasser aufsetzen und kräftig salzen, damit der Geschmack
   übergeht
C) Mit kaltem Wasser aufsetzen und sprudelnd kochen lassen, ohne
   abzuschäumen
D) Mit kochendem Wasser übergießen, damit sich die Poren schließen
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik lösen sich Geschmacks- und Eiweißstoffe am
  besten, wenn Knochen kalt angesetzt werden. Das gerinnende Eiweiß steigt
  als Schaum auf und wird abgeschöpft, so bleibt die Brühe klar.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-019
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vegetarisch
TYP: MC1
SITUATION: Ein Gast isst vegetarisch (ovo-lacto).
FRAGE: Welches Lebensmittel darf er NICHT essen?
A) Butter
B) Gelatine
C) Eier
D) Käse
LOESUNG: B
ERKLAERUNG: Laut Ernährungslehre essen Ovo-lacto-Vegetarier Eier und
  Milchprodukte, aber kein Fleisch und keinen Fisch. Gelatine wird aus
  Schweine- oder Rinderhaut und -knochen gewonnen.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-1-020
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garverfahren trocken
TYP: MC1
SITUATION: Du erklärst einem Praktikanten die Garverfahren.
FRAGE: Welches Garverfahren gehört zu den trockenen Garverfahren?
A) Braten
B) Pochieren
C) Dämpfen
D) Dünsten
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik garen trockene Verfahren mit heißer Luft,
  Fett oder Strahlung (Braten, Grillen, Backen, Frittieren). Feuchte
  Verfahren nutzen Wasser oder Dampf.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-021
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Rührei
TYP: MC1
SITUATION: Du bereitest Rührei für das Frühstücksbuffet zu.
FRAGE: Wie gelingt ein saftiges Rührei?
A) Die Eimasse unter ständigem Rühren aufkochen lassen
B) Bei höchster Hitze ohne Rühren schnell stocken lassen
C) Lange bei niedriger Hitze warmhalten, bis die Masse fest und trocken ist
D) Bei mittlerer Hitze unter Rühren langsam stocken lassen
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik stockt Eiweiß bei etwa 60–70 °C. Bei zu
  großer Hitze wird Rührei trocken und körnig. Langes Warmhalten
  verschlechtert Qualität und Hygiene.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-1-022
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Erste Hilfe Verbrennung
TYP: MC1
SITUATION: Ein Kollege verbrennt sich leicht an einer heißen Pfanne.
FRAGE: Was ist die richtige Erste Hilfe?
A) Butter oder Brandsalbe sofort dick auf die Brandstelle geben
B) Die Stelle etwa 10 Minuten mit handwarmem bis kühlem Leitungswasser
   kühlen
C) Eiswürfel direkt auf die Haut legen, bis der Schmerz nachlässt
D) Die Brandblase vorsichtig aufstechen, damit die Flüssigkeit abläuft
LOESUNG: B
ERKLAERUNG: Laut Erste-Hilfe-Regeln der Berufsgenossenschaft werden kleine
  Verbrennungen mit nicht zu kaltem Wasser gekühlt. Hausmittel und Eis
  schaden der Haut. Der Unfall wird im Verbandbuch eingetragen.
QUELLE: Erste Hilfe (DGUV)
[/FRAGE]
[FRAGE]
ID: KUECHE-1-023
LEVEL: 1
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garverfahren MC2
TYP: MC2
SITUATION: Du ordnest Garverfahren.
FRAGE: Welche zwei Garverfahren sind feuchte Garverfahren? (2 Antworten)
A) Frittieren
B) Pochieren
C) Grillen
D) Braten
E) Dämpfen
LOESUNG: B, E
ERKLAERUNG: Laut Küchentechnik garen feuchte Verfahren mit Wasser oder
  Dampf: Kochen, Pochieren (Garziehen), Dämpfen, Dünsten. Grillen, Braten
  und Frittieren sind trockene Garverfahren.
QUELLE: Küchentechnik
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG KUECHE – LEVEL 2   (Küche)
--------------------------------------------------------------------------------
[FRAGE]
ID: KUECHE-2-001
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Grundsaucen
TYP: MC1
SITUATION: Für Gratins wird eine helle Milchsauce gebraucht.
FRAGE: Wie heißt diese Grundsauce?
A) Velouté
B) Béchamel
C) Hollandaise
D) Demi-glace
LOESUNG: B
ERKLAERUNG: Laut Saucenlehre wird Béchamel aus heller Mehlschwitze und Milch
  hergestellt. Velouté wird mit hellem Fond aufgegossen, Demi-glace ist eine
  braune Sauce, Hollandaise eine warme Buttersauce.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-2-002
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Hollandaise
TYP: MC1
SITUATION: Die Sauce Hollandaise für den Spargel gerinnt.
FRAGE: Was ist die wahrscheinlichste Ursache?
A) Es wurde zu wenig Salz verwendet.
B) Die Sauce wurde in einer Edelstahlschüssel aufgeschlagen.
C) Das Wasserbad war zu heiß oder die Butter kam zu schnell.
D) Die Butter war geklärt.
LOESUNG: C
ERKLAERUNG: Laut Saucenlehre ist Hollandaise eine warm aufgeschlagene
  Emulsion aus Eigelb und Butter. Bei über ca. 75 °C gerinnt das Eigelb, bei
  zu schneller Butterzugabe bricht die Emulsion.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-2-003
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Mehlschwitze
TYP: MC1
SITUATION: Für eine helle Sauce wird eine Mehlschwitze (Roux) hergestellt.
FRAGE: Wie wird sie zubereitet?
A) Mehl in kalte Flüssigkeit einrühren und dann aufkochen
B) Butter und Mehl lange anrösten, bis sie dunkelbraun sind
C) Fett und Mehl im Verhältnis 1 : 3 verrühren, ohne zu erhitzen
D) Fett und Mehl 1 : 1 hell anschwitzen
LOESUNG: D
ERKLAERUNG: Laut Saucenlehre wird für eine helle Roux Fett und Mehl etwa im
  Verhältnis 1 : 1 kurz angeschwitzt. Für braune Saucen wird sie länger
  geröstet.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-2-004
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Mürbeteig
TYP: MC1
SITUATION: Für Obsttartelettes wird ein Mürbeteig hergestellt.
FRAGE: Welches Grundverhältnis von Zucker, Fett und Mehl gilt für den
  klassischen 1-2-3-Mürbeteig?
A) 1 Teil Fett, 2 Teile Mehl, 3 Teile Zucker
B) 1 Teil Zucker, 2 Teile Mehl, 3 Teile Fett
C) 1 Teil Zucker, 2 Teile Fett, 3 Teile Mehl
D) 1 Teil Mehl, 2 Teile Zucker, 3 Teile Fett
LOESUNG: C
ERKLAERUNG: Laut Backtechnik besteht der 1-2-3-Mürbeteig aus 100 g Zucker,
  200 g Butter und 300 g Mehl, oft mit Ei und Salz. Er wird kurz und kühl
  verarbeitet.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-005
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Hefeteig
TYP: MC1
SITUATION: Ein Hefeteig geht nicht auf.
FRAGE: Was ist eine wahrscheinliche Ursache?
A) Die Flüssigkeit war zu heiß für die Hefe.
B) Es wurde etwas Zucker zugegeben, der die Hefe ernährt.
C) Der Teig wurde an einem warmen, zugfreien Ort gelagert.
D) Der Teig wurde lange und kräftig geknetet.
LOESUNG: A
ERKLAERUNG: Laut Backtechnik arbeitet Hefe am besten bei etwa 30–35 °C. Über
  etwa 45 °C sterben die Hefezellen ab. Zucker und Wärme fördern die Gärung.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-006
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fleisch Teilstücke
TYP: MC1
SITUATION: Für einen Rinderschmorbraten soll ein passendes Teilstück
  bestellt werden.
FRAGE: Welches Teilstück eignet sich zum Schmoren?
A) Roastbeef
B) Filet
C) Schaufelstück
D) Hüftsteak
LOESUNG: C
ERKLAERUNG: Laut Warenkunde werden bindegewebsreiche Teilstücke wie
  Schulter, Wade oder Brust durch langes Schmoren zart. Filet, Roastbeef und
  Hüfte eignen sich zum Kurzbraten.
QUELLE: Warenkunde Fleisch
[/FRAGE]
[FRAGE]
ID: KUECHE-2-007
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fisch Frische
TYP: MC1
SITUATION: Bei der Warenannahme prüfst du frische Forellen.
FRAGE: Woran erkennst du frischen Fisch?
A) Starker Geruch nach Ammoniak und matte, schleimige Haut
B) Graue Kiemen und weiches Fleisch, in dem der Fingerdruck bleibt
C) Trübe, leicht eingesunkene Augen, die zeigen, dass der Fisch gut gereift
   ist
D) Klare, gewölbte Augen, rote Kiemen und festes, elastisches Fleisch
LOESUNG: D
ERKLAERUNG: Laut Warenkunde zeigen klare Augen, leuchtend rote Kiemen,
  glänzende Haut und elastisches Fleisch frischen Fisch. Ein stechender
  Geruch deutet auf Verderb hin.
QUELLE: Warenkunde Fisch
[/FRAGE]
[FRAGE]
ID: KUECHE-2-008
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Schmoren
TYP: MC1
SITUATION: Rinderrouladen werden geschmort.
FRAGE: Was ist für das Schmoren typisch?
A) In heißem Fett schwimmend garen
B) Anbraten, dann zugedeckt in wenig Flüssigkeit garen
C) Ohne Anbraten in viel Flüssigkeit offen kochen
D) Bei niedriger Temperatur im Vakuumbeutel im Wasserbad garen
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik verbindet Schmoren trockenes (Anbraten,
  Röstaromen) und feuchtes Garen (Flüssigkeit, Deckel). Es eignet sich für
  bindegewebsreiche Fleischstücke.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-009
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Rezeptur umrechnen
TYP: MC1
SITUATION: Ein Rezept für 10 Portionen Gratin braucht 2,4 kg Kartoffeln. Es
  werden 35 Portionen benötigt.
FRAGE: Wie viel kg Kartoffeln brauchst du?
A) 7,2 kg
B) 8,4 kg
C) 6,9 kg
D) 24 kg
LOESUNG: B
ERKLAERUNG: Laut Küchenkalkulation: 2,4 kg : 10 = 0,24 kg pro Portion. 0,24
  kg x 35 = 8,4 kg.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-2-010
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Mengen Frühstück
TYP: MC1
SITUATION: Pro Gast rechnest du mit 60 g Rührei. Ein Ei wiegt ohne Schale
  etwa 50 g. Es kommen 75 Gäste.
FRAGE: Wie viele Eier brauchst du?
A) 90 Eier
B) 75 Eier
C) 113 Eier
D) 150 Eier
LOESUNG: A
ERKLAERUNG: Laut Mengenrechnung: 75 x 60 g = 4.500 g Rührei. 4.500 g : 50 g
  = 90 Eier.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-2-011
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Allergene erkennen
TYP: MC1
SITUATION: Ein Gast mit Zöliakie fragt nach einer Bulgur-Pfanne.
FRAGE: Was antwortest du?
A) Das Gericht ist geeignet, weil Bulgur aus Hirse hergestellt wird.
B) Das Gericht ist ungeeignet, weil Bulgur Weizen ist.
C) Das Gericht ist geeignet, wenn der Bulgur länger gekocht wird.
D) Das Gericht ist geeignet, weil Bulgur wie Reis glutenfrei ist.
LOESUNG: B
ERKLAERUNG: Laut LMIV gehört glutenhaltiges Getreide zu den Hauptallergenen.
  Bulgur ist vorgegarter, getrockneter Hartweizen. Glutenfreie Alternativen
  sind z. B. Reis, Hirse, Quinoa oder Kartoffeln.
QUELLE: LMIV Anhang II
[/FRAGE]
[FRAGE]
ID: KUECHE-2-012
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Brandmasse
TYP: MC1
SITUATION: Für Windbeutel wird eine Brandmasse hergestellt.
FRAGE: Was bedeutet "abbrennen" bei der Brandmasse?
A) Mehl in kochendes Fettwasser rühren, bis ein Kloß entsteht
B) Mehl und Eier zusammen in kaltes Wasser rühren und aufkochen
C) Die Masse im Ofen bei hoher Temperatur dunkel abbacken
D) Die fertigen Windbeutel kurz mit Alkohol flambieren
LOESUNG: A
ERKLAERUNG: Laut Backtechnik verkleistert beim Abbrennen die Stärke im Mehl.
  Danach werden nach und nach Eier eingearbeitet, bis die Masse glänzt und
  reißend vom Löffel fällt.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-013
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Gewürze
TYP: MC1
SITUATION: Ein Gulasch soll klassisch gewürzt werden.
FRAGE: Welche Gewürze sind typisch?
A) Paprika und Kümmel
B) Zimt und Vanille
C) Dill und Kerbel
D) Kardamom und Nelken
LOESUNG: A
ERKLAERUNG: Laut Warenkunde gehören zum ungarischen Gulasch Paprika (edelsüß
  und rosenscharf), Kümmel, Zwiebeln und Majoran. Zimt und Vanille passen
  eher zu Desserts.
QUELLE: Warenkunde Gewürze
[/FRAGE]
[FRAGE]
ID: KUECHE-2-014
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Nährstoffe
TYP: MC1
SITUATION: In der Ausbildung lernst du die Grundnährstoffe kennen.
FRAGE: Welcher Nährstoff liefert pro Gramm die meiste Energie?
A) Fett mit etwa 9 kcal pro Gramm
B) Wasser mit etwa 4 kcal pro Gramm
C) Eiweiß mit etwa 9 kcal pro Gramm
D) Kohlenhydrate mit etwa 9 kcal pro Gramm
LOESUNG: A
ERKLAERUNG: Laut Ernährungslehre liefern Fett etwa 9 kcal/g, Kohlenhydrate
  und Eiweiß je etwa 4 kcal/g. Wasser liefert keine Energie.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-2-015
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garnieren
TYP: MC1
SITUATION: Ein Hauptgang wird für ein Bankett angerichtet.
FRAGE: Welche Regel gilt beim Anrichten?
A) Der Tellerrand bleibt sauber, Garnituren sind essbar und passen zum
   Gericht
B) Dekorationen dürfen auch nicht essbar sein, wenn sie schön aussehen
C) Je mehr Farben und Komponenten, desto hochwertiger wirkt der Teller
D) Der Tellerrand wird mit Saucenpunkten und Pulvern verziert
LOESUNG: A
ERKLAERUNG: Laut Anrichteregeln bleibt der Tellerrand frei und sauber.
  Garnituren müssen essbar sein und geschmacklich zum Gericht passen.
QUELLE: Küchentechnik / Anrichten
[/FRAGE]
[FRAGE]
ID: KUECHE-2-016
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vakuumieren
TYP: MC1
SITUATION: Gegarte Speisen werden vakuumiert gelagert.
FRAGE: Welcher Vorteil entsteht durch das Vakuumieren?
A) Vakuumieren tötet alle Keime ab
B) Vakuumierte Ware muss nicht mehr gekühlt werden
C) Weniger Sauerstoff verzögert den Verderb
D) Vakuumierte Ware hält unbegrenzt
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik verlangsamt das Vakuumieren Oxidation und das
  Wachstum vieler Keime. Gekühlt werden muss die Ware trotzdem, denn manche
  Bakterien wachsen auch ohne Sauerstoff.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-017
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Eis Portionierer
TYP: MC1
SITUATION: Am Eisstand wird der Portionierer zwischendurch in Wasser
  gestellt.
FRAGE: Was ist hygienisch richtig?
A) Er wird in das Eis gesteckt.
B) Er steht den ganzen Tag im selben warmen Wasser.
C) Er wird mit einem Geschirrtuch abgewischt und auf den Tresen gelegt.
D) Er steht in fließend kaltem Wasser oder das Wasser wird sehr häufig
   gewechselt.
LOESUNG: D
ERKLAERUNG: Laut Hygieneleitlinie vermehren sich Keime in stehendem, warmem
  Wasser schnell. Deshalb wird fließend kaltes Wasser (Portionierspüle)
  verwendet.
QUELLE: Hygieneleitlinie Gastgewerbe
[/FRAGE]
[FRAGE]
ID: KUECHE-2-018
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Pasta kochen
TYP: MC1
SITUATION: Spaghetti werden für das Mittagsgeschäft gekocht.
FRAGE: Was ist fachlich richtig?
A) Nach dem Kochen lange in kaltem Wasser liegen lassen
B) Öl ins Wasser geben, damit die Sauce besser haftet
C) In reichlich sprudelnd kochendem Salzwasser al dente garen
D) In wenig kaltem Wasser aufsetzen und weich kochen
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik werden Nudeln in viel kochendem Salzwasser
  bissfest (al dente) gegart. Öl im Wasser verhindert, dass die Sauce später
  haftet.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-019
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fleisch parieren
TYP: MC1
SITUATION: Ein Schweinerücken wird zu Steaks verarbeitet.
FRAGE: Was bedeutet "parieren"?
A) Das Fleisch mit dem Plattiereisen flach klopfen
B) Das Fleisch mit Speck umwickeln
C) Das Fleisch in Marinade einlegen
D) Sehnen, Silberhaut und überschüssiges Fett entfernen
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik bedeutet Parieren das Entfernen von Sehnen,
  Häuten und Fett. Die Abschnitte (Parüren) können für Fonds oder Saucen
  genutzt werden.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-020
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Soßenbindung Stärke
TYP: MC1
SITUATION: Eine Bratensauce soll schnell gebunden werden.
FRAGE: Wie verwendest du Speisestärke richtig?
A) Mit heißer Flüssigkeit anrühren und lange mitkochen
B) Kalt anrühren und in die kochende Sauce rühren
C) In heißem Fett anschwitzen wie eine Mehlschwitze
D) Trocken in die kochende Sauce streuen und kräftig rühren
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik verklumpt Stärke in heißer Flüssigkeit
  sofort. Kalt angerührt und in die kochende Sauce gegeben, bindet sie
  gleichmäßig.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-021
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Desserts Pudding
TYP: MC1
SITUATION: Vanillepudding wird für das Buffet hergestellt.
FRAGE: Warum wird der Pudding nach dem Kochen mit Folie direkt auf der
  Oberfläche abgedeckt?
A) Damit er schneller fest wird
B) Damit er nicht gekühlt werden muss
C) Damit sich keine Haut bildet
D) Damit er süßer schmeckt
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik trocknet die Oberfläche beim Abkühlen aus und
  es bildet sich eine Haut aus Eiweiß und Stärke. Folie direkt auf der
  Oberfläche verhindert das.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-022
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garnituren Kartoffel
TYP: MC1
SITUATION: Auf der Karte stehen Bratkartoffeln, Salzkartoffeln, Pommes
  frites und Kartoffelgratin.
FRAGE: Welche Zuordnung von Gericht und Garverfahren ist richtig?
A) Bratkartoffeln – Pochieren
B) Kartoffelgratin – Backen
C) Salzkartoffeln – Dämpfen in Fett
D) Pommes frites – Dünsten
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik werden Salzkartoffeln gekocht, Bratkartoffeln
  gebraten, Pommes frites frittiert und Gratin im Ofen gebacken bzw.
  überbacken.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-2-023
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Grundsaucen MC2
TYP: MC2
SITUATION: In der Saucenküche werden Grundsaucen hergestellt.
FRAGE: Welche zwei Saucen werden mit einer Mehlschwitze gebunden? (2
  Antworten)
A) Béchamelsauce
B) Sauce hollandaise
C) Velouté
D) Vinaigrette
E) Mayonnaise
LOESUNG: A, C
ERKLAERUNG: Laut Saucenlehre werden Béchamel (mit Milch) und Velouté (mit
  hellem Fond) mit einer hellen Mehlschwitze gebunden. Hollandaise und
  Mayonnaise sind Emulsionen, Vinaigrette ist eine Essig-Öl-Marinade.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-2-024
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Rezept umrechnen
TYP: RECHNEN
SITUATION: Ein Rezept für 4 Personen braucht 600 g Kartoffeln.
FRAGE: Wie viel Gramm brauchst du für 30 Personen?
EINHEIT: g
LOESUNG: 4.500
TOLERANZ: 0
TIPP: Menge pro Person = Rezeptmenge : 4; x neue Personenzahl
ERKLAERUNG: Laut Küchenkalkulation: 600 g : 4 = 150 g; 150 g x 30 = 4.500 g.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-2-025
LEVEL: 2
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Materialeinsatz Portion
TYP: RECHNEN
SITUATION: Für eine Portion Gulasch: 180 g Rindfleisch zu 14,00 €/kg und
  Beilagen für 0,65 €.
FRAGE: Wie hoch ist der Materialeinsatz pro Portion?
EINHEIT: €
LOESUNG: 3,17
TOLERANZ: 0,01
TIPP: Kosten = Menge in kg x Kilopreis + übrige Zutaten
ERKLAERUNG: Laut Küchenkalkulation: 0,18 kg x 14,00 € = 2,52 € + 0,65 € =
  3,17 €.
QUELLE: Küchenkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG KUECHE – LEVEL 3   (Küche)
--------------------------------------------------------------------------------
[FRAGE]
ID: KUECHE-3-001
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fond
TYP: MC1
SITUATION: Für eine Demi-glace wird ein brauner Kalbsfond angesetzt.
FRAGE: Was unterscheidet einen braunen von einem hellen Fond?
A) Knochen und Gemüse werden vorher angeröstet.
B) Es wird kräftig gesalzen und lange reduziert.
C) Es werden zusätzlich Fischgräten mitgekocht.
D) Er wird nur aus Gemüse ohne Knochen gekocht.
LOESUNG: A
ERKLAERUNG: Laut Saucenlehre entstehen Farbe und Röstaromen des braunen
  Fonds durch das Anrösten von Knochen, Röstgemüse (Mirepoix) und
  Tomatenmark. Helle Fonds werden ohne Anrösten angesetzt.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-3-002
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Legieren
TYP: MC1
SITUATION: Eine Geflügelrahmsuppe soll mit Eigelb und Sahne verfeinert
  werden.
FRAGE: Was ist beim Legieren zu beachten?
A) Die Liaison mit etwas heißer Suppe angleichen und danach nicht mehr
   kochen lassen
B) Eigelb direkt in die sprudelnd kochende Suppe geben und kräftig rühren
C) Die Suppe nach dem Legieren kurz aufkochen, damit sie bindet
D) Die Liaison vorher erhitzen und kochend in die Suppe geben
LOESUNG: A
ERKLAERUNG: Laut Saucenlehre gerinnt Eigelb ab etwa 75–80 °C. Deshalb wird
  die Mischung aus Eigelb und Sahne (Liaison) temperiert eingerührt und die
  Suppe danach nicht mehr gekocht.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-3-003
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Emulsion
TYP: MC1
SITUATION: Für eine Mayonnaise werden Eigelb und Öl verbunden.
FRAGE: Welche Eigenschaft des Eigelbs macht das möglich?
A) Das Lecithin im Eigelb wirkt als Emulgator.
B) Das Eigelb enthält viel Stärke, die bindet.
C) Das Eiweiß im Eigelb gerinnt und macht die Mayonnaise fest.
D) Das Eigelb kühlt das Öl ab.
LOESUNG: A
ERKLAERUNG: Laut Lebensmitteltechnologie hat Lecithin einen fettliebenden
  und einen wasserliebenden Teil. So verbindet es Öl und die wässrigen
  Bestandteile zu einer stabilen Emulsion.
QUELLE: Lebensmitteltechnologie
[/FRAGE]
[FRAGE]
ID: KUECHE-3-004
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Sous-vide
TYP: MC1
SITUATION: Eine Rinderhüfte soll sous-vide gegart werden.
FRAGE: Was ist ein typischer Vorteil dieses Verfahrens?
A) Besonders kurze Garzeit bei hoher Temperatur
B) Genaue Garstufe und wenig Gewichtsverlust
C) Geringere Hygieneanforderungen, weil vakuumiert
D) Kräftige Röstaromen ohne Nachbraten
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik gart Sous-vide vakuumiert im Wasserbad bei
  genau eingestellter, niedriger Temperatur. Röstaromen entstehen erst beim
  Nachbraten. Die Hygieneanforderungen sind hoch.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-005
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kombidämpfer
TYP: MC1
SITUATION: In der Küche wird ein Kombidämpfer genutzt.
FRAGE: Welche Betriebsart kombiniert Heißluft und Dampf?
A) Kombinationsbetrieb (Heißluft-Dampf)
B) Niedertemperaturgaren mit Heißluft
C) Dampfbetrieb mit reduzierter Temperatur
D) Heißluftbetrieb mit Feuchteabzug (Delta-T)
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik kann der Kombidämpfer dämpfen, mit Heißluft
  garen oder beides kombinieren. Der Kombibetrieb verringert
  Gewichtsverluste und hält Fleisch saftig.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-006
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Regenerieren
TYP: MC1
SITUATION: Vorgegarte, gekühlte Beilagen werden im Bankett wieder erwärmt.
FRAGE: Wie heißt dieser Vorgang?
A) Glasieren
B) Legieren
C) Regenerieren
D) Blanchieren
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik bedeutet Regenerieren, gegarte und gekühlte
  Speisen schonend auf Verzehrtemperatur zu bringen, ohne sie weiter zu
  garen. Das ist Teil des Cook-and-Chill-Systems.
QUELLE: Küchentechnik (Cook & Chill)
[/FRAGE]
[FRAGE]
ID: KUECHE-3-007
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fischzubereitung
TYP: MC1
SITUATION: Zanderfilet soll auf der Haut gebraten werden.
FRAGE: Welche Vorgehensweise ist richtig?
A) Filet salzen und 30 Minuten ziehen lassen, dann in kalter Pfanne auf der
   Hautseite langsam erhitzen
B) Haut einritzen, in viel Butter bei schwacher Hitze lange braten, damit
   das Filet saftig bleibt
C) Haut trocken tupfen, ggf. einritzen, in heißem Öl auf der Hautseite
   knusprig braten und kurz wenden
D) Haut leicht bemehlen, bei mittlerer Hitze zuerst auf der Fleischseite
   braten und nur einmal wenden
LOESUNG: C
ERKLAERUNG: Laut Küchentechnik wird die Haut nur trocken richtig knusprig.
  Das Einritzen verhindert, dass sich das Filet wölbt. Fisch gart schnell
  und soll innen glasig bleiben.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-008
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Menüregeln
TYP: MC1
SITUATION: Ein Menü lautet: Rahmsuppe – Schnitzel in Rahmsauce mit
  Sahnekartoffeln – Sahnetorte.
FRAGE: Welche Kritik ist fachlich richtig?
A) Zum Schnitzel passen keine Sahnekartoffeln, sondern nur Pommes frites.
B) Das Menü ist zu schwer und wiederholt Sahne in jedem Gang.
C) Die Reihenfolge ist falsch, die Suppe gehört nach dem Hauptgang.
D) Das Menü hat zu wenig Gänge und braucht noch eine kalte Vorspeise.
LOESUNG: B
ERKLAERUNG: Laut Menülehre sollen sich Zutaten, Zubereitungsarten und Farben
  nicht wiederholen. Leichte und kräftige Gänge wechseln sich ab.
QUELLE: Speisenkunde (Menülehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-3-009
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Teigarten
TYP: MC1
SITUATION: Für einen Obstkuchen soll ein lockerer Teig ohne Hefe hergestellt
  werden, der hoch aufgeht.
FRAGE: Welcher Teig bzw. welche Masse wird mit Backpulver gelockert?
A) Mürbeteig nach 1-2-3
B) Rührmasse
C) Brandmasse
D) Blätterteig
LOESUNG: B
ERKLAERUNG: Laut Backtechnik wird Rührmasse chemisch mit Backpulver
  gelockert. Blätterteig geht durch Wasserdampf zwischen den Fettschichten
  auf, Brandmasse ebenfalls durch Dampf, Mürbeteig wird meist nicht
  gelockert.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-010
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Biskuit
TYP: MC1
SITUATION: Eine Biskuitmasse ist nach dem Backen flach und fest.
FRAGE: Was ist eine wahrscheinliche Ursache?
A) Die Masse wurde sofort nach dem Aufschlagen gebacken.
B) Der Ofen war zu heiß, deshalb ist der Biskuit zu stark aufgegangen.
C) Das Mehl wurde zu kräftig untergerührt.
D) Die Eier wurden zu lange aufgeschlagen und waren dadurch zu warm.
LOESUNG: C
ERKLAERUNG: Laut Backtechnik wird Biskuit durch aufgeschlagene Luft
  gelockert. Mehl wird nur vorsichtig untergehoben. Kräftiges Rühren oder
  langes Stehenlassen vor dem Backen zerstört die Lockerung.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-011
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Bratverlust Portionen
TYP: MC1
SITUATION: Ein Schweinebraten wiegt roh 4,0 kg. Der Bratverlust beträgt 25
  %. Eine Portion hat 150 g gegartes Fleisch.
FRAGE: Wie viele Portionen erhältst du?
A) 20 Portionen
B) 25 Portionen
C) 26 Portionen
D) 15 Portionen
LOESUNG: A
ERKLAERUNG: Laut Küchenkalkulation: 4,0 kg x 75 % = 3,0 kg = 3.000 g
  gegartes Fleisch. 3.000 g : 150 g = 20 Portionen.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-3-012
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Putzverlust Gemüse
TYP: MC1
SITUATION: Für 50 Beilagen brauchst du je 120 g geputzte Möhren. Der
  Putzverlust beträgt 20 %.
FRAGE: Wie viel kg ungeputzte Möhren bestellst du?
A) 7,2 kg
B) 6,0 kg
C) 7,5 kg
D) 4,8 kg
LOESUNG: C
ERKLAERUNG: Laut Küchenkalkulation: 50 x 120 g = 6,0 kg geputzt = 80 % der
  Rohware. 6,0 kg : 80 x 100 = 7,5 kg. 20 % auf 6 kg aufzuschlagen (7,2 kg)
  wäre falsch.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-3-013
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Materialeinsatz Portion
TYP: MC1
SITUATION: Ein Gericht besteht aus 180 g Hähnchenbrust (11,00 €/kg), 200 g
  Kartoffeln (1,50 €/kg) und 150 g Gemüse (3,20 €/kg).
FRAGE: Wie hoch ist der Materialeinsatz pro Portion?
A) 2,46 €
B) 3,06 €
C) 15,70 €
D) 2,76 €
LOESUNG: D
ERKLAERUNG: Laut Küchenkalkulation: 0,18 kg x 11,00 € = 1,98 €; 0,2 kg x
  1,50 € = 0,30 €; 0,15 kg x 3,20 € = 0,48 €. Summe = 2,76 €.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-3-014
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Couscous und Getreide
TYP: MC1
SITUATION: Als Beilage wird Couscous angeboten.
FRAGE: Woraus besteht Couscous?
A) Aus Reis
B) Aus Hartweizengrieß
C) Aus Mais
D) Aus Kichererbsen
LOESUNG: B
ERKLAERUNG: Laut Warenkunde wird Couscous aus Hartweizengrieß hergestellt
  und enthält Gluten. Für Gäste mit Zöliakie sind z. B. Hirse oder Quinoa
  Alternativen.
QUELLE: Warenkunde Getreide
[/FRAGE]
[FRAGE]
ID: KUECHE-3-015
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Tomaten enthäuten
TYP: MC1
SITUATION: Für ein Tomatenconcassé müssen Tomaten enthäutet werden.
FRAGE: Welcher Arbeitsablauf ist richtig?
A) Tomaten mit dem Sparschäler roh schälen und anschließend kurz blanchieren
B) Haut kreuzweise einritzen, 2 Minuten kochen und danach im heißen Wasser
   abkühlen lassen
C) Strunk entfernen, Tomaten kurz in Eiswasser legen, dann in kochendem
   Wasser schälen
D) Einritzen, kurz in kochendes Wasser, in Eiswasser abschrecken, häuten
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik löst sich die Haut nach kurzem Blanchieren
  (10–20 Sekunden) und Abschrecken leicht. Danach werden Kerne entfernt und
  das Fruchtfleisch gewürfelt.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-016
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Gelatine
TYP: MC1
SITUATION: Für eine Bayerische Creme wird Blattgelatine verwendet.
FRAGE: Wie wird Blattgelatine richtig verarbeitet?
A) In der Flüssigkeit aufkochen und mehrere Minuten kochen lassen
B) Kalt einweichen, ausdrücken, warm auflösen, einrühren
C) Trocken in die kalte Creme einstreuen und kräftig rühren
D) In kaltem Wasser einweichen und ungelöst in die kalte Creme rühren
LOESUNG: B
ERKLAERUNG: Laut Lebensmitteltechnologie quillt Gelatine in kaltem Wasser
  und löst sich bei etwa 50–60 °C. Kochen schwächt die Gelierkraft. Für
  vegane Speisen eignet sich z. B. Agar-Agar.
QUELLE: Lebensmitteltechnologie
[/FRAGE]
[FRAGE]
ID: KUECHE-3-017
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Ernährung Senioren
TYP: MC1
SITUATION: Für eine Seniorenresidenz wird ein Menü geplant.
FRAGE: Welcher Grundsatz ist besonders wichtig?
A) Nur rohe Speisen wegen der Vitamine
B) Möglichst scharf gewürzte Speisen, damit sie Geschmack haben
C) Sehr große Portionen, damit niemand hungrig bleibt
D) Leicht kaubare, gut verdauliche Speisen und ausreichend Flüssigkeit
LOESUNG: D
ERKLAERUNG: Laut Ernährungslehre brauchen ältere Menschen weniger Energie,
  aber viele Nährstoffe. Speisen sollen gut kaubar und bekömmlich sein.
  Häufig ist das Durstgefühl vermindert.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-3-018
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vegane Bindung
TYP: MC1
SITUATION: Ein veganes Dessert soll ohne Gelatine fest werden.
FRAGE: Welches Geliermittel ist pflanzlich?
A) Gelatine
B) Kasein
C) Eiklar
D) Agar-Agar
LOESUNG: D
ERKLAERUNG: Laut Lebensmitteltechnologie wird Agar-Agar aus Algen gewonnen.
  Gelatine ist tierisch, Eiklar stammt vom Huhn, Kasein ist Milcheiweiß.
QUELLE: Lebensmitteltechnologie
[/FRAGE]
[FRAGE]
ID: KUECHE-3-019
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Sous-vide Hygiene
TYP: MC1
SITUATION: Sous-vide gegarte Beutel sollen für ein Bankett in drei Tagen
  vorbereitet werden.
FRAGE: Welcher Schritt ist ein kritischer Kontrollpunkt nach dem Garen?
A) Langsames Abkühlen bei Raumtemperatur, damit die Beutel nicht platzen
B) Lagerung im Kühlraum bei +7 °C, Beschriftung erst bei Verwendung
C) Nachgaren im Wasserbad bei 55 °C bis zum Bankett
D) Schnelles Herunterkühlen im Eiswasser auf unter +4 °C mit Dokumentation
LOESUNG: D
ERKLAERUNG: Laut Hygieneleitlinie müssen gegarte Speisen schnell durch den
  Temperaturbereich gebracht werden, in dem sich Keime vermehren. Beutel
  werden beschriftet (Inhalt, Datum) und gekühlt gelagert.
QUELLE: Hygieneleitlinie / HACCP
[/FRAGE]
[FRAGE]
ID: KUECHE-3-020
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Mise en place Küche
TYP: MC1
SITUATION: Vor dem À-la-carte-Service bereitet der Entremetier seinen Posten
  vor.
FRAGE: Was gehört zu seiner Mise en place?
A) Vorbereitete Gemüse- und Kartoffelbeilagen, Garnituren und Werkzeug
B) Vorbereiten der Braten und Herstellen der dunklen Saucen
C) Filetieren der Fische und Vorbereiten der Fischfonds
D) Herstellen der Desserts und Vorbereiten der Saucen für den Nachtisch
LOESUNG: A
ERKLAERUNG: Laut Küchenorganisation ist der Entremetier für Beilagen wie
  Gemüse, Kartoffeln und Reis zuständig. Fisch übernimmt der Poissonnier,
  Desserts der Pâtissier.
QUELLE: Küchenorganisation
[/FRAGE]
[FRAGE]
ID: KUECHE-3-021
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Glasieren
TYP: MC1
SITUATION: Möhren sollen glasiert werden.
FRAGE: Wie geht man vor?
A) In viel Salzwasser weich kochen, abgießen und mit Puderzucker bestreuen
B) Mit wenig Wasser, Butter, Zucker und Salz dünsten, bis die Flüssigkeit
   sirupartig einkocht
C) In Butter scharf anbraten und mit Honig ablöschen, bis sie dunkel
   karamellisiert sind
D) Roh in Zuckerwasser einlegen und kalt mit Butter servieren
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik wird beim Glasieren in wenig Flüssigkeit mit
  Butter und etwas Zucker gegart. Die Flüssigkeit reduziert zu einem
  glänzenden Überzug.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-022
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kartoffelteig
TYP: MC1
SITUATION: Für Kartoffelklöße wird der Teig zu weich.
FRAGE: Was ist die wahrscheinlichste Ursache?
A) Es wurde zu viel Kartoffelstärke zugegeben.
B) Es wurden mehligkochende Kartoffeln verwendet, die zu viel Stärke
   enthalten.
C) Die Kartoffeln wurden nach dem Kochen gut ausgedämpft.
D) Es wurden festkochende oder zu nasse Kartoffeln verwendet.
LOESUNG: D
ERKLAERUNG: Laut Küchentechnik binden mehligkochende, gut ausgedämpfte
  Kartoffeln den Teig. Festkochende Sorten haben weniger Stärke, nasse
  Kartoffeln machen den Teig weich.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-3-023
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vegan MC2
TYP: MC2
SITUATION: Für ein veganes Menü wird geprüft, welche Zutaten erlaubt sind.
FRAGE: Welche zwei Zutaten sind vegan? (2 Antworten)
A) Tofu
B) Agar-Agar
C) Honig
D) Ghee
E) Gelatine
LOESUNG: A, B
ERKLAERUNG: Laut Ernährungslehre verzichtet die vegane Küche auf alle
  tierischen Produkte. Agar-Agar (aus Algen) und Tofu (aus Soja) sind
  pflanzlich. Gelatine, Honig und Ghee (Butterfett) sind tierischen
  Ursprungs.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-3-024
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Putzverlust
TYP: RECHNEN
SITUATION: Du putzt 8 kg Lauch. Danach wiegt er 5,6 kg.
FRAGE: Wie hoch ist der Putzverlust in Prozent?
EINHEIT: %
LOESUNG: 30
TOLERANZ: 0
TIPP: Verlust in % = (Rohgewicht – Nettogewicht) : Rohgewicht x 100
ERKLAERUNG: Laut Küchenkalkulation: 8 kg – 5,6 kg = 2,4 kg; 2,4 kg : 8 kg x
  100 = 30 %.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-3-025
LEVEL: 3
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Rohware bei Verlust
TYP: RECHNEN
SITUATION: Du brauchst 9 kg geschälte Kartoffeln. Der Schälverlust beträgt
  25 %.
FRAGE: Wie viel kg ungeschälte Kartoffeln musst du bestellen?
EINHEIT: kg
LOESUNG: 12,0
TOLERANZ: 0,1
TIPP: Rohware = Nettomenge : (100 – Verlust) x 100
ERKLAERUNG: Laut Küchenkalkulation: 9 kg : 75 x 100 = 12,0 kg.
QUELLE: Küchenkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG KUECHE – LEVEL 4   (Küche)
--------------------------------------------------------------------------------
[FRAGE]
ID: KUECHE-4-001
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Rezeptur hochrechnen
TYP: MC1
SITUATION: Für Kinderpunsch gilt: 10 Becher brauchen 1,2 l Tee und 0,8 l
  Apfelsaft. Erwartet werden 450 Becher. Apfelsaft gibt es in 1-l-Flaschen.
FRAGE: Wie viele Flaschen Apfelsaft bestellst du?
A) 45 Flaschen
B) 36 Flaschen
C) 90 Flaschen
D) 54 Flaschen
LOESUNG: B
ERKLAERUNG: Laut Küchenkalkulation: 0,8 l : 10 = 0,08 l pro Becher. 0,08 l x
  450 = 36 l = 36 Flaschen.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-002
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Kalkulationsfaktor
TYP: MC1
SITUATION: Ein Hauptgericht hat 6,20 € Materialeinsatz. Die Küche kalkuliert
  mit dem Faktor 3,5.
FRAGE: Wie hoch ist der Inklusivpreis?
A) 23,22 €
B) 18,60 €
C) 21,70 €
D) 9,70 €
LOESUNG: C
ERKLAERUNG: Laut Kalkulation mit Faktor: 6,20 € x 3,5 = 21,70 €. Im Faktor
  sind Gemeinkosten, Gewinn und Mehrwertsteuer bereits enthalten.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-003
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fleischreifung
TYP: MC1
SITUATION: Ein Gast fragt, warum "dry aged" Rindfleisch so teuer ist.
FRAGE: Welche Erklärung ist richtig?
A) Das Fleisch reift wochenlang am Knochen und verliert dabei viel Gewicht.
B) Das Fleisch wird mit Salz eingerieben, getrocknet und danach kalt
   geräuchert.
C) Das Fleisch stammt von besonders alten Tieren und wird deshalb länger
   gekocht.
D) Das Fleisch wird vakuumiert und mehrere Wochen im Kühlraum gelagert, ohne
   Gewicht zu verlieren.
LOESUNG: A
ERKLAERUNG: Laut Warenkunde werden beim Dry Aging Enzyme aktiv, die das
  Fleisch zart und aromatisch machen. Durch Verdunstung und Abschnitte der
  Kruste geht viel Gewicht verloren, das erhöht den Preis.
QUELLE: Warenkunde Fleisch
[/FRAGE]
[FRAGE]
ID: KUECHE-4-004
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garziehen
TYP: MC1
SITUATION: Ein Lachsfilet soll schonend pochiert werden.
FRAGE: Bei welcher Temperatur wird pochiert?
A) Bei 50–55 °C im Wasserbad
B) Bei etwa 70–90 °C
C) Sprudelnd kochend bei 100 °C
D) Bei 120 °C im Dampfdrucktopf
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik gart Pochieren (Garziehen) in Flüssigkeit
  unterhalb des Siedepunkts. So bleibt empfindlicher Fisch saftig und
  zerfällt nicht.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-4-005
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Saucenableitung
TYP: MC1
SITUATION: Aus der Grundsauce Hollandaise sollen Ableitungen hergestellt
  werden.
FRAGE: Welche Sauce wird aus einer Reduktion mit Estragon hergestellt und
  gehört zur Familie der warmen Buttersaucen?
A) Sauce Mornay
B) Sauce Aurora
C) Sauce Bordelaise
D) Sauce Béarnaise
LOESUNG: D
ERKLAERUNG: Laut Saucenlehre wird die Béarnaise mit einer Reduktion aus
  Essig, Weißwein, Schalotten und Estragon hergestellt. Mornay ist eine
  Béchamel-Ableitung mit Käse, Bordelaise eine braune Rotweinsauce.
QUELLE: Küchentechnik (Saucenlehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-4-006
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Maillard-Reaktion
TYP: MC1
SITUATION: Beim Anbraten bekommt Fleisch eine braune Kruste mit Röstaromen.
FRAGE: Wie heißt die chemische Reaktion, die dabei abläuft?
A) Emulgierung des Bratfetts
B) Karamellisierung von Stärke ohne Eiweiß
C) Denaturierung des Fleischeiweißes
D) Maillard-Reaktion
LOESUNG: D
ERKLAERUNG: Laut Lebensmitteltechnologie reagieren bei Temperaturen über
  etwa 140 °C Aminosäuren und Zucker miteinander. Dabei entstehen Bräunung
  und Röstaromen.
QUELLE: Lebensmitteltechnologie
[/FRAGE]
[FRAGE]
ID: KUECHE-4-007
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Acrylamid
TYP: MC1
SITUATION: Pommes frites werden in der Küche frittiert.
FRAGE: Welche Maßnahme senkt die Bildung von Acrylamid?
A) Pommes besonders dunkel frittieren, damit sie knusprig sind
B) Bei 190 °C kurz frittieren, damit sie wenig Fett aufnehmen
C) Das Fett nur selten wechseln, damit es gut eingebraten ist
D) Nicht über 175 °C frittieren und nur goldgelb statt dunkelbraun garen
LOESUNG: D
ERKLAERUNG: Laut EU-Acrylamid-Verordnung 2017/2158 müssen Betriebe die
  Acrylamidbildung minimieren: Frittiertemperatur höchstens 175 °C,
  goldgelbe Farbe, regelmäßiger Fettwechsel.
QUELLE: VO (EU) 2017/2158 (Acrylamid)
[/FRAGE]
[FRAGE]
ID: KUECHE-4-008
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fritteusenfett
TYP: MC1
SITUATION: Das Frittierfett schäumt stark, riecht kratzig und ist dunkel.
FRAGE: Was ist zu tun?
A) Das Fett abschöpfen und mit einem Filter klären, dann weiter benutzen
B) Das Fett komplett wechseln, weil es verdorben ist
C) Etwas frisches Fett nachfüllen, damit sich das alte Fett verdünnt
D) Die Temperatur erhöhen, damit der Schaum verdampft
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik zeigen Schaumbildung, dunkle Farbe und
  kratziger Geruch verdorbenes Fett an. Verbrauchtes Fett erhöht die
  Schadstoffbildung und schadet dem Geschmack.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-4-009
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Wildkunde
TYP: MC1
SITUATION: Im Herbst steht Rehrücken auf der Karte.
FRAGE: Welche Garmethode ist für den Rehrücken am besten?
A) Mehrere Stunden in Rotwein schmoren
B) Bei 160 °C durchbraten, bis er grau ist
C) Im Ganzen in Brühe kochen
D) Kurz rosa braten, da er zart und mager ist
LOESUNG: D
ERKLAERUNG: Laut Warenkunde ist der Rehrücken ein besonders zartes,
  fettarmes Teilstück. Er wird kurz und rosa gebraten. Keule und Schulter
  eignen sich zum Schmoren.
QUELLE: Warenkunde Wild
[/FRAGE]
[FRAGE]
ID: KUECHE-4-010
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fischarten
TYP: MC1
SITUATION: Ein Gast fragt nach einem Süßwasserfisch.
FRAGE: Welcher Fisch ist ein Süßwasserfisch?
A) Scholle
B) Zander
C) Seelachs
D) Kabeljau
LOESUNG: B
ERKLAERUNG: Laut Warenkunde leben Zander, Forelle, Karpfen und Hecht im
  Süßwasser. Kabeljau, Seelachs und Scholle sind Seefische.
QUELLE: Warenkunde Fisch
[/FRAGE]
[FRAGE]
ID: KUECHE-4-011
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Gästeinformation Chutney
TYP: MC1
SITUATION: Ein Gast fragt, was ein Chutney ist.
FRAGE: Welche Erklärung ist richtig?
A) Ein gewürztes Gemüsepüree aus Kichererbsen, Tahin und Zitrone
B) Eine stückige, süßsaure Würzsauce aus Obst oder Gemüse
C) Eine kalte, gebundene Buttersauce mit frischen Kräutern und Senf
D) Eine klare, kräftige Fleischbrühe aus Rind mit Wurzelgemüse
LOESUNG: B
ERKLAERUNG: Laut Speisenkunde stammt das Chutney aus der indischen Küche. Es
  wird eingekocht und begleitet z. B. Käse, Terrinen oder Currys.
QUELLE: Speisenkunde
[/FRAGE]
[FRAGE]
ID: KUECHE-4-012
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Terrine
TYP: MC1
SITUATION: Für ein Buffet wird eine Gemüseterrine hergestellt.
FRAGE: Was ist eine Terrine?
A) Ein in Gelee eingelegtes Gemüse, das ungekocht serviert wird
B) Eine in einer Form gegarte Masse, kalt in Scheiben serviert
C) Ein im Teigmantel gebackenes Fleischgericht, das warm serviert wird
D) Eine heiße, gebundene Suppe, die in einer Schüssel serviert wird
LOESUNG: B
ERKLAERUNG: Laut Küchentechnik ist die Terrine nach ihrer Form benannt.
  Farcen, Gemüse oder Fisch werden darin gegart oder mit Gelatine gestockt
  und kalt aufgeschnitten.
QUELLE: Küchentechnik (kalte Küche)
[/FRAGE]
[FRAGE]
ID: KUECHE-4-013
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Teamarbeit Küche
TYP: MC1
SITUATION: Vor einem Bankett mit 200 Gästen herrscht Unruhe in der Küche.
FRAGE: Welche Maßnahme sorgt am ehesten für einen reibungslosen Ablauf?
A) Nur der Küchenchef kennt den Ablauf und gibt Anweisungen im Moment
B) Ein Briefing mit Zeitplan und festen Posten
C) Die Feinplanung erst während des Banketts je nach Lage machen
D) Jeder arbeitet flexibel nach Gefühl, wo gerade Hilfe gebraucht wird
LOESUNG: B
ERKLAERUNG: Laut Küchenorganisation verhindern klare Zuständigkeiten und ein
  sichtbarer Ablaufplan Doppelarbeit und Fehler. Nach dem Bankett hilft ein
  Debriefing für Verbesserungen.
QUELLE: Küchenorganisation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-014
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Speisenausgabe Bankett
TYP: MC1
SITUATION: 150 Teller sollen in kurzer Zeit gleichmäßig angerichtet werden.
FRAGE: Welche Methode ist am besten geeignet?
A) Die Beilagen werden in Schüsseln auf die Tische gestellt
B) Eine Anrichtestraße mit festen Positionen und einem Musterteller
C) Jeder Koch richtet seine Teller komplett allein an
D) Die Teller werden einzeln nach Bestellung angerichtet
LOESUNG: B
ERKLAERUNG: Laut Küchenorganisation sorgt die Anrichtestraße für Tempo und
  gleiche Portionen. Jeder legt eine Komponente auf, der Musterteller zeigt
  das Ziel.
QUELLE: Küchenorganisation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-015
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Ausbeute Fisch
TYP: MC1
SITUATION: Ein ganzer Lachs wiegt 5 kg. Nach dem Filetieren bleiben 3,25 kg
  Filet.
FRAGE: Wie hoch ist der Verlust in Prozent?
A) 1,75 %
B) 53,8 %
C) 65 %
D) 35 %
LOESUNG: D
ERKLAERUNG: Laut Küchenkalkulation: Verlust = 5 kg – 3,25 kg = 1,75 kg. 1,75
  : 5 x 100 = 35 %. Die Ausbeute beträgt 65 %.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-016
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Unterweisung dokumentieren
TYP: MC1
SITUATION: Ein neuer Mitarbeiter wird am Vakuumiergerät eingewiesen.
FRAGE: Wie wird die Unterweisung rechtssicher nachgewiesen?
A) Eintrag im Dienstplan, dass die Einweisung geplant ist
B) Mündliche Bestätigung des Mitarbeiters vor einem Kollegen
C) Schriftliches Protokoll mit Unterschrift des Mitarbeiters
D) Aushang der Betriebsanleitung neben dem Gerät
LOESUNG: C
ERKLAERUNG: Laut Arbeitsschutzgesetz § 12 und DGUV Vorschrift 1 müssen
  Beschäftigte vor der ersten Tätigkeit und danach mindestens jährlich
  unterwiesen werden. Die Unterweisung wird dokumentiert und unterschrieben.
QUELLE: Arbeitsschutzgesetz § 12 / DGUV Vorschrift 1
[/FRAGE]
[FRAGE]
ID: KUECHE-4-017
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Käsekunde
TYP: MC1
SITUATION: Für eine Käseplatte wird ein Hartkäse gesucht.
FRAGE: Welcher Käse ist ein Hartkäse?
A) Frischkäse
B) Mozzarella
C) Camembert
D) Bergkäse
LOESUNG: D
ERKLAERUNG: Laut Warenkunde (Käseverordnung) werden Käse nach dem
  Wassergehalt in der fettfreien Masse eingeteilt. Bergkäse und Parmesan
  sind Hartkäse, Camembert Weichkäse, Mozzarella und Frischkäse sind
  Frischkäse.
QUELLE: Warenkunde Käse
[/FRAGE]
[FRAGE]
ID: KUECHE-4-018
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Ernährung Diabetes
TYP: MC1
SITUATION: Ein Gast hat Diabetes und fragt nach einer geeigneten Beilage.
FRAGE: Welche Beilage hat einen niedrigeren Einfluss auf den Blutzucker?
A) Gezuckerte Süßkartoffeln
B) Vollkornnudeln mit Gemüse
C) Weißbrot
D) Kartoffelpüree
LOESUNG: B
ERKLAERUNG: Laut Ernährungslehre lassen ballaststoffreiche Lebensmittel den
  Blutzucker langsamer steigen als stark verarbeitete Stärke wie Weißbrot
  oder Püree.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-4-019
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Hefeteig Führung
TYP: MC1
SITUATION: Ein Hefeteig für Brötchen wird mit einem Vorteig hergestellt.
FRAGE: Welcher Vorteil hat ein Vorteig?
A) Der Teig braucht weniger Mehl und wird dadurch saftiger.
B) Der Teig muss nach dem Kneten nicht mehr gehen.
C) Die Hefe vermehrt sich, der Teig wird lockerer.
D) Der Teig wird fester und lässt sich besser formen.
LOESUNG: C
ERKLAERUNG: Laut Backtechnik werden beim Vorteig Mehl, Flüssigkeit und Hefe
  vorab angesetzt. Die Hefe kommt in Gang, das verbessert Lockerung, Aroma
  und Frischhaltung.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-4-020
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Allergene Gästeinformation
TYP: MC1
SITUATION: Am Buffet stehen 12 Speisen. Gäste sollen über Allergene
  informiert werden.
FRAGE: Welche Möglichkeit ist zulässig und praktisch?
A) Allergene nur auf Nachfrage aus dem Gedächtnis nennen
B) Gar keine Angabe, weil es ein Buffet ist
C) Nur ein Schild "Kann Spuren von allem enthalten"
D) Ein Aufsteller an jeder Speise mit den enthaltenen Allergenen
LOESUNG: D
ERKLAERUNG: Laut LMIV und LMIDV muss auch bei Buffets über die 14
  Hauptallergene informiert werden, z. B. schriftlich an der Speise oder
  über eine Allergenmappe mit Hinweis. Pauschale Warnungen ersetzen das
  nicht.
QUELLE: LMIV / LMIDV
[/FRAGE]
[FRAGE]
ID: KUECHE-4-021
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Kosten pro Portion Sauce
TYP: MC1
SITUATION: 5 l Sauce kosten im Materialeinsatz 18 €. Pro Portion werden 80
  ml angerichtet.
FRAGE: Wie hoch ist der Materialeinsatz Sauce pro Portion?
A) 1,44 €
B) 0,23 €
C) 0,36 €
D) 0,29 €
LOESUNG: D
ERKLAERUNG: Laut Küchenkalkulation: 5.000 ml : 80 ml = 62,5 Portionen. 18 €
  : 62,5 = 0,288 € ≈ 0,29 €.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-022
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Ausbeute MC2
TYP: MC2
SITUATION: Aus 6 kg Rinderfilet (roh) bleiben nach dem Parieren 5,1 kg. Beim
  Braten gehen weitere 20 % vom parierten Gewicht verloren.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Der Gesamtverlust beträgt 35 %.
B) Gegart bleiben 4,80 kg Fleisch.
C) Der Parierverlust beträgt 0,9 %.
D) Gegart bleiben 4,08 kg Fleisch.
E) Der Parierverlust beträgt 15 %.
LOESUNG: D, E
ERKLAERUNG: Laut Küchenkalkulation: Verlust 0,9 kg : 6 kg = 15 %. 5,1 kg x
  0,8 = 4,08 kg. Der Gesamtverlust beträgt 1,92 kg = 32 %, nicht einfach 15
  % + 20 %.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-4-023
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
[FRAGE]
ID: KUECHE-4-024
LEVEL: 4
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Garverlust Portionen
TYP: RECHNEN
SITUATION: Ein Rinderbraten wiegt roh 6,0 kg. Garverlust 30 %, Portionsgröße
  140 g gegart.
FRAGE: Wie viele volle Portionen erhältst du?
EINHEIT: Portionen
LOESUNG: 30
TOLERANZ: 0
TIPP: Gegartes Gewicht = Rohgewicht x (100 – Verlust) : 100; Portionen =
  Gewicht : Portion (abrunden)
ERKLAERUNG: Laut Küchenkalkulation: 6.000 g x 70 % = 4.200 g; 4.200 g : 140
  g = 30 Portionen.
QUELLE: Küchenkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG KUECHE – LEVEL 5   (Küche)
--------------------------------------------------------------------------------
[FRAGE]
ID: KUECHE-5-001
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Kalkulation Inklusivpreis
TYP: MC1
SITUATION: Materialeinsatz 7,40 €, Gemeinkosten 160 %, Gewinn 20 %,
  Mehrwertsteuer 7 % (Speisen 2026).
FRAGE: Wie hoch ist der Inklusivpreis (gerundet)?
A) 23,09 €
B) 27,47 €
C) 24,70 €
D) 22,09 €
LOESUNG: C
ERKLAERUNG: Laut Kalkulationsschema: 7,40 € + 160 % = 19,24 € Selbstkosten,
  + 20 % = 23,088 € Nettopreis, + 7 % = 24,70 €.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-002
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Rückwärtskalkulation
TYP: MC1
SITUATION: Ein Tagesgericht soll 14,98 € kosten (inkl. 7 % MwSt). Kalkuliert
  wird mit 25 % Gewinn und 140 % Gemeinkosten.
FRAGE: Wie hoch darf der Materialeinsatz höchstens sein?
A) 3,73 €
B) 4,67 €
C) 5,00 €
D) 4,20 €
LOESUNG: B
ERKLAERUNG: Laut Rückwärtskalkulation: 14,98 € : 1,07 = 14,00 € netto, :
  1,25 = 11,20 € Selbstkosten, : 2,40 = 4,67 € Materialeinsatz.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-003
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Menü für Veranstaltung
TYP: MC1
SITUATION: Ein Sommermenü für eine Hochzeit wird geplant. Vorschlag:
  Spargelcremesuppe – Lachsfilet auf Spargelragout – Spargel-Tiramisu.
FRAGE: Welcher Verbesserungsvorschlag ist fachlich am besten?
A) Alle Gänge kalt servieren, weil es eine Sommerhochzeit ist
B) Spargel nur in einem Gang, dafür z. B. Consommé und Beerendessert
C) Den Lachs durch Kalbsfilet ersetzen und den Spargel in allen Gängen
   behalten
D) Einen Spargelsalat als zusätzlichen Gang einfügen, weil Spargel gerade
   Saison hat
LOESUNG: B
ERKLAERUNG: Laut Menülehre soll sich die Hauptzutat nicht wiederholen.
  Saisonalität ist gut, aber Abwechslung bei Zutaten, Farben und
  Zubereitungen macht ein Menü stimmig.
QUELLE: Speisenkunde (Menülehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-004
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garstufe Fleisch Kerntemperatur
TYP: MC1
SITUATION: Ein Kalbsrücken soll rosa gegart werden.
FRAGE: Welche Kerntemperatur ist für rosa gebratenes Kalbfleisch üblich?
A) ca. 58–62 °C
B) ca. 75–80 °C
C) ca. 85–90 °C
D) ca. 40–45 °C
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Fleisch wird Kalb bei etwa 58–62 °C rosa. Über 70
  °C ist es durchgegart und wird schnell trocken.
QUELLE: Fachkunde Fleisch
[/FRAGE]
[FRAGE]
ID: KUECHE-5-005
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garverlust Sous-vide
TYP: MC1
SITUATION: Eine Rinderhüfte (2,0 kg) verliert beim klassischen Braten 22 %,
  sous-vide gegart nur 10 %.
FRAGE: Wie viel Gramm mehr Fleisch stehen durch Sous-vide zur Verfügung?
A) 240 g
B) 120 g
C) 440 g
D) 1.800 g
LOESUNG: A
ERKLAERUNG: Laut Küchenkalkulation: Braten ergibt 2.000 g x 78 % = 1.560 g,
  sous-vide 2.000 g x 90 % = 1.800 g. Unterschied = 240 g.
QUELLE: Küchentechnik / Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-006
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fehleranalyse Windbeutel
TYP: MC1
SITUATION: Die Windbeutel sind beim Backen zusammengefallen.
FRAGE: Welche Ursache ist am wahrscheinlichsten?
A) Die Ofentür wurde zu früh geöffnet oder es wurden zu viele Eier
   eingearbeitet.
B) Es wurde zu wenig Ei verwendet, die Masse war zu fest.
C) Die Backtemperatur war zu hoch, deshalb sind sie zu schnell gebräunt.
D) Die Masse wurde zu lange abgebrannt und war deshalb zu trocken.
LOESUNG: A
ERKLAERUNG: Laut Backtechnik lockert Wasserdampf die Brandmasse. Öffnet man
  den Ofen zu früh, entweicht Dampf und die Windbeutel fallen. Zu viele Eier
  machen die Masse zu weich.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-5-007
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Vegane Küche Eiweiß
TYP: MC1
SITUATION: Für ein veganes Hauptgericht soll eine gute Eiweißversorgung
  erreicht werden.
FRAGE: Welche Kombination hat eine besonders hohe biologische Wertigkeit?
A) Kartoffeln mit Butter
B) Salat mit Apfel
C) Linsen mit Reis
D) Nudeln mit Sahnesauce
LOESUNG: C
ERKLAERUNG: Laut Ernährungslehre ergänzen sich Hülsenfrüchte und Getreide in
  ihren Aminosäuren. Linsen mit Reis ergeben eine hohe biologische
  Wertigkeit. Butter und Sahne sind nicht vegan.
QUELLE: Ernährungslehre
[/FRAGE]
[FRAGE]
ID: KUECHE-5-008
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Zusatzstoffe Kennzeichnung
TYP: MC1
SITUATION: Im Kartoffelsalat ist Mayonnaise mit Konservierungsstoff, im
  Wurstsalat Fleischwurst mit Nitritpökelsalz.
FRAGE: Wie werden diese Zusatzstoffe auf der Speisekarte gekennzeichnet?
A) Gar nicht, die Kennzeichnung ist nur bei vorverpackter Ware nötig
B) Kartoffelsalat "mit Konservierungsstoff", Wurstsalat "mit
   Nitritpökelsalz"
C) Nur mündlich auf Nachfrage, wenn eine Liste in der Küche liegt
D) Mit den E-Nummern und dem Hinweis "kann Zusatzstoffe enthalten"
LOESUNG: B
ERKLAERUNG: Laut Lebensmittelzusatzstoff-Durchführungsverordnung müssen
  bestimmte Zusatzstoffe auch bei loser Ware angegeben werden, z. B. "mit
  Konservierungsstoff" oder "mit Nitritpökelsalz", etwa als Fußnote auf der
  Karte.
QUELLE: Lebensmittelzusatzstoff-Durchführungsverordnung (LMZDV)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-009
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kühlkette Cook & Chill
TYP: MC1
SITUATION: Im Cook-and-Chill-System werden Speisen vorgegart und gekühlt.
FRAGE: Welcher Ablauf ist richtig?
A) Garen – schnell kühlen – gekühlt lagern – regenerieren
B) Roh lagern – regenerieren – garen – schnell herunterkühlen
C) Garen – einfrieren – auftauen bei Raumtemperatur – warmhalten
D) Garen – bei Raumtemperatur abkühlen lassen – warmhalten – regenerieren
LOESUNG: A
ERKLAERUNG: Laut Hygieneleitlinie entkoppelt Cook & Chill Produktion und
  Ausgabe. Entscheidend sind schnelles Abkühlen (Schnellkühler), Lagerung
  bei 0–3 °C und Regenerieren auf mindestens 70 °C Kerntemperatur.
QUELLE: Hygieneleitlinie (Cook & Chill)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-010
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Bestellung mit Verlusten
TYP: MC1
SITUATION: Für 80 Portionen werden je 120 g gegartes Rindfleisch benötigt.
  Der Parierverlust beträgt 10 %, der Garverlust 25 % (vom parierten
  Fleisch).
FRAGE: Wie viel kg Rohware musst du bestellen (gerundet)?
A) 14,2 kg
B) 16,3 kg
C) 13,4 kg
D) 12,8 kg
LOESUNG: A
ERKLAERUNG: Laut Küchenkalkulation: 80 x 120 g = 9,6 kg gegart = 75 % des
  parierten Fleisches, also 12,8 kg pariert. Das sind 90 % der Rohware: 12,8
  : 0,9 = 14,22 kg.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-011
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fermentation
TYP: MC1
SITUATION: In der Küche wird Sauerkraut selbst hergestellt.
FRAGE: Welcher Vorgang macht das Kraut haltbar?
A) Essigsäurebakterien bilden Essig aus dem Saft des Krauts.
B) Milchsäurebakterien bauen Zucker zu Milchsäure ab und senken den pH-Wert.
C) Das Salz tötet alle Bakterien ab und macht das Kraut keimfrei.
D) Hefe bildet Alkohol, der das Kraut konserviert.
LOESUNG: B
ERKLAERUNG: Laut Lebensmitteltechnologie bilden Milchsäurebakterien bei der
  Fermentation Milchsäure. Die Säure hemmt Fäulnisbakterien. Salz entzieht
  Wasser und fördert die Milchsäurebakterien.
QUELLE: Lebensmitteltechnologie
[/FRAGE]
[FRAGE]
ID: KUECHE-5-012
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Wein in der Küche
TYP: MC1
SITUATION: Für ein Coq au Vin wird Rotwein verwendet.
FRAGE: Welche Aussage zum Kochen mit Wein ist richtig?
A) Auch bei längerem Schmoren bleibt ein Teil des Alkohols in der Speise.
B) Wein darf nur kalt zu Speisen gegeben werden.
C) Zum Kochen eignet sich jeder Wein, auch wenn er schon korkt.
D) Beim Kochen verdampft der Alkohol nach wenigen Minuten vollständig.
LOESUNG: A
ERKLAERUNG: Laut Küchentechnik verdampft Alkohol nicht vollständig. Nach
  längerem Schmoren bleibt oft noch ein kleiner Anteil erhalten. Das ist z.
  B. für Kinder, Schwangere und bestimmte Gäste wichtig.
QUELLE: Küchentechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-5-013
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Rohei-Speisen
TYP: MC1
SITUATION: Für ein Tiramisu werden rohe Eier verwendet.
FRAGE: Was ist bei Speisen mit rohen Eiern zu beachten?
A) Sie dürfen nur aus Eiern hergestellt werden, die älter als 14 Tage sind.
B) Sie müssen gekühlt und binnen 24 Stunden verbraucht werden.
C) Sie sind unbedenklich, wenn viel Zucker oder Alkohol zugegeben wird.
D) Sie dürfen bis zu einer Woche gekühlt aufbewahrt werden.
LOESUNG: B
ERKLAERUNG: Laut Tier-LMHV sind Speisen mit rohen Eiern besonders
  salmonellengefährdet. Sie müssen gekühlt und innerhalb von 24 Stunden nach
  der Herstellung abgegeben werden. Alternativ wird pasteurisiertes Ei
  verwendet.
QUELLE: Tierische Lebensmittel-Hygieneverordnung (Tier-LMHV)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-014
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Nachhaltigkeit Küche
TYP: MC1
SITUATION: Die Küche wirft wöchentlich viele Lebensmittel weg.
FRAGE: Welche Maßnahme bringt den größten Erfolg bei der Vermeidung?
A) Größere Portionen anbieten, damit weniger Reste in der Küche bleiben
B) Mehr Ware auf Vorrat kaufen, um Mengenrabatte zu nutzen
C) Abfälle konsequent in die Biotonne statt in den Restmüll geben
D) Abfälle messen und auswerten, Mengen planen und Reste kreativ verwerten
LOESUNG: D
ERKLAERUNG: Laut Grundsätzen gegen Lebensmittelverschwendung beginnt
  Vermeidung mit Messen. Wer weiß, was und warum weggeworfen wird, kann
  Einkauf, Portionen und Resteverwertung gezielt verbessern.
QUELLE: Nachhaltigkeit / Lebensmittelverschwendung
[/FRAGE]
[FRAGE]
ID: KUECHE-5-015
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Garnelen Garzeit
TYP: MC1
SITUATION: Tiefgekühlte Garnelen sollen für ein Gericht gebraten werden.
FRAGE: Welche Vorgehensweise ist fachlich und hygienisch richtig?
A) Unter warmem Wasser auftauen und im Tauwasser marinieren
B) Gefroren in die Pfanne geben und bei niedriger Hitze langsam braten
C) Im Kühlschrank auftauen, Tauwasser verwerfen, trocken tupfen, kurz scharf
   braten
D) Bei Raumtemperatur auftauen, Tauwasser verwerfen und lange durchbraten
LOESUNG: C
ERKLAERUNG: Laut Hygieneleitlinie wird im Kühlschrank aufgetaut und das
  Tauwasser verworfen, da es Keime enthalten kann. Krustentiere werden kurz
  gegart, sonst werden sie zäh.
QUELLE: Warenkunde Krustentiere
[/FRAGE]
[FRAGE]
ID: KUECHE-5-016
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Gästeinformation Allergie Fall
TYP: MC1
SITUATION: Ein Gast mit Sellerieallergie bestellt eine Kraftbrühe. Der Fond
  wird mit Wurzelgemüse angesetzt.
FRAGE: Wie reagierst du?
A) Die Brühe ist geeignet, weil sie fein passiert wurde
B) Die Brühe ist ungeeignet, weil Sellerie im Fond mitgekocht wurde.
C) Den Sellerie aus der fertigen Brühe herausnehmen und die Brühe servieren
D) Die Brühe ist geeignet, weil Sellerie beim Kochen sein Allergen verliert
LOESUNG: B
ERKLAERUNG: Laut LMIV gehört Sellerie zu den 14 Hauptallergenen. Das
  Allergen geht in die Brühe über und wird durch Kochen nicht zerstört. Das
  Herausnehmen nach dem Garen reicht nicht.
QUELLE: LMIV / Küchenpraxis
[/FRAGE]
[FRAGE]
ID: KUECHE-5-017
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Speisenfolge klassisch
TYP: MC1
SITUATION: Ein klassisches Menü mit sieben Gängen wird geschrieben.
FRAGE: Welche Reihenfolge ist richtig?
A) Sorbet – Suppe – Dessert – Fischgang – Hauptgang – kalte Vorspeise –
   warme Vorspeise
B) Kalte Vorspeise – Hauptgang – Suppe – Fischgang – Dessert – Sorbet –
   warme Vorspeise
C) Kalte Vorspeise – Suppe – warme Vorspeise – Fischgang – Sorbet –
   Hauptgang – Dessert
D) Suppe – Hauptgang – Fischgang – kalte Vorspeise – Sorbet – Dessert –
   warme Vorspeise
LOESUNG: C
ERKLAERUNG: Laut klassischer Menülehre folgen auf die kalte Vorspeise Suppe,
  warme Vorspeise und Fisch. Das Sorbet erfrischt vor dem Hauptgang, das
  Dessert schließt ab.
QUELLE: Speisenkunde (Menülehre)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-018
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Inventur Küche
TYP: MC1
SITUATION: Küche im April: Anfangsbestand 3.800 €, Zukäufe 21.400 €,
  Endbestand 4.200 €. Umsatz Speisen netto 70.000 €.
FRAGE: Wie hoch ist die Wareneinsatzquote?
A) 30 %
B) 36 %
C) 33,3 %
D) 21 %
LOESUNG: A
ERKLAERUNG: Laut Warenwirtschaft: Wareneinsatz = 3.800 € + 21.400 € – 4.200
  € = 21.000 €. Quote = 21.000 : 70.000 x 100 = 30 %.
QUELLE: Warenwirtschaft
[/FRAGE]
[FRAGE]
ID: KUECHE-5-019
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Fisch Nachhaltigkeit
TYP: MC1
SITUATION: Das Restaurant möchte nachhaltigen Fisch anbieten.
FRAGE: Welche Kennzeichnung steht für zertifizierte nachhaltige Aquakultur?
A) ASC-Siegel
B) Dolphin-Safe-Logo für Lachs
C) MSC-Siegel
D) EU-Bio-Siegel für Wildfang
LOESUNG: A
ERKLAERUNG: Laut Zertifizierungsstandards steht das MSC-Siegel für
  nachhaltigen Wildfang, das ASC-Siegel für verantwortungsvolle Aquakultur
  (Zucht).
QUELLE: MSC / ASC Standards
[/FRAGE]
[FRAGE]
ID: KUECHE-5-020
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Teige Lockerung
TYP: MC1
SITUATION: Du vergleichst die Lockerung verschiedener Teige.
FRAGE: Welche Zuordnung ist richtig?
A) Rührmasse – physikalisch durch Wasserdampf zwischen Fettschichten
B) Blätterteig – physikalisch durch Wasserdampf zwischen den Fettschichten
C) Hefeteig – chemisch durch Backpulver
D) Biskuit – biologisch durch Hefe
LOESUNG: B
ERKLAERUNG: Laut Backtechnik wird Blätterteig physikalisch (Dampf)
  gelockert, Hefeteig biologisch (Hefe bildet CO2), Biskuit physikalisch
  durch eingeschlagene Luft und Rührmasse meist chemisch mit Backpulver.
QUELLE: Backtechnik
[/FRAGE]
[FRAGE]
ID: KUECHE-5-021
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: SPE
THEMA: Kalkulation Buffet Mengen
TYP: MC1
SITUATION: Für ein Buffet mit 120 Gästen rechnet man insgesamt 250 g
  Fleisch/Fisch pro Gast, aufgeteilt auf 3 Gerichte zu gleichen Teilen.
FRAGE: Wie viel kg werden pro Gericht benötigt?
A) 30 kg
B) 8,3 kg
C) 25 kg
D) 10 kg
LOESUNG: D
ERKLAERUNG: Laut Küchenkalkulation: 120 x 250 g = 30 kg insgesamt. 30 kg : 3
  Gerichte = 10 kg pro Gericht.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-022
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: HYG
THEMA: Cook & Chill MC2
TYP: MC2
SITUATION: Im Bankett werden Speisen im Cook-and-Chill-Verfahren
  vorbereitet.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Beim Regenerieren reichen 50 °C Kerntemperatur.
B) Gekühlte Speisen dürfen unbegrenzt lagern.
C) Die Speisen kühlen bei Raumtemperatur ab.
D) Beim Regenerieren wird mindestens 70 °C Kerntemperatur erreicht.
E) Die Speisen werden nach dem Garen schnell heruntergekühlt.
LOESUNG: D, E
ERKLAERUNG: Laut Hygieneleitlinie werden Speisen nach dem Garen schnell (z.
  B. im Schnellkühler) auf unter +4 °C gekühlt, kurz gelagert und vor der
  Ausgabe auf mindestens 70 °C Kerntemperatur regeneriert.
QUELLE: Hygieneleitlinie (Cook & Chill)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-023
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Kalkulation Inklusivpreis
TYP: RECHNEN
SITUATION: Materialeinsatz 6,80 €, Gemeinkosten 150 %, Gewinn 20 %,
  Mehrwertsteuer 7 %.
FRAGE: Wie hoch ist der Inklusivpreis (auf 2 Stellen)?
EINHEIT: €
LOESUNG: 21,83
TOLERANZ: 0,01
TIPP: Materialeinsatz + Gemeinkosten = Selbstkosten; + Gewinn = Nettopreis;
  + MwSt = Inklusivpreis
ERKLAERUNG: Laut Kalkulationsschema: 6,80 € x 2,5 = 17,00 €; x 1,2 = 20,40
  €; x 1,07 = 21,83 €.
QUELLE: Küchenkalkulation (Kalkulationsschema)
[/FRAGE]
[FRAGE]
ID: KUECHE-5-024
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Kalkulationsfaktor bestimmen
TYP: RECHNEN
SITUATION: Gemeinkosten 180 %, Gewinn 15 %, Mehrwertsteuer 7 %.
FRAGE: Wie hoch ist der Kalkulationsfaktor (auf 2 Stellen)?
EINHEIT: -
LOESUNG: 3,45
TOLERANZ: 0,01
TIPP: Faktor = (1 + GK) x (1 + Gewinn) x (1 + MwSt)
ERKLAERUNG: Laut Küchenkalkulation: 2,8 x 1,15 x 1,07 = 3,45.
QUELLE: Küchenkalkulation
[/FRAGE]
[FRAGE]
ID: KUECHE-5-025
LEVEL: 5
TAGS: KUECHE
BERUFE: FKK, KOCH
BEREICH: KAL
THEMA: Wareneinsatz pro Portion zurückrechnen
TYP: RECHNEN
SITUATION: Ein Gericht soll 18,19 € kosten (inkl. 7 % MwSt).
  Kalkulationsfaktor ohne MwSt: 3,4.
FRAGE: Wie hoch darf der Materialeinsatz höchstens sein?
EINHEIT: €
LOESUNG: 5,00
TOLERANZ: 0,01
TIPP: Nettopreis = Inklusivpreis : 1,07; Materialeinsatz = Nettopreis :
  Faktor
ERKLAERUNG: Laut Küchenkalkulation: 18,19 € : 1,07 = 17,00 €; 17,00 € : 3,4
  = 5,00 €.
QUELLE: Küchenkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG HOTEL – LEVEL 1   (Hotel (Empfang, Etage, Revenue))
--------------------------------------------------------------------------------
[FRAGE]
ID: HOTEL-1-001
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerarten
TYP: MC1
SITUATION: Ein Paar möchte ein Zimmer mit einem großen Bett.
FRAGE: Welche Zimmerart ist passend?
A) Einzelzimmer
B) Doppelzimmer mit Doppelbett (Queen/King)
C) Dormitory (Mehrbettzimmer)
D) Twin-Zimmer mit zwei getrennten Betten
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Hotel hat ein Twin-Zimmer zwei getrennte
  Einzelbetten. Ein Doppelzimmer mit Doppelbett passt zum Wunsch nach einem
  gemeinsamen Bett.
QUELLE: Fachkunde Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-1-002
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Verpflegungsarten
TYP: MC1
SITUATION: Ein Gast bucht Halbpension.
FRAGE: Was ist bei Halbpension enthalten?
A) Übernachtung, alle Mahlzeiten und alle Getränke
B) Nur Übernachtung
C) Übernachtung, Frühstück und eine weitere Hauptmahlzeit
D) Übernachtung und Frühstück
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Hotel: Ü = nur Übernachtung, ÜF = mit Frühstück,
  HP = Frühstück plus Mittag- oder Abendessen, VP = alle drei Mahlzeiten,
  All inclusive zusätzlich Getränke und Snacks.
QUELLE: Fachkunde Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-1-003
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Check-in Ablauf
TYP: MC1
SITUATION: Ein Gast kommt an die Rezeption und hat reserviert.
FRAGE: Was gehört zuerst zum Check-in?
A) Den Zimmerschlüssel übergeben und die Daten später prüfen
B) Den Meldeschein ausfüllen lassen, bevor die Reservierung gesucht wird
C) Begrüßen, Reservierung im Hotelprogramm aufrufen und Daten abgleichen
D) Sofort die Rechnung vorbereiten und die Zahlungsart klären
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang beginnt der Check-in mit freundlicher
  Begrüßung und dem Abgleich der Reservierung. Danach folgen Meldeschein
  (soweit vorgeschrieben), Zahlungsart und Schlüsselübergabe.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-1-004
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Abteilungen
TYP: MC1
SITUATION: Im Hotel arbeiten mehrere Abteilungen zusammen.
FRAGE: Welche Abteilung ist für die Reinigung der Gästezimmer zuständig?
A) F&B (Food and Beverage)
B) Front Office
C) Housekeeping (Etage)
D) Bankettabteilung
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Hotel reinigt und kontrolliert das Housekeeping
  die Zimmer. Das Front Office ist der Empfang, F&B betreut Küche,
  Restaurant und Bar.
QUELLE: Fachkunde Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-1-005
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerstatus
TYP: MC1
SITUATION: Im Hotelprogramm steht bei Zimmer 214 "vacant dirty".
FRAGE: Was bedeutet das?
A) Das Zimmer ist frei, aber noch nicht gereinigt.
B) Das Zimmer ist frei und bezugsfertig.
C) Das Zimmer ist gesperrt wegen Renovierung.
D) Das Zimmer ist belegt und gereinigt.
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Housekeeping heißt vacant = frei, occupied =
  belegt, dirty = unrein, clean = gereinigt. Ein gesperrtes Zimmer heißt
  "out of order".
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-1-006
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Telefon Rezeption
TYP: MC1
SITUATION: Das Telefon an der Rezeption klingelt.
FRAGE: Wie meldest du dich richtig?
A) "Guten Tag, wer spricht da, bitte?"
B) Gruß, Hotel, eigener Name, Anliegen
C) Nur der Name des Hotels, dann warten
D) "Hallo, Rezeption, was gibt's?"
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Empfang sorgt eine vollständige Meldung für einen
  professionellen ersten Eindruck, z. B. "Guten Tag, Stadtparkhotel, mein
  Name ist …, was kann ich für Sie tun?".
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-1-007
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Check-out
TYP: MC1
SITUATION: Ein Gast reist ab.
FRAGE: Was gehört zum Check-out?
A) Den Schlüssel zurücknehmen und die Rechnung per Post nachschicken
B) Die Rechnung erstellen, aber den Gast nicht prüfen lassen
C) Rechnung prüfen lassen, kassieren, Schlüssel zurücknehmen
D) Das Zimmer an einen neuen Gast vergeben, bevor bezahlt wurde
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang werden beim Check-out alle Leistungen
  abgerechnet. Danach wird der Zimmerstatus auf "vacant dirty" gesetzt.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-1-008
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Minibar
TYP: MC1
SITUATION: Bei der Zimmerreinigung fehlen in der Minibar zwei Säfte.
FRAGE: Was ist zu tun?
A) Den Gast anrufen und nach dem Verbrauch fragen
B) Verbrauch an das Front Office melden, dann auffüllen
C) Nur auffüllen, ohne den Verbrauch zu melden
D) Den Verbrauch notieren und am Monatsende abrechnen
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Housekeeping wird der Minibarverbrauch erfasst
  und auf das Gästekonto gebucht, damit er beim Check-out abgerechnet werden
  kann.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-1-009
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gästekartei
TYP: MC1
SITUATION: Ein Stammgast bekommt immer ein ruhiges Zimmer mit
  Allergikerbettwäsche.
FRAGE: Wo werden solche Vorlieben gespeichert?
A) Im Belegungsplan des Housekeepings
B) Auf der Rechnung des letzten Aufenthalts
C) Im Gästeprofil des Hotelprogramms
D) Auf einem Notizzettel an der Rezeption
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang ermöglichen Gästeprofile einen
  persönlichen Service. Dabei muss die DSGVO beachtet werden, z. B. nur
  notwendige Daten speichern.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-1-010
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerreinigung Reihenfolge
TYP: MC1
SITUATION: Eine Zimmerkraft beginnt mit einem Abreisezimmer.
FRAGE: Welche Reihenfolge ist sinnvoll?
A) Lüften, Abfall entfernen, Betten machen, Staub wischen, Bad, Boden saugen
B) Bad reinigen, Lüften, Boden saugen, Betten machen, Staub wischen,
   Kontrolle
C) Boden saugen, Abfall entfernen, Bad reinigen, Betten machen, Lüften,
   Staub wischen
D) Betten machen, Boden saugen, Staub wischen, Abfall entfernen, Bad
   reinigen, Lüften
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Housekeeping wird von oben nach unten und von
  sauber nach schmutzig gearbeitet. Für Bad und Zimmer werden getrennte,
  farbcodierte Tücher verwendet.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-1-011
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Farbcodierung Reinigung
TYP: MC1
SITUATION: Im Housekeeping werden farbige Reinigungstücher verwendet.
FRAGE: Warum ist das wichtig?
A) Weil jede Farbe für ein anderes Stockwerk steht
B) Damit WC-Tücher nie für Gläser benutzt werden
C) Damit man weniger Reinigungsmittel braucht
D) Damit jeder Mitarbeiter seine eigenen Tücher erkennt
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Housekeeping verhindert das Farbsystem die
  Verschleppung von Keimen zwischen WC, Bad und Zimmer.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-1-012
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Fundsachen
TYP: MC1
SITUATION: Im Zimmer liegt nach der Abreise ein Ladekabel.
FRAGE: Wie gehst du vor?
A) Dem nächsten Gast in diesem Zimmer übergeben
B) An der Rezeption in eine offene Kiste legen, ohne Eintrag
C) Als Fundsache mit Datum und Zimmer erfassen und aufbewahren
D) In den Müll werfen, weil der Gast abgereist ist
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Housekeeping werden Fundsachen dokumentiert und
  aufbewahrt. Das Hotel informiert den Gast oder gibt sie auf Nachfrage
  heraus.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-1-013
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Weckruf
TYP: MC1
SITUATION: Ein Gast bittet um einen Weckruf um 6:15 Uhr.
FRAGE: Was ist richtig?
A) Die Weckzeit nur mündlich an den Nachtportier weitergeben
B) Dem Gast empfehlen, den Wecker im Handy zu stellen
C) Weckzeit und Zimmer im System notieren und wiederholen
D) Die Weckzeit auf der Gästerechnung vermerken
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang wird der Weckauftrag wiederholt und
  schriftlich festgehalten. So geht er auch bei Schichtwechsel nicht
  verloren.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-1-014
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Englisch Empfang
TYP: MC1
SITUATION: Ein Gast fragt: "Could you tell me where the lift is?"
FRAGE: Was möchte der Gast wissen?
A) Wann das Frühstück beginnt
B) Wo der Aufzug ist
C) Wo die Bar ist
D) Ob er ein Taxi bekommt
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Empfang (Englisch) bedeutet "lift" im britischen
  Englisch Aufzug, im amerikanischen heißt er "elevator".
QUELLE: Fachkunde Empfang (Englisch)
[/FRAGE]
[FRAGE]
ID: HOTEL-1-015
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: No-Show
TYP: MC1
SITUATION: Ein Gast hat reserviert, erscheint aber nicht und sagt nicht ab.
FRAGE: Wie nennt man das?
A) No-Show
B) Late Check-out
C) Upgrade
D) Walk-in
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Reservierung ist ein No-Show ein Gast, der ohne
  Absage nicht anreist. Ein Walk-in ist ein Gast ohne Reservierung.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-1-016
LEVEL: 1
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Verpflegungsarten MC2
TYP: MC2
SITUATION: Ein Gast bucht Vollpension.
FRAGE: Welche zwei Leistungen sind darin enthalten? (2 Antworten)
A) Mittag- und Abendessen
B) Frühstück
C) Alle Getränke an der Bar
D) Wäscheservice
E) Minibar
LOESUNG: A, B
ERKLAERUNG: Laut Fachkunde Hotel umfasst Vollpension Übernachtung,
  Frühstück, Mittag- und Abendessen. Getränke, Minibar und Wäscheservice
  sind meist extra (außer bei All inclusive).
QUELLE: Fachkunde Hotel
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG HOTEL – LEVEL 2   (Hotel (Empfang, Etage, Revenue))
--------------------------------------------------------------------------------
[FRAGE]
ID: HOTEL-2-001
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Reservierungsarten
TYP: MC1
SITUATION: Ein Gast reserviert ein Zimmer und hinterlegt seine Kreditkarte,
  damit es auch bei später Anreise gehalten wird.
FRAGE: Wie heißt diese Reservierung?
A) Feste Reservierung ohne Garantie
B) Optionsreservierung
C) Kontingentreservierung
D) Garantierte Reservierung
LOESUNG: D
ERKLAERUNG: Laut Fachkunde Reservierung wird eine garantierte Reservierung
  bis zum Anreisetag gehalten. Bei No-Show kann eine vereinbarte Gebühr
  berechnet werden.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-2-002
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Option
TYP: MC1
SITUATION: Eine Firma möchte 10 Zimmer vorläufig blockieren und bis Freitag
  zusagen.
FRAGE: Was bedeutet diese Option?
A) Die Firma darf die Zimmer bis Freitag an andere Firmen weitervermieten.
B) Die Zimmer werden bis Freitag freigehalten, danach verfallen sie ohne
   Zusage.
C) Die Zimmer sind sofort fest gebucht und müssen bis Freitag bezahlt
   werden.
D) Das Hotel darf die Zimmer bis Freitag trotzdem an andere Gäste vergeben.
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Reservierung ist eine Option eine vorläufige
  Reservierung mit Frist. Bestätigt der Kunde nicht rechtzeitig, werden die
  Zimmer wieder frei.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-2-003
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Beherbergungsvertrag
TYP: MC1
SITUATION: Ein Gast bestätigt seine Zimmerreservierung per E-Mail.
FRAGE: Was ist dadurch entstanden?
A) Ein Arbeitsvertrag
B) Nur eine unverbindliche Anfrage
C) Ein Beherbergungsvertrag
D) Ein Kaufvertrag über das Zimmer
LOESUNG: C
ERKLAERUNG: Laut BGB entsteht durch Angebot und Annahme ein Vertrag. Der
  Beherbergungsvertrag enthält Elemente des Mietvertrags (§ 535 BGB) und ist
  auch ohne Unterschrift verbindlich.
QUELLE: BGB § 535 ff. (Mietrecht analog)
[/FRAGE]
[FRAGE]
ID: HOTEL-2-004
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Stornierung
TYP: MC1
SITUATION: Ein Gast sagt eine fest gebuchte Reservierung einen Tag vor
  Anreise ab. Das Zimmer kann nicht weitervermietet werden.
FRAGE: Was gilt grundsätzlich?
A) Der Gast muss den vollen Preis zahlen, ersparte Aufwendungen bleiben
   unberücksichtigt.
B) Der Gast muss nichts zahlen, weil er vor der Anreise abgesagt hat.
C) Der Gast zahlt nur eine Bearbeitungsgebühr von 10 €.
D) Das Hotel kann den vereinbarten Preis abzüglich ersparter Aufwendungen
   verlangen.
LOESUNG: D
ERKLAERUNG: Laut BGB § 537 bleibt der Gast zur Zahlung verpflichtet, auch
  wenn er die Leistung nicht nutzt. Ersparte Aufwendungen (z. B. Frühstück,
  Reinigung) werden abgezogen, oft pauschal.
QUELLE: BGB § 537
[/FRAGE]
[FRAGE]
ID: HOTEL-2-005
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Meldeschein
TYP: MC1
SITUATION: Ein Gast aus Österreich checkt ein.
FRAGE: Was gilt für den Meldeschein in Deutschland?
A) Meldescheine sind in Deutschland für alle Gäste abgeschafft.
B) Der Meldeschein wird nur bei Aufenthalten über einem Monat benötigt.
C) Nur ausländische Gäste müssen ihn ausfüllen und unterschreiben.
D) Alle Gäste müssen ihn ausfüllen, auch deutsche Staatsangehörige.
LOESUNG: C
ERKLAERUNG: Laut Bundesmeldegesetz §§ 29, 30 gilt die Meldepflicht im
  Beherbergungsgewerbe weiter für ausländische Gäste. Deutsche
  Staatsangehörige sind seit 1.1.2025 durch das Bürokratieentlastungsgesetz
  IV befreit.
QUELLE: Bundesmeldegesetz §§ 29, 30
[/FRAGE]
[FRAGE]
ID: HOTEL-2-006
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerpreis pro Nacht
TYP: MC1
SITUATION: Ein Gast bleibt vom 3. bis zum 7. März. Das Zimmer kostet 95 €
  pro Nacht inklusive Frühstück.
FRAGE: Wie hoch ist der Zimmerpreis gesamt?
A) 380 €
B) 95 €
C) 475 €
D) 285 €
LOESUNG: A
ERKLAERUNG: Laut Hotelkalkulation zählen Nächte, nicht Tage: 3. bis 7. März
  = 4 Nächte. 4 x 95 € = 380 €.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-2-007
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Upselling Rezeption
TYP: MC1
SITUATION: Ein Gast checkt für ein Wochenende ein.
FRAGE: Welches Verhalten ist gutes Upselling?
A) Das bessere Zimmer zuteilen und den Aufpreis später auf die Rechnung
   setzen
B) Ein Zimmer mit Parkblick gegen einen kleinen Aufpreis freundlich anbieten
C) Dem Gast sagen, dass sein gebuchtes Zimmer eher schlecht ist
D) Dem Gast ungefragt mehrere Zusatzleistungen gleichzeitig anbieten
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Verkauf bietet Upselling dem Gast eine
  höherwertige Leistung mit erkennbarem Nutzen an. Der Gast entscheidet,
  Preis und Vorteil werden klar genannt.
QUELLE: Fachkunde Verkauf
[/FRAGE]
[FRAGE]
ID: HOTEL-2-008
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zahlungsarten
TYP: MC1
SITUATION: Ein Gast möchte bei Anreise wissen, wie er zahlen kann.
FRAGE: Was ist bei einer Kreditkarten-Vorautorisierung richtig?
A) Die Kartennummer wird zur Sicherheit auf dem Meldeschein notiert.
B) Der Betrag wird sofort abgebucht und bei Abreise erneut berechnet.
C) Ein Betrag wird reserviert und erst beim Check-out abgebucht.
D) Die Karte wird bis zur Abreise an der Rezeption aufbewahrt.
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang sichert die Vorautorisierung den
  Hotelanspruch. Kartendaten dürfen nicht offen notiert werden (Datenschutz,
  PCI-Standard).
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-2-009
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Beschwerde Zimmer
TYP: MC1
SITUATION: Ein Gast beschwert sich, dass die Heizung nicht funktioniert.
FRAGE: Wie reagierst du richtig?
A) Den Gast bitten, die Haustechnik am nächsten Morgen selbst anzurufen
B) Zuhören, entschuldigen, Haustechnik informieren, Zimmer anbieten
C) Erklären, dass bisher kein anderer Gast eine Beschwerde hatte
D) Eine zusätzliche Decke bringen und die Meldung nicht weitergeben
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Gästebetreuung wird eine Beschwerde schnell und
  lösungsorientiert bearbeitet. Danach wird nachgefragt, ob alles in Ordnung
  ist.
QUELLE: Fachkunde Gästebetreuung
[/FRAGE]
[FRAGE]
ID: HOTEL-2-010
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerkontrolle
TYP: MC1
SITUATION: Die Hausdame kontrolliert gereinigte Zimmer.
FRAGE: Warum ist diese Kontrolle wichtig?
A) Damit nur geprüfte Zimmer an die Rezeption freigegeben werden
B) Weil die Minibar nur bei der Kontrolle aufgefüllt werden darf
C) Weil Zimmerkräfte sonst nicht nach Leistung bezahlt werden können
D) Weil die Rezeption sonst keinen Schlüssel ausgeben kann
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Housekeeping sichert die Kontrolle mit Checkliste
  den Standard. Erst danach wird das Zimmer zum Verkauf freigegeben.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-2-011
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Wäscheposten
TYP: MC1
SITUATION: Pro Bett rechnet das Hotel mit dem Wäschefaktor 3 (Bett,
  Wäscherei, Lager).
FRAGE: Wie viele Bettbezüge braucht ein Hotel mit 60 Betten?
A) 63
B) 180
C) 20
D) 120
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Housekeeping bedeutet der Wäschefaktor 3: ein
  Satz im Bett, einer in der Wäscherei, einer im Lager. 60 x 3 = 180.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-2-012
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Frühstücksbuffet Hotel
TYP: MC1
SITUATION: Das Frühstücksbuffet läuft von 6:30 bis 10:30 Uhr.
FRAGE: Was ist bei Rührei am Buffet hygienisch richtig?
A) Warmhalten bei mindestens 65 °C und regelmäßig frisch nachlegen
B) Nur einmal am Morgen zubereiten und vier Stunden stehen lassen
C) Reste vom Vortag aufwärmen und nachlegen
D) Bei Raumtemperatur bereitstellen
LOESUNG: A
ERKLAERUNG: Laut Hygieneleitlinie müssen warme Speisen bei mindestens 65 °C
  gehalten werden. Kleine Mengen öfter nachzulegen, ist hygienischer und
  frischer.
QUELLE: Fachkunde Service / Hygiene
[/FRAGE]
[FRAGE]
ID: HOTEL-2-013
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Kurtaxe / Beherbergungsabgabe
TYP: MC1
SITUATION: Ein Gast sieht auf der Rechnung eine "City Tax".
FRAGE: Was ist das?
A) Eine Gebühr für einen späten Check-out
B) Eine Abgabe der Gemeinde pro Übernachtung
C) Ein freiwilliger Servicezuschlag für das Personal
D) Die Mehrwertsteuer auf die Übernachtung
LOESUNG: B
ERKLAERUNG: Laut kommunalen Satzungen erheben viele Städte eine
  Übernachtungs- oder Kurtaxe. Das Hotel zieht sie ein und führt sie an die
  Gemeinde ab.
QUELLE: Kommunale Satzungen
[/FRAGE]
[FRAGE]
ID: HOTEL-2-014
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Mehrwertsteuer Übernachtung
TYP: MC1
SITUATION: Auf einer Hotelrechnung stehen Übernachtung und Frühstück.
FRAGE: Welche Steuersätze gelten 2026 in Deutschland?
A) Übernachtung 19 %, Frühstück 7 %, Getränke zum Frühstück 19 %
B) Übernachtung 7 %, Frühstück als Speise 7 %, Getränke zum Frühstück 19 %
C) Übernachtung 7 %, Frühstück 19 %, Getränke zum Frühstück 19 %
D) Übernachtung 7 %, Frühstück 7 %, Getränke zum Frühstück 7 %
LOESUNG: B
ERKLAERUNG: Laut UStG § 12 gilt für Übernachtungen der ermäßigte Satz von 7
  %. Seit 2026 sind auch Speisen in der Gastronomie dauerhaft mit 7 %
  besteuert, Getränke weiterhin mit 19 %.
QUELLE: UStG § 12 Abs. 2 Nr. 11
[/FRAGE]
[FRAGE]
ID: HOTEL-2-015
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Vertraulichkeit
TYP: MC1
SITUATION: Ein Anrufer fragt, in welchem Zimmer Herr Bauer wohnt.
FRAGE: Wie reagierst du richtig?
A) Mitteilen, dass Herr Bauer gerade nicht im Zimmer ist und wann er
   zurückkommt
B) Die Zimmernummer nennen, wenn der Anrufer angibt, ein Kollege zu sein
C) Die Zimmernummer nennen, wenn der Anrufer seinen Namen sagt
D) Keine Zimmernummer nennen, aber anbieten, den Anruf zu verbinden
LOESUNG: D
ERKLAERUNG: Laut DSGVO und Hotelstandard sind Gästedaten vertraulich.
  Zimmernummern werden nie weitergegeben, um Sicherheit und Privatsphäre zu
  schützen.
QUELLE: DSGVO / Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-2-016
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerstatus MC2
TYP: MC2
SITUATION: Im System stehen Zimmerstatus-Codes.
FRAGE: Welche zwei Zimmer kann die Rezeption sofort an einen anreisenden
  Gast vergeben? (2 Antworten)
A) out of order
B) vacant inspected
C) vacant clean
D) vacant dirty
E) occupied clean
LOESUNG: B, C
ERKLAERUNG: Laut Fachkunde Housekeeping sind nur freie (vacant) und
  gereinigte bzw. kontrollierte (clean/inspected) Zimmer verkaufsfertig.
  "Occupied" ist belegt, "dirty" unrein, "out of order" gesperrt.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-2-017
LEVEL: 2
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Logis mehrere Nächte
TYP: RECHNEN
SITUATION: Ein Gast wohnt vom 12. bis zum 16. Mai. Das Zimmer kostet 118,00
  € pro Nacht.
FRAGE: Wie hoch ist der Logisbetrag?
EINHEIT: €
LOESUNG: 472,00
TOLERANZ: 0,01
TIPP: Nächte = Abreisetag – Anreisetag; Logis = Nächte x Preis
ERKLAERUNG: Laut Hotelkalkulation: 12. bis 16. Mai = 4 Nächte; 4 x 118,00 €
  = 472,00 €.
QUELLE: Hotelkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG HOTEL – LEVEL 3   (Hotel (Empfang, Etage, Revenue))
--------------------------------------------------------------------------------
[FRAGE]
ID: HOTEL-3-001
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Belegungsquote
TYP: MC1
SITUATION: Ein Hotel hat 80 Zimmer. Gestern waren 64 Zimmer belegt.
FRAGE: Wie hoch war die Zimmerbelegung?
A) 16 %
B) 64 %
C) 125 %
D) 80 %
LOESUNG: D
ERKLAERUNG: Laut Hotelkennzahlen: Belegung = belegte Zimmer : verfügbare
  Zimmer x 100 = 64 : 80 x 100 = 80 %.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-3-002
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Durchschnittspreis ADR
TYP: MC1
SITUATION: Der Logisumsatz betrug 7.040 € bei 64 verkauften Zimmern.
FRAGE: Wie hoch ist der durchschnittliche Zimmerpreis (ADR)?
A) 64 €
B) 120 €
C) 110 €
D) 88 €
LOESUNG: C
ERKLAERUNG: Laut Hotelkennzahlen: ADR (Average Daily Rate) = Logisumsatz :
  verkaufte Zimmer = 7.040 € : 64 = 110 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-3-003
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Bettenbelegung
TYP: MC1
SITUATION: Ein Hotel hat 50 Doppelzimmer (100 Betten). 40 Zimmer sind
  belegt, davon 30 mit zwei Personen und 10 mit einer Person.
FRAGE: Wie hoch ist die Bettenbelegung?
A) 70 %
B) 40 %
C) 60 %
D) 80 %
LOESUNG: A
ERKLAERUNG: Laut Hotelkennzahlen: 30 x 2 + 10 x 1 = 70 belegte Betten. 70 :
  100 x 100 = 70 %. Die Zimmerbelegung liegt dagegen bei 80 %.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-3-004
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Overbooking
TYP: MC1
SITUATION: Das Hotel ist überbucht. Ein Gast mit fester Reservierung kann
  nicht untergebracht werden.
FRAGE: Was ist die richtige Lösung?
A) Dem Gast ein Zimmer der nächstniedrigeren Kategorie im eigenen Haus ohne
   Rabatt geben
B) Dem Gast einen Gutschein für einen späteren Aufenthalt geben und ihn
   wegschicken
C) Dem Gast erklären, dass Überbuchungen erlaubt sind, und die Reservierung
   stornieren
D) Ein gleichwertiges Zimmer im Nachbarhotel inkl. Mehrkosten organisieren
LOESUNG: D
ERKLAERUNG: Laut Fachkunde Reservierung haftet das Hotel bei Überbuchung für
  Mehrkosten. Professionell ist das "Walking" des Gastes in ein
  vergleichbares Haus mit Entschuldigung und Kostenübernahme.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-3-005
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Vertriebswege
TYP: MC1
SITUATION: Das Hotel verkauft Zimmer über die eigene Website,
  Buchungsportale und Reisebüros.
FRAGE: Welcher Vertriebsweg verursacht für das Hotel meist die geringsten
  Kosten pro Buchung?
A) Das Online-Buchungsportal mit Provision
B) Das Reisebüro mit Provision
C) Die Direktbuchung über die eigene Website
D) Der Reiseveranstalter mit Kontingent und Rabatt
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Marketing zahlen Hotels an Buchungsportale und
  Reisebüros oft 10–20 % Provision. Direktbuchungen sparen diese Kosten.
QUELLE: Fachkunde Marketing Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-3-006
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Provision OTA
TYP: MC1
SITUATION: Ein Zimmer wird über ein Buchungsportal für 140 € verkauft. Die
  Provision beträgt 15 %.
FRAGE: Wie viel erhält das Hotel nach Abzug der Provision?
A) 21 €
B) 121,74 €
C) 119 €
D) 125 €
LOESUNG: C
ERKLAERUNG: Laut Hotelkalkulation: 15 % von 140 € = 21 €. 140 € – 21 € = 119
  €.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-3-007
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Kontingent
TYP: MC1
SITUATION: Ein Reiseveranstalter hat 20 Zimmer für die Saison fest zugeteilt
  bekommen.
FRAGE: Wie nennt man das, und was ist eine Release-Frist?
A) Kontingent; bis dahin können Zimmer kostenfrei zurückgegeben werden
B) Kontingent; die Release-Frist ist der Tag, an dem die Gäste anreisen
C) Option; bis zur Release-Frist muss der Veranstalter alle Zimmer bezahlen
D) Allotment; die Release-Frist ist die Frist für die Zahlung der Provision
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Reservierung ist ein Kontingent eine feste
  Zimmerzuteilung. Bis zum Release-Datum kann der Partner Zimmer kostenfrei
  zurückgeben, danach fallen sie an das Hotel zurück oder werden berechnet.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-3-008
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Sicherheitsvorschriften Hotel
TYP: MC1
SITUATION: Ein Gast stellt seinen Koffer in den Flur vor den Notausgang.
FRAGE: Wie reagierst du?
A) Den Koffer freundlich entfernen lassen, da Fluchtwege immer frei sein
   müssen
B) Nichts tun, der Gast holt ihn bestimmt gleich wieder ab
C) Ein Schild "Bitte freihalten" aufhängen und den Koffer stehen lassen
D) Den Koffer zur Seite schieben, sodass noch ein schmaler Durchgang bleibt
LOESUNG: A
ERKLAERUNG: Laut Beherbergungsstättenverordnung müssen Rettungswege
  jederzeit frei begehbar sein. In den Zimmern hängen Fluchtwegpläne aus.
QUELLE: Beherbergungsstättenverordnung (Bayern)
[/FRAGE]
[FRAGE]
ID: HOTEL-3-009
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gäste-Typologie
TYP: MC1
SITUATION: Ein Geschäftsreisender und eine Familie im Urlaub checken
  gleichzeitig ein.
FRAGE: Welche Leistung ist für den Geschäftsreisenden typischerweise
  besonders wichtig?
A) Halbpension mit mehrgängigem Abendmenü und Animation
B) Kinderbetreuung, Spielzimmer und Familienzimmer mit Zustellbett
C) Schnelles WLAN, Schreibtisch, flexibles Frühstück und Express-Check-out
D) Geführte Wanderungen, Wellness und lange Frühstückszeiten am Wochenende
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Verkauf haben Gästegruppen unterschiedliche
  Bedürfnisse. Geschäftsreisende legen Wert auf Zeitersparnis und
  Arbeitsmöglichkeiten.
QUELLE: Fachkunde Verkauf
[/FRAGE]
[FRAGE]
ID: HOTEL-3-010
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Wäschereiprozess
TYP: MC1
SITUATION: Das Hotel überlegt, ob es die Wäsche selbst wäscht oder an eine
  Mietwäscherei gibt.
FRAGE: Welcher Vorteil spricht für Outsourcing?
A) Wäsche ist jederzeit sofort im eigenen Haus verfügbar
B) Volle Kontrolle über jeden Waschgang und die Waschmittel
C) Keine Investitionen, planbare Kosten pro Teil
D) Keine Abhängigkeit von Lieferzeiten eines Dienstleisters
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Housekeeping spart Outsourcing Investitionen,
  Platz und Personal. Nachteile sind Abhängigkeit vom Dienstleister und
  längere Lieferzeiten.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-3-011
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Reklamation Rechnung
TYP: MC1
SITUATION: Beim Check-out sieht ein Gast eine Minibar-Position, die er nicht
  verbraucht hat.
FRAGE: Wie reagierst du am besten?
A) Die gesamte Rechnung als Entschuldigung erlassen
B) Die Position prüfen und im Zweifel stornieren
C) Den Gast bitten, die Position später schriftlich zu reklamieren
D) Auf der Zahlung bestehen, weil die Minibar kontrolliert wurde
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Empfang werden Rechnungsfehler sofort und kulant
  geklärt. Kleine strittige Beträge storniert man meist zugunsten der
  Gästezufriedenheit.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-3-012
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Hotelklassifizierung
TYP: MC1
SITUATION: Ein Gast fragt, wer die Sterne für Hotels in Deutschland vergibt.
FRAGE: Welche Antwort ist richtig?
A) Der DEHOGA vergibt sie freiwillig nach einem Kriterienkatalog.
B) Das Bundeswirtschaftsministerium vergibt die Sterne verpflichtend für
   alle Hotels.
C) Die IHK vergibt die Sterne bei der Gewerbeanmeldung.
D) Die Sterne ergeben sich aus den Bewertungen der Gäste auf
   Buchungsportalen.
LOESUNG: A
ERKLAERUNG: Laut DEHOGA ist die Hotelklassifizierung freiwillig und wird
  nach einem Punktesystem mit Mindestkriterien vergeben. Bewertungen auf
  Portalen sind davon unabhängig.
QUELLE: DEHOGA Hotelklassifizierung
[/FRAGE]
[FRAGE]
ID: HOTEL-3-013
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Nachtaudit
TYP: MC1
SITUATION: Der Nachtportier führt jede Nacht den Tagesabschluss durch.
FRAGE: Was gehört zum Nachtaudit?
A) Bestellung der Waren für das Frühstücksbuffet
B) Reinigung der öffentlichen Bereiche und Kontrolle der Zimmer
C) Logis buchen, Umsätze abgleichen, Tagesberichte erstellen
D) Erstellen der Dienstpläne für alle Abteilungen
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Empfang schließt das Nachtaudit den Hoteltag ab.
  Logis wird gebucht, Kassen werden abgeglichen und Kennzahlen für das
  Management erstellt.
QUELLE: Fachkunde Empfang
[/FRAGE]
[FRAGE]
ID: HOTEL-3-014
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Arrangement
TYP: MC1
SITUATION: Das Hotel bietet ein "Romantik-Wochenende" an: 2 Nächte,
  Frühstück, Candle-Light-Dinner und Sekt im Zimmer.
FRAGE: Wie nennt man solche Angebote?
A) Rack Rate
B) Arrangement
C) Kontingent
D) Allotment
LOESUNG: B
ERKLAERUNG: Laut Fachkunde Verkauf bündelt ein Arrangement mehrere
  Leistungen zu einem Gesamtpreis. Die Rack Rate ist der offizielle
  Listenpreis ohne Rabatt.
QUELLE: Fachkunde Verkauf
[/FRAGE]
[FRAGE]
ID: HOTEL-3-015
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerreinigung Zeit
TYP: MC1
SITUATION: Eine Zimmerkraft braucht für ein Abreisezimmer 30 Minuten und für
  ein Bleibezimmer 15 Minuten. Heute: 8 Abreisen und 12 Bleibezimmer.
FRAGE: Wie viele Stunden Arbeitszeit sind nötig?
A) 7 Stunden
B) 5 Stunden
C) 10 Stunden
D) 6 Stunden
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Housekeeping: 8 x 30 min = 240 min, 12 x 15 min =
  180 min. Zusammen 420 min = 7 Stunden.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-3-016
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Hotelkennzahlen MC2
TYP: MC2
SITUATION: Ein Hotel hat 100 Zimmer. 85 Zimmer sind verkauft, der
  Logisumsatz beträgt 9.350 €.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Der durchschnittliche Zimmerpreis beträgt 110 €.
B) Die Zimmerbelegung beträgt 85 %.
C) Der durchschnittliche Zimmerpreis beträgt 93,50 €.
D) Der RevPAR beträgt 110 €.
E) Die Zimmerbelegung beträgt 15 %.
LOESUNG: A, B
ERKLAERUNG: Laut Hotelkennzahlen: Belegung 85 : 100 = 85 %. ADR = 9.350 € :
  85 = 110 €. RevPAR = 9.350 € : 100 = 93,50 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-3-017
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Zimmerbelegung
TYP: RECHNEN
SITUATION: Das Hotel hat 140 Zimmer. 119 Zimmer sind belegt.
FRAGE: Wie hoch ist die Zimmerbelegung in Prozent?
EINHEIT: %
LOESUNG: 85
TOLERANZ: 0
TIPP: Belegung = belegte Zimmer : verfügbare Zimmer x 100
ERKLAERUNG: Laut Hotelkennzahlen: 119 : 140 x 100 = 85 %.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-3-018
LEVEL: 3
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: ADR
TYP: RECHNEN
SITUATION: Logisumsatz 10.640 €, verkaufte Zimmer 95.
FRAGE: Wie hoch ist der durchschnittliche Zimmerpreis (ADR)?
EINHEIT: €
LOESUNG: 112,00
TOLERANZ: 0,01
TIPP: ADR = Logisumsatz : verkaufte Zimmer
ERKLAERUNG: Laut Hotelkennzahlen: 10.640 € : 95 = 112,00 €.
QUELLE: Hotelkennzahlen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG HOTEL – LEVEL 4   (Hotel (Empfang, Etage, Revenue))
--------------------------------------------------------------------------------
[FRAGE]
ID: HOTEL-4-001
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: RevPAR
TYP: MC1
SITUATION: Ein Hotel hat 120 Zimmer. Gestern wurden 90 Zimmer zu
  durchschnittlich 120 € verkauft.
FRAGE: Wie hoch ist der RevPAR?
A) 75 %
B) 120 €
C) 10.800 €
D) 90 €
LOESUNG: D
ERKLAERUNG: Laut Hotelkennzahlen: RevPAR = Logisumsatz : verfügbare Zimmer =
  10.800 € : 120 = 90 €. Alternativ: ADR x Belegung = 120 € x 75 % = 90 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-4-002
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Revenue Management
TYP: MC1
SITUATION: Für ein Messewochenende ist die Nachfrage sehr hoch.
FRAGE: Welche Maßnahme entspricht dem Revenue Management?
A) Keine Reservierungen mehr annehmen
B) Alle Zimmer für Kontingente freigeben
C) Die Preise senken, damit das Hotel voll wird
D) Die Preise erhöhen und Mindestaufenthalte festlegen
LOESUNG: D
ERKLAERUNG: Laut Revenue Management wird der Preis an die Nachfrage
  angepasst. Bei hoher Nachfrage steigen Preise, Mindestaufenthalte sichern
  Umsatz auch an Randtagen.
QUELLE: Fachkunde Revenue Management
[/FRAGE]
[FRAGE]
ID: HOTEL-4-003
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: RevPAR Vergleich
TYP: MC1
SITUATION: Hotel A: Belegung 90 %, ADR 80 €. Hotel B: Belegung 70 %, ADR 110
  €.
FRAGE: Welches Hotel hat den höheren RevPAR?
A) Beide gleich
B) Hotel A mit 72 €
C) Hotel B mit 77 €
D) Hotel A mit 90 €
LOESUNG: C
ERKLAERUNG: Laut Hotelkennzahlen: RevPAR = ADR x Belegung. A: 80 € x 0,9 =
  72 €. B: 110 € x 0,7 = 77 €. Eine hohe Belegung allein sagt noch nichts
  über den Erfolg aus.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-4-004
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Stornogebühr Berechnung
TYP: MC1
SITUATION: Laut AGB berechnet das Hotel bei Stornierung unter 7 Tagen 80 %
  des Logispreises. Gebucht waren 3 Nächte zu 130 €.
FRAGE: Wie hoch ist die Stornogebühr?
A) 312 €
B) 104 €
C) 390 €
D) 78 €
LOESUNG: A
ERKLAERUNG: Laut Hotel-AGB: 3 x 130 € = 390 €. 80 % von 390 € = 312 €. Die
  20 % gelten als ersparte Aufwendungen.
QUELLE: Hotelkalkulation / AGB
[/FRAGE]
[FRAGE]
ID: HOTEL-4-005
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gruppenpreis
TYP: MC1
SITUATION: Eine Gruppe von 24 Personen bucht in Doppelzimmern. Pro 20
  zahlenden Personen ist ein Platz frei. Preis 65 € pro Person und Nacht, 2
  Nächte.
FRAGE: Wie hoch ist der Gesamtumsatz?
A) 3.120 €
B) 1.495 €
C) 2.860 €
D) 2.990 €
LOESUNG: D
ERKLAERUNG: Laut Hotelkalkulation: Bei 24 Personen ist eine Person frei, 23
  zahlen. 23 x 65 € x 2 Nächte = 2.990 €.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-4-006
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Marketing-Mix
TYP: MC1
SITUATION: Das Hotel bietet ein neues Wellnesspaket an und bewirbt es über
  Instagram.
FRAGE: Zu welchem Bereich des Marketing-Mix gehört die Instagram-Werbung?
A) Preispolitik
B) Produktpolitik
C) Kommunikationspolitik
D) Distributionspolitik
LOESUNG: C
ERKLAERUNG: Laut Marketinglehre besteht der Marketing-Mix aus Produkt-,
  Preis-, Distributions- und Kommunikationspolitik. Werbung, PR und Social
  Media gehören zur Kommunikation.
QUELLE: Fachkunde Marketing
[/FRAGE]
[FRAGE]
ID: HOTEL-4-007
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Bewertungsportale
TYP: MC1
SITUATION: Ein Gast schreibt eine negative Online-Bewertung über lange
  Wartezeiten beim Frühstück.
FRAGE: Welche Reaktion ist am professionellsten?
A) Zeitnah und sachlich antworten, danken und Verbesserung nennen
B) Öffentlich erklären, dass der Gast zu einer Stoßzeit gekommen ist
C) Die Bewertung ignorieren, damit sie nicht noch mehr Aufmerksamkeit
   bekommt
D) Den Gast bitten, die Bewertung gegen einen Gutschein zu löschen
LOESUNG: A
ERKLAERUNG: Laut Fachkunde Marketing lesen künftige Gäste die Antworten mit.
  Gefälschte Bewertungen sind nach UWG unzulässig.
QUELLE: Fachkunde Marketing
[/FRAGE]
[FRAGE]
ID: HOTEL-4-008
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Personalplanung Etage
TYP: MC1
SITUATION: 96 Zimmer sind zu reinigen. Eine Zimmerkraft schafft in einer
  8-Stunden-Schicht 16 Zimmer.
FRAGE: Wie viele Zimmerkräfte werden benötigt?
A) 5
B) 8
C) 6
D) 12
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Housekeeping: 96 Zimmer : 16 Zimmer pro Kraft = 6
  Zimmerkräfte.
QUELLE: Fachkunde Housekeeping
[/FRAGE]
[FRAGE]
ID: HOTEL-4-009
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Logisumsatz Gesamt
TYP: MC1
SITUATION: Im Juni (30 Tage) hatte ein Hotel mit 60 Zimmern eine Belegung
  von 75 % und eine ADR von 98 €.
FRAGE: Wie hoch war der Logisumsatz im Juni?
A) 4.410 €
B) 132.300 €
C) 99.225 €
D) 176.400 €
LOESUNG: B
ERKLAERUNG: Laut Hotelkalkulation: Verfügbare Zimmernächte 60 x 30 = 1.800.
  Verkauft 75 % = 1.350. 1.350 x 98 € = 132.300 €.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-4-010
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gästeerwartung Barrierefreiheit
TYP: MC1
SITUATION: Ein Gast im Rollstuhl reserviert ein Zimmer.
FRAGE: Was sollte bei der Zimmerzuteilung beachtet werden?
A) Ein ruhiges Zimmer im obersten Stock am Ende des Flurs
B) Ein Zimmer im Erdgeschoss mit zwei Stufen zur Terrasse
C) Ein Standardzimmer mit Badewanne und Haltegriff
D) Ein barrierefreies Zimmer nahe am Aufzug
LOESUNG: D
ERKLAERUNG: Laut Fachkunde Hotel richtet sich Barrierefreiheit nach DIN
  18040-2. Wichtige Infos wie Türbreiten und Hilfsmittel klärt man bei der
  Reservierung.
QUELLE: Fachkunde Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-4-011
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Anzahlung
TYP: MC1
SITUATION: Eine Hochzeitsgesellschaft bucht 25 Zimmer für ein Wochenende im
  Mai.
FRAGE: Welche Absicherung ist für das Hotel sinnvoll?
A) Ein Vertrag ohne Stornoregel, kassiert wird am Anreisetag
B) Eine Optionsreservierung ohne Frist und ohne Anzahlung
C) Vertrag mit Anzahlung und Stornostaffel
D) Mündliche Zusage mit Kontaktdaten des Brautpaars
LOESUNG: C
ERKLAERUNG: Laut Fachkunde Reservierung reduzieren Anzahlung und
  Stornostaffel das Ausfallrisiko bei Gruppen. Fristen regeln, bis wann
  Zimmer zurückgegeben werden können.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-4-012
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Rack Rate und Rabatt
TYP: MC1
SITUATION: Die Rack Rate beträgt 160 €. Firmenkunden erhalten 15 % Rabatt.
FRAGE: Wie hoch ist die Corporate Rate?
A) 145 €
B) 184 €
C) 24 €
D) 136 €
LOESUNG: D
ERKLAERUNG: Laut Hotelkalkulation: 15 % von 160 € = 24 €. 160 € – 24 € = 136
  €.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-4-013
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gastaufnahme Haftung
TYP: MC1
SITUATION: Einem Gast wird aus dem Zimmer eine Tasche gestohlen.
FRAGE: Wie haftet das Hotel grundsätzlich für eingebrachte Sachen?
A) Auch ohne Verschulden, begrenzt auf 600 € bis 3.500 €
B) Unbegrenzt, sobald eine Sache aus dem Zimmer verschwindet
C) Gar nicht, Gäste sind für ihr Eigentum selbst verantwortlich
D) Nur, wenn der Gast dem Hotel ein Verschulden nachweisen kann
LOESUNG: A
ERKLAERUNG: Laut BGB §§ 701, 702 haftet der Gastwirt für eingebrachte Sachen
  auch ohne Verschulden, begrenzt auf das 100-Fache des Übernachtungspreises
  (600–3.500 €). Für Geld und Wertsachen gilt eine Grenze von 800 €, wenn
  sie nicht in Verwahrung gegeben wurden.
QUELLE: BGB §§ 701, 702
[/FRAGE]
[FRAGE]
ID: HOTEL-4-014
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gästezufriedenheit messen
TYP: MC1
SITUATION: Das Hotel möchte wissen, wie zufrieden die Gäste sind.
FRAGE: Welches Instrument liefert dafür die meisten verwertbaren Daten?
A) Die persönliche Einschätzung der Hoteldirektion
B) Ein ausführliches Gespräch mit einem Stammgast
C) Ein standardisierter Gästefragebogen mit Auswertung
D) Die Zahl der Buchungen im Vergleich zum Vorjahr
LOESUNG: C
ERKLAERUNG: Laut Qualitätsmanagement erlauben standardisierte Befragungen
  Vergleiche über die Zeit. Sie werden mit Online-Bewertungen und
  Beschwerden zusammen ausgewertet.
QUELLE: Qualitätsmanagement
[/FRAGE]
[FRAGE]
ID: HOTEL-4-015
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Lost Business
TYP: MC1
SITUATION: Das Hotel ist an einem Freitag ausgebucht und muss 15 Anfragen
  ablehnen.
FRAGE: Warum sollte die Reservierung diese Absagen dokumentieren?
A) Um die Nachfrage für künftige Preise zu erkennen
B) Damit die Rezeption nachweisen kann, dass sie freundlich war
C) Damit die abgelehnten Gäste in eine Sperrliste kommen
D) Damit an solchen Tagen gezielt mehr Zimmer überbucht werden
LOESUNG: A
ERKLAERUNG: Laut Revenue Management zeigen abgelehnte Anfragen (Denials)
  unbefriedigte Nachfrage. Sie helfen, Preise für ähnliche Tage zu erhöhen.
QUELLE: Fachkunde Reservierung
[/FRAGE]
[FRAGE]
ID: HOTEL-4-016
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gastwirtshaftung MC2
TYP: MC2
SITUATION: Ein Gast meldet, dass aus seinem Zimmer eine Kamera verschwunden
  ist.
FRAGE: Welche zwei Aussagen zur Haftung sind richtig? (2 Antworten)
A) Die Haftung ist der Höhe nach begrenzt.
B) Die Haftung ist immer unbegrenzt.
C) Das Hotel haftet auch ohne eigenes Verschulden.
D) Das Hotel haftet nur bei grober Fahrlässigkeit.
E) Ein Schild "Keine Haftung" schließt sie aus.
LOESUNG: A, C
ERKLAERUNG: Laut BGB §§ 701, 702 haftet der Gastwirt für eingebrachte Sachen
  auch ohne Verschulden, begrenzt auf das 100-Fache des Übernachtungspreises
  (mindestens 600 €, höchstens 3.500 €). Ein Aushang kann die Haftung nicht
  ausschließen.
QUELLE: BGB §§ 701, 702
[/FRAGE]
[FRAGE]
ID: HOTEL-4-017
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: RevPAR
TYP: RECHNEN
SITUATION: Ein Hotel mit 160 Zimmern erzielt 15.360 € Logisumsatz an einem
  Tag.
FRAGE: Wie hoch ist der RevPAR?
EINHEIT: €
LOESUNG: 96,00
TOLERANZ: 0,01
TIPP: RevPAR = Logisumsatz : verfügbare Zimmer
ERKLAERUNG: Laut Hotelkennzahlen: 15.360 € : 160 = 96,00 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-4-018
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Stornogebühr Hotel
TYP: RECHNEN
SITUATION: Gebucht: 3 Nächte zu 140,00 €. Laut AGB werden bei Absage 2 Tage
  vorher 80 % berechnet.
FRAGE: Wie hoch ist die Stornogebühr?
EINHEIT: €
LOESUNG: 336,00
TOLERANZ: 0,01
TIPP: Stornogebühr = Nächte x Preis x Prozentsatz : 100
ERKLAERUNG: Laut Hotel-AGB: 3 x 140,00 € = 420,00 €; 80 % = 336,00 €.
QUELLE: Hotel-AGB / BGB § 537
[/FRAGE]
[FRAGE]
ID: HOTEL-4-019
LEVEL: 4
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Provision Buchungsportal
TYP: RECHNEN
SITUATION: Ein Zimmer wird über ein Portal für 156,00 € verkauft, die
  Provision beträgt 18 %.
FRAGE: Wie viel Euro bleiben dem Hotel?
EINHEIT: €
LOESUNG: 127,92
TOLERANZ: 0,01
TIPP: Erlös = Verkaufspreis x (100 – Provision) : 100
ERKLAERUNG: Laut Hotelkalkulation: 156,00 € x 82 % = 127,92 €.
QUELLE: Hotelkalkulation
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG HOTEL – LEVEL 5   (Hotel (Empfang, Etage, Revenue))
--------------------------------------------------------------------------------
[FRAGE]
ID: HOTEL-5-001
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Kennzahlen kombiniert
TYP: MC1
SITUATION: Ein Hotel hat 150 Zimmer. RevPAR 84 €, Belegung 70 %.
FRAGE: Wie hoch ist die ADR?
A) 214 €
B) 58,80 €
C) 120 €
D) 105 €
LOESUNG: C
ERKLAERUNG: Laut Hotelkennzahlen: ADR = RevPAR : Belegung = 84 € : 0,70 =
  120 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-5-002
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gruppe oder Einzel
TYP: MC1
SITUATION: Für einen Dienstag bietet eine Gruppe 40 Zimmer zu 85 € an.
  Erwartet werden sonst 25 Einzelbuchungen zu 125 €. Das Hotel hat genau 40
  freie Zimmer.
FRAGE: Welche Entscheidung bringt mehr Logisumsatz?
A) Die Einzelbuchungen: 3.125 € statt 3.400 €
B) Beide bringen den gleichen Umsatz
C) Die Gruppe: 3.400 € statt 5.000 €
D) Die Gruppe annehmen: 3.400 € statt 3.125 €
LOESUNG: D
ERKLAERUNG: Laut Revenue Management: Gruppe 40 x 85 € = 3.400 €. Einzelgäste
  25 x 125 € = 3.125 €. Die Gruppe bringt 275 € mehr, zusätzlich oft
  F&B-Umsatz. Zu prüfen ist, ob Einzelgäste nicht mehr Zusatzumsätze
  bringen.
QUELLE: Revenue Management
[/FRAGE]
[FRAGE]
ID: HOTEL-5-003
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: GOP
TYP: MC1
SITUATION: Ein Hotel hat im Monat 300.000 € Gesamtumsatz. Die
  Abteilungskosten betragen 140.000 €, die nicht verteilten Betriebskosten
  70.000 €.
FRAGE: Wie hoch ist der GOP und die GOP-Quote?
A) 70.000 € bzw. 23 %
B) 90.000 € bzw. 30 %
C) 230.000 € bzw. 77 %
D) 160.000 € bzw. 53 %
LOESUNG: B
ERKLAERUNG: Laut Hotelkennzahlen (USALI): GOP = Umsatz – Abteilungskosten –
  nicht verteilte Betriebskosten = 300.000 – 140.000 – 70.000 = 90.000 €.
  90.000 : 300.000 = 30 %.
QUELLE: Hotelkennzahlen (USALI)
[/FRAGE]
[FRAGE]
ID: HOTEL-5-004
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Doppelbelegungsfaktor
TYP: MC1
SITUATION: 80 Zimmer sind belegt, im Hotel wohnen 128 Gäste.
FRAGE: Wie hoch ist der Doppelbelegungsfaktor?
A) 48
B) 2,0
C) 1,6
D) 0,625
LOESUNG: C
ERKLAERUNG: Laut Hotelkennzahlen: Doppelbelegungsfaktor = Gäste : belegte
  Zimmer = 128 : 80 = 1,6. Er hilft z. B. bei der Planung des Frühstücks.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-5-005
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Personalkostenquote
TYP: MC1
SITUATION: Umsatz im Quartal 840.000 €, Personalkosten 302.400 €.
FRAGE: Wie hoch ist die Personalkostenquote, und wie ist sie zu bewerten,
  wenn der Branchenwert bei rund 33 % liegt?
A) 27,8 %, also unter dem Branchenwert
B) 2,78 %, also deutlich zu niedrig
C) 36 %, also unter dem Branchenwert
D) 36 %, also über dem Branchenwert
LOESUNG: D
ERKLAERUNG: Laut Betriebswirtschaft: 302.400 : 840.000 x 100 = 36 %. Das
  liegt über dem Vergleichswert, Ursachen wie Dienstplanung oder Auslastung
  sind zu prüfen.
QUELLE: Betriebswirtschaft Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-5-006
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Break-even Zimmer
TYP: MC1
SITUATION: Fixkosten der Logisabteilung: 45.000 € pro Monat. Pro verkauftem
  Zimmer fallen 25 € variable Kosten an, der Netto-Durchschnittspreis
  beträgt 100 €.
FRAGE: Wie viele Zimmernächte müssen im Monat verkauft werden, um die Kosten
  zu decken?
A) 600
B) 1.800
C) 360
D) 450
LOESUNG: A
ERKLAERUNG: Laut Hotelkalkulation: Deckungsbeitrag pro Zimmer = 100 € – 25 €
  = 75 €. Break-even = 45.000 € : 75 € = 600 Zimmernächte.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-5-007
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Preisdifferenzierung
TYP: MC1
SITUATION: Das Hotel verkauft das gleiche Zimmer zu unterschiedlichen
  Preisen.
FRAGE: Welche Form der Preisdifferenzierung ist ein "Frühbucherrabatt mit
  Vorauszahlung, nicht stornierbar"?
A) Personenbezogene Differenzierung nach Alter
B) Mengenbezogene Differenzierung
C) Zeitliche Differenzierung mit Bedingungen (Fencing)
D) Räumliche Differenzierung
LOESUNG: C
ERKLAERUNG: Laut Revenue Management grenzen "Fences" wie Vorauszahlung und
  Stornobedingungen günstige Raten von flexiblen ab. So zahlen Gäste mit
  hoher Flexibilität mehr.
QUELLE: Revenue Management
[/FRAGE]
[FRAGE]
ID: HOTEL-5-008
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Personalführung Housekeeping
TYP: MC1
SITUATION: In der Etage gibt es viele Krankmeldungen und hohe Fluktuation.
FRAGE: Welche Maßnahme setzt an den Ursachen an?
A) Die Löhne kürzen, um die höheren Kosten durch Ausfälle auszugleichen
B) Gespräche führen, Belastung prüfen, faire Dienstpläne einführen
C) Die Zahl der Zimmer pro Zimmerkraft erhöhen, um Ausfälle aufzufangen
D) Nur noch Aushilfen einstellen, die kurzfristig ersetzbar sind
LOESUNG: B
ERKLAERUNG: Laut Personalwirtschaft sinkt die Fluktuation, wenn Belastung,
  Wertschätzung und Arbeitsbedingungen verbessert werden. Gesundheitsschutz
  ist auch Arbeitgeberpflicht (ArbSchG).
QUELLE: Personalwirtschaft
[/FRAGE]
[FRAGE]
ID: HOTEL-5-009
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Rechnung Gesamt mit MwSt
TYP: MC1
SITUATION: Rechnung brutto: Logis 3 Nächte à 107 €, Frühstück 3 x 16,05 €
  (Speisen), Minibar 11,90 € (Getränke).
FRAGE: Wie hoch ist die enthaltene Mehrwertsteuer insgesamt?
A) 63,58 €
B) 23,30 €
C) 36,64 €
D) 26,05 €
LOESUNG: D
ERKLAERUNG: Laut UStG: Logis 321 € und Frühstück 48,15 € mit 7 % = 369,15 €
  : 1,07 x 0,07 = 24,15 €. Minibar 11,90 € mit 19 % = 1,90 €. Summe = 26,05
  €.
QUELLE: UStG / Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-5-010
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Angebotsvergleich Wäscherei
TYP: MC1
SITUATION: Mietwäscherei A: 0,85 € pro Teil. Eigene Wäscherei: Fixkosten
  2.100 € pro Monat plus 0,40 € pro Teil.
FRAGE: Ab wie vielen Teilen pro Monat ist die eigene Wäscherei günstiger?
A) Ab mehr als 2.471 Teilen
B) Ab mehr als 1.680 Teilen
C) Ab mehr als 5.250 Teilen
D) Ab mehr als 4.667 Teilen
LOESUNG: D
ERKLAERUNG: Laut Hotelkalkulation: Gleichsetzen 0,85 x = 2.100 + 0,40 x.
  0,45 x = 2.100, x ≈ 4.667. Darüber ist die eigene Wäscherei günstiger.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-5-011
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Datenschutz Hotel
TYP: MC1
SITUATION: Ein ehemaliger Gast verlangt, dass seine Daten gelöscht werden.
  Seine Rechnung stammt aus dem Vorjahr.
FRAGE: Was gilt?
A) Das Hotel darf die Löschung ablehnen, weil der Gast schon einmal da war.
B) Das Hotel muss nur die E-Mail-Adresse löschen, alle übrigen Daten dürfen
   bleiben.
C) Das Hotel muss alle Daten sofort löschen, auch die Rechnung.
D) Werbedaten löschen, Rechnungsdaten wegen Aufbewahrungsfrist behalten.
LOESUNG: D
ERKLAERUNG: Laut DSGVO Art. 17 besteht ein Recht auf Löschung, außer eine
  gesetzliche Pflicht verlangt die Speicherung. Rechnungen müssen nach
  Abgabenordnung und HGB mehrere Jahre aufbewahrt werden.
QUELLE: DSGVO Art. 6, Art. 17
[/FRAGE]
[FRAGE]
ID: HOTEL-5-012
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Forecast Frühstück
TYP: MC1
SITUATION: Für morgen sind 110 Zimmer belegt, der Doppelbelegungsfaktor
  beträgt 1,5. 20 % der Gäste haben kein Frühstück gebucht.
FRAGE: Mit wie vielen Frühstücksgästen rechnest du?
A) 88
B) 143
C) 165
D) 132
LOESUNG: D
ERKLAERUNG: Laut Hotelkalkulation: 110 x 1,5 = 165 Gäste. 80 % davon
  frühstücken: 165 x 0,8 = 132.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-5-013
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Fixe und variable Kosten
TYP: MC1
SITUATION: Die Belegung sinkt im Januar von 80 % auf 50 %.
FRAGE: Welche Kosten bleiben dabei weitgehend gleich?
A) Wäschekosten pro Zimmer
B) Energie für Warmwasser in belegten Zimmern
C) Gästeartikel wie Seife und Duschgel
D) Pacht, Abschreibungen und Versicherungen
LOESUNG: D
ERKLAERUNG: Laut Betriebswirtschaft fallen Fixkosten unabhängig von der
  Belegung an. Variable Kosten wie Wäsche oder Gästeartikel sinken mit
  weniger verkauften Zimmern. Deshalb ist eine niedrige Belegung für Hotels
  so teuer.
QUELLE: Betriebswirtschaft Hotel
[/FRAGE]
[FRAGE]
ID: HOTEL-5-014
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Nachhaltigkeit Hotel
TYP: MC1
SITUATION: Das Hotel möchte Wasser und Energie sparen, ohne dass die Gäste
  unzufrieden werden.
FRAGE: Welche Maßnahme ist am sinnvollsten?
A) Die Heizung in den Zimmern zentral auf 16 °C begrenzen
B) Zimmer nur noch einmal pro Woche reinigen, ohne die Gäste zu informieren
C) Warmwasser nur zu festen Zeiten am Morgen und Abend anbieten
D) Handtuchwechsel auf Wunsch und Wassersparbrausen
LOESUNG: D
ERKLAERUNG: Laut Nachhaltigkeitsstandards wie GreenSign oder dem EU Ecolabel
  sparen solche Maßnahmen deutlich Ressourcen. Gäste werden transparent
  einbezogen.
QUELLE: Nachhaltigkeit / Zertifizierung
[/FRAGE]
[FRAGE]
ID: HOTEL-5-015
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Liquidität
TYP: MC1
SITUATION: Ein Hotel hat hohe Umsätze, aber Probleme, die Lieferanten
  pünktlich zu zahlen.
FRAGE: Was ist eine mögliche Ursache?
A) Die Belegung ist zu hoch, deshalb steigen die Kosten.
B) Das Hotel hat zu viele Gäste und zu hohe Umsätze.
C) Das Hotel verkauft zu viel Frühstück unter dem Einkaufspreis.
D) Firmenkunden zahlen mit langen Zahlungszielen.
LOESUNG: D
ERKLAERUNG: Laut Betriebswirtschaft bedeutet Umsatz nicht sofort Liquidität.
  Offene Forderungen binden Geld. Hilfe bringen kürzere Zahlungsziele,
  Anzahlungen und ein Mahnwesen.
QUELLE: Betriebswirtschaft
[/FRAGE]
[FRAGE]
ID: HOTEL-5-016
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Revenue MC2
TYP: MC2
SITUATION: Für eine Messe ist das Hotel schon drei Monate vorher zu 90 %
  ausgebucht.
FRAGE: Welche zwei Maßnahmen passen zum Revenue Management? (2 Antworten)
A) Einen Mindestaufenthalt von zwei Nächten festlegen
B) Die Preise senken, um schneller voll zu werden
C) Frühbucherrabatte für die Messetage anbieten
D) Neue Kontingente zu Rabattpreisen vergeben
E) Die Preise für die restlichen Zimmer erhöhen
LOESUNG: A, E
ERKLAERUNG: Laut Revenue Management steigen bei hoher Nachfrage die Preise.
  Mindestaufenthalte sichern auch Umsatz an Randtagen. Rabatte würden
  unnötig Umsatz verschenken.
QUELLE: Revenue Management
[/FRAGE]
[FRAGE]
ID: HOTEL-5-017
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: ADR aus RevPAR
TYP: RECHNEN
SITUATION: RevPAR 91,00 €, Zimmerbelegung 70 %.
FRAGE: Wie hoch ist die ADR?
EINHEIT: €
LOESUNG: 130,00
TOLERANZ: 0,01
TIPP: ADR = RevPAR : Belegung
ERKLAERUNG: Laut Hotelkennzahlen: 91,00 € : 0,70 = 130,00 €.
QUELLE: Hotelkennzahlen
[/FRAGE]
[FRAGE]
ID: HOTEL-5-018
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: Gewinnschwelle Zimmer
TYP: RECHNEN
SITUATION: Fixkosten Logis 52.000 € im Monat, variable Kosten pro
  Zimmernacht 22,00 €, Netto-Zimmerpreis 102,00 €.
FRAGE: Wie viele Zimmernächte müssen verkauft werden, um die Kosten zu
  decken?
EINHEIT: Zimmernächte
LOESUNG: 650
TOLERANZ: 0
TIPP: Gewinnschwelle = Fixkosten : (Preis – variable Kosten)
ERKLAERUNG: Laut Hotelkalkulation: 102,00 € – 22,00 € = 80,00 €
  Deckungsbeitrag; 52.000 € : 80,00 € = 650 Zimmernächte.
QUELLE: Hotelkalkulation
[/FRAGE]
[FRAGE]
ID: HOTEL-5-019
LEVEL: 5
TAGS: HOTEL
BERUFE: HOFA, KHM
BEREICH: HOT
THEMA: MwSt Hotelrechnung
TYP: RECHNEN
SITUATION: Eine Hotelrechnung: Logis 2 x 107,00 € (7 %) und Bar 23,80 € (19
  %), alles brutto.
FRAGE: Wie viel Euro Mehrwertsteuer sind insgesamt enthalten?
EINHEIT: €
LOESUNG: 17,80
TOLERANZ: 0,01
TIPP: MwSt 7 % = Brutto : 107 x 7; MwSt 19 % = Brutto : 119 x 19
ERKLAERUNG: Laut UStG: 214,00 € : 1,07 = 200,00 €, MwSt 14,00 €; 23,80 € :
  1,19 = 20,00 €, MwSt 3,80 €; zusammen 17,80 €.
QUELLE: UStG § 12
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WISO – LEVEL 1   (Wirtschafts- und Sozialkunde (WiSo-Welt))
--------------------------------------------------------------------------------
[FRAGE]
ID: WISO-1-001
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Wer zieht die Sozialversicherungsbeiträge vom Arbeitgeber ein?
A) Das Finanzamt
B) Die Gewerkschaft
C) Die Krankenkasse
D) Die IHK
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die Krankenkasse
  sammelt den Gesamtsozialversicherungsbeitrag und leitet ihn an die anderen
  Träger weiter.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-002
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was bedeutet Friedenspflicht?
A) Während der Laufzeit ist Streik dazu unzulässig.
B) Betriebsräte müssen jeden Konflikt vermeiden.
C) Arbeitgeber müssen Streikende weiterbezahlen.
D) Arbeitnehmer dürfen niemals streiken.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Die
  Friedenspflicht gilt für die Laufzeit des Tarifvertrags.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-003
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Bei welcher Rechtsform haften die Gesellschafter nicht mit ihrem
  Privatvermögen?
A) OHG
B) GmbH
C) GbR
D) Einzelunternehmen
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Bei der
  GmbH haftet nur das Gesellschaftsvermögen.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-004
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welches Ziel gehört zum „magischen Viereck“ der Wirtschaftspolitik?
A) Stabiles Preisniveau
B) Möglichst viele Importe
C) Hohe Staatsverschuldung
D) Möglichst hohe Zinsen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Dazu gehören
  stabiles Preisniveau, hoher Beschäftigungsstand, außenwirtschaftliches
  Gleichgewicht und stetiges Wachstum.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-005
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welches Organ der EU wird direkt von den Bürgerinnen und Bürgern
  gewählt?
A) Europäische Kommission
B) Europäisches Parlament
C) Europäischer Rat
D) Europäische Zentralbank
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Das Europäische
  Parlament wird alle fünf Jahre direkt gewählt; die Kommission wird
  vorgeschlagen und vom Parlament bestätigt.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-006
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Was beschreibt der ökologische Fußabdruck?
A) Ein Gütesiegel für Bio-Lebensmittel
B) Die Zahl der Bäume pro Einwohner einer Stadt
C) Eine Steuer auf Kraftstoffe und Heizöl
D) Die Fläche für den Verbrauch eines Menschen
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG): Je größer
  der Fußabdruck, desto mehr Ressourcen werden verbraucht, als die Erde
  nachbilden kann.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-1-007
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Aufgabe hat die Berufsschule im dualen System?
A) Ausbildungsverträge prüfen und eintragen
B) Die Ausbildungsvergütung an Azubis zahlen
C) Fachtheorie und allgemeinbildende Inhalte vermitteln
D) Die Abschlussprüfung allein abnehmen
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die Eintragung
  übernimmt die IHK, die Vergütung der Betrieb, die Prüfung ein
  Prüfungsausschuss.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-008
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Was ist eine Abmahnung?
A) Eine fristlose Kündigung ohne Vorwarnung
B) Eine Versetzung in eine andere Abteilung
C) Eine Rüge mit Androhung von Folgen
D) Ein Zwischenzeugnis mit schlechter Note
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Sie hat
  Hinweis-, Rüge- und Warnfunktion und geht verhaltensbedingten Kündigungen
  meist voraus.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-009
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Leistung zahlt die Arbeitslosenversicherung?
A) Krankengeld bei Krankheit
B) Pflegegeld für Angehörige
C) Witwen- und Waisenrente
D) Kurzarbeitergeld
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Kurzarbeitergeld
  wird bei vorübergehendem Arbeitsausfall von der Agentur für Arbeit
  gezahlt.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-010
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was ist die Jugend- und Auszubildendenvertretung (JAV)?
A) Ein Ausschuss der IHK
B) Die Vertretung der Jugendlichen und Azubis
C) Die Schülervertretung der Berufsschule
D) Eine Gewerkschaft
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Sie wird in
  Betrieben mit mindestens fünf solcher Beschäftigten gewählt und arbeitet
  mit dem Betriebsrat zusammen.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-011
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Wie lange beträgt die gesetzliche Gewährleistungsfrist beim Kauf
  neuer Waren?
A) 6 Monate
B) 2 Jahre
C) 1 Jahr
D) 5 Jahre
LOESUNG: B
ERKLAERUNG: Laut § 438 BGB: § 438 BGB; Gewährleistung ist nicht mit einer
  freiwilligen Garantie zu verwechseln.
QUELLE: § 438 BGB (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-012
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Was ist ein Kommanditist?
A) Vollhafter einer KG mit Privatvermögen
B) Teilhafter einer KG
C) Mitglied im Aufsichtsrat einer AG
D) Geschäftsführer einer GmbH mit Prokura
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Der
  Komplementär haftet unbeschränkt, der Kommanditist nur bis zur Höhe seiner
  Einlage.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-013
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was versteht man unter Inflation?
A) Wachsende Exporte
B) Sinkende Preise
C) Einen anhaltenden Preisanstieg
D) Steigende Arbeitslosigkeit
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Mit Inflation
  sinkt die Kaufkraft des Geldes.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-014
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Was bedeutet Nachhaltigkeit im Betrieb?
A) Ökologie, Ökonomie und Soziales verbinden
B) Nur Strom sparen
C) Keine Investitionen mehr tätigen
D) Kurzfristig möglichst viel Gewinn erzielen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG): Das Drei-
  Säulen-Modell verbindet Umwelt, Wirtschaft und Soziales.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-015
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Was versteht man unter Liquidität?
A) Die Höhe des Eigenkapitals
B) Die Fähigkeit, pünktlich zu zahlen
C) Den Gewinn eines Geschäftsjahres
D) Den Wert aller Immobilien des Betriebs
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Ein
  Betrieb kann trotz Gewinn zahlungsunfähig werden, wenn ihm flüssige Mittel
  fehlen.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-1-016
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Was regelt das Arbeitsschutzgesetz vor allem?
A) Die Höhe der Mindestlöhne
B) Den Gesundheitsschutz bei der Arbeit
C) Die Kündigungsfristen im Betrieb
D) Das Urlaubs- und Weihnachtsgeld
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Es verpflichtet den Arbeitgeber u. a. zu Gefährdungsbeurteilung und
  Unterweisung.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-017
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Welche Farbe haben Rettungszeichen wie „Notausgang“?
A) Rot
B) Gelb
C) Grün
D) Blau
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Grün = Rettung, Rot = Verbot/Brandschutz, Gelb = Warnung, Blau = Gebot.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-018
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Hannahs Kollegin ist 30 Jahre alt und kinderlos. Was gilt in der
  Pflegeversicherung?
A) Sie zahlt keinen Arbeitnehmeranteil.
B) Sie ist beitragsfrei.
C) Sie zahlt einen Beitragszuschlag für Kinderlose.
D) Der Arbeitgeber zahlt den Beitrag allein.
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Kinderlose ab 23 Jahren zahlen einen Zuschlag, den sie allein tragen.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-019
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Was ist ein Minijob?
A) Eine Beschäftigung mit über 40 Wochenstunden
B) Eine Berufsausbildung
C) Jede Teilzeitstelle
D) Ein Job bis zur Geringfügigkeitsgrenze
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Die
  Geringfügigkeitsgrenze ist an den Mindestlohn gekoppelt und ändert sich
  mit ihm.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-020
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Wie lange darf ein Arbeitsvertrag bei einer Neueinstellung ohne
  sachlichen Grund befristet werden?
A) Gar nicht
B) Unbegrenzt
C) Höchstens drei Monate
D) Bis zu zwei Jahre
LOESUNG: D
ERKLAERUNG: Laut § 14 Abs. 2 TzBfG: § 14 Abs. 2 TzBfG: bis zu zwei Jahre,
  innerhalb dieser Zeit höchstens dreimal verlängerbar.
QUELLE: § 14 Abs. 2 TzBfG (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-021
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Wie lange ist die regelmäßige Amtszeit eines Betriebsrats?
A) 5 Jahre
B) 6 Jahre
C) 4 Jahre
D) 2 Jahre
LOESUNG: C
ERKLAERUNG: Laut § 21 BetrVG: § 21 BetrVG: vier Jahre.
QUELLE: § 21 BetrVG (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-022
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Welcher Vertrag ist ein Werkvertrag?
A) Eine Aushilfe wird stundenweise im Service gegen Lohn beschäftigt.
B) Ein Techniker repariert die Kühlzelle und schuldet die funktionierende
   Anlage.
C) Ein Nachbar leiht sich vom Restaurant kostenlos eine Leiter.
D) Ein Hotel vermietet einem Koch eine Wohnung gegen monatliche Miete.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Beim Werkvertrag wird
  ein Erfolg geschuldet, beim Dienstvertrag nur die Tätigkeit.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-023
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Was ist Prokura?
A) Ein anerkannter Ausbildungsabschluss
B) Eine eingetragene, umfassende Vollmacht
C) Eine Versicherung gegen Haftung
D) Eine besondere Steuerart für Firmen
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG):
  Prokuristen dürfen fast alle Geschäfte vornehmen – ausgenommen z. B.
  Grundstücksverkäufe ohne besondere Befugnis.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-024
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was passiert in der Regel, wenn bei gleichem Angebot die Nachfrage
  steigt?
A) Der Preis sinkt.
B) Der Preis bleibt gleich.
C) Das Angebot verschwindet.
D) Der Preis steigt.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Nach dem
  Marktmodell führt Nachfrageüberhang zu steigenden Preisen.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-025
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was ist eine Aussperrung?
A) Eine fristlose Kündigung aller Streikenden
B) Ein Arbeitskampfmittel der Arbeitgeber
C) Ein Hausverbot für störende Gäste
D) Ein Streik der Gewerkschaft im Betrieb
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Die
  Aussperrung ist die Antwort der Arbeitgeberseite auf einen Streik.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-1-026
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Kann der Betrieb den Auszubildenden Finn nach der Probezeit
  ordentlich kündigen?
A) Ja, wenn die Eltern zustimmen
B) Nein, nur fristlos aus wichtigem Grund
C) Ja, mit vier Wochen Frist ohne Grund
D) Ja, mit zwei Wochen Frist
LOESUNG: B
ERKLAERUNG: Laut § 22 Abs. 2 BBiG: Nach der Probezeit kann der Betrieb nur
  aus wichtigem Grund kündigen (§ 22 Abs. 2 BBiG).
QUELLE: § 22 Abs. 2 BBiG (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-027
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Wann gilt das Kündigungsschutzgesetz?
A) Nur in Betrieben mit gewähltem Betriebsrat
B) Ab dem ersten Arbeitstag in jedem Betrieb
C) Nur für Auszubildende nach der Probezeit
D) Bei mehr als 10 Beschäftigten nach 6 Monaten
LOESUNG: D
ERKLAERUNG: Laut KSchG: §§ 1 und 23 KSchG; dann braucht eine Kündigung einen
  personen-, verhaltens- oder betriebsbedingten Grund.
QUELLE: KSchG (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-028
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Was ist eine Gefährdungsbeurteilung?
A) Eine Beurteilung im Arbeitszeugnis
B) Eine jährliche Brandschutzübung
C) Die Bewertung von Gefahren am Arbeitsplatz
D) Eine Gesundheitsprüfung beim Betriebsarzt
LOESUNG: C
ERKLAERUNG: Laut § 5 ArbSchG: Sie ist Pflicht des Arbeitgebers (§ 5 ArbSchG)
  und Grundlage für Schutzmaßnahmen.
QUELLE: § 5 ArbSchG (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-029
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Welche Steuerklasse haben ledige Arbeitnehmer ohne Kinder?
A) V
B) I
C) III
D) II
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Klasse II
  gilt für Alleinerziehende, III und V für Verheiratete.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-030
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Was bedeutet das Umlageverfahren der Rentenversicherung?
A) Jeder Beschäftigte spart seine eigene Rente auf einem Konto an.
B) Die Beiträge der heutigen Beschäftigten finanzieren die heutigen Renten.
C) Die Arbeitgeber zahlen die Renten ihrer Ehemaligen direkt aus.
D) Der Staat zahlt alle Renten vollständig aus Steuermitteln.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Man spricht auch
  vom Generationenvertrag.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-031
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was regelt ein Manteltarifvertrag?
A) Vereinbarungen zwischen Betriebsrat und Arbeitgeber
B) Nur die Lohnhöhe für ein Jahr
C) Allgemeine Bedingungen wie Urlaub und Fristen
D) Den einzelnen Arbeitsvertrag
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Die
  Entgelthöhe steht im Lohn- bzw. Entgelttarifvertrag.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-032
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Wodurch kommt ein Kaufvertrag zustande?
A) Durch die Bezahlung der Ware
B) Durch die Lieferung der Ware
C) Durch eine Anfrage beim Händler
D) Durch Antrag und Annahme
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Zahlung und Lieferung
  sind Erfüllung, nicht Abschluss des Vertrags.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-033
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Was zeigt die Bilanz eines Unternehmens?
A) Alle Umsätze eines Geschäftstages
B) Die Personalplanung für das Jahr
C) Aktiva und Passiva zum Stichtag
D) Gewinn und Verlust eines Monats
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Beide
  Seiten der Bilanz sind immer gleich groß.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-034
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Phase folgt im Konjunkturzyklus auf den Boom?
A) Erholung
B) Tiefstand
C) Aufschwung
D) Abschwung
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Zyklus: Aufschwung
  – Boom – Abschwung – Tiefstand.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-035
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Was ermöglicht das Programm Erasmus+ Auszubildenden?
A) Geförderte Praktika im EU-Ausland
B) Eine kostenlose Meisterprüfung
C) Steuerfreiheit im Ausland
D) Eine automatisch verkürzte Ausbildung
LOESUNG: A
ERKLAERUNG: Laut § 2 Abs. 3 BBiG: Auslandsaufenthalte können bis zu einem
  Viertel der Ausbildungszeit dauern (§ 2 Abs. 3 BBiG).
QUELLE: § 2 Abs. 3 BBiG (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-036
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Was gibt der effektive Jahreszins eines Kredits an?
A) Die jährlichen Gesamtkosten des Kredits
B) Die aktuelle Inflationsrate im Euroraum
C) Den Leitzins der Europäischen Zentralbank
D) Den Zinssatz für Sparguthaben
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Er enthält neben dem
  Sollzins auch Gebühren und macht Kreditangebote vergleichbar.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-1-037
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Was regelt das Jugendschutzgesetz in der Gastronomie?
A) Die Arbeitszeit jugendlicher Auszubildender
B) Die Höhe der Ausbildungsvergütung unter 18
C) Die Probezeit in der Berufsausbildung
D) Die Abgabe von Alkohol an Jugendliche
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Die Arbeitszeit Jugendlicher regelt dagegen das Jugendarbeitsschutzgesetz.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-038
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Ab welchem Alter dürfen Bier und Wein an Jugendliche ohne Begleitung
  der Eltern abgegeben werden?
A) 18
B) 16
C) 14
D) 21
LOESUNG: B
ERKLAERUNG: Laut § 9 JuSchG: Ab 16; Spirituosen und spirituosenhaltige
  Getränke erst ab 18 (§ 9 JuSchG).
QUELLE: § 9 JuSchG (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-039
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Wie unterscheiden sich Brutto- und Nettoentgelt?
A) Es gibt keinen Unterschied.
B) Brutto ist der Auszahlungsbetrag.
C) Netto ist Brutto plus Zuschläge.
D) Netto ist Brutto minus Abzüge.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Vom Netto
  können noch weitere Beträge wie VL-Sparraten abgehen, bevor überwiesen
  wird.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-040
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Wer ist Träger der gesetzlichen Rentenversicherung?
A) Die Berufsgenossenschaft
B) Die Agentur für Arbeit
C) Die Krankenkasse
D) Die Rentenversicherung
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Sie zahlt
  Alters-, Erwerbsminderungs- und Hinterbliebenenrenten.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-041
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Was ist der gesetzliche Mindestlohn?
A) Die Ausbildungsvergütung
B) Der Lohn während der Probezeit
C) Eine gesetzliche Lohnuntergrenze
D) Der Tariflohn einer Branche
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Er gilt
  für fast alle volljährigen Beschäftigten, nicht aber für Auszubildende.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-042
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was ist eine Betriebsvereinbarung?
A) Ein Vertrag zwischen Gewerkschaft und Arbeitgeberverband
B) Eine Vereinbarung zwischen Betriebsrat und Arbeitgeber
C) Ein Arbeitsvertrag
D) Ein Gesetz
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Sie gilt für
  alle Beschäftigten des Betriebs, z. B. zu Dienstplanregeln.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-043
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Was bedeutet Eigentumsvorbehalt?
A) Der Verkäufer darf die Ware jederzeit zurückkaufen.
B) Die Ware gehört bis zur Zahlung dem Verkäufer.
C) Der Käufer wird sofort Eigentümer.
D) Der Käufer darf die Ware nie weiterverkaufen.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Besitzer ist der
  Käufer sofort, Eigentümer erst nach Zahlung.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-044
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Was kennzeichnet ein Franchise-System?
A) Eine staatliche Förderung für Gründer
B) Ein Steuerverfahren
C) Eine Rechtsform wie die GmbH
D) Man nutzt gegen Gebühr ein fremdes Konzept.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Viele
  Systemgastronomie-Betriebe arbeiten so: Franchisenehmer zahlen Gebühren an
  den Franchisegeber.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-045
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Aufgabe hat die Europäische Zentralbank vorrangig?
A) Steuern festlegen
B) Löhne verhandeln
C) Preisstabilität sichern
D) Arbeitslosengeld zahlen
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Als Ziel gilt eine
  Inflationsrate von 2 % auf mittlere Sicht.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-046
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Welche Maßnahme vermeidet Lebensmittelabfälle?
A) Portionsgrößen anpassen und Reste kreativ verwerten
B) Größere Vorräte bestellen
C) Ware mit erreichtem MHD sofort entsorgen
D) Buffets bis zum Schluss vollständig auffüllen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG): Ware nach
  Ablauf des MHD ist oft noch einwandfrei und muss nur geprüft werden.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-047
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was ist ein Kartell?
A) Eine wettbewerbsbeschränkende Absprache
B) Ein Zusammenschluss von Gewerkschaften
C) Eine Form der GmbH
D) Eine staatliche Behörde
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Preis- und
  Gebietsabsprachen sind grundsätzlich verboten und werden vom
  Bundeskartellamt verfolgt.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-1-048
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Pflichten Azubi MC2
TYP: MC2
SITUATION: Ali beginnt seine Ausbildung zum Koch.
FRAGE: Welche zwei Pflichten hat Ali als Auszubildender? (2 Antworten)
A) Die Berufsschule besuchen
B) Den Ausbildungsnachweis führen
C) Ausbildungsmittel selbst bezahlen
D) Den Ausbildungsplan erstellen
E) Die Vergütung selbst festlegen
LOESUNG: A, B
ERKLAERUNG: Laut BBiG § 13 muss der Auszubildende sich bemühen, die
  Ausbildung zu erreichen: u. a. am Berufsschulunterricht teilnehmen,
  Weisungen befolgen und den Ausbildungsnachweis führen. Ausbildungsmittel
  stellt der Betrieb (§ 14 BBiG).
QUELLE: BBiG § 13
[/FRAGE]
[FRAGE]
ID: WISO-1-049
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung MC2
TYP: MC2
SITUATION: Auf Ninas Lohnabrechnung stehen Abzüge.
FRAGE: Welche zwei Versicherungen gehören zur gesetzlichen
  Sozialversicherung? (2 Antworten)
A) Arbeitslosenversicherung
B) Private Haftpflicht
C) Hausratversicherung
D) Pflegeversicherung
E) Kfz-Versicherung
LOESUNG: A, D
ERKLAERUNG: Laut SGB IV besteht die gesetzliche Sozialversicherung aus
  Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung.
  Hausrat-, Kfz- und Haftpflichtversicherung sind private Versicherungen.
QUELLE: SGB IV
[/FRAGE]
[FRAGE]
ID: WISO-1-050
LEVEL: 1
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Stundenlohn
TYP: RECHNEN
SITUATION: Eine Aushilfe arbeitet im Monat 34 Stunden zu 13,90 €
  (Mindestlohn 2026).
FRAGE: Wie hoch ist ihr Bruttoverdienst?
EINHEIT: €
LOESUNG: 472,60
TOLERANZ: 0,01
TIPP: Verdienst = Stunden x Stundenlohn
ERKLAERUNG: Laut MiLoG und kaufmännischem Rechnen: 34 x 13,90 € = 472,60 €.
QUELLE: Kaufmännisches Rechnen
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WISO – LEVEL 2   (Wirtschafts- und Sozialkunde (WiSo-Welt))
--------------------------------------------------------------------------------
[FRAGE]
ID: WISO-2-001
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welche Eigenschaft ist eine überfachliche Schlüsselqualifikation?
A) Kenntnis der Garmethoden
B) Teamfähigkeit
C) Wissen über Weinanbaugebiete
D) Bedienung der Kassensoftware
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG):
  Schlüsselqualifikationen wie Teamfähigkeit sind berufsübergreifend
  nutzbar, Fachwissen dagegen ist berufsspezifisch.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-2-002
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Welche Angabe muss ein einfaches Zeugnis nicht enthalten?
A) Beurteilung von Leistung und Verhalten
B) Art der ausgeübten Tätigkeit
C) Dauer der Beschäftigung im Betrieb
D) Name und Geburtsdatum der Arbeitnehmerin
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Eine
  Leistungs- und Verhaltensbeurteilung gehört nur in das qualifizierte
  Zeugnis.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-003
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Welche Leistung des Arbeitgebers ist freiwillig?
A) Beitrag zur Unfallversicherung
B) Entgeltfortzahlung im Krankheitsfall
C) Arbeitgeberanteil zur Rentenversicherung
D) Kostenloses Jobticket
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Ein
  Jobticket ist eine freiwillige Sozialleistung. Die übrigen Leistungen sind
  gesetzlich vorgeschrieben.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-004
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Wer kann Tarifverträge abschließen?
A) Betriebsrat und Arbeitgeber gemeinsam
B) Bundestag und Bundesrat per Gesetz
C) IHK und Handwerkskammer gemeinsam
D) Gewerkschaften und Arbeitgeberverbände
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG):
  Tarifvertragsparteien sind Gewerkschaften auf der einen,
  Arbeitgeberverbände oder einzelne Arbeitgeber auf der anderen Seite.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-005
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welche Maßnahme ist eine berufliche Fortbildung?
A) Kochkurs im privaten Urlaub
B) Umschulung eines Kochs zum Pflegefachmann
C) Erstausbildung zur Fachkraft
D) Lehrgang zur Meisterprüfung im Gastgewerbe
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Fortbildung
  baut auf dem erlernten Beruf auf; die Umschulung führt in einen anderen
  Beruf.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-006
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Welches Unternehmensziel ist ein ökonomisches Ziel?
A) Gewinn um 5 % steigern
B) Einwegplastik halbieren
C) Gesundheitskurse für Mitarbeitende anbieten
D) Betriebskita einrichten
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Gewinn ist
  ein ökonomisches Ziel; Plastik reduzieren ist ökologisch, Kita und
  Gesundheitskurse sind soziale Ziele.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-007
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Ben (17) beginnt um 8:00 Uhr zu arbeiten. Wann muss seine erste
  Ruhepause spätestens beginnen?
A) 11:00 Uhr
B) 10:00 Uhr
C) 12:30 Uhr
D) 14:00 Uhr
LOESUNG: C
ERKLAERUNG: Laut § 11 Abs. 2 JArbSchG: Jugendliche dürfen nicht länger als
  4,5 Stunden ohne Pause beschäftigt werden (§ 11 Abs. 2 JArbSchG).
QUELLE: § 11 Abs. 2 JArbSchG (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-2-008
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: In welcher Form muss eine Kündigung erfolgen?
A) Schriftlich mit eigenhändiger Unterschrift
B) Mündlich vor mindestens zwei Zeugen
C) Als Messenger-Nachricht mit Lesebestätigung
D) Per E-Mail mit eingescannter Unterschrift
LOESUNG: A
ERKLAERUNG: Laut § 623 BGB: § 623 BGB verlangt die Schriftform; die
  elektronische Form ist ausgeschlossen.
QUELLE: § 623 BGB (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-009
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Welches Gesetz regelt die Rechte des Betriebsrats?
A) Betriebsverfassungsgesetz
B) Tarifvertragsgesetz
C) Kündigungsschutzgesetz
D) Bürgerliches Gesetzbuch
LOESUNG: A
ERKLAERUNG: Laut BetrVG: Wahl, Aufgaben und Mitbestimmungsrechte des
  Betriebsrats stehen im BetrVG.
QUELLE: BetrVG (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-010
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Was ist der erste Schritt einer Betriebsratswahl?
A) Konstituierende Sitzung des Gremiums
B) Bestellung eines Wahlvorstands
C) Auszählung der Stimmen im Betrieb
D) Wahl des Vorsitzenden durch alle
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Der
  Wahlvorstand organisiert die Wahl: Wählerliste, Wahlausschreiben,
  Kandidaten, Stimmabgabe, Auszählung.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-011
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: In welchem Land ist der Euro gesetzliches Zahlungsmittel (Stand
  2026)?
A) Dänemark
B) Österreich
C) Schweiz
D) Polen
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Österreich
  gehört zum Euroraum; Schweiz, Polen und Dänemark haben eigene Währungen.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-012
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Versicherung gehört nicht zur gesetzlichen Sozialversicherung?
A) Private Haftpflichtversicherung
B) Gesetzliche Unfallversicherung
C) Pflegeversicherung
D) Arbeitslosenversicherung
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die fünf Säulen
  sind Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-013
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Sozialversicherung wird allein vom Arbeitgeber finanziert?
A) Rentenversicherung
B) Pflegeversicherung
C) Unfallversicherung
D) Krankenversicherung
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die Beiträge zur
  Berufsgenossenschaft zahlt ausschließlich der Arbeitgeber.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-014
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Auswirkung hat ein Konjunkturabschwung typischerweise?
A) Die Auftragsbestände wachsen.
B) Die Steuereinnahmen steigen.
C) Die Nachfrage steigt stark.
D) Die Arbeitslosigkeit steigt.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Sinkende Nachfrage
  führt zu weniger Produktion und damit zu Entlassungen.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-015
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was misst das Bruttoinlandsprodukt?
A) Die Zahl aller Erwerbstätigen im Inland
B) Die Summe aller Exporte eines Jahres
C) Den Wert aller im Inland erzeugten Güter
D) Die Höhe der Staatsschulden pro Jahr
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Das BIP ist der
  wichtigste Maßstab für die Wirtschaftsleistung eines Landes.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-016
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Maßnahme gehört zur Sozialpolitik?
A) Erhöhung des Kindergelds
B) Einführung eines Zolls
C) Bau einer Autobahn
D) Senkung des Leitzinses
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Kindergeld
  unterstützt Familien und ist damit eine sozialpolitische Leistung.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-2-017
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Zuordnung von Tätigkeit und Wirtschaftsbereich ist richtig?
A) Fischer – Urproduktion
B) Hotel – Weiterverarbeitung
C) Bäckerei – Dienstleistung
D) Brauerei – Urproduktion
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Urproduktion
  gewinnt Rohstoffe (Landwirtschaft, Fischerei). Bäckerei und Brauerei
  verarbeiten weiter, Hotels erbringen Dienstleistungen.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-018
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Was gilt für das Elterngeld?
A) Seine Höhe richtet sich nach dem Nettoeinkommen vor der Geburt.
B) Es wird vom Arbeitgeber gezahlt und von der Kasse erstattet.
C) Alle Eltern erhalten einen festen Betrag von 800 € im Monat.
D) Nur Mütter haben in den ersten 12 Monaten Anspruch darauf.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Elterngeld ersetzt einen Teil des wegfallenden Nettoeinkommens; beide
  Elternteile können es beziehen.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-019
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Innerhalb welcher Frist muss der Arbeitgeber einen meldepflichtigen
  Arbeitsunfall anzeigen?
A) Eine Woche
B) Drei Tage
C) Ein Monat
D) Zwei Wochen
LOESUNG: B
ERKLAERUNG: Laut § 193 SGB VII: Die Unfallanzeige ist binnen drei Tagen nach
  Kenntnis zu erstatten (§ 193 SGB VII).
QUELLE: § 193 SGB VII (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-020
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Welche Maßnahme schützt die Umwelt am wirksamsten?
A) Grillaktionen mit Einweggrills im Park
B) Täglich neue Papiertischdecken statt Stoff
C) Mehrwegbecher für Kaffee zum Mitnehmen
D) Butter und Marmelade in Portionspackungen
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG): Mehrweg
  vermeidet Abfall; die anderen Maßnahmen erzeugen zusätzlichen Müll.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz
  ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-021
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was ist ein Bedürfnis?
A) Das Gefühl eines Mangels mit dem Wunsch, ihn zu beseitigen
B) Ein knappes Gut, das einen Preis hat
C) Ein freies Gut, das im Überfluss vorhanden ist
D) Die mit Kaufkraft verbundene Nachfrage am Markt
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Aus Bedürfnissen
  werden mit Kaufkraft Bedarf und mit Kaufabsicht Nachfrage.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-022
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche staatliche Maßnahme zählt zur Sozialpolitik?
A) Ausbau des Glasfasernetzes auf dem Land
B) Senkung der Steuer für Unternehmen
C) Wohngeld für Haushalte mit geringem Einkommen
D) Förderung der Exporte ins Ausland
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Wohngeld sichert
  angemessenes Wohnen für Geringverdienende.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-2-023
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Wer entscheidet, ob das Hotel in einem neuen Beruf ausbilden darf?
A) Die Gewerkschaft NGG
B) Die zuständige Stelle (IHK)
C) Die Berufsschule vor Ort
D) Das Gesundheitsamt der Stadt
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die zuständige
  Stelle prüft die Eignung von Betrieb und Ausbilder.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-2-024
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: In welchem Mittelmeerland ist der Euro kein gesetzliches
  Zahlungsmittel (Stand 2026)?
A) Türkei
B) Griechenland
C) Malta
D) Kroatien
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): In der Türkei
  gilt die Türkische Lira; Kroatien führte den Euro 2023 ein.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-2-025
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Welcher Aspekt spielt bei der Standortwahl für ein Bistro keine
  Rolle?
A) Mietpreis
B) Konkurrenz in der Nähe
C) Passantenfrequenz
D) Geburtsort der Gründerin
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG):
  Standortfaktoren sind wirtschaftlich relevant – persönliche Herkunft
  gehört nicht dazu.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-2-026
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Welche Pflicht hat Paul als Käufer?
A) Die mangelfreie Lieferung sicherstellen
B) Die Ware versichern
C) Den Kaufpreis zahlen und die Ware abnehmen
D) Das Eigentum verschaffen
LOESUNG: C
ERKLAERUNG: Laut § 433 Abs. 2 BGB: § 433 Abs. 2 BGB.
QUELLE: § 433 Abs. 2 BGB (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-2-027
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Wie heißt die Ausbildung an den Lernorten Betrieb und Berufsschule?
A) Duale Berufsausbildung
B) Berufsgrundbildungsjahr
C) Überbetriebliche Ausbildung
D) Lernfeldausbildung
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): „Dual“ bezeichnet
  die zwei Lernorte.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-028
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Wo findet Sophie die genaue Kündigungsfrist für Auszubildende?
A) Im Arbeitszeitgesetz
B) Im Ausbildungsrahmenplan
C) Im Berufsbildungsgesetz
D) Im Jugendarbeitsschutzgesetz
LOESUNG: C
ERKLAERUNG: Laut § 22 BBiG: § 22 BBiG: nach der Probezeit vier Wochen Frist
  bei Berufsaufgabe oder -wechsel.
QUELLE: § 22 BBiG (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-029
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Wobei hat der Betriebsrat ein echtes Mitbestimmungsrecht?
A) Preise auf der Speisekarte
B) Auswahl der Lieferanten im Einkauf
C) Verwendung des Jahresgewinns
D) Beginn und Ende der täglichen Arbeitszeit
LOESUNG: D
ERKLAERUNG: Laut § 87 BetrVG: Soziale Angelegenheiten wie Arbeitszeitlage
  unterliegen der Mitbestimmung (§ 87 BetrVG), wirtschaftliche
  Entscheidungen nicht.
QUELLE: § 87 BetrVG (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-030
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Ab welchem Alter ist man voll geschäftsfähig?
A) 16
B) 7
C) 18
D) 14
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Mit der
  Volljährigkeit (18) tritt volle Geschäftsfähigkeit ein.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-031
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Sie bestellen online eine Espressomaschine und möchten widerrufen.
  Welche Frist gilt ab Lieferung?
A) 2 Jahre
B) 14 Tage
C) 30 Tage
D) 7 Tage
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): 14 Tage; zwei Jahre
  ist die Gewährleistungsfrist.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-032
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Das Mahlwerk ist bei Lieferung defekt. Welches Recht haben Sie
  vorrangig?
A) Minderung
B) Schadensersatz statt der Leistung
C) Nacherfüllung
D) Rücktritt
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Der Käufer wählt
  zwischen Reparatur und Ersatzlieferung; andere Rechte erst danach.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-033
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Womit wird das Wirtschaftswachstum gemessen?
A) Mit dem Leitzins
B) Mit dem realen BIP-Wachstum
C) Mit der Arbeitslosenquote
D) Mit der Inflationsrate
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Das reale BIP ist
  um Preissteigerungen bereinigt.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-034
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welcher Indikator ist ein Frühindikator der Konjunktur?
A) Steuereinnahmen des Vorjahres
B) Zahl der Insolvenzen im Vorjahr
C) Auftragseingänge in der Industrie
D) Arbeitslosenquote
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Auftragseingänge
  zeigen die künftige Produktion an; die Arbeitslosenquote reagiert dagegen
  verzögert (Spätindikator).
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-2-035
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Marie Vogt macht eine Ausbildung in der Brauereigaststätte Zum
  Hopfen GmbH.
FRAGE: Wer trägt die Gebühren für Maries Abschlussprüfung?
A) Der Ausbildungsbetrieb
B) Marie selbst
C) Die Berufsschule
D) Die Agentur für Arbeit
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Prüfungsgebühren
  gehören zu den Kosten der Ausbildung und werden vom Ausbildenden getragen.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-2-036
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Die Auszubildende Marie besteht Teil 2 der Abschlussprüfung am 18.
  Juni; ihr Vertrag läuft bis 31. Juli. Wann endet ihre Ausbildung?
A) Am 31. Juli
B) Am 1. August
C) Wenn das Zeugnis per Post ankommt
D) Mit Bekanntgabe des Prüfungsergebnisses
LOESUNG: D
ERKLAERUNG: Laut § 21 Abs. 2 BBiG: § 21 Abs. 2 BBiG: Bei Bestehen vor Ablauf
  endet das Ausbildungsverhältnis mit der Bekanntgabe des Ergebnisses.
QUELLE: § 21 Abs. 2 BBiG (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-2-037
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Bis wie viel Uhr darf ein 17-jähriger Auszubildender in einer
  Gaststätte höchstens beschäftigt werden?
A) 23:00 Uhr
B) 24:00 Uhr
C) 22:00 Uhr
D) 20:00 Uhr
LOESUNG: C
ERKLAERUNG: Laut § 14 Abs. 2 JArbSchG: Über 16-Jährige dürfen im
  Gaststättengewerbe bis 22 Uhr arbeiten (§ 14 Abs. 2 JArbSchG).
QUELLE: § 14 Abs. 2 JArbSchG (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-2-038
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Wie viele Stunden pro Woche dürfen Jugendliche höchstens arbeiten?
A) 45
B) 48
C) 35
D) 40
LOESUNG: D
ERKLAERUNG: Laut § 8 JArbSchG: Höchstens 8 Stunden am Tag und 40 Stunden in
  der Woche (§ 8 JArbSchG).
QUELLE: § 8 JArbSchG (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-2-039
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Wie viele Werktage Urlaub stehen Erwachsenen nach dem
  Bundesurlaubsgesetz mindestens zu?
A) 24
B) 20
C) 30
D) 26
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): 24
  Werktage (Montag bis Samstag) – das entspricht 20 Arbeitstagen bei einer
  5-Tage-Woche.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-2-040
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Kemal Aydın beginnt seine Ausbildung im Café Sonnenseite.
FRAGE: Wie kann das Ausbildungsverhältnis in der Probezeit gekündigt werden?
A) Jederzeit ohne Einhaltung einer Frist
B) Nur aus wichtigem Grund fristlos
C) Nur schriftlich mit vier Wochen Frist
D) Nur mit Zustimmung der IHK
LOESUNG: A
ERKLAERUNG: Laut § 22 Abs. 1 BBiG: § 22 Abs. 1 BBiG; die Kündigung muss aber
  schriftlich erfolgen.
QUELLE: § 22 Abs. 1 BBiG (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-2-041
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Bis zu welcher Dauer darf die tägliche Arbeitszeit Erwachsener nach
  dem Arbeitszeitgesetz verlängert werden?
A) Auf 10 Stunden ohne Ausgleichszeitraum
B) Gar nicht, 8 Stunden gelten ohne Ausnahme
C) Auf 12 Stunden ohne jeden Ausgleich
D) Auf 10 Stunden mit Ausgleich auf 8 im Schnitt
LOESUNG: D
ERKLAERUNG: Laut § 3 ArbZG: § 3 ArbZG: Ausgleich innerhalb von sechs
  Kalendermonaten oder 24 Wochen.
QUELLE: § 3 ArbZG (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-2-042
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Ein Erwachsener arbeitet 9,5 Stunden. Wie lange müssen seine Pausen
  mindestens sein?
A) 15 Minuten
B) 60 Minuten
C) 45 Minuten
D) 30 Minuten
LOESUNG: C
ERKLAERUNG: Laut § 4 ArbZG: Mehr als 9 Stunden: 45 Minuten; mehr als 6
  Stunden: 30 Minuten (§ 4 ArbZG).
QUELLE: § 4 ArbZG (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-2-043
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Hannah Wolf wird im Seehotel Möwe zur Köchin ausgebildet.
FRAGE: Was regelt der Ausbildungsrahmenplan?
A) Die Zahl der Urlaubstage pro Jahr
B) Die Höhe der Ausbildungsvergütung
C) Die Gliederung der betrieblichen Inhalte
D) Die Fächer und Stunden der Berufsschule
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Auf seiner
  Grundlage erstellt der Betrieb den individuellen Ausbildungsplan.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-2-044
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Die Auszubildende Hannah besteht die Abschlussprüfung nicht. Was
  gilt?
A) Auf Verlangen verlängert sie sich bis zur Wiederholung.
B) Sie muss die Ausbildung komplett neu beginnen.
C) Die Ausbildung endet ohne Wiederholungsmöglichkeit.
D) Sie erhält den Abschluss trotzdem.
LOESUNG: A
ERKLAERUNG: Laut § 21 Abs. 3 BBiG: § 21 Abs. 3 BBiG; die Prüfung kann
  zweimal wiederholt werden.
QUELLE: § 21 Abs. 3 BBiG (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-2-045
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Finn Schuster ist Auszubildender in der Eventlocation Alte Mühle
  GmbH.
FRAGE: Wer überwacht die Durchführung der Berufsausbildung?
A) Die Berufsschule vor Ort
B) Die zuständige Stelle (z. B. IHK)
C) Das Gewerbeaufsichtsamt
D) Der Arbeitgeberverband DEHOGA
LOESUNG: B
ERKLAERUNG: Laut § 76 BBiG: § 76 BBiG: Die zuständige Stelle berät und
  überwacht.
QUELLE: § 76 BBiG (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-2-046
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Ayla Demir beginnt ihre Ausbildung im Restaurant Grünspan.
FRAGE: Welche Aussage zur Ausbildungsvergütung stimmt?
A) Sie wird erst nach Ende der Probezeit gezahlt.
B) Sie ist in allen Ausbildungsberufen gleich hoch.
C) Sie muss jedes Ausbildungsjahr steigen.
D) Sie ist freiwillig und wird vom Betrieb festgelegt.
LOESUNG: C
ERKLAERUNG: Laut § 17 BBiG: § 17 BBiG; die gesetzliche Mindestvergütung darf
  nicht unterschritten werden.
QUELLE: § 17 BBiG (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-2-047
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: An wie vielen Tagen pro Woche dürfen Jugendliche höchstens
  beschäftigt werden?
A) 7
B) 6
C) 4
D) 5
LOESUNG: D
ERKLAERUNG: Laut § 15 JArbSchG: Fünf-Tage-Woche (§ 15 JArbSchG).
QUELLE: § 15 JArbSchG (Prüfungssatz tp-5)
[/FRAGE]
[FRAGE]
ID: WISO-2-048
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Jugendarbeitsschutz MC2
TYP: MC2
SITUATION: Tim (17) ist Auszubildender im Restaurant.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Im Gastgewerbe darf er bis 22 Uhr arbeiten.
B) Für ihn gilt nur das Arbeitszeitgesetz.
C) Er darf bis Mitternacht arbeiten.
D) Er darf höchstens 8 Stunden täglich arbeiten.
E) Er darf 10 Stunden täglich arbeiten.
LOESUNG: A, D
ERKLAERUNG: Laut JArbSchG § 8 dürfen Jugendliche höchstens 8 Stunden täglich
  (bis 8,5 Stunden mit Ausgleich) arbeiten. Nach § 14 dürfen über 16-Jährige
  im Gaststättengewerbe bis 22 Uhr beschäftigt werden.
QUELLE: JArbSchG §§ 8, 14
[/FRAGE]
[FRAGE]
ID: WISO-2-049
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Kaufvertrag MC2
TYP: MC2
SITUATION: Ein Restaurant kauft eine neue Kaffeemaschine.
FRAGE: Welche zwei Pflichten hat der Käufer? (2 Antworten)
A) Die Ware versichern
B) Die Ware abnehmen
C) Die Ware mangelfrei liefern
D) Das Eigentum verschaffen
E) Den Kaufpreis zahlen
LOESUNG: B, E
ERKLAERUNG: Laut BGB § 433 Abs. 2 muss der Käufer den Kaufpreis zahlen und
  die Ware abnehmen. Der Verkäufer muss die Ware mangelfrei übergeben und
  das Eigentum verschaffen (Abs. 1).
QUELLE: BGB § 433
[/FRAGE]
[FRAGE]
ID: WISO-2-050
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Nettoentgelt
TYP: RECHNEN
SITUATION: Bruttoentgelt 2.300,00 €. Lohnsteuer 165,40 €, Sozialversicherung
  Arbeitnehmeranteil 482,08 €.
FRAGE: Wie hoch ist das Nettoentgelt?
EINHEIT: €
LOESUNG: 1.652,52
TOLERANZ: 0,01
TIPP: Netto = Brutto – Steuern – Sozialversicherungsanteile
ERKLAERUNG: Laut Entgeltabrechnung: 2.300,00 € – 165,40 € – 482,08 € =
  1.652,52 €.
QUELLE: Entgeltabrechnung
[/FRAGE]
[FRAGE]
ID: WISO-2-051
LEVEL: 2
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Urlaub Jugendlicher
TYP: RECHNEN
SITUATION: Mia ist zu Beginn des Kalenderjahres 16 Jahre alt. Laut JArbSchG
  stehen ihr 27 Werktage Urlaub zu.
FRAGE: Wie viele Arbeitstage sind das bei einer 5-Tage-Woche (Werktage x 5 :
  6, aufrunden)?
EINHEIT: Arbeitstage
LOESUNG: 23
TOLERANZ: 0
TIPP: Arbeitstage = Werktage x 5 : 6, angefangene Tage aufrunden
ERKLAERUNG: Laut JArbSchG § 19: 27 x 5 : 6 = 22,5, aufgerundet 23
  Arbeitstage.
QUELLE: JArbSchG § 19
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WISO – LEVEL 3   (Wirtschafts- und Sozialkunde (WiSo-Welt))
--------------------------------------------------------------------------------
[FRAGE]
ID: WISO-3-001
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Der Betrieb will wegen hoher Energiepreise auf erneuerbare Energie
  setzen. Welche Quelle ist erneuerbar?
A) Solarenergie
B) Steinkohle
C) Erdgas
D) Heizöl
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG):
  Sonnenenergie steht dauerhaft zur Verfügung. Gas, Öl und Kohle sind
  fossile, endliche Energieträger.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-002
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Welche Pflicht übernimmt eine Arbeitnehmerin mit dem Arbeitsvertrag?
A) Pflicht zur pünktlichen Entgeltzahlung
B) Verschwiegenheit über Betriebsgeheimnisse
C) Pflicht zur Erteilung eines Zeugnisses
D) Fürsorgepflicht für die Gesundheit
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG):
  Arbeitnehmer schulden Arbeitsleistung, Treue und Verschwiegenheit.
  Fürsorge, Entgelt und Zeugnis sind Pflichten des Arbeitgebers.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-003
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
SITUATION: Sie bestellen privat in einem Onlineshop sechs Weingläser.
FRAGE: Wie lange ist die gesetzliche Widerrufsfrist?
A) 10 Tage
B) 30 Tage
C) 7 Tage
D) 14 Tage
LOESUNG: D
ERKLAERUNG: Laut § 355 BGB: Bei Fernabsatzverträgen gilt eine Widerrufsfrist
  von 14 Tagen ab Erhalt der Ware (§ 355 BGB).
QUELLE: § 355 BGB (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-004
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Welche Pflicht übernimmt der Verkäufer mit dem Kaufvertrag?
A) Die Ware rechtzeitig abnehmen und prüfen
B) Die Ware mangelfrei übergeben
C) Die Ware auf eigene Kosten versichern lassen
D) Den Kaufpreis pünktlich zum Termin zahlen
LOESUNG: B
ERKLAERUNG: Laut § 433 BGB: § 433 BGB: Der Verkäufer muss übergeben und
  übereignen, der Käufer zahlen und abnehmen.
QUELLE: § 433 BGB (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-005
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welcher Standortvorteil spricht für Deutschland als
  Industriestandort?
A) Sehr niedrige Lohn- und Lohnnebenkosten
B) Kaum Umweltauflagen und wenig Bürokratie
C) Gut ausgebildete Fachkräfte und gute Infrastruktur
D) Die niedrigsten Energiepreise in ganz Europa
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Qualifikation,
  Infrastruktur und Rechtssicherheit gelten als Stärken, Lohn- und
  Energiekosten eher als Nachteile.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-006
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Zu welcher betrieblichen Grundfunktion gehört das Gestalten eines
  Werbeflyers für das Mittagsmenü?
A) Absatz (Marketing)
B) Verwaltung
C) Beschaffung
D) Leistungserstellung
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Werbung
  dient dem Verkauf der Leistungen und gehört damit zum Absatz.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-3-007
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Wie heißt das Recht der Tarifpartner, Tarifverträge ohne staatliche
  Einmischung auszuhandeln?
A) Friedenspflicht
B) Allgemeinverbindlichkeit
C) Tarifautonomie
D) Koalitionsverbot
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Die
  Tarifautonomie ist durch die Koalitionsfreiheit in Art. 9 Abs. 3
  Grundgesetz geschützt.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-008
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Leistung ist eine gesetzliche Sozialleistung des Arbeitgebers?
A) Arbeitgeberanteil zur Sozialversicherung
B) Betriebsausflug einmal im Jahr
C) Essenszuschuss in der Kantine
D) Zuschuss zum Fitnessstudio
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die
  Arbeitgeberanteile zur Sozialversicherung sind gesetzlich vorgeschrieben,
  die anderen Leistungen freiwillig.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-009
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Ein Mitarbeiter streitet mit seinem Arbeitgeber über nicht bezahlte
  Überstunden. Welches Gericht ist zuständig?
A) Finanzgericht
B) Amtsgericht
C) Arbeitsgericht
D) Sozialgericht
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG):
  Streitigkeiten aus dem Arbeitsverhältnis gehören vor das Arbeitsgericht.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-010
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Worum geht es typischerweise in einem Mitarbeiter-Feedbackgespräch?
A) Um private Urlaubspläne im Sommer
B) Um die Verteilung des Gewinns
C) Um Leistung, Entwicklung und Ziele
D) Um die Gehälter der Kollegen
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Im
  Feedbackgespräch werden Leistung bewertet, Entwicklungsmöglichkeiten
  besprochen und Ziele vereinbart.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-011
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Was ist der wichtigste Zweck eines privaten Haushaltsplans?
A) Steuern sparen und die Steuererklärung vereinfachen
B) Überblick über Einnahmen und Ausgaben
C) Eine gesetzliche Pflicht für alle Haushalte erfüllen
D) Die Kreditwürdigkeit bei der Schufa automatisch steigern
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Wer Einnahmen und
  Ausgaben kennt, kann planen und Schulden vermeiden.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-012
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Ein Arbeitsvertrag beginnt am 15.03.2026 mit sechs Monaten Probezeit.
  Mit Ablauf welchen Tages endet die Probezeit?
A) 14.09.2026
B) 31.08.2026
C) 30.09.2026
D) 15.09.2026
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Sechs
  Monate ab dem 15.03. enden mit Ablauf des 14.09.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-013
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Welchen Vorteil hat eine schriftliche Auftragsbestätigung?
A) Sie verlängert die Gewährleistung auf drei Jahre.
B) Sie ersetzt die Rechnung für die Buchhaltung.
C) Sie macht den Vertrag 14 Tage lang widerrufbar.
D) Sie dient als Beweis für den vereinbarten Vertragsinhalt.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Mündliche Verträge
  sind gültig, aber schwer beweisbar – die schriftliche Bestätigung schafft
  Klarheit.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-3-014
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Wo sind die konkreten Prüfungsanforderungen eines Ausbildungsberufs
  festgelegt?
A) In der Gewerbeordnung (GewO)
B) In der Ausbildungsordnung des Berufs
C) Im Betriebsverfassungsgesetz
D) Im Tarifvertrag der Branche
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die
  Ausbildungsordnung (Verordnung) legt Berufsbild, Ausbildungsrahmenplan und
  Prüfungsanforderungen fest.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-015
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Ein Bewerber mit Abitur möchte die Ausbildungszeit verkürzen. Wer
  entscheidet auf Antrag?
A) Die zuständige Stelle, z. B. die IHK
B) Der Betriebsrat des Ausbildungsbetriebs
C) Die Berufsschule nach den Noten
D) Die Agentur für Arbeit (Berufsberatung)
LOESUNG: A
ERKLAERUNG: Laut § 8 BBiG: Über Verkürzungen entscheidet die zuständige
  Stelle auf gemeinsamen Antrag (§ 8 BBiG).
QUELLE: § 8 BBiG (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-016
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Die Regierung will per Gesetz eine Nullrunde bei den Löhnen anordnen.
  Wogegen verstößt das?
A) Gegen das Kartellrecht
B) Gegen die Tarifautonomie
C) Gegen das AGG
D) Gegen die Friedenspflicht
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Lohnfindung
  ist Sache der Tarifpartner; staatliche Eingriffe verletzen die
  grundgesetzlich geschützte Tarifautonomie.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-017
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Ein Koch lässt sich wegen einer Mehlallergie zum Hotelkaufmann
  ausbilden. Wie heißt das?
A) Fortbildung
B) Anpassungsqualifizierung
C) Umschulung
D) Aufstiegsfortbildung
LOESUNG: C
ERKLAERUNG: Laut § 1 Abs. 5 BBiG: Die Umschulung befähigt zu einer anderen
  beruflichen Tätigkeit (§ 1 Abs. 5 BBiG).
QUELLE: § 1 Abs. 5 BBiG (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-018
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Was bedeutet lebenslanges Lernen im Berufsleben?
A) Wissen und Fähigkeiten laufend an Veränderungen anpassen
B) Ausschließlich anerkannte Online-Kurse besuchen
C) Nach der Ausbildung nur noch im Betrieb lernen
D) Mit jeder Fortbildung automatisch mehr verdienen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Technik,
  Gästewünsche und Vorschriften ändern sich – wer weiterlernt, bleibt
  beschäftigungsfähig.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-019
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welchen Vorteil bietet der Europass?
A) Er macht Qualifikationen EU-weit verständlich.
B) Er garantiert einen Arbeitsplatz im EU-Ausland.
C) Er ersetzt in der EU den Personalausweis.
D) Er befreit bei Arbeit im Ausland von Steuern.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Mit Lebenslauf,
  Mobilitätsnachweis und Zeugniserläuterung macht der Europass Abschlüsse
  vergleichbar.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-020
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Die gelieferte Torte ist verdorben. Welches Recht hat das Restaurant
  zuerst?
A) Nacherfüllung durch Lieferung einer einwandfreien Torte
B) In jedem Fall Rücktritt ohne Fristsetzung
C) Sofortigen Schadensersatz für den Umsatzausfall
D) Eine Strafanzeige gegen die Konditorei
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Vorrangig ist die
  Nacherfüllung; weitere Rechte bestehen, wenn sie scheitert oder unzumutbar
  ist.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-3-021
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Womit verstoßen Sie gegen Ihre Pflichten als Arbeitnehmer?
A) Sie geben Gästedaten privat an Bekannte weiter.
B) Sie besuchen als Auszubildende die Berufsschule.
C) Sie nehmen genehmigten Urlaub.
D) Sie melden eine Erkrankung sofort.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Die
  Weitergabe betrieblicher Daten verletzt Verschwiegenheits- und
  Datenschutzpflichten.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-022
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Was darf die Gewerbeaufsicht in Ihrem Betrieb kontrollieren?
A) Die Höhe der Gewinne
B) Die Rechtschreibung der Speisekarte
C) Das Privatleben der Beschäftigten
D) Die Einhaltung des Arbeitsschutzes
LOESUNG: D
ERKLAERUNG: Laut ArbZG: Die Gewerbeaufsicht überwacht staatliche
  Arbeitsschutzvorschriften wie ArbZG, JArbSchG und MuSchG.
QUELLE: ArbZG (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-023
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Welche Anforderung in einer Stellenanzeige verstößt gegen das AGG?
A) „Ausbildung als Koch/Köchin erforderlich“
B) „Bewerber nicht älter als 30 Jahre“
C) „Bereitschaft zur Wochenendarbeit“
D) „Englischkenntnisse von Vorteil“
LOESUNG: B
ERKLAERUNG: Laut AGG: Eine Altersgrenze ohne sachlichen Grund benachteiligt
  wegen des Alters.
QUELLE: AGG (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-024
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: An wen muss ein Arbeitsunfall mit mehr als drei Tagen
  Arbeitsunfähigkeit gemeldet werden?
A) An die Berufsgenossenschaft
B) An das Gewerbeaufsichtsamt
C) An die zuständige IHK
D) An die Krankenkasse
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Zuständig ist
  der Träger der gesetzlichen Unfallversicherung.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-025
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Eine Mitarbeiterin will gegen die Ablehnung einer Unfallrente klagen.
  Welches Gericht ist zuständig?
A) Amtsgericht
B) Sozialgericht
C) Verwaltungsgericht
D) Arbeitsgericht
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Streitigkeiten
  mit Sozialversicherungsträgern entscheidet das Sozialgericht.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-026
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Wer genießt besonderen gesetzlichen Kündigungsschutz?
A) Ein Mitglied des Betriebsrats
B) Ein Mitarbeiter kurz vor Ende seiner Befristung
C) Ein Mitarbeiter in der Probezeit
D) Eine Aushilfe ohne besondere Merkmale
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG):
  Betriebsratsmitglieder, Schwangere, Schwerbehinderte und Beschäftigte in
  Elternzeit sind besonders geschützt.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-027
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: In welcher Gruppe sind alle Länder Mitglied der EU (Stand 2026)?
A) Island, Irland, Malta, Zypern
B) Norwegen, Schweden, Dänemark, Finnland
C) Schweiz, Österreich, Italien, Frankreich
D) Portugal, Irland, Slowenien, Finnland
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Norwegen, die
  Schweiz und Island gehören nicht zur EU.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-028
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Eine Mitarbeiterin pflegt zu Hause ihren Vater. Wo wird Pflegegeld
  beantragt?
A) Beim Arbeitgeber
B) Bei der Rentenversicherung
C) Bei der Berufsgenossenschaft
D) Bei der Pflegekasse
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die Pflegekasse
  – angesiedelt bei der Krankenkasse – zahlt Pflegegeld bei häuslicher
  Pflege.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-029
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Mit welcher Maßnahme kann der Staat die Wirtschaft ankurbeln?
A) Mehr öffentliche Investitionen
B) Staatsausgaben stark kürzen
C) Steuern deutlich erhöhen
D) Abgaben für Unternehmen erhöhen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Staatliche
  Investitionen schaffen Nachfrage und Aufträge (antizyklische
  Fiskalpolitik).
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-3-030
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Vereinbarung im Ausbildungsvertrag wäre unzulässig?
A) Jonas zahlt bei vorzeitigem Abbruch 500 € Schadenspauschale.
B) Jonas führt einen schriftlichen Ausbildungsnachweis.
C) Die Vergütung wird monatlich im Nachhinein gezahlt.
D) Die Probezeit beträgt drei Monate ab Beginn.
LOESUNG: A
ERKLAERUNG: Laut § 12 BBiG: Pauschalierte Schadensersatzansprüche sind nach
  § 12 BBiG nichtig.
QUELLE: § 12 BBiG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-031
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Warum muss der Ausbildungsnachweis lückenlos geführt werden?
A) Er ersetzt bei Bestehen das Abschlusszeugnis.
B) Er ist Voraussetzung für die Zulassung zur Abschlussprüfung.
C) Mit ihm wird die Ausbildungsvergütung berechnet.
D) Er wird jedes Jahr an die Krankenkasse geschickt.
LOESUNG: B
ERKLAERUNG: Laut § 43 BBiG: Ohne geführten Ausbildungsnachweis keine
  Zulassung (§ 43 BBiG).
QUELLE: § 43 BBiG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-032
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Was muss der Arbeitgeber nach dem Nachweisgesetz schriftlich
  festhalten?
A) Die Religionszugehörigkeit der Arbeitnehmerin
B) Zusammensetzung und Höhe des Arbeitsentgelts
C) Die Namen und Aufgaben der direkten Kollegen
D) Die Hobbys und Freizeitinteressen der Arbeitnehmerin
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG):
  Wesentliche Vertragsbedingungen wie Entgelt, Arbeitszeit, Urlaub und
  Kündigungsfristen sind schriftlich niederzulegen.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-033
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Wie lange dauert die Mutterschutzfrist bei einer normalen
  Einzelgeburt?
A) 6 Wochen vor und 8 Wochen nach der Geburt
B) 4 Wochen vor und 4 Wochen nach der Geburt
C) 12 Wochen nach der Geburt
D) 8 Wochen vor und 6 Wochen nach der Geburt
LOESUNG: A
ERKLAERUNG: Laut § 3 MuSchG: § 3 MuSchG; bei Früh- und Mehrlingsgeburten
  verlängert sich die Frist nach der Geburt auf 12 Wochen.
QUELLE: § 3 MuSchG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-034
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Zuordnung von Leistung und Versicherung ist richtig?
A) Erwerbsminderungsrente – Arbeitslosenversicherung
B) Kurzarbeitergeld – Rentenversicherung
C) Krankengeld – Krankenversicherung
D) Pflegegeld – Unfallversicherung
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Kurzarbeitergeld
  zahlt die Arbeitslosenversicherung, Pflegegeld die Pflegeversicherung, die
  Erwerbsminderungsrente die Rentenversicherung.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-035
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Renten werden heute länger bezogen als früher. Welche Folge hat das?
A) Die Ausgaben der Rentenversicherung steigen.
B) Die Beiträge sinken automatisch.
C) Die Rentenversicherung erzielt Überschüsse.
D) Die Zahl der Beitragszahler steigt.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Längere
  Bezugsdauer bedeutet höhere Gesamtausgaben pro Rentner.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-036
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welches Ziel verfolgt das Hotel mit einer betrieblichen
  Altersvorsorge?
A) Die Probezeit neuer Mitarbeitender verlängern
B) Die Sozialabgaben des Hotels auf null senken
C) Die gesetzliche Rente vollständig ersetzen
D) Mitarbeitende langfristig an den Betrieb binden
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Betriebsrenten
  machen den Arbeitgeber attraktiv und fördern die Bindung.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-037
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Servicekraft Lea tritt einer Gewerkschaft bei. Welche Aufgabe haben
  Gewerkschaften?
A) Tarifverträge mit Arbeitgebern aushandeln
B) Unfallrenten an Mitglieder zahlen
C) Abschlussprüfungen der IHK abnehmen
D) Gesetze für das Gastgewerbe erlassen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Gewerkschaften
  vertreten die Interessen ihrer Mitglieder, vor allem in
  Tarifverhandlungen.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-038
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Welche Aufgabe hat ein Datenschutzbeauftragter?
A) Gästedaten an Werbepartner verkaufen
B) Personal einstellen
C) Die Buchhaltung führen
D) Den Datenschutz überwachen und schulen
LOESUNG: D
ERKLAERUNG: Laut DSGVO: Er berät, schult und überwacht die Einhaltung der
  DSGVO (Art. 39 DSGVO).
QUELLE: DSGVO (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-039
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Ein neuer Geschäftsführer wird ins Handelsregister eingetragen. Wer
  führt das Handelsregister?
A) Die IHK
B) Das Amtsgericht
C) Das Gewerbeamt
D) Das Finanzamt
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Das
  Handelsregister wird elektronisch beim Amtsgericht geführt.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-3-040
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Reihenfolge ist richtig?
A) Ausbildungsbeginn → Erstuntersuchung → Abschlussprüfung Teil 1 → Teil 2
B) Erstuntersuchung → Abschlussprüfung Teil 1 → Ausbildungsbeginn → Teil 2
C) Ärztliche Erstuntersuchung → Ausbildungsbeginn → Abschlussprüfung Teil 1
   → Teil 2
D) Ausbildungsbeginn → Abschlussprüfung Teil 1 → Erstuntersuchung → Teil 2
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die
  Erstuntersuchung muss vor Beginn vorliegen; Teil 1 liegt etwa in der Mitte
  der Ausbildung.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-041
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Welches Zeichen warnt vor Rutschgefahr nach dem Wischen?
A) Gelbes Dreieck mit einer ausrutschenden Person
B) Roter Kreis mit durchgestrichener Zigarette
C) Blauer Kreis mit Handschuh
D) Grünes Rechteck mit laufender Person und Pfeil
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Warnzeichen sind gelbe Dreiecke; grün kennzeichnet Rettungswege, blau
  Gebote, rot Verbote.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-042
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Die ehemalige Auszubildende Sophie will auf Berichtigung ihres
  Zeugnisses klagen. Welches Gericht ist zuständig?
A) Landgericht
B) Arbeitsgericht
C) Amtsgericht
D) Sozialgericht
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Auch
  Streitigkeiten aus dem Ausbildungsverhältnis gehören vor das
  Arbeitsgericht.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-043
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: In welchem Fall wird gegen das AGG verstoßen?
A) Ein Koch wird wegen Rauchens in der Küche abgemahnt.
B) Eine Bewerberin wird wegen ihrer Religion abgelehnt.
C) Nachtarbeit wird mit einem Zuschlag vergütet.
D) Ein Bewerber wird wegen fehlender Fachkenntnisse abgelehnt.
LOESUNG: B
ERKLAERUNG: Laut § 1 AGG: Religion ist ein geschütztes Merkmal nach § 1 AGG.
QUELLE: § 1 AGG (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-044
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welche Entwicklung kennzeichnet den Wandel der Arbeitswelt?
A) Weiterbildung wird überflüssig.
B) Digitale Kompetenzen werden wichtiger.
C) Homeoffice ist überall verboten.
D) Alle Berufe bleiben unverändert.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Digitalisierung
  verändert Abläufe – etwa Kassensysteme, Online-Reservierungen und
  Warenwirtschaft.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-045
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Welche Leistung ergänzt eine Zahnzusatzversicherung?
A) Die gesetzliche Rente
B) Die Kassenleistung beim Zahnersatz
C) Die Leistungen der Berufsgenossenschaft
D) Das Arbeitslosengeld
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die gesetzliche
  Kasse zahlt bei Zahnersatz nur Festzuschüsse – die Zusatzversicherung
  deckt Teile des Eigenanteils.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-046
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Warum prüft das Bundeskartellamt die Fusion zweier großer
  Hotelketten?
A) Um zusätzliche Steuern einzuziehen
B) Um Ausbildungsplätze gerecht zu verteilen
C) Um die Löhne in den Hotels festzulegen
D) Um einen funktionierenden Wettbewerb zu erhalten
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Marktbeherrschende
  Stellungen schaden Verbrauchern durch höhere Preise und weniger Auswahl.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-3-047
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Ein 15-Jähriger kauft von seinem Taschengeld ein Videospiel für 30 €.
  Was gilt?
A) Der Vertrag ist wirksam (Taschengeldparagraf).
B) Der Vertrag wird erst mit 18 wirksam.
C) Der Händler muss vorher die Eltern anrufen.
D) Der Vertrag ist nichtig.
LOESUNG: A
ERKLAERUNG: Laut § 110 BGB: § 110 BGB: Bewirkt der Minderjährige die
  Leistung mit überlassenen Mitteln, ist der Vertrag wirksam.
QUELLE: § 110 BGB (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-3-048
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Kündigung MC2
TYP: MC2
SITUATION: Eine Servicekraft möchte nach 3 Jahren im Betrieb kündigen.
FRAGE: Welche zwei Aussagen sind richtig? (2 Antworten)
A) Die Frist beträgt immer drei Monate.
B) Der Betriebsrat muss zustimmen.
C) Die Kündigung muss schriftlich erfolgen.
D) Eine Kündigung per E-Mail reicht aus.
E) Die Grundkündigungsfrist beträgt vier Wochen.
LOESUNG: C, E
ERKLAERUNG: Laut BGB § 623 braucht eine Kündigung die Schriftform mit
  eigenhändiger Unterschrift. Die Grundkündigungsfrist nach § 622 beträgt
  vier Wochen zum 15. oder zum Monatsende. Längere Fristen gelten nur für
  Kündigungen durch den Arbeitgeber.
QUELLE: BGB §§ 622, 623
[/FRAGE]
[FRAGE]
ID: WISO-3-049
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Betriebsrat MC2
TYP: MC2
SITUATION: Im Hotel gibt es einen Betriebsrat.
FRAGE: Wobei hat der Betriebsrat zwei echte Mitbestimmungsrechte? (2
  Antworten)
A) Verwendung des Gewinns
B) Auswahl der Lieferanten
C) Höhe der Zimmerpreise
D) Lage der täglichen Arbeitszeit
E) Einführung einer Zeiterfassung
LOESUNG: D, E
ERKLAERUNG: Laut BetrVG § 87 bestimmt der Betriebsrat u. a. bei Beginn und
  Ende der Arbeitszeit und bei technischen Einrichtungen zur Überwachung (z.
  B. Zeiterfassung) mit. Wirtschaftliche Entscheidungen trifft der
  Arbeitgeber allein.
QUELLE: BetrVG §§ 87, 99
[/FRAGE]
[FRAGE]
ID: WISO-3-050
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Rentenversicherungsbeitrag
TYP: RECHNEN
SITUATION: Bruttoentgelt 2.500,00 €, Beitragssatz Rentenversicherung 18,6 %,
  je zur Hälfte Arbeitgeber und Arbeitnehmer.
FRAGE: Wie hoch ist der Arbeitnehmeranteil?
EINHEIT: €
LOESUNG: 232,50
TOLERANZ: 0,01
TIPP: Arbeitnehmeranteil = Brutto x Beitragssatz : 2 : 100
ERKLAERUNG: Laut SGB VI: 18,6 % : 2 = 9,3 %; 2.500,00 € x 9,3 : 100 = 232,50
  €.
QUELLE: SGB VI (Beitragssatz 18,6 %)
[/FRAGE]
[FRAGE]
ID: WISO-3-051
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Überstundenzuschlag
TYP: RECHNEN
SITUATION: Stundenlohn 15,00 €. Für 6 Überstunden zahlt der Betrieb 25 %
  Zuschlag.
FRAGE: Wie viel Euro erhält der Mitarbeiter für die Überstunden insgesamt?
EINHEIT: €
LOESUNG: 112,50
TOLERANZ: 0,01
TIPP: Überstundenlohn = Stunden x Stundenlohn x (100 + Zuschlag) : 100
ERKLAERUNG: Laut Tarifvertrag: 15,00 € x 1,25 = 18,75 €; 6 x 18,75 € =
  112,50 €.
QUELLE: Tarifvertrag / Entgeltabrechnung
[/FRAGE]
[FRAGE]
ID: WISO-3-052
LEVEL: 3
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Ratenkauf
TYP: RECHNEN
SITUATION: Ein Handy kostet bar 600 €. Bei Ratenzahlung: 50 € Anzahlung und
  12 Raten zu 49 €.
FRAGE: Wie viel Euro kostet der Ratenkauf mehr als der Barkauf?
EINHEIT: €
LOESUNG: 38,00
TOLERANZ: 0,01
TIPP: Mehrkosten = Anzahlung + Raten – Barpreis
ERKLAERUNG: Laut Verbraucherkreditrecht: 50 € + 12 x 49 € = 638 €; 638 € –
  600 € = 38,00 €.
QUELLE: BGB § 491 ff. (Verbraucherkredit)
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WISO – LEVEL 4   (Wirtschafts- und Sozialkunde (WiSo-Welt))
--------------------------------------------------------------------------------
[FRAGE]
ID: WISO-4-001
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: In Linas Ausbildungsvertrag wurde die längste zulässige Probezeit
  vereinbart. Mit Ablauf welchen Tages endet sie (Beginn 01.08.2025)?
A) 31.01.2026
B) 31.10.2025
C) 30.11.2025
D) 31.08.2025
LOESUNG: C
ERKLAERUNG: Laut § 20 BBiG: Die Probezeit beträgt höchstens vier Monate (§
  20 BBiG): 01.08. bis 30.11.2025.
QUELLE: § 20 BBiG (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-002
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Für welche Leistung übernimmt die gesetzliche Krankenversicherung die
  Kosten vollständig?
A) Behandlung beim Hausarzt wegen einer Grippe
B) Zahnkrone
C) Verschreibungspflichtiges Medikament ohne Zuzahlungsbefreiung
D) Brille für eine Erwachsene mit normaler Sehschwäche
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Ärztliche
  Behandlung ist vollständig abgedeckt. Bei Zahnersatz gibt es
  Festzuschüsse, bei Medikamenten Zuzahlungen, Brillen für Erwachsene meist
  gar nicht.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-003
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Welche Zuordnung von Institution und Aufgabe ist richtig?
A) IHK – Auszahlung des Arbeitslosengeldes an Beschäftigte
B) Gewerkschaft – Abnahme der Abschlussprüfungen im Ausbildungsberuf
C) Gesundheitsamt – Eintragung der Firmen in das Handelsregister
D) Berufsgenossenschaft – Träger der gesetzlichen Unfallversicherung
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Die
  Berufsgenossenschaften sind die Unfallversicherungsträger der gewerblichen
  Wirtschaft.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-004
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Welche Stellenanzeige entspricht dem Allgemeinen
  Gleichbehandlungsgesetz?
A) „Kellnerin mit gepflegtem Äußeren gesucht“
B) „Barkeeper, deutscher Muttersprachler, bis 30 Jahre“
C) „Junge Servicekraft für unser dynamisches Team gesucht“
D) „Küchenhilfe (m/w/d) mit Erfahrung gesucht“
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Die
  Anzeige ist geschlechtsneutral und stellt eine sachliche Anforderung.
  Alters-, Geschlechts- oder Herkunftsvorgaben sind diskriminierend.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-005
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Sie haben privat online sechs Weingläser bestellt. Zwei Gläser kommen
  zerbrochen an. Welches Recht haben Sie vorrangig?
A) Sofortiger Rücktritt vom Vertrag
B) Schadensersatz statt der Leistung
C) Nacherfüllung, z. B. Ersatzlieferung
D) Minderung des gesamten Kaufpreises
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Bei einem Mangel
  steht dem Käufer zuerst die Nacherfüllung zu. Erst wenn sie scheitert,
  kommen Rücktritt oder Minderung in Frage.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-006
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Wozu dient die Angabe des Grundpreises nach der
  Preisangabenverordnung?
A) Sie zeigt den Einkaufspreis des Händlers.
B) Sie nennt den Preis ohne Umsatzsteuer.
C) Sie gibt den Alkoholgehalt an.
D) Sie nennt den Preis je Liter oder Kilogramm.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Der Grundpreis macht
  unterschiedliche Packungsgrößen vergleichbar.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-007
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Folge der Globalisierung trifft für einen Gastronomiebetrieb
  zu?
A) Wechselkurse spielen keine Rolle mehr.
B) Lebensmittelimporte sind nicht mehr möglich.
C) Die Konkurrenz durch internationale Ketten nimmt zu.
D) Ausländische Gäste bleiben zwangsläufig aus.
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Durch offene
  Märkte treten internationale Anbieter in Wettbewerb mit heimischen
  Betrieben.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-4-008
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Die Parkhotel Elster GmbH möchte erstmals ausbilden. Welche
  Voraussetzung verlangt das Berufsbildungsgesetz?
A) Mindestens 50 Beschäftigte im Ausbildungsbetrieb
B) Die schriftliche Zustimmung der zuständigen Berufsschule
C) Eine Mitgliedschaft im Arbeitgeberverband DEHOGA
D) Einen persönlich und fachlich geeigneten Ausbilder
LOESUNG: D
ERKLAERUNG: Laut BBiG: Nach §§ 28–30 BBiG muss eine persönlich und fachlich
  geeignete Person ausbilden; zudem muss die Ausbildungsstätte geeignet
  sein.
QUELLE: BBiG (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-009
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Svenja Kühn verlässt das Hotel und möchte ein Zeugnis, das nur Art
  und Dauer ihrer Tätigkeit nennt. Wie heißt dieses Zeugnis?
A) Ausbildungsnachweis
B) Einfaches Zeugnis
C) Zwischenzeugnis
D) Qualifiziertes Zeugnis
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Das
  einfache Zeugnis enthält nur Art und Dauer; das qualifizierte zusätzlich
  Leistung und Verhalten.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-010
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Eine Auszubildende darf ihre Ausbildung verkürzen. Was muss daraufhin
  geschehen?
A) Die Ausbildungsinhalte werden gekürzt.
B) Die Abschlussprüfung entfällt.
C) Der Betrieb passt den Ausbildungsplan an.
D) Die Berufsschule entfällt im letzten Jahr.
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Alle Inhalte
  müssen weiterhin vermittelt werden – nur in kürzerer Zeit. Deshalb wird
  der Zeitplan angepasst.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-011
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Eine Mitarbeiterin ist fünf Tage krank und legt die Bescheinigung
  fristgerecht vor. Was gilt?
A) Sie erhält für diese Tage kein Entgelt.
B) Der Arbeitgeber zahlt das Entgelt bis zu sechs Wochen weiter.
C) Die Krankenkasse zahlt ab dem ersten Tag Krankengeld.
D) Die Tage werden vom Urlaub abgezogen.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Nach dem
  Entgeltfortzahlungsgesetz zahlt der Arbeitgeber bis zu sechs Wochen,
  danach die Krankenkasse Krankengeld.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-012
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Warum empfiehlt der Staat zusätzlich eine private Altersvorsorge?
A) Private Vorsorge ist gesetzlich vorgeschrieben.
B) Die Rentenversicherung zahlt nur an Beamte.
C) Weniger Beitragszahler kommen auf einen Rentner.
D) Die gesetzliche Rente wird abgeschafft.
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Im
  Umlageverfahren sinkt bei weniger Beitragszahlern das Rentenniveau –
  private Vorsorge soll die Lücke schließen.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-013
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welches Beispiel zeigt das soziale Element der sozialen
  Marktwirtschaft?
A) Unternehmen wählen ihre Lieferanten frei.
B) Bedürftige erhalten staatliche Grundsicherung.
C) Wirte legen ihre Preise frei fest.
D) Ein Gast entscheidet selbst, welches Gericht er bestellt.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Die soziale
  Absicherung Bedürftiger ist das soziale Element; die übrigen Beispiele
  zeigen das marktwirtschaftliche Element.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-014
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Ein Restaurant erkundigt sich telefonisch bei einer Bäckerei nach
  Preisen und Lieferzeiten. Wie heißt dieser Vorgang?
A) Angebot
B) Bestellung
C) Anfrage
D) Auftragsbestätigung
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Die Anfrage ist eine
  unverbindliche Erkundigung des Käufers.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-4-015
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Nina Albers ist Restaurantfachfrau in der Gasthof Drei Linden KG.
FRAGE: In welchem Gesetz ist die Abschlussprüfung der dualen Ausbildung
  geregelt?
A) Handelsgesetzbuch
B) Arbeitszeitgesetz
C) Berufsbildungsgesetz
D) Jugendarbeitsschutzgesetz
LOESUNG: C
ERKLAERUNG: Laut BBiG: Das BBiG regelt das Prüfungswesen (§§ 37 ff.).
QUELLE: BBiG (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-4-016
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Ein Mitarbeiter hat nach einem Unfall einen Grad der Behinderung von
  50. Welches zusätzliche Recht hat er?
A) Arbeit nur am Wochenende
B) Fünf Tage Zusatzurlaub pro Jahr
C) Doppelte Entgeltfortzahlung
D) Befreiung von der Lohnsteuer
LOESUNG: B
ERKLAERUNG: Laut § 208 SGB IX: Schwerbehinderte Menschen haben Anspruch auf
  eine Arbeitswoche Zusatzurlaub (§ 208 SGB IX).
QUELLE: § 208 SGB IX (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-4-017
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Zwei Kolleginnen haben das gleiche Bruttoentgelt, aber
  unterschiedliche Nettoentgelte. Was ist ein möglicher Grund?
A) Unterschiedliche Urlaubstage
B) Unterschiedliche Einsatzorte im Betrieb
C) Unterschiedliche Steuerklassen
D) Unterschiedliche Pausenzeiten
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Steuerklasse, Kirchensteuerpflicht, Kinder (Pflegeversicherung) und
  Krankenkassen-Zusatzbeitrag beeinflussen das Netto.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-4-018
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Eine Konditorei schickt dem Restaurant unaufgefordert eine E-Mail mit
  Tortenpreisen und Lieferbedingungen. Wie heißt das?
A) Bestellung
B) Angebot
C) Mahnung
D) Anfrage
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Mit dem Angebot
  erklärt der Verkäufer, zu welchen Bedingungen er liefern will.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-4-019
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Ella Krüger beginnt am 01.09.2025 eine dreijährige Ausbildung im
  Hotel Am Stadtpark.
FRAGE: Welche Probezeit ist in einer Berufsausbildung zulässig?
A) Höchstens 2 Wochen ab Beginn
B) Genau 6 Monate wie im Arbeitsvertrag
C) Mindestens 1, höchstens 4 Monate
D) Mindestens 3, höchstens 6 Monate
LOESUNG: C
ERKLAERUNG: Laut § 20 BBiG: § 20 BBiG: mindestens einen, höchstens vier
  Monate.
QUELLE: § 20 BBiG (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-020
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Ella beginnt am 01.09.2025 eine dreijährige Ausbildung. Welches
  Enddatum wird in ihren Ausbildungsvertrag eingetragen?
A) 31.08.2027
B) 31.08.2028
C) 31.07.2028
D) 01.09.2028
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Drei Jahre ab
  01.09.2025 enden am 31.08.2028. Wird die Prüfung früher bestanden, endet
  die Ausbildung bereits mit Bekanntgabe des Ergebnisses.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-021
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Regelung gilt nach dem Berufsbildungsgesetz?
A) Berufsschulzeit muss nachgearbeitet werden.
B) Ella muss Ausbildungsmittel selbst bezahlen.
C) Der Betrieb muss Ella für den Berufsschulunterricht freistellen.
D) Der Betrieb darf beliebig ausbildungsfremde Arbeiten anordnen.
LOESUNG: C
ERKLAERUNG: Laut § 15 BBiG: Freistellung für die Berufsschule ist Pflicht (§
  15 BBiG); Ausbildungsmittel sind kostenlos, ausbildungsfremde Arbeiten
  unzulässig.
QUELLE: § 15 BBiG (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-022
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Wo ist festgelegt, was im Betrieb und was in der Berufsschule
  vermittelt wird?
A) Handelsregister und Gewerbeordnung
B) Ausbildungsrahmenplan und Rahmenlehrplan
C) Tarifvertrag und Arbeitsvertrag
D) Betriebsvereinbarung und Hausordnung
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Der
  Ausbildungsrahmenplan gehört zur Ausbildungsordnung, der Rahmenlehrplan
  wird von der Kultusministerkonferenz erlassen.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-023
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Nach einem Arbeitsunfall kann ein Koch seinen Beruf nicht mehr
  ausüben und wird umgeschult. Wer trägt die Kosten vorrangig?
A) Der Arbeitgeber selbst
B) Die Krankenkasse
C) Die Agentur für Arbeit
D) Die Berufsgenossenschaft
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Bei
  Arbeitsunfällen übernimmt die Unfallversicherung auch Leistungen zur
  Teilhabe am Arbeitsleben.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-024
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Sie beschädigen versehentlich das Smartphone eines Freundes. Welche
  private Versicherung zahlt?
A) Rechtsschutzversicherung
B) Berufsunfähigkeitsversicherung
C) Hausratversicherung
D) Private Haftpflichtversicherung
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die Haftpflicht
  ersetzt Schäden, die Sie anderen zufügen.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-025
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Warum wurde das Renteneintrittsalter schrittweise auf 67 angehoben?
A) Weil die Rentenversicherung hohe Überschüsse erzielt.
B) Damit die Löhne der Beschäftigten sinken können.
C) Es gibt immer mehr junge Beitragszahler im System.
D) Die Lebenserwartung steigt und Renten werden länger bezogen.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Längere
  Rentenbezugsdauer und weniger Beitragszahler belasten die Rentenkasse.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-026
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Ein Hotel stellt auf Bio-Produkte um, obwohl dadurch die Preise
  steigen. Welcher Zielkonflikt kann entstehen?
A) Zwischen ökologischen und ökonomischen Zielen
B) Zwischen Steuer- und Zollrecht
C) Es entsteht kein Zielkonflikt.
D) Zwischen sozialen und rechtlichen Zielen
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG):
  Umweltschutz kann höhere Kosten und damit weniger Gewinn oder Nachfrage
  bedeuten.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz
  ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-027
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Wie wird der Gewinn einer GmbH verteilt, wenn der
  Gesellschaftsvertrag nichts anderes bestimmt?
A) Nach Köpfen zu gleichen Teilen
B) Nur an den Geschäftsführer
C) Nach dem Verhältnis der Geschäftsanteile
D) Nach Dauer der Betriebszugehörigkeit
LOESUNG: C
ERKLAERUNG: Laut § 29 GmbHG: § 29 GmbHG: Verteilung nach dem Verhältnis der
  Geschäftsanteile.
QUELLE: § 29 GmbHG (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-4-028
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Jonas Pfeiffer (16) beginnt eine Ausbildung in der Hotel
  Bergblick GmbH.
FRAGE: Was ist im Berufsbildungsgesetz geregelt?
A) Die Berufsschulpflicht
B) Die konkreten Prüfungsinhalte eines Berufs
C) Die Höhe des Mindestlohns
D) Die Dauer der Probezeit in der Ausbildung
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die
  Berufsschulpflicht regeln die Länder, Prüfungsinhalte die
  Ausbildungsordnung, den Mindestlohn das Mindestlohngesetz.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-029
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Jonas ist bei Ausbildungsbeginn 16 Jahre alt. Welche Unterlage muss
  er vor Beginn der Ausbildung vorlegen?
A) Ein Gesundheitszeugnis vom Hausarzt
B) Ärztliche Erstuntersuchung
C) Ein polizeiliches Führungszeugnis
D) Sozialversicherungsausweis der Eltern
LOESUNG: B
ERKLAERUNG: Laut § 32 JArbSchG: Jugendliche dürfen nur beschäftigt werden,
  wenn eine Erstuntersuchung vorliegt (§ 32 JArbSchG).
QUELLE: § 32 JArbSchG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-030
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Was kann das Hotel tun, wenn es nicht alle Ausbildungsinhalte selbst
  vermitteln kann?
A) Eine Verbundausbildung mit einem Partnerbetrieb vereinbaren
B) Die fehlenden Inhalte im Ausbildungsplan streichen
C) Die Ausbildung automatisch um ein Jahr verlängern
D) Die Inhalte nur in der Berufsschule prüfen lassen
LOESUNG: A
ERKLAERUNG: Laut § 27 BBiG: Fehlende Inhalte können durch
  Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte vermittelt werden (§
  27 BBiG).
QUELLE: § 27 BBiG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-031
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Welche Angaben muss eine neue Mitarbeiterin dem Arbeitgeber für die
  Entgeltabrechnung mitteilen?
A) Schulnoten, Hobbys und Blutgruppe
B) Führerscheinklasse und Schuhgröße
C) Steuer-ID, Sozialversicherungsnummer und Krankenkasse
D) Kontostand, Schufa-Score und Parteizugehörigkeit
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Mit
  diesen Daten kann der Arbeitgeber Lohnsteuer (ELStAM) und
  Sozialversicherung korrekt abführen.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-032
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: In welchem Fall ist eine fristlose Kündigung ohne Abmahnung möglich?
A) Ein Mitarbeiter tritt einer Gewerkschaft bei.
B) Eine Mitarbeiterin ist krank.
C) Ein Mitarbeiter kommt einmal fünf Minuten zu spät.
D) Ein Mitarbeiter nimmt Geld aus der Kasse.
LOESUNG: D
ERKLAERUNG: Laut § 626 BGB: Diebstahl zerstört das Vertrauensverhältnis und
  ist ein wichtiger Grund nach § 626 BGB.
QUELLE: § 626 BGB (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-033
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Welche Voraussetzung muss für die Wahl eines Betriebsrats erfüllt
  sein?
A) Mindestens fünf wahlberechtigte Arbeitnehmer
B) Alle Beschäftigten sind Mitglied einer Gewerkschaft
C) Mindestens 50 Beschäftigte, davon 20 volljährig
D) Die schriftliche Zustimmung des Arbeitgebers
LOESUNG: A
ERKLAERUNG: Laut § 1 BetrVG: § 1 BetrVG; der Arbeitgeber muss nicht
  zustimmen.
QUELLE: § 1 BetrVG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-034
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
SITUATION: Paul kauft eine Jacke im Onlineshop der Modehaus Krämer GmbH.
FRAGE: Welchen Vorteil hat ein Vergleich auf einem Testportal für Paul?
A) Mehr Markttransparenz
B) Garantie auf den niedrigsten Preis
C) Das Widerrufsrecht wird überflüssig
D) Verlängerte Gewährleistung
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Vergleiche schaffen
  Überblick über Qualität und Preise.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-035
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Wie viele Tage beträgt Pauls Widerrufsfrist bei ordnungsgemäßer
  Belehrung?
A) 30
B) 7
C) 14
D) 21
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): 14 Tage ab Erhalt der
  Ware.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-036
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Welche Auswirkung kann die Globalisierung auf ein deutsches
  Hotelunternehmen haben?
A) Keinerlei Auswirkungen, weil Hotels ortsgebunden sind
B) Mehr internationale Gäste, aber auch stärkerer Wettbewerb
C) Ein Verbot, ausländische Beschäftigte einzustellen
D) Der Wegfall aller Zölle und Steuern weltweit
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Offene Märkte
  bringen Chancen (Gäste, Beschaffung) und Risiken (Konkurrenz).
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-4-037
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Sophie Brandt (17) soll ab 01.09.2026 in der Hotel Seerose GmbH
  ausgebildet werden.
FRAGE: Wer muss den Ausbildungsvertrag unterschreiben?
A) Betrieb, Sophie und ihre Eltern
B) Berufsschule, IHK und Sophie
C) Nur Sophie als Auszubildende
D) Nur der Ausbildende und die IHK
LOESUNG: A
ERKLAERUNG: Laut § 11 BBiG: Bei Minderjährigen unterschreiben zusätzlich die
  gesetzlichen Vertreter (§ 11 BBiG).
QUELLE: § 11 BBiG (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-038
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Aussage zur Probezeit in der Ausbildung ist richtig?
A) Sie beträgt immer sechs Monate.
B) In der Probezeit gilt eine Kündigungsfrist von vier Wochen.
C) Sie ist freiwillig.
D) Sie dient der Prüfung der Eignung.
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Die Probezeit ist
  Pflicht (1–4 Monate); beide Seiten können in ihr jederzeit ohne Frist
  kündigen.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-039
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Die Auszubildende Sophie verletzt sich bei der Arbeit beim Einräumen
  im Lager. Wer trägt die Behandlungskosten?
A) Die Rentenversicherung
B) Ihre Krankenkasse
C) Die Haftpflicht des Arbeitgebers
D) Die Berufsgenossenschaft
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Arbeitsunfälle
  sind Sache der gesetzlichen Unfallversicherung.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-040
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Die Auszubildende Sophie (17) kündigt nach der Probezeit, weil sie
  einen anderen Beruf lernen will. Was muss in der Kündigung stehen?
A) Ihre Berufsschulnoten
B) Der Kündigungsgrund
C) Der neue Ausbildungsbetrieb
D) Der bisher genommene Urlaub
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Nach der
  Probezeit muss die Kündigung schriftlich und unter Angabe der Gründe
  erfolgen.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-041
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Welche Formulierung findet sich nur in einem qualifizierten Zeugnis?
A) „Zu ihren Aufgaben gehörten Empfang, Etage und Service im Restaurant.“
B) „Sie erledigte die übertragenen Aufgaben stets zu unserer vollsten
   Zufriedenheit.“
C) „Frau Brandt, geboren am 12.03.2006 in Lindau, war bei uns beschäftigt.“
D) „… wurde vom 01.08.2023 bis 31.07.2026 zur Hotelfachfrau ausgebildet.“
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Leistungs-
  und Verhaltensbeurteilungen kennzeichnen das qualifizierte Zeugnis.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-042
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-WEI
THEMA: Weiterbildung
TYP: MC1
FRAGE: Welche Reihenfolge bei einem Stellenwechsel ist logisch?
A) Unterlagen zusammenstellen → Vorstellungsgespräch → bewerben → Probezeit
   → Arbeitsvertrag
B) Unterlagen zusammenstellen → bewerben → Vorstellungsgespräch →
   Arbeitsvertrag → Probezeit
C) Vorstellungsgespräch → Unterlagen zusammenstellen → bewerben →
   Arbeitsvertrag → Probezeit
D) Bewerben → Unterlagen zusammenstellen → Arbeitsvertrag →
   Vorstellungsgespräch → Probezeit
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Weiterbildung, AFBG/BBiG): Der Ablauf
  folgt der Logik der Personalauswahl.
QUELLE: WiSo-Fachwissen (Weiterbildung, AFBG/BBiG) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-043
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Eine Mitarbeiterin hat vor zwei Wochen entbunden und möchte wieder
  arbeiten. Was gilt?
A) Sie darf 8 Wochen nach der Geburt nicht arbeiten.
B) Sie darf nach vier Wochen arbeiten.
C) Sie darf sofort arbeiten, wenn sie zustimmt.
D) Sie muss zwölf Monate pausieren.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Nach der Geburt gilt ein absolutes Beschäftigungsverbot – auch mit
  Einverständnis der Mutter.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-044
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-NAC
THEMA: Nachhaltigkeit
TYP: MC1
FRAGE: Sie sind für den Einkauf zuständig. Womit tragen Sie zum Umweltschutz
  bei?
A) Kleinste Mengen mehrmals täglich liefern lassen
B) Regionale und saisonale Ware bestellen
C) Exotisches Obst günstig per Luftfracht einkaufen
D) Getränke nur in leichten Einwegflaschen beziehen
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG): Kurze Wege
  und saisonale Ware sparen Energie und Emissionen.
QUELLE: WiSo-Fachwissen (Nachhaltigkeit, UN-Ziele/KrWG) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-045
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Ein Gastronom übernimmt eine eingerichtete Gaststätte gegen
  monatliches Entgelt und darf die Erträge behalten. Welche Vertragsart
  liegt vor?
A) Pachtvertrag
B) Mietvertrag
C) Leihvertrag
D) Werkvertrag
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Die Pacht erlaubt
  neben dem Gebrauch auch die Fruchtziehung, also das Erwirtschaften von
  Erträgen.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-046
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Welche Aussage zu Online-Vergleichsportalen ist richtig?
A) Sie zeigen nicht immer alle Anbieter.
B) Sie sind gesetzlich verpflichtet, alle Anbieter vollständig anzuzeigen.
C) Sie übernehmen gegenüber dem Kunden die Gewährleistung für die Ware.
D) Sie garantieren immer den günstigsten Preis und erstatten die Differenz.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Portale finanzieren
  sich oft über Provisionen – kritisch vergleichen lohnt sich.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-4-047
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Finns Kollege verdient 2.800 € brutto; die gesetzlichen Abzüge
  betragen insgesamt 31 %. Wie hoch ist sein Netto?
A) 2.069 €
B) 1.960 €
C) 868 €
D) 1.932 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): 2.800 € ×
  0,69 = 1.932 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-4)
[/FRAGE]
[FRAGE]
ID: WISO-4-048
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Rechtsformen MC2
TYP: MC2
SITUATION: Zwei Köche gründen ein Restaurant als GmbH.
FRAGE: Welche zwei Aussagen zur GmbH sind richtig? (2 Antworten)
A) Das Stammkapital beträgt mindestens 25.000 €.
B) Die Gesellschafter haften mit dem Privatvermögen.
C) Das Stammkapital beträgt mindestens 1 €.
D) Eine Eintragung ins Handelsregister ist freiwillig.
E) Die Gesellschafter haften nur mit ihrer Einlage.
LOESUNG: A, E
ERKLAERUNG: Laut GmbHG § 5 beträgt das Stammkapital mindestens 25.000 €,
  nach § 13 haftet nur das Gesellschaftsvermögen. Die GmbH entsteht erst mit
  der Eintragung ins Handelsregister. Ab 1 € ist nur die UG
  (haftungsbeschränkt) möglich.
QUELLE: HGB / GmbHG
[/FRAGE]
[FRAGE]
ID: WISO-4-049
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgelt MC2
TYP: MC2
SITUATION: Paul verdient 2.400 € brutto. Er ist ledig und hat keine Kinder.
FRAGE: Welche zwei Abzüge stehen auf seiner Entgeltabrechnung? (2 Antworten)
A) Umsatzsteuer
B) Lohnsteuer
C) Gewerbesteuer
D) Beitrag zur Berufsgenossenschaft
E) Beitrag zur Rentenversicherung
LOESUNG: B, E
ERKLAERUNG: Laut EStG und SGB IV werden vom Bruttoentgelt Lohnsteuer (ggf.
  Solidaritätszuschlag, Kirchensteuer) und die Arbeitnehmeranteile zur
  Sozialversicherung abgezogen. Die Unfallversicherung (BG) zahlt der
  Arbeitgeber allein.
QUELLE: EStG / SGB IV
[/FRAGE]
[FRAGE]
ID: WISO-4-050
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Reallohn
TYP: RECHNEN
SITUATION: Der Nettolohn steigt um 4 %, die Inflationsrate beträgt 2,5 %.
FRAGE: Um wie viel Prozent steigt der Reallohn ungefähr?
EINHEIT: %
LOESUNG: 1,5
TOLERANZ: 0,1
TIPP: Reallohnänderung ≈ Nominallohnänderung – Inflationsrate
ERKLAERUNG: Laut Volkswirtschaftslehre: 4 % – 2,5 % = 1,5 %.
QUELLE: Volkswirtschaftslehre
[/FRAGE]
[FRAGE]
ID: WISO-4-051
LEVEL: 4
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Gewinnverteilung OHG
TYP: RECHNEN
SITUATION: Eine OHG macht 90.000 € Gewinn. A hat 100.000 €, B 50.000 €
  eingelegt. Vereinbart: Gewinnverteilung im Verhältnis der Einlagen.
FRAGE: Wie viel Euro erhält A?
EINHEIT: €
LOESUNG: 60.000,00
TOLERANZ: 0,01
TIPP: Anteil = Gewinn x eigene Einlage : Summe der Einlagen
ERKLAERUNG: Laut Gesellschaftsvertrag: 90.000 € x 100.000 € : 150.000 € =
  60.000,00 €.
QUELLE: HGB § 121 / Gesellschaftsvertrag
[/FRAGE]

--------------------------------------------------------------------------------
# WELT/TAG WISO – LEVEL 5   (Wirtschafts- und Sozialkunde (WiSo-Welt))
--------------------------------------------------------------------------------
[FRAGE]
ID: WISO-5-001
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
SITUATION: Lina Hartwig (16) beginnt am 01.08.2025 ihre Ausbildung in der
  Landgasthof Brunnenhof GmbH.
FRAGE: Welche Vereinbarung darf in Linas Ausbildungsvertrag stehen?
A) Lina zahlt dem Betrieb monatlich 50 € als Beitrag für Lehrmaterial und
   Kurse.
B) Bricht Lina die Ausbildung ab, zahlt sie dem Betrieb 1.000 €
   Vertragsstrafe.
C) Lina besucht in der Hochsaison die Berufsschule nur an einem Tag pro
   Woche.
D) Der Betrieb stellt Fachbücher und Werkzeuge kostenlos.
E) Lina verpflichtet sich, nach der Ausbildung zwei Jahre im Betrieb zu
   bleiben.
LOESUNG: D
ERKLAERUNG: Laut § 14 BBiG: Ausbildungsmittel muss der Betrieb kostenlos
  stellen (§ 14 BBiG). Lehrgeld, Vertragsstrafen und Bindungsklauseln sind
  nach § 12 BBiG nichtig.
QUELLE: § 14 BBiG (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-002
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Lina (16) ist im 1. Ausbildungsjahr und erhält 980 € brutto im Monat.
  Auf ihrer Entgeltabrechnung wird keine Lohnsteuer abgezogen. Was ist der
  wahrscheinlichste Grund?
A) Ihr zu versteuerndes Einkommen liegt unterhalb des Grundfreibetrags.
B) Der Betrieb übernimmt die Lohnsteuer für Azubis pauschal.
C) Minderjährige zahlen nach dem Jugendschutz nie Lohnsteuer.
D) Lohnsteuer fällt bei Azubis erst ab dem 2. Ausbildungsjahr an.
E) Auszubildende sind im ersten Ausbildungsjahr generell lohnsteuerfrei.
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Lohnsteuer fällt erst an, wenn das Einkommen den steuerfreien
  Grundfreibetrag übersteigt. Alter oder Azubi-Status allein befreien nicht.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-003
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Lina hat ihre Ausbildung am 01.08.2025 begonnen. Laut Vertrag
  erhält sie: 1. Jahr 980 €, 2. Jahr 1.070 €, 3. Jahr 1.160 € brutto
  monatlich.
FRAGE: Welchen Bruttobetrag erhält Lina für Oktober 2026?
A) 1.025,00 €
B) 980,00 €
C) 1.160,00 €
D) 1.070,00 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Ausbildungsbeginn 01.08.2025: Das 2. Ausbildungsjahr läuft vom 01.08.2026
  bis 31.07.2027, also gelten im Oktober 2026 1.070 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-004
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Lina ist am 18.02.2009 geboren. Wie viele Werktage Urlaub stehen ihr
  für 2026 nach dem Jugendarbeitsschutzgesetz mindestens zu?
A) 24
B) 30
C) 25
D) 27
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG):
  Maßgeblich ist das Alter zu Beginn des Kalenderjahres. Am 01.01.2026 ist
  Lina 16, also noch nicht 17 Jahre alt: 27 Werktage.
QUELLE: WiSo-Fachwissen (Arbeitsschutz, JArbSchG/ArbSchG/MuSchG)
  (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-005
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Welche Reihenfolge vom Vertragsabschluss bis zum Arbeitsverhältnis
  ist richtig?
A) Eintragung bei der IHK → Vertragsabschluss → Probezeit → Teil 1 → Teil 2
   → Arbeitsvertrag
B) Vertragsabschluss → Probezeit → Teil 2 → Teil 1 → Eintragung →
   Arbeitsvertrag
C) Vertragsabschluss → Eintragung → Teil 1 → Probezeit → Teil 2 →
   Arbeitsvertrag
D) Vertrag → IHK-Eintragung → Probezeit → Teil 1 → Teil 2 → Arbeitsvertrag
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): Erst wird der
  Vertrag geschlossen und von der zuständigen Stelle eingetragen, dann
  folgen Probezeit, beide Prüfungsteile und gegebenenfalls die Übernahme.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-006
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Die Auszubildende Lina ist 16 Jahre alt und arbeitet an einem Tag 7
  Stunden. Wie lange müssen ihre Ruhepausen insgesamt mindestens sein?
A) 30 Minuten
B) 90 Minuten
C) 60 Minuten
D) 45 Minuten
LOESUNG: C
ERKLAERUNG: Laut § 11 JArbSchG: Jugendliche erhalten bei mehr als sechs
  Stunden Arbeitszeit mindestens 60 Minuten Pause (§ 11 JArbSchG).
QUELLE: § 11 JArbSchG (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-007
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Jana Roth arbeitet als Servicekraft mit 2.650 €
  Bruttomonatsentgelt.
FRAGE: Wie hoch ist Janas Arbeitnehmeranteil zur Rentenversicherung bei
  einem Gesamtbeitragssatz von 18,6 %?
A) 265,00 €
B) 492,90 €
C) 231,00 €
D) 246,45 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Der
  Beitrag wird je zur Hälfte getragen: 9,3 % von 2.650 € = 246,45 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-008
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Der Arbeitgeber zahlt Jana ab sofort zusätzlich 40 €
  vermögenswirksame Leistungen. Um wie viel steigt ihr steuer- und
  beitragspflichtiges Bruttoentgelt?
A) 20 €
B) 0 €
C) 80 €
D) 40 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Arbeitgeberzuschüsse zu vermögenswirksamen Leistungen sind Teil des
  Bruttoentgelts und damit steuer- und beitragspflichtig.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-009
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
SITUATION: Koch Malte Brenner erhält am Donnerstag, 05.03.2026, eine
  Kündigung, die er für sozial ungerechtfertigt hält.
FRAGE: Bis zu welchem Tag muss er spätestens Kündigungsschutzklage erheben?
A) 05.04.2026
B) 12.03.2026
C) 26.03.2026
D) 19.03.2026
LOESUNG: C
ERKLAERUNG: Laut § 4 KSchG: Die Klage muss innerhalb von drei Wochen nach
  Zugang beim Arbeitsgericht eingehen (§ 4 KSchG).
QUELLE: § 4 KSchG (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-010
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Koch Malte wurde gekündigt; sein Arbeitsverhältnis endet in zwei
  Monaten. Was muss er tun, um danach Arbeitslosengeld zu erhalten?
A) Einen Antrag auf Übergangsgeld bei der Berufsgenossenschaft stellen
B) Sich bei der Agentur für Arbeit arbeitsuchend und dann arbeitslos melden
C) Sich bei der Krankenkasse abmelden und neu versichern
D) Sich erst am ersten Tag ohne Arbeit beim Jobcenter melden
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Die
  Arbeitsuchendmeldung muss spätestens drei Monate vor Ende bzw. innerhalb
  von drei Tagen nach Kenntnis erfolgen, sonst droht eine Sperrzeit.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-011
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Aushilfe Elif verdient 14,60 € je Stunde. Im Mai arbeitet sie 80
  Stunden, davon 10 Stunden mit 25 % Nachtzuschlag. Wie hoch ist ihr
  Bruttoentgelt?
A) 1.314,00 €
B) 1.241,00 €
C) 1.168,00 €
D) 1.204,50 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): 80 ×
  14,60 € = 1.168,00 €; Zuschlag 10 × 3,65 € = 36,50 €; zusammen 1.204,50 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-012
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Die Zahl der Arbeitslosen stieg im Vorjahresvergleich von 2,40 Mio.
  auf 2,64 Mio. Um wie viel Prozent?
A) 24 %
B) 10 %
C) 8 %
D) 12 %
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Zuwachs 0,24 Mio.
  ÷ 2,40 Mio. × 100 = 10 %.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2324)
[/FRAGE]
[FRAGE]
ID: WISO-5-013
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
SITUATION: Das Parkhotel veröffentlicht die Anzeige: „Wir suchen eine junge,
  dynamische Rezeptionistin.“
FRAGE: Gegen welches Gesetz verstößt die Anzeige?
A) Arbeitszeitgesetz (ArbZG)
B) Berufsbildungsgesetz (BBiG)
C) Allgemeines Gleichbehandlungsgesetz
D) Betriebsverfassungsgesetz
LOESUNG: C
ERKLAERUNG: Laut AGG: „Jung“ benachteiligt wegen des Alters,
  „Rezeptionistin“ wegen des Geschlechts – beides verbietet das AGG.
QUELLE: AGG (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-014
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Tarifauszug: Gruppe 2 (angelernt) 2.310 €; Gruppe 3 (ausgebildete
  Fachkraft, 1.–2. Berufsjahr) 2.540 €; Gruppe 3 ab 3. Berufsjahr 2.640 €.
FRAGE: Svenjas Nachfolger hat seine Ausbildung gerade abgeschlossen. Welches
  Monatsentgelt steht ihm in Vollzeit zu?
A) 2.310 €
B) 2.700 €
C) 2.540 €
D) 2.640 €
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Ausgebildete Fachkraft im 1. Berufsjahr: Gruppe 3, Stufe 1.–2. Berufsjahr
  = 2.540 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-015
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Welche Reihenfolge eines Arbeitskampfes ist richtig?
A) Scheitern der Verhandlungen → Streik → Urabstimmung → zweite Urabstimmung
   → Schlichtung → neuer Tarifvertrag
B) Scheitern der Verhandlungen → Urabstimmung → Streik → Schlichtung →
   zweite Urabstimmung → Tarifvertrag
C) Urabstimmung → Scheitern der Verhandlungen → Schlichtung → Streik →
   zweite Urabstimmung → neuer Tarifvertrag
D) Streik → Urabstimmung → Scheitern der Verhandlungen → Schlichtung →
   zweite Urabstimmung → neuer Tarifvertrag
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Gestreikt wird
  erst nach gescheiterten Verhandlungen und erfolgreicher Urabstimmung; ein
  Ergebnis wird in einer zweiten Urabstimmung angenommen.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-016
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Ein Mitarbeiter hat 2.380 € Grundentgelt und erhält im Januar
  einmalig eine Prämie von 250 € brutto. Wie hoch ist sein Bruttoentgelt im
  Januar?
A) 2.380 €
B) 2.505 €
C) 2.880 €
D) 2.630 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Einmalzahlungen kommen zum laufenden Entgelt hinzu: 2.380 € + 250 € =
  2.630 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-017
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: In einem Restaurant steigen die Personalkosten bei gleichem Umsatz um
  5 %. Welche Kennzahl steigt dadurch?
A) Eigenkapitalquote
B) Personalkostenquote
C) Wareneinsatzquote
D) Umsatzrentabilität
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG):
  Personalkostenquote = Personalkosten ÷ Umsatz × 100. Steigen die Kosten
  bei gleichem Umsatz, steigt die Quote.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-018
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Der Tarifvertrag sieht 3 % mehr Ausbildungsvergütung vor. Was
  bedeutet das für eine tarifgebundene Auszubildende mit bisher 1.000 €?
A) Nichts, denn Tarifverträge gelten nicht für Auszubildende.
B) Sie erhält 1.030 €.
C) Sie erhält 1.003 €.
D) Sie erhält 1.300 €.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): 3 % von 1.000
  € sind 30 €. Tarifliche Regelungen können auch für Auszubildende gelten.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-019
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
SITUATION: Der Auszubildende Ben Rotter ist 17 Jahre alt.
FRAGE: Ben (17) will einen Handyvertrag abschließen. Warum müssen seine
  Eltern zustimmen?
A) Handyverträge sind für Auszubildende verboten.
B) Er ist beschränkt geschäftsfähig.
C) Er ist geschäftsunfähig.
D) Er ist voll geschäftsfähig.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Von 7 bis 17 Jahren
  ist man beschränkt geschäftsfähig; Verträge mit Verpflichtungen brauchen
  die Zustimmung der gesetzlichen Vertreter.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-020
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Bestellt wurden 50 belegte Brötchen zu je 2,40 € netto; 10 weitere
  werden wegen Mängeln zum halben Preis berechnet. Wie hoch ist die Rechnung
  brutto bei 7 % Umsatzsteuer?
A) 157,08 €
B) 154,08 €
C) 141,24 €
D) 132,00 €
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): 50 × 2,40 € + 10 ×
  1,20 € = 132,00 € netto; × 1,07 = 141,24 €.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s24)
[/FRAGE]
[FRAGE]
ID: WISO-5-021
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Nina kündigt mit gesetzlicher Frist (4 Wochen zum 15. oder
  Monatsende). Die Kündigung geht am Montag, 04.05.2026, zu. Wann endet das
  Arbeitsverhältnis frühestens?
A) 30.06.2026
B) 01.06.2026
C) 15.06.2026
D) 31.05.2026
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Vier
  Wochen ab 04.05. reichen bis 01.06.; der nächste zulässige Endtermin ist
  der 15.06.2026.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-022
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-MIT
THEMA: Mitbestimmung und Tarif
TYP: MC1
FRAGE: Im Betrieb arbeiten 48 Personen; 4 davon sind unter 16, 2 sind
  leitende Angestellte. Wie viele sind bei der Betriebsratswahl
  wahlberechtigt?
A) 48
B) 42
C) 44
D) 46
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG): Wahlberechtigt
  sind Arbeitnehmer ab 16 Jahren; leitende Angestellte zählen nicht: 48 − 4
  − 2 = 42.
QUELLE: WiSo-Fachwissen (Mitbestimmung, BetrVG/TVG) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-023
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Ninas Abrechnung: Brutto 2.400 €, Lohnsteuer 180 €, Kirchensteuer
  14,40 €, Sozialversicherung (Arbeitnehmeranteil) 504 €, Sparrate
  vermögenswirksame Leistungen 40 €.
FRAGE: Wie hoch ist der Überweisungsbetrag?
A) 1.701,60 €
B) 1.661,60 €
C) 1.621,60 €
D) 1.716,00 €
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Netto:
  2.400 − 180 − 14,40 − 504 = 1.701,60 €; abzüglich 40 € VL-Sparrate =
  1.661,60 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-024
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Von Ninas Nettoentgelt werden 40 € als Sparrate für vermögenswirksame
  Leistungen einbehalten. Wohin überweist der Arbeitgeber diesen Betrag?
A) Auf einen Bausparvertrag
B) An das Finanzamt als Vorauszahlung
C) An die Krankenkasse als Zusatzbeitrag
D) Auf Ninas eigenes Girokonto
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): VL werden
  direkt auf einen begünstigten Sparvertrag der Arbeitnehmerin eingezahlt.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-025
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
FRAGE: Ein Geringverdiener erhält die gleiche medizinische Behandlung wie
  ein Gutverdiener, obwohl er weniger einzahlt. Welcher Grundsatz liegt
  zugrunde?
A) Leistungsprinzip
B) Solidaritätsprinzip
C) Äquivalenzprinzip
D) Subsidiaritätsprinzip
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): Beiträge richten
  sich nach dem Einkommen, Leistungen nach dem Bedarf – das ist das
  Solidaritätsprinzip.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-026
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
SITUATION: Mia Lenz und Tom Weber gründen die Lenz & Weber Burger GmbH. Mia
  bringt 30.000 €, Tom 20.000 € ein.
FRAGE: In welches Verzeichnis muss die GmbH eingetragen werden?
A) Grundbuch
B) Handelsregister
C) Vereinsregister
D) Melderegister
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Die GmbH
  entsteht erst mit der Eintragung ins Handelsregister (Abteilung B).
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-027
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: An der Lenz & Weber Burger GmbH ist Mia mit 30.000 € und Tom mit
  20.000 € beteiligt. Der Jahresgewinn von 40.000 € wird nach
  Geschäftsanteilen verteilt. Wie viel erhält Tom?
A) 24.000 €
B) 8.000 €
C) 20.000 €
D) 16.000 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Tom hält
  20.000 von 50.000 € = 40 %; 40 % von 40.000 € = 16.000 €.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-028
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftsordnung
TYP: MC1
FRAGE: Die Zentralbank senkt den Leitzins. Welche Kettenreaktion ist
  logisch?
A) Sparen lohnt sich mehr → Konsum steigt → Preise sinken → Beschäftigung
   steigt
B) Kredite werden günstiger → Investitionen steigen → Produktion wächst →
   Beschäftigung steigt
C) Kredite werden teurer → Sparen lohnt sich → Investitionen steigen →
   Beschäftigung sinkt
D) Kredite werden günstiger → Investitionen sinken → Produktion sinkt →
   Beschäftigung steigt
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Volkswirtschaftslehre): Niedrige Zinsen
  verbilligen Kredite und regen Investitionen und Konsum an.
QUELLE: WiSo-Fachwissen (Volkswirtschaftslehre) (Prüfungssatz ap-w2425)
[/FRAGE]
[FRAGE]
ID: WISO-5-029
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-AUS
THEMA: Berufsausbildung
TYP: MC1
FRAGE: Vier gleich gewichtete Prüfungsbereiche: 78, 85, 64 und 81 Punkte.
  Wie hoch ist das Gesamtergebnis?
A) 81 Punkte
B) 77 Punkte
C) 75 Punkte
D) 79 Punkte
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Berufsausbildung, BBiG): (78 + 85 + 64 +
  81) ÷ 4 = 308 ÷ 4 = 77 Punkte.
QUELLE: WiSo-Fachwissen (Berufsausbildung, BBiG) (Prüfungssatz ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-5-030
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Einem Mitarbeiter werden 245 € Lohnsteuer abgezogen; der
  Kirchensteuersatz beträgt 8 %. Wie hoch ist die Kirchensteuer?
A) 24,50 €
B) 19,60 €
C) 8,00 €
D) 22,05 €
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Die
  Kirchensteuer bemisst sich an der Lohnsteuer: 8 % von 245 € = 19,60 € (8 %
  in Bayern und Baden-Württemberg, sonst 9 %).
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s25)
[/FRAGE]
[FRAGE]
ID: WISO-5-031
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Angenommen, die gesetzliche Mindestvergütung beträgt im 1.
  Ausbildungsjahr 700 €. Sie steigt im 2. Jahr um 18 % und im 3. Jahr um 35
  %, jeweils bezogen auf das 1. Jahr.
FRAGE: Welchen Betrag muss der Auszubildende Jonas im 3. Ausbildungsjahr
  mindestens erhalten?
A) 945 €
B) 826 €
C) 1.050 €
D) 980 €
LOESUNG: A
ERKLAERUNG: Laut § 17 BBiG: 700 € × 1,35 = 945 € (§ 17 BBiG: +18 % im 2.,
  +35 % im 3., +40 % im 4. Jahr).
QUELLE: § 17 BBiG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-032
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Servicekraft Lea Kramer heiratet. Ihr Mann verdient deutlich mehr
  als sie.
FRAGE: Welche Steuerklassenkombination bringt dem Paar nach der Rechtslage
  2026 monatlich das höchste gemeinsame Netto?
A) V für den Ehemann, III für Lea
B) IV / IV
C) I / I
D) III für den Ehemann, V für Lea
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): Der
  Besserverdienende nimmt Klasse III mit den höheren Freibeträgen.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-033
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Die Tischdekoration für Leas Hochzeit kostet 480 €; sie erhält 15 %
  Rabatt. Wie viel spart sie?
A) 48 €
B) 72 €
C) 64 €
D) 408 €
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): 15 % von 480 € = 72
  €. Sie zahlt also 408 €.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-034
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
FRAGE: Lea beginnt am 01.08.2025; vereinbart sind 30 Urlaubstage pro Jahr.
  Wie viele Tage stehen ihr für 2025 zu?
A) 12,5
B) 13
C) 10
D) 30
LOESUNG: B
ERKLAERUNG: Laut § 5 BUrlG: Die Wartezeit von sechs Monaten wird 2025 nicht
  erfüllt: je vollem Monat 1/12, also 5/12 × 30 = 12,5. Bruchteile ab einem
  halben Tag werden aufgerundet (§ 5 BUrlG).
QUELLE: § 5 BUrlG (Prüfungssatz ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-035
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Für die Gründung brauchen Sie einen Kredit. Welche Reihenfolge ist
  logisch?
A) Kapitalbedarf ermitteln → Angebote vergleichen → Kreditantrag und
   Bonitätsprüfung → Kreditvertrag → Auszahlung → Tilgung
B) Kreditantrag und Bonitätsprüfung → Kapitalbedarf ermitteln → Angebote
   vergleichen → Kreditvertrag → Auszahlung → Tilgung
C) Kapitalbedarf ermitteln → Kreditvertrag → Angebote vergleichen →
   Auszahlung → Bonitätsprüfung → Tilgung
D) Angebote vergleichen → Kreditvertrag → Kapitalbedarf ermitteln →
   Bonitätsprüfung → Auszahlung → Tilgung
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Erst den
  Bedarf kennen, dann vergleichen, beantragen, unterschreiben, auszahlen
  lassen und zurückzahlen.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-036
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-UNT
THEMA: Unternehmensformen
TYP: MC1
FRAGE: Der Händler gewährt 15 % Aktionsrabatt. Was ist ein möglicher Grund?
A) Umsatzsteuer senken
B) Absatz steigern und Lagerbestände abbauen
C) Kunden das Widerrufsrecht nehmen
D) Rabatte sind gesetzlich vorgeschrieben
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG): Rabatte
  sind ein Mittel der Verkaufsförderung.
QUELLE: WiSo-Fachwissen (Unternehmensformen, HGB/GmbHG) (Prüfungssatz
  ap-w2526)
[/FRAGE]
[FRAGE]
ID: WISO-5-037
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Die Auszubildende Sophie beginnt ihre Ausbildung. Welche Angaben
  braucht der Arbeitgeber, um ihr Nettoentgelt korrekt zu berechnen?
A) Ihre Gewerkschaftsmitgliedsnummer
B) Ihr letztes Schulzeugnis und ihre IBAN
C) Ihren Schwimmausweis
D) Ihre Steuer-ID und ihre Krankenkasse
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Steuermerkmale und Krankenkasse (Zusatzbeitrag) bestimmen die Abzüge; die
  IBAN dient nur der Auszahlung.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-038
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Sophies Abrechnung (Brutto 1.100 €): KV 7,3 % = 80,30 €; PV 1,8 %
  = 19,80 €; RV 9,3 % = 103,20 €; AV 1,3 % = 14,30 €.
FRAGE: Welche Position ist falsch berechnet?
A) Krankenversicherung
B) Rentenversicherung
C) Pflegeversicherung
D) Arbeitslosenversicherung
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): 9,3 % von
  1.100 € sind 102,30 € – nicht 103,20 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-039
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SCH
THEMA: Arbeits- und Jugendschutz
TYP: MC1
FRAGE: Die Auszubildende Sophie ist 17 Jahre alt und hat Dienst von 9:00 bis
  18:00 Uhr (Schichtzeit inklusive Pausen). Wie viele Minuten Pause stehen
  ihr mindestens zu?
A) 90
B) 30
C) 60
D) 45
LOESUNG: C
ERKLAERUNG: Laut § 11 JArbSchG: Bei 9 Stunden Schichtzeit bleiben nach 60
  Minuten Pause 8 Stunden Arbeit – mehr als sechs Stunden, also 60 Minuten
  (§ 11 JArbSchG).
QUELLE: § 11 JArbSchG (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-040
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsrecht
TYP: MC1
SITUATION: Herr Kowalski ist seit einem Jahr angestellt und erhält eine
  ordentliche Kündigung mit gesetzlicher Frist (4 Wochen zum 15. oder zum
  Monatsende). Zugang: Dienstag, 20.10.2026.
FRAGE: Mit Ablauf welchen Tages endet das Arbeitsverhältnis?
A) 17.11.2026
B) 15.12.2026
C) 30.11.2026
D) 15.11.2026
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG): Vier
  Wochen ab 20.10. reichen bis 17.11.; der nächste zulässige Termin ist der
  30.11.2026.
QUELLE: WiSo-Fachwissen (Arbeitsrecht, BGB/KSchG/ArbZG) (Prüfungssatz
  ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-041
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Sozialversicherung
TYP: MC1
SITUATION: Frau Nowak vergleicht Zahnzusatzversicherungen: Tarif Basis 11,40
  € im Monat, Tarif Plus 18,90 € im Monat.
FRAGE: Um wie viel € im Jahr ist Tarif Plus teurer?
A) 135,00 €
B) 75,00 €
C) 7,50 €
D) 90,00 €
LOESUNG: D
ERKLAERUNG: Laut WiSo-Fachwissen (Sozialversicherung, SGB): (18,90 € − 11,40
  €) × 12 = 90,00 €.
QUELLE: WiSo-Fachwissen (Sozialversicherung, SGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-042
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Drei Kolleginnen kaufen eine Maschine für 420 €, lösen einen
  Gutschein über 29,99 € ein und teilen den Rest gleichmäßig. Wie viel zahlt
  jede?
A) 129,99 €
B) 150,00 €
C) 130,00 €
D) 140,00 €
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): (420,00 € − 29,99 €)
  ÷ 3 = 390,01 € ÷ 3 ≈ 130,00 €.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-043
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Verbraucher und Verträge
TYP: MC1
FRAGE: Ein Onlineshop für Privatkunden wirbt mit „Espressomaschine 349 €
  zzgl. MwSt.“. Warum verstößt das gegen die Preisangabenverordnung?
A) Es fehlt der Herstellername.
B) Es ist der Gesamtpreis inkl. USt anzugeben.
C) Preise müssen in Dollar angegeben werden.
D) Preise dürfen nicht auf 9 enden.
LOESUNG: B
ERKLAERUNG: Laut WiSo-Fachwissen (Vertragsrecht, BGB): Verbraucher müssen
  den Endpreis sofort erkennen können.
QUELLE: WiSo-Fachwissen (Vertragsrecht, BGB) (Prüfungssatz ap-s26)
[/FRAGE]
[FRAGE]
ID: WISO-5-044
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
SITUATION: Kellner Luca Brandl verdient 2.200 € brutto.
FRAGE: Wie hoch ist sein Arbeitnehmeranteil zur Arbeitslosenversicherung bei
  2,6 % Gesamtbeitrag?
A) 28,60 €
B) 57,20 €
C) 26,40 €
D) 22,00 €
LOESUNG: A
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV):
  Arbeitnehmeranteil 1,3 % von 2.200 € = 28,60 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-1)
[/FRAGE]
[FRAGE]
ID: WISO-5-045
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Eine Kollegin von Kemal verdient 2.500 € im Monat und erhält im
  Dezember ein Weihnachtsgeld von 50 % eines Monatsentgelts. Wie hoch ist
  ihr Dezember-Brutto?
A) 2.500 €
B) 3.000 €
C) 3.750 €
D) 5.000 €
LOESUNG: C
ERKLAERUNG: Laut WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV): 2.500 € +
  1.250 € = 3.750 €.
QUELLE: WiSo-Fachwissen (Entgeltabrechnung, EStG/SGB IV) (Prüfungssatz tp-2)
[/FRAGE]
[FRAGE]
ID: WISO-5-046
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ENT
THEMA: Entgeltabrechnung
TYP: MC1
FRAGE: Eine Teilzeitkraft arbeitet 20 statt 40 Wochenstunden. Das
  Vollzeitentgelt beträgt 2.640 €. Wie hoch ist ihr Monatsentgelt?
A) 1.100 €
B) 1.540 €
C) 2.640 €
D) 1.320 €
LOESUNG: D
ERKLAERUNG: Laut § 4 TzBfG: Teilzeitkräfte erhalten das Entgelt anteilig:
  2.640 € × 20/40 = 1.320 € (Diskriminierungsverbot nach § 4 TzBfG).
QUELLE: § 4 TzBfG (Prüfungssatz tp-3)
[/FRAGE]
[FRAGE]
ID: WISO-5-047
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VWL
THEMA: Wirtschaftspolitik MC2
TYP: MC2
SITUATION: Im Unterricht wird das magische Viereck besprochen.
FRAGE: Welche zwei Ziele gehören zum magischen Viereck? (2 Antworten)
A) Gerechte Einkommensverteilung
B) Möglichst hohe Steuereinnahmen
C) Stabiles Preisniveau
D) Hoher Beschäftigungsstand
E) Ausgeglichener Staatshaushalt
LOESUNG: C, D
ERKLAERUNG: Laut Stabilitätsgesetz § 1 sind die Ziele: stabiles Preisniveau,
  hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht und
  stetiges, angemessenes Wirtschaftswachstum. Gerechte Einkommensverteilung
  und Umweltschutz ergänzen es zum magischen Sechseck.
QUELLE: Stabilitätsgesetz § 1
[/FRAGE]
[FRAGE]
ID: WISO-5-048
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-ARB
THEMA: Arbeitsvertrag MC2
TYP: MC2
SITUATION: Lea bekommt ihren ersten Arbeitsvertrag als Hotelfachfrau.
FRAGE: Welche zwei Angaben muss der Arbeitgeber nach dem Nachweisgesetz
  schriftlich festhalten? (2 Antworten)
A) Leas Religionszugehörigkeit
B) Leas Familienstand
C) Die Namen der Kollegen
D) Dauer des Erholungsurlaubs
E) Zusammensetzung und Höhe des Entgelts
LOESUNG: D, E
ERKLAERUNG: Laut Nachweisgesetz § 2 müssen u. a. Vertragsparteien, Beginn,
  Tätigkeit, Arbeitsort, Arbeitszeit, Entgelt, Urlaub und Kündigungsfristen
  schriftlich festgehalten werden. Religion oder Familienstand gehören nicht
  dazu.
QUELLE: Nachweisgesetz § 2
[/FRAGE]
[FRAGE]
ID: WISO-5-049
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-VER
THEMA: Effektiver Zins
TYP: RECHNEN
SITUATION: Ein Kredit über 2.000 € wird nach einem Jahr mit 2.150 €
  zurückgezahlt.
FRAGE: Wie hoch ist der Zinssatz pro Jahr?
EINHEIT: %
LOESUNG: 7,5
TOLERANZ: 0,1
TIPP: Zinssatz = Zinsen : Kapital x 100
ERKLAERUNG: Laut Zinsrechnung: 2.150 € – 2.000 € = 150 €; 150 € : 2.000 € x
  100 = 7,5 %.
QUELLE: Kaufmännisches Rechnen (Zinsrechnung)
[/FRAGE]
[FRAGE]
ID: WISO-5-050
LEVEL: 5
TAGS: WISO
BERUFE: WISO
BEREICH: WIS-SOZ
THEMA: Arbeitgeberkosten
TYP: RECHNEN
SITUATION: Bruttoentgelt 2.800,00 €. Der Arbeitgeber zahlt zusätzlich 21 %
  Sozialversicherungsanteile.
FRAGE: Wie hoch sind die Personalkosten des Arbeitgebers für diese Stelle im
  Monat?
EINHEIT: €
LOESUNG: 3.388,00
TOLERANZ: 0,01
TIPP: Personalkosten = Brutto + Arbeitgeberanteile
ERKLAERUNG: Laut SGB IV: 2.800,00 € x 21 % = 588,00 €; 2.800,00 € + 588,00 €
  = 3.388,00 €.
QUELLE: SGB IV / Lohnnebenkosten
[/FRAGE]

================================================================================
7. FACHWÖRTER (GLOSSAR)
================================================================================

Für das Fachwörter-Spiel im Übungsmodus (Regeln in 1.7). Erklärungen in
einfacher Sprache (etwa Niveau B1), Beispielsätze aus dem Arbeitsalltag.

[GLOSSAR]
BEREICH: HYG
NAME: Hygiene und Arbeitsschutz
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEGRIFF: HACCP
ARTIKEL: das
PLURAL: –
ERKLAERUNG: System, mit dem ein Betrieb Gefahren für Lebensmittel erkennt
  und an festen Punkten kontrolliert.
BEISPIEL: Unser HACCP-Konzept schreibt vor, die Kühltemperatur täglich zu
  messen.
---
BEGRIFF: Kritischer Kontrollpunkt (CCP)
ARTIKEL: der
PLURAL: die Kritischen Kontrollpunkte
ERKLAERUNG: Arbeitsschritt, an dem eine Gefahr sicher beseitigt werden muss,
  z. B. beim Erhitzen.
BEISPIEL: Das Garen auf 72 °C ist ein kritischer Kontrollpunkt.
---
BEGRIFF: Kreuzkontamination
ARTIKEL: die
PLURAL: die Kreuzkontaminationen
ERKLAERUNG: Keime oder Allergene gelangen von einem Lebensmittel auf ein
  anderes.
BEISPIEL: Getrennte Schneidbretter verhindern Kreuzkontamination.
---
BEGRIFF: Kerntemperatur
ARTIKEL: die
PLURAL: die Kerntemperaturen
ERKLAERUNG: Temperatur in der Mitte eines Lebensmittels.
BEISPIEL: Ich messe die Kerntemperatur mit dem Einstichthermometer.
---
BEGRIFF: Kühlkette
ARTIKEL: die
PLURAL: die Kühlketten
ERKLAERUNG: Ware bleibt vom Lieferanten bis zum Gast ohne Unterbrechung
  gekühlt.
BEISPIEL: Die Kühlkette darf bei der Warenannahme nicht unterbrochen werden.
---
BEGRIFF: Mindesthaltbarkeitsdatum (MHD)
ARTIKEL: das
PLURAL: die Mindesthaltbarkeitsdaten
ERKLAERUNG: Bis zu diesem Tag behält ein Lebensmittel sicher seine
  Eigenschaften.
BEISPIEL: Der Joghurt ist nach dem MHD oft noch gut.
---
BEGRIFF: Verbrauchsdatum
ARTIKEL: das
PLURAL: die Verbrauchsdaten
ERKLAERUNG: Nach diesem Tag darf ein leicht verderbliches Lebensmittel nicht
  mehr verwendet werden.
BEISPIEL: Das Hackfleisch hat das Verbrauchsdatum überschritten.
---
BEGRIFF: Allergen
ARTIKEL: das
PLURAL: die Allergene
ERKLAERUNG: Stoff, der bei manchen Menschen eine Allergie auslöst, z. B.
  Nüsse oder Milch.
BEISPIEL: Wir kennzeichnen alle 14 Hauptallergene auf der Karte.
---
BEGRIFF: Belehrung nach § 43 IfSG
ARTIKEL: die
PLURAL: die Belehrungen
ERKLAERUNG: Pflichtschulung vom Gesundheitsamt vor der ersten Arbeit mit
  Lebensmitteln.
BEISPIEL: Ohne Belehrung darf Ali nicht in der Küche arbeiten.
---
BEGRIFF: desinfizieren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Keime mit einem Mittel abtöten.
BEISPIEL: Nach dem Reinigen desinfizieren wir die Arbeitsfläche.
---
BEGRIFF: Schädling
ARTIKEL: der
PLURAL: die Schädlinge
ERKLAERUNG: Tier, das Lebensmittel verdirbt, z. B. Maus, Schabe oder Motte.
BEISPIEL: Im Lager wurden Schädlinge entdeckt.
---
BEGRIFF: Gefährdungsbeurteilung
ARTIKEL: die
PLURAL: die Gefährdungsbeurteilungen
ERKLAERUNG: Der Betrieb prüft, welche Gefahren es am Arbeitsplatz gibt, und
  plant Schutzmaßnahmen.
BEISPIEL: Die Gefährdungsbeurteilung zeigt: Rutschgefahr in der Spülküche.
---
BEGRIFF: Unterweisung
ARTIKEL: die
PLURAL: die Unterweisungen
ERKLAERUNG: Der Arbeitgeber erklärt Gefahren und richtiges Verhalten,
  mindestens einmal im Jahr.
BEISPIEL: Nach der Unterweisung unterschreibt jeder Mitarbeiter.
---
BEGRIFF: Feuerlöscher Klasse F
ARTIKEL: der
PLURAL: die Feuerlöscher
ERKLAERUNG: Spezieller Löscher für brennendes Speisefett und Öl.
BEISPIEL: Bei einem Fettbrand nehme ich den Feuerlöscher Klasse F.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WAR
NAME: Warenwirtschaft und Lager
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEGRIFF: Warenannahme
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Prüfung der gelieferten Ware auf Menge, Qualität und Temperatur.
BEISPIEL: Bei der Warenannahme vergleiche ich die Ware mit dem Lieferschein.
---
BEGRIFF: Lieferschein
ARTIKEL: der
PLURAL: die Lieferscheine
ERKLAERUNG: Papier vom Lieferanten, das zeigt, welche Ware geliefert wurde.
BEISPIEL: Fehlende Ware notiere ich auf dem Lieferschein.
---
BEGRIFF: Mängelrüge
ARTIKEL: die
PLURAL: die Mängelrügen
ERKLAERUNG: Meldung an den Lieferanten, dass die Ware fehlerhaft ist.
BEISPIEL: Wir schicken sofort eine Mängelrüge wegen der kaputten Eier.
---
BEGRIFF: FIFO
ARTIKEL: das
PLURAL: –
ERKLAERUNG: „First in – first out“: Ware, die zuerst kommt, wird zuerst
  verbraucht.
BEISPIEL: Nach FIFO stelle ich die neue Milch nach hinten.
---
BEGRIFF: Meldebestand
ARTIKEL: der
PLURAL: die Meldebestände
ERKLAERUNG: Bestand, bei dem neu bestellt werden muss.
BEISPIEL: Der Meldebestand für Mehl ist erreicht.
---
BEGRIFF: Mindestbestand
ARTIKEL: der
PLURAL: die Mindestbestände
ERKLAERUNG: Eiserne Reserve, die immer im Lager bleiben soll.
BEISPIEL: Der Mindestbestand an Kaffee beträgt 10 kg.
---
BEGRIFF: Inventur
ARTIKEL: die
PLURAL: die Inventuren
ERKLAERUNG: Zählen und Bewerten aller Waren im Lager zu einem Stichtag.
BEISPIEL: Am 31. Dezember machen wir Inventur.
---
BEGRIFF: Wareneinsatz
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Wert der verbrauchten Waren in einem Zeitraum.
BEISPIEL: Der Wareneinsatz in der Küche ist zu hoch.
---
BEGRIFF: Umschlagshäufigkeit
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahl, wie oft der Lagerbestand im Jahr verkauft und ersetzt
  wird.
BEISPIEL: Eine hohe Umschlagshäufigkeit bindet wenig Kapital.
---
BEGRIFF: Warenanforderungsschein
ARTIKEL: der
PLURAL: die Warenanforderungsscheine
ERKLAERUNG: Beleg, mit dem eine Abteilung Ware aus dem Lager holt.
BEISPIEL: Der Service füllt einen Warenanforderungsschein für Servietten
  aus.
---
BEGRIFF: Rückverfolgbarkeit
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Man kann nachweisen, woher eine Ware kommt und wohin sie
  geliefert wurde.
BEISPIEL: Wegen der Rückverfolgbarkeit heben wir die Lieferscheine auf.
---
BEGRIFF: Angebotsvergleich
ARTIKEL: der
PLURAL: die Angebotsvergleiche
ERKLAERUNG: Mehrere Angebote nach Preis, Qualität und Bedingungen
  vergleichen.
BEISPIEL: Der Angebotsvergleich zeigt: Lieferant B ist günstiger.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: KAL
NAME: Kalkulation und Rechnen
BERUFE: FKG-RS, FKG-SG, FKK, FMSG, HOFA, KHM, KOCH, REVA
BEGRIFF: Materialeinsatz
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Kosten der Lebensmittel oder Getränke für eine Portion.
BEISPIEL: Der Materialeinsatz für das Schnitzel beträgt 3,80 €.
---
BEGRIFF: Gemeinkosten
ARTIKEL: die (Pl.)
PLURAL: die Gemeinkosten
ERKLAERUNG: Kosten des Betriebs, die nicht direkt zu einem Gericht gehören,
  z. B. Miete, Strom, Personal.
BEISPIEL: Die Gemeinkosten betragen 160 % vom Materialeinsatz.
---
BEGRIFF: Selbstkosten
ARTIKEL: die (Pl.)
PLURAL: die Selbstkosten
ERKLAERUNG: Materialeinsatz plus Gemeinkosten.
BEISPIEL: Unter den Selbstkosten dürfen wir nicht verkaufen.
---
BEGRIFF: Nettopreis
ARTIKEL: der
PLURAL: die Nettopreise
ERKLAERUNG: Preis ohne Mehrwertsteuer.
BEISPIEL: Der Nettopreis ist die Grundlage für die Steuer.
---
BEGRIFF: Inklusivpreis
ARTIKEL: der
PLURAL: die Inklusivpreise
ERKLAERUNG: Endpreis für den Gast mit Bedienung und Mehrwertsteuer.
BEISPIEL: Auf der Karte stehen nur Inklusivpreise.
---
BEGRIFF: Kalkulationsfaktor
ARTIKEL: der
PLURAL: die Kalkulationsfaktoren
ERKLAERUNG: Zahl, mit der man den Materialeinsatz mal nimmt, um den
  Verkaufspreis zu erhalten.
BEISPIEL: Mit dem Kalkulationsfaktor 3,5 kostet das Gericht 21 €.
---
BEGRIFF: Mehrwertsteuer (Umsatzsteuer)
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Steuer auf den Verkaufspreis, die der Gast bezahlt.
BEISPIEL: Auf Getränke zahlen wir 19 % Mehrwertsteuer.
---
BEGRIFF: Rabatt
ARTIKEL: der
PLURAL: die Rabatte
ERKLAERUNG: Preisnachlass, z. B. für große Mengen.
BEISPIEL: Der Lieferant gibt uns 10 % Rabatt.
---
BEGRIFF: Skonto
ARTIKEL: das/der
PLURAL: die Skonti
ERKLAERUNG: Preisnachlass, wenn man schnell bezahlt.
BEISPIEL: Wenn wir in 10 Tagen zahlen, bekommen wir 2 % Skonto.
---
BEGRIFF: Bezugspreis
ARTIKEL: der
PLURAL: die Bezugspreise
ERKLAERUNG: Einkaufspreis plus Lieferkosten, minus Rabatt und Skonto.
BEISPIEL: Der Bezugspreis der Ware beträgt 730,60 €.
---
BEGRIFF: Garverlust
ARTIKEL: der
PLURAL: die Garverluste
ERKLAERUNG: Gewicht, das ein Lebensmittel beim Garen verliert.
BEISPIEL: Der Braten hat 25 % Garverlust.
---
BEGRIFF: Deckungsbeitrag
ARTIKEL: der
PLURAL: die Deckungsbeiträge
ERKLAERUNG: Umsatz minus variable Kosten; damit werden die Fixkosten
  bezahlt.
BEISPIEL: Der Deckungsbeitrag pro Zimmer beträgt 80 €.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: SER
NAME: Service und Gästebetreuung
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEGRIFF: Mise en place
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Alle Vorbereitungen vor dem Service.
BEISPIEL: Vor dem Mittagsservice machen wir die Mise en place.
---
BEGRIFF: Gedeck
ARTIKEL: das
PLURAL: die Gedecke
ERKLAERUNG: Alles, was für einen Gast auf dem Tisch liegt: Besteck, Glas,
  Serviette.
BEISPIEL: Ich decke 40 Gedecke für die Feier ein.
---
BEGRIFF: Grundgedeck
ARTIKEL: das
PLURAL: die Grundgedecke
ERKLAERUNG: Einfaches Gedeck mit Messer, Gabel, Serviette und Glas.
BEISPIEL: Das Grundgedeck wird beim Bestellen ergänzt.
---
BEGRIFF: Tellerservice
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Die Speisen werden in der Küche auf Tellern angerichtet und so
  serviert.
BEISPIEL: Beim Tellerservice sehen alle Portionen gleich aus.
---
BEGRIFF: Plattenservice
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Die Speisen kommen auf Platten und werden am Tisch vorgelegt.
BEISPIEL: Beim Plattenservice legt die Servicekraft vor.
---
BEGRIFF: Guéridon
ARTIKEL: der
PLURAL: die Guéridons
ERKLAERUNG: Beistelltisch, an dem vor dem Gast gearbeitet wird, z. B. beim
  Tranchieren.
BEISPIEL: Der Kellner filetiert den Fisch am Guéridon.
---
BEGRIFF: Menükarte
ARTIKEL: die
PLURAL: die Menükarten
ERKLAERUNG: Karte mit der Speisenfolge eines Menüs.
BEISPIEL: Auf der Menükarte steht das Hochzeitsmenü.
---
BEGRIFF: Reklamation
ARTIKEL: die
PLURAL: die Reklamationen
ERKLAERUNG: Beschwerde eines Gastes über einen Fehler.
BEISPIEL: Ich nehme die Reklamation ruhig entgegen.
---
BEGRIFF: Aperitif
ARTIKEL: der
PLURAL: die Aperitifs
ERKLAERUNG: Getränk vor dem Essen, das Appetit macht.
BEISPIEL: Als Aperitif empfehle ich einen trockenen Sekt.
---
BEGRIFF: Digestif
ARTIKEL: der
PLURAL: die Digestifs
ERKLAERUNG: Getränk nach dem Essen, z. B. ein Obstbrand.
BEISPIEL: Zum Abschluss bestellt der Gast einen Digestif.
---
BEGRIFF: Tranchieren
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Fleisch oder Geflügel fachgerecht in Scheiben schneiden.
BEISPIEL: Das Tranchieren der Ente geschieht am Tisch.
---
BEGRIFF: Gästekorrespondenz
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Schriftlicher Kontakt mit Gästen, z. B. Angebot oder
  Bestätigung.
BEISPIEL: Die Reservierungsbestätigung gehört zur Gästekorrespondenz.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: GET
NAME: Getränkekunde
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEGRIFF: Prädikatswein
ARTIKEL: der
PLURAL: die Prädikatsweine
ERKLAERUNG: Deutscher Wein der höchsten Qualitätsstufe, z. B. Kabinett oder
  Spätlese.
BEISPIEL: Die Spätlese ist ein Prädikatswein.
---
BEGRIFF: Rebsorte
ARTIKEL: die
PLURAL: die Rebsorten
ERKLAERUNG: Sorte der Weintraube, z. B. Riesling oder Spätburgunder.
BEISPIEL: Riesling ist die wichtigste Rebsorte in Deutschland.
---
BEGRIFF: Dekantieren
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Wein vorsichtig in eine Karaffe umgießen, damit der Bodensatz
  zurückbleibt.
BEISPIEL: Den alten Rotwein muss ich dekantieren.
---
BEGRIFF: Spirituose
ARTIKEL: die
PLURAL: die Spirituosen
ERKLAERUNG: Getränk mit viel Alkohol, mindestens 15 % vol.
BEISPIEL: Whisky und Obstbrand sind Spirituosen.
---
BEGRIFF: Obstbrand
ARTIKEL: der
PLURAL: die Obstbrände
ERKLAERUNG: Spirituose, die aus vergorenem Obst gebrannt wird.
BEISPIEL: Kirschwasser ist ein Obstbrand.
---
BEGRIFF: Likör
ARTIKEL: der
PLURAL: die Liköre
ERKLAERUNG: Süße Spirituose mit Zucker und Aromen.
BEISPIEL: Eierlikör passt gut zum Dessert.
---
BEGRIFF: Schankanlage
ARTIKEL: die
PLURAL: die Schankanlagen
ERKLAERUNG: Gerät zum Zapfen von Bier aus dem Fass.
BEISPIEL: Die Schankanlage wird regelmäßig gereinigt.
---
BEGRIFF: Schankverlust
ARTIKEL: der
PLURAL: die Schankverluste
ERKLAERUNG: Bier, das beim Zapfen verloren geht.
BEISPIEL: Wir rechnen mit 4 % Schankverlust.
---
BEGRIFF: Barista
ARTIKEL: der/die
PLURAL: die Baristas
ERKLAERUNG: Fachkraft für die Zubereitung von Kaffee.
BEISPIEL: Unsere Barista macht den besten Cappuccino.
---
BEGRIFF: Espresso
ARTIKEL: der
PLURAL: die Espressi
ERKLAERUNG: Starker Kaffee, mit Druck in etwa 25 Sekunden zubereitet.
BEISPIEL: Der Espresso hat eine braune Crema.
---
BEGRIFF: Mineralwasser
ARTIKEL: das
PLURAL: die Mineralwässer
ERKLAERUNG: Wasser aus einer amtlich anerkannten unterirdischen Quelle.
BEISPIEL: Natürliches Mineralwasser kommt direkt aus der Quelle.
---
BEGRIFF: alkoholfrei
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Getränk mit höchstens 0,5 % vol Alkohol.
BEISPIEL: Das alkoholfreie Bier ist ideal für Autofahrer.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: VER
NAME: Verkauf und Recht im Service
BERUFE: FKG-RS, FKG-SG, FMSG, HOFA, KHM, REVA
BEGRIFF: Upselling
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Dem Gast eine höherwertige Leistung empfehlen.
BEISPIEL: Durch Upselling verkauft Tim den besseren Wein.
---
BEGRIFF: Empfehlung
ARTIKEL: die
PLURAL: die Empfehlungen
ERKLAERUNG: Vorschlag an den Gast, was zu seinem Wunsch passt.
BEISPIEL: Meine Empfehlung heute ist der Zander.
---
BEGRIFF: Preisangabenverordnung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Gesetz, nach dem Endpreise mit allen Steuern angegeben werden
  müssen.
BEISPIEL: Nach der Preisangabenverordnung muss die Karte am Eingang hängen.
---
BEGRIFF: Jugendschutzgesetz
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Gesetz, das Kinder und Jugendliche schützt, z. B. beim Alkohol.
BEISPIEL: Nach dem Jugendschutzgesetz bekommt ein 15-Jähriger keinen Wein.
---
BEGRIFF: Bewirtungsbeleg
ARTIKEL: der
PLURAL: die Bewirtungsbelege
ERKLAERUNG: Rechnung für ein Geschäftsessen, die der Gast beim Finanzamt
  einreicht.
BEISPIEL: Der Geschäftskunde möchte einen Bewirtungsbeleg.
---
BEGRIFF: Kassenbon
ARTIKEL: der
PLURAL: die Kassenbons
ERKLAERUNG: Beleg aus der Kasse, den der Gast bekommt.
BEISPIEL: Jeder Gast erhält einen Kassenbon.
---
BEGRIFF: Trinkgeld
ARTIKEL: das
PLURAL: die Trinkgelder
ERKLAERUNG: Freiwilliges Geld vom Gast für gute Bedienung.
BEISPIEL: Das Trinkgeld ist für Angestellte steuerfrei.
---
BEGRIFF: Verkaufsgespräch
ARTIKEL: das
PLURAL: die Verkaufsgespräche
ERKLAERUNG: Gespräch, in dem man den Gast berät und etwas verkauft.
BEISPIEL: Im Verkaufsgespräch frage ich nach den Wünschen des Gastes.
---
BEGRIFF: Zusatzverkauf
ARTIKEL: der
PLURAL: die Zusatzverkäufe
ERKLAERUNG: Verkauf einer zusätzlichen Leistung, z. B. Dessert oder Kaffee.
BEISPIEL: Der Zusatzverkauf von Desserts erhöht den Umsatz.
---
BEGRIFF: Gastgeberrolle
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Haltung, Gäste freundlich und aufmerksam zu betreuen.
BEISPIEL: In der Gastgeberrolle begrüße ich jeden Gast persönlich.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: SYS
NAME: Systemgastronomie
BERUFE: FKG-SG, FMSG
BEGRIFF: Franchise
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Ein Unternehmer nutzt gegen Gebühr Marke und Konzept einer
  anderen Firma.
BEISPIEL: Unsere Filiale ist ein Franchise.
---
BEGRIFF: Franchisenehmer
ARTIKEL: der
PLURAL: die Franchisenehmer
ERKLAERUNG: Selbstständiger Unternehmer, der ein Franchise führt.
BEISPIEL: Der Franchisenehmer zahlt eine monatliche Gebühr.
---
BEGRIFF: Systemstandard
ARTIKEL: der
PLURAL: die Systemstandards
ERKLAERUNG: Feste Regel, wie etwas überall gleich gemacht wird.
BEISPIEL: Laut Systemstandard kommen zwei Gurkenscheiben auf den Burger.
---
BEGRIFF: Haltezeit
ARTIKEL: die
PLURAL: die Haltezeiten
ERKLAERUNG: Zeit, in der ein fertiges Produkt verkauft werden darf.
BEISPIEL: Die Haltezeit für Pommes beträgt 7 Minuten.
---
BEGRIFF: Durchschnittsbon
ARTIKEL: der
PLURAL: die Durchschnittsbons
ERKLAERUNG: Umsatz geteilt durch die Zahl der Bestellungen.
BEISPIEL: Der Durchschnittsbon liegt bei 9,50 €.
---
BEGRIFF: Prime Costs
ARTIKEL: die (Pl.)
PLURAL: die Prime Costs
ERKLAERUNG: Wareneinsatz und Personalkosten zusammen.
BEISPIEL: Die Prime Costs sollen unter 60 % liegen.
---
BEGRIFF: Drive-in
ARTIKEL: der
PLURAL: die Drive-ins
ERKLAERUNG: Verkauf an Gäste, die im Auto bleiben.
BEISPIEL: Im Drive-in zählt jede Sekunde.
---
BEGRIFF: Außer-Haus-Verkauf
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Speisen werden zum Mitnehmen verkauft.
BEISPIEL: Der Außer-Haus-Verkauf ist am Abend stark.
---
BEGRIFF: Produktivität
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Umsatz pro Mitarbeiterstunde.
BEISPIEL: Die Produktivität lag gestern bei 70 €.
---
BEGRIFF: Schichtführer
ARTIKEL: der
PLURAL: die Schichtführer
ERKLAERUNG: Mitarbeiter, der eine Schicht leitet.
BEISPIEL: Der Schichtführer teilt die Stationen ein.
---
BEGRIFF: Leasing
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Ein Gerät wird gemietet statt gekauft.
BEISPIEL: Die neue Fritteuse ist geleast.
---
BEGRIFF: Checkliste
ARTIKEL: die
PLURAL: die Checklisten
ERKLAERUNG: Liste mit Aufgaben, die man abhakt.
BEISPIEL: Die Öffnungs-Checkliste beginnt mit den Temperaturen.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: VEA
NAME: Veranstaltungen
BERUFE: HOFA, KHM, REVA
BEGRIFF: Bankett
ARTIKEL: das
PLURAL: die Banketts
ERKLAERUNG: Festessen für eine größere Gruppe.
BEISPIEL: Am Samstag haben wir ein Bankett mit 120 Gästen.
---
BEGRIFF: Function Sheet
ARTIKEL: das
PLURAL: die Function Sheets
ERKLAERUNG: Informationsblatt mit allen Details einer Veranstaltung für alle
  Abteilungen.
BEISPIEL: Das Function Sheet liegt in Küche und Service aus.
---
BEGRIFF: Tafelform
ARTIKEL: die
PLURAL: die Tafelformen
ERKLAERUNG: Form, in der Tische zu einer großen Tafel gestellt werden, z. B.
  U-Form.
BEISPIEL: Für die Hochzeit wählen wir die Tafelform T.
---
BEGRIFF: Bestuhlung
ARTIKEL: die
PLURAL: die Bestuhlungen
ERKLAERUNG: Anordnung der Stühle in einem Raum, z. B. Reihen oder
  parlamentarisch.
BEISPIEL: Für den Vortrag nehmen wir Reihenbestuhlung.
---
BEGRIFF: Stehempfang
ARTIKEL: der
PLURAL: die Stehempfänge
ERKLAERUNG: Empfang, bei dem die Gäste stehen und Häppchen bekommen.
BEISPIEL: Vor dem Essen gibt es einen Stehempfang.
---
BEGRIFF: Getränkepauschale
ARTIKEL: die
PLURAL: die Getränkepauschalen
ERKLAERUNG: Fester Preis pro Person für alle Getränke in einer bestimmten
  Zeit.
BEISPIEL: Die Getränkepauschale gilt bis Mitternacht.
---
BEGRIFF: Option
ARTIKEL: die
PLURAL: die Optionen
ERKLAERUNG: Vorläufige Reservierung bis zu einem bestimmten Datum.
BEISPIEL: Der Kunde hat den Saal bis Freitag als Option.
---
BEGRIFF: Stornierung
ARTIKEL: die
PLURAL: die Stornierungen
ERKLAERUNG: Absage einer gebuchten Leistung.
BEISPIEL: Bei Stornierung unter 14 Tagen fallen Gebühren an.
---
BEGRIFF: Anzahlung
ARTIKEL: die
PLURAL: die Anzahlungen
ERKLAERUNG: Teil des Preises, der vorher bezahlt wird.
BEISPIEL: Für die Hochzeit zahlen wir 30 % Anzahlung.
---
BEGRIFF: Tagungspauschale
ARTIKEL: die
PLURAL: die Tagungspauschalen
ERKLAERUNG: Fester Preis pro Teilnehmer für Raum, Technik und Verpflegung.
BEISPIEL: Die Tagungspauschale enthält zwei Kaffeepausen.
---
BEGRIFF: Protokoll (Rangordnung)
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Regeln, wer bei offiziellen Anlässen wo sitzt.
BEISPIEL: Nach dem Protokoll sitzt der Ehrengast rechts vom Gastgeber.
---
BEGRIFF: Debriefing
ARTIKEL: das
PLURAL: die Debriefings
ERKLAERUNG: Besprechung nach der Veranstaltung: Was lief gut, was nicht?
BEISPIEL: Im Debriefing sammeln wir Verbesserungen.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: SPE
NAME: Speisen und Küchentechnik
BERUFE: FKK, KOCH
BEGRIFF: Mise en place (Küche)
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Vorbereitung aller Zutaten und Geräte vor dem Kochen.
BEISPIEL: Meine Mise en place ist fertig, der Service kann beginnen.
---
BEGRIFF: blanchieren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Kurz in kochendes Wasser geben und danach in Eiswasser
  abschrecken.
BEISPIEL: Ich blanchiere die Bohnen eine Minute.
---
BEGRIFF: pochieren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: In Flüssigkeit knapp unter dem Siedepunkt garen.
BEISPIEL: Den Lachs pochiere ich bei 80 °C.
---
BEGRIFF: dünsten
ARTIKEL: –
PLURAL: –
ERKLAERUNG: In wenig Flüssigkeit oder im eigenen Saft mit Deckel garen.
BEISPIEL: Das Gemüse wird kurz gedünstet.
---
BEGRIFF: schmoren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Erst anbraten, dann zugedeckt in wenig Flüssigkeit langsam
  garen.
BEISPIEL: Die Rinderschulter schmort drei Stunden.
---
BEGRIFF: glasieren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Mit Butter, Zucker und wenig Flüssigkeit garen, bis ein
  glänzender Überzug entsteht.
BEISPIEL: Ich glasiere die Möhren.
---
BEGRIFF: legieren
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Suppe oder Sauce mit Eigelb und Sahne verfeinern und binden.
BEISPIEL: Die Suppe wird legiert und nicht mehr gekocht.
---
BEGRIFF: Fond
ARTIKEL: der
PLURAL: die Fonds
ERKLAERUNG: Kräftige Brühe aus Knochen oder Gemüse als Grundlage für Saucen.
BEISPIEL: Aus dem Kalbsfond wird die Sauce.
---
BEGRIFF: Mehlschwitze
ARTIKEL: die
PLURAL: die Mehlschwitzen
ERKLAERUNG: Fett und Mehl zusammen angeschwitzt, zum Binden von Saucen.
BEISPIEL: Die Béchamel binde ich mit einer Mehlschwitze.
---
BEGRIFF: Emulsion
ARTIKEL: die
PLURAL: die Emulsionen
ERKLAERUNG: Feine Mischung aus Fett und Wasser, z. B. Mayonnaise.
BEISPIEL: Hollandaise ist eine warme Emulsion.
---
BEGRIFF: Garnitur
ARTIKEL: die
PLURAL: die Garnituren
ERKLAERUNG: Beilage oder Dekoration, die zum Gericht gehört.
BEISPIEL: Die Garnitur besteht aus Kräutern und Tomaten.
---
BEGRIFF: Mirepoix
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Gewürfeltes Röstgemüse aus Zwiebeln, Möhren und Sellerie.
BEISPIEL: Für den braunen Fond röste ich Mirepoix an.
---
BEGRIFF: Sous-vide
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Vakuumiert im Wasserbad bei genauer Temperatur garen.
BEISPIEL: Das Rinderfilet gart sous-vide bei 56 °C.
---
BEGRIFF: Regenerieren
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Vorgegarte, gekühlte Speisen wieder auf Serviertemperatur
  bringen.
BEISPIEL: Im Bankett regenerieren wir die Beilagen im Kombidämpfer.
---
BEGRIFF: Posten
ARTIKEL: der
PLURAL: die Posten
ERKLAERUNG: Arbeitsplatz in der Küche mit festen Aufgaben, z. B. Saucier.
BEISPIEL: Heute arbeite ich auf dem Posten Entremetier.
---
BEGRIFF: Rezeptur
ARTIKEL: die
PLURAL: die Rezepturen
ERKLAERUNG: Genaue Liste der Zutaten und Arbeitsschritte für ein Gericht.
BEISPIEL: Nach der Rezeptur brauche ich 200 g Butter.
---
BEGRIFF: anrichten
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Speisen schön auf dem Teller oder der Platte verteilen.
BEISPIEL: Ich richte den Fisch auf dem warmen Teller an.
---
BEGRIFF: vegan
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Ohne alle tierischen Produkte, also auch ohne Milch, Ei und
  Honig.
BEISPIEL: Das vegane Dessert ist mit Agar-Agar gebunden.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: HOT
NAME: Hotelbetrieb
BERUFE: HOFA, KHM
BEGRIFF: Front Office
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Empfangsbereich des Hotels mit Rezeption.
BEISPIEL: Das Front Office ist rund um die Uhr besetzt.
---
BEGRIFF: Housekeeping
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Abteilung für Reinigung und Pflege der Zimmer.
BEISPIEL: Das Housekeeping meldet Zimmer 214 als sauber.
---
BEGRIFF: Check-in
ARTIKEL: der
PLURAL: die Check-ins
ERKLAERUNG: Anmeldung des Gastes bei der Ankunft.
BEISPIEL: Beim Check-in bekommt der Gast den Schlüssel.
---
BEGRIFF: Check-out
ARTIKEL: der
PLURAL: die Check-outs
ERKLAERUNG: Abmeldung und Bezahlung bei der Abreise.
BEISPIEL: Der Check-out ist bis 11 Uhr möglich.
---
BEGRIFF: Meldeschein
ARTIKEL: der
PLURAL: die Meldescheine
ERKLAERUNG: Formular, das ausländische Gäste bei der Ankunft ausfüllen.
BEISPIEL: Der Gast aus Spanien unterschreibt den Meldeschein.
---
BEGRIFF: No-Show
ARTIKEL: der
PLURAL: die No-Shows
ERKLAERUNG: Gast, der reserviert hat, aber ohne Absage nicht kommt.
BEISPIEL: Gestern hatten wir zwei No-Shows.
---
BEGRIFF: Überbuchung
ARTIKEL: die
PLURAL: die Überbuchungen
ERKLAERUNG: Es sind mehr Zimmer verkauft, als vorhanden sind.
BEISPIEL: Wegen der Überbuchung schicken wir einen Gast ins Nachbarhotel.
---
BEGRIFF: Belegung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Anteil der verkauften Zimmer an allen Zimmern in Prozent.
BEISPIEL: Die Belegung liegt heute bei 85 %.
---
BEGRIFF: ADR
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Durchschnittlicher Zimmerpreis: Logisumsatz geteilt durch
  verkaufte Zimmer.
BEISPIEL: Die ADR ist auf 112 € gestiegen.
---
BEGRIFF: RevPAR
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Logisumsatz geteilt durch alle verfügbaren Zimmer.
BEISPIEL: Der RevPAR zeigt, wie gut das Hotel verdient.
---
BEGRIFF: Revenue Management
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Preise und Verkauf so steuern, dass der Umsatz am höchsten ist.
BEISPIEL: Im Revenue Management erhöhen wir die Preise zur Messe.
---
BEGRIFF: Kontingent
ARTIKEL: das
PLURAL: die Kontingente
ERKLAERUNG: Feste Zahl an Zimmern für einen Partner, z. B. einen
  Reiseveranstalter.
BEISPIEL: Das Reisebüro hat ein Kontingent von 20 Zimmern.
---
BEGRIFF: Arrangement
ARTIKEL: das
PLURAL: die Arrangements
ERKLAERUNG: Paket aus mehreren Leistungen zu einem Preis.
BEISPIEL: Das Wellness-Arrangement enthält zwei Massagen.
---
BEGRIFF: Halbpension
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Übernachtung mit Frühstück und einer weiteren Mahlzeit.
BEISPIEL: Die Familie bucht Halbpension.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-AUS
NAME: Berufsausbildung
BERUFE: WISO
BEGRIFF: Ausbildungsvertrag
ARTIKEL: der
PLURAL: die Ausbildungsverträge
ERKLAERUNG: Schriftlicher Vertrag zwischen Betrieb und Auszubildendem.
BEISPIEL: Im Ausbildungsvertrag steht die Dauer der Probezeit.
---
BEGRIFF: Probezeit
ARTIKEL: die
PLURAL: die Probezeiten
ERKLAERUNG: Anfangszeit der Ausbildung (1–4 Monate), in der beide Seiten
  ohne Grund kündigen können.
BEISPIEL: In der Probezeit kann ich jederzeit kündigen.
---
BEGRIFF: Ausbildungsnachweis
ARTIKEL: der
PLURAL: die Ausbildungsnachweise
ERKLAERUNG: Heft oder Datei, in die der Azubi seine Tätigkeiten schreibt.
BEISPIEL: Ohne Ausbildungsnachweis werde ich nicht zur Prüfung zugelassen.
---
BEGRIFF: duales System
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Ausbildung an zwei Lernorten: Betrieb und Berufsschule.
BEISPIEL: Im dualen System lerne ich im Hotel und in der Schule.
---
BEGRIFF: Ausbildungsvergütung
ARTIKEL: die
PLURAL: die Ausbildungsvergütungen
ERKLAERUNG: Monatliches Geld für den Azubi, steigt jedes Jahr.
BEISPIEL: Meine Ausbildungsvergütung wird am Monatsende gezahlt.
---
BEGRIFF: Ausbildungsrahmenplan
ARTIKEL: der
PLURAL: die Ausbildungsrahmenpläne
ERKLAERUNG: Plan, welche Inhalte der Betrieb vermitteln muss.
BEISPIEL: Laut Ausbildungsrahmenplan lerne ich auch die Rezeption kennen.
---
BEGRIFF: zuständige Stelle
ARTIKEL: die
PLURAL: die zuständigen Stellen
ERKLAERUNG: Kammer, die die Ausbildung überwacht, im Gastgewerbe die IHK.
BEISPIEL: Die zuständige Stelle trägt meinen Vertrag ein.
---
BEGRIFF: Berufsbildungsgesetz (BBiG)
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Gesetz mit den wichtigsten Regeln zur Berufsausbildung.
BEISPIEL: Das BBiG regelt Rechte und Pflichten in der Ausbildung.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-ARB
NAME: Arbeitsrecht
BERUFE: WISO
BEGRIFF: Arbeitsvertrag
ARTIKEL: der
PLURAL: die Arbeitsverträge
ERKLAERUNG: Vertrag über Arbeit gegen Lohn.
BEISPIEL: Nach der Ausbildung bekomme ich einen Arbeitsvertrag.
---
BEGRIFF: Kündigungsfrist
ARTIKEL: die
PLURAL: die Kündigungsfristen
ERKLAERUNG: Zeit zwischen Kündigung und Ende des Arbeitsverhältnisses.
BEISPIEL: Die Kündigungsfrist beträgt vier Wochen.
---
BEGRIFF: Abmahnung
ARTIKEL: die
PLURAL: die Abmahnungen
ERKLAERUNG: Schriftliche Warnung bei Fehlverhalten mit Hinweis auf
  Kündigung.
BEISPIEL: Nach dem dritten Zuspätkommen bekam er eine Abmahnung.
---
BEGRIFF: Arbeitszeugnis
ARTIKEL: das
PLURAL: die Arbeitszeugnisse
ERKLAERUNG: Schriftliche Bescheinigung über Tätigkeit und Leistung.
BEISPIEL: Das qualifizierte Arbeitszeugnis bewertet auch die Leistung.
---
BEGRIFF: Kündigungsschutz
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Regeln, die vor einer ungerechten Kündigung schützen.
BEISPIEL: Nach sechs Monaten gilt der Kündigungsschutz.
---
BEGRIFF: befristet
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Nur für eine bestimmte Zeit gültig.
BEISPIEL: Mein erster Vertrag ist auf ein Jahr befristet.
---
BEGRIFF: Arbeitsgericht
ARTIKEL: das
PLURAL: die Arbeitsgerichte
ERKLAERUNG: Gericht für Streit zwischen Arbeitnehmer und Arbeitgeber.
BEISPIEL: Sie klagt beim Arbeitsgericht gegen die Kündigung.
---
BEGRIFF: Weisungsrecht
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Recht des Arbeitgebers, Arbeit, Ort und Zeit näher festzulegen.
BEISPIEL: Durch das Weisungsrecht kann der Chef mich auf die Etage schicken.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-SCH
NAME: Arbeits- und Jugendschutz
BERUFE: WISO
BEGRIFF: Jugendarbeitsschutzgesetz (JArbSchG)
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Gesetz, das Arbeitnehmer unter 18 Jahren besonders schützt.
BEISPIEL: Laut JArbSchG darf Tim höchstens 8 Stunden arbeiten.
---
BEGRIFF: Ruhepause
ARTIKEL: die
PLURAL: die Ruhepausen
ERKLAERUNG: Pause während der Arbeit, in der man nicht arbeiten muss.
BEISPIEL: Nach 6 Stunden steht mir eine Ruhepause zu.
---
BEGRIFF: Ruhezeit
ARTIKEL: die
PLURAL: die Ruhezeiten
ERKLAERUNG: Freie Zeit zwischen zwei Arbeitstagen.
BEISPIEL: Zwischen den Schichten liegen 11 Stunden Ruhezeit.
---
BEGRIFF: Mutterschutz
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Schutz für schwangere Frauen und junge Mütter bei der Arbeit.
BEISPIEL: Im Mutterschutz darf sie nicht arbeiten.
---
BEGRIFF: Arbeitsunfall
ARTIKEL: der
PLURAL: die Arbeitsunfälle
ERKLAERUNG: Unfall bei der Arbeit oder auf dem Weg dorthin.
BEISPIEL: Der Sturz auf dem Arbeitsweg gilt als Arbeitsunfall.
---
BEGRIFF: Berufsgenossenschaft
ARTIKEL: die
PLURAL: die Berufsgenossenschaften
ERKLAERUNG: Träger der gesetzlichen Unfallversicherung.
BEISPIEL: Die Berufsgenossenschaft zahlt nach dem Arbeitsunfall.
---
BEGRIFF: Erstuntersuchung
ARTIKEL: die
PLURAL: die Erstuntersuchungen
ERKLAERUNG: Arztbesuch, den Jugendliche vor Arbeitsbeginn brauchen.
BEISPIEL: Ohne Erstuntersuchung darf die 16-Jährige nicht anfangen.
---
BEGRIFF: Arbeitszeitgesetz (ArbZG)
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Gesetz über Höchstarbeitszeit, Pausen und Ruhezeiten für
  Erwachsene.
BEISPIEL: Laut ArbZG sind 10 Stunden am Tag die Grenze.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-ENT
NAME: Entgelt und Lohnabrechnung
BERUFE: WISO
BEGRIFF: Bruttoentgelt
ARTIKEL: das
PLURAL: die Bruttoentgelte
ERKLAERUNG: Lohn vor allen Abzügen.
BEISPIEL: Mein Bruttoentgelt beträgt 2.300 €.
---
BEGRIFF: Nettoentgelt
ARTIKEL: das
PLURAL: die Nettoentgelte
ERKLAERUNG: Lohn nach Abzug von Steuern und Sozialversicherung.
BEISPIEL: Auf mein Konto kommt das Nettoentgelt.
---
BEGRIFF: Lohnsteuer
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Steuer auf den Arbeitslohn, die der Arbeitgeber abführt.
BEISPIEL: Die Lohnsteuer hängt von der Steuerklasse ab.
---
BEGRIFF: Steuerklasse
ARTIKEL: die
PLURAL: die Steuerklassen
ERKLAERUNG: Gruppe, die die Höhe der Lohnsteuer bestimmt, z. B. I für
  Ledige.
BEISPIEL: Als Lediger habe ich Steuerklasse I.
---
BEGRIFF: Mindestlohn
ARTIKEL: der
PLURAL: die Mindestlöhne
ERKLAERUNG: Gesetzlicher Lohn, der pro Stunde mindestens gezahlt werden
  muss.
BEISPIEL: Der Mindestlohn beträgt 2026 13,90 €.
---
BEGRIFF: Zuschlag
ARTIKEL: der
PLURAL: die Zuschläge
ERKLAERUNG: Zusätzliches Geld, z. B. für Nacht- oder Sonntagsarbeit.
BEISPIEL: Für Sonntagsarbeit bekomme ich einen Zuschlag.
---
BEGRIFF: Lohnabrechnung
ARTIKEL: die
PLURAL: die Lohnabrechnungen
ERKLAERUNG: Monatliche Übersicht über Lohn und Abzüge.
BEISPIEL: Ich prüfe jeden Monat meine Lohnabrechnung.
---
BEGRIFF: vermögenswirksame Leistungen
ARTIKEL: die (Pl.)
PLURAL: –
ERKLAERUNG: Geld vom Arbeitgeber zum Sparen, z. B. in einem Bausparvertrag.
BEISPIEL: Der Betrieb zahlt 40 € vermögenswirksame Leistungen.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-SOZ
NAME: Sozialversicherung
BERUFE: WISO
BEGRIFF: Sozialversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Gesetzliche Versicherung gegen große Lebensrisiken.
BEISPIEL: Die Sozialversicherung hat fünf Zweige.
---
BEGRIFF: Krankenversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahlt Arzt, Medikamente und Krankengeld.
BEISPIEL: Die Krankenversicherung zahlt meinen Arztbesuch.
---
BEGRIFF: Rentenversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahlt Geld im Alter oder bei Erwerbsminderung.
BEISPIEL: Für meine Rente zahle ich in die Rentenversicherung ein.
---
BEGRIFF: Arbeitslosenversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahlt Arbeitslosengeld, wenn man die Arbeit verliert.
BEISPIEL: Nach der Kündigung zahlt die Arbeitslosenversicherung.
---
BEGRIFF: Pflegeversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahlt, wenn ein Mensch dauerhaft Pflege braucht.
BEISPIEL: Die Pflegeversicherung hilft der Oma im Pflegeheim.
---
BEGRIFF: Unfallversicherung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Zahlt nach Arbeitsunfällen; den Beitrag zahlt nur der
  Arbeitgeber.
BEISPIEL: Die Unfallversicherung übernimmt die Reha.
---
BEGRIFF: Generationenvertrag
ARTIKEL: der
PLURAL: –
ERKLAERUNG: Die Arbeitenden von heute zahlen die Renten der heutigen
  Rentner.
BEISPIEL: Der Generationenvertrag gerät durch weniger junge Menschen unter
  Druck.
---
BEGRIFF: Beitragsbemessungsgrenze
ARTIKEL: die
PLURAL: die Beitragsbemessungsgrenzen
ERKLAERUNG: Höchstbetrag des Lohns, von dem Beiträge berechnet werden.
BEISPIEL: Über der Beitragsbemessungsgrenze steigt der Beitrag nicht mehr.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-MIT
NAME: Mitbestimmung und Tarif
BERUFE: WISO
BEGRIFF: Betriebsrat
ARTIKEL: der
PLURAL: die Betriebsräte
ERKLAERUNG: Gewählte Vertretung der Arbeitnehmer im Betrieb.
BEISPIEL: Der Betriebsrat spricht beim Dienstplan mit.
---
BEGRIFF: Jugend- und Auszubildendenvertretung (JAV)
ARTIKEL: die
PLURAL: die JAVs
ERKLAERUNG: Vertretung der jungen Beschäftigten und Azubis im Betrieb.
BEISPIEL: Die JAV kümmert sich um die Probleme der Azubis.
---
BEGRIFF: Tarifvertrag
ARTIKEL: der
PLURAL: die Tarifverträge
ERKLAERUNG: Vertrag zwischen Gewerkschaft und Arbeitgeberverband über Lohn
  und Arbeitsbedingungen.
BEISPIEL: Laut Tarifvertrag gibt es Urlaubsgeld.
---
BEGRIFF: Gewerkschaft
ARTIKEL: die
PLURAL: die Gewerkschaften
ERKLAERUNG: Zusammenschluss von Arbeitnehmern, im Gastgewerbe z. B. die NGG.
BEISPIEL: Die Gewerkschaft verhandelt höhere Löhne.
---
BEGRIFF: Streik
ARTIKEL: der
PLURAL: die Streiks
ERKLAERUNG: Arbeitnehmer legen gemeinsam die Arbeit nieder, um Forderungen
  durchzusetzen.
BEISPIEL: Vor dem Streik gibt es eine Urabstimmung.
---
BEGRIFF: Friedenspflicht
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Während ein Tarifvertrag gilt, darf nicht gestreikt werden.
BEISPIEL: Wegen der Friedenspflicht ist jetzt kein Streik erlaubt.
---
BEGRIFF: Betriebsvereinbarung
ARTIKEL: die
PLURAL: die Betriebsvereinbarungen
ERKLAERUNG: Vertrag zwischen Betriebsrat und Arbeitgeber für den Betrieb.
BEISPIEL: Die Pausenregelung steht in einer Betriebsvereinbarung.
---
BEGRIFF: Mitbestimmung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Recht der Arbeitnehmervertretung, bei Entscheidungen
  mitzuentscheiden.
BEISPIEL: Bei der Arbeitszeit gibt es Mitbestimmung.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-VER
NAME: Verbraucher und Verträge
BERUFE: WISO
BEGRIFF: Kaufvertrag
ARTIKEL: der
PLURAL: die Kaufverträge
ERKLAERUNG: Vertrag über den Kauf einer Sache gegen Geld.
BEISPIEL: Mit dem Klick auf „Kaufen“ entsteht ein Kaufvertrag.
---
BEGRIFF: Gewährleistung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Gesetzliches Recht des Käufers bei mangelhafter Ware, 2 Jahre.
BEISPIEL: Wegen der Gewährleistung repariert der Händler das Handy.
---
BEGRIFF: Widerrufsrecht
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Recht, einen Online-Kauf innerhalb von 14 Tagen ohne Grund
  rückgängig zu machen.
BEISPIEL: Ich nutze mein Widerrufsrecht und schicke die Schuhe zurück.
---
BEGRIFF: Mangel
ARTIKEL: der
PLURAL: die Mängel
ERKLAERUNG: Fehler an einer Ware oder Leistung.
BEISPIEL: Die Kaffeemaschine hat einen Mangel.
---
BEGRIFF: Eigentumsvorbehalt
ARTIKEL: der
PLURAL: die Eigentumsvorbehalte
ERKLAERUNG: Die Ware gehört dem Verkäufer, bis sie ganz bezahlt ist.
BEISPIEL: Wegen des Eigentumsvorbehalts darf der Händler die Ware
  zurückholen.
---
BEGRIFF: Mahnung
ARTIKEL: die
PLURAL: die Mahnungen
ERKLAERUNG: Erinnerung an eine Zahlung, die zu spät ist.
BEISPIEL: Nach der zweiten Mahnung kommen Gebühren dazu.
---
BEGRIFF: Ratenkauf
ARTIKEL: der
PLURAL: die Ratenkäufe
ERKLAERUNG: Kauf, bei dem man in mehreren Teilbeträgen bezahlt.
BEISPIEL: Beim Ratenkauf zahle ich am Ende mehr.
---
BEGRIFF: Verbraucherzentrale
ARTIKEL: die
PLURAL: die Verbraucherzentralen
ERKLAERUNG: Beratungsstelle für Verbraucher bei Problemen mit Verträgen.
BEISPIEL: Die Verbraucherzentrale hilft bei dem Handyvertrag.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-UNT
NAME: Unternehmen und Rechtsformen
BERUFE: WISO
BEGRIFF: Rechtsform
ARTIKEL: die
PLURAL: die Rechtsformen
ERKLAERUNG: Rechtliche Form eines Unternehmens, z. B. GmbH oder
  Einzelunternehmen.
BEISPIEL: Die Rechtsform bestimmt, wer haftet.
---
BEGRIFF: GmbH
ARTIKEL: die
PLURAL: die GmbHs
ERKLAERUNG: Gesellschaft mit beschränkter Haftung, Stammkapital mindestens
  25.000 €.
BEISPIEL: Das Hotel ist eine GmbH.
---
BEGRIFF: Haftung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Pflicht, für Schulden oder Schäden einzustehen.
BEISPIEL: Bei der GmbH ist die Haftung beschränkt.
---
BEGRIFF: Handelsregister
ARTIKEL: das
PLURAL: die Handelsregister
ERKLAERUNG: Öffentliches Verzeichnis der Kaufleute und Firmen.
BEISPIEL: Die neue GmbH wird ins Handelsregister eingetragen.
---
BEGRIFF: Prokura
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Umfassende Vollmacht für einen Mitarbeiter, im Handelsregister
  eingetragen.
BEISPIEL: Die Hoteldirektorin hat Prokura.
---
BEGRIFF: Bilanz
ARTIKEL: die
PLURAL: die Bilanzen
ERKLAERUNG: Gegenüberstellung von Vermögen und Kapital an einem Stichtag.
BEISPIEL: Am Jahresende erstellt der Steuerberater die Bilanz.
---
BEGRIFF: Insolvenz
ARTIKEL: die
PLURAL: die Insolvenzen
ERKLAERUNG: Ein Unternehmen kann seine Schulden nicht mehr bezahlen.
BEISPIEL: Nach der Insolvenz schloss das Restaurant.
---
BEGRIFF: Gewinn
ARTIKEL: der
PLURAL: die Gewinne
ERKLAERUNG: Erträge minus Aufwendungen, wenn mehr übrig bleibt.
BEISPIEL: Der Gewinn wird an die Gesellschafter verteilt.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-VWL
NAME: Wirtschaftsordnung und VWL
BERUFE: WISO
BEGRIFF: soziale Marktwirtschaft
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Freier Markt mit sozialem Ausgleich durch den Staat.
BEISPIEL: Deutschland hat eine soziale Marktwirtschaft.
---
BEGRIFF: Angebot und Nachfrage
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Menge der Waren und Wunsch der Käufer bestimmen zusammen den
  Preis.
BEISPIEL: Bei großer Nachfrage steigen die Hotelpreise.
---
BEGRIFF: Inflation
ARTIKEL: die
PLURAL: die Inflationen
ERKLAERUNG: Die Preise steigen allgemein, das Geld wird weniger wert.
BEISPIEL: Wegen der Inflation kann ich weniger kaufen.
---
BEGRIFF: Bruttoinlandsprodukt (BIP)
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Wert aller Waren und Dienstleistungen eines Landes in einem
  Jahr.
BEISPIEL: Das BIP ist um 1 % gewachsen.
---
BEGRIFF: Konjunktur
ARTIKEL: die
PLURAL: die Konjunkturen
ERKLAERUNG: Auf und Ab der Wirtschaft.
BEISPIEL: In der Hochkonjunktur gibt es viele Jobs.
---
BEGRIFF: Leitzins
ARTIKEL: der
PLURAL: die Leitzinsen
ERKLAERUNG: Zinssatz der Zentralbank, zu dem sich Banken Geld leihen.
BEISPIEL: Die EZB senkt den Leitzins.
---
BEGRIFF: Kartell
ARTIKEL: das
PLURAL: die Kartelle
ERKLAERUNG: Absprache von Firmen, um den Wettbewerb zu verhindern.
BEISPIEL: Das Kartellamt verbietet das Kartell.
---
BEGRIFF: magisches Viereck
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Vier Ziele der Wirtschaftspolitik, die schwer gleichzeitig zu
  erreichen sind.
BEISPIEL: Stabile Preise gehören zum magischen Viereck.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-WEI
NAME: Weiterbildung und Europa
BERUFE: WISO
BEGRIFF: Weiterbildung
ARTIKEL: die
PLURAL: die Weiterbildungen
ERKLAERUNG: Lernen nach der Ausbildung, um mehr zu können.
BEISPIEL: Nach der Ausbildung mache ich eine Weiterbildung zum
  Küchenmeister.
---
BEGRIFF: Meister
ARTIKEL: der
PLURAL: die Meister
ERKLAERUNG: Höhere Fortbildung mit Prüfung, z. B. Küchenmeister.
BEISPIEL: Mit dem Meister darf ich selbst ausbilden.
---
BEGRIFF: Fachwirt
ARTIKEL: der
PLURAL: die Fachwirte
ERKLAERUNG: Kaufmännische Fortbildung, z. B. Fachwirt im Gastgewerbe.
BEISPIEL: Als Fachwirt kann ich Abteilungen leiten.
---
BEGRIFF: Aufstiegs-BAföG
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Staatliche Förderung für Meister- und Fachwirtkurse.
BEISPIEL: Das Aufstiegs-BAföG bezahlt einen Teil des Kurses.
---
BEGRIFF: lebenslanges Lernen
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Man lernt das ganze Berufsleben weiter.
BEISPIEL: Lebenslanges Lernen ist in der Gastronomie wichtig.
---
BEGRIFF: Europass
ARTIKEL: der
PLURAL: die Europässe
ERKLAERUNG: Dokumente, die Qualifikationen in Europa verständlich machen.
BEISPIEL: Mit dem Europass bewerbe ich mich in Österreich.
---
BEGRIFF: Erasmus+
ARTIKEL: –
PLURAL: –
ERKLAERUNG: EU-Programm, das Praktika im Ausland fördert.
BEISPIEL: Mit Erasmus+ mache ich ein Praktikum in Spanien.
---
BEGRIFF: Anpassungsfortbildung
ARTIKEL: die
PLURAL: die Anpassungsfortbildungen
ERKLAERUNG: Kurs, um im eigenen Beruf auf dem neuesten Stand zu bleiben.
BEISPIEL: Die Allergenschulung ist eine Anpassungsfortbildung.
---
[/GLOSSAR]

[GLOSSAR]
BEREICH: WIS-NAC
NAME: Nachhaltigkeit
BERUFE: WISO
BEGRIFF: Nachhaltigkeit
ARTIKEL: die
PLURAL: –
ERKLAERUNG: So handeln, dass auch spätere Generationen gut leben können.
BEISPIEL: Nachhaltigkeit bedeutet für uns weniger Abfall.
---
BEGRIFF: regional
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Aus der Nähe, mit kurzen Transportwegen.
BEISPIEL: Wir kaufen regionales Gemüse beim Bauern.
---
BEGRIFF: saisonal
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Passend zur Jahreszeit, wenn es natürlich wächst.
BEISPIEL: Im Mai gibt es saisonal Spargel.
---
BEGRIFF: Lebensmittelverschwendung
ARTIKEL: die
PLURAL: –
ERKLAERUNG: Essbare Lebensmittel werden weggeworfen.
BEISPIEL: Kleinere Portionen verringern die Lebensmittelverschwendung.
---
BEGRIFF: Mehrweg
ARTIKEL: das
PLURAL: –
ERKLAERUNG: Verpackung oder Geschirr, das man oft benutzen kann.
BEISPIEL: Für den Kaffee to go gibt es Mehrwegbecher.
---
BEGRIFF: CO2-Fußabdruck
ARTIKEL: der
PLURAL: die CO2-Fußabdrücke
ERKLAERUNG: Menge an Treibhausgasen, die durch etwas entsteht.
BEISPIEL: Rindfleisch hat einen großen CO2-Fußabdruck.
---
BEGRIFF: Ressource
ARTIKEL: die
PLURAL: die Ressourcen
ERKLAERUNG: Rohstoff oder Mittel wie Wasser, Energie oder Boden.
BEISPIEL: Wir sparen die Ressource Wasser.
---
BEGRIFF: Fairtrade
ARTIKEL: –
PLURAL: –
ERKLAERUNG: Siegel für fairen Handel mit gerechten Preisen für Erzeuger.
BEISPIEL: Unser Kaffee hat das Fairtrade-Siegel.
---
[/GLOSSAR]

================================================================================
8. BOSSKÄMPFE (LEVEL 6)
================================================================================

Regeln in 1.8. FRAGEN = Anzahl Fragen im Kampf, LEBEN = erlaubte Fehler
bis zur Niederlage (3 Fehler = verloren). BEREICHE "ALLE" = alle
Bereiche der Welt. Boss 4 ist in jeder Berufswelt der Prüfungsausschuss
mit zusätzlichen WiSo-Fragen, wie in der echten Abschlussprüfung.

[BOSS]
WELT: FKG-RS
NR: 1
NAME: Herr Brandl
ROLLE: Oberkellner
PRUEFUNGSBEREICH: Produktion und Service
BEREICHE: SER, GET
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Kein Teller verlässt meinen Pass ohne perfekten Service!
AUSSEHEN: großer Mann im Frack mit Serviertablett und strengem Schnurrbart
[/BOSS]

[BOSS]
WELT: FKG-RS
NR: 2
NAME: Frau Kaya
ROLLE: Lagerchefin
PRUEFUNGSBEREICH: Warenlagerung und Hygiene
BEREICHE: WAR, HYG
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: In meinem Lager herrscht Ordnung – FIFO oder raus!
AUSSEHEN: Lagerkittel, Klemmbrett, Schlüsselbund, vor Regalen mit Kisten
[/BOSS]

[BOSS]
WELT: FKG-RS
NR: 3
NAME: Herr Vogt
ROLLE: Restaurantleiter
PRUEFUNGSBEREICH: Gasterlebnis und Verkaufsförderung
BEREICHE: VER, KAL, SER
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Gute Gastgeber verkaufen mit Herz – und mit Zahlen!
AUSSEHEN: Anzug, Tablet mit Umsatzkurve, freundliches aber prüfendes Lächeln
[/BOSS]

[BOSS]
WELT: FKG-RS
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: FKG-SG
NR: 1
NAME: Kevin
ROLLE: Schichtführer
PRUEFUNGSBEREICH: Produktion und Systemstandards
BEREICHE: SYS, HYG
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Haltezeit abgelaufen? Dann bist du raus!
AUSSEHEN: Headset, Kappe, Stoppuhr in der Hand vor der Burgerstation
[/BOSS]

[BOSS]
WELT: FKG-SG
NR: 2
NAME: Frau Petrov
ROLLE: Store-Managerin
PRUEFUNGSBEREICH: Kennzahlen und Kalkulation
BEREICHE: KAL, SYS
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ohne Zahlen läuft keine Filiale!
AUSSEHEN: Poloshirt mit Logo, Laptop mit Diagrammen
[/BOSS]

[BOSS]
WELT: FKG-SG
NR: 3
NAME: Herr Jansen
ROLLE: Gästeservice-Leiter
PRUEFUNGSBEREICH: Gasterlebnis und Verkaufsförderung
BEREICHE: SER, GET, VER
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Jeder Gast soll lächelnd gehen – schaffst du das?
AUSSEHEN: Namensschild, Kaffeebecher, Aktionsplakat im Hintergrund
[/BOSS]

[BOSS]
WELT: FKG-SG
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: REVA
NR: 1
NAME: Frau Weber
ROLLE: Bankettleiterin
PRUEFUNGSBEREICH: Veranstaltungsplanung und Bankettservice
BEREICHE: VEA, KAL
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ohne Function Sheet kommst du nicht in meinen Saal!
AUSSEHEN: elegantes Kostüm, Ordner mit Ablaufplan, festlich gedeckte Tafel
[/BOSS]

[BOSS]
WELT: REVA
NR: 2
NAME: Monsieur Laurent
ROLLE: Sommelier
PRUEFUNGSBEREICH: Produktkompetenz Getränke
BEREICHE: GET, SER
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Erkennst du den Unterschied zwischen Spätlese und Auslese?
AUSSEHEN: Sommelierschürze, Tastevin an der Kette, Weinregal
[/BOSS]

[BOSS]
WELT: REVA
NR: 3
NAME: Herr Beck
ROLLE: Restaurantleiter und Inhaber
PRUEFUNGSBEREICH: Gasterlebnis, Verkaufsförderung, Warenlagerung
BEREICHE: VER, KAL, WAR
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: In meinem Haus zählt jeder Cent und jeder Gast!
AUSSEHEN: Weste, Kassenbuch unter dem Arm, Blick über die Lesebrille
[/BOSS]

[BOSS]
WELT: REVA
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: FMSG
NR: 1
NAME: Lena
ROLLE: Schichtführerin
PRUEFUNGSBEREICH: Betriebliche Abläufe
BEREICHE: SYS, HYG
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Rush Hour! Nur wer die Standards kennt, kommt durch!
AUSSEHEN: Headset, Checkliste, Timer-Display über der Küche
[/BOSS]

[BOSS]
WELT: FMSG
NR: 2
NAME: Herr Albers
ROLLE: Area Manager
PRUEFUNGSBEREICH: Personal- und Warenwirtschaft, Steuerung und Kontrolle
BEREICHE: KAL, WAR, SYS
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Prime Costs zu hoch? Das klären wir jetzt!
AUSSEHEN: Hemd mit Firmenlogo, Tablet mit Kennzahlen-Dashboard
[/BOSS]

[BOSS]
WELT: FMSG
NR: 3
NAME: Frau Okafor
ROLLE: Marketing-Leiterin
PRUEFUNGSBEREICH: Gasterlebnis, Verkaufsförderung und Marketing
BEREICHE: VER, SER, GET
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Wie bringst du die Gäste zum Wiederkommen?
AUSSEHEN: Smartphone mit Social-Media-Post, Werbeaufsteller
[/BOSS]

[BOSS]
WELT: FMSG
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: HOFA
NR: 1
NAME: Frau Schubert
ROLLE: Empfangschefin
PRUEFUNGSBEREICH: Organisation des Beherbergungsbetriebes
BEREICHE: HOT
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ohne Reservierung kommst du hier nicht vorbei!
AUSSEHEN: Blazer mit Namensschild, Rezeptionsglocke, Schlüsselbrett
[/BOSS]

[BOSS]
WELT: HOFA
NR: 2
NAME: Frau Mancini
ROLLE: Food-and-Beverage-Managerin
PRUEFUNGSBEREICH: Veranstaltungen und F&B-Management
BEREICHE: VEA, GET, SER
FRAGEN: 12
RECHNEN_MIN: 1
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ein Bankett für 200 Gäste – bist du bereit?
AUSSEHEN: Kostüm, Klemmbrett, Sektglas, Bankettsaal im Hintergrund
[/BOSS]

[BOSS]
WELT: HOFA
NR: 3
NAME: Herr Lindqvist
ROLLE: Revenue Manager
PRUEFUNGSBEREICH: Revenue-Management, Marketing und Verkauf
BEREICHE: HOT, KAL, VER
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: RevPAR, ADR, Belegung – rechnest du schneller als ich?
AUSSEHEN: Anzug, zwei Bildschirme mit Preiskurven, Taschenrechner
[/BOSS]

[BOSS]
WELT: HOFA
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: KHM
NR: 1
NAME: Herr Graf
ROLLE: Einkaufsleiter
PRUEFUNGSBEREICH: Warenwirtschaft, Einkauf und Kalkulation
BEREICHE: WAR, KAL
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Bezugspreis, Skonto, Lagerkennzahlen – zeig, was du kannst!
AUSSEHEN: Hemd, Lieferscheine in der Hand, Lagerregale
[/BOSS]

[BOSS]
WELT: KHM
NR: 2
NAME: Frau Sato
ROLLE: Revenue- und Marketingleiterin
PRUEFUNGSBEREICH: Revenue-Management, Marketing und kaufmännische Steuerung
BEREICHE: HOT, VER
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Messe in der Stadt – welchen Preis setzt du?
AUSSEHEN: Business-Outfit, Tablet mit Buchungskurve
[/BOSS]

[BOSS]
WELT: KHM
NR: 3
NAME: Frau Hoffmann
ROLLE: Personalchefin
PRUEFUNGSBEREICH: Personalwirtschaft
BEREICHE: HOT, WIS-ARB, WIS-ENT, WIS-SCH
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Dienstplan, Arbeitszeit, Lohnabrechnung – alles korrekt?
AUSSEHEN: Brille, Personalakte, Kalender mit Dienstplan
[/BOSS]

[BOSS]
WELT: KHM
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: FKK
NR: 1
NAME: Chef de partie Murat
ROLLE: Saucier
PRUEFUNGSBEREICH: Zubereiten von Speisen und Gerichten
BEREICHE: SPE
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Meine Saucen sind legendär – kennst du die Grundlagen?
AUSSEHEN: weiße Kochjacke, Saucenlöffel, dampfende Töpfe
[/BOSS]

[BOSS]
WELT: FKK
NR: 2
NAME: Frau Lehmann
ROLLE: Magazinverwalterin
PRUEFUNGSBEREICH: Produkte und Lagerhaltung
BEREICHE: WAR, HYG
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Falsch gelagert ist verloren!
AUSSEHEN: Kittel, Thermometer, Kühlraumtür mit Temperaturanzeige
[/BOSS]

[BOSS]
WELT: FKK
NR: 3
NAME: Küchenchef Roth
ROLLE: Küchenchef
PRUEFUNGSBEREICH: Küchentechnik und Kalkulation
BEREICHE: SPE, KAL
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Lecker allein reicht nicht – es muss sich auch rechnen!
AUSSEHEN: hohe Kochmütze, verschränkte Arme, Rezeptkarten
[/BOSS]

[BOSS]
WELT: FKK
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: KOCH
NR: 1
NAME: Chef de partie Nguyen
ROLLE: Entremetier
PRUEFUNGSBEREICH: Technologie und Küchentechnik
BEREICHE: SPE
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Garverfahren, Teige, Saucen – alles sitzt?
AUSSEHEN: Kochjacke, Messertasche, Gemüse auf dem Brett
[/BOSS]

[BOSS]
WELT: KOCH
NR: 2
NAME: Herr Kowalski
ROLLE: Einkäufer
PRUEFUNGSBEREICH: Produkte, Lagerhaltung und Warenwirtschaft
BEREICHE: WAR, KAL, HYG
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ohne Kalkulation kein Menü!
AUSSEHEN: Warenkorb, Rechnungsordner, Waage
[/BOSS]

[BOSS]
WELT: KOCH
NR: 3
NAME: Küchenchefin Berger
ROLLE: Küchenchefin
PRUEFUNGSBEREICH: Gästeinformation und Arbeiten im Team
BEREICHE: SPE, HYG
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Dein Drei-Gänge-Menü – überzeug mich!
AUSSEHEN: Kochmütze, Tellerpräsentation, Team im Hintergrund
[/BOSS]

[BOSS]
WELT: KOCH
NR: 4
NAME: Der Prüfungsausschuss
ROLLE: IHK-Prüferinnen und -Prüfer
PRUEFUNGSBEREICH: Gesamte Abschlussprüfung inkl. WiSo
BEREICHE: ALLE
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 3
LEBEN: 3
SPRUCH: Jetzt zeig uns alles, was du gelernt hast!
AUSSEHEN: drei Prüfer an einem langen Tisch mit Namensschildern und
  Prüfungsbögen
[/BOSS]

[BOSS]
WELT: WISO
NR: 1
NAME: Frau Demir
ROLLE: Ausbildungsberaterin der IHK
PRUEFUNGSBEREICH: Berufsausbildung und Weiterbildung
BEREICHE: WIS-AUS, WIS-WEI
FRAGEN: 12
RECHNEN_MIN: 0
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Kennst du deine Rechte und Pflichten als Azubi?
AUSSEHEN: Blazer mit IHK-Anstecker, Ordner "Ausbildungsverträge"
[/BOSS]

[BOSS]
WELT: WISO
NR: 2
NAME: Herr Schröder
ROLLE: Personalchef
PRUEFUNGSBEREICH: Arbeitsrecht, Schutzgesetze und Entgelt
BEREICHE: WIS-ARB, WIS-SCH, WIS-ENT
FRAGEN: 12
RECHNEN_MIN: 1
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Lohnabrechnung, Kündigung, Arbeitszeit – alles klar?
AUSSEHEN: Krawatte, Lohnzettel, Stempel
[/BOSS]

[BOSS]
WELT: WISO
NR: 3
NAME: Frau Yilmaz
ROLLE: Betriebsratsvorsitzende
PRUEFUNGSBEREICH: Sozialversicherung, Mitbestimmung und Tarif
BEREICHE: WIS-SOZ, WIS-MIT
FRAGEN: 12
RECHNEN_MIN: 2
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Ohne Mitbestimmung geht hier gar nichts!
AUSSEHEN: Megafon, Gewerkschaftsbutton, Aushang am Schwarzen Brett
[/BOSS]

[BOSS]
WELT: WISO
NR: 4
NAME: Herr Dr. Falk
ROLLE: Wirtschaftsprüfer
PRUEFUNGSBEREICH: Verbraucher, Unternehmen, VWL und Nachhaltigkeit
BEREICHE: WIS-VER, WIS-UNT, WIS-VWL, WIS-NAC
FRAGEN: 12
RECHNEN_MIN: 3
WISO_FRAGEN: 0
LEBEN: 3
SPRUCH: Märkte, Verträge, Rechtsformen – ich prüfe alles!
AUSSEHEN: Anzug, Aktenkoffer, Diagramm mit Inflationskurve
[/BOSS]

================================================================================
9. ERFOLGE (FREISCHALTUNGEN)
================================================================================

Wenige, aber gut erreichbare Belohnungen für die Maus. Die ersten zwei
gibt es schon früh, damit auch schwächere Schüler etwas freischalten.

[ERFOLG]
ID: STERNENSCHUERZE
NAME: Sternen-Schürze
BEDINGUNG: Level 1 in einer beliebigen Welt mit mindestens 1 Stern geschafft
KATEGORIE: Kleidung
BESCHREIBUNG: Schürze mit kleinen goldenen Sternen
[/ERFOLG]

[ERFOLG]
ID: SILBERMUETZE
NAME: Silberne Kochmütze
BEDINGUNG: Level 3 in einer beliebigen Welt mit mindestens 1 Stern geschafft
KATEGORIE: Kochmütze
BESCHREIBUNG: glänzende silberne Kochmütze (jedes Modell, glänzende Farbe)
[/ERFOLG]

[ERFOLG]
ID: WORTMEISTER
NAME: Goldener Notizblock
BEDINGUNG: 50 Fachwörter im Fachwörter-Spiel gemeistert (Stufe 1 zweimal
  richtig)
KATEGORIE: Zubehör
BESCHREIBUNG: goldener Notizblock mit Stift
[/ERFOLG]

[ERFOLG]
ID: GOLDCLOGS
NAME: Goldene Clogs
BEDINGUNG: Level 5 in einer beliebigen Welt geschafft (großer Käse)
KATEGORIE: Schuhe
BESCHREIBUNG: glänzende goldene Clogs (gab es schon in Version 2)
[/ERFOLG]

================================================================================
10. IDEEN ZUM AUSBAU
================================================================================

- Neue Fragen im gleichen Format ergänzen und die Nummer im Pool
  fortlaufend weiterzählen. Schüler können selbst Fragen schreiben.
- Gesetzliche Zahlen jedes Jahr im Januar prüfen (Mindestlohn,
  Mindestausbildungsvergütung, Beitragssätze, Mehrwertsteuer).
- Statistik über THEMA und BEREICH: Das Spiel zeigt Lücken und schlägt
  passende Übungsrunden vor.
- Duell-Modus: zwei Schüler, gleiche 10 Fragen, wer zuerst fertig ist.
- Karriere-Modus: nach Fachkraft für Gastronomie weiter zu REVA oder
  FMSG, nach Fachkraft Küche weiter zum Koch.

================================================================================
11. QUELLEN
================================================================================

Ausbildungsordnungen (Bundesrecht, jeweils vom 09.03.2022):
- Gastronomieberufe (Fachkraft für Gastronomie, Fachmann/-frau für
  Restaurants und Veranstaltungsgastronomie, Fachmann/-frau für
  Systemgastronomie): https://www.gesetze-im-internet.de/gastroausbv/
- Hotelberufe (Hotelfachmann/-frau, Kaufmann/-frau für
  Hotelmanagement): https://www.gesetze-im-internet.de/hotelausbv/
- Koch/Köchin: https://www.gesetze-im-internet.de/kochausbv_2022/
- Fachkraft Küche: https://www.gesetze-im-internet.de/fk_ausbv/

IHK-Prüfungsinformationen (Zeiten, Gewichtungen, Ablauf), u. a.:
- IHK Ulm, IHK Pfalz, IHK Schwaben, IHK Darmstadt, IHK Berlin,
  IHK Regensburg, IHK Kassel-Marburg (Übersichten AO 2022)

Gesetzliche Zahlen Stand 2026:
- Mindestausbildungsvergütung 2026 (BIBB, Pressemitteilung 28/2025):
  724 € / 854 € / 977 € / 1.014 € (1. bis 4. Ausbildungsjahr)
- Gesetzlicher Mindestlohn 2026: 13,90 € pro Stunde
- Mehrwertsteuer Gastronomie seit 01.01.2026: Speisen dauerhaft 7 %,
  Getränke 19 % (Steueränderungsgesetz 2025, u. a. IHK-Informationen)

Original-Prüfungssätze (nur ausgewertet, nicht übernommen):
- Gemeinsame Prüfungsaufgaben der IHKs (ZPA/AkA Nürnberg),
  Zwischen- und Abschlussprüfungen 2023–2026

Zusätzlich in Version 5 genutzt:
- SGB VI (Beitragssatz Rentenversicherung 18,6 %), MiLoG (13,90 € ab
  01.01.2026), JArbSchG § 19, BUrlG § 5 (Rundung von Urlaubstagen)
- Hotelkennzahlen, Lagerkennzahlen, Kalkulationsschema (Fachkunde)

Zusätzlich in Version 4 genutzt:
- WiSo-Prüfungstrainer Gastgewerbe (eigene Schuldatei, 11 Prüfungssätze)
- Bundesmeldegesetz §§ 29, 30 (Befreiung deutscher Gäste vom Meldeschein
  seit 01.01.2025, Bürokratieentlastungsgesetz IV)
- BGB §§ 535 ff., 537, 701, 702 (Beherbergung, Stornierung, Gastwirtshaftung)
- VO (EU) 2017/2158 (Acrylamid), Tierische Lebensmittel-
  Hygieneverordnung (Rohei-Speisen), Lebensmittelzusatzstoff-
  Durchführungsverordnung (Kennzeichnung loser Ware)
- DSGVO Art. 6 und 17, Arbeitsschutzgesetz § 12, DGUV Vorschrift 1
- Hotelkennzahlen nach USALI (Belegung, ADR, RevPAR, GOP)

################################################################################
# ENDE DER DATEI
################################################################################
`;

# Prüfungsfit mit der Maus (game version 3, question file version 5)

A mobile-first learning game for apprentices in the hospitality industry (IHK exams). A chef mouse that you design yourself runs automatically through the Stadtparkhotel. Every station is an obstacle with a multiple-choice question: a correct answer gets the mouse over the obstacle, a wrong one brings an explanation and a replacement question. At the end of each level there is a piece of cheese; after level 5 comes the big golden cheese, meaning "exam passed". All in-game text is German.

**Play online:** https://dulcet-profiterole-a20017.netlify.app

German instructions for adding questions: [ANLEITUNG-FRAGEN.md](ANLEITUNG-FRAGEN.md)

## Run locally

```powershell
python -m http.server 8080
```

Then open http://localhost:8080. Everything (three.js, questions, icons) is bundled, so the game needs no internet once it is served. On a real web server it registers a service worker, so it can be installed on the home screen and played offline.

## Controls

| Phone/tablet | PC | Action |
| --- | --- | --- |
| tap an answer | click, keys 1–5 or A–E | answer (MC1: one tap; MC2: pick 2, then „Prüfen“) |
| „Weiter“ / „Nächste Frage“ | Enter | continue |
| ⏸ | Esc / P | pause (Fortsetzen, Maus ändern, Ton, Level abbrechen) |
| type a number, „Prüfen“ | number keys, Enter | calculation tasks (TYP: RECHNEN), 💡 shows the formula |
| long press on the logo | long click | teacher access (code **2026**) |

## Deploy

The site is published by Netlify from the GitHub repository `pruefungsfit-maus` (branch `main`, no build command, publish directory = repository root). Every commit to `main` is a new deploy (15 Netlify credits each), so collect changes and commit them together. After changing files, bump `CACHE` in `sw.js` so installed copies refresh.

## Structure

| File | Purpose |
| --- | --- |
| `index.html`, `css/style.css` | page shell, game layout (portrait: scene on top, panel below; landscape: full scene, card on the right), all screens |
| `src/data/fragen.js` | the complete question file 2026_11_28_AllAP.txt, unchanged |
| `src/parser.js` | reads `[FRAGE]` (MC1, MC2, RECHNEN), `[GLOSSAR]`, `[BOSS]`, `[ERFOLG]`, `[BERUF]` and `[WELT]` blocks and section 3.2 (area names); console report and warnings |
| `src/glossary.js` | technical terms game: stage 1 (tick the explanation), stage 2 (explain, flip, self-check, reversed cards), word list, speech output |
| `src/boss.js` | level 6 boss fights: cartoon bosses (SVG), 12 questions, 3 lives, medals, master trophy and certificate |
| `src/achievements.js` | 4 achievements and their unlock pop-up |
| `src/exam.js` | picking the 20 stations, replacement rule, points, stars, grades, practice rounds, hotel areas, cheese per world |
| `src/storage.js` | design, progress per world/level, statistics per question, interrupted runs, settings (localStorage, all in try/catch) |
| `src/main.js` | start screen, world menu (story path, practice list), editor, collection, settings, pause, results, flow |
| `src/ui-card.js` | question card (bottom sheet / side panel), shuffling, MC1/MC2, timer, feedback with explanation and source |
| `src/game.js` | auto-run lane, stopping at obstacles, obstacle moves, bump, camera, cheese/gate ending |
| `src/world.js` | Stadtparkhotel and WiSo business district, 7 obstacle types with area-specific objects, cheese, gate |
| `src/mouse.js` | the customizable 3D chef mouse incl. shoes; walk, jump, slide, flip, bump, cheer, scratch animations |
| `src/certificate.js` | certificate image after passing level 5 |
| `manifest.webmanifest`, `sw.js`, `icons/` | installable offline app (PWA) |

## What changed in version 3 (compared to version 2)

- **Question file version 5** (2026_11_28_AllAP.txt): 737 questions (637 MC1, 40 MC2, 60 RECHNEN), 216 technical terms, 36 bosses, 4 achievements.
- **Calculation tasks (TYP: RECHNEN):** number input with numeric keyboard and unit, comma or dot, tolerance from the file, 💡 tip with the formula (costs 1 point in story mode), solution path as feedback. Story levels include 2–3 calculation tasks (at least 3 in levels 4 and 5). Replacement questions for a calculation task are calculation tasks first. Practice mode has „Nur Rechnen“.
- **Fachwörter-Spiel** in the practice mode of every world (incl. WiSo): stage 1 „Erkennen“ (pick the right explanation out of 4), stage 2 „Erklären“ (explain aloud or type, flip the card, self-check „Gewusst / Fast / Nicht gewusst“, every 3rd card reversed). Stage 2 unlocks per area at 8 of 10 in stage 1. Article colours (Sprachhilfe, can be switched off), plural, example sentence, speech output (de-DE), word list per area. A term is mastered after 2× correct in stage 1 and 1× „Gewusst“ in stage 2.
- **Level 6 – Bosskämpfe:** 4 bosses per world, unlocked after level 5 with 1 star, one after the other. 12 questions (level 4–5, calculation tasks also level 3) from the boss's areas, at least RECHNEN_MIN calculation tasks, boss 4 (exam board) with WiSo questions. 3 lives; 3 wrong answers = lost. Feedback after every question, no tips, no replacement questions. Medals and a master trophy in the Käsesammlung, master certificate after boss 4.
- **Achievements:** Sternen-Schürze (level 1), Silberne Kochmütze (level 3), Goldener Notizblock (50 mastered terms), Goldene Clogs (level 5, as before). Pop-up with „Gleich anziehen“, new „Erfolge“ screen, locked items in the editor show how to unlock them. Achievements earned in version 2 are granted on the first start.
- **Removed:** the Action-Modus (setting, gestures, bonus point).
- Game name everywhere: „Prüfungsfit mit der Maus“. Saved progress from version 2 is kept (same storage key).

## What changed in version 2 (compared to version 1)

**Content**
- The old task file and all task types except multiple choice are gone. The game uses the new question file (677 questions: 637 MC1, 40 MC2) for 8 occupations plus the new WiSo world.
- New parser for the version 4 format. It only reads `[FRAGE]` blocks at the start of a line, handles CRLF, spaces and two-space continuation lines, skips broken questions with a warning, and prints a console table of questions per world and level.

**Game rules**
- Story mode: 5 levels with 20 stations each, per world. Stations are picked at random, spread over areas, with at most 2 per topic.
- Practice mode per area: 6 questions sorted from easy to hard, plus „Gemischt“ and „Meine Fehler“.
- Every answer is followed by feedback with the „Laut …“ explanation and the source. Wrong answers lead to up to 3 replacement questions (same topic → same area → same level → lower level → any), then the original question comes back until it is answered. A row of 4 dots shows where you are. Practice mode allows 1 replacement question.
- Scoring: 5/3/1 points per station, stars from 50/67/90 %, IHK grade shown for information. The next level unlocks with 1 star. The result shows mistakes, the 3 weakest topics with a practice button, and „Fehler ansehen“.
- Interrupted levels resume at the last station, including the current replacement question.

**Mobile layout and screens**
- Portrait is the main layout. The question card slides up from the bottom while the scene stays visible and dimmed above it; touch targets are at least 48 px. In landscape (tablet, PC) the card opens on the right.
- New start screen: world tiles in 2 columns plus a wide WiSo tile, each with stars, a level progress bar and an info sheet (training duration, model company, exam parts with weighting).
- New world menu with a level path (story) and an area list (practice).
- Settings: Ton & Vibration, Antwort bestätigen, 60-Sekunden-Timer, screen orientation, teacher area, Fortschritt zurücksetzen (version 3: Action-Modus removed, Sprachhilfe added).

**Lane, world and cheese**
- The mouse runs automatically and stops in front of each obstacle.
- 7 obstacle types: jump, duck/slide, double jump, climb, moving, gap, and a boss at stations 10 and 20. Each has hotel-area objects (suitcase, garland, stacked chairs, reception counter, revolving door, floor hatch, giant cloche, head chef, lift …), never more than 2 of the same type in a row, each with its own move.
- The area follows the station's BEREICH and changes at most every 4–5 stations. The WiSo world has a business district with town hall, bank, works council room, IHK building and office. The time of day follows the level, with festive lights in level 5.
- Cheese: a world-specific cheese at the end of levels 1–4 (nibbled under 50 %). Level 5 has a gate and the big golden cheese wheel, followed by confetti and a certificate you can save or share as an image. Failing level 5 keeps the gate shut and shows the topics to practise.
- Käsesammlung: a 9 × 5 shelf with a gold rim for 3 stars.

**Mouse editor**
- Category tabs you can swipe through: Fell, Kochmütze, Kleidung, Schuhe, Zubehör, Name.
- New: 6 shoe models with colour, visible when walking, jumping and sliding; golden clogs unlock after the first big cheese.
- New accessory: a notepad. The eye-colour option is removed.

**Other**
- PWA (manifest, service worker, icons), the game pauses when the app is in the background, and the Google Font is replaced by the system font.

## Decisions where the brief was open
- **Technology:** stays three.js (3D, side view, bundled locally) instead of SVG/2D, as agreed for the previous version; the mouse is a 3D model built from separate, swappable parts.
- **Bonus points (Action-Modus):** shown separately and don't change stars or grade, so the IHK percentage stays comparable.
- **"x von 6 richtig":** in practice mode this counts the questions answered correctly on the first try.
- **"Meine Fehler":** questions whose last answer was wrong, or that were wrong more often than right.
- **Teacher access:** a long press on the logo, then the code `2026`. „Alle Level freischalten“ and „Fragendatei laden“ then appear in the settings.
- **WiSo areas:** BEREICH codes map to buildings (Ausbildung/Weiterbildung → IHK, Arbeitsrecht/Mitbestimmung → works council room, Entgelt/Sozialversicherung → bank, Verträge/VWL/Nachhaltigkeit → town hall, Arbeitsschutz/Unternehmen → office).
- **Moving obstacles:** the mouse waits for the opening and then dashes through. A fixed timing game would punish players for something that isn't exam knowledge.
- **Rotation toggle:** the manual portrait/landscape setting from the last update is kept in the settings ("Bildschirm"); "Automatisch" is the default.
- **The mouse** is an original chef-mouse design.

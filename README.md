# Sunny’s Multiplication Kingdom

A standalone browser game for the 2, 5 and 10 times tables. Open index.html or run `python3 -m http.server 8080` and visit http://localhost:8080. No build step, account or remote service required.

Each four-fact mission introduces equal groups, then asks for a product. Use the keypad, keyboard or experimental digit boxes. Check the recognised number before submitting. Tap Show groups to get help. Open My hatchery to practise a particular fact. The guardian wakes when all ten eggs hatch. Gold requires independent successes on three different Perth calendar days.

Progress lives in localStorage for one browser profile and origin. Clearing site data clears progress. A local preview and a hosted site have separate saves. The Parents screen is informational and has no PIN.

## Collaboration

Read GEMINI.md before changing the artwork. Keep game behaviour in game.js, digit recognition in ink.js and illustrations in art.js. Preview changes in a feature branch before merging. Do not include personal details, keys or progress files in commits.

## Next milestones

- Add skip-counting and array challenges, then a guardian encounter.
- Playtest recognition, mastery scheduling and mobile layouts.
- Add a customisable sanctuary, audio, install support and more tables after testing.

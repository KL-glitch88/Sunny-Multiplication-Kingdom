# Sunny’s Multiplication Kingdom

A standalone browser game for the 2, 3, 4, 5 and 10 times tables. Open index.html or run `python3 -m http.server 8080` and visit http://localhost:8080. No build step, account or remote service required.

Each four-fact mission introduces equal groups, then asks for a product. Use the keypad, keyboard or experimental digit boxes. Check the recognised number before submitting. Tap Show groups to get help. Open My hatchery to practise a particular fact. The guardian wakes when all ten eggs hatch. Gold requires independent successes on three different Perth calendar days.

Progress lives in localStorage for one browser profile and origin. Clearing site data clears progress. A local preview and a hosted site have separate saves. The Parents screen is informational and has no PIN.

## Collaboration

ChatGPT creates artwork, implements changes and fixes defects on feature branches. Gemini reviews pull requests using GEMINI.md. Keep player data and secrets out of commits.

## Bunny Meadow, Dragon Orchard, Crystal Cavern, Starfish Beach and Robot City

The hatchery for all five tables shows an egg before completion, a hatchling after guided success, an explorer after independent success, a guardian after two successful days and a legendary guardian after three. The stages use existing save fields. Each filled dot represents an independent win on a distinct Perth day. Shell Trail lets players tap shuffled multiples of five in order without affecting their scores. Power Up asks players to light ten windows per building to meet five different targets. Dragon Picnic asks how many dragons can share a harvest of strawberries in groups of three. Crystal Doubles builds fours by doubling groups of two. All four mini-games leave progress untouched.

Run `python smoke.py` with Playwright and Chromium installed. Set CHROMIUM for a custom executable.

## Next milestones

- Add array challenges, then a guardian encounter.
- Playtest recognition, mastery scheduling and mobile layouts.
- Add a customisable sanctuary, audio, install support and more tables after testing.


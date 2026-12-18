# Human Network

[Play Human Network](https://human-network-table.humaneseed8.chatgpt.site) · [Download the offline game](https://github.com/Abhilashchary/human-network-game/raw/refs/heads/main/dist/index.html)

Gather 2–20 people around one phone, tablet or computer. Choose one of ten games, pass the device for private clues and then put it down to talk. You can play a single round or carry your decisions into the next chapter.

## Play offline

Download `dist/index.html` and open it in a modern browser, or serve the `dist` directory as static files. The Settings menu can export a fresh standalone game, including both fonts, without any saved player data. Browser storage is local to the browser and origin. A private card is a visual privacy feature for a trusted group sharing a screen. It does not encrypt data.

## Build and verify

Use Node 22 or later. No package installation or API keys are required.

```sh
node build.mjs
node tests/engine.mjs
node tests/screens.mjs
```

The engine tests generate 6,840 combinations of mode, player count and settings, simulate successful solutions, check event consequences, and sample alternative phrasing and repeat protection. The screen tests execute the built script with in-memory storage and event substitutes. They test handovers, restored sessions, game actions, submission and the results screens. They do not simulate real conversations or browser layout.

## Extending the game

- Register a mode and its factory in src/engine.js. Factories use the seeded context to build a serializable public story, private cards, hints, developments, investigation results, rules and a solution witness when applicable.
- The case, council and workshop modules implement deduction, negotiation, construction and resource constraints. Check the generated solution before returning it. Keep temporary UI state out of the saved round.
- Add any new answer representation to submission in src/app.js and corresponding validators and evaluation in src/judge.js. Escape player and model input before displaying it. Include a working test solution for every player count.
- The optional browser language model must already be available. It can select a topic and variation, challenge a proposal and comment on the final reasoning. It cannot change verified answers. If it is absent, slow or incompatible the game uses local generators and rule checks. Open solutions are reviewed by the group using the displayed constraints.
- Space Grotesk and DM Sans are distributed with their SIL Open Font Licenses in fonts and in the exported HTML.

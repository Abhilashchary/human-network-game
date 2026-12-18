# Development and testing

[Project overview](../README.md) · [Player guide](PLAYING.md) · [Release guide](DEPLOYMENT.md)

## Local setup

Use Node.js 22 or later. The game is plain HTML, CSS and JavaScript. No dependency installation is needed. From the repository root, run the following.

```sh
node build.mjs
node tests/engine.mjs
node tests/screens.mjs
```

Open `dist/index.html` directly. For a consistent local origin, you can also serve the generated directory with Python 3.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Then visit [localhost on port 8080](http://127.0.0.1:8080/). Rebuild after editing source files. Changes made directly to `dist/index.html` disappear on the next build.

## Project map

| File | Responsibility |
| --- | --- |
| [build.mjs](../build.mjs) | Bundles scripts in dependency order, styles, fonts and font notices into one HTML document. |
| [src/engine.js](../src/engine.js) | Mode registry, player settings, themed worlds, seeded generation, duplicate checks, round state and prompts. |
| [src/cases.js](../src/cases.js) | Sequences, incident reconstruction, translation puzzles and shared number codes. |
| [src/council.js](../src/council.js) | Policy forecasts, negotiation of protections and compatible secret objectives. |
| [src/workshop.js](../src/workshop.js) | Ability chains, invention materials and resource exchanges. |
| [src/judge.js](../src/judge.js) | Answer matching, rule checks, trade validation, results, chapter memory and optional local AI. |
| [src/app.js](../src/app.js) | Screen rendering, controls, local saves, handovers and offline export. |
| [src/icons.js](../src/icons.js), [src/sky.js](../src/sky.js), [src/style.css](../src/style.css) | Interface symbols, static network display and responsive layout. |
| [scripts/publish-pages.mjs](../scripts/publish-pages.mjs) | Checks the release locally and optionally publishes to the existing Pages branch. |

## How a round works

1. **Generation.** `context()` creates seeded helpers, players and a setting. `generate()` calls the chosen factory and checks that every player has a distinct fact and a role. It compares candidates against recent history.
2. **Distribution.** `newRound()` keeps the generated scenario in `b` and mutable answers in `draft`. It also tracks the phase, current player, developments, inquiries and agreements.
3. **Discussion.** `addPrompt()` records requested changes. For example, a market event moves demand between two players. The total stock stays constant.
4. **Resolution.** `submitted()` checks that required inputs are present. `evaluate()` computes a group outcome, explanation and contribution notes. A reveal ends the round without grading the group.
5. **Replay.** `replay()` carries a setting, outcome summary and selected consequences into a new chapter. Independent rounds omit this record.

The generator combines authored story structures with variable roles, data, constraints and subjects. A history of recent rounds reduces repetition. Themes and mechanics can recur, especially with narrow subject choices.

### Evaluation and optional AI

Closed puzzles use explicit rules. For example, an investigation checks the 27 combinations of three devices, triggers and locations. The private reports must leave one explanation. Market transfers must conserve inventory. A secret mission accepts any selection that satisfies all assigned conditions.

Written-answer matching can resolve some wording, case and ordering differences. It can miss a paraphrase. Show the suggested selections for review before submitting. The game does not treat free text alone as proof that a physical invention works. Players check the stated functions, limitations and trade-offs together.

The optional browser `LanguageModel` integration checks for an already available on-device model. It can suggest a setting and variation, challenge a draft and comment on reasoning. `localPrompt()` requests structured output, checks field types and falls back if the model is missing, times out or returns invalid data. The model cannot override a rule-based verdict. No external AI endpoint or key is required.

### Storage and handovers

The browser stores settings, games and recent scenario identifiers under `human-network.games.v1`. This includes private facts and draft answers. The visible-card flag stays in memory. On blur, page hiding or a handover, the interface conceals the card. Anyone with access to this browser can still revisit saved cards.

A web origin can be shared across multiple paths on a domain. Use care if hosting other software on the same origin. Offline file storage differs between browsers. Clearing site data removes saves and preferences. Do not store secrets in game entries or attach real saved sessions to bug reports.

## Verification

| Check | Coverage |
| --- | --- |
| [Engine suite](../tests/engine.mjs) | Ten modes × 19 group sizes × 36 settings and seed combinations. Checks successful solutions, inquiries, events, follow-ups, sample equivalent answers and duplicate avoidance. |
| [Screen suite](../tests/screens.mjs) | Executes the built script with in-memory browser substitutes. Exercises setup, card concealment, reload, review, game master controls, submission, results and history across ten modes. |
| Manual browser check | Check layout at phone and desktop widths, keyboard controls, storage, download, offline use and actual-device handovers. |
| Group playtest | Ask whether everyone contributed, clues agreed, disagreements were useful and the group spent more time talking than tapping. |

The first two are automated. They do not measure real conversations, guarantee browser compatibility or exercise a real installed AI model.

## Adding a mode

1. Append mode metadata and a matching factory to the registry. Preserve existing numeric mode IDs so saves keep the same meaning.
2. Use the seeded context for random choices. Return a public story, goal, player cards, hints, probes, developments, challenge, solution information, explanation and a bridge into the next chapter.
3. Validate the scenario before showing it. For a closed puzzle, prove the intended solution satisfies every clue. For a negotiation, demonstrate at least one feasible agreement and accept other valid answers.
4. Add submission controls in `src/app.js` and evaluation rules in `src/judge.js`. Escape player and model text before rendering it. Keep private information out of shared handover screens.
5. Extend both test loops and their sample solution builders. Include two-player and twenty-player games, invalid submissions and complications. Rebuild the HTML and check the result offline.

## Contributing

Keep changes focused and include the generated HTML when game code changes. Describe the expected result and the test you ran. For a defect, use [GitHub Issues](https://github.com/Abhilashchary/human-network-game/issues) with the mode, player count, browser, settings and steps to reproduce. Use fictional names and redact private card details.

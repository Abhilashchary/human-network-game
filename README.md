# Human Network

**Ten conversation games for 2–20 people sharing one device.** Each player gets a different piece of the problem. Compare clues, make a deal or build a solution together, with no timer, elimination or individual score.

**[Play on GitHub Pages](https://abhilashchary.github.io/human-network-game/)** · [Play on ChatGPT Sites](https://human-network-table.humaneseed8.chatgpt.site/) · [Download the offline game](https://github.com/Abhilashchary/human-network-game/raw/refs/heads/main/dist/index.html)

[How to play](docs/PLAYING.md) · [Development and testing](docs/DEVELOPMENT.md) · [Deployment and recovery](docs/DEPLOYMENT.md)

## First round

1. Sit together and open the game on one phone, tablet or computer. Start with **Everyone Knows Something** or pick **Surprise us**.
2. Set the player count. Enter different names or keep the numbered defaults. Choose **Start game** and read the situation aloud.
3. Select **Deal private cards**. Pass the device with the card hidden. Each player taps **Reveal my card**, remembers their clue and hides it before passing.
4. Put the device down. Ask who can confirm your clue, what is missing and which other explanation still fits. The group can request hints or spend an inquiry.
5. Submit one answer with your reasoning. Review the explanation and contributions, then try a fresh challenge or continue the adventure.

## Pick a mode

| Game | What the group does |
| --- | --- |
| Everyone Knows Something | Link private observations to reconstruct a sequence. |
| The Impossible Decision | Compare private forecasts and divide limited credits between competing needs. |
| The Mind Exchange | Combine single-use powers in a workable order or demonstrate a different method. |
| Convince Me | Represent different interests, negotiate protections and agree on a policy. |
| The Human Investigation | Spend limited inquiries to identify the device, trigger and location behind an incident. |
| The Secret Mission | Choose features that meet everyone’s hidden objectives. |
| The Negotiation Universe | Trade scarce resources until each workshop has its full kit. |
| The Evolving Mystery | Decode an inscription by comparing overlapping dictionary fragments. |
| The Collective Intelligence | Combine each player’s puzzle result with a partner’s to form a code. |
| The Impossible Invention | Build a prototype and test its materials against the world’s physical rules. |

## Where to play and how long the links last

**Use [GitHub Pages](https://abhilashchary.github.io/human-network-game/) as the main link.** It runs the standalone game from the [`gh-pages` branch](https://github.com/Abhilashchary/human-network-game/tree/gh-pages). The [ChatGPT Sites copy](https://human-network-table.humaneseed8.chatgpt.site/) is hosted independently. Both are public and require no player accounts.

Neither address is guaranteed to last forever. OpenAI’s [ChatGPT Sites Terms, sections 3.2 and 5.2](https://openai.com/policies/chatgpt-sites-terms/) describe hosting and removal. GitHub Pages depends on the repository, its publishing settings and GitHub’s service. The game can run without either provider.

**Keep a local copy.** Choose **Settings → Download offline game** or download [`dist/index.html`](dist/index.html) using GitHub’s **Download raw file** control. Save the HTML and open it in a browser with JavaScript enabled. All game code, styles, fonts and built-in scenarios are included. No installation, API key or network connection is needed for offline play.

Each web address and offline file can have separate browser storage. Pick one address for a continuing session. Downloading the game creates a fresh copy without player names or saved rounds.

## Privacy and the game master

- The game runs locally. It does not record voices or send player answers to a game server. The web host handles ordinary requests to load the page.
- Saved games and private clues are in browser storage. Handovers conceal the card on screen. They do not encrypt it. Use nicknames on a shared device and remove finished games in **History**.
- The built-in engine generates scenarios, checks structured answers and applies rule changes. The group checks creative alternatives against the displayed constraints.
- If an on-device language model is already available and enabled, it can help select a topic, challenge a theory or comment on reasoning. The game works without it. See [how evaluation works](docs/DEVELOPMENT.md#evaluation-and-optional-ai).

## Run the source

Use Git and Node.js 22 or newer for development. The build uses Node’s standard library. There are no packages to install.

```sh
git clone https://github.com/Abhilashchary/human-network-game.git
cd human-network-game
node build.mjs
node tests/engine.mjs
node tests/screens.mjs
```

Open [`dist/index.html`](dist/index.html) in a browser. The engine suite covers 6,840 generated rounds across all ten modes and all supported group sizes. The screen suite exercises the built script with simulated browser events, including privacy, resume and submission.

## Publish an update

The [`main` branch](https://github.com/Abhilashchary/human-network-game/tree/main) contains the editable source, tests and offline build. Updates to `main` alone do not publish either site. After committing and pushing a tested build to `main`, a maintainer with GitHub write access can run the following from a clean checkout.

```sh
node scripts/publish-pages.mjs --publish
```

The script runs the tests, checks the build against the committed HTML and updates `gh-pages` only when the file changes. Omit `--publish` for a local check. Review [GitHub Actions](https://github.com/Abhilashchary/human-network-game/actions) and the live page. The [deployment guide](docs/DEPLOYMENT.md) covers updating ChatGPT Sites separately, rolling back a release and moving to another static host.

## Credits

The bundled DM Sans and Space Grotesk fonts use the SIL Open Font License. Their notices are included in the HTML and in [DM Sans](fonts/dm-sans-OFL.txt) and [Space Grotesk](fonts/space-grotesk-OFL.txt). These licenses apply to the fonts.

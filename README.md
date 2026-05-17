# Pioneer Acres

Pioneer Acres is a lightweight web prototype for a cozy **Minecraft meets FarmVille** NFA farming game. Players manage glowing land plots, crops, livestock, buildings, avatar worker tasks, seasonal events, and an NFA portfolio panel.

## Brand Direction

- **Game:** Pioneer Acres
- **Tagline:** Land you truly own.
- **Sponsor:** Sponsored & Run By LiquidManzana
- **Creator:** A creation of Innit2winniTgaming
- **Core loop:** Buy land → Build on land → Add crops/livestock → Assign tasks → Collect resources → Earn rewards → Expand territory

## Development

Install dependencies:

```bash
npm install
```

Run the prototype:

```bash
npm start
```

Run tests:

```bash
npm test
```

Build production assets:

```bash
npm run build
```

## Project Structure

```text
src/data/gameConfig.js      Data catalogs for resources, crops, buildings, livestock, NFA plots, avatars, and seasonal events.
src/systems/gameState.js    Pure game-state helpers for buying land, planting crops, placing assets, and collecting rewards.
src/systems/render.js       DOM renderer for the top bar, farm grid, navigation, context panels, and quick actions.
src/styles.css              Premium cozy farm UI styling.
docs/game-framework.md      Editable design and implementation guide for future developers.
tests/gameState.test.js     Node test coverage for core state transitions.
```

## Design Goal

The prototype is intentionally easy to change: most design content lives in `src/data/gameConfig.js`, while state transitions live in `src/systems/gameState.js` and UI composition lives in `src/systems/render.js`.

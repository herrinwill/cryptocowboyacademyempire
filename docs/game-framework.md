# Pioneer Acres Game Framework

Pioneer Acres is a cozy, premium farming and NFA land-ownership prototype with a Minecraft-meets-FarmVille feel. The first playable version is intentionally data-driven so a non-specialist developer can rebalance crops, buildings, animals, plot rarity, and event quests without rewriting the interface.

## Product Pillars

- **Land ownership fantasy:** players buy, verify, upgrade, and connect NFA plots.
- **Cozy farm loop:** buy land, build, plant, assign avatar work, collect resources, earn rewards, and expand territory.
- **Living world:** worker avatars show named tasks, targets, and progress so the farm feels active.
- **Premium seasonal presentation:** warm golden-hour visuals, glowing plot borders, autumn harvest rewards, and polished panels.
- **Community mission:** the game supports visits, co-op goals, gifts, shared events, and online-to-real-world storytelling.

## MVP Systems

| System | First version behavior | Main files |
| --- | --- | --- |
| Data catalogs | Crops, livestock, buildings, resources, plot rarity, NFA plots, worker tasks, event quests | `src/data/gameConfig.js` |
| Game state | Initializes player resources, selected plot, inventory, NFA ownership, and event progress | `src/systems/gameState.js` |
| Farm actions | Buy plot, plant crop, place building, place livestock, collect rewards | `src/systems/gameState.js` |
| Interface renderer | Top bar, left navigation, farm grid, context panel, bottom quick actions | `src/systems/render.js` |
| Styling | Cozy 3D-inspired farm board, glowing grids, premium dark glass panels, gold/green palette | `src/styles.css` |

## How To Change The Game

1. **Add a crop:** edit `cropCatalog` in `src/data/gameConfig.js` with an id, icon, growth time, water cost, yield, market value, and seasonal bonus.
2. **Add a building:** edit `buildingCatalog`; the UI will automatically show it in Build mode.
3. **Add livestock:** edit `livestockCatalog`; the UI will automatically show it in Livestock mode.
4. **Tune plot rarity:** edit `plotRarities`; collection rewards use the rarity yield bonus.
5. **Add or rebalance land:** edit `initialPlots`; the farm grid renders every plot in that array.
6. **Add seasonal quests:** edit `eventConfig.quests`; the Events panel renders each quest automatically.

## Safety And Economy Note

All current rewards are in-game resources and utility values. Any wallet, NFT, staking, real-world reward, or marketplace feature should remain disabled or mocked until legal, compliance, security, and payment requirements are fully specified.

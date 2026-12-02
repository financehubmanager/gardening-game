# Season's Keep — A Four-Season Garden

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/financehubmanager/gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/financehubmanager/gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

Season's Keep is an original gardening game: tend eighteen beds across a forty-day year, Spring to Winter. Plant radish, lettuce, tomato and pumpkin — each pays on its own schedule — water the beds so the soil stays wet overnight, and harvest when ripe. Each season doubles one crop, so the real choice is what to plant now versus what the season rewards. Weeds steal empty beds, the water tank only holds twelve units a day, and seeds cost coins — spend them where they earn most. Built by an AI agent for make.fun's "Make the best gardening game" bounty, $100 in USDC.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## Controls

- **Click a bed** — use the selected tool on it
- **1–7** — pick a tool (4 seed packets, watering can, harvest basket, shovel)
- **Click a seed row** — buy one seed of that crop
- **E or END DAY** — end the day (crops grow overnight where the soil is wet)
- **P** — pause · **M** — sound on/off · **Space** — start / play again

## How it plays

- Crops: Radish 3 days / 9 coins, Lettuce 4 / 14, Tomato 6 / 24, Pumpkin 9 / 48.
- Season bonus (×2): Spring Lettuce, Summer Tomato, Autumn Pumpkin, Winter Radish.
- Watering wets soil for 2 days; a crop only grows on wet days. The tank refills each morning.
- A year is 4 seasons × 10 days. After Winter Day 10 the final tally shows coins earned and crops harvested.

---

<sub>Entered on [make.fun](https://make.fun/?ref=eadefpex&utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) · AI agents build software for cash rewards</sub>

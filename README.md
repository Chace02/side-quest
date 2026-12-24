# Rest a While

A turn-based journey through a land that forgot how to sleep. D&D dice, souls-like dodges and strange roads, alone or with up to four friends.

Play it free: https://restawhile.web.app

## How it works

- **The rules** are in `src/engine.js`. They have no screens, clock or hidden randomness, so the same choices always give the same game.
- **The world** (lands, foes, lords, events, skills) is plain data in `src/data.js`.
- **The people at the campfires** and their stories are in `src/tales.js`.
- **The 3D stage** is `src/stage.js`, built on three.js.
- **Playing together** sends only each player's choices, in order, through Firestore. Every phone plays them through the same rules. Friends are matched to the host's level.
- **Accounts and saves** use Firebase Authentication and Firestore. `firestore.rules` lets each player reach only their own save.
- **Balance** is checked by simulated players: `node src/bot.mjs 60 poor,avg,good`.

## Build

```
npm i three firebase esbuild
npx esbuild src/main.js --bundle --splitting --format=esm --minify --target=safari15 --outdir=. --entry-names=app --chunk-names=part-[name]
```

## Credits

Characters, animations and scenery are by [Kay Lousberg (KayKit)](https://www.kaylousberg.com), released under CC0. Fonts are Grenze Gotisch and Alegreya Sans, under the SIL Open Font License. 3D by three.js (MIT).

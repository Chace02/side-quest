# Rest a While

An open-world adventure through a land that forgot how to sleep. Explore, find the dusk lamps, and put the lords to bed in real-time, souls-like fights, alone or with up to four friends.

Play it free: https://restawhile.web.app

## How it works

- **The rules** (levels, gear, crafting, people, events) are in `src/rules.js`. They have no screens or clock.
- **The live part** (moving, fighting, how foes think) is `src/sim.js`. It draws nothing, so robots can play it at full speed.
- **The maps** are made from a seed in `src/world.js`: three campfires, three guarded lamps, one lord, and always a way through. The tutorial road from the inn to the first campfire is made there too.
- **The world** (lands, foes, lords, events, skills) is plain data in `src/data.js`, and the people at the campfires are in `src/tales.js`.
- **Creatures** are sculpted in code: `src/flesh.js` wraps one smooth skin round a set of bones, and `src/beasts.js` shapes and moves them. Their moves, the hidden bosses, weapon types, weather and rivals are in `src/data2.js`.
- **Gear** (four-piece armor, set bonuses, perks, weapon mastery, unique prizes) is in `src/gear.js`. Extra boss moves are in `src/lords.js`, the class stories in `src/saga.js` and `src/saga2.js`, the main story in `src/story.js`, the class paths in `src/tree.js`, and button pictures in `src/icons.js`.
- **The 3D stage** is `src/stage.js`, built on three.js. Screens and controls (touch, keyboard and mouse, controller) are in `src/core.txt` to `src/core8.txt`, which `src/join.py` joins into `src/main.js`. The tutorial is `src/core8.txt`.
- **Playing together** is live, through Firebase's Realtime Database. Each phone moves its own hero and the host's phone moves the foes. Friends are matched to the host's level. `database.rules.json` says who may write what.
- **Accounts and saves** use Firebase Authentication and Firestore. `firestore.rules` lets each player reach only their own save.
- **Balance** is checked by simulated players: `node src/bot.mjs 5 avg knight,witch`, and groups of one to three with `node src/duo.mjs ./sim.js 10`.

## Build

```
npm i three firebase esbuild
npx esbuild src/main.js --bundle --splitting --format=esm --minify --target=safari15 --outdir=. --entry-names=app --chunk-names=part-[name]
```

## Credits

Characters, animations and scenery are by [Kay Lousberg (KayKit)](https://www.kaylousberg.com), released under CC0. Fonts are Grenze Gotisch and Alegreya Sans, under the SIL Open Font License. 3D by three.js (MIT).

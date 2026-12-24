# Rest a While

**[Play it at restawhile.web.app](https://restawhile.web.app)**

A cozy pixel souls-like that runs in a web browser and installs on a phone. Make a character, explore random regions, rest at campfires, and face lords with silly names. Up to four people can play together with a five-letter code.

- **Fight:** seven weapon types, class moves, parries, nine kinds of foe, wandering champions and five lords, with a map that fills in as you explore.
- **Unwind:** fish, cook meals, bond with a companion and decorate your camp.
- **Together:** parties by code or from your friends list, plus a daily challenge with a leaderboard that never shows strangers your name.
- **iPhone:** open the site in Safari, tap Share, then Add to Home Screen.
- **Free to run:** plain HTML, CSS and JavaScript, no server of its own. Players' phones talk directly to each other using [PeerJS](https://peerjs.com) (MIT license), which also runs the free service that introduces them.
- **Saves** stay on each player's device. Players can also make a free account (email and password) to keep progress online and move between devices.

| File | What it does |
|---|---|
| `index.html` | The whole game: art, sound, combat and co-op |
| `build.sh`, `firebase.json` | Gather the website's files and publish them with `firebase deploy --only hosting` |
| `config.js` | Which Firebase project holds the online saves |
| `firestore.rules` | Lets each player reach only their own save |
| `tests/` | Checks of accounts, saves and co-op |
| `sw.js` | Lets the game open without a signal |
| `manifest.webmanifest` | Name and icon for the installed app |
| `peerjs.min.js` | PeerJS 1.5.5, used for playing together |

The fonts are Pixelify Sans and Jersey 15 (SIL Open Font License).

The game was first called Side Quest, so this project's address and some internal names still say so.

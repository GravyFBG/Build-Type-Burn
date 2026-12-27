# Build Type Burn

**Play:** https://gravyfbg.github.io/Build-Type-Burn/

A space war game you play by typing orders, like the browser games of 1999. Build, wait, attack, read the report. Play alone or in two-player co-op.

- Runs in the browser (installable as a home-screen app). Hosted on GitHub Pages.
- Solo needs no setup and works offline once it has been opened.
- Co-op needs a free Firebase database, set up once (below). Players need no account.

## Files
Everything sits at the top level of the repo:
`index.html`, `config.js`, `database-rules.json`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `privacy.html`, `README.md`.

The whole game is in `index.html`. Only `config.js` holds your own settings, so updates won't touch it.

## Turning on GitHub Pages
Repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → Save. After a minute the game is at the address above.

## Setting up co-op (once)
1. Go to https://console.firebase.google.com and create a project. Google Analytics isn't needed.
2. In the menu, open **Databases & Storage → Realtime Database** and press **Create database**. Pick a location near you, then **locked mode**.
3. Open the **Rules** tab, replace everything there with the contents of `database-rules.json`, and press **Publish**.
4. On the **Data** tab, copy the database address. It looks like `https://your-project-default-rtdb.firebaseio.com`.
5. In this repo, open `config.js`, paste the address between the quotes and commit.

The address isn't a password. The rules only let someone open a game if they know its 8-character code, and they don't allow listing games. Someone could still use the address to create games of their own in your database. Stay on the free plan and the worst case is that it hits its free limit.

## Playing co-op
1. Press **Co-op**, type your name and start a game.
2. Send your partner the invite link. The clock starts when they join.
3. To get your place back on a new phone, join with the same code and the same name.

- **Own empires:** each player has a homeworld. `send 100 ore` or `send 5 troopers` helps your partner.
- **I build / I fight:** merges both empires into one. One player builds, the other attacks and scans. Switch whenever you like. **Own empires** splits everything evenly again.
- Attack the same world within 3 game hours of each other and both fleets strike together.
- `say` sends your partner a message.
- Speed is shared, and either player can change it.

## Good to know
- The game is worked out by whichever player is online. If nobody is, `real` speed catches up in full when someone returns, and `fast` and `normal` stop after 24 game hours.

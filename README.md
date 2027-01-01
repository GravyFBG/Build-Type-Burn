# Build Type Burn

**Play:** https://gravyfbg.github.io/Build-Type-Burn/

A space war game you play by typing orders, like the browser games of 1999. Explore, build, wait, attack, read the report. Play alone or in co-op with up to six players.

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

## The universe
Every new game makes a new map, and everything on it starts as **Unknown**.

- `probe 7` finds out what place 7 is: a world, a deposit or a shipwreck. A probe costs 15 ore and can be shot down over hostile worlds. What one player finds, everyone on the team sees.
- Garrison reports are exact for 6 hours, then get less and less reliable. Probe again before a big attack.
- Some worlds are rich, a fortress, a shipyard, or have ancient ruins with a treasure. The Swarm and the Elder take more worlds as time passes.
- **Goal**, picked when a game starts: destroy both enemy home bases, hold 75% of the worlds, or take every world.

**Dying stars.** A giant star swells for 12 game hours, with a ring showing exactly what it will take, then becomes a black hole. Use `recall` for workers, `evacuate dusk` to save part of a captured world, and `relocate to korr` to move your homeworld (250 ore, 100 gas). If your homeworld is still inside when it goes, the survivors escape with about half of everything.

**Other events.** Meteor showers do damage and leave new ore behind. Ion storms slow fleets and blind probes. Wormholes are shortcuts. Dangerous events only begin while someone is playing.

**Shipwrecks.** `salvage drift with 2 workers and 5 tanks` sends a crew. Searching takes 6 hours with one worker, 3 with two, and 1 with six, which is as fast as it gets. A crew of four or more is out before a hot reactor can blow. Inside: ships, ore and gas, a star chart, or lost technology, which one player holds and can `send` to another. Some wrecks are trapped (10% unless you change it when the game starts). The clue a probe gives is always true, so read it first.

**Danger rings.** In games from 4.2 on, a coming disaster has a ring on the map, and its solid edge shrinks as time runs out. A gas leak reaches 1 hour of flight and an eruption 2. Cave-ins, quakes and plagues only strike the place itself. Every worker inside dies when it hits, at work or in flight, but home is always safe. Red workers won't get clear, green ones will.

**Disasters.** From day 3 on, quakes, cave-ins, gas leaks, plagues and eruptions strike deposits you work and worlds you hold, more often the more you have and the more players are online. While you are away they are rare and nobody dies. You get 6 game hours of warning, plus 4 for each level of `upgrade early warning`. `recall` everyone, because half the workers and a third of the guards there die. Afterwards the place is closed until you `probe` or `scan` it, which shows whether it is fine, damaged, ruined or better than before.

**Building.** Press **Build** (or type `build` and Enter) for a menu with groups: Homeworld, Economy, Buildings, Barracks, Factory, Starport and Lab. Things you can't build yet are hidden, and marked New! once they unlock.

## Food, guards and upgrades

- **Food.** Every unit eats: 1 for workers and infantry, 2 for tanks and aircraft, 6 for battle cruisers. Your homeworld feeds 10, each farm 10, each captured world 25 to 60, and a captured home base 80. Farms get more expensive as you add them. Nobody has to work on them, in games from 4.1 on.
- **The start.** A new game begins with two workers, 420 ore and nothing else (100 ore before version 4.3). Build workers and farms first, then a barracks for troopers and medics. No raid reaches you in the first two days. Games started before version 3.2 keep their old rules.
- **Guards.** Units only defend the place they are at. `station dusk with 5 tanks` guards a world, `spread` shares half of what is docked over all your worlds, and `build 2 turrets at dusk` adds up to 4 turrets. `recall dusk` brings them home. A fifth of the fleet that takes a world stays to hold it.
- **Build lines.** Extra barracks, factories and starports each build at the same time as the others.
- **Upgrades.** `upgrade` lists them: weapons and armor for ground and air, engines, mining gear and your homeworld. A lab opens the higher levels.
- **Attacking.** End an attack with `careful` or `reckless`, or with `from dusk` to send a garrison.
- **Scanner.** 90 ore, no gas, no factory, one hour to build. A line then grows from your homeworld and crosses the map in 6 game hours. Every uncharted place it passes shows a hint: large mass, small mass or metal echo. `pulse` sends another for 40 ore and 15 gas, once the scanner has rested 2 hours. Pulses also find planets that changed hands and raids being gathered, but never troops. An enemy whose home base a later pulse crosses raids 2 hours sooner, unless a spymaster sits on your council.
- **Old news.** The map shows who held a world when you last pulsed or probed it.
- **Raid radar.** `upgrade raid radar` spots raids on you 4 hours sooner. Needs a scanner and a factory.
- In games started before 4.4 the scanner still costs more, and `scan 7` shows one place at once every 12 game hours.
- **Being sacked.** Raiders take 40% of what is outside your vault, which holds at least 1,000 ore and 300 gas. Then your homeworld is left alone for 12 game hours.
- `disband 10 troopers` frees their food.

## Workers

- Games from 4.1 on. Every worker has a number and a status: `move worker 3 to mine 1`, `move workers 1 2 5 to gloam`, `move all idle to refinery 1`, `move worker 3 to home`. Or tap them in the Workers list, then tap where they go.
- Every building needs a worker to put it up, then he waits at home. `build 1 farm with worker 3` picks who does it, even if he is busy hauling or mining.
- A mine or refinery holds up to 5 workers and never runs out: 6 ore or 3 gas an hour each. You can have 4 mines and 3 refineries. Deposits near home pay better, but run out.
- From 4.2 on, flying takes time: out, back and between places. Workers earn nothing on the way, and you can turn them around. Mines and refineries are at home, so moving there is instant. A worker called home to build flies back first.
- About one in three is nervous. Those leave by themselves when a disaster is near, sometimes too late and sometimes for nothing. The others stay until told.
- Worker numbers, and who is nervous, start over when a co-op empire is merged or split.

## Officers

- New in 4.0, for games started from then on. They turn up in shipwrecks, on worlds you capture and after hard-won battles, and an academy trains cadets.
- You can have two, up to six with an academy and its upgrades.
- Each holds one post: leading a fleet (`attack dusk with 20 troopers led by voss`), governing a world (`assign voss to dusk`) or a seat on the council (`assign voss to council`). An officer is good at one and half as useful at the others.
- Three ranks. Each brings a choice of two perks (`promote voss`).
- If their fleet is destroyed or their world falls, they are captured. You have five days: retake the world, pay (`ransom voss`) or swap an enemy commander you hold (`trade voss`). Reminders come at 3 days, 1 day and 6 hours. After that they are gone. The last deadline never passes while nobody has the game open.
- Named commanders hold the enemy home bases and lead some of the bigger raids. You can hold two as prisoners.
- In co-op everyone has their own officers, and a teammate who takes the world frees yours.

## Ore and gas
Deposits hold ore and gas. You know one from the start, and probes find the rest. Workers shuttle between them and your homeworld.

- `build 2 workers`, then `harvest flint with 2 workers`. `recall flint` brings them home.
- `deposits` lists what's left. Deposits run dry, and the richer ones are further out.
- Each player can have up to 8 workers on one deposit. It gets crowded: the first three bring home the most and each one after that brings less, so spreading out pays.
- If your homeworld is sacked, a third of your workers die and you move to the nearest other world you hold. If it was your only world, the game is over. In co-op a player with nowhere to go starts again with half of what they had, and the game ends once every player has fallen. A raid that lands while you are away can't take your homeworld.
- Enemies grow as you grow: each world you take makes raids and garrisons bigger.

## Several games at once
The game opens on a main menu, and the **Menu** button brings you back to it. Solo games pause while it is open, except at `real` speed. **My games** in the menu lists every solo and co-op game on this browser. Tap one to jump to it. The x deletes a solo game for good, or takes a co-op game off your list.

- Four speeds. A game hour takes 15 seconds on `fast`, 1 minute on `normal`, 5 minutes on `slow` and a real hour on `real`.
- Solo games at `fast`, `normal` or `slow` pause while you're in another game. Solo games at `real` speed keep running.
- Co-op games follow their own clock, whoever is in them.
- If a raid or a dying star threatens you in another game, the log says so and the button changes to **Menu !**. This only works while the game is open.

## The map
Pinch or scroll to zoom. Up close, planets, ships and deposits are drawn in more detail. The row of buttons along the bottom jumps to any planet you know and tells you about it, or puts its name into the order you are typing. A ! means a raid or a disaster is coming there. Tap a comet to catch it: it may bring ore, gas, or light up an unknown place. Comets carry something at most once every 3 game hours.

## Skirmish
A separate battle against the computer: plan, watch, plan again. Best of three, and both sides get their whole army back every round.

- **Army:** six groups from 12 unit types, doubles allowed. Every group is worth the same. Hold your finger on a unit to see what it does.
- **Planning:** no clock. Each group gets a place (top, middle or bottom row, front or back) and one order. Scouts show three of their six groups; the rest stay hidden.
- **Orders:** hold, charge, flank (cross to another row) and hunt (go after one unit type). Tap them, or type `tanks hold top front`, `fighters flank bottom`, `rocketeers hunt fighters`. Two groups of one kind are numbered: `tanks 2 charge`. `fight` starts the round.
- **The fight** runs by itself for up to 50 seconds. **Fast** speeds it up. Your commander has three commands, each once a round: tap one and a target, or type `shield tanks` or `bombing run top`. The Sniper's Reveal is used while planning.
- **Between rounds** both sides pick an upgrade and can swap one group (`swap tanks for drones`).
- **Levels:** harder computers plan better. They get no extra troops and only know what you showed in earlier rounds.
- **Practice** is a single round that explains itself. **Menu** pauses, and **Resume battle** goes back. Closing the game loses the match.

### Team battles
Team battles still use the older rules: three minutes, lanes, energy and six units.

- **Against real players:** 1 v 1, 2 v 2 or 3 v 3. **Against computers:** 2 v 2 up to 5 v 5, on easy, normal or hard.
- Start a room, send the invite link, and let everyone pick a side. The host picks the battle and starts it. Computers play any seats nobody took.
- There is one lane per player (at least two). Each player looks after one, but can send units down any lane. Tap a lane number or the lane on the map, then tap units, or type `tank 3`.
- Everyone has their own energy.
- If someone drops out or switches away from the game, a computer covers for them until they're back.
- You can change your name mid-battle in Settings. The host can remove a player, and a computer takes the seat.
- Uses the same Firebase database and rules as co-op. Rooms are deleted when the last player leaves.

## Playing co-op
1. Press **Settings → Co-op**, type your name, pick the goal and start a game.
2. Send the invite link to up to five people.
3. Press **Start the clock** whenever you like, alone or with everyone in. People can still join later. Each one brings a new region with six more worlds, and the enemy home bases get tougher.
4. Want to do something else for a while? Press **Menu**, then **My games**, and jump to another one. Your seat stays yours. **Leave this game for good** in the Co-op panel gives everything you have to the others, or deletes the game if you're the only one in it. On a new phone, join with the same code and the same name to get your place back.

**Testing alone:** open the invite link in another tab and join with a different name. Each tab plays as its own player.

- **Own empires:** each player has a homeworld. `send 100 ore to sam` or `send 5 troopers to sam` helps a partner. With only one partner you can leave off the name. Everything you send travels at the game speed, so a partner in the next region is several game hours away. `support status` shows what's on its way and who is about to be raided.
- **I build / I fight:** merges every empire into one, with builders and fighters. Switch whenever you like. **Own empires** splits everything evenly again.
- Attack the same world within 6 game hours of each other and the fleets strike together.
- `say` sends everyone a message. Orders that change the game show in everyone's log, with the player's name.
- Your own losses show as red **LOST** bars in the log. A partner's show as normal lines.
- Speed is shared, and any player can change it. You also pick one when the game starts.
- **Change my name** is in Settings and in the Co-op panel, or type `name Gravy`.
- The host (whoever started the game) can **remove a player**, or type `kick sam`. Their ships, ore and gas are split between everyone left. They can join again with the code.

## Good to know
- Updated from an older version? Paste `database-rules.json` into the **Rules** tab again, so players five and six show as online. Games from before version 2.0 can't be played any more. You can delete them under `games` on the **Data** tab.
- Pinch, scroll or drag to move around the map. **Full screen**, at the bottom right of the map, fills the screen with it.
- **Hold your finger** on a world, fleet, building, unit, worker, or the ore, gas and food at the top for a closer look (right-click with a mouse). The buttons in the box type an order, and nothing is sent until you press Enter.
- A red **LOST** bar in the log says what is gone and what did it. Tap it to see where.
- **Settings → Copy game log** copies the whole log. Each game keeps about its last 2,000 lines, for the 5 games played last, in that browser only.
- **Settings → Theme** has Winter, Spring, Summer, Fall and Cream, each light or dark, plus the Green and Amber CRTs. **Keys** changes the style of the buttons, and `Auto` picks one that suits the theme. You can also type `theme winter dark`.
- **Settings → Update log** lists every release. Add an entry to `CHANGELOG` in `index.html` with every release.
- The game is worked out by whichever players are online. If nobody is, `real` speed catches up in full when someone returns, and `fast`, `normal` and `slow` stop after 24 game hours.

# Count Carmine: The Velvet Duel

A single-file browser game (`count-carmine/index.html`, canvas + a little DOM) with its backups, saves, tests and work notes. `README.md` is for players. Folders, the git workflow and team rules are in `CONTRIBUTING.md`: read it first.

## Rules for every change
- Before you start, and again before you push, run `git fetch` and look at `git status -sb`. The owner also pushes straight to `main`, so it moves without a pull request. If you are behind, `git pull` on `main`, and bring a branch up to date with `git merge main`. Never start new work from an old `main`.
- Work on a branch and open a pull request. Never push to `main`. The owner (`peterhao2003`) approves and merges.
- Say what you are working on before you start: the game is one large file, and two edits to the same lines conflict.
- `count-carmine-backups/` is history. Do not edit it.
- Never commit secrets or live saves (`count-carmine-saves/save[1-4].json`).

## Versions and release stages
The version lives in one place: `const VERSION` near the top of the script in `count-carmine/index.html`. Everything else is derived from it.

| `VERSION` | Title screen shows | Meaning |
| --- | --- | --- |
| `1.7.0-beta.1` | v1.7.0 Beta 1 | first test build for a small group |
| `1.7.0-pre.1` | v1.7.0 Pre-Release 1 | later test build, close to final |
| `1.7.0-rc.1` | v1.7.0 RC 1 | release candidate: only fixes from here |
| `1.7.0` | v1.7.0 | final release |

- Order, oldest to final: beta, pre, rc, release. The number after the stage (`.1`, `.2`) counts builds of that stage.
- The stage words are `beta`, `pre` and `rc`, all lowercase. `STAGE_NAMES` next to `VERSION` maps them to the text on screen. An unknown stage word still works and is shown as written.
- `VERSION_STAGE` is `''` for a final release. The title screen draws any stage in gold and a final release in cream (`drawTitle`).
- Git tags carry the same string with a `v`: `v1.7.0-beta.1`. A GitHub Release for any stage but final is marked "pre-release".
- Before 1.7.0 the project had no stages: `v1.6.2` and `v1.7.0` are plain releases.
- `VERSION = '...'` in `count-carmine/server.py` is the save server's own version and is a different number. Never put a stage in it: `start-game.command` compares it as plain numbers.
- Raising the version, tagging and releasing are the owner's job. Change `VERSION` only when the owner has asked for it, and do it in the pull request.
- Pre-release builds do not get a numbered copy in `count-carmine-backups/` unless the owner asks.

## Contributors strip
Under the game, bottom right: `#contrib` in the page (the last child of `#stage`, after `#view`), filled by the `CONTRIB` list in `index.html`. Each entry with a `gh` field shows that GitHub account's current profile picture, fetched from `https://github.com/NAME.png`. An entry without `gh`, or one whose picture fails to load (offline), shows a coloured circle with the initial. Every picture and the "Contributors:" text open the project's GitHub repository (`CONTRIB_HOME`, `https://github.com/peterhao2003/peterhao2003`) in a new tab; the person's name is the tooltip. To add a person, add one line to `CONTRIB`. It is hidden in full screen and sits in the page flow on screens under 640px wide.

## How to play text
One markup, two places: `<div id="helptx">` (the "Controls and how to play" button under the game) and the How to play panel on the title screen, which copies its inner HTML (`HOWTX`). Keep it as headed sections (`.hw` > `h4` + `ul`) with key chips (`<kbd>`) in `ul.keys`. Do not turn it back into one paragraph. The tests read `#helptx` text and look for phrases such as `25% for a mini boss`, so keep each such sentence whole inside one list item.

## Settings tab and key bindings
The camp's Settings tab (its ids still say `sound`: `tb-sound`, `tab-sound`, `mtab==='sound'`) holds the sound settings and a Controls list where a player gives every action their own key or mouse button. The bindings are kept per device in the localStorage key `cc_set1`, never in a save.
- The remap happens at the input layer only: the `alias` table turns a physical key or button into the game's action letter. Game code keeps reading the letters (`K.e`, `tap('r')`); do not read `e.key` anywhere else.
- A text that names a key must show the player's own key. In a new string use `sgKey('e')` (gives "E", "Space", "Left click"). Texts that pass through `say()`, `prompt()` or `card()` are translated from today's letters by `sgTx`. The `<kbd>` chips of the How to play text are rewritten by `sgHelp`.
- Mouse aim is a choice at the top of the Controls list ("Control: Keys / Mouse aim", preference `ctl`). While it is on, the hero faces the pointer's side, shots and throws fly to the pointer, there is no lock-on, and left and right click are the light and the heavy attack. `sgAim()` says whether it is on in a fight, `sgAimAt()` gives the pointer in world coordinates. New code that makes a shot or a throw must pass its angle through `sgAng(...)` and must not lock onto a foe while `sgAim()` is true. With the choice on Keys every hook does nothing.
- Other features add their own switches to the tab by pushing a row into `SGROWS`, and keep device preferences with `sgGet(name, fallback)` / `sgSet(name, value)`.

## Banners and floating texts
`say(text, seconds)` shows the banner under the HUD. Banners queue (the `qf` block in front of `say`): a new line waits until the one on screen has been up long enough to read, warnings (every `hintOnce`) jump the queue, and a long line wraps onto two lines. The queue is off in tests (`window.__noCamp`), where the newest line wins at once as before; a test that wants the queue sets `window.__qfQ=1`. To change how the banner looks, change `qfBanDraw`. For 0.7 s after the arrival walk-in (`endCut`) and after a run is continued nothing can hurt the hero (`qfSafeOn()`); `setupStage` alone gives no such time.

## Air attacks and lock-on
Every heavy attack in the air starts in `dzAir()`; the axe, sword, spear and daggers add their own second part there (the `dz` block). `dzLock()` says whether lock-on is allowed at all (not with mouse aim). A thrown shield or a locked arrow in the air picks flying foes first, then the highest one, and bounces off ledges toward its target.

## Bow draw
A light bow shot is drawn by holding the light attack (E, or the left button with mouse aim; `bqStep`), and `bqD` gives the damage of everything the bow shoots. The owner asked that a full draw "do 65% more damage than uncharged": `BQ.tap` is `BQ.full/1.65`, so keep that ratio when you change either number. The fan of a light shot closes as the draw grows (`bqFan`: `BQ.fan` apart on a tap, `BQ.focus` less at a full draw), so far away a full draw lands every arrow on one foe while a tap may land one. A drawn arrow locked on a foe also turns toward it harder (`lkr`), and with mouse aim the reticle closes the same way (`sgSpread`). From the ground arrows still fly straight. `bow-focus.js` checks the draw; `bow-quiver.js` checks the rest of the bow.

## Climb islands
An island with the goal `climb` is a rock face (the `ck` block in front of `towerPlats`). The jump key is held to climb and never jumps there, also for a Sylph. All of its state is in `gs.ck`, which `setupStage` builds again on every arrival; nothing of it is saved. Dying there starts the climb again at the foot (`ckDie` in `hurtP`, in front of `scExe`). `ckUp(dt)` runs early in `upP` and returns true while the hero is on the rock, so anything placed after it in `upP` does not run then. Climb islands carry no forge. The rock face ends at the summit ledge: `ckRim(x)` is its top edge (level with the summit ledge across it, lower beside it), and nothing of the rock is drawn above it (`climb-top.js` checks the pixels). A hanging hero's feet stay `CKHAND` under the rim, so the hands are on it; under the summit ledge, reaching the rim with the climb key held is the pull-up onto the summit.

## Forge, chest and throw animations
The `hn` block in front of the forge holds: the forge's own dry ledge on a flooded island (`hnLedge`; the flag `hnF` on that platform keeps it from moving, crumbling or breaking), the forge and enhance poses (`hnPose`), the hands-on chest opening (`hnChest`; the reward is still given by `openChest`, 0.34 s in) and the throw arm (`hnQ`). `hnBusy(dt)` must stay the first term of `const busy=` in `upP`. With scenes off (`noScene()`, as in most tests) a chest opens at once.

## Victory screen
The throne on the Victory screen (`drawWin`) holds the player's own hero: `jnHero` draws it with `drawP` in a seated scene pose (`PZ` with `crown:1`, drawn by `pzCrown`), so race, armor, cape, the weapon in hand with its forge glow, the other weapon and the shield all come from the hero's own drawing. The pose and a trident still in flight are put back after the call. `WINX` and `WINS` place and size the hero. `win-hero.js` checks every race with every weapon, that the weapon is held upright, that nothing reaches the title, and the panel's lines.

## The Count's remains
After the Count's finisher his body stays where the scene left it and crumbles to ash before the Victory screen (the `rm` block in front of `scFin`; his dying then lasts `RM.t` seconds). A finisher hands his body over by giving its scene a `body()` that draws the body as the scene left it, at full alpha, and must then not fade him itself. Gate that on `cnt`: the mini bosses and the golem share these scenes and still fade before their own death runs. A skipped finisher hands over his picture where he fell, in the old 2.4 s. Every weapon's finisher hands him over; the spear and the fists lay him flat on his back first, without his blade (`rmNb`: a blade standing up out of a lying body reads as a candle), with the cape under him cut off at the floor. If the hand-over fails, `drawB`'s old fade is used. `count-remains.js` checks it with scenes on (every other test runs without them).

## Boss moves
The bosses spread their turns over all their moves. Count Carmine (`bossPick`) and the mini bosses (`ai2Pick`, `pickMove`) first pick a move not shown yet in this fight (`B.mu`, `o.mu`; for the Count, the moves new to his phase before older ones), then one not used in this round (`B.dk`, `o.dk`), and start a new round once every move of the phase has had its turn. So in a fight of normal length a move other than the thrust seldom comes twice, and the weights in `BW` and `caWeigh` mostly set the order. A short fight has too few turns for all of them (the Count gets about 20 in 60 s, for 28 moves), and Rising Crescent and Sky Blink only answer a hero in the air. A move counts as shown when it starts (`caShow` in `bossStart`). The Count's thrust stays outside the rounds and keeps its share of `BW`. Answers to a hero who keeps jumping come at most `AI2CAP` in a row, and only one at a time while the boss still has moves to show (`ai2Fresh`). A new move of the Count goes in `BW` and `bossStart`; a new mini boss move goes in `MB[...].mv` and `MV`. `boss-all-moves.js` measures it over whole fights. The sea bosses (`oqc`, `oqs`, `oqh`) keep their own order.

## Simple and Full detail screen, short descriptions
The `hd` block in front of the HUD holds the Screen choice of the Settings tab (a row in `SGROWS`, device preference `hud`, default Simple; `hdOn()` says whether Simple is on). Simple draws the top-left plate itself (`hdBars`: health, stamina and a row of round icons) and a small isle box (`hdIsle`). Each icon shows a picture of what its key does with the weapon in hand (`hdVar` picks it from `HDG`: a skill per weapon, the knife, both daggers, the trident or the blood orbs for the throw, the jump smash or the sky shot for the air attack, the shield), the seconds left while it recharges (`hdLeft`), a ring when it is ready again, and the player's key under it wherever there is a mouse (`hdKeys`; none on a touch screen). `hud-icons.js` checks the pictures, the seconds, the keys (every short key name fits) and the ring. Full detail is the HUD as it was, pixel for pixel, except that a label too long for the room in front of its bar (a long key name) is squeezed to fit, by at most 15% (`hud-fit.js` tries every short key name). A test that reads the HUD's words sets `SG.pref.hud='full'` first. A new row in `hud(0)` needs an icon in `hdBars` to show in Simple.
Cards in the camp show a short line from the table `HDS` with a Details control. The full text stays in the card's HTML (a `details` element), so tests that read card text still find it. A new `card()` call in `render()` wraps its description in `hdD(kind,id,text)`, or it shows its full text. A short line that carries a number must be changed together with the rule it describes (`hud-short.js` compares most of them with the game's values).

## Ocean quest (switched off)
The `oq` block after the water block is the frame of the ocean side quest: a third card at the route choice after isle 11 on Hard and God, three sea levels in a row, a clock, pillars to hide behind, and the Trident as the reward. Its three bosses each have a block of their own right after it, registered with `oqBoss`: the Bell Crab (`oqc`), the Sea Serpent (`oqs`) and the Hydra (`oqh`). The quest is still switched off, because the sea's look and the hero's swimming are not finished (`count-carmine-tests/kit/OCEAN-TODO.md` has the list): `var OQ_ON=0` in front of the `oq` block, read through `oqLive()`. While it is off the card is never offered, the Hide row is left out of the Settings list, and the How to play text does not speak of it. A test switches it on with `window.__oqOn=1`. `count-carmine-tests/kit/OCEAN-HOOKS.md` lists the hooks for whoever builds the crab, the sea serpent and the Hydra. The sea's look, the dives and the scene in which the trident's parts join are the `oqv` block: it paints into the island's own cached layers by wrapping `buildGround`, `mkGrass`, `buildDecor`, `buildBg` and `drawBg`, which pass straight through off the sea theme. The hero's swim drawing is the `oqp` block: it wraps `drawP`, so whoever wraps `drawP` after it must call the previous one. While the quest is live the forge no longer offers the Trident to a player who does not own one (`oqvWon`). A warning's colour means the same for every boss: blue can be blocked or parried, purple must be swum out of, red means hide behind a pillar. Set `OQ_ON=1`, and add the help sentences, only when that list is done.

## Weapon glow
A weapon enhanced at a forge glows more at every stage (`enhBack` behind it and `enhFront` over it, with the tables `ENK`, `ENG` and `ENM` next to them). The Trident has a sea-teal glow of its own (`trEnhB`, `trEnhF`): it follows the head's outline, keeps the gaps between the tines dark, so the head still reads as a trident at stage 5, and nothing of it shines past the points (the owner asked: its soft light sits in the head's middle and ends at the tips, the stage-5 ring widens sideways, the bubbles drift off to the sides). `trident-glow.js` measures that, and that stage 0 draws no glow at all. The head sits in the flared mouth of its bronze socket (`trDrawW`), also while it spins in a thrust; `trident-join.js` checks that no background shows at that joint.

## Cached layers
The ground, the ledges, the scenery, the sky and the hills are painted once per island into off-screen canvases (`mkCv`, `buildCaches`) and only copied each frame. To have them painted again, set `dirty=true`; do not call `buildCaches()` yourself. The walk scenes between islands paint their scenery the same way (`jnLayer`), each into a picture of a fixed size: whatever is drawn past its edge is cut off, so size a picture to what it holds and measure any text before the picture is made (`sign-fit.js` checks the forest walk's signpost, `walk-props.js` the castle walk's wall and torch posts and the sky ferry's island). The `kb` block next to `groundCv` gives the old layers' memory back before new ones are painted (`kbDrop`), and looks once a second whether the layers still hold their paint (`kbWatch`), so a browser that lost them cannot leave the play field black.

## Run it locally
- `count-carmine/start-game.command` starts the game on http://localhost:3400 and keeps saves in `count-carmine-saves/`.
- To run a second copy that must not touch your saves: `PORT=5402 CC_SAVES=/some/other/folder python3 -I count-carmine/server.py`.
- Tests: `count-carmine-tests/kit/suite-run.sh count-carmine/index.html` (a Mac with Google Chrome). The kit's tools find their own folder, so they run from any copy of the project. `kit/base.html` is a snapshot of the game for the tools; refresh it from `count-carmine/index.html` before building on it.
- Speed: `run.sh` draws in software, so its timings say little about real play. `count-carmine-tests/kit/run-gpu.sh` is the same tool with the Mac's graphics card switched on; `kit/gpu-frames.js` times single frames with it.

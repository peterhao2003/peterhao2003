# The ocean quest: switched on. What was done, what is left

The quest is in `count-carmine/index.html` with its frame (`oq`) and its three bosses: Old Clapper, the Bell Crab (`oqc`), the Sea Serpent (`oqs`) and the Hydra (`oqh`). It is switched on since 2026-12-22 (`var OQ_ON=1`). A test of the off state sets `OQ_ON=0`; `window.__oqOn=1` switches it on over an `OQ_ON` of 0.

## Before the switch-on

Done since the bosses: the sea's own scenery for each level, the dives (way in, level to level, washed ashore), the beaten boss staying until the dive, the trident parts' pictures and joining scene, one warning sound per step, the swim pose, the swim boost, the hide pose and the attack poses under water for every weapon, no air-attack row in the ocean, and the forge rule (while the quest is live the forge does not offer the Trident to a player who does not own one).

The list that stood here before the switch-on, with what became of each point (nothing left on it stood in the way):
- Done 2026-12-22: the whole quest was played again with scenes on (the way in, three levels, the joining scene, the way back to the journey, washed ashore, a skipped scene, the lock for three kinds of save): no page error, no scene error. The three budget robots were run again: 48 fights (sword and spear, Hard and God, 4 runs each), 48 won; the slowest used 56% (crab), 59% (serpent) and 57% (Hydra) of its clock. The integrator's two play-through scripts do not notice the hall, the lock or the way back; a play-through of those three was made beside them.
- Done 2026-12-28 (2.7.3, `ocean-isle-11.js`; `WANT` in `ocean-fixes.js`): the quest moved to island 11 (the owner: "also change it so that hydra is at level 11"; `OQ_AT=11`, the third card beside the two of island 12). The bosses' strength was measured for a hero of island 16 and was left as it is.
- Done 2026-12-22 (`ocean-fixes.js`): the quest moved to isle 16 (the owner: "make trident quest ilse 16"; `OQ_AT=16`, the card after the Necromancer's isle; 15, beside his card, works too); no banner lies over a scene of the quest and the sea has its own words for a won level; the Hydra's HUD box no longer flashes up between its two scenes; the dives have a diving pose; the route card has its own picture and says that a death in the sea ends the run; two help sentences were reworded to what was measured (a new press of a move key leaves the hiding place; hold W to rise steadily, tap it to rise faster).
- Seen 2026-12-22, not changed: the Sea Serpent's head, its only target, can be partly beyond a wall of its level, and for up to about 2.5 s at a stretch out of a sword's reach from anywhere (never while it is winded). Between the Hydra's defeat scene and the joining scene the black bars open and close once.
- The Hydra's level was rebuilt as a massive hall after the robots' last run (2,000 wide, the body solid, the beast asleep until the hero has swum in, the sweep only as far as the neck: `ocean-hydra-hall.js`). The Hydra's budget robot (`kit/work/hydra/bot.js` of the integrator) was run again on the hall, 2026-12-21, sword and spear, 4 runs each, all 16 won: 131 to 149 s on Hard (limit 330), 165 to 178 s on God; the swim to the beast is in those times. The crab's and the serpent's rules did not change with their new looks.
- After that run the Hydra's rule changed once more (the owner: a beaten head drops off and attacks no more, so one head attacks at a time). The robot was run again on that build, 2026-12-21, sword and spear, 4 runs each, all 16 won: 135 to 161 s on Hard, 165 to 188 s on God (limit 330).
- The owner (2026-12-21): the Trident is locked for everyone who has not finished the quest, also for a player who already owns one. Built 2026-12-22 (`trLock`, `trident-lock.js`); it lives only with the quest. The help text says so since 2026-12-22 (`oqTrTx`).
- What the lock means elsewhere: Storm's Rage is earned only when every other weapon is forged (`srStruck` asks `forged(w)`), so a locked Trident does not count and Storm's Rage then needs the quest won first. A player who already owns Storm's Rage keeps it (`forged(7)` does not ask the lock; `ocean-live.js`, 2026-12-22). The admin tool lists a locked Trident as not owned (`own:k=>forged(+k)`), and handing one out does not unlock it. The weapon's hover text and a card's short line no longer add "Forging it takes ..." for a Trident that is locked or not won (`oqvWon`).
- The help text is built (2026-12-22, `oqHelp`, `ocean-help.js`): a section "The ocean quest" in How to play, the key chip for hiding, and the Trident's sentences (won and locked, not forged). It shows only while the quest is live. Its two sentences that had not been measured in play were measured and reworded on 2026-12-22.
- Tests changed with the switch-on (2026-12-22): `keybinds-2.js` (the H chip), `hud-short.js` (a locked Trident's card has 2 short lines), `ocean-off.js` (the page as shipped, then the off state through `OQ_ON=0`), `ocean-help.js` (the same; its `BASE` of the off state did not have to change), `ocean-sea.js` and `trident-lock.js` (they switch the quest off and on themselves, so they set `OQ_ON=0` first), and the tests that need a usable Trident, which now start from a save that has won the quest (`SAVE.oq|=4`): `anim-forge.js`, `bow-guard.js`, `camp-fold.js`, `climb-weapon.js`, `knight-unequip.js`, `storms-rage-forge.js`, `storms-rage-unlock.js`, `trident-glow.js`, `win-hero.js`. New: `ocean-live.js` (the page as shipped, for a save that already holds a Trident and Storm's Rage).
- A player on Easy or Normal cannot get a Trident at all once the quest is live (the quest is offered on Hard and God only), and so cannot earn Storm's Rage either, which needs every other weapon. The owner's call.
- The joining scene plays after the reward is given, because `ocean-hydra-scene.js` wants the level cleared when the defeat scene ends. A player who skips the defeat scene gets no joining scene.
- The bosses have no beaten look of their own: the `oqv` block holds back their fade in the picture (`OQVHOLD`). Since the remains (`oqvRmTake`, `ocean-remains.js`) that held picture is what crumbles away after the win, so the hack is no longer seen as a boss that stays for ever; a drawn beaten state would still be cleaner.
- The skills keep their land poses in the water; the scenes (defeat, joining, washed ashore) show the hero in a land pose. The dives have a diving pose since 2026-12-22.
- Done 2026-12-22, after the switch-on: the quest's sounds. Its code asked for 89 sound names (the frame and scenes, the crab, the serpent, the Hydra) that had no recipe, so the sea was silent; they have recipes now (`sound-names.js`, `sound-render-new.js`; the notes' section "Sounds").
- Seen at the switch-on, left as it is: the sea levels show the number of the isle just left ("Island 11 of 23 · The Drowned Deep" since the quest stands at 11; "Isle 16 of 23" before), because they carry `s: OQ_AT-1`; a wording of their own ("Side quest, level 1 of 3") would be clearer. The joining scene also plays for a player who had won before and gets 20 skill points instead of a Trident. In the sea the swings are drawn with the plain ground rows on a swimming body: the air rows and the key-frame motions of the land are left out there.

## Help sentences from the builders

### The crab
- Old Clapper, the Bell Crab, guards the first sea level. Its bell cannot be hurt: strike the soft body under the bell's rim, from either side, down on the sea floor.
- Watch its eyes: one looks at you, the other looks at what it will do next and takes the colour of the coming attack.
- Blue attacks (the claw snap and the claw slam) can be blocked or parried; a parried snap staggers the crab.
- Purple attacks cannot be blocked and a pillar does not help: swim out of the shape. Swim up over the charge and away from the spin, and swim between the bubble columns.
- When the crab beats its bell three times, a red wave crosses the whole sea: only hiding behind a pillar saves you.
- At half health the bell cracks and the great claw breaks off: the crab grows faster, and it climbs a pillar to drop on you. Leave the circle once it stands still.
- The water above the bubble columns is a place to catch your breath: only the tolling bell, and in the second half the pounce, reach you there.

### The sea serpent
- The Sea Serpent is fast: only its head can be hurt, and its body does not hurt you. After each attack it is winded for a few seconds: that is your time to strike.
- Purple lane or purple circle from the serpent: swim out of it; it cannot be blocked and hiding does not help.
- Blue tail whip and blue bolts: block or parry them. A parried tail whip staggers the serpent.
- When the serpent draws breath (red over the whole level), hide behind a pillar.
- Below half health the serpent swims faster and its body crackles purple: keep away from the body, the head is safe.

### The Hydra
- The Hydra has three heads and only the head that is awake can be hurt; its body cannot.
- A beaten head drops a part of the trident and falls off its neck: it attacks no more, and the next head wakes.
- Against the Hydra, blue attacks can be blocked or parried (a parried bite dazes the head), red means hide behind a pillar, and purple means swim out of the marked shape: over the sweep along the sea floor, above or below the beam.

### The frame
- Ocean quest: on Hard and God, the route choice after island 11 (until 2026-12-28: isle 16, the Necromancer's) offers one more card, the Drowned Deep. It is three sea levels in a row: a crab, a sea serpent and a three-headed Hydra, which holds the Trident. One try in a run; afterwards the journey goes on from the same route choice.
- Each ocean level has a time limit before you drown: 4:00, 4:30 and 5:30. If it runs out you are washed ashore with 25% health, the quest is closed for this run and the journey goes on. A death in the sea ends the run like any other.
- In the ocean you swim: 40% slower than you run (a further 15% with any armor piece), swings are 15% slower, the bow and the thrown shield do 40% less. Holding the jump key rises steadily and tapping it rises faster (270 px against 200 px in the first second), there is no double jump and no air attack, and the dash is a short swim boost.
- The sea race is at home in the ocean: no slow-downs, 30% faster, 20% more damage, and no time limit, because it cannot drown.
- Pillars stand in every ocean level. H beside a pillar hides you behind it: red attacks that cannot be blocked then miss you. Hidden, you cannot attack. H again, or a new press of a move key or the dash, leaves at once; a key that was already held does not.
- Key chip for the Controls list: H = Hide behind a pillar (ocean quest).

## Measured

- Budget robot, mid-journey build, sword and spear, 4 runs each, all won. Crab: 90 to 108 s on Hard (limit 240), 109 to 137 s on God. Serpent: 113 to 135 s on Hard (limit 270), 145 to 163 s on God. Hydra: 119 to 146 s on Hard (limit 330), 156 to 190 s on God.
- The health table was not lowered for any boss: 1,800, 2,100 and 800 + 900 + 1,000 on Hard, times 1.25 on God.
- Colours of the warnings are the same for all three: blue can be blocked or parried, purple must be swum out of, red means hide behind a pillar.

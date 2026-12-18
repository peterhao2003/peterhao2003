# The ocean quest: what is left before it is switched on

The quest is in `count-carmine/index.html` with its frame (`oq`) and its three bosses: Old Clapper, the Bell Crab (`oqc`), the Sea Serpent (`oqs`) and the Hydra (`oqh`). It is switched off (`var OQ_ON=0`). Tests and films switch it on with `window.__oqOn=1`.

## Before `OQ_ON=1`

- The look of the sea: the levels still use land scenery in sea colours (trees, the sun). They need a sea floor of their own.
- The hero: a swim pose, a trail for the swim boost, the attack poses under water for every weapon (`oqPose`), and a dive between the levels instead of the plain placeholder.
- The trident parts: the frame draws a plain white line over the Hydra's part pictures; a part dropped by the last head hangs in the water during the defeat scene; there is no picture of the parts in the HUD box and no scene in which the trident is put together.
- The HUD row "Air smash" is still shown in the ocean, where there is no air attack.
- A boss vanishes the moment its defeat scene ends, because the frame stops drawing it at the win.
- The help sentences below go into the How to play text (`#helptx`, a section "The ocean quest").
- Sounds: several warnings in one step ask for the same sound several times (the crab's bubbles ask five times).
- The trident is still forgeable; the owner asked that it be won only by the quest (players who forged one keep it).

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
- A beaten head drops a part of the trident and stays wounded: it cannot be hurt any more but still bites or spits, and the next head wakes.
- Against the Hydra, blue attacks can be blocked or parried (a parried bite dazes the head), red means hide behind a pillar, and purple means swim out of the marked shape: over the sweep along the sea floor, above or below the beam.

### The frame
- Ocean quest: on Hard and God, the route choice after isle 11 offers a third card, the Drowned Deep. It is three sea levels in a row: a crab, a sea serpent and a three-headed Hydra, which holds the Trident. One try in a run; afterwards the journey goes on from the same route choice.
- Each ocean level has a time limit before you drown: 4:00, 4:30 and 5:30. If it runs out you are washed ashore with 25% health, the quest is closed for this run and the journey goes on.
- In the ocean you swim: 40% slower than you run (a further 15% with any armor piece), swings are 15% slower, the bow and the thrown shield do 40% less. The jump key swims up without end, there is no double jump and no air attack, and the dash is a short swim boost.
- The sea race is at home in the ocean: no slow-downs, 30% faster, 20% more damage, and no time limit, because it cannot drown.
- Pillars stand in every ocean level. H beside a pillar hides you behind it: red attacks that cannot be blocked then miss you. Hidden, you cannot attack. H again, or any move key pressed anew, leaves at once.
- Key chip for the Controls list: H = Hide behind a pillar (ocean quest).

## Measured

- Budget robot, mid-journey build, sword and spear, 4 runs each, all won. Crab: 90 to 108 s on Hard (limit 240), 109 to 137 s on God. Serpent: 113 to 135 s on Hard (limit 270), 145 to 163 s on God. Hydra: 119 to 146 s on Hard (limit 330), 156 to 190 s on God.
- The health table was not lowered for any boss: 1,800, 2,100 and 800 + 900 + 1,000 on Hard, times 1.25 on God.
- Colours of the warnings are the same for all three: blue can be blocked or parried, purple must be swum out of, red means hide behind a pillar.

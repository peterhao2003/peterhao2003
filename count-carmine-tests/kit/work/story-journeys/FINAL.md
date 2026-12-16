# Nine more journeys: the final storyboards

Count Carmine: The Velvet Duel, base 1.4.1. This is the director's cut of three sets, written by the animator, the game-feel designer and the
character designer. These are storyboards only; no game code is written here. Each programmer builds one scene as a `jnDef(...)` on the
journey system in `work/journey/jn-sys.js` (`jnHero`, `jnLayer`, `jnTile`, `jnSky`, `jnIsle`, `jnClouds`, `jnAmb`, `jnAt`, `jnStepSfx`,
`jnR`, `jnE`, the island card, the fades and "Enter skips").
The three journeys being built now (the rope bridge, the forest trail and the castle road) are taken as given. Nothing below repeats their
key beats: the bridge's loose plank and gust streaks, the forest's animal, and the castle's bursting bats, flaring torches and great doors.

**Where each scene comes from.** The game-feel file covers scenes 1 to 3 only. The other two files cover all nine.

| # | Scene | Base | Grafted in | Cut |
|---|---|---|---|---|
| 1 | The Last Handhold | game-feel (short, starts on the face) | animator: a piton set by hand that then catches the slip, pebbles that bounce once. character: the climb up in front of the sun, the falling feather, the beacon | the walk to the wall, the per-weapon "bite" into the turf (7 variants), the piton popping out |
| 2 | Snow Pass | game-feel (trudge, the gust, the planted weapon) | character: the snow hat, the sigh and the shake-off, the hero drawn over the whiteout. animator: the white wall sweeping in | the cairn, the second gust |
| 3 | Storm Crossing | game-feel and animator (the bolt on the dead tree) | character: the afterimage, flattened grass, puddles, the cloud break ahead | the anchor pose (too close to the snow brace) |
| 4 | The Waking Cavern | character (the chain of light) | animator: the flint-lit opening, the torch, the bats' red eyes | bats as the climax (the castle road already has them), glow-worms on night |
| 5 | Grandmother's Footsteps | character (wisps that freeze when he turns) | animator: the lantern pendulum, a gate that stalls before it swings | the owl (the forest has it), the wisps circling his head |
| 6 | The Sinking Steps | character (columns going down like piano keys) | animator: the lava geyser, the somersault, the slow-motion, the look back | the burning cape hem and the pats (too small to read at scale .9), the spear vault |
| 7 | The Sky Ferry | animator (a sailing sky-boat; the sail fills; boot on the bow rail) | character: sitting with legs dangling over the drop, the hooded helmsman, a boot dragging through cloud | the cloud-bank whiteout (the snow scene has one), the birds (the bridge has them) |
| 8 | The Gauntlet | character (the challenge thrown at his feet, the card held back) | animator: the eyes lighting, the name in spaced capitals, the silhouette standing in the arch | the braziers lighting in turn (the castle's torches do this), the per-boss emblems |
| 9 | Down to the Fire | animator (the walk down, sitting with hands to the fire) | character: the dusk grade over any theme, the potion tossed and caught | the wave, the stretch |

---

## STYLE GUIDE (shared by all nine; one page)

**Pacing**
- **Length.** Each scene lasts 5.8 to 6.4 s (the system's limit is 7). The system fades in from black over 0.5 s and fades out over the last
  0.45 s. The island card shows from 0.5 s to dur - 0.6 s at the top centre (y 16 to 90).
- **Where the image sits.** Each scene's one image lands between 1.0 s and dur - 0.8 s, in the band y 110 to 420.
- **Shape.** Every scene follows the same shape: set the mood (about 1.5 s), then an anticipation (0.2 to 0.4 s), then **one accent**, then a
  **hold** on the image (0.5 to 1.0 s), then a release, and the hero walks on. The first 0.5 s is half black, so it carries only sound and
  slow motion.
- **One accent per scene.**
  - Shake `shk` is at most 4 px. The storm's bolt alone gets 6.
  - A **hold** freezes the scene clock for 0.06 to 0.1 s. A **warp** slows it to half speed; only the lava leap uses one.
  - The white flash belongs to the storm alone.
  - Everything else is ambient: shake 0 to 2.
- **Camera.** Zoom changes always ease and never cut. Zoom stays between 0.92 and 1.25. The card, "Enter skips" and the fades are never
  zoomed or shaken.

**Colours**
- **Theme.** Everything is painted in the destination theme `s.th`. Fixed colours are allowed only where the game already fixes them: fire
  `#ff8a3a` / `#fff3c0` with halo `#ffa046`, the merchant's `#d1103a` / `#f4efe6` and robe, potions, piton grey `#98a0b2`, the boss
  colours `MB[t].col`, and the climb beacon `#ffdc78`.
- **Fallbacks.** The free themes have no `glow`, storm's `orb` is null, and the six mini themes have no `hill`, `leaf` or `trunk`. Use:
  - `GLOW = th.glow || th.orb || '#ffd27a'`
  - `HILL = th.hill || th.mt`
  - `WOOD = th.trunk || '#6b4428'`
  - `ORB = th.orb`. For storm, a cloud break stands in for it: `halo(x,y,120,'#ffffff',.45)` and a soft white `pillar`.
- **No telegraph colours.** Nothing in a journey may look like an attack warning. That means no zone ellipses in `TELC` blue, red or purple
  under anyone's feet. The mini boss silhouette only waits.

**Blood: none.** Journeys show no blood, wounds, hits on the hero, deaths or gore, whatever the game's blood setting is. The eagle, the
bats, the wisps, the lava and the bolt never touch the hero. A slip ends in a catch, not a fall. The hero is never hurt (`P.hurt` stays 0,
so he never blinks).

**The hero**
- He is the real `drawP` through `jnHero`, facing right, travelling left to right.
- Every scene ends with him moving right, ready for the arrival hop. Scene 9 is the one exception: it ends seated by the fire.
- The weapon stays in hand unless a beat says **stow**. A carried thing (torch, lantern, bottle) always goes in the **back** hand.
- A usable shield is drawn slung on the back while a stow or a carried thing is on (`drawShield(she,-8.6,-33,.2,.76)`, as when it cannot
  be used).
- Never set `P.dash`: a vampire hero turns into bats.
- Never describe the hero's colours or gear: race, armour and weapon all vary.

**Skipping and state**
- Enter skips on any frame (`jnEnd` leads to `startCut('arrive')`). `noScene()` never starts a journey.
- No beat changes game state: no heal, no item, no SP, no save. The bottle in scene 9 is a picture only.
- Everything a scene owns lives in its state `s`. Anything pushed into `fx`, `bursts`, `streaks` or `rings` is cleared by `jnEnd`.

**Sound**
- Every cue is named `jn_<scene>_<what>` and fires once per event, through `jnAt` or `jnStepSfx`, never every frame.
- Beds are one-shots of about 6 s that simply tail off after a skip. Footsteps use `{v:.35}`.

**Text.** The island card is the only text, except in scene 8, which shows the boss's name in its place.

**Cost.** Draw static art once (`jnLayer`) and blit it each frame. Keep the scene's own particles under about 80 alive. Draw the silhouette
mask only in the short moments listed.

**What sets the nine apart**

| # | Scene | Travel | Hero `sc` | Light | Verb | The image |
|---|---|---|---|---|---|---|
| 1 | The Last Handhold | straight up | 1.2 | the sun or moon behind the lip | haul | hauling over the sunlit lip, the rope trailing down past glinting pitons |
| 2 | Snow Pass | left to right, knee-deep | 1.2 | flat white | wade | braced behind his planted weapon in a white wall of snow, prints filling behind |
| 3 | Storm Crossing | left to right, head down | 1.1 | lightning strobe | flinch | a black cut-out against a white sky, a split tree catching fire |
| 4 | The Waking Cavern | left to right | 1.2 to 1.0 | one torch, then the whole cave | kindle | the torch touches one crystal and light runs through the whole cave |
| 5 | Grandmother's Footsteps | left to right, two turns back | 1.1 | lantern, cold wisps | glance back | he spins round and a line of wisps freezes mid-air, the last one bumping the one ahead |
| 6 | The Sinking Steps | hops | 0.9 | lit from below by lava | outrun | a somersault over a lava geyser while the columns go down like piano keys |
| 7 | The Sky Ferry | carried | 1.0 | open sky | ride | boot on the bow rail, weapon pointed at the island rising out of the clouds |
| 8 | The Gauntlet | toward a gate | 1.0 | the boss's colour | answer | the boss's challenge at his feet, its black silhouette with burning eyes, its name across the sky |
| 9 | Down to the Fire | downhill | 1.0 | dusk, then firelight | catch | seated with hands to the fire, the striped wagon glowing behind, sparks rising into the dusk |

---

## SHARED: units, poses, picks

### Units
- **Screen units.** 800 x 450, origin at the top left. A beat gives the hero's **feet** in screen units and his scale `sc`; this is what
  `jnHero(x,y,{sc,...})` takes.
- **Hero-local units.** Unscaled, facing right, origin at the feet, y negative is up.
  - Front (weapon) shoulder (3.9, -38.6); back shoulder (-3.9, -38.9); hips at -23; head centre (0.9, -49.6); mouth about (7, -49);
    belt (0, -24).
  - An arm reaches 16.6 at most. **Every hand target below has been checked against that.**
  - Thigh 11, shin 14.
- **Hands.** **F** is the front (weapon) hand. **B** is the back hand.
- **Legs.** `tf, kf, tb, kb` are the front thigh, front knee, back thigh and back knee.
  - A thigh of 0 hangs straight down, negative swings it forward, and a positive knee folds the shin back.
  - The game's stance is `-.46, .3, .4, .12`.
- **Lean** tilts the body about the feet; + is forward. `drawP` eases toward it at 16/s, so a lean "in 0.08 s" will look about 2 frames soft.
  That is fine.
- **Weapon `ang`.** 0 points ahead, -1.57 straight up, +1.57 straight down; the rest value is -0.3. `off` slides the weapon along its line.
  - The bow ignores `ang` (drawP holds it in place), so poses that move the weapon leave the bow where it is.
  - The spear is about 100 long. Any pose that plants or carries it upright uses `ang -1.35`, held like a standard.
- **Walking without skating.** Advance the stride phase `wt` at 14 x speed / 300 per second (70 px/s gives 3.3/s, 100 px/s gives 4.7/s).

### Pose library (each is one override object for `jnHero`; see N1)

| Pose | Weapon | F | B | Legs tf,kf,tb,kb | Lean | Notes |
|---|---|---|---|---|---|---|
| STOW | sweeps to `STOW[w]` | free | free | stand | 0 | The draw sweep run backwards over 0.3 s, then the weapon stays stowed |
| CLIMB_A | stowed | (8.5,-53) | (9,-40) | -1.0, 1.7, .1, .25 | +.06 | `hang`: no foot planting, so the legs hang from the hips. The wall face is at hero-local x +10 |
| CLIMB_B | stowed | (9.5,-40) | (5,-52) | .05, .2, -.9, 1.6 | +.06 | `hang` |
| SET | stowed | (9,-40) holding the piton; a tap pulls back to (5,-40) and strikes in 0.07 s | (5,-52) gripping | as CLIMB_A | +.06 | `hang`, `carry:'piton'` in F until it is set |
| DANGLE | stowed | (6,-54) gripping | swings free: the arm turns one full circle in 0.3 s, then hangs | .15, .25, .35, .15, swinging ±.15 at 1.6 Hz and dying away | -.1 | `hang` |
| HANG | stowed | (7,-54) | (5,-52) | .2, .4, -.1, .5 | +.1 | `hang`, both hands on the lip |
| MANTLE | stowed | (8,-24) pressing down | (6,-26) | -1.3, 2.0, .3, .6 | +.25, rolling to .55 | `hang` |
| WADE | staff: `ang` 1.2, `off` 6, jumping to 12 as the tip punches the snow on every second step | weapon | swings at 60% | walk, with the swinging thigh x1.4 (high knees) | +.18 | Stride rate 0.55x. Bow: held as is, no staff holes. Daggers and fists: F tucked at (4,-34), `ang` 1.3, deeper prints |
| BRACE | planted ahead: `ang` 1.2, `off` 8 (spear -1.35) | on the weapon | (7,-50), forearm across the brow | -.5, .4, .6, .2 | +.3 | Cape wind full (`cape:{cs:22}`) |
| HEADDOWN | low: `ang` .9 | weapon | (5,-47), forearm across the face | walk | +.3 | Stride rate 0.6x, cape wind .8 |
| FLINCH | `ang` -.3 | weapon | (6,-50), thrown up over the face | -.3, .5, .25, .4 | -.12 | |
| KNEEL | stowed | flint | — | the camp kneel | .34 | The camp flint branch of drawP, called outside camp: `carry:'flint'`, `ang` .95 + .3·q per strike |
| TORCH | low guard: `ang` .15, `off` 4 | weapon | (10,-46) holding the torch | walk | +.08 | `carry:'torch'` |
| TORCH_REACH | `ang` .15 | weapon | (12,-41) | stance | +.15 | |
| TORCH_LOW | `ang` .15 | weapon | (9,-31) | -.55, 1.1, .3, .9 (crouch) | +.25 | The duck as bats pass |
| LANTERN | `ang` .6 | weapon | (8,-44) holding the lantern | walk | +.04 | `carry:'lantern'`, hanging 8 below the hand on its bail |
| LANTERN_HIGH | `ang` .6 | weapon | (6,-52) | stance | -.05 | Used facing left too (`f` -1) |
| HOP | `ang` -.9, raised for balance | weapon | (-14,-38), arm out behind | the existing air legs (`on:false`, `vy` ±200) | — | Landing uses `lt` .1 |
| SIT_RAIL | across the lap: `ang` 0, `off` -4 | weapon | (-8,-24) on the gunwale | -1.45, 1.5 ±.2 swinging at 1.3 Hz, tb -1.3, kb 1.4 | -.05 | `hipDy` 14: the whole figure drawn 14 lower, hips on the seat line, no foot planting |
| POINT | pointed at the target: `ang` -.35 | (15,-44) | (-1,-54) on the stay | -.9, .9 (front boot up on the rail), .15, .1 | +.12 | Cape wind full |
| GUARD | `ang` -.15, `off` 6 (bow: aimed `ang` -.2, string drawn) | weapon | as drawn | stance | +.1 | Bare fists: fists up |
| SHOULDER | over the shoulder: `ang` -2.5, `off` -6 | (6,-37) | swings wide | walk, rate 0.8x | -.06 | Daggers and fists: F hooks the belt at (2,-26). Bow: at rest |
| CATCH | as SHOULDER | (6,-37) | snaps to (6,-52) in 0.1 s | walk | -.06 | Then the toast, B at (0,-54), then the pouch, B at (-2,-26) |
| SIT_FIRE | stowed | (14,-30), palm out | (10,-33), palm out | -1.4, 1.4, -1.2, 1.5 | +.18 | `hipDy` 12, onto the log, no foot planting |

### Which journey plays (`pick(from,to)` weights)
Today the rope bridge returns 1 everywhere, and the forest returns 2 on meadow, autumn, dusk, sunset and night. A weight of **10 or more
wins outright** (N10). Every journey except 9 returns 0 when `to.goal==='rest'`.

| Journey | `pick(from,to)` |
|---|---|
| 1 Last Handhold | `to.goal==='climb'` 10; `highsky` 1 |
| 2 Snow Pass | `snow` 5 |
| 3 Storm Crossing | `storm` 5 |
| 4 Waking Cavern | `quarry` or `arcane` 2; `volcano` 1 |
| 5 Grandmother's Footsteps | `night` 3; `grave` 2; `dusk` 2 |
| 6 Sinking Steps | `volcano` 2; `crimson` 2; `sunset` 1, or 2 when `to.name` is 'Ember Fields' or 'Ashen Span' |
| 7 Sky Ferry | `highsky` 3; `meadow` 2; `sunset`, `autumn` and `moon` 1 |
| 8 Gauntlet | `to.goal==='mini'` 3 |
| 9 Down to the Fire | `to.goal==='rest'` 20 |

**What each theme can get** (the bridge is always possible as well):

| Theme | Journeys |
|---|---|
| meadow | ferry, forest |
| highsky | ferry, climb |
| sunset | ferry, lava, forest |
| autumn | ferry, forest |
| dusk | graveyard, forest |
| storm | storm |
| snow | snow |
| night | graveyard, forest |
| volcano | gate, lava, cave |
| arcane | gate, cave |
| quarry | gate, cave |
| grave | gate, graveyard |
| moon | gate, ferry |
| crimson | gate, lava |
| climb isles (any theme) | climb |
| rest stops (any theme) | down to the fire |

On a mini boss island, the card still says "X guards this island" in every journey. When the cave, the graveyard or the lava plays there
instead of the gate, its exit carries **the boss banner**: two banners 22 x 70 in `MB[to.mini].col`, each with a border mixed 25% darker, a
swallow-tail notch and a gold `#ffd24a` ring as its emblem. It hangs on each side of the way out. This is a cheap hint, not a second gate.

---

## 1. The Last Handhold (mountain climb), 6.4 s

**The memorable image:** the hero hauls himself over a sunlit rock lip, a dark shape against the sun's glow. His rope trails down below him
past the glinting pitons, and an eagle's feather is still spinning down past him.

**Suits:** every `goal==='climb'` island (`tall`), in any free theme, and now and then highsky. It looks best on highsky, meadow, sunset,
autumn and snow.
- Rock is `th.mt[1]` / `th.dirt`; ledges are `th.dirt[0]`, with white caps (`th.gr[2]`) on snow.
- The lip is a grass cap in `th.gr`. The light behind it is ORB, or the storm cloud break.

**Owner's words, honoured:** climbing a mountain, hand over hand up a rock face in a climbing pose, rope and pitons, falling pebbles, an
eagle, the pull over the top edge.

**Set**
- **Cliff.** A cliff face fills the right side. Its wall line is at screen x 430 and the rock runs from x 430 to 800.
  - It is a rock tile 370 x 900 (`rockTex` style, cracks in `th.dirt[1]`, a lighter ledge lip every 70) drawn once with `jnLayer`.
  - It scrolls **down** as the hero climbs.
- **The drop on the left.**
  - `jnSky`;
  - the island just left behind, `jnIsle` in the **from** theme's colours, sinking at 0.3x the wall's scroll;
  - a cloud bank, `jnClouds` in `th.cl`, passing downward at 0.6x.
- **Pitons.** Grey wedges 6 x 3 in `#98a0b2` with a ring of radius 2.5, fixed in the wall every 68 units below the start.
- **Rope.** `#c9a46b`, 1.6 px with a darker underside. It runs from the belt (hero-local (0,-24)) to the **last piton passed**, then from
  piton to piton with a sag of 6, and off the bottom of the screen. It is drawn live each frame.
- **Hero.** Feet at screen (418, 340), `sc` 1.2, `f` 1, weapon **stowed** from the start (the scene opens mid-climb). His hands meet the
  wall line at x 430.
- **How a pull works.** Each pull scrolls the wall, pitons, rope and far layers 30 down over 0.22 s (ease). The hero rises 10 on screen and
  sinks back over 0.15 s, so every pull visibly lifts him and the frame catches up.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | CLIMB_A, hanging still on the face | rope taut down to a piton 60 below | z 1.0 | wind-blown motes (`jnAmb`) | `jn_climb_wind` (bed) |
| 0.30 | **Pull 1** (0.42 s): the lower hand leaves its hold and travels up on an arc 3 out from the wall (0.2 s), grips, pulls (0.22 s). A becomes B | wall scrolls 30 | — | 2 dust motes (`th.dirt[0]`, size 2) fall from the new hold | `jn_climb_grip` at the grip |
| 0.72 | Pull 2, B becomes A | | | as pull 1 | `jn_climb_grip` (pitch 1.08) |
| 1.14 | Pull 3, A becomes B | | | as pull 1 | `jn_climb_grip` |
| 1.40 | **The piton.** SET: F goes to the belt (2,-24) in 0.1 s, then up to the wall at (9,-40) in 0.15 s | the new piton sits in the hand | — | — | — |
| 1.70, 1.84 | two taps with the heel of the hand | — | — | each tap: `spark(hand,'#e8ecf4',4)` and a `star4` glint, r 3 | `jn_climb_tink` x2 |
| 1.95 | clips in | the rope now runs from the belt to **this** piton, with a small wobble as it moves over | — | — | `jn_climb_clip` |
| 2.05 | Pull 4, B becomes A | | | | `jn_climb_grip` |
| 2.30 | the head tips up: lean -.04 for 0.3 s, a glance | **the eagle** glides in from (-40, 150), across the open sky toward the wall | — | — | `jn_eagle_cry` at 2.35 |
| 2.70 | as the eagle passes: lean +.15 (he presses into the rock) for 0.25 s; the cape lifts (cape lift spike for 0.3 s) | near the wall it banks and soars **straight up past him, 30 from his helmet**, with 2 wing beats, out of the top by 3.10 | — | its shadow (an ellipse 40 x 8, black .15) slides over the rock. A **feather** (a white and brown ellipse 5 x 2) comes loose at 2.85 and zigzags down slowly until the end | `jn_eagle_whoosh` at 2.80 |
| 3.05 | — | under the front boot, a dark crack line grows across the hold (0.1 s) | — | — | `jn_climb_crack` |
| **3.15** | **The slip (the accent).** The hold breaks. The body drops 8 in 0.07 s into DANGLE: both feet kick free, and the back hand is torn off and windmills once | **the rope snaps taut to the piton he just set**: a straight line, the piton glinting (`star4` r 4 and `halo` r 10 white) | **hold 0.08**, `shk` 4 | `debris(foot, th.dirt[0], 5)`. **Pebbles**: 6 pebbles and 1 fist-sized rock fall, bounce once off the wall at +0.2 s (vx 40 to 90 outward), shrink from 1 to .6 as they drop, and leave the bottom by 4.0 | `jn_climb_slip`; `jn_climb_rope` (a taut thrum) at 3.17; `jn_climb_pebbles` (a long fading patter) at 3.20 |
| 3.15 to 3.55 | dangles from one hand, legs swinging, the swing dying away | — | — | — | — |
| 3.55 | B swings up and grabs; the feet kick back onto the rock (0.12 s) into CLIMB_B | — | — | — | `jn_climb_grip` (pitch .9) |
| 3.70, 4.06 | **quicker pulls** of 0.36 s each: relief | — | — | a mote per grip | `jn_climb_grip`; `jn_climb_grunt` at 4.06 |
| 4.10 | — | **the lip** slides in from the top and settles with its edge at screen y 278: a grass cap in `th.gr`, overhanging 14, with hanging roots. The sun's glow rises behind it | — | `halo(452, 236, 110, ORB, 0 → .45)` over 0.5 s | — |
| 4.42 | HANG: both hands slap onto the lip | — | — | 4 grass bits (`th.gr[1]`, size 2) kicked off | `jn_climb_slap` |
| **4.60 to 5.05** | **THE IMAGE: MANTLE.** Feet rise from y 340 to 292 (ease); lean rolls from .25 to .55; the front knee comes up onto the lip. From 4.70 to 5.00 his torso passes in front of the halo | the rope hangs from his belt down past two glinting pitons (one `star4` sparkle each, at 4.75 and 4.90) | — | — | `jn_climb_heave` at 4.60 |
| 5.05 | stands up on top: feet at (432, 278), `lt` .12 (a deep landing dip) | the rope's end lies coiled at his feet (3 small loops) | the frame lifts: every layer, hero included, eases 60 down over 5.05 to 5.50, so the summit sits low | 6 landing puffs in `th.gr[1]` | `jn_climb_top` (a big exhale; the wind opens up) |
| 5.30 | a breath: lean -.06 back to 0 over 0.4 s; the cape lifts in the summit wind | **the beacon** (climb islands only): on a far, higher peak at x 700, `pillar(700, 330, 24, 220, '#ffdc78', .35)`, the goal of the island ahead | — | — | — |
| 5.70 | walks right at 110 px/s, weapon still stowed | the feather drifts past his boots | — | — | `jn_climb_step` per plant |
| 5.95 | (the system's fade-out) | | | | |
| **6.40** | end | | | | |

**End state:** walking right. The weapon is back in hand at the arrival, as always. On a skip, the hero simply appears at the arrival spot.

**Needs:** N1 (CLIMB_A/B, SET, DANGLE, HANG, MANTLE, `hang`, `stow`, `carry:'piton'`, cape lift), N3 (shake, the effects), N6 (the
hold), the eagle drawing, the rock tile, and the rope polyline.
- **The eagle:** a body ellipse 14 x 5 in `#4a2e1c`, a white head of r 3.5, a yellow hooked beak triangle and a 3-feather tail fan.
- Each wing is a 3-segment polyline 22 long with 3 short "finger" lines at the tip.
- Flap angle `sin(t*9)*.6` while flapping and .1 while gliding; scale 1.2.

---

## 2. Snow Pass, 6.2 s

**The memorable image:** knee-deep in a white wall of blizzard, the hero is braced behind his planted weapon, cape cracking straight back.
His red cape is the strongest colour on the screen, and the line of footprints behind him is filling with snow.

**Suits:** `snow` (Frostbite Fields, Silent Snow, Glacier Step).
- Snow surface `th.gr[2]` / `th.gr[1]`; trench and prints `th.gr[0]`.
- Pines with `tree()` and the `pine` flag; far peaks `th.mt`.

**Owner's words, honoured:** deep snow, footprints, breath, a blizzard gust.

**Set**
- **Ground.** A side-on pass with the snow surface at screen y 350. The hero's feet are at y 362, so he is sunk 12. A **snow band** drawn
  **after** the hero, from the surface line down, covers his boots and shins.
- **Trench and prints.** The trail he breaks is a shallow trench just under the surface line. Prints are ellipses 7 x 2.5 in `th.gr[0]` at
  .45, one per foot plant, each fading over 5 s. Staff holes are dots of r 1.5.
- **Parallax.** The scene scrolls at 40 units/s while he walks, and the hero eases from screen x 230 to 330 by 2.0. Peaks scroll at 0.15,
  the pine row at 0.5, near drifts at 1.2.
- **The pine.** One big near pine stands with a snow-loaded bough overhanging at head height + 18: a dark green bough under a white heap
  30 x 14. It is placed so that the hero stops right under it when the gust hits.
- **Breath.** Each puff is 3 or 4 white circles (r 2 to 4, alpha .6) leaving the mouth. They grow to r 6 and fade over 0.8 s.
  - In still air they drift up and forward (vx +10, vy -12).
  - In the gust they blow backwards (vx -200).

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | WADE at 55 px/s from screen x 230, `sc` 1.2. Every foot plant sinks the body 3 | light snowfall (`jnAmb`) | z 1.0, following | a print at each plant, a staff hole on every second; a breath puff on every second plant | `jn_snow_wind` (bed, soft); `jn_snow_step` per plant (a deep crunch) |
| 1.00 to 1.80 | wading. Behind him a clean line of 5 prints | — | — | — | — |
| 1.80 | **Anticipation:** he lifts his head (lean .18 → .06 for 0.3 s): he hears it | the flakes speed from vx -20 to -380 over 0.4 s; a white rect over the far peaks rises from alpha 0 to .35 | — | — | `jn_snow_gust_rise` (a building howl, 0.4 s) |
| **2.20** | **The gust (the accent).** Over 0.12 s into **BRACE**: the weapon planted ahead in the snow, the back forearm across the brow. He slides back 6 over 0.2 s, stopping under the pine | **a white wall** sweeps in from the right: a vertical band, alpha 0 to .85, crossing from x 800 to 0 over 0.4 s, packed with horizontal streaks (10 to 40 long, white .6, at -900 units/s). Ambient snow is driven to vx -500 | **hold 0.06**, then `shk` 3 decaying over 0.3 s; scrolling stops | 8 white puffs of spray thrown left from his feet | `jn_snow_gust` (a roaring hiss, 1.4 s) |
| **2.30 to 3.30** | **THE IMAGE: braced.** He trembles (x ±.6 at 30 Hz); the cape streams at full (`cs` 22), shivering ±2 at 14 Hz | the whiteout | holds | **The whiteout:** a full-screen veil of `th.sky[2]` at .7 over everything, then the hero drawn **again** on top at alpha .6, clipped to above the snow line, so he and his red cape read through the white. The prints behind fade .45 → .12 (filling in); breath puffs blow backwards | `jn_snow_breath` (strained) at 2.80 |
| 3.30 | — | the white band slides off left over 0.4 s; the flakes ease back | — | the veil fades to 0 over 0.5 s | `jn_snow_gust_fade` |
| 3.40 | straightens; pulls the weapon out (`ang` 1.2 → -0.3 over 0.2 s) | — | — | 5 white puffs at the weapon tip | `jn_snow_pull` |
| **3.55** | stands still under the bough | the bough, loaded by the gust, sags (+.15 rotation in 0.15 s) and **dumps**: a white blob 24 x 18 drops 22 in 0.12 s onto his head and sits there as a **snow hat** (20 wide, 16 high, three bumps on top) at the head top | — | a white poof: `spark` 8, small, no glow; 3 crumbs dribble down the cape | `jn_snow_flump` |
| 3.55 to 4.25 | **perfectly still** under the hat. At 3.95, one long slow sigh: 5 puffs that rise higher and last 1.0 s | the bough springs back up (-.25 with an overshoot, settled by 4.1), shedding fine dust | z 1.0 → 1.15 toward his head over 3.60 to 3.90, then back to 1.0 by 4.6 | — | `jn_snow_sigh` (a muffled "pff") at 3.95 |
| 4.25 | **shake-off:** lean ±.12 at 9 Hz for 0.4 s. **Wolfkin:** a wet-dog shake, 0.6 s, tail whipping | the hat bursts into 14 white particles flying out; the cape sheds 6 more | — | — | `jn_snow_shake` (a "brrr" and a flick of spray) |
| 4.70 | walks on at 0.8x stride, faster and freed. The surface slopes down 10 over the next 200, so the legs come halfway out of the snow | at the horizon, the destination's warm glint: a 6 px `halo` in GLOW | z 1.0 | — | `jn_snow_step` per plant |
| 5.75 | (fade-out) | | | | |
| **6.20** | end | | | | |

**End state:** walking right.

**Needs:**
- N1: WADE, BRACE, cape `cs`, and the head-top point so the hat can be attached. `jnHero` should report the head top and both hand points
  after drawing (see N1).
- N3 (shake), N6 (hold), N9 (driving the snow `vx`).
- A foreground layer drawn after the hero (the snow band), the full-screen veil, and the hero drawn twice, clipped.
- Scene-owned lists: about 60 flakes, 30 streaks, the prints and the breath puffs.

---

## 3. Storm Crossing, 5.8 s

**The memorable image:** a lightning bolt turns the world black and white for a heartbeat. The hero, head down with his cape torn sideways,
the dead tree and the ridge are frozen as ink cut-outs against a white sky. A moment later the tree stands split and burning.

**Suits:** `storm` (Thunder Bridge, Rainy Reach, Tempest Shelf). There is no orb: use the cloud break.

**Owner's words, honoured:** head down into wind and rain, lightning silhouettes. There are two: the far ridges, then the hero and the tree.

**Set**
- **Sky and far ridges.** `jnSky` under a darkening `rgba(10,14,24,.25)`, with `th.mt` ridges as a separate **far layer** (it has to
  flicker on its own). `jnClouds` in `th.cl` scroll left at 40/s.
- **Path.** A bare ridge path at y 360 (`th.gr`, `th.dirt`). Short grass tufts (3-blade wedges) every 22, their tips leaning -.3 into the
  wind. Puddles are flat ellipses in `th.sky[1]` with a light rim.
- **The dead tree.** A trunk and 4 branch strokes in WOOD, width 5 down to 2. It reaches screen x 560 at 2.1 s.
- **Rain.** `jnAmb` (rain) at 1.3x count with vx -260 (N9). Each foot plant raises 2 tiny `#c8d8f0` splashes (vy -60, life 0.2).
- **Hero.** HEADDOWN at 70 px/s from screen x 180, `sc` 1.1. The camera follows, keeping him at x 260 from 1.0.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | HEADDOWN, walking into the wind, cape streaming back (`cs` 16) | heavy slanting rain | z 1.0, following | splashes per plant | `jn_storm_rain` (bed); `jn_storm_step` per plant |
| **1.00** | walking | **the far lightning:** a thin bolt (1.5 px white, 0.12 s) behind the ridges at x 640, from the cloud base (y 70) to the horizon (y 260) | — | **the first silhouette:** a white overlay on the sky layer only, .25 for 0.06 s, a gap of 0.05 s, then .12 for 0.05 s. The far ridges stand dark against the lit cloud | — |
| 1.55 | — | — | — | — | `jn_storm_thunder_far` (late, like counting the seconds) |
| 1.70 | a step lands in a puddle | — | — | `spark` 6 small `#c8d8f0`, no glow | `jn_storm_splash` |
| 2.10 | still walking; the tree is 120 ahead | **the pre-light:** a faint jagged line (white .25, width 1) flickers twice from the top of the screen to the treetop. It is the same seeded path as the bolt | — | — | `jn_storm_static` (a crackle) |
| **2.30** | **BOLT (the accent and the image).** He freezes mid-stride | the bolt: a 9-segment jagged polyline from y -10 to the treetop: a glow (width 8, `#cfe4ff` at .5) under a white core (width 3), plus one fork. `halo(treeTop, 70, '#ffffff')` | **hold 0.10** | **The silhouette frame**, during the hold: the sky is flat `#f4f8ff`; the ridge path, tufts, tree and hero are drawn as one flat `#0a0c14` mask (N2). No rain is drawn in this frame | `jn_storm_crack` (instant, very loud) |
| 2.40 | **FLINCH**: the arm is thrown up, he steps back 6 in 0.12 s, the cape whips (`cs` 22 for 0.4 s) | **the tree splits:** its top half swings 0.35 rad away (0.25 s, ease out); fire takes the split crown (the shared fire shape, N8, scale .8, `halo('#ffa046', 40, .5)`) | **`shk` 6**, decaying over 0.35 s | colours return through a white veil (.8 → 0 over 0.25 s). **The afterimage:** the hero's black mask from the flash stays where it was at alpha .3 and fades over 0.4 s, now 6 px ahead of him. `spark(treeTop,'#ffe9a0',12)`; 4 smoke puffs `rgba(40,40,50,.35)`, size 10 to 16, rising | `jn_storm_split` at 2.42; `jn_storm_thunder_near` (a long roll) at 2.50 |
| 2.40 to 2.90 | holds FLINCH; rain runs over him | the fire burns; the rain hisses on it | — | steam: 2 grey puffs every 0.1 s, `rgba(220,224,232,.4)`, vy -40, size 8 | `jn_storm_hiss` at 2.70 |
| 2.90 | the arm comes down (0.25 s), back to HEADDOWN; he walks on and passes the burning tree at about 3.9 | the fire dies down from 3.4 to 4.6 (scale .8 → .3) | following | his near side is lit: a warm `halo` that follows him, its alpha set by his distance to the fire | `jn_storm_step` per plant |
| 4.20 | lifts his head (lean .3 → .12): the way ahead | **the cloud break:** the clouds part ahead, and a soft white `pillar` of light falls at x 720 with `halo(720, 200, 120, '#ffffff', .35)` | — | the rain thins to vx -140 at 70% count | `jn_storm_thunder_far` (pitch .85) at 4.50 |
| 5.35 | (fade-out) | | | | |
| **5.80** | end | | | | |

**End state:** walking right.

**Needs:** N1 (HEADDOWN, FLINCH, cape), N2 (the silhouette mask of the foreground and hero, kept 0.4 s for the afterimage), N3 (shake and
effects), N6 (hold), N8 (the shared fire), N9 (rain `vx` and count). Also a seeded jagged-bolt helper (the pre-light and the bolt share one
seed), and a far layer whose flicker leaves the foreground alone.

---

## 4. The Waking Cavern (torch-lit tunnel), 6.4 s

**The memorable image:** the hero lifts his torch to touch one cold crystal (or rune, or lava seam). Light runs out from it in a chain
across the walls, ceiling and far back wall, and he stands tiny in a cathedral of glowing stone.

**Suits:** the golem's `quarry` (crystals, `th.crys`), the archmage's `arcane` (runes, `th.rune`), and the warlord's `volcano` (lava seams,
`th.glow` with neither flag).
- The waking colour is `th.glow`. Rock is `th.mt` / `th.dirt`, and the floor is `th.gr`.
- Ambient particles come from `jnAmb`: dust, runes or embers.
- Always add the boss banner at the exit (shared section).

**Owner's words, honoured:** a torch-lit cave or tunnel; crystals, lava cracks or runes by theme; bats.

**Set**
- **The cave.** A cached layer twice the screen width, scrolled at 55 units/s while he walks.
  - Floor at screen y 360. Stalactites hang from y 60 to 140. Tall columns stand in it, and a far back wall has arches in `th.dirt[1]`.
- **Darkness.** A full-screen overlay in `mix(th.dirt[1],'#000000',.5)` at alpha .92, with soft lit holes cut into it (N5): the torch
  (r 130) and each woken node (r 40 to 60).
- **The torch.** A 14-long stick in `#5a3a1e`, held in B.
  - Flame: the shared fire shape (N8) at scale .45, with `halo('#ffa046', 60, .5)` and one ember spark every 0.1 s.
  - While he walks, the flame tip trails back by speed x .06.
- **The nodes.** 16 of them, placed by seeded random over the walls, ceiling, floor and back wall in `start()`. Each is dull until it wakes:

| Theme | Dull | Woken |
|---|---|---|
| quarry | a cluster of 3 hexagonal prisms in `th.mt[1]` | each fills with `th.glow`, white edges |
| arcane | a carved circle-and-diamond rune | lit in `th.glow`, shedding 2 rising rune motes |
| volcano | a black crust seam with a dull red hairline | splits into glowing lines, `th.glow` over `#ffd24a` at .5, that **grow** along the wall like veins (a growing segment, not a pop) |

- **Bats.** Six `dBat`s hang upside down from the ceiling (rotated π, wings folded tight: a small `a`). They twitch now and then.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | KNEEL at screen x 250, `sc` 1.2, striking the flint | full dark (overlay .97) | z 1.25 on the hero | — | — |
| 0.40, 0.60, 0.80 | three strikes (q pulses) | — | — | each strike: `spark(hand,'#ffd24a',5)` and a tiny `halo` that dies in 0.1 s, the only light | `jn_cave_flint` x3 (sound first, in the dark) |
| **0.80** | the third catches | the torch flame grows from scale 0 to 1 in 0.15 s with `ring(…,'#ffa046')` | — | the darkness switches to the torch's lit hole; the walls appear | `jn_cave_catch` (a whoomph); `jn_cave_torch` (crackle bed) |
| 0.95 | rises into TORCH over 0.3 s, the torch sweeping up | — | — | — | — |
| 1.25 | TORCH, walking right at 80 px/s | drips fall inside the light every 0.7 s (a 2 px line), each ending in a tiny `ring` | holds 1.25, following | **His shadow** is thrown huge on the back wall: his silhouette (N2) at scale 1.6, alpha .25, offset up and left away from the torch, swaying with the flame | `jn_cave_step` per plant; `jn_cave_drip` per drip |
| 1.70 | walking | the six sleeping bats come into the edge of the light, red eyes shut, a wing twitching | — | — | — |
| 2.30 | stops; TORCH_REACH toward the first node on the wall just ahead, at chest height, still dull | — | — | — | — |
| 2.50 | the torch touches it | the touched node lights | — | `halo(node, 40, GLOW, .8)` | — |
| **2.55 to 3.55** | **THE IMAGE: the waking.** Still, torch raised | the chain wakes in order of distance, one node every 0.06 s. Each pops on with `halo(GLOW,40,.8)`, fills with the glow colour, sheds `spark` 3 in GLOW, and opens a lit hole | **pull back:** z 1.25 → 1.0 over 2.55 to 3.45 (ease), revealing how big the cave is | the darkness alpha falls from .92 to .35 over the same 1.0 s | one rising cascade: `jn_cave_wake_crystal` / `_rune` / `_lava` |
| 2.85 | TORCH_LOW for 0.35 s, a small duck | **the bats flush:** they drop, flip upright and pour away up and left over his head, out of the light (vx -300 to -380, a sine bob of 10, wing phase `a += dt*40`) | — | — | `jn_cave_bats` (squeaks and a flurry of wings) |
| 3.55 | lowers the torch (B (8,-42)) and looks round | the lit cave: theme motes drift through the new light (`jnAmb`) | — | — | — |
| 4.00 | TORCH, walking on at normal stride | ahead on the right, the exit grows: an arch filled with `th.sky[2]` and a big `halo`, with **the boss banner** on each side | following | — | — |
| 5.40 | walking into the exit light: a silhouette against it | — | — | — | `jn_cave_exit` (the air opening out) |
| 5.95 | (fade-out) | | | | |
| **6.40** | end | | | | |

**End state:** walking right.

**Needs:** N1 (KNEEL called outside camp, TORCH, TORCH_REACH, TORCH_LOW, `carry:'torch'` and `'flint'`), N2 (the wall shadow), N3, N5
(darkness with lit holes), N8 (the shared fire, `dBat` hanging upside down), the node pictures (three themes), and the boss banner.

---

## 5. Grandmother's Footsteps (graveyard path by lantern), 6.4 s

**The memorable image:** the hero spins round with his lantern raised high. Behind him, a single-file line of will-o'-the-wisps that had
been sneaking after him freezes in mid-air, dimmed, pretending to be nothing, and the last one bumps into the one ahead.

**Suits:** `night` (Moon Crypt, Bone Garden …), `dusk` (Graveyard Drift …), and the necromancer's `grave` (with the boss banner on the
gate, plus two small skulls on its arch).
- Sky from `jnSky`, with the moon where `th.moon` is set.
- **Wisps:** `WC = th.glow || '#9affc0'` (green `#4aff8a` on grave).
- Fog is `th.cl` at .3. Stone is `th.mt`; iron is `th.dirt[1]`.

**Owner's words, honoured:** a graveyard path by lantern, fog, tombstones, will-o'-the-wisps, a creaking gate.

**Set**
- **Path and stones.** A side-on path at y 360; the camera follows at 50 units/s.
  - Two rows of tombstones (`archPath` slabs, crosses, one tilted .2, one broken) in `th.mt[0]` / `th.mt[1]`.
  - A dead tree and a low iron fence.
  - A front row of dark `th.dirt[1]` stones passes **in front** of the hero.
- **Fog.** Three strips of `cloud()` in the fog colour drifting left at 8, 15 and 25/s. The nearest is drawn in front of his boots.
- **Night.** A darkness overlay at alpha .7 (it is night, not stone), with lit holes (N5) at the lantern (r 110) and at each wisp (r 30).
- **The lantern** (in B).
  - An iron cage 6 x 8 in `#2a2420` with a top ring, warm glass `#ffd27a`, and `halo('#ffcf7a', 70, .55)`.
  - It hangs 8 below the hand on its bail and swings as a pendulum, `-.25·sin(wt)`, while he walks, damping to 0 over 0.5 s when he stops.
- **A wisp.** A teardrop flame 6 x 10 pointing up, with a white core, `halo(WC, 16, .8)`, and a wavy tail of 3 fading dots.
- **The gate**, at screen x 560: two stone posts, two iron leaves of 6 bars each with curled tops, under an arch of spikes. Each leaf is
  drawn squashed by the `cos` of its angle.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | LANTERN, walking right from x 140, stride 0.8x, `sc` 1.1 | the fog drifts; the stones pass | z 1.0, following | `jnAmb` (fireflies on dusk and night) at half density | `jn_grave_wind` (a low moaning bed); `jn_grave_step` per plant (soft gravel) |
| 0.90 to 2.10 | walking, unaware | **they gather:** wisp 1 fades in behind him (x hero-90, y 300) at 0.90; wisps 2 to 5 join at 1.20, 1.50, 1.80 and 2.10, each 28 behind the one before, in single file. They keep pace, bobbing ±6 at 1.5 Hz, each a little later than the one ahead, so the line ripples like ducklings | — | — | `jn_grave_wisp` (a tiny bell, `v` .3) as each one appears |
| 2.35 | stops (`mv` false) for 0.15 s: something is off | the wisps drift on 6, then stop | — | — | — |
| **2.50 to 3.20** | **THE IMAGE: the glance.** Spins to face left (`f` -1) at once, into LANTERN_HIGH | **the wisps freeze:** the bobbing stops dead, each drops 2, and their glow falls to 40%. The last one bumps into the one ahead (they overlap for 0.1 s and jolt 3 apart) | z 1.0 → 1.15 over 0.2 s, centred between him and the line | only the lantern sways | `jn_grave_freeze` (the wind cuts off, then one small "tink") |
| 3.20 | faces right again (`f` 1) and takes one step | the moment he is turned away, the wisps snap 20 closer (0.08 s) and bob again | back to 1.0 over 0.3 s | — | — |
| 3.55 | **caught again**, faster: spins left for 0.35 s | frozen mid-move: the line is crooked, two of them are stacked, and the front one has ducked behind a tombstone, its glow peeking over the top | — | — | `jn_grave_freeze` (`v` .6) |
| 3.90 | faces right and walks on (LANTERN) | the gate comes into view ahead | following | — | — |
| 4.10 | walking | the gate **creaks open by itself**: the leaves swing out to 1.3 rad, stalling 0.12 s at 0.4 rad, then swinging free (ease out) and bouncing back 0.1 at the stop | — | 4 rust flakes (`debris`, `#8a5a3a`) from a hinge | `jn_grave_gate_creak` at 4.10 (long and rusty) |
| 4.40 | ducks his head a little (lean +.1 for 0.3 s) as they pass | **they show the way:** all five rush over his head, each leaving a thin `streak` in WC, through the gate. They swirl once round the arch as a ring, rise, and burst into motes (`spark` in WC) | — | the lantern flame flicks to WC for 0.3 s as they pass | `jn_grave_rush` (a whoosh threaded with tiny bells) |
| 4.90 | walks through the gate | the front stones and fog pass in front | following | — | `jn_grave_step` |
| 5.60 | beyond the gate | the gate swings shut behind him | — | — | `jn_grave_gate_clank` |
| 5.95 | (fade-out) | | | | |
| **6.40** | end | | | | |

**End state:** walking right.

**Needs:** N1 (LANTERN, LANTERN_HIGH with `f` -1, `carry:'lantern'`, and the hand point for the lantern's light hole), N3, N5 (darkness
at .7 with holes), foreground stones and fog drawn after the hero, the gate leaves, the wisp drawing, and the boss banner on grave.

---

## 6. The Sinking Steps (lava crossing), 6.0 s

**The memorable image:** the hero, a dark curl mid-somersault, flies over a lava geyser. Behind him, the row of basalt columns he has just
crossed goes down into the glowing river like piano keys.

**Suits:** the warlord's `volcano` and the champion's `crimson` (both with the boss banner on a pole at the top of the far bank), and
`sunset`, above all Ember Fields and Ashen Span. The lava colours `LV[0..2]` (surface glow, body, deep) are:

| Theme | LV[0] | LV[1] | LV[2] |
|---|---|---|---|
| volcano | `#ffcf5a` | `#ff5a1a` | `#8a1a08` |
| crimson | `#ffb0a0` | `#ff3a4a` | `#5a0c1c` |
| sunset | `#ffe1a0` | `#ff9d5c` | `#8a4f30` |

- Columns are `th.mt[0]` with a rim lit in LV[0]. Banks are `th.gr` / `th.dirt`.
- Embers come from `jnAmb`; on sunset, its pollen.

**Owner's words, honoured:** hopping basalt columns over a lava river, heat shimmer, embers.

**Set** (a static, wide camera: the whole crossing is in frame)
- **The river.** From y 360 to the bottom: a gradient lit from within (LV[0] at the top edge, down to LV[2]).
  - Dark cracked crust plates drift left at 20/s.
  - Bubbles swell over 0.4 s and pop into `spark` 4, one every 0.5 s at a random x.
- **Banks.** The left bank runs to x 90 (top at y 330); the right bank starts at x 700.
- **Columns.** Eight basalt columns, 34 wide with hexagonal tops, at x 130, 200, 270, 340, 410, 480, 550 and 620. Their tops sit at
  y 330 ±8 (seeded), each a flat hexagon with a lighter face.
- **How a column sinks.** It starts **0.25 s after the hero leaves it** and drops 40 over 0.6 s (ease in).
  - Its face turns to LV[1] from the bottom up.
  - There is a splash at its edges (`spark` 6 in LV[0], glowing) and a small grey `cloud` of steam.
  - When it is gone, a glowing ring stays on the surface and cools to dark over 1 s.
- **Heat shimmer.** The far background (`th.mt` crags, `th.ar` spires or towers, sky) is drawn in 20 horizontal strips above y 360, each
  shifted by `sin(t*6+y*.1)*1.5` px. This is the `drawGrass` slice idea.
- **Hero.** `sc` .9. Each hop is HOP: 70 across, an arc 30 high, 0.34 s in the air, landing into a 0.12 s crouch (`lt` .1).

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | stands on the left bank at (60, 330), weapon raised (`ang` -.9), leaning .12 to look down at the lava | a bubble pops at 0.25 | z 1.0, static | shimmer, embers; a warm under-light, `halo(GLOW)` .25 at his feet | `jn_lava_bed` (bubbling and a deep rumble) |
| 0.40, 0.86, 1.32, 1.78 | four HOPs onto columns 1 to 4 (x 130, 200, 270, 340) | **the keys start falling:** each column he leaves sinks 0.25 s later | — | a tiny ash puff on each landing (`debris` 3 in `th.dirt[0]`) | `jn_lava_hop` (a stone tap) on each landing; `jn_lava_sink` (stone grinding into a hiss, `v` .5) per column |
| 2.05 | a beat of balance on column 4: lean -.1, B out wide | **column 5 goes early:** a bubble bursts under it and it lurches down 10 with a splash | — | `spark` 6 LV[0] | `jn_lava_lurch` |
| 2.20 | crouches deep (`tf -.9, kf 1.5`), eyes on column 6 | where column 5 was, the lava **swells** into a dome (r 0 → 24, brightening to LV[0]) | — | — | `jn_lava_rumble` at 2.10 |
| **2.37** | **THE LEAP.** From column 4 (340) to column 6 (480): 140 across, an arc 60 high, 0.6 s of scene time in the air. `P.flip = .42` from 2.45: one somersault over the top. The cape streams with the spin | **the geyser** bursts from column 5's hole at 2.40: `pillar(410, 360, 40, 150, LV[1])`, a core `pillar(…, 14, 120, '#fff3c0', .8)`, and `halo(410, 290, 110, LV[1], .6)`. It rises in 0.15 s, holds, and falls by 3.1. Behind him, columns 1 to 4 are going down in turn | z 1.0 → 1.12, following him in the air | `spark(410, 360, LV[0], 16)` and 6 lava blobs on arcs. **While he crosses in front of the geyser** (about 2.5 to 2.8), his figure is overlaid by his own dark mask (N2) at alpha .6: a dark curl against the glow | `jn_lava_geyser` at 2.40; `jn_lava_flip` (cloth spinning) at 2.45 |
| **2.55 to 2.75** | **THE IMAGE: the top of the arc**, mid-flip over the geyser | — | **warp:** the scene clock runs at 0.5x | — | — |
| 3.07 | heavy landing on column 6: a deep crouch, `lt` .12 held 0.05 s longer; lean .3 | column 6 dips 6 under him and tilts +.12 | `shk` 3; back to z 1.0 by 3.5 | `debris` 6 in `th.dirt[0]` and a `ring` at his feet | `jn_lava_land` |
| 3.30, 3.76, 4.22 | three quick HOPs: to column 7 (550), column 8 (620), and the right bank (x 720, landing at 4.56) | each column sinks behind him | — | — | `jn_lava_hop` per landing |
| 4.56 to 4.80 | on the bank | the last column goes under; only the cooling rings remain, and the river closes over | — | — | — |
| 4.70 | **looks back:** turns `f` -1 for 0.45 s at the empty river, lean -.05 | a last bubble pops where column 6 was | — | — | `jn_lava_bubble` |
| 5.15 | turns right (`f` 1) and walks up the bank and out, weapon at rest | the boss banner on its pole at the top of the bank (volcano, crimson) | — | shimmer continues | `jn_lava_step` (cinders) per plant |
| 5.55 | (fade-out) | | | | |
| **6.00** | end | | | | |

**End state:** walking right.

**Needs:**
- N1 (HOP, `flip` passed through `jnHero`, `f` turns), N2 (the dark mask overlay), N3 (shake, sparks), N6 (the warp, and its effect on
  the leap's timing).
- Scene-owned columns that sink and tilt, with the hero riding column 6's dip.
- The slice-shear shimmer and the lava blobs.
- The banner on a pole (volcano and crimson).

---

## 7. The Sky Ferry, 6.2 s

**The memorable image:** the hero stands with one boot up on the bow rail of a little sailing sky-boat, pointing his weapon at the
destination island as it rises out of the clouds. The sail is bellied full and his cape streams behind him.

**Suits:** `highsky`, `meadow`, and now and then `sunset`, `autumn` and `moon` (at night under the big moon). It reads best where `th.fl`
floating islands live, under a bright sky.

**Owner's words, honoured:** a small sailing sky-boat between islands. A basket on a line was the other option; it is not built.

**Set**
- **Sky and clouds.** `jnSky`. Three cloud layers (`jnClouds` in `th.cl`) scroll left at 0.2x, 0.5x and 1.2x the boat's speed. The 1.2x
  layer passes **below and in front of** the hull's lower edge.
- **Far islands.** Small `jnIsle`s drift by far off.
- **The boat**, drawn once into a `jnLayer`, except for the sail.
  - Hull: a crescent 130 long, bow upswept at the right, planks in WOOD with 3 lighter seams, a gold trim `#caa24a`, and a bow rail 10 high.
  - Mast at the hull's centre, 70 tall, with a boom; a stay line runs from the masthead to the bow.
  - **Sail**, redrawn each frame: a triangle from the masthead to the boom, white `#f4efe6` with a red `#d1103a` stripe (the merchant's
    colours). Its free edge is a quadratic curve whose control point sits out by `belly`: 0 when slack, 14 when full.
  - A pennant at the masthead in `th.gr[1]`.
- **The helmsman.** `human()` in the merchant's hood and robe (`b:['#3a2a5a','#7a5ab0'], gear:'hood', robe:1, wp:'none'`): the merchant's
  cousin. He stands at the stern with one hand on a short tiller bar.
- **Motion.** The boat's centre sits at screen (300, 300). It bobs ±3 at 1.2 Hz and rolls ±.03 at 0.9 Hz.
  - The hero and the helmsman are drawn inside the hull's transform, so they ride every bob and roll. This needs only `g.save`,
    `translate` and `rotate` around `jnHero`.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | SIT_RAIL on the gunwale 30 behind the bow, `sc` 1.0: legs dangling over the bottomless drop and swinging, weapon across his lap | the sail luffs: `belly = 4·sin(T*16)`; the pennant flaps; drifting at 60/s | z 1.0 | the clouds' parallax | `jn_ferry_wind` (a high, soft bed); `jn_ferry_flap` at 0.2 and 0.6 |
| 0.90 | the head comes up (lean -.05): he feels it | the pennant snaps straight; 3 thin streaks race right to left above the boat | — | — | `jn_ferry_gust` |
| **1.05** | **the sail fills (the accent):** he rocks back (lean -.18 in 0.08 s, back to .05 by 1.4); the cape streams (`cs` 22) | `belly` 0 → 16 in 0.1 s, overshooting and settling at 14 by 1.3. **The boat surges:** speed 60 → 280 over 0.5 s (ease out), the hull pitching nose-up .06 and settling. The helmsman leans .1 into it | — | 6 white speed streaks every 0.25 s while the speed is above 200 | `jn_ferry_whump` (a sail filling) at 1.05; `jn_ferry_creak` at 1.15 |
| 1.40 to 2.40 | cruising, legs swinging faster | clouds racing below | — | — | — |
| 1.90 | **the boot in the cloud:** his front boot dips into a passing cloud top and draws a wake; he lifts both legs high for 0.3 s (`kf` .6), kicking up wisps | — | — | a trail of 6 small cloud puffs from the boot | `jn_ferry_wake` (a soft whoosh) |
| 2.50 | — | **the island rises:** `jnIsle` in the destination's colours at screen x 560 to 780, its top climbing from y 470 to 310 over 1.2 s (ease out), shedding cloud wisps and a few pebbles from its underside | z 1.0 → .92 over 2.5 to 3.5, centred between the boat and the island | — | `jn_ferry_island` (a deep rising "whoom") |
| 2.80 | stands up from the gunwale (0.3 s blend to stance) and steps to the bow | — | — | — | — |
| **3.15 to 4.30** | **THE IMAGE: POINT.** The front boot goes up onto the bow rail (0.2 s), and the weapon arm swings out to point at the island, overshooting 0.05 rad and settling by 3.45. B on the stay; cape streaming | the sail full, lit from the sun's side: `halo(sail, 60, ORB or '#ffffff', .3)` | holds .92 | — | — |
| 4.30 | the boot comes down and the arm drops: stance | **the sail spills:** `belly` 14 → 2, luffing again; speed 280 → 40 by 4.9; the island has slid in to meet the bow | — | — | `jn_ferry_luff` |
| 4.90 | a jolt, taken with a knee dip (`lt` .08) | **the bump:** the bow touches the island's grass edge, and the hull rotates -.05 and bounces back | `shk` 2 | 5 grass `debris` in `th.gr[1]` | `jn_ferry_bump` (a hollow wooden thunk) |
| 5.00 | HOP from the bow onto the grass: 80 across, an arc 30 high, 0.3 s | the helmsman nods: his sprite tilts .1, twice | — | — | — |
| 5.30 | lands (`lt` .1) and walks right | the boat drifts back to the left | — | a dust puff in `th.dirt[0]` | `jn_ferry_land` |
| 5.75 | (fade-out) | | | | |
| **6.20** | end | | | | |

**End state:** walking right on the island.

**Needs:** N1 (SIT_RAIL with `hipDy`, POINT, HOP, cape), N3 (shake, effects), and the boat with a live sail. The hero and the helmsman are
drawn inside the hull's transform, and the island rises from cloud.

---

## 8. The Gauntlet (the gate of a mini boss), 6.0 s

**The memorable image:** the boss's challenge lies at the hero's feet, and he stands in guard. In the arena's arch waits the boss's giant
black silhouette, rimmed in its colour, its eyes burning. Its name is written across the sky.

**Suits:** every `goal==='mini'` island, with one variant per `to.mini`. The theme comes from `MTH`.
- Stone is `th.mt`; the path is `th.gr`.
- On moon, the causeway is a bridge under the moon and stars. On crimson, towers stand under a sky of embers.

**Per-boss data** (none of it is typed in by hand):
- name `EN[t].nm`, place `MNM[t]`, colour `MB[t].col`, sprite scale `SC[t]`;
- eye colour: the boss's `ES[t].eye` where it has one, else `MB[t].col`.

**Owner's words, honoured:** an ominous approach to an arena, banners in that boss's colour, its silhouette waiting, its name.

**Set**
- **Causeway and gate.** A causeway at y 360 runs left to right to an arena gate centred at x 590.
  - Two stone towers in `th.mt[1]` blocks frame an `archPath` opening 120 wide and 170 tall.
  - The dark interior is `th.dirt[1]`, with a faint GLOW floor glow.
  - A portcullis hangs half raised above the opening: a grid of dark bars.
- **Banners.** Two tall banners, 24 x 96, hang from the towers in `MB[t].col`. Each has a border mixed 25% darker, a swallow-tail notch and
  a gold `#ffd24a` ring emblem.
- **The silhouette.** The boss's own sprite (N7: `eSprite` on a stand-in `{t, s:'idle', f:-1, a:0, ph:1, mini:1, hf:0, af:0}` kept in `s`)
  stands in the arch at x 620, feet y 360, scale `SC[t]`.
  - It is drawn as a flat `#06040a` mask, with `eOutline(sp, MB[t].col)` at alpha .5.
  - Eyes: two `halo(eye, 7)` dots with 2 x 2 white cores, 50·`SC[t]` above its feet, at x ∓4·`SC[t]`.
  - **It only waits:** no attack pose, no warning colours.
- **The card is hidden** for this scene (N4). The scene writes the name itself.

**The challenge** (three shared motions, six small pictures):

| Boss | Motion | Picture | Landing effect | Sound |
|---|---|---|---|---|
| warlord | **stick**: arcs from the arch top, spinning 3 turns, and sticks upright 50 ahead of him, quivering ±.1 at 18 Hz and dying away over 0.8 s | his axe: a haft in `#5a3a1e` and a grey head, buried | `impact` small in `#ff8a3a`, `debris` 6, `shk` 3 | `jn_gate_axe` |
| archmage | **stick** | a violet diamond crystal 12 tall, `#b08aff` with a white edge, trailing a `streak` | `ring` in `#b08aff` | `jn_gate_crystal` |
| champion | **stick** | a burning brand: a shaft with a flame in `#ff5a3a` / `#ffd24a` | `ring` in `#ff3a4a`, `shk` 3 | `jn_gate_brand` |
| golem | **roll**: bounces twice and rolls to his boots, then rocks to a stop | a boulder r 14 in `th.mt`, its cracks lit cyan `#5ae8e0` (`halo`, pulsing) | `debris` 4, `shk` 3 | `jn_gate_boulder` |
| necro | **roll** | a skull: a circle with a jaw, stopping face-up, its sockets lighting `#7dff9b` | `halo` in `#7dff9b` | `jn_gate_skull` |
| duelist | **flutter**: drifts down like a leaf over 0.6 s | a white glove `#f4efe6`, with a red ribbon `#c81e3a` settling across it | none (quiet is the point) | `jn_gate_glove` |

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | walks right from x 110, `sc` 1.0, normal stride, weapon at rest | the banners hang limp | a slow push: z 1.0 → 1.08 over 0 to 3.0, centred on the gate | `jnAmb` (snow on moon, embers on volcano and crimson, …) | `jn_gate_wind` (a cold bed); `jn_gate_drum` at 0.6, 1.2 and 1.8 (a slowing heartbeat) |
| 1.30 | walking | **they know:** both banners lift and stream at once | — | — | `jn_gate_banner` (cloth snapping taut) |
| 1.80 | — | **the challenge** flies out of the arch | — | — | — |
| 2.00 | stops dead; rocks back (lean -.08) | — | — | — | — |
| 2.15 | — | it lands (or, for the duelist, settles) 50 ahead of him | — | per boss | per boss |
| 2.15 to 2.75 | looks at it for 0.3 s, still, then goes into **GUARD** by 2.75: weapon pointed at the gate, stance set | — | — | a brief white glint on the weapon (`star4` at the tip) | `jn_gate_ready` (a bright metal ring) at 2.60 |
| 2.50 | in guard | **the silhouette** fades in, in the arch, over 0.4 s, with its rim | — | — | — |
| **2.90** | a micro flinch: lean -.06 in 0.05 s | **the eyes ignite**, scaling 0 → 1.3 → 1 over 0.15 s. The rim pulses once to full, then sits at .5. Two `roar` rings in `MB[t].col` expand from its chest, drawn as `drawE` draws them | — | — | `jn_gate_eyes` (a deep, sinister swell) |
| **3.10 to 4.10** | **THE IMAGE: the name.** Holds the guard. Only the cape and the banners move | the name title: `EN[t].nm` in bold 30 px `FD` with `spaced()`, white `#f4efe6`, black stroke 4 px, centred at (400, 110). It scales 1.2 → 1.0 and its alpha 0 → 1 over 0.3 s. Under it, `MNM[t]` in 14 px `FB` at .8. A rule line in `MB[t].col` grows from the centre (0 → 260) over 0.3 s. The silhouette breathes (scale y 1 ± .01 at 0.8 Hz) | holds 1.08 | both banners flare: a `halo` in the boss colour runs down each | `jn_gate_name` (a deep gong) at 3.10 |
| 4.10 | — | **come in:** the silhouette turns away (`f` 1), steps 8 back and fades over 0.3 s; the portcullis grinds up 40 over 0.5 s | — | — | `jn_gate_portcullis` (chains and iron) at 4.15 |
| 4.40 | weapon back to rest; walks on, round the axe, crystal, brand or boulder, or over the skull or the glove | — | — | — | `jn_gate_step` per plant |
| 5.30 | a silhouette in the arch opening, lit from inside | — | — | `halo(590, 300, 80, MB[t].col, .6)` | — |
| 5.55 | (fade-out; the name fades with the screen) | | | | |
| **6.00** | end | | | | |

**End state:** walking right. The game's own "… blocks the way!" follows the arrival.

**Needs:** N1 (GUARD), N2 / N7 (the boss sprite as a flat mask with its rim; the eye point), N3, N4 (no card), the six small challenge
pictures with their three motions (stick, roll, flutter), the gate and banners, and the name title.

---

## 9. Down to the Fire (the walk down to a rest stop), 6.4 s

**The memorable image:** at dusk the hero sits on a log with both hands held out to the campfire. The merchant's red-and-white striped
wagon glows behind him, and sparks rise into the violet sky.

**Suits:** every `goal==='rest'` island, on any free theme. It is the only journey for rest stops.
- **The dusk grade over the destination's own colours** (cached once):
  - each sky stop becomes `mix(th.sky[i], ['#33246e','#c86a7a','#ffb070'][i], .55)`;
  - the orb sits half set on the horizon at (650, 300), in `mix(th.orb||'#ffd9a0','#ff9a5a',.5)`;
  - the ground is darkened 25%;
  - 12 small stars fade in from 1.0 s at .5.
- Snow keeps its snow, now lit warm. Storm keeps light rain (ambient at 40%).

**Owner's words, honoured:** the walk down to a rest stop, dusk, a campfire's glow, the merchant's wagon.

**Set**
- **The hillside.** It slopes down from (0, 255) to (470, 360) and then runs flat to 800. The hero's feet follow this line.
- **The camp** sits in the hollow. It is drawn by **the same function as the rest island's own props** (N8, factored out of `runProps`), so
  the island that follows looks the same. Its anchor is x 681:
  - the fire at x 561, with a log seat on its left at x 525;
  - the hooded merchant at x 655;
  - the wagon from x 683 to 761, with its striped awning, wheels and the three bottles (gold, blue, pink);
  - a lantern hook at the awning's left corner;
  - grey smoke puffs rising from the fire and drifting sideways.
- **The firelight.** A `halo` on the hero whose alpha grows as he nears the fire.
- **His shadow.** A long dusk shadow (a dark ellipse 60 x 4) stretched uphill to the left. Near the fire it swings round to point away from
  the flames.

| t | Hero | Other | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | SHOULDER, walking down from (60, 258), `sc` 1.0, stride 0.8x, the weapon resting back over his shoulder | the camp small and lit below right; the fire flickers; the merchant idles | z 1.0, static | the dusk grade; `jnAmb` plus 8 fireflies | `jn_rest_crickets` (bed); `jn_rest_step` per plant (grass) |
| 1.10 | walking | the lantern on the awning corner lights: `halo('#ffd24a', 30)` grows in 0.2 s | — | — | `jn_rest_lantern` (a clink and a soft whump) |
| 1.40 | walking | the merchant waves: his whole sprite hops 3, twice (0.1 s each), at 1.40 and 1.55 | — | — | `jn_rest_hail` (a cheerful "hey-oh!" or a small bell) |
| 1.90 | walking | **the toss:** the pink bottle (a circle r 4 in `#ff5d7a`, a 2 x 3 neck and a cork, `halo` pink 14) leaves the merchant's hand at (655, 330) in a high arc (peak y 170, two turns of spin), aimed where his back hand will be at 2.75 (about x 330) | z 1.0 → 1.06 on the hero over 2.4 to 2.9 | a sparkle trail: one pink mote every 0.05 s, staying where it is born and fading in 0.3 s | `jn_rest_toss` (a whoosh going up); `jn_rest_glint` (a tiny chime) at the peak, 2.30 |
| **2.75** | **the catch:** CATCH. B snaps up in 0.1 s and closes on the bottle **without breaking stride**; the weapon never leaves his shoulder | — | — | a small pink `spark` 4 | `jn_rest_catch` (glass caught in a glove) |
| 2.85 to 3.35 | toasts the camp (B at (0,-54) for 0.3 s), then tucks the bottle in his belt pouch (B at (-2,-26)), where it vanishes with a pink glint at 3.35 | — | back to 1.0 by 3.4 | — | `jn_rest_pocket` (a clink) |
| 3.35 to 4.30 | walks down into the hollow, faster (1.0x). At 3.90 the weapon comes off his shoulder and is **stowed** (STOW): no fighting here | the fire grows in the frame | — | the firelight on him ramps up; the shadow swings round | `jn_rest_stow` (a blade sliding home, or a strap buckled for the bow and spear) at 4.05 |
| 4.30 | at the log, the log just behind his heels, facing the fire: knees bend and arms drift back (0.1 s), then he lowers into SIT_FIRE over 0.35 s (ease) and settles 1 px | — | — | — | `jn_rest_sit` (a soft thump on wood) at 4.55 |
| 4.75 | the hands come out to the fire (0.15 s) | **the fire pops** at 4.85: 8 sparks rise | — | `spark` `#ffd24a`, upward only | `jn_rest_pop` at 4.85 |
| **4.90 to 6.40** | **THE IMAGE: by the fire.** Slow breathing: lean ±.015 at 0.4 Hz; the hands flex once toward the fire at 5.4 | sparks rise steadily, 1 every 0.15 s, drifting up to y 220 and dying; the merchant idles; the lantern glows | — | — | — |
| 5.95 | (fade-out, through warm `out: '26,14,8'`, not night blue) | | | | |
| **6.40** | end | | | | |

**End state:** seated by the fire. This is the one scene that does not end walking right: a rest stop is where the hero stops. No heal,
trade or item happens here; the island grants those itself.

**Needs:** N1 (SHOULDER, CATCH with the toast and pouch, STOW, SIT_FIRE with `hipDy`, `carry:'bottle'`), N3, N8 (the camp drawn by the
same function as `runProps`), the dusk grade, a path the feet follow (y(x)), and the fade colour (`out`, which the system already has).

---

## What the scene system needs (one list for all nine)

**N1. A pose override for `jnHero`.**
- `o.pose = {F:[x,y], B:[x,y], ang, off, legs:[tf,kf,tb,kb], lean, sy, hang, hipDy, stow, wsw, cape:{cs,lift}, carry}`:
  - `F` and `B` are hand targets, solved straight into `arm2` from the shoulders, like the forge's `hov`;
  - `hang` skips the `hipY` foot planting, so the legs hang from the hips;
  - `hipDy` lowers the whole figure onto a seat;
  - `stow` draws the weapon at `STOW[w]`, as the camp does, and frees F;
  - `wsw` runs the draw sweep either way;
  - `cape` overrides the speed-driven `cs` and `lift`;
  - `carry` draws `'torch'`, `'lantern'`, `'bottle'`, `'piton'` or `'flint'` in the named hand. The camp kneel is reached through
    `carry:'flint'`.
- **Also needed:**
  - `o.flip` (the existing somersault) and the lean `P.ln` kept per scene. drawP eases `P.ln`, so the scene must keep it and restore it.
  - Afterwards, `jnHero` reports the head-top and hand points in screen units. This is for the snow hat, the torch's and lantern's light
    holes, the rope and the bottle.
  - A slung shield whenever `stow` or `carry` is set.
- A pose blends to the next over a stated time (default 0.12 s) by lerping the numbers.

**N2. Silhouette and rim.** Draw the hero (or an `eSprite`) as one flat colour, cut with `source-in` from an off-screen copy, as `eOutline`
builds `sp.m`. Add a rim glow in a colour. It is drawn only for short moments:
- the storm's flash frame and afterimage (0.5 s);
- the cave's wall shadow;
- the lava geyser backlight (0.3 s);
- the gate's boss.

**N3. Effects and camera inside journeys.**
- `jnDraw` steps and draws `fx`, `bursts`, `streaks` and `rings` in screen units, so that `spark`, `debris`, `impact`, `streak`, `ring` and
  `star4` work there. Today `draw()` returns early into `jnDraw`, and `fxStep` returns early on `mode`, `menuOpen` and `hst`.
- These lists are cleared at `jnEnd`.
- A per-scene camera: zoom `s.z` about `(s.fx, s.fy)`, and a shake `s.shk` in px that decays at 10/s. It is applied around `d.draw` only.

**N4. Card control.** `s.noCard` (scene 8 writes the boss's name itself).

**N5. Darkness with lit holes.** `jnDark(alpha, col, holes)`, where `holes` is a list of `[x, y, r]`.
- It is made from one cached soft-hole picture, cut out of a cached screen-sized dark layer with `destination-out`.
- It is used at alpha .92 to .35 in the cave and .7 in the graveyard.

**N6. Scene clock.**
- `s.hold` freezes `s.t` and the scene's particles for the given seconds. It is used by the climb, snow and storm.
- `s.warp` sets the clock's rate. Only the lava leap uses it (0.5x).
- Sounds keyed on `s.t` follow the clock, and the fades follow the total length.
- **Every time in the beat tables is in real seconds from the start of the scene.** The holds and the warp are already counted in. The lava
  leap is 0.6 s of scene time and takes 0.7 s of real time because of its warp, so it lands at 3.07. A programmer keying beats on `s.t`
  subtracts the frozen or slowed time that came before.

**N7. Mini boss stand-in.** `eSprite` on a stand-in object `{t, s:'idle', f, a:0, ph:1, mini:1, hf:0, af:0}` kept in `s`, so that `drawE`'s
culling is skipped. It is drawn at any x, y and scale, with `eOutline` for the rim. The eye point rule is 50·`SC[t]` above the feet.

**N8. Shared drawings.**
- The rest stop's wagon, merchant, fire and log, **factored out of `runProps`** into one function at any x and y. The island and scene 9
  both call it.
- One fire shape `(x, y, sc)` used by the storm tree, the cave torch and the rest fire.
- `dBat` rotated π for hanging bats.
- New small shapes: the eagle, the feather, a piton with its rope, the snow-laden bough and the snow hat, the jagged bolt, the cave nodes
  (three themes), the wisp, the lantern, the torch, the iron gate, the basalt columns, the lava blobs, the sail-boat, the bottle, the six
  challenges, the gate, and the banners.

**N9. Weather control.** `jnAmb` takes a `vx` override and a density factor (the snow gust, the storm's slanted rain, rain at 40% at
the rest stop).

**N10. Picks.** The weights in the shared section. A weight of 10 or more wins outright: climb isles always climb and rest stops always walk
down to the fire, unless `jnLast` forbids it. Every journey except 9 returns 0 for `to.goal==='rest'`.

---

## Sound cues (each fires once per event; what each should sound like)

**1. The Last Handhold**
- `jn_climb_wind`: a high, thin mountain wind bed.
- `jn_climb_grip`: a palm closing on rock, with grit; it alternates pitch.
- `jn_climb_tink`: a bright metal tap.
- `jn_climb_clip`: a carabiner snick.
- `jn_eagle_cry`: a raptor's screech, a little distant.
- `jn_eagle_whoosh`: big wings passing close.
- `jn_climb_crack`: dry stone cracking.
- `jn_climb_slip`: a boot scraping, with a gasp.
- `jn_climb_rope`: a taut rope thrum.
- `jn_climb_pebbles`: stones clattering away below, fading.
- `jn_climb_grunt`: a short effort breath.
- `jn_climb_slap`: palms landing on turf.
- `jn_climb_heave`: a heave with scraping cloth.
- `jn_climb_top`: a big exhale as the wind opens up.
- `jn_climb_step`: a soft step on grass.

**2. Snow Pass**
- `jn_snow_wind`: a soft wind bed.
- `jn_snow_step`: a deep crunch.
- `jn_snow_gust_rise`: a howl building over 0.4 s.
- `jn_snow_gust`: a roaring white-noise hiss, 1.4 s.
- `jn_snow_breath`: a strained breath against the wind.
- `jn_snow_gust_fade`: the wind dropping away.
- `jn_snow_pull`: a weapon pulled out of packed snow.
- `jn_snow_flump`: a heavy, soft dump of snow.
- `jn_snow_sigh`: a muffled "pff".
- `jn_snow_shake`: a "brrr" and a flick of spray.

**3. Storm Crossing**
- `jn_storm_rain`: a long, heavy rain bed.
- `jn_storm_step`: a wet footstep.
- `jn_storm_thunder_far`: a distant rolling rumble.
- `jn_storm_splash`: a puddle splash.
- `jn_storm_static`: a faint electric crackle.
- `jn_storm_crack`: an instant, very loud lightning crack.
- `jn_storm_split`: splintering wood.
- `jn_storm_thunder_near`: a long, heavy roll.
- `jn_storm_hiss`: rain sizzling on flames.

**4. The Waking Cavern**
- `jn_cave_flint`: a stone click with a spark.
- `jn_cave_catch`: a torch catching (whoomph).
- `jn_cave_torch`: a torch crackle bed.
- `jn_cave_step`: an echoing step on stone.
- `jn_cave_drip`: a water plink with echo.
- `jn_cave_wake_crystal`: a rising, glassy arpeggio.
- `jn_cave_wake_rune`: a rising choir hum.
- `jn_cave_wake_lava`: a deep crackle and hiss running away.
- `jn_cave_bats`: squeaks and a flurry of wings.
- `jn_cave_exit`: the air opening out, with a far wind.

**5. Grandmother's Footsteps**
- `jn_grave_wind`: a low moaning bed.
- `jn_grave_step`: soft gravel.
- `jn_grave_wisp`: a tiny bell.
- `jn_grave_freeze`: the wind cuts off, then one small "tink".
- `jn_grave_gate_creak`: a long rusty hinge, with a stall in the middle.
- `jn_grave_rush`: a whoosh threaded with tiny bells.
- `jn_grave_gate_clank`: an iron gate shutting.

**6. The Sinking Steps**
- `jn_lava_bed`: bubbling and a deep rumble.
- `jn_lava_hop`: boots tapping on basalt.
- `jn_lava_sink`: stone grinding into a hiss.
- `jn_lava_lurch`: a bubble burst and a lurch.
- `jn_lava_rumble`: a building rumble.
- `jn_lava_geyser`: an eruption roar.
- `jn_lava_flip`: cloth spinning through the air.
- `jn_lava_land`: a heavy landing on stone.
- `jn_lava_bubble`: a thick blorp.
- `jn_lava_step`: a crunchy step on cinders.

**7. The Sky Ferry**
- `jn_ferry_wind`: a high, soft wind bed.
- `jn_ferry_flap`: canvas flapping.
- `jn_ferry_gust`: wind rising.
- `jn_ferry_whump`: a sail filling with a deep thump.
- `jn_ferry_creak`: the hull's wood creaking.
- `jn_ferry_wake`: a soft whoosh through cloud.
- `jn_ferry_island`: a deep, rising "whoom".
- `jn_ferry_luff`: canvas going slack.
- `jn_ferry_bump`: a hollow wooden thunk.
- `jn_ferry_land`: boots landing on grass.

**8. The Gauntlet**
- `jn_gate_wind`: a cold, low bed.
- `jn_gate_drum`: one low drum beat.
- `jn_gate_banner`: cloth snapping taut.
- `jn_gate_axe`: a spinning whirr, then a heavy thunk.
- `jn_gate_crystal`: a crystal shriek and a chime.
- `jn_gate_brand`: a flaming whoosh and a stab.
- `jn_gate_boulder`: a rolling rumble that stops.
- `jn_gate_skull`: two bone bounces and a jaw clack.
- `jn_gate_glove`: a soft slap and one violin pluck.
- `jn_gate_ready`: a bright metal ring.
- `jn_gate_eyes`: a deep, sinister swell.
- `jn_gate_name`: a deep gong.
- `jn_gate_portcullis`: chains and grinding iron.
- `jn_gate_step`: a step on flagstones.

**9. Down to the Fire**
- `jn_rest_crickets`: an evening cricket bed with a far crackle.
- `jn_rest_step`: soft grass.
- `jn_rest_lantern`: a clink and a soft whump.
- `jn_rest_hail`: a cheerful call or a small bell.
- `jn_rest_toss`: a whoosh going up.
- `jn_rest_glint`: a tiny chime.
- `jn_rest_catch`: glass caught in a glove.
- `jn_rest_pocket`: a clink in a pouch.
- `jn_rest_stow`: a blade sliding home, or a strap buckled.
- `jn_rest_sit`: a soft thump on wood.
- `jn_rest_pop`: a log popping with sparks.

## Timing check

| # | Scene | dur | The image | Fits 1.0 to dur - 0.8 | Last beat starts |
|---|---|---|---|---|---|
| 1 | The Last Handhold | 6.4 | 4.60 to 5.05 | yes | 5.70 |
| 2 | Snow Pass | 6.2 | 2.30 to 3.30 | yes | 4.70 |
| 3 | Storm Crossing | 5.8 | 2.30 to 2.80 | yes | 4.20 |
| 4 | The Waking Cavern | 6.4 | 2.55 to 3.55 | yes | 5.40 |
| 5 | Grandmother's Footsteps | 6.4 | 2.50 to 3.20 | yes | 5.60 |
| 6 | The Sinking Steps | 6.0 | 2.37 to 3.07 | yes | 5.15 |
| 7 | The Sky Ferry | 6.2 | 3.15 to 4.30 | yes | 5.30 |
| 8 | The Gauntlet | 6.0 | 3.10 to 4.10 | yes | 5.30 |
| 9 | Down to the Fire | 6.4 | 4.90 to 5.60 (held to the fade) | yes | 4.90 |

Every scene is between 5.8 and 6.4 s, inside the 4 to 7 s limit, and every beat starts before its scene ends.

# Nine more journeys: the character designer's storyboards

Each journey has one job: when the player thinks back to it, they should see one picture. Each scene below is built around that picture. Every scene also gives the hero something to *do* that only happens there: haul, wade, cling, kindle, glance back, outrun, ride, answer, catch.

The boards follow the journey system as it is being built (`work/journey/jn-sys.js`): `jnDef(name,{pick,dur,start,step,draw})`, `jnHero`, `jnLayer`, `jnSky`, `jnIsle`, `jnClouds`, `jnAmb`, `jnAt`, `jnStepSfx`, the card, the fades and the `jn_` sound prefix. No game code is written here.

---

## 0. Shared rules for all nine

### 0.1 Units and angles
- **Screen units:** 800 x 450, with the origin at the top left. A beat gives the hero's feet as screen `(x, y)` and a scale `sc`. The hero is 60 x sc tall.
- **Hero-local units:** before scaling, facing right, origin at the feet, y negative is up.
  - Front (weapon) shoulder at (3.9, -38.6), back shoulder at (-3.9, -38.9).
  - Hip at -23, head centre at -49.6. Each arm reaches 16.6 at most; thigh 11, shin 14.
  - Every hand target below has been checked to be within reach.
- **Angles** are in radians, as in `drawP`.
  - Weapon `ang`: 0 points straight ahead, -1.57 straight up, +1.57 straight down; the resting value is -0.3. `off` slides the weapon along its own line.
  - `lean` tilts the whole body about the feet; + is forward (towards the facing).
  - Legs `tf/kf` (front thigh and knee) and `tb/kb` (back): thigh 0 hangs straight down, negative swings it forward, positive swings it back; a positive knee bends the shin back.
  - The stance used in a swing is `tf -.46, kf .3, tb .4, kb .12`.
- **Hand targets** use the same idea as the forge's `hov`: `hand` is the weapon hand, `back` is the off hand.

### 0.2 The visible window
- The first 0.5 s (fade-in) and the last 0.45 s (fade-out) are partly hidden. Every memorable image sits between 1.0 s and dur - 0.8 s.
- The island card covers the top centre (y 16 to 90, up to 620 wide) from 0.5 s to dur - 0.6 s. "Enter skips" sits at the bottom centre (y about 436).
- Key action stays between y 110 and y 420, with one exception: the gate scene moves the card (see 8).

### 0.3 End state (the same for all nine)
`jnEnd` goes straight to the usual `startCut('arrive')`, and Enter can cut in at any moment. So:
- No beat leaves state behind. Snow hats, potions, torches, scorch marks and the silhouette mode live only in the journey state `s`.
- Every scene's last beat has the hero facing right and moving out to the right (or up). The arrival hop then reads as the next step of the same walk.
- The hero's weapon is back in hand at the arrival, as always. A stowed weapon during a scene is drawing only.

### 0.4 Hero variations
The hero may carry any of the six weapons, wear a usable shield, have sylph wings or a wolf tail, and be in vampire colours or armour. Three rules cover all of them:
1. **The weapon stays in hand** unless a beat says `stow`. `stow` puts it on its `STOW[w]` spot, as the camp pose already does, and frees the weapon hand.
2. **A carried thing** (torch, lantern, potion) always goes in the **back** hand. If a usable shield is worn, it is drawn slung on the back for the whole scene (`drawShield(she,-8.6,-33,.2,.76)`, as when it cannot be used).
3. **Each weapon-specific moment** (the climb's bite, the storm's anchor, the snow staff) has one line per weapon, and the bow and bare fists always have a fallback.
   - Wolfkin get one extra (the snow shake). Sylph wings tuck flat in the storm (`fp` 0) and stream with the cape.

### 0.5 The pose library (new poses described in `drawP`'s terms)
`jnHero` can do walk, stand, jump, fall and land-crouch today. These are the extra poses the nine scenes use. Each is one override object (see "Needs", N1).

| Name | Weapon | Hand / back targets | Legs `tf,kf,tb,kb` | Lean | Notes |
|---|---|---|---|---|---|
| J_STOW | sweep to `STOW[w]` | hand eases to the stow spot | stand | 0 | The draw sweep run backwards: `wsw` 0 to 0.3 over 0.3 s, then `stow:1`. |
| J_CLIMB_A | stowed | hand (8,-54), back (6,-35) | -1.3, 1.9, .15, .3 | +.12 | Front hand high, front foot high on a hold. The wall face is at hero-local x +10. |
| J_CLIMB_B | stowed | hand (8,-34), back (2,-54) | .15, .3, -1.2, 1.8 | +.12 | The mirror of A. |
| J_GROPE | stowed | hand (8,-54) holds; back alternates (2,-54) and (5,-52) every 0.12 s | .1, .4, .3, .5 | +.05 | Reaching for a hold that is not there. |
| J_HAUL | in hand, `ang` .35 (planted in turf) | hand (5,-54), back (2,-54) | -1.6, 2.0, .3, .5 | +.6 to 0 | Hips roll over the lip. |
| J_WADE | staff: `ang` 1.2, `off` 6 to 12 | walk; back swings 60% | walk with `tf` x1.4 (high knees) | +.18 | Stride rate 0.55x normal. |
| J_BRACE | staff planted, `ang` 1.3 | back (6,-48) shields the face | -.5, .4, .5, .2 | +.35 | Cape wind at full. |
| J_HEADDOWN | low, `ang` .9 | back (5,-47) across the face | walk | +.32 | Stride rate 0.6x. |
| J_ANCHOR | hidden (planted weapon drawn on its own) | hand (6,-55), back (2,-53) | air: .2, .3, .5, .6, with noise ±.15 | body `rot` +1.15 about (5,-55) | The flag pose (storm). |
| J_TORCH | `ang` .15, `off` 4 (low guard) | back (10,-46) holds the torch | walk | +.08 | |
| J_TORCH_REACH | `ang` .15 | back (12,-41) | stance | +.15 | |
| J_LANTERN | `ang` .6 | back (8,-44) holds the lantern | walk | +.04 | |
| J_LANTERN_HIGH | `ang` .6 | back (6,-52) | stance | -.05 | Used facing left too (`f` -1). |
| J_HOP | `ang` -.9 (raised for balance) | back (-14,-38) arm out behind | the existing air legs | `vy` drives it | Landing uses `lt`. |
| J_PAT | as before | back taps (-10,-26) twice, 0.1 s apart | stand | 0 | Patting out the cape hem. |
| J_SIT | across the lap, `ang` 0, `off` -4 | back (-8,-24) on the gunwale | -1.45, 1.5±.2 (swinging) | -.05 | `hipY` override: hips rest on the seat line. |
| J_GUARD | `ang` -.15, `off` 6 | as drawn | stance | +.1 | Bow: aimed `ang` -.2, `off` 8 (string drawn). |
| J_SHOULDER | `ang` -2.5, `off` -6 | hand (6,-37) | walk, rate 0.8x | -.06 | Weapon resting back over the shoulder. |
| J_CATCH | shoulder carry | back snaps to (6,-52) in 0.1 s and holds the potion | walk | -.06 | |
| J_STRETCH | stowed | hand (5,-54), back (0,-54) | stand | -.12 | Both arms up, back arched. |

### 0.6 Effects, camera and sound
- **The game's own effects** are used by name: `halo`, `pillar`, `cloud`, `tree`, `dBat`, `human`, `eSprite`/`eOutline`, `weapon2`, `jnAmb` (the destination's `AMB`).
  - `spark`, `debris`, `impact`, `streak` and `ring` are named where they fit. Today they do not draw during a journey, because `draw()` returns early into `jnDraw` (see N3).
- **Camera:** each scene has its own zoom `z` about a focus point, a pan, and a shake `shk` in pixels that decays at 10 per second. Both are 0 unless a beat says otherwise. The card, "Enter skips" and the fades are never zoomed or shaken.
- **Sound:** every name starts with `jn_` and fires once per event, through `jnAt` or `jnStepSfx`.

### 0.7 What makes the nine different (the distinctness table)
| # | Scene | Travel | Hero scale | Light | Hero verb | The one image |
|---|---|---|---|---|---|---|
| 1 | The Last Handhold | straight **up** | 1.25 | the destination's sun or moon, behind | **haul** | Over the lip in silhouette against the sun, the weapon bitten into the turf, the rope falling away below |
| 2 | Snow Hat | left to right, sunk to the knees | 1.2 | flat white daylight | **wade** | The hero standing stock-still under a tall heap of snow dumped by a pine bough, one sigh of breath rising |
| 3 | The Anchor | left to right, pushed back | 1.0 | lightning strobe | **cling** | In the lightning's white flash, a black cut-out hanging on to the planted weapon, body streaming flat like a flag |
| 4 | The Waking Cavern | left to right | 1.2 to 1.0 | one torch, then the whole cave | **kindle** | The torch touches one crystal, rune or seam, and light runs through the whole cavern in a chain |
| 5 | Grandmother's Footsteps | left to right, with two turns back | 1.0 | lantern, green wisps | **glance back** | Lantern raised, the hero spins round, and a single-file line of wisps freezes in mid-air |
| 6 | The Sinking Steps | left to right in hops | 0.9 | underlit by lava | **outrun** | A row of basalt columns going down like piano keys behind the hopping hero |
| 7 | The Cloud Gondolier | carried left to right, seated | 0.9 | open sky, the orb behind | **ride** | A hooded ferryman poling a little sky-boat through a sea of cloud, the hero sitting on the edge with legs dangling over the drop |
| 8 | The Gauntlet | left to right, towards a gate | 1.0 | the boss's colour | **answer** | The boss's challenge lands at the hero's feet in its own language, and its rimmed silhouette watches from the gate |
| 9 | The Catch | downhill to a hollow | 1.0 | dusk, then the campfire | **catch** | A glowing potion arcs through the dusk from the merchant, caught one-handed without breaking stride |

No two scenes share a verb, and no two share a light. Scenes 4, 5 and 9 are all warm light in the dark, so each is kept apart:
- The cave's light **spreads** from what the torch touches.
- The graveyard's light is **cold and alive** (the wisps).
- The rest stop's light is a **sunset** that warms into firelight.

Scene 7 differs from the rope bridge because the hero sits and is carried. Scene 8 differs from the castle road because the boss *speaks first*, with a thrown object.

### 0.8 Which journey plays where (`pick(from,to)` weights)
The rope bridge stays the fallback (weight 1 everywhere). The castle road keeps the castle.

| Journey | `pick(from,to)` returns |
|---|---|
| 1 Climb | `to.goal==='climb'` 6; else `to.th==='highsky'` 1; else 0 |
| 2 Snow | `to.th==='snow'` 5 |
| 3 Storm | `to.th==='storm'` 5 (storm islands always carry the lightning hazard) |
| 4 Cave | `to.th` is `quarry`, `volcano` or `arcane` (the golem, warlord and archmage islands): 3; `night` 1 (glow-worm version) |
| 5 Graveyard | `grave` (necromancer) 3; `night` 3; `dusk` 2 |
| 6 Lava | `volcano` 3; `crimson` (champion) 3; `sunset` 1, or 2 if `to.name` is 'Ember Fields' or 'Ashen Span' |
| 7 Ferry | `highsky` 3; `meadow`, `sunset` 2; `autumn`, `dusk`, `night`, `moon` 1; any other free theme 0.5 |
| 8 Gate | `to.kind==='mini'` 4 (all six bosses) |
| 9 Rest | `to.goal==='rest'` 20 (wins almost always) |

All journeys except 9 return 0 when `to.goal==='rest'`, so a rest stop always gets its own walk down.

**Every theme has a journey:**
- meadow: 7, 1 · highsky: 7, 1 · sunset: 7, 6, 1 · autumn: 7, 1, the forest trail
- dusk: 5, 7 · storm: 3 · snow: 2, 1 · night: 5, 4, 7
- volcano: 8, 4, 6 · arcane: 8, 4 · quarry: 8, 4 · grave: 8, 5 · moon: 8, 7 · crimson: 8, 6
- Rest stops on any theme play 9.

**Theme fallbacks:**
- `volcano`, `arcane`, `quarry`, `grave`, `moon` and `crimson` have no `hill`, `leaf` or `trunk`: use `mt` for far shapes, `gr` for near ground, `dirt[1]` for wood, and `'#6b4428'` where a scene needs real timber (the gondola, the wagon).
- `storm` has `orb: null`: where a scene frames the hero against the orb, use a cloud-break instead (`halo(x,y,120,'#ffffff',.45)` with a soft `pillar` of white).
- Themes without `glow` (all the free themes) use `gr[2]` where a scene wants the theme's glow colour.

---

## 1. The Last Handhold (mountain climb), 7.0 s

**The one image:** the hero hauls up over the summit lip by the weapon bitten into the turf, a dark shape in front of the destination's sun (or moon). Below, the climbing rope, with its last piton popped out, falls away into the drop.

**Suits:** islands with `to.goal==='climb'` (any free theme), and now and then `highsky`.
- Rock comes from `th.mt` and `th.dirt`, the summit lip from `th.gr`, the orb from `th.orb` (storm uses the cloud-break fallback).
- Ambient particles come from `jnAmb`.

**Layout:**
- A cliff face rises on the right. Its ragged edge is at screen x 430 and rock fills x 430 to 800. The hero climbs its left face, facing right.
- To the left is the open drop: the destination's sky, the island just left behind (`jnIsle` in the *from* theme), and a cloud bank.
- The wall is a rock tile that repeats vertically (`jnTile` turned upright) and scrolls down 34 units per pull. Height is told by parallax: the island left behind sinks out of the bottom (factor 0.3), and the cloud bank passes downwards.
- Pitons (grey wedges 6 x 3 with a ring of radius 2.5) are fixed in the wall every 68 units. The rope (2 px, `#c8a060` with a darker underside) runs from the hero's belt (hero-local (0,-24)) to the last piton passed, then hangs in a loop to the bottom of the screen.

**Beats**

**0.00 Base**
- **Hero:** stands on a ledge at screen (414, 360), `sc` 1.25, `f` 1, weapon in hand. J_STOW from 0.10 to 0.40: the weapon goes onto its back or belt spot.
- **Camera:** `z` 1.0.
- **Sound:** `jn_climb_stow` at 0.25.

**0.55 Jump-grab**
- **Hero:** a short hop up: `on:false`, `vy` -300, back arm reaching up. The body rises 26 units in 0.25 s. At 0.80 the hands land on the holds and the pose snaps to J_CLIMB_A.
- **Effects:** `debris` (3 pebbles, `th.dirt[0]`) from under the hand.
- **Sound:** `jn_climb_grab` at 0.80.

**0.80 to 3.30 The climb cycle (six pulls)**
- **Hero:** pulls at 0.80, 1.22, 1.64, 2.06, 2.48 and 2.90. Each pull swaps J_CLIMB_A and J_CLIMB_B.
  - The free hand travels on an arc 3 units out from the wall to its new hold over 0.28 s, then holds for 0.14 s.
  - The body rises 14 units on screen while the wall tile scrolls 34 (ease).
  - The camera catches the hero back to feet at y 360 with a 0.15 s lag, so each pull visibly lifts him and the frame follows.
- **Effects:** a 2-particle grey dust puff (`spark`, `#c8c0b8`, no glow) where each hand lands.
- **Sound:** `jn_climb_hold` on each pull (alternate pitch, `v` .4), and `jn_climb_clip` as a piton passes the hips (1.22, 2.06, 2.90).

**1.64 Crumble (on this pull)**
- **Hero:** the hold under the front hand breaks. The hand slips 4 units down and grabs again within 0.12 s (lean -.05 jolt, then back).
- **Other:** 5 pebbles (`debris`, sizes 2 to 4, `th.dirt[0]`) fall past the body, bounce once off the wall (vx 40 to 80 away from it) and drop out of the frame.
- **Camera:** `shk` 2.
- **Sound:** `jn_climb_crumble`, then `jn_climb_pebbles` (pattering, fading over 1 s).

**2.40 The eagle**
- **Other:** an eagle glides in from the left at (-40, 190) to (300, 250), flapping twice. Near the wall at x 380 it banks and soars straight up past the hero, 30 units from his head, and leaves at the top by 3.40.
  - Its shadow (a dark soft ellipse, alpha .25) slides over the rock while it is near the wall.
  - Its wingbeat flicks the cape (cape wind spike for 0.3 s).
  - A feather (white and brown ellipse 5 x 2) spins down from 3.05 and zig-zags slowly until the end.
- **Eagle drawing:** body ellipse 14 x 5 `#4a2e1c`, white head circle r 3.5, yellow hooked beak triangle, a 3-feather tail fan. Each wing is a 3-segment polyline of 22 units with 3 short "finger" lines at the tip. Flap angle `sin(t*9)*.6` while flapping, .1 while gliding; scale 1.2.
- **Sound:** `jn_eagle_cry` at 2.45, `jn_eagle_whoosh` at 3.05.

**3.30 The summit lip comes into view**
- **Other:** the wall tile stops. The lip layer slides in from the top and settles at screen y 140 by 3.75: grass cap in `th.gr`, hanging roots, overhanging 14 units.
- **Layout:** the destination's orb sits just above and right of the lip, at (500, 100), so the hero will rise in front of it.

**3.75 Out of reach**
- **Hero:** J_GROPE. The back hand slaps twice at bare rock just under the lip (3.80 and 4.05). The legs scrabble (thigh jitter ±.1).
- **Sound:** `jn_climb_slip` at 3.80 and 4.05 (glove on stone).

**4.20 The bite (the weapon moment)**
- **Hero:** the weapon hand reaches over the shoulder and draws the weapon (the existing draw sweep, `wsw` .3 to 0) over 0.3 s. It swings overhead from `ang` -1.9 to .35 by 4.55, and the weapon bites into the lip.
- **Effects:** small `impact` (`#ffffff`), `spark` 6 white, `debris` 4 grass clods (`th.gr[1]`).
- **Camera:** `shk` 3.
- **Sound:** `jn_climb_bite`.
- **Per weapon:**
  - sword and rapier: the blade is stabbed point-down into the turf.
  - axe: the head is hooked over the edge (`ang` .6).
  - spear: the head is driven in and the shaft used as a lever.
  - daggers: one in each hand, both stabbed in (the back hand stabs too).
  - bow: the upper limb is hooked over a rock horn at the lip. No impact; `jn_climb_bow_hook` instead.
  - bare fists: the hand grips a thick root, with the same timing.

**4.55 to 5.40 THE IMAGE: the haul**
- **Hero:** J_HAUL.
  - The body rises 40 units over 0.55 s (ease in and out). The back hand slaps onto the top at 4.90.
  - The front leg kicks up and hooks the lip at 5.15. The lean rolls from +.6 to 0 as the hips cross the edge.
  - From 4.85 to 5.30 the hero's torso passes directly in front of the orb, drawn as a contre-jour silhouette: the hero in flat `mix(th.sky[0],'#000000',.55)`, rimmed with the orb colour (N2), and `halo(orb,90,.7)` behind.
- **Other:** at 4.95 the last piton pops out of the wall with a glint (a 1-frame `star4` in white). The rope's top end comes free and the whole rope drops away below as a falling, loosening curve, gone out of the bottom by 5.8.
- **Camera:** from 4.55 to 5.40, zoom 1.08 eases back to 1.0, and the frame lifts 60 units so the flat summit sits in the lower third.
- **Sound:** `jn_climb_slap` at 4.90, `jn_climb_piton_pop` at 4.95 (a bright ping, then the rope's slithering fall).

**5.40 On top**
- **Hero:** crouched on the summit (`lt` .12 falling to 0) at screen (470, 300). He pulls the weapon out of the turf (`ang` .35 to -.3, `debris` 2) and stands with the weapon at rest.
- **Sound:** `jn_climb_top` (a big exhale, and the wind opening up).

**5.75 to 7.00 Walk on**
- **Hero:** walks right (`mv`, normal stride) from x 470 to 560. The eagle's feather drifts past him at 6.1.
- **End state:** walking right; standard.

---

## 2. Snow Hat (snow pass), 6.0 s

**The one image:** a pine bough dumps its load, and the hero stands stock-still wearing a tall lumpy heap of snow like a hat. The staff is still planted, and one long sigh of breath rises from under the heap.

**Suits:** `to.th==='snow'`. Colours:
- Snow surface: `th.gr[2]` and `th.gr[1]`.
- The trench and the footprint pits: `th.gr[0]`.
- Pines: `tree()` with the `pine` flag (`th.leaf`).
- Far peaks: `th.mt`.

**Layout:**
- **The ground:** a side-on pass with the snow surface at screen y 340. The hero's feet are at y 354, sunk 14 units: a snow band drawn *after* the hero covers the boots and shins.
- **The trench:** behind the hero, the trail he breaks is a shallow trench, a darker band 22 wide just under the surface line. In it, footprint pits (ellipses 6 x 2) alternate with smaller staff holes (dots r 1.5).
- **The camera** follows (the scene scrolls 40 units/s), with the hero easing from screen x 250 to 330 by 2.0.
- **Parallax:** peaks at 0.15, pines at 0.5, near drifts at 1.2.
- **Breath:** every 0.9 s, 3 white circles (r 2 to 4, alpha .6) leave the mouth (hero-local (6,-50)). They drift up and back (vx -20, vy -12), grow to r 6 and fade over 0.8 s.

**Beats**

**0.00 Wading**
- **Hero:** J_WADE at (250, 354), `sc` 1.2, `f` 1. The weapon is a walking staff, planted on every second step: `off` jumps 6 to 12 as the tip punches the surface, leaving a staff hole.
- **Per weapon:**
  - sword, rapier, spear, axe: held point- or head-down as a staff.
  - bow: lower limb down.
  - daggers or fists: the weapon hand is tucked under the back arm (hand (4,-34), `ang` 1.3, short). No staff holes, deeper footprints.
- **Other:** light snowfall (`jnAmb`). Breath puffs at 0.6, 1.5 and 2.4.
- **Sound:** `jn_snow_step` on each step (deep crunch).

**1.20 The bough**
- **Other:** a big pine on the near layer reaches the hero at 2.0. One snow-loaded bough overhangs at head height plus 18: a dark green bough under a white heap 30 x 14.

**2.00 Flump**
- **Hero:** walks under the bough and stops dead (`mv` false).
- **Other:** the bough sags (rotates +.15 over 0.15 s) and sheds its load. A white blob 24 x 18 drops 22 units in 0.12 s onto the hero's head, then sits there as a tall lumpy "hat" (20 wide, 16 high, three bumps on top), fixed to the head top (hero-local (0,-62)). 3 snow crumbs dribble down the cape.
- **Effects:** soft white poof (`spark` 10 white, small, no glow) and a white `ring` of radius 20.
- **Sound:** `jn_snow_flump`.

**2.00 to 3.10 THE IMAGE: the hat**
- **Hero:** perfectly still; the staff is planted.
  - At 2.50 one big slow breath puff (5 circles, rising higher, lasting 1.2 s).
  - At 2.80 the hat slides 2 units sideways and stops.
- **Other:** the bough springs back up (rotates -.25 with an overshoot, settles by 2.6) and sheds fine snow dust.
- **Camera:** zoom 1.0 to 1.18 towards the hero's head from 2.05 to 2.40 (ease), then holds.
- **Sound:** `jn_snow_sigh` (a muffled "pff") at 2.50.

**3.10 Shake-off**
- **Hero:** shivers: lean ±.12 at 9 Hz for 0.45 s. The hat bursts into 14 white particles flying out from the head, and the cape sheds 6 more.
- **Wolfkin:** a full wet-dog shake: the same, plus the tail whipping (`cw` ±4) and 0.6 s long.
- **Camera:** zoom back to 1.0 by 3.60.
- **Sound:** `jn_snow_shake` (a "brrr" and a flick of spray).

**3.55 The gust (blizzard)**
- **Hero:** J_BRACE: lean +.35, back hand shielding the face, cape streaming back at full (cape wind override).
- **Other:** a white wall sweeps in from the right: a vertical band from alpha 0 to .85 crossing x 800 to 0 over 0.5 s, packed with horizontal snow streaks (lines 10 to 30 long, alpha .7, moving at -900 units/s). The ambient snow is driven sideways (vx -500).
- **Camera:** `shk` 2 for the gust.
- **Sound:** `jn_snow_gust` (a rising roaring hiss, 1.4 s).

**3.60 to 4.40 White-out**
- **Hero:** two slow steps forward (`mv`, stride 0.4x).
- **Other:** everything except the hero sits under 85% white. The hero is drawn on top at 70% strength, so the red cape is the strongest colour on screen.

**4.40 The gust passes**
- **Other:** the white band slides off to the left. The trench and footprints behind are half filled (drawn at alpha .3).
- At 4.70 the hero passes a stone cairn (four stacked rounded stones with a small pennant on a stick, in `th.gr[1]` cloth), the marker of the pass's crest.

**4.70 to 6.00 Down the far side**
- **Hero:** the surface slopes down 10 units over the next 200, the legs come out of the snow, and the walk speeds up to normal stride. The weapon goes from staff to rest (`ang` 1.2 to -.3) at 5.2.
- **End state:** walking right; standard.

---

## 3. The Anchor (storm crossing), 6.0 s

**The one image:** in the white flash of a close lightning strike, the hero is a pure black cut-out. He is gripping the planted weapon with both hands while the gust lifts his legs off the ground, so his body streams out flat behind him like a flag on a pole.

**Suits:** `to.th==='storm'`.
- Sky: `th.sky`; the cloud layers come from `jnClouds` with `th.cl`.
- Ground: a wet moor with puddles, from `th.gr` and `th.dirt`.
- Rain: `jnAmb` (`rain`).
- There is no orb.

**Layout:**
- **The ground:** a side-on moor, ground at screen y 360. The camera follows (the scene scrolls 45 units/s while the hero walks).
- **Grass:** short grass tufts (3-blade wedges) every 22 units. Their tips lean with the wind: normally -.3; in the gust -1.1, flattened.
- **Puddles:** flat ellipses in `th.sky[1]` with a light rim.
- **The wind** blows from the right into the hero's face.

**Beats**

**0.00 Head down**
- **Hero:** J_HEADDOWN at (260, 360), `sc` 1.0, `f` 1. Walking into the wind with the cape streaming back (cape wind override).
- **Other:** heavy rain slanting from the right.
- **Sound:** `jn_storm_rain` once at the start (a long rain bed), `jn_storm_step` (splashy) on each step.

**0.90 Far lightning**
- **Other:** a bolt in the distance at screen x 620: a jagged white polyline from the cloud base (y 70) to the horizon (y 300), with 2 branches. It lasts 0.12 s, and the sky brightens 30% for 0.1 s.
- **Sound:** `jn_storm_thunder_far` comes at 1.45, 0.55 s late, like counting the seconds after a flash.

**1.80 Splash**
- **Hero:** a step lands in a puddle.
- **Effects:** `spark` 6 `#c8d8f0` (small, upward, no glow).
- **Sound:** `jn_storm_splash`.

**2.40 The gust comes**
- **Other:** the rain goes almost flat (vx -700), the grass flattens, and a wall of spray (white streaks, alpha .5) runs in from the right edge.
- **Sound:** `jn_storm_gust_rise`.

**2.55 Plant**
- **Hero:** the weapon swings from `ang` .9 to straight down (1.57) and is driven into the ground 16 units ahead. From here it is drawn on its own by `weapon2`, standing in the ground (N1 `hideW`). Both hands close on the grip: hand (16,-28), back (10,-31).
- **Effects:** small `impact` in `th.dirt[0]`, `debris` 4 mud.
- **Sound:** `jn_storm_plant` (a squelching thunk).
- **Per weapon:**
  - sword, rapier, axe, spear: one weapon, standing at its full height.
  - daggers: both stabbed side by side. The grip is low, so the hero streams out at ground level, which is funnier.
  - bow: the lower limb is jammed into the mud. The string thrums (`jn_storm_bow_hum`) through the gust.
  - bare fists: grabs a leaning stone waymarker (a grey slab 12 x 40, tilted .15) instead.

**2.75 Lift-off**
- **Hero:** J_ANCHOR. The body rotates about the hands from 0 to +1.15 over 0.25 s (ease-out). Head towards the grip, feet trailing to the left, the body nearly horizontal. It then flutters ±.12 at 5 Hz with a little noise, and the legs scissor.
  - The cape is stretched long to the left (cape override `cs` 22).
  - Sylph wings fold flat.
- **Camera:** `shk` 5 (decaying); zoom 1.0 to 1.12 on the grip.
- **Sound:** `jn_storm_gust` (a howl that holds).

**3.05 THE IMAGE: the strike**
- **Other:** a bolt strikes the ground at screen x 600, behind the hero.
  - **The bolt:** a jagged polyline from the top, 5 px white core with a `#b0c8ff` halo and 3 branches. `pillar('#ffffff')` at the strike point; `ring`, `spark` 16 (`#ffffff` and `#b0c8ff`), `debris` 8 `th.dirt[0]`.
  - **The flash:** for 0.07 s the whole screen is white. For the next 0.18 s it is "negative": the sky is `#e8f0ff` and everything else (ground, grass, rain streaks, planted weapon, the hero) is pure black silhouette (N2). Colours return over 0.25 s.
- **Sound:** `jn_storm_crack`, instant and very loud: this one is close.

**3.05 to 3.70 Afterimage**
- **Hero:** still streaming flat.
- **Effects:** the black silhouette of the hero, as he was at 3.05, stays on screen at 30% and fades over 0.4 s, slightly out of step with the fluttering hero: the flash burned into the eye.

**3.70 Down**
- **Hero:** the gust drops. The rotation swings from 1.15 back to 0 in 0.25 s (the body falls back down). The feet land at 3.95 into a landing crouch (`lt` .12).
- **Effects:** `spark` 6 mud-brown.
- **Sound:** `jn_storm_land` (a splash and a grunt).

**4.05 Pull free**
- **Hero:** both hands wrench the weapon out (it goes back into the hand, `ang` 1.57 to .9 over 0.2 s).
- **Effects:** `debris` 3 mud.
- **Sound:** `jn_storm_pull` (a squelch).

**4.25 to 6.00 On**
- **Hero:** J_HEADDOWN again. The rain eases (vx -140, density 70%).
- **Other:** at 5.00 the clouds crack open over the destination ahead: a soft white `pillar` of light at x 720.
- **Sound:** `jn_storm_thunder_far` at 5.30.
- **End state:** walking right; standard.

---

## 4. The Waking Cavern (torch-lit tunnel), 6.5 s

**The one image:** the hero lifts the torch to touch one cold crystal (or rune, or crust seam). Light runs out from it in a chain through the whole cavern, and the hero, a tiny lit figure, suddenly stands in a cathedral of glowing stone.

**Suits:** the golem's `quarry` (crystals), the warlord's `volcano` (lava seams), the archmage's `arcane` (runes), and `night` (glow-worms).
- Rock: `th.mt` and `th.dirt`. Floor: `th.gr`.
- The waking colour is `th.glow` (night uses `th.gr[2]`).
- Ambient particles: `jnAmb` (`dust`, `embers`, `runes`, `fireflies`).

**Layout:**
- **The cave:** a side-on tunnel, floor at screen y 360. Ceiling stalactites hang from y 60 to 140. The cave is drawn as a cached layer twice the screen width (scrolling at 55 units/s), and it is drawn big: tall columns, a far back wall with arches.
- **Darkness:** a full-screen overlay in `mix(th.dirt[1],'#000000',.5)` at alpha .92, with soft lit holes cut into it (N5): the torch (radius 130) and, later, each woken light.
- **The torch:** a stick 14 long held in the back hand. Its flame is two flickering teardrops (`#ff8a3a` outer, `#fff3c0` inner) with `halo('#ffa046',60,.5)`, and one ember (a small spark) every 0.1 s.
- **The blade:** a glint travels along the blade every 1.2 s, like the existing "blade catches the light" effect.

**Beats**

**0.00 In the dark**
- **Hero:** J_TORCH, walking right (stride rate 0.7x) from x 120, `sc` 1.2.
- **Other:** every 0.7 s a drip falls from a stalactite inside the torch's light (a 2 px line) and makes a tiny `ring` where it lands.
- **Camera:** `z` 1.25 on the hero, so the torch circle fills a third of the screen.
- **Sound:** `jn_cave_torch` at start (a crackle bed); `jn_cave_drip` on each drip; `jn_cave_step` on each step.

**1.00 The shadow**
- **Other:** the hero's shadow is thrown huge on the back wall by the torch: the hero in silhouette (N2) at scale 1.6, alpha .25, offset away from the torch, swaying with the flame.

**1.60 Sleepers**
- **Other:** six bats hang upside-down from the ceiling (`dBat` rotated π) at the edge of the torch light. Their wings twitch now and then.

**2.20 The first one**
- **Hero:** stops (`mv` false) and changes to J_TORCH_REACH: the torch goes up and forward to the thing on the wall just ahead, at chest height, still dark. By theme:
  - quarry: a cluster of 3 hexagonal crystal prisms, dull `th.mt[1]`.
  - volcano: a black crust seam with a dull red hairline crack.
  - arcane: a carved rune circle on a pillar.
  - night: a clump of sleeping glow-worms.
- The torch touches it at 2.45.

**2.50 THE IMAGE: the waking**
- **Other:** the touched thing lights. From it, a chain of about 16 nodes spread over the walls, ceiling, floor and far back wall wakes in order of distance: each one 0.06 s after the one before, the whole chain over 1.0 s.
  - Each node pops on with `halo(th.glow,40,.8)`, its shape filling with the glow colour, `spark` 4 in `th.glow`, and a lit hole in the darkness.
  - **quarry:** crystal clusters ring out one after another.
  - **volcano:** seams split open into glowing lava lines that *run* along the walls like veins (each node is a segment that grows, not a pop).
  - **arcane:** runes ignite one after another and each lets out a few rising rune motes (the `runes` ambient particles).
  - **night:** glow-worms prick out across the ceiling like a field of stars.
- The darkness overlay falls from alpha .92 to .35 over the same 1.0 s.
- **Camera:** pulls back from 1.25 to 1.0 over 2.50 to 3.40 (ease), revealing how big the cave is.
- **Sound:** one rising cascade per theme: `jn_cave_wake_crystal` (a glassy arpeggio), `jn_cave_wake_lava` (a deep crackle and hiss), `jn_cave_wake_rune` (a rising choir hum), `jn_cave_wake_glow` (a soft shimmer).

**2.70 Bats flushed**
- **Other:** the six bats drop off the ceiling and flutter away up and right, out of the light (`dBat` flapping).
- **Hero:** a small flinch only (`lt` crouch .5 for 0.2 s).
- **Sound:** `jn_cave_bats` (squeaks and a flurry of wings).

**3.40 to 3.90 Hold**
- **Hero:** lowers the torch (back hand to (8,-42)). The weapon's glint turns to the glow colour.

**3.90 to 6.50 Through the lit cave**
- **Hero:** J_TORCH, walking on at normal stride.
- **Other:**
  - The theme's ambient particles drift through shafts of the new light.
  - A bright opening on the right grows: the exit, filled with `th.sky[2]` and a big `halo`. At 5.60 its arch frames the hero as a silhouette against the light.
  - **For a mini boss island,** a banner in the boss's `MB` colour hangs in that arch, a hint of scene 8.
- **Sound:** `jn_cave_exit` (the air opening out) at 5.60.
- **End state:** walking right; standard.

---

## 5. Grandmother's Footsteps (graveyard path by lantern), 6.5 s

**The one image:** the hero spins round with the lantern raised high. Behind him, a single-file line of six wisps that had been sneaking after him freezes in mid-air, dimmed, pretending to be nothing. The last one bumps into the one ahead.

**Suits:** the necromancer's `grave`, `night` and `dusk`. Colours:
- Sky from `th.sky`, with the moon where `th.moon` is set.
- Wisps in `th.glow`; `night` and `dusk` use `'#9affc0'`.
- Fog in `th.cl` at alpha .35.
- Stone in `th.mt`, iron in `th.dirt[1]`.

**Layout:**
- **The path:** side-on, ground at screen y 360. The camera follows at 50 units/s.
- **Depth:** two layers of tombstones (rounded slabs, crosses, one tilted .2, one broken), a dead tree, and a low iron fence.
- **Fog:** three horizontal strips of soft cloud (`cloud()` in the fog colour) drifting at 8, 15 and 25 units/s. The nearest one is drawn in front of the hero's boots.
- **The lantern:** in the back hand. It is a small iron cage (6 x 8, `#2a2420`, top ring) with warm glass `#ffd27a` and `halo('#ffcf7a',70,.55)`. It swings on its handle: `sin(t*4)*.25` about the hand.
- **A wisp:** a teardrop flame 6 x 10 pointing up, with a white core, `halo(col,16,.8)`, and a wavy tail of 3 fading dots behind it.

**Beats**

**0.00 The path**
- **Hero:** J_LANTERN, walking right from x 140 (stride 0.8x), `sc` 1.0, `f` 1.
- **Sound:** `jn_grave_wind` at start (a low moan bed), `jn_grave_step` (soft gravel) on each step.

**0.90 to 2.40 They gather**
- **Other:** wisp 1 fades in behind the hero (x hero-90, y 300). Wisps 2 to 6 join at 1.20, 1.50, 1.80, 2.10 and 2.40, each 28 units behind the one before, single file.
  - They keep pace with the hero, bobbing ±6 at 1.5 Hz, each a little later than the one ahead, so the line ripples like a row of ducklings.
- **Sound:** `jn_grave_wisp` (a tiny bell, quiet) as each one appears.

**2.60 He stops**
- **Hero:** `mv` false for a 0.15 s pause. The wisps drift on 6 units, then stop.

**2.75 to 3.55 THE IMAGE: the glance**
- **Hero:** spins to face left (`f` -1) at once, and changes to J_LANTERN_HIGH.
- **Other:** at the instant of the turn, the wisps freeze. The bobbing stops dead, each drops 2 units, and their glow falls to 40%.
  - The last one bumps into the one ahead: they overlap for 0.1 s and jolt 3 units apart.
- **Camera:** zoom 1.0 to 1.15 over 0.2 s, centred between the hero and the line.
- **Sound:** `jn_grave_freeze` (the wind cuts off, then one small "tink").
- Hold: only the lantern sways.

**3.55 Turn back**
- **Hero:** faces right again (`f` 1) and takes one step.
- **Other:** the moment he is turned away, the wisps snap 20 units closer (in 0.08 s) and bob again.
- **Camera:** back to 1.0 over 0.3 s.
- **Sound:** `jn_grave_wind` resumes (the same bed, faded back in).

**3.90 Caught again (the shorter repeat)**
- **Hero:** spins left again, faster (0.4 s hold).
- **Other:** the wisps freeze again, but caught mid-move: the line is crooked, two of them are stacked on top of each other, and the front one has ducked behind a tombstone, its glow peeking over the top.
- **Sound:** `jn_grave_freeze`, quieter.

**4.30 The gate**
- **Hero:** faces right and walks on.
- **Other:** an iron cemetery gate stands ahead at screen x 560. It has two leaves, and an arch of spikes with a lantern hook.
  - As he comes near, it creaks open by itself: the leaves swing (drawn squashed by `cos` of their angle) over 1.0 s.
  - **For the necromancer's island:** the arch carries two little skulls and a green pennant in `MB.necro.col`.
- **Sound:** `jn_grave_gate_creak` (a long rusty creak) at 4.45.

**4.70 They show the way**
- **Other:** all six wisps rush past the hero (each leaves a thin `streak` in its colour), over his head and through the gate. They swirl once round the arch as a ring, then rise and come apart into motes (`spark` in their colour).
- **Sound:** `jn_grave_wisps_rush` (a whoosh threaded with tiny bells).

**5.30 to 6.50 Through**
- **Hero:** walks through the gate.
- **Other:** the gate swings shut behind him at 6.00.
- **Sound:** `jn_grave_gate_clank` at 6.00.
- **End state:** walking right; standard.

---

## 6. The Sinking Steps (lava crossing), 6.0 s

**The one image:** a row of basalt columns crossing a river of lava goes down like piano keys. Each one sinks, glowing red at the waterline, a heartbeat after the hero's boots leave it, while he hops always one step ahead of the collapse.

**Suits:** the warlord's `volcano`, the champion's `crimson`, and `sunset` ("Ember Fields" and "Ashen Span" above all).
- **Lava colours** by theme:
  - volcano: `#ffcf5a` (surface glow), `#ff5a1a`, `#8a1a08` (deep).
  - crimson: `#ffb0a0`, `#ff3a4a`, `#5a0c1c`.
  - sunset: `#ffe1a0`, `#ff9d5c`, `#8a4f30`.
- Columns: `th.mt[0]`, with a rim lit in the lava colour. Banks: `th.gr` and `th.dirt`.
- Embers: `jnAmb` (`embers`, or `pollen` on sunset, tinted orange).

**Layout:**
- **The camera** is static and wide, so the piano keys read as one row.
- **The river** runs across from y 360 to the bottom. It is a gradient lit from within, with dark cracked crust plates drifting left at 20 units/s. Bubbles swell and pop into `spark` 4.
- **The banks:** left bank x < 90, right bank x > 700.
- **The columns:** eight basalt columns (hexagonal tops, 34 wide) stand at x 130, 200, 270, 340, 410, 480, 550 and 620. Their tops sit at y 330 ±8, each top a flat hexagon with a lighter face.
- **Heat shimmer:** the far background (`th.mt` crags and the sky) is drawn in 20 horizontal strips, each shifted `sin(t*6+y*.1)*1.5` px.
- **Sinking:** a column starts to sink 0.25 s after the hero leaves it.
  - It drops 40 units over 0.6 s (ease-in). Its face turns to the lava colour from the bottom up, with a splash at its edges (`spark` 6 in the lava colours, glowing) and a hiss of steam (a small grey `cloud`).
  - When it is gone, a glowing ring stays on the surface and cools to dark over 1 s.
- **Sound:** `jn_lava_sink` (stone grinding into a hiss) for each column.

**Beats**

**0.00 The bank**
- **Hero:** stands on the left bank at (60, 330), `sc` .9, `f` 1. The weapon is raised for balance (`ang` -.9).
- **Sound:** `jn_lava_bed` at start (bubbling and a deep rumble).

**0.40 to 1.90 Hops 1 to 4**
- **Hero:** J_HOP. Crouch (`lt`), then hop. Each hop is 70 units across, with an arc 30 high. It spends 0.34 s in the air (`on:false`, `vy` from -1 to +1) and lands into a 0.12 s crouch.
  - Takeoffs at 0.40, 0.86, 1.32 and 1.78, landing on the columns at x 130, 200, 270 and 340.
- **Other:** the columns behind him go down in turn: the keys start falling.
- **Sound:** `jn_lava_hop` (a stone tap) on each landing.
- **Spear variant:** on hops 2 and 4 the spear vaults instead. Its butt plants on the next column, the body swings over in an arc 45 high, and the spear comes back to hand on landing.

**2.05 The next step goes early**
- **Other:** column 5 (x 410) starts sinking before he can reach it. A bubble bursts under it and it lurches down 10 units with a splash.
- **Hero:** a beat of balance on column 4: lean -.1, back arm out wide.
- **Sound:** `jn_lava_lurch`.

**2.24 to 2.79 THE IMAGE: the long leap**
- **Hero:** leaps from column 4 to column 6 (x 480), skipping 5: 140 units, 0.55 s in the air, arc 55 high, cape trailing.
- **Other:** below him a tongue of lava spurts up out of column 5's hole: a teardrop column 40 high with bright sparks. Behind him, columns 1 to 4 are going down one after another.
  - At the top of his arc (2.5), the hero's cape hem catches: two tiny teardrop flames (`#ff8a3a` and `#ffd24a`) at the cape tip, flickering, until 4.3.
- **Camera:** zoom 1.0 to 1.12 following the hero in the air, back to 1.0 by 3.4.
- **Sound:** `jn_lava_spurt` at 2.40.

**2.79 Heavy landing**
- **Hero:** lands on column 6 in a deep crouch (`lt` .12, held 0.05 s longer). Column 6 dips 6 units under him and starts to tilt (+.12).
- **Camera:** `shk` 3.
- **Sound:** `jn_lava_land_heavy`.

**2.95 to 4.10 Run it out**
- **Hero:** two quick steps (`mv`) to the column's edge, then hops at 3.05 (to x 550), 3.51 (x 620) and 3.97 (the right bank at x 700, landing at 4.10).
- **Other:** by 4.30 the whole row is down. Only the cooling rings remain, and the river closes over.

**4.30 Pat-pat**
- **Hero:** notices the burning cape hem. J_PAT: two quick pats at 4.30 and 4.45, and the flames go out.
- **Effects:** a tiny grey smoke puff (small `cloud`).
- **Sound:** `jn_lava_pat` (two pats and a sizzle).

**4.70 to 6.00 Up and out**
- **Hero:** walks right up the bank and out, weapon at rest. Heat shimmer and embers continue.
- **End state:** walking right; standard.

---

## 7. The Cloud Gondolier (sky ferry), 6.5 s

**The one image:** a hooded ferryman at the stern of a little sky-gondola pushes a long pole down into a sea of cloud as if it were water, and the cloud swirls round the pole. The hero sits on the gunwale near the prow, legs swinging over a drop with no bottom.

**Suits:** `highsky`, `meadow`, `sunset`, and gently `autumn`, `dusk`, `night` and `moon`; the soft fallback for any free theme.
- Sky: `jnSky` with the orb.
- **The cloud sea:** `jnClouds` in `th.cl`, two layers, the near one in front of the hull's lower half.
- Hull: `'#6b4428'` with a gold trim `#caa24a`. Pennant: `th.gr[1]`.

**Layout:**
- **The gondola:** a crescent hull 150 long with an upswept prow and stern. A small lantern hangs on a hook at the prow, and the pennant flies from a short mast at the prow.
  - It floats *in* the cloud tops at y 330, with the bottom of the hull hidden in cloud.
  - It bobs ±3 at 0.8 Hz and rolls ±.03.
  - It moves across the screen from centre x 220 to 480 over the scene, while the clouds scroll left at 60 (near) and 25 (far) units/s.
- **The ferryman:** `human()` in the merchant's style (`b:['#3a2a5a','#7a5ab0'], gear:'hood', robe:1, wp:'none'`), so he reads as the merchant's cousin. He stands at the stern, facing right.
  - **The pole** is a line 95 long (`#5a3a1e`, 3 px) drawn over his hands at hero-local (8,-34) and (14,-28).

**Beats**

**0.00 Afloat**
- **Hero:** J_SIT on the gunwale 40 units behind the prow, `sc` .9, `f` 1. His legs swing alternately (`kf` 1.5 ±.2 at 1.3 Hz), and the weapon lies across his lap.
- **Ferryman:** starts the pole cycle (period 1.6 s, first push at 0.30):
  - the pole tilts from -1.1 (top back, foot forward and down) to +.3 as he walks his hands up it;
  - when its foot sinks into the cloud tops, a swirl of 3 small `cloud` puffs turns round the pole tip and fades over 1.0 s;
  - each push gives the boat a little surge forward.
- **Sound:** `jn_ferry_wind` at start (a high soft wind bed); `jn_ferry_pole` (a muffled "fwoomp" in cloud) on each push.

**1.20 Height**
- **Other:** a flock of 5 small birds (V shapes) passes *under* the hull, between cloud tufts, which shows how high they are.
- **Sound:** `jn_ferry_birds` (distant chirps).

**2.00 Dragging a boot**
- **Hero:** his front boot dips into a cloud top and draws a little wake (a trail of puffs). He lifts both legs high for a moment (`kf` .6), kicking up wisps of cloud.
- **Sound:** `jn_ferry_wake` (a soft whoosh).

**2.80 to 3.80 THE IMAGE: the crossing**
- **Other:** the gondola passes in front of the destination's orb at (560, 150) from 3.0 to 3.8. Ferryman, pole, hero and pennant are all backlit (rim halo in `th.orb`). The prow lantern sways.
- **Camera:** zoom 1.0 to 0.92 (a slight pull out to show the cloud sea).
- **Sound:** `jn_ferry_bell` (the small prow bell, rung by the swell) at 3.00.

**3.80 The destination rises**
- **Other:** the destination island rises out of the cloud sea on the right: `jnIsle` in the destination colours, its top climbing from y 470 to y 320 over 1.2 s, shedding cloud wisps from its underside.
- **Sound:** `jn_ferry_island` (a deep rising "whoom").

**4.40 Arriving**
- **Hero:** stands up on the gunwale (0.3 s blend from J_SIT to standing), weapon to rest.
- **Ferryman:** lifts the pole out and lays it across the boat (pole horizontal), then dips his head (the sprite tilts .1 twice, as a nod).

**5.00 Bump**
- **Other:** the hull bumps the island edge (roll +.08, then settles).
- **Camera:** `shk` 2.
- **Sound:** `jn_ferry_bump` (a hollow wooden thunk).

**5.10 Step ashore**
- **Hero:** hops from the gunwale to the island top (air pose, arc 30, 0.4 s), lands at 5.50 in a crouch, and walks right.
- **Other:** the gondola drifts back to the left, the ferryman poling again.
- **Sound:** `jn_ferry_land` at 5.50.
- **End state:** walking right on the island; standard.

---

## 8. The Gauntlet (gate of a mini boss), 6.0 s

**The one image:** the boss throws down its challenge, and it lands at the hero's feet in that boss's own language. Above the arena gate, the boss's black silhouette, rimmed in its colour like a wind-up, watches with burning eyes.

**Suits:** every island with `to.kind==='mini'`, with a variant per `to.mini`. The theme comes from `MTH`: volcano, arcane, quarry, grave, moon, crimson.
- Stone: `th.mt`. Path: `th.gr`. Ambient particles: `jnAmb`.
- **The boss's colour** is `MB[to.mini].col`; the duelist's white uses his scarf red `#c81e3a` for the banners.

**Layout:**
- **The approach:** a path left to right towards an arena gate centred at x 560. Two stone towers, a dark arch opening 70 wide and 110 high, and a portcullis half up (a grid of dark bars).
- **Banners:** two tall banners (22 x 90) hang from the towers in the boss's colour, each with its emblem in gold `#ffd24a`:
  - warlord: horns
  - archmage: a diamond
  - golem: a hexagon with a dot
  - necromancer: a skull
  - duelist: crossed rapiers
  - champion: a flame crown
- **The silhouette:** stands on top of the arch at (560, 175), scale 1.6. It is `eSprite` of the boss (a stand-in object: `t:to.mini`, `s:'idle'`, `f:-1`, `ph:1`, `mini:1`) drawn as flat black (N2). Behind it is its `eOutline` in the boss's colour, pulsing like a wind-up (`.6+.4*sin(T*20)`), and two eye dots in the boss's colour.
- **The card** is held back until 3.00 (N4), so the island name and "X guards this island" arrive as their own beat.

**Beats**

**0.00 The approach**
- **Hero:** walks right from x 120, `sc` 1.0, `f` 1, normal stride, weapon at rest. The banners hang limp.
- **Camera:** a slow push-in, zoom 1.0 to 1.08 over 0 to 3.0, centred on the gate.
- **Sound:** `jn_gate_wind` at start; `jn_gate_drum` at 0.6, 1.2 and 1.8 (a low drum like a slowing heartbeat).

**1.30 They know**
- **Other:** both banners lift and stream at once.
- **Sound:** `jn_gate_banner` (cloth snapping taut).

**1.80 to 2.10 The challenge lands**
- **Hero:** stops dead at 2.00 (`mv` false, a small rock back, lean -.08). The challenge lands 50 units ahead of him at 2.10. Per boss:

| Boss | What lands | Effects | Sound |
|---|---|---|---|
| **warlord** | His axe spins down from the arch top (4 turns) and thunks into the path, head buried, haft quivering (±.1 at 18 Hz, dying away over 0.8 s). | `impact` `#ff8a3a`, `debris` 8, `shk` 5 | `jn_gate_axe` |
| **archmage** | A violet crystal (his orbiting diamond, 12 tall) streaks down (`streak` `#b08aff`) and stands upright in the ground. A dashed rune ellipse (44 x 9, as his special wind-up circle) unrolls round it with a short `pillar` of violet. | `ring` violet | `jn_gate_crystal` |
| **golem** | A boulder (r 16, `th.mt`, cracked with cyan lines `#5ae8e0`) rolls out of the arch and stops at the hero's feet, rocking. Its cracks pulse cyan (`halo`). | `shk` 3 on the roll, `debris` 4 | `jn_gate_boulder` |
| **necromancer** | A skull (his orbiting skull at 1.8x) bounces twice and rolls to the hero's boot. It stops face-up, its sockets light green, and the jaw clacks once. | `halo` `#7dff9b` | `jn_gate_skull` |
| **duelist** | A white glove flutters down like a leaf (0.6 s) and lands on the path, then a red ribbon (`#c81e3a`) settles across it. The challenge to a duel. | none (quiet is the point) | `jn_gate_glove` (a soft slap and one violin pluck) |
| **champion** | A burning brand (a shaft with his plume's flames, `#ff5a3a` and `#ffd24a`) arcs down and stabs upright into the ground, flames roaring up. | `ring` `#ff3a4a`, `shk` 3 | `jn_gate_brand` |

**2.10 to 2.90 The answer**
- **Hero:** looks at it for 0.3 s (still), then goes into J_GUARD by 2.70: weapon pointed at the gate, stance set. The weapon flares briefly (`halo(WP[w].lc,20,.8)`).
  - bow: nocks and half-draws, aiming at the silhouette (`ang` -.35).
  - bare fists: fists up.
- **Sound:** `jn_gate_ready` (a bright metal ring) at 2.60.

**2.40 The silhouette**
- **Other:** fades in on top of the arch over 0.4 s, with the outline pulse. Its eyes ignite at 2.80.
- **Sound:** `jn_gate_eyes` (a low swell) at 2.80.

**3.00 to 3.90 THE IMAGE: the name**
- **Other:** the card drops in (the island name and "X guards this island"). Both banners flare (a `halo` in the boss's colour running down each).
- **Hero:** holds the guard. The challenge lies at his feet, and the silhouette looks down.
- **Camera:** holds zoom 1.08.
- **Sound:** `jn_gate_name` (a deep gong hit) at 3.00.

**3.90 Come in**
- **Other:** the silhouette turns away (`f` 1) and sinks behind the arch (30 units, fading over 0.3 s). The portcullis grinds fully up by 4.40.
- **Sound:** `jn_gate_portcullis` at 4.00.

**4.30 to 6.00 Into the arch**
- **Hero:** walks on, weapon back to rest. He walks round the axe, crystal, brand or boulder, and steps over the skull or the glove.
- **Other:** at 5.30 he is a silhouette in the arch opening, lit from inside by `halo(boss colour,80,.6)`.
- **End state:** walking right; standard.

---

## 9. The Catch (walk down to a rest stop), 6.0 s

**The one image:** in the violet dusk, the merchant lobs a glowing pink potion in a high spinning arc from the wagon. The hero, weapon still on his shoulder, snaps up his free hand and catches it without breaking stride.

**Suits:** `to.goal==='rest'`, on any free theme.
- **A dusk grade over the destination's colours** (not `TH.dusk`):
  - each sky stop is `mix(th.sky[i], ['#33246e','#c86a7a','#ffb070'][i], .55)`;
  - the orb sits half set on the horizon at (650, 300) in `mix(th.orb||'#ffd9a0','#ff9a5a',.5)`;
  - the ground is darkened by 25%.
- Snow keeps its snow, now lit warm. Storm keeps light rain (ambient rain at 40%).

**Layout:**
- **The hillside** slopes down from (0, 255) to (520, 360), then runs flat to 800.
- **The camp** sits in the hollow at x 560 to 760. It is drawn from the rest stop's own props in `runProps` (factored out, N6): the wagon with its red and white striped awning, the three bottles (gold `#ffd24a`, blue `#8fdcff`, pink `#ff5d7a`), the wheels, the hooded purple merchant (`human`), and the campfire with a log seat.
  - Smoke rises from the fire in grey puffs that drift sideways.
- **Shadows:** the hero has a long dusk shadow (a dark ellipse 60 x 4) stretched uphill to the left. Once he is near the fire, it swings round to point away from the flames.

**Beats**

**0.00 The crest**
- **Hero:** walks down from (60, 258), `sc` 1.0, `f` 1. J_SHOULDER, so the feet follow the slope line, and the weapon rests back over the shoulder. Relaxed stride (0.8x), back arm swinging wide.
  - bow: the bow on the shoulder in the same way.
  - daggers or fists: the weapon hand hooks a thumb in the belt instead (hand (2,-26)).
- **Sound:** `jn_rest_crickets` at start, `jn_rest_step` (grass) on each step.

**1.20 The lantern**
- **Other:** the lantern on the wagon's awning lights (`halo` warm, r 50). The merchant looks up and waves: the sprite bobs up 3 units, twice.
- **Sound:** `jn_rest_lantern` (a clink and a soft whump).

**2.10 The toss**
- **Other:** the pink bottle (a circle r 4 `#ff5d7a`, a neck 2 x 3 and a cork, with `halo('#ff5d7a',14)`) leaves the merchant's hand at (630, 320). It flies in a high arc (peak y 170, two turns of spin) to the hero's raised back hand at 3.00, aimed at where he will be then (about x 300).
- **Effects:** a thin sparkle trail: one pink mote every 0.05 s that stays where it is born and fades in 0.3 s.
- **Sound:** `jn_rest_toss` (a whoosh going up) at 2.10; `jn_rest_glint` (a tiny chime) at the peak, 2.55.

**3.00 THE IMAGE: the catch**
- **Hero:** J_CATCH, still walking. The back hand snaps up in 0.1 s and closes on the bottle. The weapon never leaves the shoulder.
- **Effects:** a small pink `impact` and `spark` 4 pink.
- **Camera:** zoom 1.0 to 1.06 on the hero from 2.6 to 3.2, back to 1.0 by 3.8.
- **Sound:** `jn_rest_catch` (a clean "tock" of glass in a glove).

**3.10 to 3.70 Cheers**
- **Hero:** raises the bottle towards the camp in a toast (back hand to (0,-54) for 0.3 s), then lowers it to the belt pouch (back hand to (-2,-26)), where it vanishes with a pink glint at 3.70.
- **Sound:** `jn_rest_pocket` (a clink in the pouch).

**3.70 to 4.90 Into the firelight**
- **Hero:** walks down into the hollow. The fire grows in the frame, sparks rise from it (`spark` orange, glowing), and the shadow swings round.
- At 4.40 the weapon comes off the shoulder and is stowed (J_STOW): no fighting here.
- **Sound:** `jn_rest_stow` (a blade sliding home, or a strap buckled for the bow and spear) at 4.55.

**4.90 to 5.35 Stretch**
- **Hero:** stops by the log seat. J_STRETCH: both arms up, back arched (lean -.12), for 0.45 s.
- **Sound:** `jn_rest_sigh` (a contented exhale) at 5.00.

**5.35 to 6.00 On to the wagon**
- **Hero:** drops the arms and walks right towards the wagon, weapon still stowed. The arrival hop afterwards shows it in hand as always.
- **End state:** walking right; standard.

---

## 10. Timing check

| # | Scene | dur | First beat after the fade-in | The image | Last beat start | In 4 to 7? |
|---|---|---|---|---|---|---|
| 1 | The Last Handhold | 7.0 | 0.55 | 4.55 to 5.40 | 5.75 | yes |
| 2 | Snow Hat | 6.0 | 1.20 | 2.00 to 3.10 | 4.70 | yes |
| 3 | The Anchor | 6.0 | 0.90 | 3.05 to 3.70 | 4.25 | yes |
| 4 | The Waking Cavern | 6.5 | 1.00 | 2.50 to 3.90 | 3.90 | yes |
| 5 | Grandmother's Footsteps | 6.5 | 0.90 | 2.75 to 3.55 | 5.30 | yes |
| 6 | The Sinking Steps | 6.0 | 0.40 | 2.24 to 2.79 | 4.70 | yes |
| 7 | The Cloud Gondolier | 6.5 | 1.20 | 2.80 to 3.80 | 5.10 | yes |
| 8 | The Gauntlet | 6.0 | 1.30 | 3.00 to 3.90 | 4.30 | yes |
| 9 | The Catch | 6.0 | 1.20 | 3.00 (to 3.70) | 5.35 | yes |

Every image sits between 1.0 s and dur - 0.8 s, clear of both fades. Every beat starts before its dur.

---

## 11. What these scenes need from the scene system

- **N1. A pose override for `jnHero`:** `o.pose = {ang, off, lean, legs:[tf,kf,tb,kb], hand:[x,y], back:[x,y] or ab, hipY, rot, pivot:[x,y], stow, wsw, hideW, cape:{cs,lift}, carry}`.
  - `hand` works like the forge's `hov`.
  - `stow` draws the weapon at `STOW[w]` as the camp pose does, and frees the hand.
  - `wsw` runs the existing draw sweep in either direction.
  - `hideW` draws no weapon in hand; the storm draws it planted with `weapon2`.
  - `rot` and `pivot` turn the whole figure about a hero-local point (the storm flag).
  - `cape` overrides the speed-driven `cs` and `lift`, for wind.
  - `carry` is `'torch'`, `'lantern'` or `'potion'`, drawn in the back hand. A usable shield is slung on the back while `carry` or `stow` is set.
  - Also needed: `o.f=-1` mid-scene (already there), and the snow hat attached to the head top.
- **N2. Silhouette and rim:** `jnHero` in one flat colour (`o.sil`), and the same for any picture: the lightning negative, contre-jour, the cave shadow, the boss silhouette from `eSprite`.
  - A rim or outline glow in a colour (`o.rim`), built like `eOutline` from an off-screen copy of the figure.
  - The afterimage in scene 3 is this silhouette, kept for 0.4 s.
- **N3. Effects inside journeys:** `jnDraw` should step and draw `fx`, `bursts`, `streaks` and `rings` in screen units, so `spark`, `debris`, `impact`, `streak` and `ring` work.
  - Note that `fxStep` returns early on `mode`, `menuOpen` and `hst`.
  - Clear them when the journey ends, so nothing leaks into the island.
  - Plus a per-journey camera: `s.z` about `(s.fx,s.fy)`, a pan, and `s.shk` (decaying 10 per second), applied around `d.draw` only, never to the card, the fades or "Enter skips".
- **N4. Card timing:** `s.cardAt` (scene 8 uses 3.0). The card then shows from `cardAt` to dur - 0.6.
- **N5. A darkness overlay with lit holes:** `jnDark(s, alpha, holes)`, with holes as `[x,y,r]`. It uses one cached soft-hole picture, cut out with `destination-out` on a cached screen-sized dark layer (scene 4).
- **N6. Shared drawings to factor out or add.** Cache whatever is static with `jnLayer`.
  - The rest stop's wagon, merchant and campfire, factored out of `runProps` into a function that draws at any x and y.
  - The ferryman as `human()` with the merchant's style, and the pole drawn over it.
  - New simple shapes: the eagle, a piton with rope, the snow-laden pine bough, the cairn, the gondola, the basalt columns, the iron gate, the wisps, the lantern, the torch, the potion bottle, and the six challenges.
  - The challenges reuse the existing drawings where they can: the warlord's axe from his weapon drawing, the archmage's crystal and the necromancer's skull from `miniExtra`, the duelist's ribbon and the champion's flames.
- **N7. Mini boss stand-in:** `eSprite` with a stand-in object `{t, s:'idle', f, a, ph:1, mini:1, hf:0, af:0}`, so `drawE`'s `cam` culling is skipped. It is drawn with `drawImage` at any x, y and scale, plus `eOutline(sp, col)` for the rim.
- **N8. `dBat`** drawn upside-down (rotated π) while hanging, and flying (scene 4).
- **N9. Picks:** the weights in 0.8, the rule that only journey 9 serves rest stops, and that `jnLast` already prevents the same journey twice in a row.
- **N10. Theme fallbacks** as listed in 0.8, the dusk grade for scene 9, and the per-theme lava colours for scene 6.

---

## 12. Sound cues (each fires once per event)

**1. The Last Handhold**
- `jn_climb_stow`: the weapon slid onto the back, with a strap tug.
- `jn_climb_grab`: two hands slapping rock, and a grunt.
- `jn_climb_hold`: a short grip on stone, at two alternating pitches.
- `jn_climb_clip`: a carabiner click as a piton passes.
- `jn_climb_crumble`: a hold cracking off.
- `jn_climb_pebbles`: pebbles pattering down the face, fading over 1 s.
- `jn_eagle_cry`: a far eagle's screech.
- `jn_eagle_whoosh`: big wings passing close.
- `jn_climb_slip`: a glove scraping bare stone.
- `jn_climb_bite`: steel biting into turf and rock.
- `jn_climb_bow_hook`: a wooden "thock" on stone.
- `jn_climb_slap`: a palm landing on grass.
- `jn_climb_piton_pop`: a bright ping, then the rope slithering away down.
- `jn_climb_top`: a big exhale as the wind opens up.

**2. Snow Hat**
- `jn_snow_step`: a deep snow crunch.
- `jn_snow_flump`: a heavy soft dump of snow.
- `jn_snow_sigh`: a muffled "pff".
- `jn_snow_shake`: a "brrr" and a flick of spray.
- `jn_snow_gust`: a roaring hiss rising over 1.4 s.

**3. The Anchor**
- `jn_storm_rain`: a long rain bed.
- `jn_storm_step`: a wet footstep.
- `jn_storm_thunder_far`: a distant rolling rumble.
- `jn_storm_splash`: a puddle splash.
- `jn_storm_gust_rise`: wind rising to a shriek.
- `jn_storm_plant`: a weapon driven into mud (a squelching thunk).
- `jn_storm_bow_hum`: a taut string thrumming.
- `jn_storm_gust`: a sustained howl.
- `jn_storm_crack`: an instant, very loud thunder crack.
- `jn_storm_land`: a splash and a grunt.
- `jn_storm_pull`: a sucking squelch.

**4. The Waking Cavern**
- `jn_cave_torch`: a torch crackle bed.
- `jn_cave_drip`: a water plink with echo.
- `jn_cave_step`: an echoing step on stone.
- `jn_cave_wake_crystal`: a rising glassy arpeggio.
- `jn_cave_wake_lava`: a deep crackle and hiss.
- `jn_cave_wake_rune`: a rising choir hum.
- `jn_cave_wake_glow`: a soft shimmer.
- `jn_cave_bats`: squeaks and a flurry of wings.
- `jn_cave_exit`: the air opening out, with a far wind.

**5. Grandmother's Footsteps**
- `jn_grave_wind`: a low moaning wind bed.
- `jn_grave_step`: soft gravel.
- `jn_grave_wisp`: a tiny bell.
- `jn_grave_freeze`: the wind cuts off, then one small "tink".
- `jn_grave_gate_creak`: a long rusty creak.
- `jn_grave_wisps_rush`: a whoosh threaded with bells.
- `jn_grave_gate_clank`: an iron gate shutting.

**6. The Sinking Steps**
- `jn_lava_bed`: bubbling and a deep rumble.
- `jn_lava_hop`: a stone tap.
- `jn_lava_sink`: stone grinding into a hiss.
- `jn_lava_lurch`: a bubble burst and a lurch.
- `jn_lava_spurt`: a lava geyser gush.
- `jn_lava_land_heavy`: a heavy stone thud.
- `jn_lava_pat`: two pats and a sizzle.

**7. The Cloud Gondolier**
- `jn_ferry_wind`: a high soft wind bed.
- `jn_ferry_pole`: a muffled "fwoomp" in cloud.
- `jn_ferry_birds`: distant chirps.
- `jn_ferry_wake`: a soft whoosh.
- `jn_ferry_bell`: a small prow bell.
- `jn_ferry_island`: a deep rising "whoom".
- `jn_ferry_bump`: a hollow wooden thunk.
- `jn_ferry_land`: boots landing on grass.

**8. The Gauntlet**
- `jn_gate_wind`: a cold wind bed.
- `jn_gate_drum`: one low drum beat.
- `jn_gate_banner`: cloth snapping taut.
- `jn_gate_axe`: a spinning whirr, then a heavy thunk.
- `jn_gate_crystal`: a crystal shriek and a chime.
- `jn_gate_boulder`: a rolling rumble that stops.
- `jn_gate_skull`: two bone bounces and a jaw clack.
- `jn_gate_glove`: a soft slap and one violin pluck.
- `jn_gate_brand`: a flaming whoosh and a stab.
- `jn_gate_ready`: a bright metal ring.
- `jn_gate_eyes`: a low swell.
- `jn_gate_name`: a deep gong.
- `jn_gate_portcullis`: chains and grinding iron.

**9. The Catch**
- `jn_rest_crickets`: an evening cricket bed.
- `jn_rest_step`: soft grass.
- `jn_rest_lantern`: a clink and a soft whump.
- `jn_rest_toss`: a whoosh going up.
- `jn_rest_glint`: a tiny chime.
- `jn_rest_catch`: glass caught in a glove.
- `jn_rest_pocket`: a clink in a pouch.
- `jn_rest_stow`: a blade sliding home.
- `jn_rest_sigh`: a contented exhale.

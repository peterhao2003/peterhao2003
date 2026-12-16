# Nine more journeys: game-feel storyboards

Designer: game feel. Read from base.html 1.4.1: drawP, swingPose and SWG, STOW, upCut/startCut/endCut, drawE, eSprite/eOutline, ES, MB, EN, MNM, MTH,
drawB (head), TH, AMB/drawAmb, buildBg/clouds/isles/ruins, brazier, runProps (wagon, merchant and fire), darkHole, the attack visuals
(blast, drawBlasts, drawBursts, streak, impact, ring, spark, debris) and the drawing helpers (halo, pillar, star4, crescent, archPath, rr, lg, radg, mix, hexA).
No game code here. Every number below is a starting value to tune on film.

---

## 0. Conventions used by all nine scenes

### 0.1 Time, length, feel budget
- Every journey is **4.9 to 5.6 s** (limit 7). By about 1.5 s the scene's memorable image is on screen, because many players press Enter after that.
  The fiftieth viewing has to stay short.
- **Scene clock.** Each scene runs on its own clock `t`. A **hold** (the journey's hit-stop) freezes `t` and every scene particle for the stated
  time, and the hold is counted inside the scene's length. A **warp** runs `t` at a fraction of real time (the lava leap only).
- **Budget per journey.** A journey is not a fight, so it keeps to the low end of the game's own range (combat: shake 4 to 18, `hst` .03 to .2,
  `flash` .1 to .18). Each journey has **one accent**: shake at most 8, `flash` at most .15, a hold of .06 to .1 s. Everything else is
  ambient: shake 2 to 4 and no flash.
- **Fades.** Each scene fades in from black over 0.2 s and fades out over its last 0.3 to 0.35 s, using `fade` as startCut does. The
  island's normal arrival then fades back in.

### 0.2 Space and the hero's body (hero-local units, facing right, origin at the feet, y negative is up)
- Screen 800 x 450. The ground line is G=370 unless a scene says otherwise. The hero is about 65 units tall with the plume.
- **Front (weapon) shoulder** (3.9, -38.6). **Back shoulder** (-3.9, -38.9). **Hips** (1.3, -23) and (-1.5, -23). **Head centre** (0.9, -49.6).
- **Arm reach** is 16.6 from the shoulder (two 8.3 segments). Every hand target below has been checked against this limit.
- **Legs.** Thigh 11 and shin 14. `tf`/`kf` are the front thigh and knee, `tb`/`kb` the back ones. A thigh angle of 0 hangs straight down,
  a negative angle swings it forward, and a positive knee angle folds the shin back.
- **lean** is the body tilt (`P.ln`). Positive leans toward the facing direction.
- **Weapon `ang`.** 0 points straight ahead, -1.57 straight up, and the game's resting value is -0.3.
- **Direction.** Every journey travels **left to right with P.f = 1**, and wind and weather come **from the right**. The cape and plume only
  trail behind, and the game's rain and leaves already fall leftward.

### 0.3 Pose library
Beat sheets name these poses. **Tier A** works today from P state alone. **Tier B** needs the pose override listed in section 11.

**Tier A: free today**

| name | how |
|---|---|
| WALK(v) | P.on=1, P.mv=1, x += v·dt, P.wt += (v/12)·dt. This matches the game's ratio (170 u/s at 14/s). Stroll 90, walk 110, trudge 55 |
| RUN | v 300, P.wt += 14·dt (upCut's run) |
| HOP(a→b, h, d) | upCut's arc: x = lerp, y = lerp - h·4·u(1-u) (upCut uses 184·u(1-u)), P.on=0, P.vy = -200 then +200. On landing: P.lt=.1 and 6 puffs |
| FLIP | P.flip = .42 during a HOP: the game's own somersault |
| HALT | P.mv=0, P.lt=.08 (a short knee dip) |
| READY | P.wsw=.3: the weapon-draw sweep with its glint |
| KNEEL | the camp flint branch of drawP (lean .34, hand low and forward) |

Never use `P.dash` for a burst of speed: a vampire hero turns into bats while dashing.

**Tier B: needs the override `J`**

| name | front hand | back hand | legs | lean | weapon | other |
|---|---|---|---|---|---|---|
| CLIMB_A | (8.5,-53) | (9,-40) | tf -1.0 kf 1.7, tb .1 kb .25 | +.06 | stowed | P.on=0, P.vy=0, so hipY=0 and legs hang from the hips |
| CLIMB_B | (9.5,-40) | (5,-52) | tf .05 kf .2, tb -.9 kb 1.6 | +.06 | stowed | as CLIMB_A |
| HANG | (8,-55) | (5,-52) | tf .2 kf .4, tb -.1 kb .5 | +.1 | stowed | both hands on the lip |
| MANTLE | (8,-24) pressing down | (6,-26) | tf -1.3 kf 2.0, tb .3 kb .6 | +.25 | stowed | |
| BRACE | weapon planted, ang 1.2, off 8 | (7,-50): forearm across the brow | tf -.5 kf .4, tb .6 kb .2 | +.3 | in hand | cape wind 1 |
| STORMWALK | weapon low, ang .35 | (7,-50) | WALK | +.26 | in hand | cape wind .8 |
| TORCH | (11,-46): the torch stick points up-forward at -1.25 | swings with WALK | WALK | +.04 | stowed | prop 'torch' |
| LANTERN | (13,-32): the arm held out low | swings with WALK | WALK | 0 | stowed | prop 'lantern' |
| PROW | (8,-27), ang .6 resting on the knee | (-6,-26), on the hip | tf -.9 kf .9 (foot on the rail), tb .15 kb .1 | +.12 | in hand | cape wind 1 |
| CLUTCH | weapon ang -.3 | (-2,-54) on the stay | tf -.4 kf .7, tb .4 kb .7 | -.05 | in hand | |
| WAVE | normal | (-2,-54), x ±3 at 6 Hz | WALK | — | — | |

**Weapon rules for tier B.** The bow ignores `ang` (drawP holds it at (11.5,-36)), so poses that place the weapon keep the bow where it is and only
move the back arm. The spear is about 100 long, so a pose that plants or rests the weapon uses **ang -1.35 (held upright, like a standard)
for the spear** (w=1). Daggers, sword, axe and rapier use the angles in the table.

### 0.4 Theme colours with fallbacks
The eight free themes have no `glow`, storm's `orb` is null, and the six mini themes have no `hill`, `leaf` or `trunk`. Use:

- `GLOW = th.glow || th.orb || '#ffd27a'`
- `HILL = th.hill || th.mt`
- `LEAF = th.leaf || [th.gr[0], th.gr[1], th.gr[2]]`
- `SUN = th.orb` (none for storm)

A journey is always drawn **in the destination's theme**: `th` is set before the scene starts. Backdrops reuse the theme's own cached `BGC.far`
strip (the sky gradient, sun or moon, stars and two ridges), plus `clouds()` and `isles()` wherever the sky is open.

### 0.5 Which journey plays (the first match wins)

| # | test on the island being reached | journey |
|---|---|---|
| 1 | `CUR.goal==='boss'` | the grand road to the castle (being built) |
| 2 | `CUR.goal==='rest'` | **9 Rest stop** |
| 3 | `CUR.goal==='mini'` and (`wv` even, or `CUR.mini==='champion'`) | **8 Gate of the mini boss** |
| 4 | `CUR.goal==='mini'` (the other half) | by theme: volcano → **6 Lava** if `wv%4<2`, otherwise **4 Tunnel** (lava cracks); quarry or arcane → **4 Tunnel**; grave → **5 Graveyard**; moon → **7 Sky ferry** (night sky, big moon) |
| 5 | `CUR.goal==='climb'` or `CUR.tall` | **1 Mountain climb** |
| 6 | theme snow | **2 Snow pass** |
| 7 | theme storm, or `heavyWx()` true for the new island | **3 Storm crossing** |
| 8 | theme night; dusk with odd `wv` | **5 Graveyard** |
| 9 | theme highsky or sunset with odd `wv` | **7 Sky ferry** |
| 10 | anything else (meadow, autumn, other turns) | the rope bridge or forest trail being built |

If the scene system keeps a per-save "has met this mini boss" flag, rule 3 should read "the first meeting in this save" instead of the `wv` parity.
The point of the rule is that the player reads the boss's name and arena on the way in.

### 0.6 Shared end state (and skip)
At the scene's natural end, on **Enter**, or at once when **noScene()** is true:
- The scene's particles are cleared (scene lists, plus anything it pushed into fx, rings, bursts and streaks). `shake=0`, `flash=0`, holds and
  warps reset, pose override `J=null`, the weapon back in hand.
- The game then runs the arrival it already has: `P.x=70` (80 in the castle), `P.y=G`, `P.vy=0`, `P.on=true`, `P.mv=false`, `P.hurt=0`, `P.wsw=.3`,
  `arrived()` and the arrival `say(...)` line.
- **The hero's state is cleared at the start, as startCut does** (`act`, `sk0`, `hk`, `blk`, `dash`, `stun`, `hurt`). The scene runs with
  `cut` (or its own flag that drawP also checks) set, so drawP does not blink the hero as if hurt.
- **Sound** is fire-and-forget: `sfx('name')` once per event, never per frame. Bed sounds are one-shots of about 5 s, so a skip simply lets them
  tail off.
- **Prefix.** Every sound name starts with **jny_**, and every new top-level name the coder adds starts with the feature prefix it is given.

---

## 1. Mountain climb (5.0 s)

**The single memorable image:** the hero hauls himself over a sunlit rock lip, his rope trailing down past glinting pitons, a moment after an eagle
has swept across just over his helmet.

**Suits:** islands with the `climb` goal and every `CUR.tall` island, in any of the eight free themes. It looks best in highsky, meadow, sunset,
autumn and snow. On snow the ledges get white caps (`th.gr[2]`), and the pitons stay grey everywhere.

**Set (built once, cached):**
- **Rock face.** A canvas 330 x 700 is filled with the game's `rockTex` in `th.dirt` colours. Its left edge is the climbing face at world x 470,
  with 6 small ledge lips (2 to 4 tall, `th.dirt[0]` lighter) and dark cracks. It occupies the right part of the screen, and the open sky is on
  the left.
- **Pitons.** Small grey triangles (`#98a0b2`) with a 3-radius ring, every 110 units down the face.
- **Top lip.** The face's top is a grass cap (`grassCap` style in `th.gr`) at world y 195.
- **Sky.** The theme's `BGC.far` strip is drawn 120 lower than usual, because we are above the ridges. `clouds()` drift *below* the hero
  (y + 200), and two `isles()` float far off.
- **Rope.** Draw it live each frame: a polyline from the hero's belt (P.x-3, P.y-25) through every piton below him and off the bottom of the
  screen, in `#c9a46b` with width 1.6 and a sag of 6 between pitons.

**Hero track:** P.x = 459 (the face minus 11), facing right. The feet start at world y 420. The hero rises 28 per climbing move; the slip loses 8,
which move 4 wins back with a 36 rise. He hangs at y 250 (the lip plus 55).

| t | hero | other bodies | camera | effects | sound |
|---|---|---|---|---|---|
| 0.00 | CLIMB_A, still | rope taut down to a piton 60 below | zoom 1.15 on the hero's chest (P.x, P.y-35), following y with a lag of 4/s | fade in 0.2 | jny_wind_high (a bed of about 5 s) |
| 0.25 | **move 1**: the back hand reaches up (CLIMB_A → CLIMB_B over .2 s, the hand on an ease-out arc). Then the grip, then the pull (rise 28 over .25 s, ease) | — | — | 2 dust motes (`th.dirt[0]`, size 2, nog) fall from the new hold | jny_grip at the grip |
| 0.70 | **move 2**: front hand up (→ CLIMB_A) | — | — | as move 1 | jny_grip (pitch 1.08) |
| 1.10 | move 3 (→ CLIMB_B). The head tips up: lean -.04 for .3 s, so he glances at the bird | the **eagle** enters at screen (-40, hero head -150) and glides down-right | — | the eagle's shadow (an ellipse 40x8, black .15) slides across the rock face | jny_eagle_cry at 1.15 |
| 1.45 | the eagle passes **30 above his helmet and 40 behind him**: lean +.15 (he presses into the rock) for .25 s, and the cape flutters (cape wind .6 for .3 s) | the eagle's lowest point, then 2 wing beats (flap ±.6 rad at 14/s) as it climbs away up-right | — | two white feather motes shed from the wing (size 2, they fall slowly) | jny_wing_whoosh |
| 1.65 | **slip (accent 1 of 2)**. Move 4's foothold breaks: the feet drop to tf .3 kf .1 / tb .2 kb .15 (dangling), and the body drops 8 in .07 s. The front hand holds, the back hand flails to (−2,−30) | — | **hold .06**, shake 4 | `debris(foot, th.dirt[0], 5)` and a puff of 4 dust fx (`rgba(120,100,80,.4)`, size 6, nog). The rope snaps straight to the last piton, with `star4` r 4 and a `halo` r 10 white on the piton | jny_slip, jny_rope_twang |
| 1.9 to 2.6 | recovery. The front foot kicks back onto the rock (tf -1.0 kf 1.7 in .12 s). Move 4 rises 36 over .3 s, then move 5 (.4 s) and move 6 (.4 s) come quicker: relief | the pebbles fall off the bottom of the screen | the zoom eases 1.15 → 1.05 | — | jny_pebble_tick at 2.0 and 2.35 (quieter: the stones falling away), jny_grip at each grip |
| 2.95 | **HANG**: both hands on the lip, legs a little bent | the sun (SUN, if there is one) shows above the lip | the focus pans up 60, and the zoom goes to 1.0 over .5 s: **the reveal** | the lip catches light: `halo(lipX, lip, 90, GLOW, .35)` | jny_grip (pitch .9, heavier) |
| 3.25 | **MANTLE** over .35 s: P.y 250 → 215 and P.x +10. The front knee comes up onto the lip, and the hands push down | — | — | 4 grass bits (`th.gr[1]`, size 2) kicked off the lip | jny_heave |
| 3.60 | stands up on top: P.y = 195, P.on=1, **P.lt = .12** (a deep landing dip). P.x is now 469 | — | **hold .08** on the foot plant, then a zoom punch 1.0 → 1.04 → 1.0 over .2 s | 6 landing puffs (`th.gr[1]`), and the rope coils at his feet (draw its end as 3 small loops) | jny_summit_step |
| 3.80 | HALT, then a breath: lean -.06 → 0 over .4 s while the cape lifts in the summit wind (cape wind .7) | — | — | far right on the next ridge, a **beacon** column of light (the beacon look from runProps: `pillar` 24 wide and 220 tall in GLOW, at .4), which foreshadows the island's goal | jny_summit_wind |
| 4.30 | WALK(110) to the right | — | the camera holds | — | jny_step_grass x2 |
| 4.70 | — | — | — | fade out over .3 s | — |
| **5.00** | end | | | | |

**End state:** shared (0.6). On a skip the hero simply appears at the arrival position.

**Needs from the scene system:** the tier-B poses CLIMB_A/B, HANG and MANTLE with the weapon stowed. A cape-wind parameter. A vertical camera
follow with zoom. An eagle drawing (body ellipse 9x4, head circle with a yellow beak triangle, two quadratic wing shapes, about 40 across, in
`#4a3424` with a white head). The rope polyline. A cached rock-face canvas.

---

## 2. Snow pass (5.2 s)

**The single memorable image:** a lone hero, knee-deep in snow, leaving a line of dark footprints across a white slope, breath puffing at every
step. Then a blizzard gust whites out the world and he drives his weapon into the snow and leans into it.

**Suits:** snow islands (Frostbite Fields, Silent Snow, Glacier Step). As a variant, moon (which also has snow drifting) can use it at night.

**Set:**
- The theme's `BGC.far` strip and its two `BGC.h0`/`h1` hill strips (snow hills already).
- A far row of pines (the `tree()` pine style with `th.pine`, cached into one strip).
- The ground: a slope rising gently left to right (G at x=0 is 372, at x=800 it is 352).
- **The snow band.** A foreground band of `th.gr[2]` (white) that covers the hero's boots: its top edge sits 9 above the feet, with a soft
  `th.gr[0]` shadow line. It is drawn *after* the hero, so he wades.
- **Footprints:** ovals 7x2.5 in `th.gr[0]` at .45, one at every foot plant (2 per stride), on top of the band. Each fades over 5 s.

| t | hero | other bodies | camera | effects | sound |
|---|---|---|---|---|---|
| 0.00 | WALK(55): a **trudge**. kf and kb x1.3 (high knees), lean +.18, and the body sinks 3 at each plant. Screen x stays about 300 | snowfall: the snow AMB at its normal rate | zoom 1.1 following x, with the background parallax moving | fade in .2 | jny_snow_bed |
| 0 to 2.0 | at every foot plant (about every .68 s) | — | — | a footprint; a **breath puff** every second plant: 4 fx at (P.x+9, P.y-50), white .5, size 4 to 6, vx +30..50, vy -10, life .6, nog | jny_snow_step on each plant; jny_breath with each puff |
| 1.40 | still trudging. **The image:** a line of 6 prints behind him | — | — | — | — |
| 2.00 | he lifts his head: lean drops to +.08 for .3 s (he hears it) | **the warning:** the scene's 60 flakes speed from vx -20 to -380 over .4 s, and the far hills fade toward white (a white rect over the hills, alpha 0 → .35) | — | — | jny_gust_rise (a rising howl, .4 s) |
| 2.40 | **GUST (the accent)**. Over .12 s: **BRACE**, with the weapon planted in front (spear upright per 0.3, bow stays and only the back arm shields). He slides back 8 over .2 s | — | **hold .06**, then shake 6 for .3 s | the **whiteout** overlay jumps to .55 for .15 s, then eases to .3. Snow spray from the feet: 8 white fx thrown left. **Streaks**: 30 horizontal lines (length 30 to 60, white .6, width 1.2) racing left at 600 u/s across the screen | jny_gust_hit |
| 2.4 to 3.6 | holds the brace. He trembles (x ±.6 at 30 Hz), with the cape and plume streaming left (cape wind 1) | — | — | the breath puffs now blow *backwards* (vx -200); the prints behind him are filled in (alpha .45 → .15) | jny_breath (strained, pitch .9) at 3.0 |
| 3.60 | the gust passes. Lean eases to .1, and he pulls the weapon out (ang 1.2 → -0.3 over .2 s) | the streaks thin to nothing over .4 s | — | the whiteout fades to 0 over .5 s; a puff of 6 white fx at the weapon's tip as it comes out | jny_gust_fade, jny_snow_pull |
| 4.00 | WALK(80): quicker, freed | the slope crests: the far ridge shows the destination's GLOW (or SUN), a warm dot above the hills | zoom eases to 1.0 | — | jny_snow_step on each plant |
| 4.85 | — | — | — | fade out .35 | — |
| **5.20** | end | | | | |

**End state:** shared.

**Needs:** the BRACE tier-B pose and a cape-wind parameter. Scene particle lists for 60 flakes, 30 streaks and the prints (no new fx sprites;
plain rects and ellipses). A foreground layer drawn after the hero (the snow band). A full-screen whiteout overlay.

---

## 3. Storm crossing (5.2 s)

**The single memorable image:** a lightning bolt turns the world black and white for a heartbeat. The hero, head down with his cape torn
sideways, a dead tree split by the bolt and the ridge are frozen as ink silhouettes against a white sky.

**Suits:** storm islands (Thunder Bridge, Rainy Reach, Tempest Shelf). As a variant, any island where `heavyWx()` is true for the new island
(lightning or wind hazard, a gust or bolt event).

**Set:**
- The theme's far strip under a darkening overlay (`rgba(10,14,24,.25)`).
- A bare ridge path at G=362.
- **One dead tree.** A trunk and 4 branch strokes in `th.trunk`, width 5 to 2, at screen x 560 (world: 260 ahead of the hero's start).
- **Rain.** The rain AMB at double rate (220 streaks), plus 12 splashes a second along the visible ground (2 tiny white fx, vy -60, life .2).

| t | hero | other bodies | camera | effects | sound |
|---|---|---|---|---|---|
| 0.00 | **STORMWALK** (WALK v=70, P.wt += 6·dt): head down into the wind, back forearm across the brow | — | zoom 1.12 following | fade in from black .2; a splash of 3 white fx at each foot plant | jny_rain_bed (about 5 s), jny_step_wet per plant |
| 0.90 | — | **distant lightning** behind the far ridge | — | a double flicker: a white overlay on the far strip only, .25 for .06 s, a gap of .05, then .12 for .05 s | — |
| 1.60 | — | — | — | — | jny_thunder_far (the delay sells the distance) |
| 2.10 | still walking. The tree is 120 ahead | — | — | the **pre-light**: a faint jagged line (white .25, width 1) flickers from the top of the screen to the tree, twice | jny_static_crackle |
| 2.25 | **BOLT (the accent, and the image)**. The hero freezes mid-stride | the bolt: an 8-segment jagged polyline from y 0 to the treetop (width 8 `#cfe4ff` glow under a width 3 white core) and `halo(tree, 70, '#ffffff')` | **hold .10**. During the hold, the **silhouette frame**: the sky is drawn flat `#f4f8ff`, and the foreground (ridge, tree and hero) is filled flat `#0a0c14` | — | jny_bolt_crack |
| 2.35 | after the hold: a flinch. Lean -.15 and a step back of 6 over .12 s; the cape whips (cape wind 1 for .4 s) | the tree is **split**: draw its top half rotated 25° away; fire at the crown (`halo` r 30 `#ffb050`, a 6-point flame like the brazier's) | **shake 8** decaying over .35 s | **flash .15**; `spark(treeTop, '#ffd27a', 10)`; smoke: 6 fx `rgba(40,40,50,.35)` size 10 to 16, rising slowly | jny_thunder_near at 2.40 |
| 2.8 to 3.9 | STORMWALK again, past the burning tree | the tree smoulders, and the rain hisses on the flame (no sound per frame) | — | — | jny_fire_hiss once at 3.0 |
| 3.90 | — | a **smaller second flash** far off (the player now expects one: reward it, but keep it small) | — | the far strip flickers .12 for .06 s | jny_thunder_far (pitch .85) at 4.3 |
| 4.20 | the path dips; he lifts his head (lean .26 → .12) | ahead under the clouds, the next island's edge (`isles()` shape, scale 2.5) | zoom → 1.0 | — | — |
| 4.85 | — | — | — | fade out .35 | — |
| **5.20** | end | | | | |

**End state:** shared.

**Needs:** STORMWALK. The **silhouette frame**: draw the foreground (ridge, tree, hero) into one offscreen canvas, fill it with ink using
`source-in` (the same trick as eOutline's mask), and blit it over a white sky. This happens only during the .1 s hold, so the cost stays low.
A jagged bolt polyline generator, seeded so the pre-light and the bolt match. Rain splashes in the scene's own list. The hold.

---

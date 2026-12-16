# Nine more journeys: the animator's storyboards

Count Carmine: The Velvet Duel, base 1.4.1. These are storyboards only; this file contains no game code.
These are the scenes that play between two islands. Each is a full-screen journey of 4 to 7 s, painted in the destination island's theme `TH[def.th]` and skippable with Enter.

---

## 0. Ground rules for all nine

### Coordinates
- **Screen:** 800 x 450, scene ground at y = 370 (the game's `G`) unless a beat says otherwise.
- **Hero-local space**, used by every pose below:
  - the origin is at the feet; +x is the way the hero faces; -y is up. This is the space `drawP` draws in after `translate(P.x,P.y); scale(P.f,1)`.
  - front (weapon-side) shoulder at (3.9, -38.6); back shoulder at (-3.9, -38.9).
  - upper arm and forearm are 8.3 each, so a hand can reach at most about 16.5 from its shoulder (`arm2` solves the elbow). Every hand target below has been checked against that reach.
  - hip at y about -23; thigh 11, shin 14; the head's centre is near (2, -52) and the mouth near (7, -49).
- **Leg angles** follow `leg(th,kn)`:
  - `tf`/`tb` are the front and back thigh. 0 is straight down, negative swings the knee forward, positive swings it back.
  - `kf`/`kb` are the knee bends. Positive folds the shin back.
- **Lean:** `P.ln`, in radians; positive tips the head forward. `drawP` eases toward it at rate 16/s, so lean changes are never instant.

### Walking without skating
The game's stride is `P.wt += 14*dt` at 300 px/s (see `upCut`). In a journey, advance `P.wt` at **14 x speed / 300** rad/s so the feet match the ground:

| Speed | P.wt rate | One full stride |
|---|---|---|
| 70 px/s (snow trudge) | 3.3/s | 1.9 s |
| 100 px/s (walk) | 4.7/s | 1.35 s |
| 120 px/s (brisk walk) | 5.6/s | 1.12 s |

### The hero's state during a scene
- **Weapon stowed, hands free.** During a journey the weapon in hand rides where `STOW[P.w]` puts it, as camp already does (`if(cp>=0&&!STOW[w].hip)stowW(w,STOW[w])`). Hands hold tools (torch, lantern, piton) the way the forge and camp hold `ftool`. The weapon is drawn once only, in the mini boss gate, with the existing `P.wsw = .3` draw sweep.
- **Never set `P.dash`**: a vampire would turn into bats.
- Set `P.hurt = 0` (otherwise the hero blinks).
- Do not describe colours or gear: race (sylph wings, wolfkin tail), armour and weapon all vary, and `drawP` already handles them.

### Effects, cheaply
- Use the game's own effects:
  - `spark`, `debris`, `ring`, `impact`, `streak`, `blast`, `halo`, `pillar`;
  - `darkHole(x,y)` for every torch or lantern light (it is cached);
  - `dBat` for bats; `cloud(x,y,s,col,sh)` for cloud and fog banks; `archPath` for tombstones and arches; `brazier(x)` for braziers; `spaced()` for spaced capitals.
- Weather comes from the `AMB` sets (`snow`, `rain`, `embers`, `runes`, `dust`, `fireflies`). A gust is just a temporary change to every particle's `vx`.
- Static scenery (cliff faces, tombstone rows, the wagon, column tops) is drawn once into an `mkCv` canvas and `blit`ted each frame.
- Keep pushes to `fx` under 40 per beat; the game stops adding at 700.

### Colours
Every colour comes from the destination theme:
- `th.sky`, `th.mt`, `th.gr`, `th.dirt`, `th.leaf`, `th.glow`, `th.orb`, `th.cl`;
- the flags `th.crys`, `th.rune`, `th.moon`, `th.stars`, `th.pine`, `th.ar`;
- for mini bosses, `MB[t].col`.

Fixed colours are allowed only where the game already fixes them (fire `#ff8a3a` / `#fff3c0`, as in `runProps`).

### Camera
- Zoom 1.0 is the game's normal scale. The scene scales around a named focus point; zoom changes always ease (`ease`) and never cut.
- Shake uses the game's `shake` value: 2 is a nudge, 4 a heavy landing, 6 is the most any journey uses.

### Skipping and state
- Enter, or `noScene()`, can end a scene on any frame.
- So **no beat changes game state**: no heal, no trade, no SP, no save.
- Every scene ends in a fade to black (`fade` from 0 to 1, about 0.4 s) and then hands over to the island's normal `startCut('arrive')`, which starts at `fade = 1`.
- Particles a scene pushes into `fx` / `bursts` / `streaks` / `rings` / `blasts` are cleared by `setupStage` → `clearAll()`.

### Sound
- Every cue starts with `jrn_` and fires once per event, never per frame.
- Loops (wind, rain, lava, fire) start at a beat and are named `_loop`. The sound team fades each loop out at the scene's end.

### Which journey plays where
Checked against `mkDef`:
- `climb` is a goal on any free theme from isle 4.
- `rest` can be any free theme.
- volcano, arcane, quarry, grave, moon and crimson only ever host mini bosses (`MTH`).

Pick in this order; the first match wins:

| Destination | Journey |
|---|---|
| `goal==='boss'` | the grand road (being built now) |
| `goal==='mini'`, `th` volcano | 6 Lava Crossing + the gate coda (Warlord). In endless mode, every second volcano visit plays 4 Cave in its lava-crack dress instead. |
| `goal==='mini'`, `th` quarry or arcane | 4 Torch-lit Tunnel + the gate coda (Golem, Archmage) |
| `goal==='mini'`, `th` grave | 5 Graveyard Path + the gate coda (Necromancer) |
| `goal==='mini'`, `th` moon or crimson | 8 The Gate, full version (Duelist, Champion) |
| `goal==='rest'` | 9 Down to the Rest Stop |
| `goal==='climb'` | 1 Mountain Climb |
| `th` snow | 2 Snow Pass |
| `th` storm | 3 Storm Crossing |
| `th` night or dusk | 5 Graveyard Path (no coda), alternating with the forest trail |
| `th` highsky | 7 Sky Ferry, alternating with the rope bridge |
| `th` meadow or sunset | 7 Sky Ferry, alternating with the forest trail |
| `th` autumn | the forest trail |

The **gate coda** is the last 1.4 s of scenes 4, 5 and 6 when they lead to a mini boss. It is defined once, in scene 8.

---

## 1. The Mountain Climb (7.0 s)

**Memorable image:** the hero hangs from one hand on a sheer rock face, legs swinging free, while a shower of pebbles falls past into the drop below and an eagle cuts across behind him.

**Suits:** every island with `goal==='climb'` (any free theme; the rock comes from `th.mt` / `th.dirt`, the summit lip from `th.gr`), and highsky as a second choice.

**Set:**
- A vertical cliff face fills the right half of the screen. Its left edge is the wall line at screen x = 430: rough `rockTex`-style blocks in `th.mt[1]`, darkened by `th.dirt[1]` in the cracks. It is drawn once, 1400 px tall, into an `mkCv` canvas and scrolled.
- Holds are small lighter ledges every 18 px of height, alternating left and right of the hero's reach.
- Far below, a valley in `th.hill` / `th.mt` haze, drawn once.
- A rope hangs from the hero's belt (hero-local (0, -24)) down to the last piton. It is drawn as a quadratic curve that sags 12 px when slack and goes straight when taut.
- Three pitons are already in the wall below the start, each a small grey wedge with a ring.

**Pose book (hero facing right, wall to the right):**

| Pose | Front hand | Back hand | Legs | Lean | Hang (hipY=0) |
|---|---|---|---|---|---|
| CL_REACH_F | (8, -54) | (7, -33) | tf -1.1, kf 1.7 (front foot high on a hold); tb 0.1, kb 0.35 | 0.08 | yes |
| CL_REACH_B | (8, -34) | (4, -53) | tb -1.0, kb 1.6; tf 0.1, kf 0.35 | 0.08 | yes |
| CL_PULL | (7, -44) | (5, -44) | both thighs -0.5, knees 0.9 | 0.12 | yes |
| CL_HANG1 | (6, -55), gripping | free, swung down and back: `ab = 0.9` | dangling: tf 0.15, kf 0.25, tb 0.35, kb 0.15 | -0.1, then a pendulum of ±0.08 rad at 1.6 Hz | yes |
| CL_MANTLE | (11, -40), on the lip | (9, -41), on the lip | front knee up onto the lip (tf -1.6, kf 2.2); back leg trailing (tb 0.5, kb 0.4) | 0.55 | — |

### Beats

**0.00 Walk to the wall**
- **Hero:** starts at screen x 314, ground y 370, facing right. Walks at 120 px/s (`P.mv`, P.wt rate 5.6/s) for 96 px to x 410, 10 px from the wall line, and stops at 0.80. In the last 0.3 s of the walk he leans back to -0.14, looking up the face.
- **Other:** none.
- **Camera:** zoom 1.0, framing the wall base with the hero at screen y 370.
- **Effects:** the theme's `AMB` set, at half density.
- **Sound:** `jrn_climb_wind_loop` starts.
- **End:** standing at the wall base, looking up.

**0.80 Anticipation: crouch**
- **Hero:** crouches over 0.25 s (tf -0.55, kf 1.1, tb 0.3, kb 0.9). Both arms swing down and back: front hand to (-2, -26), back arm `ab = 0.6`.
- **Other:** none.
- **Camera:** holds.
- **Effects:** none.
- **Sound:** none.
- **End:** coiled.

**1.05 The jump and the first grab**
- **Hero:** springs 30 px straight up in 0.2 s (`eOut`). The front hand slaps to (8, -54) on the first hold; he settles into CL_REACH_F, hanging.
- **Other:** none.
- **Camera:** starts tracking up. It keeps the hero's hip at screen y 280 and follows with a lag of 0.25 s.
- **Effects:** a puff of 5 `debris` in `th.dirt[0]` at the hand.
- **Sound:** `jrn_climb_grab`.
- **End:** hanging on the wall.

**1.25 Climb cycle, two pulls**
Each pull lasts 0.5 s:
- **Reach (0.15 s):** the lower hand lets go and travels up 18 px to the next hold (`ease`).
- **Pull (0.25 s):** the body rises 18 px (`eOut`). The lower foot pushes (its thigh goes from -1.1 to -0.2, its knee from 1.7 to 0.3). The other foot lifts to the next hold.
- **Settle (0.1 s):** a 1 px dip and recovery.

Hands alternate: CL_REACH_B, then CL_REACH_F. The pulls start at 1.25 and 1.75. On each grab the cape tail lags 0.1 s behind the body.
- **Other:** none.
- **Camera:** tracking.
- **Effects:** one pebble `debris` per grab, 1 particle.
- **Sound:** `jrn_climb_grab` on each grab, `jrn_climb_grunt` on the second pull only.
- **End:** 36 px higher than at the first grab.

**2.25 The piton**
- **Hero:**
  - 0.1 s: holds CL_REACH_F with the back hand on a low hold. The front hand comes down to the belt at (2, -24).
  - 0.2 s: brings up a piton and sets it at (9, -40).
  - Two taps with the heel of the hand (the hand pulls back 4 px and strikes in 0.12 s each), at 2.55 and 2.70.
  - The rope clips in at 2.80: its curve now runs from the belt to the new piton.
- **Other:** none.
- **Camera:** holds height; a micro push-in to zoom 1.05 centred on the hand.
- **Effects:** each tap fires `spark(x,y,'#e8ecf4',4)` and a tiny `impact(...,'#ffffff',false,0,0.5)`.
- **Sound:** `jrn_piton_tink` ×2, then `jrn_rope_clip`.
- **End:** tied in.

**2.85 The slip** (the strike)
- **Hero:**
  - 2.85 to 3.00, anticipation: the back foot's hold cracks. A small dark crack line grows under the boot, and the boot sinks 2 px.
  - 3.00, the strike: the hold breaks away. Both feet kick free and the body drops 7 px in 0.08 s. The back hand is torn off its hold. The hero is now in CL_HANG1, hanging from the front hand.
  - The free arm windmills once, a full turn of `ab` in 0.3 s, then hangs.
  - The rope goes from slack to taut, a straight line.
- **Other:** the broken hold falls as 6 grey pebbles plus one fist-sized rock, `rockCv` small. They bounce off the wall once at 3.20, outward with vx 40 to 90, then fall out of the frame, shrinking from scale 1 to 0.6 to sell the depth.
- **Camera:** `shake = 3` at 3.00. Then a 0.3 s **hold** with no tracking, so the drop reads.
- **Effects:** `debris` 8 in `th.dirt[0]` at the hold. The pebbles are a scene-owned list (they leave the screen, so they cost little).
- **Sound:** `jrn_rock_crack` at 2.85, `jrn_climb_slip` at 3.00, `jrn_rope_twang` at 3.02, `jrn_pebbles_skitter` at 3.05 (long, fading).
- **End:** hanging by one hand, swaying.

**3.20 Hold: the memorable image, with the eagle**
- **Hero:** holds CL_HANG1. The pendulum sways ±0.08 rad, decaying, until 3.80.
- **Other:** at 3.25 the eagle enters from screen right at y 200 and crosses to the left at 650 px/s, behind the hero (between the valley and the wall layer).
  - Two dark wing shapes in `th.dirt[1]`, built like `dBat`'s wing path but scaled 2.2 with no membrane lines. A pale head dot, `#f4efe6`.
  - Wings beat twice, then glide.
  - Its shadow is a soft dark ellipse that slides across the rock at y +40.
- **Camera:** still holding.
- **Effects:** none extra.
- **Sound:** `jrn_eagle_cry` at 3.30.
- **End:** the eagle leaves the frame at about 3.95.

**3.80 Recover**
- **Hero:** the back hand swings up and grabs (5, -44). He kicks the feet back onto holds (0.15 s), into CL_PULL, then resumes the cycle at a faster tempo of 0.42 s per pull: pulls at 3.95 and 4.37, then the reach for the lip at 4.79.
- **Other:** none.
- **Camera:** tracking again, with the lag down to 0.15 s (urgency).
- **Effects:** a pebble per grab.
- **Sound:** `jrn_climb_grab` ×2, then `jrn_climb_grunt`.
- **End:** the lip, a `th.gr` grass cap drawn like `grassCap`, has scrolled into view 30 px above the hands.

**4.80 The pull over the top**
- **Hero:**
  - 4.80: both hands slap onto the lip, into CL_MANTLE.
  - 4.80 to 5.15: the body rises 40 px with `eOut` while the lean goes to 0.55; the front knee comes up onto the lip.
  - 5.15 to 5.45: he rolls forward onto the summit. Hips come over the edge and both feet plant on the grass (standing legs, lean easing to 0.1).
  - 5.45: stands upright at screen x 470 on the summit, lean 0.
- **Other:** none.
- **Camera:** at 4.80 tracking stops and the summit settles at screen y 330. Zoom eases from 1.05 to 0.9 over 4.80 to 5.60, revealing sky and distance.
- **Effects:**
  - grass tufts: 6 `debris` in `th.gr[1]` at the hands at 4.80;
  - a soft `halo` of `th.orb` (or `#fff6b0` when `th.orb` is null) behind the hero, radius 160, alpha rising from 0 to 0.35.
- **Sound:** `jrn_climb_mantle` at 4.80, `jrn_boots_grass` at 5.45.
- **End:** standing on the summit.

**5.45 Follow-through, the vista**
- **Hero:** the stance widens slightly (`st` = 0.4). The front hand rests at the belt (2, -26). The back hand hangs. The cape, at extra spread, flutters in the summit wind.
- **Other:** the destination island's beacon or skyline in `th.mt[0]` haze. The valley is now far below.
- **Camera:** holds at zoom 0.9.
- **Effects:** `AMB` at full density.
- **Sound:** `jrn_summit_sting`, a short rising phrase.
- **End:** the vista.

**6.60 Fade out**
- **Hero:** holds.
- **Other:** none.
- **Camera:** holds.
- **Effects:** `fade` goes from 0 to 1 over 0.4 s.
- **Sound:** the wind loop fades.
- **End:** 7.00, black, hand-off.

**Scene needs:**
- the hero pose override, with hang mode (no `hipY` foot planting);
- a scrolling cached cliff;
- a rope curve from the belt to an anchor;
- a scene-owned falling pebble list;
- a small eagle drawing;
- camera y tracking with lag;
- camera zoom around a point.

---

## 2. The Snow Pass (6.0 s)

**Memorable image:** a small dark figure braced at a hard lean into a white wall of blizzard, cape cracking straight back, while the line of footprints behind him fills with snow.

**Suits:** `th.snow`. Also the moon theme's look (it shares the `snow` `AMB`), but moon islands are minis and play scene 8.

**Set:**
- A wide pass between two snow ridges, built from `ridgeU` strips in `th.mt` / `th.hill`, with pines (`th.pine`) in silhouette on the far slope.
- The ground is a snow bank whose top is at y 370. The bank is drawn **after** the hero, from y 360 down, so his boots and shins are buried 10 px (deep snow).
- The bank's top edge has a soft wavy line, `th.gr[2]`.

**Poses:**
- **SN_TRUDGE:** the walk cycle at 70 px/s (P.wt 3.3/s); lean 0.22.
  - Back hand up shielding the face: (5, -50).
  - Front hand holds the cape edge closed: (6, -30).
  - Each step: the knee lifts higher than a normal walk (add `-0.25` to the swinging thigh while its foot is off the ground) to step out of the snow.
- **SN_BRACE:** crouched (tf -0.55, kf 1.1, tb 0.45, kb 0.9); lean 0.38; front hand (9, -48), back hand (6, -50). Both forearms are in front of the face.

### Beats

**0.00 The trudge**
- **Hero:** enters at screen x 120 and trudges right in SN_TRUDGE.
  - **Footprints:** at every foot plant (each time `sin(P.wt)` changes sign), one 6x2 ellipse in `th.dirt[1]` at alpha 0.35 is laid at that foot's x, y 368. Each fades over 2.5 s.
  - **Breath:** at every second foot plant, 3 white puffs (`fx`, `#ffffff`, `s` 3 to 5, vx +25, vy -10, `l` 0.7, no glow) leave the mouth at (7, -49).
- **Other:** none.
- **Camera:** zoom 1.0. It follows the hero, keeping him at screen x 300.
- **Effects:** the `snow` `AMB` set.
- **Sound:** `jrn_snow_wind_loop` (soft); `jrn_snow_step` at each foot plant (it is per event, about 1 per second).
- **End:** about 140 px walked.

**2.00 Anticipation of the gust**
- **Hero:** keeps trudging until 2.40, then stops. His head comes up: lean from 0.22 to 0.05, looking right.
- **Other:** at screen right, a whiteout wall appears: a vertical band 300 px wide, a gradient from `th.sky[2]` at alpha 0 to 0.8, moving left at 260 px/s. Snow particles slow to vx 0 for 0.3 s (the calm before).
- **Camera:** stops following at 2.40.
- **Effects:** none.
- **Sound:** `jrn_wind_rise` (a howl that builds over 0.6 s).
- **End:** the hero is still and the band is 200 px away.

**2.60 The gust hits** (the strike)
- **Hero:**
  - 2.60: snaps into SN_BRACE in 0.1 s. He is pushed back 6 px (lean overshoots to 0.45, then settles to 0.38 by 2.80).
  - The cape is at full spread, tail straight back (cape spread override 1). It shivers ±2 px at 14 Hz.
- **Other:** the band sweeps over the hero.
- **Camera:** `shake = 2`, renewed every 0.25 s until 3.60.
- **Effects:**
  - every snow particle's vx goes to -520, drawn as streaks (the `rain` `AMB` streak style, in white);
  - a full-screen white veil of `th.sky[2]` at alpha 0.55;
  - 12 extra wind streaks (`streak`, `#ffffff`, w 2, `l` 0.25), launched 4 at a time at 2.60, 2.85 and 3.10.
- **Sound:** `jrn_blizzard_gust` (a big whoosh).
- **End:** braced in the whiteout.

**2.80 Hold: the memorable image**
- **Hero:** frozen in SN_BRACE. Only the cape and the snow move.
- **Other:** the footprints behind fade 3 times faster than normal, so they fill with snow.
- **Camera:** shaking as above.
- **Effects:** as above.
- **Sound:** none new.
- **End:** at 3.60 the veil starts to clear.

**3.60 The gust passes**
- **Hero:** stays braced until 3.80. The veil fades from 0.55 to 0 over 3.60 to 4.10, and the snow vx eases back to the `AMB` range.
  - 3.80 to 4.10: he straightens: lean from 0.38 to 0.2, legs to standing.
  - Big breath: 6 puffs at 3.90.
  - The back hand brushes snow off the shoulder: hand from (5, -50) to (2, -38) and back in 0.3 s, shedding 4 white `debris`.
- **Other:** none.
- **Camera:** shake ends; it resumes following.
- **Effects:** the breath puffs and the debris.
- **Sound:** `jrn_breath_out` at 3.90.
- **End:** standing.

**4.10 Push on, reveal**
- **Hero:** SN_TRUDGE at 90 px/s (P.wt 4.2/s); a determined walk.
- **Other:** the far end of the pass opens. The destination's pines and a warm `th.orb` glint (a window light, a 6 px `halo`) appear at the horizon.
- **Camera:** eases its zoom to 0.95.
- **Effects:** `snow` `AMB`.
- **Sound:** `jrn_snow_step` per plant.
- **End:** walking toward the light.

**5.60 Fade out**
- **Hero:** walking.
- **Other:** none.
- **Camera:** following.
- **Effects:** fade from 0 to 1 over 0.4 s.
- **Sound:** the wind loop fades.
- **End:** 6.00, black.

**Scene needs:**
- the pose override, with a "lift the free knee higher" option;
- foreground occluder drawing after the hero (the snow bank);
- a footprint list with fade;
- breath puffs;
- control of the `AMB` particles' vx and streak mode for the gust;
- a cape spread override;
- a full-screen veil colour and alpha.

---

## 3. The Storm Crossing (6.0 s)

**Memorable image:** a lightning flash turns the whole sky white for one frame. The hero, a black cut-out, has his arm thrown up against it, and a split dead tree burns twenty paces ahead.

**Suits:** `th.storm`. It also fits any destination where `heavyWx()` would be true (a wind hazard, gust or bolts events), so it can stand in for highsky islands rolled with wind.

**Set:**
- An exposed ridge path along y 370, with the storm `th.mt` ridges behind and a churning sky. The `th.cl` clouds scroll left at 40 px/s.
- One dead tree stands at screen x 560: a trunk and three bare branches in `th.trunk` / `th.dirt[1]`, drawn once.
- Heavy rain: the `rain` `AMB` set, with vx pushed to -260 for a hard slant.

**Poses:**
- **ST_HEADDOWN:** walk at 100 px/s (P.wt 4.7/s); lean 0.3 (head down).
  - Back hand pulls the cape across the chest at (6, -40).
  - Front hand forward and low at (9, -28) for balance.
- **ST_FLINCH:** lean -0.12 (recoil). The back arm is thrown up over the face at (6, -50); the front hand is out at (12, -36). Knees soft (tf -0.3, kf 0.5, tb 0.25, kb 0.4).

### Beats

**0.00 Head into the weather**
- **Hero:** enters at screen x 140 in ST_HEADDOWN and walks right.
- **Other:** rain.
- **Camera:** zoom 1.0. It follows, keeping the hero at screen x 280.
- **Effects:** `rain` `AMB` at 1.3x count (from 110 to 140 particles). Each foot plant raises 2 tiny splash particles (`#c8d8f0`, vy -60, `l` 0.2).
- **Sound:** `jrn_rain_loop`, `jrn_wind_loop`; `jrn_wet_step` per plant.
- **End:** about 130 px walked.

**1.30 Anticipation: distant flicker**
- **Hero:** walking.
- **Other:** two far flashes behind the ridges, at 1.30 and 1.55. Each is a quick `flash = 0.25` that decays in 0.12 s, and reveals the far ridge edges in a lighter `th.sky[2]`.
- **Camera:** following.
- **Effects:** the flashes.
- **Sound:** `jrn_thunder_far` at 1.70 (sound arrives late, as it should).
- **End:** the eye is pulled toward the sky.

**2.20 The strike**
- **Hero:**
  - 2.20: stops dead and snaps into ST_FLINCH in 0.06 s. The `P.ln` easing gives this 2 frames of anticipation for free.
  - Pushed back 4 px.
- **Other:** the bolt hits the dead tree. It is a jagged polyline from screen y -10 to the treetop: 9 segments, each jittered ±18 px x. It is drawn 3 times: 7 px `th.orb`-white at alpha 0.3, 3 px `#ffffff`, and a 1 px fork branch. It lives 0.18 s, redrawn with new jitter every 0.06 s.
- **Camera:** `shake = 6`, decaying.
- **Effects:**
  - **Frame 1 (2.20 to 2.26):** the silhouette frame. The sky fills `#ffffff` at alpha 0.92. The hero, the tree and the ridge line are drawn as flat near-black (`#0a0c14`) masks over it.
  - **2.26:** `flash` goes to 0.8 and decays normally. On the tree: `impact(x,treeTop,'#fff6b0',true)`, `spark(x,treeTop,'#ffe9a0',14)` and a `ring`.
  - The tree splits: its two halves swing apart by ±0.35 rad over 0.25 s (`eOut`). Fire takes on the stump: the `runProps` fire shape, scaled 0.8, flickering, with `halo` `#ffa046` at 0.5.
- **Sound:** `jrn_lightning_crack` at 2.20, `jrn_tree_split` at 2.24, `jrn_thunder_roll` at 2.35.
- **End:** the tree is burning and the hero is flinched.

**2.40 Hold**
- **Hero:** holds ST_FLINCH until 2.90. The rain keeps falling across him.
- **Other:** the fire burns. Rain hitting it makes steam: 2 grey `fx` puffs every 0.1 s, `rgba(220,224,232,.4)`, vy -40, size 8.
- **Camera:** settling.
- **Effects:** steam.
- **Sound:** `jrn_fire_hiss_loop`, short.
- **End:** none.

**2.90 Recover and push past**
- **Hero:** the arm comes down over 0.25 s and he returns to ST_HEADDOWN. He walks on at 100 px/s, passing the burning stump at about 3.8. As he passes, his near side is lit: a warm `halo` that follows him, alpha set by his distance to the fire.
- **Other:** the fire dies down from 3.40 to 4.40 (scale from 0.8 to 0.3).
- **Camera:** following.
- **Effects:** steam, and embers from the stump.
- **Sound:** `jrn_wet_step`.
- **End:** past the tree.

**4.50 Second flash: the reveal**
- **Hero:** keeps walking but lifts his head (lean from 0.3 to 0.1 for 0.4 s, then back).
- **Other:** a far, soft flash (`flash = 0.35`) shows the destination island's silhouette on the horizon (its `th.mt[1]` skyline with a lit window, `th.orb` if set) for 0.25 s.
- **Camera:** eases zoom to 0.95.
- **Effects:** none.
- **Sound:** `jrn_thunder_far`.
- **End:** heading toward the silhouette.

**5.60 Fade out**
- **Hero:** walking.
- **Other:** none.
- **Camera:** following.
- **Effects:** fade over 0.4 s.
- **Sound:** the loops fade.
- **End:** 6.00, black.

**Scene needs:**
- a **silhouette frame**: draw the hero, foes or props as one flat colour. For the hero, `drawP` into an offscreen canvas then a `source-in` fill, as `eOutline` builds `sp.m`. This is cheap because it runs for about 4 frames.
- a jagged bolt helper;
- `flash` control;
- tree split props;
- a fire shape shared with the rest stop;
- `AMB` vx override.

---

## 4. The Torch-lit Tunnel (7.0 s, including the gate coda)

**Memorable image:** the hero crouched low with his torch flame streaming sideways, while a river of red-eyed bats pours over his head through the one cone of light.

**Suits:**
- quarry (the Golem's island): `th.crys`;
- arcane (the Archmage's island): `th.rune`;
- volcano in its lava-crack dress (endless mode, every second visit).

These are all mini boss islands, so the scene always ends in the **gate coda**.

**Set:**
- A tunnel: ceiling at y 150, floor at y 370. Rock is `th.mt[0]` / `th.dirt[0]`, and the far wall is dark `th.dirt[1]`. Drawn once, 2000 px wide, and scrolled.
- **Darkness:** `darkHole(torchX, torchY)` every frame. Before the torch is lit, a plain full-screen rect `rgba(4,2,14,.96)`.
- **Dress by theme flag:**
  - **`th.crys`:** clusters of 3 to 5 cyan crystal shards (thin triangles in `th.glow`, white edge) on walls and ceiling every 180 px. They are dull (alpha 0.35) until the torch comes within 140 px. Then they **wake**: `halo(...,th.glow,.6)` fades in over 0.2 s and stays lit after he passes, so the path behind glows.
  - **`th.rune`:** rune glyphs carved in the wall, small diamond and line marks in `th.orb`. Same wake rule; when one wakes it sheds 2 `runes`-style diamond particles that drift up.
  - **volcano (`th.glow` without crys or rune):** zigzag lava cracks in floor and walls (2 px lines of `th.glow` over 4 px lines of `#ffd24a` at 0.5). They pulse with `sin(T*3 + x*.02)`, and the `embers` `AMB` set rises.

**Torch:**
- A stick 16 long in `th.trunk` or `#5a3a1e`, held in the front hand.
- Its flame is the `brazier` flame shape at scale 0.6 (`#ff8a3a` / `#fff3c0`), with `halo('#ffa046', 34)`.
- When the hero moves, the flame tip trails back by `speed*0.06` px.
- The torch's angle is given per pose. Its tip is at the hand + 16·(cos a, sin a).

**Poses:**
- **TC_KNEEL:** the camp kneel exactly: `ftool='flint'`, ang 0.95 + 0.3·q, lean 0.34, the camp kneel legs. q is the camp strike wave, `abs(sin((t)*26))`.
- **TC_RAISE:** standing; front hand (10, -50), torch angle -1.2 (up and forward); back hand (-2, -26); lean -0.05.
- **TC_WALK:** walk at 110 px/s (P.wt 5.1/s); front hand (11, -40), torch angle -0.7; lean 0.08.
- **TC_DUCK:** `P.dk`-style squash (sy 0.6) plus lean 0.25; back hand over the head (2, -46); torch held low and out with the front hand at (13, -28), angle -0.3.

### Beats

**0.00 Darkness, flint**
- **Hero:** at screen x 260, in TC_KNEEL, striking sparks: q pulses 3 times, at 0.10, 0.30 and 0.50.
- **Other:** none.
- **Camera:** zoom 1.1 on the hero.
- **Effects:** every strike fires `spark(handX,handY,'#ffd24a',5)` and lights a tiny `halo` that dies in 0.1 s. That is the only light.
- **Sound:** `jrn_flint_strike` ×3.
- **End:** the third strike catches.

**0.60 The torch catches**
- **Hero:** holds the kneel for 0.1 s.
- **Other:** none.
- **Camera:** none.
- **Effects:** the flame grows from scale 0 to 0.6 over 0.15 s with a `ring(...,'#ffa046')`. The darkness switches from the flat rect to `darkHole`, its alpha ramping from 1 to normal over 0.3 s. The walls appear.
- **Sound:** `jrn_torch_whoomph`, then `jrn_torch_crackle_loop`.
- **End:** the tunnel is lit.

**0.75 Rise and look**
- **Hero:** stands up over 0.3 s into TC_RAISE. The torch sweeps from angle 0.95 to -1.2. He holds 0.25 s, looking ahead.
- **Other:** none.
- **Camera:** zoom eases from 1.1 to 1.0.
- **Effects:** none.
- **Sound:** none.
- **End:** torch high.

**1.30 Walk in**
- **Hero:** TC_WALK, heading right.
- **Other:** the dress wakes as he passes. Two reveals are timed: at 1.70 the first cluster or rune wakes, at 2.20 the second.
- **Camera:** follows, with the hero at screen x 320.
- **Effects:** wake halos.
- **Sound:** `jrn_crystal_chime` (crys), `jrn_rune_hum` (rune) or `jrn_lava_bubble` (volcano), once per wake.
- **End:** about 150 px walked.

**2.70 Anticipation: eyes**
- **Hero:** slows to a stop by 2.90 and raises the torch to TC_RAISE (looking up).
- **Other:** at the edge of the light near the ceiling, 6 pairs of red eye pixels (2x2 `#ff4466`, as `dBat` draws them) blink on, one pair every 0.05 s.
- **Camera:** a micro push-in to 1.05.
- **Effects:** none.
- **Sound:** `jrn_bat_squeak` (one squeak, small).
- **End:** a hush.

**3.10 The bats burst** (the strike)
- **Hero:** drops into TC_DUCK in 0.08 s.
- **Other:** 14 `dBat`s at scale 1.0 pour from the ceiling (x +60 to +200 ahead of the hero) toward the left, over and around the hero.
  - Each bat: vx -380 to -460, y following `sin` paths (amplitude 14, period 0.35 s), wing phase `a += dt*40`. They are spread over 0.5 s.
  - Their path crosses the light cone, so they show as black bodies with glinting eyes.
- **Camera:** `shake = 2`.
- **Effects:**
  - the flame gutters: it leans sideways to -80° on the trail side, and its scale drops to 0.35;
  - an extra dark overlay at alpha 0.3 (the light shrinking).
- **Sound:** `jrn_bat_swarm` (a flutter roar).
- **End:** bats streaming.

**3.20 Hold: the memorable image**
- **Hero:** holds TC_DUCK until 3.80, flinching 1 px each time a bat passes within 20 px of the head.
- **Other:** the last bat clears at about 3.75.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**3.80 Recover**
- **Hero:** rises into TC_RAISE over 0.25 s and looks back left after the bats: `P.f = -1` for 0.3 s (4.05 to 4.35), then back to the right.
- **Other:** none.
- **Camera:** none.
- **Effects:** the flame flares back: scale 0.35 → 0.75 → 0.6 (overshoot) and a `ring` `#ffa046`. The dark overlay goes away.
- **Sound:** `jrn_torch_flare`.
- **End:** none.

**4.35 On to the mouth**
- **Hero:** TC_WALK at 120 px/s.
- **Other:** a pale disc of `th.sky[2]` (radial gradient, radius growing from 40 to 160) opens at the tunnel's end, screen x 700. As the hero nears it, the `darkHole` alpha eases down so the daylight wins.
- **Camera:** following.
- **Effects:** dust motes in the shaft of light (the `dust` `AMB` set, inside the disc only).
- **Sound:** `jrn_torch_crackle_loop` ends at 5.4.
- **End:** at 5.60 he stops at the mouth and plants the torch in a wall bracket (the front hand reaches (12, -44) and lets go). The torch stays lit.

**5.60 The gate coda** (1.4 s, see scene 8)
- The tunnel mouth frames the arena. The coda ends at 7.00.

**Scene needs:**
- a hand-held tool slot, with a torch drawing whose flame trails;
- `darkHole` plus an extra dark overlay;
- cached scrolling walls with a wake-by-distance rule;
- `dBat` instances driven by the scene;
- a `P.f` turn;
- the gate coda.

---

## 5. The Graveyard Path by Lantern (6.0 s, or 7.0 s with the gate coda)

**Memorable image:** the hero holds his lantern high while three will-o'-the-wisps circle his head, and his lantern flame burns the same ghostly colour as theirs.

**Suits:**
- grave (the Necromancer's island; it ends in the gate coda);
- night and dusk (Graveyard Drift and Bone Garden are dusk and night islands), with no coda.

**Set:**
- Ground at y 370. Three rows of tombstones, drawn once:
  - far row: small `archPath` stones in `th.mt[0]`;
  - mid row: in `th.mt[1]`, a few leaning ±0.15 rad, one Celtic cross;
  - front row: big dark `th.dirt[1]` stones drawn **after** the hero, passing in front.
- `th.moon` → a moon disc with a `halo` up at the right; `th.stars` → stars.
- **Fog:** 5 `cloud()` banks in `th.cl` at alpha 0.22, low (y 330 to 375), drifting left at 12 to 25 px/s with parallax. Two of them pass in front of the hero.
- An iron gate at screen x 250: two stone posts and a gate of 7 vertical bars with a curl on top, hinged on the far (right) post. Its opening is drawn by scaling the bars' width by `cos(openAngle)`.

**Lantern:**
- Held in the front hand, hanging 10 px below it on a bail: a small `rr` box with a window and the `runProps` fire shape inside at scale 0.25.
- It swings as a pendulum: angle = -0.25 · `sin(P.wt)` while walking, damped to 0 over 0.5 s when he stops.
- Light: `darkHole` at the lantern, plus `halo('#ffd27a', 26, .7)`.
- The darkness alpha is lower than the cave's (0.7): it is night, not stone.

**Poses:**
- **GV_PUSH:** lean 0.28. Back hand flat on the gate at (11, -42); front hand with the lantern held back at (2, -30). Legs in a pushing stride: tf -0.5, kf 0.4, tb 0.55, kb 0.2.
- **GV_WALK:** walk at 90 px/s (P.wt 4.2/s); front hand (9, -32), lantern hanging; back hand swinging normally; lean 0.06.
- **GV_RAISE:** standing; front hand high at (8, -53), lantern now hanging at head height; back hand (0, -30), half-raised, wary; lean -0.06.

### Beats

**0.00 Approach the gate**
- **Hero:** enters at screen x 150 in GV_WALK and walks to x 232.
- **Other:** the fog drifts.
- **Camera:** zoom 1.0, static (the graveyard scrolls only later).
- **Effects:** fog. On dusk or night: the `fireflies` `AMB` set at half density.
- **Sound:** `jrn_night_wind_loop`, `jrn_owl_hoot` at 0.20.
- **End:** at the gate.

**0.30 The creaking gate**
- **Hero:** GV_PUSH. Leaning in, the hero moves 22 px forward as the gate yields.
- **Other:** the gate opens from 0 to 1.3 rad over 0.3 to 1.1 with a **stutter**: it stalls for 0.12 s at 0.4 rad (anticipation), then swings free (`eOut`).
- **Camera:** none.
- **Effects:** 4 rust flakes (`debris`, `#8a5a3a`) from the hinge at 0.75.
- **Sound:** `jrn_gate_creak` at 0.30 (long), `jrn_gate_clank` at 1.10, when it hits the stop.
- **End:** the gate is open.

**1.10 Follow-through and walk in**
- **Hero:** the back hand drops. He returns to GV_WALK at 1.15 and walks through.
- **Other:** at 1.10 the gate bounces back 0.1 rad and settles.
- **Camera:** starts following at 1.30, with the hero at screen x 320.
- **Effects:** fog; the front tombstones pass in front of him.
- **Sound:** `jrn_grave_step` per foot plant (soft gravel).
- **End:** walking.

**2.40 Anticipation: a light**
- **Hero:** slows and stops by 2.60, then lifts into GV_RAISE (2.60 to 2.85).
- **Other:** a single wisp appears behind a mid-row tombstone 90 px ahead at y 330, bobbing ±4 px at 1.2 Hz.
  - It is a core circle r 3 in `#ffffff`, `halo(th.glow or th.orb, 22)`, and a trail of 4 fading dots.
  - Colour: grave `#4aff8a`, dusk `#ffd9e8`, night `#e8ecff`.
- **Camera:** a micro push-in to zoom 1.05 centred between the hero and the wisp.
- **Effects:** the wisp.
- **Sound:** `jrn_wisp_chime` (a single glassy note).
- **End:** a standoff.

**2.90 The wisps encircle him** (the strike)
- **Hero:** holds GV_RAISE. The lantern swings once from the stop.
- **Other:** at 2.90 the wisp splits into 3 with a small `ring` in the wisp colour. All three fly to the hero in 0.2 s and orbit his head:
  - centre (hero x, hero y - 46), radius 40 (x) by 14 (y): a flat ellipse, so they pass in front of and behind his head;
  - one turn in 1.0 s, 120° apart;
  - draw each one behind the hero while `sin < 0`, in front while `sin > 0` (`miniExtra` already does this for orbiting orbs).
- **Camera:** holds at 1.05.
- **Effects:** the lantern flame takes the wisp colour (it lerps in 0.15 s) and its halo grows to 1.3x. Each wisp leaves a dot trail.
- **Sound:** `jrn_wisp_split`, then `jrn_wisp_whirl` (a breathy loop for 1 s).
- **End:** orbiting.

**3.10 Hold: the memorable image**
- **Hero:** still. His head follows nothing (no head rotation exists), but his lean breathes ±0.02.
- **Other:** the orbit continues.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** at 3.90 the orbit breaks.

**3.90 They lead the way**
- **Hero:** lowers the lantern to GV_WALK (3.90 to 4.10). The flame returns to warm in 0.3 s.
- **Other:** the 3 wisps peel off in a line to the right, 160 px/s, bobbing, and stop 220 px ahead, hovering in a row.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**4.20 Follow them**
- **Hero:** GV_WALK at 100 px/s (P.wt 4.7/s).
- **Other:** the wisps keep 160 px ahead.
  - **Grave:** a mausoleum arch (`archPath` 70 wide, `th.mt[1]`) comes into view at screen x 680, and the wisps fly into it at 5.40.
  - **Dusk or night:** the wisps rise and merge into the island's glow over the horizon.
- **Camera:** following.
- **Effects:** fog.
- **Sound:** `jrn_grave_step`.
- **End:** at 5.60 he stops before the arch (grave), or keeps walking (dusk, night).

**5.60 End**
- **Grave:** the **gate coda** (5.60 to 7.00). The arch becomes the gate, and its banners are the Necromancer's `MB.necro.col`.
- **Dusk or night:** fade over 0.4 s; black at 6.00.
- **Sound:** the loops fade.

**Scene needs:**
- a lantern tool on a pendulum;
- `darkHole` at a lower alpha;
- foreground tombstones and fog drawn after the hero;
- an orbit front/back split;
- a gate hinge prop (bars scaled by cos);
- the gate coda.

---

## 6. The Lava Crossing (7.0 s, including the gate coda)

**Memorable image:** the hero mid-somersault over a gap, a black curl of a figure against a column of erupting lava, with embers sparking off his cape.

**Suits:**
- volcano (Gorrak the Warlord's island), with the gate coda;
- the crimson look could borrow it, but crimson plays scene 8.

**Set:**
- **Lava river:** a band from y 380 to 450, a gradient from `th.glow` to `#ffd24a` along its top edge. Slow surface glints: 8 short `#fff3c0` dashes drifting right at 20 px/s. Bubbles: a circle grows over 0.4 s then pops into a `ring`, every 0.5 s at random x.
- **Basalt columns:** 5 hexagonal-topped pillars rising out of the lava, in `th.mt[1]` sides with a `th.gr[1]` top face (a flat ellipse 36x8). Their top y is 340 and their screen x are:

  | C1 | C2 | C3 | C4 | C5 |
  |---|---|---|---|---|
  | 250 | 360 | 470 | (gap) | 690 |

  The near bank runs to x 200, the far bank starts at x 740.
- **Heat shimmer:** the cached background (spires `th.ar`, sky) is redrawn in 6 px horizontal slices, each offset by `sin(T*7 + y*.09)*1.5` px, only above the lava band. This is the `drawGrass` slice-shear idea.
- The `embers` `AMB` set at 1.5x.

**Hop:**
- From column to column: horizontal 340 px/s and height 184·u·(1-u) (a 46 px peak), exactly as `upCut` hops.
- `P.on=false` in the air; `P.vy` is ±200 so the legs tuck; `P.lt=0.1` on landing.

### Beats

**0.00 At the bank**
- **Hero:** stands at the bank edge, x 190, facing right, leaning 0.12 to look down at the lava. Front hand at the belt (2, -26).
- **Other:** a bubble pops at 0.25.
- **Camera:** zoom 1.0, static. The whole crossing is in frame.
- **Effects:** shimmer, embers. A warm under-light: `halo(th.glow)`, alpha 0.25, at the hero's feet.
- **Sound:** `jrn_lava_loop`; `jrn_lava_bubble` at 0.25.
- **End:** none.

**0.60 Anticipation**
- **Hero:** crouches in 0.15 s (the landing-crouch legs). Back arm back (`ab` 0.6); lean 0.2.
- **Other:** none.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**0.75 Hop 1, to C1**
- **Hero:** hops 60 px in 0.18 s; lands at 0.93.
- **Other:** none.
- **Camera:** none.
- **Effects:** an ash puff on landing: 4 `debris` in `th.dirt[0]`.
- **Sound:** `jrn_hop`, `jrn_land_stone`.
- **End:** none.

**1.05 Hop 2, to C2**
- **Hero:** 110 px in 0.32 s; lands at 1.37.
- **Other:** none.
- **Camera:** none.
- **Effects:** the ash puff.
- **Sound:** `jrn_hop`, `jrn_land_stone`.
- **End:** none.

**1.45 Hop 3, to C3: the column sinks**
- **Hero:** 110 px; lands at 1.77.
- **Other:** C3 starts sinking at 1.80: down 12 px over 0.3 s, tilting 0.12 rad.
- **Camera:** none.
- **Effects:** lava splashes up around its base: `spark(x, 380, th.glow, 10)` at 1.85, and 2 lava blobs that arc and fall.
- **Sound:** `jrn_land_stone`, `jrn_column_groan` at 1.80, `jrn_lava_splash` at 1.85.
- **End:** none.

**1.85 The wobble**
- **Hero:** windmills for balance:
  - the back arm makes full circles (`ab` += 14 rad/s);
  - the front hand swings between (14, -40) and (-4, -50) at 3 Hz;
  - lean oscillates ±0.2 at 3 Hz, damping;
  - he rides the column down and tilts with it.
- **Other:** C3 keeps sinking.
- **Camera:** `shake = 1`, continuous.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**2.30 Anticipation: the lava swells**
- **Hero:** catches his balance and crouches deep (tf -0.9, kf 1.5), arms back, eyes on C5.
- **Other:** between C3 and C5, where C4 is missing, the lava surface bulges: a dome, radius growing from 0 to 30 over 0.3 s, brightening to `#fff3c0`.
- **Camera:** shake stops; zoom eases to 1.08 centred on the gap.
- **Effects:** the dome.
- **Sound:** `jrn_lava_rumble`.
- **End:** none.

**2.60 The eruption, and the leap** (the strike)
- **Hero:** at 2.62 the hero launches from C3 to C5: 220 px in 0.65 s with a 90 px peak, so he passes **over** the geyser.
  - At 2.70 he starts the existing somersault, `P.flip = .42`. It runs from 2.70 to 3.12, one full turn at the top of the arc.
  - The cape streams out with the spin.
- **Other:** at 2.60 the geyser bursts at the gap's centre: `pillar(x, 380, 60, 220, th.glow)`, plus a white core `pillar(..., 20, 180, '#ffffff', .8)`, plus `halo(x, 300, 140, th.glow, .7)`. It rises over 0.15 s, holds, then falls by 3.30.
- **Camera:** holds at 1.08.
- **Effects:**
  - `spark(x, 380, th.glow, 24)` and 10 lava blobs on arcs;
  - embers sucked up the column;
  - while the hero crosses in front of it, his sprite is lit from behind: draw his silhouette mask at alpha 0.6 (the scene 3 helper), so he reads as a dark curl against the glow.
- **Sound:** `jrn_lava_geyser` at 2.60; `jrn_flip_whoosh` at 2.70.
- **End:** none.

**2.85 Hold: the memorable image**
- **Hero:** the top of the arc, mid-flip, framed against the pillar. A frame-rate-independent slow-down: from 2.80 to 3.00 the scene clock runs at 0.5x speed, and only the scene's.
- **Other:** none.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**3.37 Heavy landing on C5**
- **Hero:** (the leap lands at 3.37 because of the slow-down.) He lands in a deep crouch held 0.45 s (tf -0.95, kf 1.5, tb 0.45, kb 1.25: the `smash` legs). Front hand braced down to (10, -12) on the stone; lean 0.3.
- **Other:** C3 behind him sinks the rest of the way into the lava with a gulp: it goes under at 3.55.
- **Camera:** `shake = 4`.
- **Effects:**
  - `impact(x, 340, th.glow, true)`;
  - 8 `debris` in `th.dirt[0]`;
  - a `ring` at the feet;
  - where C3 sinks: `spark` 8 and a steam puff.
- **Sound:** `jrn_land_heavy` at 3.37, `jrn_lava_gulp` at 3.55.
- **End:** none.

**3.82 Look back**
- **Hero:** stands up over 0.2 s. Turns, `P.f = -1`, 4.02 to 4.40, looking at where C3 was, with a lean of -0.05.
- **Other:** a last bubble pops where C3 sank.
- **Camera:** zoom eases back to 1.0.
- **Effects:** none.
- **Sound:** `jrn_lava_bubble`.
- **End:** none.

**4.40 Turn and walk off**
- **Hero:** `P.f = 1`. A short hop from C5 to the far bank (50 px, 0.15 s), then walks at 110 px/s to screen x 790, where the coda takes over.
- **Other:** none.
- **Camera:** follows, so the hero reaches screen x 400 by 5.60.
- **Effects:** shimmer.
- **Sound:** `jrn_hop`; `jrn_ash_step` per plant.
- **End:** none.

**5.60 The gate coda** (1.4 s): the Warlord's banners `#ff8a3a`, over a crater rim. The scene ends at 7.00.

**Scene needs:**
- scene-owned columns that can sink and tilt, with the hero riding them;
- slice-shear heat shimmer;
- `P.flip` triggered by the scene;
- a scene-clock slow-down;
- the hero silhouette mask;
- lava blobs;
- the gate coda.

---

## 7. The Sky Ferry (6.2 s)

**Memorable image:** the hero stands with one boot up on the bow rail of a small sky-boat, pointing at the destination island as it rises out of the clouds. The sail is bellied full and his cape streams behind him.

**Suits:**
- highsky, alternating with the rope bridge;
- meadow and sunset, alternating with the forest trail.

It reads best on themes with `th.fl` floating islands, under a bright `th.sky`.

**Set:**
- **Sky:** a gradient of `th.sky`. Three parallax cloud layers (`cloud()` in `th.cl`) scroll left at 0.2x, 0.5x and 1.2x the ferry's speed; the 1.2x layer passes **below and in front of** the hull.
- Small far islands from `isles()` drift by.
- **The ferry:** drawn once into a canvas; its sail is redrawn each frame.
  - hull: an `rr` 120x22 with a curved keel, `th.trunk` planks with 3 lighter seams, bow at the right, a rail 10 px high along the deck;
  - mast at the hull's centre, 70 tall;
  - sail: a triangle from the masthead to the boom, white `#f4efe6` with the merchant awning's red `#d1103a` stripe. Its leech (free edge) is a quadratic curve with a control-point offset `belly`: 0 when slack, 14 when full;
  - a small rope ladder and a pennant at the masthead in `th.orb`.
- **The ferry bobs:** y ±3 px at 1.2 Hz, rotation ±0.03 rad at 0.9 Hz. The hero rides it: his feet are at the deck, at hull-local (24, -22).

**Poses:**
- **SF_STAND:** standing. Front hand on the hip at (5, -24); the rail is out of reach (22 from the shoulder). Back hand up on the shroud line at (-1, -54). Lean 0.
- **SF_POINT:** front leg up on the rail (tf -0.9, kf 0.9, so the boot sits 8 px higher and 10 px ahead); back leg straight (tb 0.15, kb 0.1). Front arm fully out pointing at (16, -46). Back hand on the shroud at (-1, -54). Lean 0.12.

### Beats

**0.00 Slack sail**
- **Hero:** SF_STAND on deck. The boat sits at screen x 300, y 300, crawling at 60 px/s of background speed.
- **Other:** the sail luffs: `belly` = 4·`sin(T*16)` (flapping); the pennant flaps.
- **Camera:** zoom 1.0; it follows the boat, which holds its screen place.
- **Effects:** the clouds parallax.
- **Sound:** `jrn_sky_wind_loop` (soft); `jrn_sail_flap` at 0.10 and 0.45.
- **End:** none.

**0.70 Anticipation**
- **Hero:** his head comes up (lean -0.05): he feels the wind.
- **Other:** the pennant snaps straight. A gust line is drawn: 3 `streak`s, white at alpha 0.4, crossing from right to left above the boat.
- **Camera:** none.
- **Effects:** the streaks.
- **Sound:** `jrn_gust_rise`.
- **End:** none.

**0.85 The sail fills** (the strike)
- **Hero:** lurches back: lean to -0.18 in 0.08 s, recovering to 0.10 by 1.30. Feet stay planted. Cape spread to 1.
- **Other:**
  - `belly` jumps from 0 to 16 in 0.1 s, overshooting, and settles at 14 by 1.1;
  - the boat surges: background speed goes from 60 to 280 px/s over 0.5 s (`eOut`);
  - the hull pitches nose-up 0.06 rad, then settles.
- **Camera:** none.
- **Effects:** 6 white speed `streak`s per 0.25 s for as long as the speed is above 200.
- **Sound:** `jrn_sail_whump` at 0.85; `jrn_hull_creak` at 0.95.
- **End:** cruising.

**1.30 Cruising**
- **Hero:** SF_STAND, lean 0.1, swaying with the hull.
- **Other:** clouds race past below.
- **Camera:** none.
- **Effects:** streaks.
- **Sound:** none.
- **End:** none.

**2.30 Through a cloud bank**
- **Hero:** ducks his head: lean 0.25 and the back hand down to shield the face at (5, -48). Holds 0.5 s.
- **Other:** at 2.30 a big front cloud (`cloud()` scale 3, `th.cl`) swallows the boat.
- **Camera:** none.
- **Effects:**
  - a full-screen veil of `th.cl` whose alpha goes 0 → 0.75 → 0 over 2.30 to 2.90, peaking at 2.55;
  - mist puffs: 10 `fx` in `th.cl` with vx -300.
- **Sound:** `jrn_cloud_rush`.
- **End:** at 2.90 they come out wet. 4 droplets drip from the sail's boom: small blue-white dots falling, `l` 0.4.

**3.00 The island appears**
- **Hero:** straightens (lean 0.05).
- **Other:** the destination island rises from behind the cloud layer at screen x 640:
  - a floating island with a `th.gr` cap, `th.dirt` underside cone and two `tree()` silhouettes in `th.leaf`;
  - it climbs from y 420 to y 300 over 1.0 s (`eOut`), shedding small falling pebbles from its underside.
- **Camera:** eases its zoom out to 0.92, centred between the boat and the island.
- **Effects:** none.
- **Sound:** `jrn_island_reveal` (a bright swell).
- **End:** none.

**3.40 Point: the memorable image**
- **Hero:** steps the front boot up onto the rail (0.2 s) and swings the front arm out to SF_POINT (3.45 to 3.65; the arm overshoots to (17, -48) and settles). Holds until 4.60. The cape streams.
- **Other:** none.
- **Camera:** holds.
- **Effects:** a `halo(th.orb)` rim of light on the sail.
- **Sound:** none.
- **End:** none.

**4.60 Sail down, arrival**
- **Hero:** the foot comes off the rail and the arm drops (4.60 to 4.80), back to SF_STAND.
- **Other:**
  - the sail spills: `belly` goes from 14 to 2, luffing again;
  - background speed goes from 280 to 40 by 5.20;
  - the island has slid in to meet the bow.
- **Camera:** none.
- **Effects:** none.
- **Sound:** `jrn_sail_luff` at 4.60.
- **End:** none.

**5.20 Bump**
- **Hero:** a jolt, absorbed by a knee dip of 0.1 s.
- **Other:** the bow touches the island's grass edge: the hull rotates -0.05 and bounces back.
- **Camera:** `shake = 2`.
- **Effects:** 5 grass `debris` in `th.gr[1]`.
- **Sound:** `jrn_hull_bump`.
- **End:** none.

**5.35 Hop off**
- **Hero:** a hop from the bow onto the island grass (80 px, 0.3 s, a 30 px peak); lands at 5.65 with `P.lt` 0.1. He stands facing right.
- **Other:** none.
- **Camera:** none.
- **Effects:** a dust puff in `th.dirt[0]`.
- **Sound:** `jrn_hop`, `jrn_boots_grass`.
- **End:** none.

**5.80 Fade out**
- **Hero:** holds.
- **Other:** none.
- **Camera:** none.
- **Effects:** fade over 0.4 s.
- **Sound:** the wind loop fades.
- **End:** 6.20, black.

**Scene needs:**
- a ferry prop with a sail whose belly can change;
- the hero riding a moving, rotating platform (his transform is parented to the hull);
- a background speed drive for parallax;
- a cape spread override;
- a veil;
- a floating island drawn from theme colours (reuse `isles()` art at a large scale if it is cached).

---

## 8. The Gate of a Mini Boss (5.5 s), and the 1.4 s gate coda

**Memorable image:** the small hero is framed in the arena's arch with his weapon just drawn. Before him stands a giant black silhouette whose eyes burn in the boss's colour, and its name is written across the sky.

**Suits:**
- **full version:** moon (Sable the Masked Duelist, Duelist's Bridge) and crimson (The Crimson Champion, Crimson Gate);
- **coda:** the ending of scenes 4, 5 and 6 for the golem, archmage, necro and warlord.

**Per-boss data:** none of it is typed in by hand.
- name: `EN[t].nm`;
- place: `MNM[t]`;
- colour: `MB[t].col`;
- eye colour: `ES[t].eye`;
- sprite scale: `SC[t]`.

**Set (full version):**
- A causeway at y 370 that leads to an arch at screen x 600: an `archPath` 120 wide and 170 tall in `th.mt[1]`, with stone blocks.
- Beyond the arch is the dark arena interior: a flat `th.dirt[1]` with a faint `th.glow` floor glow.
- **Banners:** 4 poles along the causeway at x 160, 280, 400 and 520, alternating near and far side. Each banner hangs 26x60 below a crossbar: `MB[t].col` with a darker 25% mix border and a swallow-tail notch at the bottom. The emblem is a circle in `#ffd24a` at 0.6.
  - They swing gently: ±0.05 rad, each 0.3 rad out of phase.
  - Moon: the causeway is a bridge, with the `th.moon` disc and stars behind.
  - Crimson: towers (`th.ar`) and an embers sky.
- **Braziers:** 4 unlit `brazier(x)` stands at x 220, 340, 460 and 560, lit in turn.

**Silhouette:**
- The mini boss is drawn with `drawE`'s sprite (`eSprite`, scale `SC[t]`) as a **flat near-black mask** (`#06040a`), standing still in the arch's shadow at x 680, facing left (`f = -1`), state `idle`.
- Its edge light is `eOutline(sp, MB[t].col)` at alpha 0.5.
- The eyes are two `halo(ES[t].eye, 7)` dots plus 2x2 white cores, at the head (about x ∓ 4, y - 50·`SC[t]`).
- It must **only wait**: no attack pose, no warning colours. `endCut` says "… blocks the way!" right after the fade.

**Per-boss flavour cue:** one cue each, at the eye ignition.

| Boss | Cue |
|---|---|
| warlord | horns rim-lit, 6 embers rise |
| archmage | 3 `miniExtra`-style orbs start orbiting in `#b08aff` |
| golem | its chest core lights cyan, with `halo('#5ae8e0', 20)` |
| necro | 6 green motes rise from the ground around it |
| duelist | a white glint runs along the rapier, a `streak` 30 px |
| champion | the shield flashes, `impact('#ff3a4a')` at the shield |

### Beats (full version)

**0.00 The approach**
- **Hero:** enters at screen x 60 and walks at 100 px/s (P.wt 4.7/s), weapon stowed, lean 0.04.
- **Other:** banners hang slack.
- **Camera:** zoom 1.0, static; the whole causeway and arch are in frame.
- **Effects:** the theme `AMB` set (`snow` on moon, `embers` on crimson).
- **Sound:** `jrn_gate_wind_loop` (low).
- **End:** none.

**0.80 The braziers light ahead of him**
- **Hero:** walking.
- **Other:** the braziers ignite one by one at 0.80, 1.10, 1.40 and 1.70. Each gets a flame that grows in 0.15 s, a `ring(th.glow)` and 4 sparks. As each lights, the nearest banner lifts 0.25 rad and settles: a gust running ahead toward the arch, leading the eye.
- **Camera:** none.
- **Effects:** brazier flames and halos.
- **Sound:** `jrn_brazier_whoomph` ×4.
- **End:** none.

**2.00 Stop at the threshold**
- **Hero:** stops at screen x 520 and settles: lean from 0.04 to -0.02, standing.
- **Other:** silence. The wind loop dips.
- **Camera:** a slow push-in, zoom from 1.0 to 1.15 over 2.00 to 4.40, focused on the point between the hero and the arch.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**2.30 The eyes** (the strike)
- **Hero:** a micro flinch: lean to -0.06 in 0.05 s.
- **Other:** the eyes ignite, scaling from 0 to 1.3 to 1 over 0.15 s. The rim light pulses once to full and then sits at 0.5. 2 `roar`-style rings in `MB[t].col` expand from its chest, as `drawE` draws `o.s==='roar'`. The flavour cue plays.
- **Camera:** none.
- **Effects:** the rings.
- **Sound:** `jrn_gate_eyes`, plus a per-boss sting, `jrn_gate_<t>` (for example `jrn_gate_duelist`).
- **End:** none.

**2.60 The name, and the draw**
- **Hero:** draws the weapon with the existing sweep: `P.wsw = .3` from `STOW[P.w]`. This is the first time in any journey that the weapon is in hand. Then a ready stance (`st` 0.5 legs).
- **Other:** the name card:
  - `EN[t].nm` in bold 30 px `FD`, centred at screen y 110, drawn with `spaced()`, white `#f4efe6` with a 4 px black stroke. It scales from 1.2 to 1.0 and its alpha from 0 to 1 over 0.3 s.
  - Under it, `MNM[t]` in 14 px `FB` at alpha 0.8.
  - A rule line in `MB[t].col` grows outward from the centre, 0 to 260 px, over 0.3 s.
- **Camera:** pushing in.
- **Effects:** a blade glint on the drawn weapon (the game's own draw glint).
- **Sound:** `jrn_weapon_draw`; `jrn_name_sting` at 2.65.
- **End:** none.

**2.90 Hold: the memorable image**
- **Hero:** ready stance, still. Only the cape and the banners move.
- **Other:** the silhouette breathes: its scale y is 1 ± 0.01 at 0.8 Hz.
- **Camera:** still pushing.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**4.40 The silhouette shifts its weight**
- **Hero:** holds; his grip tightens (the weapon angle dips 0.1 and returns).
- **Other:** the boss's silhouette moves 6 px toward the hero, raising a small dust puff (`debris` 5 in `th.dirt[0]`). Every banner snaps toward the arch (all at 0.3 rad), as if the arena breathed in.
- **Camera:** `shake = 2`.
- **Effects:** the dust.
- **Sound:** `jrn_boss_step`.
- **End:** none.

**4.90 Fade out**
- **Hero:** holds.
- **Other:** the name card fades with the screen.
- **Camera:** none.
- **Effects:** fade over 0.6 s (longer: this is ominous).
- **Sound:** none.
- **End:** 5.50, black. Then `startCut('arrive')`, and the game's own "… blocks the way!".

### The gate coda (1.4 s, as the end of scenes 4, 5 and 6)

The coda starts with the hero standing at the scene's exit (a tunnel mouth, a mausoleum arch, a crater rim) that is already on screen.

**+0.00 The banners drop**
- **Hero:** stops if moving; lean -0.02.
- **Other:** two banners in `MB[t].col` unroll from the top of the frame, one each side of the exit. Their height grows from 0 to 80 in 0.2 s, with a 6 px bounce at the end.
- **Camera:** a push-in from 1.0 to 1.08 over the whole coda.
- **Effects:** none.
- **Sound:** `jrn_banner_unfurl`.
- **End:** none.

**+0.30 The eyes**
- **Hero:** a micro flinch.
- **Other:** the silhouette (as above, but at 0.8 size so it fits the opening) lights its eyes; the flavour cue plays.
- **Camera:** none.
- **Effects:** none.
- **Sound:** `jrn_gate_eyes`, `jrn_gate_<t>`.
- **End:** none.

**+0.50 The name, and the draw**
- **Hero:** `P.wsw = .3` draw, then the ready stance.
- **Other:** the name card (as above, with the scale-in in 0.2 s).
- **Camera:** none.
- **Effects:** none.
- **Sound:** `jrn_weapon_draw`, `jrn_name_sting`.
- **End:** none.

**+0.70 Hold**
- **Hero:** still.
- **Other:** none.
- **Camera:** none.
- **Effects:** none.
- **Sound:** none.
- **End:** none.

**+1.00 Fade**
- **Hero:** none.
- **Other:** none.
- **Camera:** none.
- **Effects:** fade over 0.4 s.
- **Sound:** none.
- **End:** +1.40, black.

**Scene needs:**
- the mini boss sprite as a flat-colour mask (the `sp.m` canvas that `eOutline` already fills), plus `eOutline` rim light;
- eye positions per boss (or one rule: 50·`SC` above the feet);
- the name card with `spaced()`;
- the destination's mini type (`def.mini`) available before `setupStage`;
- `P.wsw` triggered by the scene;
- banner props.

---

## 9. The Walk Down to the Rest Stop (6.1 s)

**Memorable image:** the hero sits on a log with both hands held out to the campfire, while the merchant's red-and-white striped wagon glows behind and sparks rise into the dusk.

**Suits:** every `goal==='rest'` island, on any free theme. The dusk light is laid over the destination theme's colours; it does not replace them.

**Set:**
- A hillside path that descends from upper left (y 300 at x 0) to a flat at y 370 from x 430 on.
- The sky is `th.sky` with a dusk overlay: a vertical gradient from `TH.dusk.sky[0]` at alpha 0.35 at the top to `#ffb070` at alpha 0.25 at the horizon. That makes every theme look like evening.
- `th.stars` or not, 12 small stars fade in from 1.0 s.
- The `fireflies` `AMB` set at half density.
- **The camp**, matching `runProps` so the island that follows looks the same:
  - fire at x 520 on the flat;
  - the hooded merchant (`human()` in the robe style `#3a2a5a` / `#7a5ab0`) at x 614;
  - the wagon from x 640 to x 722, with the striped awning `#d1103a` / `#f4efe6`, wheels, and three potion dots;
  - a log seat at x 486, the fire's left side (a brown `rr` 34x8 with an end-ring circle).

  Fire left of the wagon, merchant between them, as in `runProps`. The wagon art is drawn once into a canvas.
- **Fire:** the `runProps` flame with `halo('#ffa046', 60, .55 + .1·sin)`. Its light reaches the hero: a `halo` on him whose alpha grows with closeness.

**Poses:**
- **RS_DOWNHILL:** walk at 120 px/s (P.wt 5.6/s), lean -0.06 (leaning back on the slope), feet on the path line.
- **RS_WAVE:** standing. Front hand up at (8, -53), waving `x ± 3` at 4 Hz for 0.6 s. Back hand relaxed.
- **RS_SIT:**
  - hips lowered: the whole hero shifts down 12 px onto the log top at y 358, with no foot planting;
  - legs: tf -1.4, kf 1.4, tb -1.2, kb 1.5 (thighs forward, shins down);
  - lean 0.18 toward the fire;
  - front hand (14, -30), back hand (10, -33): both palms out to the fire.

### Beats

**0.00 Over the brow**
- **Hero:** enters at screen x 40, y 305 on the slope, and walks down-right in RS_DOWNHILL.
- **Other:** the camp is small and lit below right. The fire flickers; the merchant idles.
- **Camera:** zoom 0.95, static.
- **Effects:** the dusk overlay; fireflies.
- **Sound:** `jrn_evening_loop` (crickets), `jrn_fire_crackle_loop` (quiet, getting louder as he nears).
- **End:** none.

**1.40 The lantern**
- **Hero:** slows and stops at 1.60, about x 200.
- **Other:** at 1.40 a lantern hanging at the wagon's awning corner lights: `halo('#ffd24a', 30)` grows in 0.2 s. It is the merchant's signal.
- **Camera:** none.
- **Effects:** the lantern halo.
- **Sound:** `jrn_lantern_clink` at 1.40.
- **End:** none.

**1.70 Greeting**
- **Hero:** RS_WAVE, 1.70 to 2.30. Anticipation: the arm rises in 0.12 s, then waves twice, then drops.
- **Other:** the merchant answers. Since `human()` has no wave pose, his whole sprite hops 3 px twice, 0.1 s each, at 1.90 and 2.05: a friendly bounce.
- **Camera:** none.
- **Effects:** none.
- **Sound:** `jrn_merchant_hail` (a short, cheerful "hey-oh" or a bell).
- **End:** none.

**2.30 Brisk walk down**
- **Hero:** RS_DOWNHILL at 150 px/s (P.wt 7.0/s), eager. He reaches the flat at about 3.70 and slows to 90 px/s for the last steps.
- **Other:** none.
- **Camera:** follows right and eases its zoom to 1.05, centred on the fire by 4.0.
- **Effects:** the firelight on the hero ramps up.
- **Sound:** `jrn_path_step` per plant.
- **End:** none.

**4.00 Sit down**
- **Hero:** at the log (x 486). He stops with the log just behind his heels, still facing right toward the fire. Anticipation: his knees bend and his arms drift back (0.1 s). Then he lowers into RS_SIT over 0.35 s (`ease`), lands with a 1 px settle, and his hands come out to the fire at 4.45 to 4.60.
- **Other:** the fire pops at 4.50: a burst of 8 sparks that rise (`spark` with vy capped to upward, `#ffd24a`).
- **Camera:** none.
- **Effects:** sparks.
- **Sound:** `jrn_sit_log` at 4.35, `jrn_fire_pop` at 4.50.
- **End:** none.

**4.60 Hold: the memorable image**
- **Hero:** RS_SIT. Slow breathing: lean ±0.015 at 0.4 Hz. The hands flex once at 5.10 (both move 1.5 px toward the fire and back).
- **Other:** sparks rise steadily, 1 every 0.15 s, drifting up to y 220 and dying. The merchant idles.
- **Camera:** none.
- **Effects:** the fire halo flicker.
- **Sound:** none.
- **End:** none.

**5.60 Fade out**
- **Hero:** holds.
- **Other:** none.
- **Camera:** none.
- **Effects:** fade over 0.5 s (warm: fade through `#1a0e08`, not pure black).
- **Sound:** the crickets loop fades.
- **End:** 6.10. Then `startCut('arrive')`. No heal or trade happens here; the island grants those itself.

**Scene needs:**
- the wagon, merchant and fire factored out of `runProps` into one draw function that both the island and this scene call;
- a slope path (feet following a line y(x));
- a sit pose (hips lowered, no planting);
- a dusk overlay;
- a fade colour.

---

## What the scene system needs (all nine)

1. **Journey host:**
   - runs between the `leave` cut's fade and `setupStage`;
   - knows the destination's `def` (`th`, `goal`, `mini`, `name`) and uses `TH[def.th]` for colours;
   - has its own clock (with an optional scene-only slow-down) and its own state object;
   - Enter or `noScene()` ends it at once, with no state change;
   - ends with `fade = 1`, handing over to `startCut('arrive')`;
   - a selection table as in section 0.
2. **Hero pose override for `drawP`:**
   - `{fh:[x,y], bh:[x,y], tf, kf, tb, kb, lean, sy, dy, hang, cape, tool, toolAng}`;
   - hand targets go straight into `arm2` from the shoulders;
   - `hang` skips the `hipY` foot planting;
   - `cape` (0 to 1) forces the cape spread `cs`;
   - `tool` is drawn in the front hand like `ftool`: `'torch'`, `'lantern'`, `'piton'`, `'flint'`;
   - the weapon in hand is stowed by the camp rule;
   - when `P.mv` is set without an override, the normal walk cycle runs, with `P.wt` advanced at 14·v/300.
3. **Camera:** a zoom about a focus point (eased), x/y follow with lag, and the game's `shake`, `flash` and `fade`.
4. **Hero silhouette mask:**
   - `drawP` into an offscreen canvas and `source-in` it to one colour, as `eOutline` builds `sp.m`;
   - used for the storm flash (scene 3) and the lava back-light (scene 6);
   - the same trick on `eSprite` gives the mini boss silhouettes (scene 8).
5. **Scene-owned props**, drawn once and blitted:
   - cliff, tunnel and tombstone strips; basalt columns; the ferry; the iron gate; the arch and banners;
   - the wagon, fire and merchant, shared with `runProps`;
   - each with simple per-frame parameters: scroll, sink and tilt, sail belly, gate angle, banner swing.
6. **Small new drawings:** an eagle, a torch, a lantern, a piton and rope curve, a jagged lightning bolt, a lava blob, wisps with a front/back orbit, a geyser (made from `pillar` + `halo`), breath puffs, footprints.
7. **Overrides for the effect layers:**
   - the `AMB` set, density and vx (gusts, slanted rain);
   - a full-screen veil (colour and alpha);
   - `darkHole` with an extra dark overlay;
   - slice-shear heat shimmer;
   - foreground layers drawn after the hero (snow bank, front tombstones, fog, the low clouds under the ferry).
8. **Existing hero tricks the scene must trigger:** `P.flip = .42` (somersault), `P.wsw = .3` (weapon draw), `P.lt = .1` (landing crouch), `P.f` turns, `P.on` / `P.vy` for the air tuck, and the camp kneel pose. **Never `P.dash`.**
9. **Text:** the name card (`spaced()`, `FD` font) for the gate.

## Sound cues (prefix `jrn_`), with what each should sound like

**Climb**
- `climb_wind_loop`: a high, thin mountain wind.
- `climb_grab`: a palm slapping rock with grit.
- `climb_grunt`: a short effort breath.
- `piton_tink`: a bright metal tap.
- `rope_clip`: a carabiner snick.
- `rock_crack`: dry stone cracking.
- `climb_slip`: a scrape and gasp.
- `rope_twang`: a taut rope thrum.
- `pebbles_skitter`: stones clattering away, fading downward.
- `eagle_cry`: a raptor's scream, slightly distant.
- `climb_mantle`: a heave with scraping cloth.
- `boots_grass`: a soft thud on turf.
- `summit_sting`: a short rising horn phrase.

**Snow**
- `snow_wind_loop`: soft wind.
- `snow_step`: a deep crunch.
- `wind_rise`: a howl building up.
- `blizzard_gust`: a huge white-noise whoosh.
- `breath_out`: a heavy exhale.

**Storm**
- `rain_loop`, `wind_loop`.
- `wet_step`: a splash.
- `thunder_far`: a low rumble.
- `lightning_crack`: a sharp, near crack.
- `tree_split`: splintering wood.
- `thunder_roll`: a long roll.
- `fire_hiss_loop`: rain sizzling on embers.

**Cave**
- `flint_strike`: a stone click with a spark.
- `torch_whoomph`: a flame catching.
- `torch_crackle_loop`.
- `crystal_chime`: a glassy ting.
- `rune_hum`: a low magical hum.
- `lava_bubble`: a thick blorp.
- `bat_squeak`: one tiny squeak.
- `bat_swarm`: a roar of wingbeats.
- `torch_flare`: a flame's whoosh up.

**Graveyard**
- `night_wind_loop`.
- `owl_hoot`.
- `gate_creak`: a long rusty hinge.
- `gate_clank`: an iron gate hitting its stop.
- `grave_step`: soft gravel.
- `wisp_chime`: a single eerie glass note.
- `wisp_split`: three notes chiming apart.
- `wisp_whirl`: a breathy circling whoosh.

**Lava**
- `lava_loop`: a deep bubbling rumble.
- `hop`: a light jump breath.
- `land_stone`: boots on basalt.
- `column_groan`: grinding stone sinking.
- `lava_splash`: a thick splash.
- `lava_rumble`: a building rumble.
- `lava_geyser`: an eruption roar.
- `flip_whoosh`: cloth spinning through the air.
- `land_heavy`: a heavy landing with a stone crack.
- `lava_gulp`: something swallowed by lava.
- `ash_step`: a crunchy step on cinders.

**Sky ferry**
- `sky_wind_loop`.
- `sail_flap`: canvas flapping.
- `gust_rise`.
- `sail_whump`: a sail filling with a deep thump.
- `hull_creak`: wood creaking.
- `cloud_rush`: muffled wind.
- `island_reveal`: a bright swell.
- `sail_luff`: canvas going slack.
- `hull_bump`: wood on turf.

**Gate**
- `gate_wind_loop`: low and ominous.
- `brazier_whoomph`.
- `gate_eyes`: a deep, sinister swell.
- `gate_warlord`, `gate_archmage`, `gate_golem`, `gate_necro`, `gate_duelist`, `gate_champion`: per-boss stings, respectively a war drum, an arcane shimmer, a grinding stone core, a choir of whispers, a single rapier ring, a shield clang.
- `weapon_draw`: steel leaving its sheath.
- `name_sting`: a low brass hit.
- `boss_step`: a heavy footfall.
- `banner_unfurl`: cloth snapping open.

**Rest stop**
- `evening_loop`: crickets.
- `fire_crackle_loop`.
- `lantern_clink`.
- `merchant_hail`: a cheerful call or a small bell.
- `path_step`.
- `sit_log`: a soft thump on wood.
- `fire_pop`: a log popping with sparks.

## Timing check

| Scene | Ends at | Limit |
|---|---|---|
| 1 Climb | 7.00 | 7 |
| 2 Snow | 6.00 | 7 |
| 3 Storm | 6.00 | 7 |
| 4 Tunnel + coda | 7.00 | 7 |
| 5 Graveyard | 6.00, or 7.00 with coda | 7 |
| 6 Lava + coda | 7.00 | 7 |
| 7 Ferry | 6.20 | 7 |
| 8 Gate | 5.50 | 7 |
| 9 Rest | 6.10 | 7 |

Every scene is at least 5.5 s, inside the 4 to 7 s journey limit. Beat start times rise within each scene.

# Finishing moves on bosses: game-feel storyboards

Seven finishers, one per weapon besides the sword: spear, axe, bow, daggers, rapier, trident and bare fists. Each one plays when a mini boss or Count Carmine reaches 0 health. Every number below is drawn from base.html 1.4.1: the hero pose variables come from `drawP`/`swingPose`, body sizes from `SC`, `human`, `dGolem` and `drawB`, and effects from the "attack visuals" and "drawing: helpers" sections. This sheet is design only. It contains no game code.

---

## 0. Conventions

- **Units.** All sizes are world units. The hero is about 60 tall. The screen is 800 x 450, the floor is at G = 370, and the bars cover 44 px top and bottom, leaving 362 px between them.
- **Time.** Times are seconds from t = 0, the frame on which the killing blow lands. The scene clock keeps running during a hit-stop. Motion and effects freeze for the hit-stop (`hst`), and the next beat is timed to begin after it ends. So the times listed are wall-clock times, and every total includes its hit-stops.
- **Sides.** `bx` is the boss's centre x. `d` is +1 when the boss is to the hero's right. The hero's start side is "near" and the other side is "far". `gap` is the distance from the hero's feet to `bx`. `r` is the boss's half-width (see the body map).
- **Heights.** `h` is the height above the boss's floor (screen y = floor - h).
- **Hero pose words map onto `drawP` variables:**
  - `ang`: weapon angle in the hero's facing frame (0 forward, -1.57 straight up, +1.57 straight down, ±3.14 behind).
  - `off`: push of the weapon along its own line (thrusts: drawn back is negative, pushed out is positive).
  - `lean`: body tilt, positive is forward (`P.ln`). Values used in the game run from -0.16 to +0.34.
  - `rot`: whole-body roll about the hip point at h 30, the way `P.flip` turns him.
  - `up`/`fwd`: body offset (`dy`/`dx`).
  - `squash`: vertical scale (`sy`).
- **Hand targets** are given as (forward, height) in the hero's frame, with the feet at (0, 0). The front (weapon) shoulder is at (4, 39) and the back shoulder at (-4, 39). An arm reaches about 16.6 from its shoulder, and every target below stays within that.
- **Hero limits that come from the drawing:**
  - Both daggers come from one grip, so one dagger per hand is not available.
  - The bow hand is fixed at (11.5, 36). `off` is the string pull, and `ang` is the aim.
  - A usable shield rides on the back arm: with spear or fists, the back-hand targets are ignored while a shield is carried. See each scene.
- **Leg presets** are the leg sets `drawP` already has. The pose override must be able to name one of them:
  - STANCE: the swing stance, st = 1.
  - CROUCH: the landing crouch, crouch = 1.
  - KNEEL: the smash / plunge-before set (tf -.95, kf 1.5, tb .45, kb 1.25).
  - PLANT: the plunge-after set (-.6, 1.2, .35, 1).
  - TUCK: the jump tuck, tk = 1.
  - SCISSOR: the air-swing scissor, u = 1.
  - RUN(phi): one frame of the run cycle.
  - IDLE.
- **Weapon colours** come from `WP[].lc` and `hc`:

  | Weapon | Colour |
  |---|---|
  | spear | `#ffe45e` |
  | axe | `#ffa040` |
  | bow | `#9dff7a` |
  | daggers | `#c58bff` |
  | rapier | `#ff7a92`, deep `#ff2d55` |
  | fists | `#f4f0ff` light, `#ffd9a0` heavy |
  | KO gold | `#ffd24a` |

  The trident has no entry in base.html. This sheet uses two placeholders:
  - **TRC** `#2ad4b4`: sea-teal, for water.
  - **TRL** `#f0ecff`: violet-white, for lightning.

  Both are deliberately kept off the parry-blue `#46cdff` (`TELC.w`), so nothing in the scene reads as "parry this". Replace them with whatever the trident feature picks.

### What each scene owns (kept distinct from each other and from the sword)

| Scene | Axis of motion | Hits | Payoff shape |
|---|---|---|---|
| Sword (the model) | rush around the body | many slashes | stillness, then the body comes apart along the cut lines |
| Spear | straight forward, horizontal | 9 machine-gun jabs + 1 | a beam of light runs through and out the back, then the body slides off the spear |
| Axe | a spin in place, then a horizontal launch | 1 | the boss is batted off across the screen; a distant crash comes late |
| Bow | from range, backwards | 3 marks + 1 | lines of light join the marks, then a chain of detonations |
| Daggers | all around (the hero blinks) | 6 stabs + a pass | six frozen shadows shatter at once into an X; the body sinks into its own shadow |
| Rapier | one dash in, then the hero turns away | 1, unseen | nothing happens... click... a pinhole of light |
| Trident | vertical, from the sky | 1 dive | lightning strikes the trident, then a dive, then a wave of water from inside |
| Fists | rhythm, then straight up | 7 punches + 1 | the uppercut launches the boss, and both thrown daggers fly home into the hand |

---

## 1. The body map: where the head, core, weak spots and hole are

Every point is given as (forward toward the hero, height above the floor), at the boss's drawn size: human minis are scaled by `SC`, the golem by 2.1, and the Count is unscaled. The table also records the state each body is always in at 0 health.

**Human minis.** The anchors come from `human()`: head at `hy`, torso from SHY to -14.6, knee at hip+8, the near shoulder at (w2-3.4, SHY+1.6) and the weapon hand at (8, 24+tall). All are multiplied by `sc`.

| Boss (sc) | r | top | head | chest (= heart) | near shoulder | front knee | weapon hand | at 0 health |
|---|---|---|---|---|---|---|---|---|
| Warlord (1.75, wide) | 22 | 108 | (2, 83) | (2, 51) | (16, 63) | (6, 16) | (14, 49) | phase 2, banner on his back |
| Archmage (1.25, robe) | 12 | 92 with hat | (1, 54) | (1, 31) | (8, 40) | robe: hem (5, 6) | (10, 30); staff orb about (40, 30) | phase 2, 3 rune stones orbiting |
| Necromancer (1.3, robe) | 13 | 75 | (1, 57) | (1, 33) | (8, 41) | robe: hem (5, 6) | (10, 31); orb about (42, 31) | phase 2, 2 skull wisps |
| Duelist (1.2) | 11 | 70 | (1, 52) | (1, 30) | (7, 38) | (4, 11) | (10, 29) | phase 2, scarf |
| Champion (1.6, wide) | 20 | 99 | (2, 76), visor | (2, 46) | (15, 58), pauldron gap | (6, 14) | (13, 45) | phase 3: **no shield** (cast aside in phase 2), burning plume |

**The golem.** `dGolem` ×2.1. r 38, top 122.

| Point | Where |
|---|---|
| Core | (2, 55), radius 8 with a halo of 27. At 0 health it is **always orange `#ff8a3a`** (phase 2). |
| Head block | from (-12, 86) to (15, 109); its eyes at (2..7, 101) |
| Near crack | (17, 80) to (10, 63) |
| Far crack | (-21, 76) to (-8, 59) to (-17, 42) |
| Shoulders | (±36, 76) |
| Fists | (±36, 25) |

It can die mid-roll, when its picture is a ball. The shared frame unrolls it (`roll = 0`) at t = 0.

**Count Carmine.** `drawB`, unscaled. He hovers: his origin `B.y` sits 34 above the floor (`B.base = G - 34`). r 14, top 86 (the collar wings).

| Point | Where |
|---|---|
| Head | (0, 79) |
| Ruby on the cravat (= heart) | (0, 66). It is a 1.5 dot in the drawing. |
| Rapier hand | (10, 52); the blade is about 60 long |
| Cape | behind him, x -4 to -48, h 10 to 68 |
| Hem of the legs | h 4 |

He is always in phase 3 at 0 health: three bats circle him (orbit radius 36 around h 48 ± 12) and a red halo glows behind him.

**Definitions used by the scenes.**

| Body | "Weak spots" (bow, 3 marks) | "Core" / kill point | "The hole" (rapier) |
|---|---|---|---|
| Warlord | near shoulder, front knee, weapon hand | chest | a pinhole in the chest |
| Archmage | near shoulder, staff orb, head (hat brim) | chest | chest |
| Necromancer | near shoulder, staff orb, head (hood) | chest | chest |
| Duelist | near shoulder, front knee, mask | chest | chest |
| Champion | pauldron gap, front knee, visor | chest | chest |
| Golem | near crack, far crack, head eyes | the glowing core | straight through the core, whose light goes out |
| Count | his **three circling bats** (his familiars, which are pinned and burst) | the ruby on his cravat | through the ruby |

The trident's "head or core" is: humans the **crown of the head** from above, the golem **its core**, the Count **the ruby**.

### How bodies leave (shared fall styles)

- **FALL-BACK / FALL-FORWARD** (humans): the picture rotates about its feet by ±1.45 rad over 0.35 s, easing in so it accelerates. At contact it bounces 0.08 rad and settles. Dust `debris(th.dirt[0], 10)` rises where the head lands. Then alpha goes 1 → 0 over 0.4 s while the picture sinks 6.
- **CRUMBLE** (golem):
  1. The core goes dark (colour → `#3a4046`) over 0.15 s.
  2. The picture squashes to y 0.55 and sinks 20 over 0.4 s.
  3. `debris('#8a9098', 24)` from the body centre, plus 5 big chunks (debris size 8–10) and 6 smoke puffs.
  4. Fade-out over 0.3 s.
- **The Count** never simply falls: each scene gives him his own exit. All of them end with a 0.6 s version of his existing `dying` fade: alpha → 0, with crimson sparks at 14 per second.

---

## 2. The shared frame (all seven scenes)

| t | What happens |
|---|---|
| 0.00 | **KILL.** The killing blow's own hit-stop runs (0.10). The boss flashes white (`hf` 0.12), shake 8, flash 0.15. `sfx fin_start` (a deep "thoom" with a reversed swell). The fight freezes. `eshots`, `zones` and `timers` are cleared and other foes vanish, which is the clean-up `miniDown` already does, moved to t = 0. The hero cannot be hurt from here on. |
| 0.00–0.25 | **BARS IN.** Two black bars ease out to 44 px each. The zoom eases from 1.00 to Z = 1.25 over 0.30, centred on the midpoint between the hero's chest and the boss's chest; each scene then moves it. |
| 0.00–0.15 | **SETTLE.** The hero reaches the scene's start mark. If the gap is off by more than 12, he dashes (lean .26, alpha .85, 2 afterimages, `streak` white w 4 t .15, `sfx fin_step`); otherwise he shuffles in 2 RUN frames. An airborne hero drops to the floor in the same 0.15. A mini drops to its floor; a rolling golem unrolls. The Count stays at his hover height. |
| ... | The scene's own beats. Each has exactly **one still beat** (0.25–0.45 s) just before its payoff, and the **payoff lands between 1.2 and 2.1 s** in every mini version. |
| KO beat | **KO STAMP** = `ring(chest, 160, '#ffd24a')` + `ring(chest, 90, '#ffffff')` + `debris(chest, '#ffd24a', 24)` + `sfx fin_ko`. This is exactly `miniDown`'s stamp: it becomes the family chord that ends every finisher. **`miniDown`'s shake 20 / flash .45 / hit-stop .15 and `check()`'s shake 20 / flash .5 / hit-stop .2 do not fire separately.** The scene's payoff numbers replace them, so nothing doubles. The text "Count Carmine falls!" is said on the Count's KO beat. |
| end - 0.35 | **BARS OUT** over 0.35, and the zoom returns to 1.00 over the same 0.35. |
| end | **HAND-OFF.** Control returns. A mini's bookkeeping runs: the chest drops at the boss's original `o.x` (the scene moves only pictures, never `o.x`), the "... is defeated! A chest drops" message shows, and the materials drop. `kill()`'s fading ghost of the boss is **not** pushed, because the scene owns the body's exit. For the Count, `mode = 'win'` is set at the scene's end; the 2.4 s `dying` fade is replaced by the scene. |

**Skip (Enter, any time after 0.15):** jump straight to the end state. The boss is gone and the KO stamp fires once, with shake 8 and `fin_ko`, so a skip still lands like a kill. The bars go out in 0.2, then the hand-off runs.

**`noScene()`:** no scene at all. The old death runs exactly as it does today, except that the fists' end state (both daggers back in hand) is still applied.

**The hero is never moved onto empty ground.** Every mark is clamped to [30, WW-30]. Every scene ends with the hero on his start side, at or behind his start mark. If a scene needs room behind the boss or behind the hero and a world edge is closer than that, the boss's *picture and `bx`* slide away from the edge, up to 90, during the bars-in. The zoom hides it, and `o.x` stays where it was for the chest.

**Feel rules for the fiftieth viewing:**
- **Hit-stops:** 0.025–0.04 on barrage hits, at most 0.20 on the payoff, and at most 0.45 in total per scene.
- **Shake:** 3–6 on barrage hits, 14–22 on the payoff, 10–12 when a body lands. **Flash:** only on the payoff (0.3–0.5), plus the trident's lightning (0.25).
- **Zoom kick:** add 0.02–0.08 to the zoom for 0.10 s, then ease back. Every hit that matters gets one.
- **Variation:** barrage targets, angle jitter (±0.04) and impact rotations are seeded per scene with `hsh(seed, k)`. Sound pitch varies ±5%. No two showings are identical frame for frame.
- **Readability:** the kill point always flashes in the weapon's colour plus white. The smallest mark worth drawing is a `star4` of radius 3. Streaks are at least 3 wide.

---

## 3. Spear: "Thousand Needles"

**The memorable image.** A spray of small yellow stars pocks the boss's whole front, then one beam of yellow light runs clean through its chest and 200 units out the back, while the hero is frozen at the end of a lunge with the boss hanging on the spear.

**Length:** 3.20 s (Count 4.00 s). **Start mark:** gap = r + 112, which puts the spear tip at rest 8 short of the body and lets a jab reach 30 inside it. **Zoom:** Z 1.25.

**Beats:**

- **0.15 SET** (0.25 s)
  - **Hero:** at the mark, facing d. Legs STANCE, lean +.10. Spear held two-handed: `ang` aimed at the chest, `off` -12 (cocked). Back hand on the shaft 14 behind the front hand; if a shield is carried, the shield stays at the chest instead. At 0.35 a glint appears at the tip (`star4` white r 4 + `halo` lc r 8).
  - **Body:** draw-state idle, picture frozen.
  - **Sound:** `fin_spear_set` (a twirl and a stamp).
- **0.40 BARRAGE** (0.90 s): **9 jabs, one every 0.10 s.**
  - **Hero, each jab:**
    - `ang` = atan2 from the front shoulder to target k, clamped to [-0.55, +0.45], plus seeded jitter.
    - `off` goes -10 → +30 in 0.035 (ease-out), holds 0.015, then returns to -8 in 0.05.
    - Lean alternates +.14 / +.08. The hero creeps forward 1.5 per jab (13.5 in all).
    - The game's own thrust motion blur (2 faded copies of the weapon) shows on every jab.
  - **Targets, in order:** chest, near shoulder, front knee, head, weapon hand, belly (h = 0.3·top), chest high (chest + 8), near shoulder, chest. The golem and the Count use their own body-map points.
  - **Effects, at each hit (0.035 after the jab starts):**
    - `thrustFx(hand, ang, L = reach to target, lc)`.
    - `impact(target, lc, small, a = ang, s .8)` and `spark(target, lc, 4)`.
    - The boss flashes (`hf` .05) and jolts 2 back, returning in 0.06.
    - A **jab mark** stays on the body: a `star4` lc r 3 that fades over 0.7 s and moves with the body. After a few jabs, a constellation of marks shows the whole front was hit.
  - **Every 3rd jab:** `hst` .03, shake 3, zoom kick +.02.
  - **Body:** draw-state `stagger` from the 3rd jab (rocked back), repainted once.
  - **Camera:** the zoom creeps 1.25 → 1.32.
  - **Sound:** `fin_spear_jab` ×9, pitch rising from 1.00 by +0.05 per jab (a rattle that speeds up in the ear).
- **1.30 COCK: the still beat** (0.25 s)
  - **Hero:** yanks back. `off` -22, lean -.10, fwd -6 (rocking onto the back foot). `ang` aimed at the kill point (the chest). The heavy wind-up glow gathers at the tip: `halo` lc r 6 → 22 and `star4` white r 2 → 7, the game's own heavy-charge look.
  - **Body:** nothing moves; the jab marks still glow.
  - **Sound:** `fin_spear_charge` (a rising whine, 0.25 s).
- **1.55 PIERCE** (0.08 s)
  - **Hero:** lunges 40 forward in 0.06, leaving 2 hero afterimages (alpha .35 / .2). Pose = the Lunge skill: `ang` aimed, `off` +52, lean +.22, legs STANCE.
  - **Body:** **pierced** at the kill point. A hole of r 4 opens. The part of the spear that overlaps the body is drawn at 35% alpha so it reads as *inside*, and the spearhead shows clear out the back.
  - **Effects:**
    - `streak(hand → kill point + 230 along the line, lc, w 9, t .35)`.
    - `thrustFx` from the hand, with L reaching the exit + 60.
    - A big white `impact` at the entry, and a big lc `impact` (s 1.3) at the exit.
    - `ring(exit, 90, lc)`, and `spark(exit, lc, 14)` thrown out the back along d.
    - Flash .35, `hst` .16, shake 14, zoom kick +.06.
  - **Sound:** `fin_spear_pierce` (a sharp "shunk" with a whistling tail).
- **1.80 SKEWERED** (0.40 s)
  - **Hero:** frozen in the lunge.
  - **Body:** raised 4 on the spear and tilted 0.08 back. Light leaks from the exit hole: `halo` lc r 10–14, pulsing at 12 Hz.
  - **Camera:** the zoom drifts to 1.36 toward the kill point.
  - **Sound:** `fin_spear_ring` (a high metal ring).
- **2.20 RELEASE** (0.35 s)
  - **Hero:**
    - Rips the spear out: `off` +52 → 0 in 0.12, fwd back to the start mark - 10, two RUN frames, lean -.06.
    - Spins the spear one full turn in front of him (`ang` + TAU in 0.22) with the back hand free.
    - Plants it upright: `ang` -1.57, grip at (10, 34), slid down so the butt touches the floor.
  - **Body:** slides off the spear and FALL-BACK.
  - **Sound:** `fin_spear_rip` at 2.20, `fin_spear_plant` at 2.55 (a wooden thump).
- **2.55 KO STAMP** as the body lands. Shake 10.
- **2.85 BARS OUT. 3.20 END.**

**Golem.**
- The jab targets are its cracks, shoulders, fists and head. The kill point is the core.
- It is too heavy to lift on the spear: the lunge stops after 30, not 40, with a heavier `hst` .20.
- On the pierce the core flares white for 0.1, then a beam of core-orange light pours out of the exit hole through the hold.
- RELEASE → CRUMBLE.

**Count Carmine (4.00 s).**
- **His last parries:** jabs 1–3 are parried. His rapier flicks to meet each one (rapier override: `ang` -0.3, then +0.2, then -0.5). Each parry gets `parryFx(meet point)`, a white star, and `sfx fin_spear_parried` (a clang). There is no hit mark and no boss jolt.
- Jab 4 knocks his rapier up to -2.2, and jabs 5–9 land as normal.
- **The pierce rises:** the ruby is at h 66, above the hero's head, so the hero hops up 16 and `ang` ≈ -0.25.
- **The skewer hold lasts 0.60:** eight bats (`dBat`) pour out of the exit hole and away along d, spreading upward, and his eye halo dims to nothing.
- **Release:** he slides off and runs the 0.6 `dying` fade in the air. The KO stamp is in crimson `#ff2d55` plus gold.
- **Timings:** barrage 0.40–1.30, cock 1.30, pierce 1.55, hold 1.80–2.40, release 2.40, gone at 3.20 (KO 2.60), bars out 3.65, end 4.00.

**End state.** The hero stands at the start mark - 10, facing d, with the spear planted upright in his hand (his normal rest pose returns once control does). The boss is gone, and the hand-off follows.

**Needs:** jab marks that ride on the body picture, the 35%-alpha "inside the body" section of a weapon, hero afterimages, and the Count's rapier override.

---

## 4. Axe: "Home Run" (invented; the axe had no brief)

**The memorable image.** The hero, spun into a blazing orange wheel, connects with a rising swing and the boss sails off across the screen trailing fire. Half a second later, far away, a column of fire and dust goes up where it lands.

The heaviest weapon gets one blow and the biggest *distance*. It stays on the ground, so it does not borrow the trident's air, and it ends in a launch rather than the sword's pieces.

**Length:** 3.10 s (Count 4.40 s). **Start mark:** gap = r + 64 (the axe head is about 60 from the grip). **Zoom:** Z 1.25, opening to 1.05 for the flight. **Room:** none needed: the boss flies as a picture only.

**Beats:**

- **0.15 DIG IN** (0.25 s)
  - **Hero:** legs CROUCH, squash .92, lean -.12. The axe drags back and low: `ang` -.3 → 2.6, so the head trails behind his heels and scrapes the floor. Back hand on the haft (10 below the front hand).
  - **Effects:** at 0.30, `debris(th.dirt[0], 6)` where the head scrapes.
  - **Sound:** `fin_axe_heave` (a grunt-like scrape).
- **0.40 SPIN-UP** (0.55 s): **two full turns in place.**
  - **Hero:**
    - The body spins by flipping the facing-scale, the way the game's `spin` swings draw it: the `spin` value goes 0 → 2·TAU, accelerating.
    - The axe is held out flat (`ang` 0) at waist height.
    - He drifts 8 toward the boss over the two turns. Legs STANCE.
  - **Effects:**
    - Each half turn lays a spin crescent (`crescent(0, 35, R 52, ...)`, lc, ys .3, the Whirl trail).
    - The second turn's crescent is drawn with the white inner layer and has `spark(lc, 4)` embers.
    - A dust ring skims the floor: `ring(feet, 60, th.dirt[0])` at 0.65.
  - **Camera:** steady.
  - **Sound:** `fin_axe_whirl` ×2 (whoosh, whoosh, the second louder).
- **0.95 COIL: the still beat** (0.30 s)
  - **Hero:** the spin stops dead, side-on, his back almost to the boss. Lean -.16, legs CROUCH. The axe low behind him: `ang` 2.7, head near the floor, both hands on the haft. A fire gathers on the head: `halo` lc r 8 → 30, `star4` white r 3 → 9, `pillar(axe head, 18, 40, lc, .6)` flickering. Nothing else moves.
  - **Body:** draw-state `stagger`, frozen.
  - **Sound:** `fin_axe_coil` (a deep breath of fire, rising).
- **1.25 SWING** (0.08 s)
  - **Hero:** a rising golf swing. `ang` 2.7 → -2.2 in 0.08, sweeping low-front-high. Lean -.16 → +.30, up 6 (he comes off his heels).
  - **Effects:**
    - `crescent(shoulder, R 58, 2.7 → -2.2, lc, ys 1, th .5)` with the white inner layer.
    - Contact at the boss's belly (h = 0.35·top): a big lc `impact` plus a big white one.
    - `ring(contact, 130, lc)` and `ring(contact, 80, white)`, `spark(lc, 18)`.
    - Flash .45, `hst` .20 (the longest in the game: the axe's weight), shake 20, zoom kick +.08.
  - **Sound:** `fin_axe_smash` (a huge crunch and boom).
- **1.53 FLIGHT** (0.45 s)
  - **Body:** the picture launches away from the hero along a parabola: 360 sideways along d and up to h 140, spinning 1.5 turns (rot + 3π, ease-out). It shrinks to scale 0.8 as it goes, a cheap sense of distance. A fire trail follows: `streak` segments every 0.04 (lc, w 6, t .25), and `spark(lc, 2)` per segment.
  - **Hero:** holds the follow-through: `ang` -2.2, lean +.30, legs STANCE with the back heel up.
  - **Camera:** the zoom eases 1.25 → 1.05 and slides 120 along d so the flight is seen, without chasing the boss.
  - **Sound:** `fin_axe_fly` (a falling whistle, getting quieter).
- **1.98 DISTANT CRASH** (0.35 s): the body lands where the parabola meets the floor. If that is past the world's edge or off-frame, the crash happens at the frame's edge on the floor instead. Its picture is gone at the moment of contact.
  - **Effects:** `pillar(land x, floor, 50, 200, lc, .9)` + a white `pillar` 16 wide, `blast(land x, 110, lc)`, cracks. Shake 12, not 20, because it is far away.
  - **The KO stamp** fires at the crash, at the landing point.
  - **Sound:** `fin_axe_crash` (a distant boom with a 0.1 s delay feel) + `fin_ko`.
- **2.35 REST** (0.40 s)
  - **Hero:** brings the axe down and over onto his shoulder (`ang` -2.2 → -2.5 rest, `off` -4, so the haft lies over the shoulder and the head sits behind it). Lean +.30 → -.04, legs STANCE → IDLE. A puff of steam rises off the axe head (3 smoke particles).
  - **Camera:** returns toward the hero.
  - **Sound:** `fin_axe_shoulder` (a thunk on the shoulder).
- **2.75 BARS OUT. 3.10 END.**

**Golem.**
- Too heavy to fly far: the flight is 200 sideways and h 60, with 0.5 turns.
- It **bounces once** at 1.85: a crater `blast(70, '#8a9098')`, shake 10, and its picture squashes to 0.7 for 0.06.
- It skids 40 more and breaks apart at the second impact (2.05): CRUMBLE at speed, debris thrown along d.
- The KO stamp fires at the second impact.
- Same total length.

**Count Carmine (4.40 s): his last guard.**
- **At COIL** (0.95) he raises his rapier across his body to block (rapier override: hand (6, 40), `ang` 1.2, blade slanting down-front).
- **At the SWING** (1.25) the axe meets the rapier instead of his belly: `parryFx(meet)`, `spark(white, 16)`, `hst` .12, `sfx fin_axe_clash`.
- **STRAIN** (1.37–1.67): the hero's swing is stuck at `ang` 1.0, trembling ±.05 at 30 Hz. Sparks spray from the contact point (3 every 0.04). The Count is pushed back 10. `sfx fin_axe_strain` (grinding metal).
- **1.67 SNAP:** his rapier breaks. Two pieces (lines 2.6 wide, pink with a white core, 30 long) spin away to both sides and fall to the floor, where they lie until the end. `sfx fin_axe_snap`. The swing completes (`ang` 1.0 → -2.2 in 0.06) with the full contact effects from the SWING beat.
- **1.80 FLIGHT** as above, crimson + orange trail, and **he flies out of frame** across the hall.
- **2.30 CRASH** at the frame's edge: `pillar` crimson + lc, `blast` lc. Then **twelve bats** burst back across the frame from the impact point, scattering up and away: they are his body leaving.
- **Timings:** "Count Carmine falls!" and the KO stamp (crimson + gold) at 2.30. Rest 2.90–3.30, bars out 4.05, end 4.40.

**End state.** The hero stands at the start mark + 8, facing d, axe on his shoulder (his rest pose returns with control). The chest drops at the boss's original `o.x`, not where it crashed.

**Needs:** whole-picture flight (offset + rotation + scale), the Count's rapier override with hand position, loose prop lines (the rapier pieces), and a camera that slides along d.

---

## 5. Bow: "Constellation"

**The memorable image.** Three glowing green arrows stand in the boss's weak spots, joined by thin lines of light into a triangle. The hero, on one knee, draws the fourth arrow at its heart.

**Length:** 3.20 s (Count 4.40 s). **Start mark:** if the gap is less than r + 110, the backflip below carries him to it. Otherwise he stays where he is, clamped to r + 260 so the boss stays in frame. **Room:** 60 behind the hero for the backflip; if that room is missing, the flip goes straight up. **Zoom:** Z 1.20, centred on the midpoint.

**Beats:**

- **0.15 BACKFLIP** (0.40 s)
  - **Hero:** leaps 60 back and up to h 46 with one backward somersault (`rot` 0 → -TAU). Legs TUCK, bow held with aim 0.
  - **Sound:** `fin_bow_flip` (a cloth whoosh).
- **0.55 THREE SHOTS IN THE AIR** (0.66 s)
  - **Hero:** hangs, drifting down from h 46 to h 34. This is stretched air time, not physics. Legs SCISSOR, using the game's lean-back air bow pose (lean -.16, kick ×1.6).
  - **Shot k (k = 0, 1, 2) at 0.55 + 0.22·k:**
    - Draw over 0.08: `off` 0 → 12, aim = atan2 to weak spot k.
    - Loose: kick -.16, `off` → 0.
  - **Effects, per shot:**
    - The arrow flies for 0.06: `streak(bow → spot, lc, w 3, t .12)` with the arrow drawn travelling.
    - On arrival, **the arrow sticks**: drawn at its flight angle (shaft 18 `#d9b27a`, red fletching, the same style as the stuck-dagger props) and riding on the body for the rest of the scene.
    - `impact(spot, lc, small)`.
    - **A reticle:** a green ring r 11 → 6 in 0.1, then staying, pulsing (r 6 ± 1 at 8 Hz) with `halo` lc r 10.
    - The boss flashes (`hf` .05) and jolts 3 back. `hst` .04, shake 3.
  - **Sound, per shot:** `fin_bow_draw`, then `fin_bow_loose` (a "thwip"), then `fin_bow_hit` (a "thock") at pitches 1.0 / 1.1 / 1.2.
- **1.21 LAND** (0.14 s)
  - **Hero:** lands in CROUCH and skids 8 back, with 4 dust particles.
  - **Sound:** `fin_bow_land` (a soft skid).
- **1.35 THE DRAW: the still beat** (0.35 s)
  - **Hero:** KNEEL legs. Bow tilted +.10. The heavy draw: `off` 15.6 with the charge glow `chg` 0 → 1, recoloured to lc and white instead of the game's red.
  - **Effects:**
    - The reticles link up. Thin lines of light (lc, 1.5 wide, alpha .7) draw themselves 1 → 2 → 3 → 1 in 0.2 s.
    - Then a line runs from each corner to the KILL POINT in 0.15 s, and there **a fourth, larger reticle** closes (r 14 → 8, white + lc).
    - Nothing else moves.
  - **Camera:** the zoom eases 1.20 → 1.32, centred between the bow and the kill point.
  - **Sound:** `fin_bow_charge` (a creaking string and a rising tone), and `fin_bow_lock` (a click) when the fourth reticle closes at 1.65.
- **1.70 LOOSE** (0.08 s)
  - **Effects:**
    - `streak(bow → kill point + 40, lc, w 7, t .3)` with a white core streak w 3.
    - `thrustFx` along the line.
    - The big arrow sticks at the kill point, drawn 1.4× size.
    - A big lc `impact` and a big white one.
    - Flash .30, `hst` .14, shake 12, zoom kick +.06.
  - **Hero:** follow-through: bow arm out, string hand flung back past the ear (back hand at (-10, 46)), lean -.06.
  - **Sound:** `fin_bow_pierce`.
- **1.90 BEAT** (0.15 s): nothing moves. The four reticles flare white.
- **2.05 DETONATE** (0.30 s)
  - **Effects:**
    - The reticles burst in the order 1, 2, 3, 4, 0.06 s apart. Each burst is `impact(spot, lc, small)` + `ring(spot, 40, lc)` + `spark(spot, lc, 8)`, and each arrow vanishes with its burst.
    - The 4th burst is big: a big white `impact`, `ring` 120 lc, `ring` 70 white, `halo` r 50. Shake 14, `hst` .10.
    - **The KO stamp** fires on the 4th burst.
  - **Body:** FALL-FORWARD.
  - **Sound:** `fin_bow_burst` ×3 (pop pop pop, rising), then `fin_bow_burst_big` + `fin_ko`.
- **2.45 FLOURISH** (0.40 s)
  - **Hero:** stands (KNEEL → STANCE). The back hand touches the quiver at (-7, 40) and returns. Bow to rest (aim 0).
- **2.85 BARS OUT. 3.20 END.**

**Weak spots** are listed in the body map. On the casters, the shot into the **staff orb** shatters it: `spark(orb colour, 10)` and its halo goes out (draw flag "orb off", or a black-out circle over it).

**Golem.**
- Each arrow makes its crack glow: the crack line is redrawn in core-orange, 2 px with a halo, brightening.
- The triangle links the cracks, and the kill point is the core.
- On the detonation the core turns white and **six new cracks** run out from it over 0.1 (straight orange lines, 20–35 long), then CRUMBLE.

**Count Carmine (4.40 s): the dawn arrow.**
- **His three weak spots are his three circling bats.**
  - Each shot pins one bat in its orbit. The bat bursts into `spark('#ff2d55', 10)`, and his drawing then shows one bat fewer (3 → 0).
  - The reticle stays where the bat died.
- **The fourth arrow is gold-white** (`#fff2b0`): the charge glow and the streak are dawn light, not green.
- **On the detonation, dawn falls on him.**
  - `pillar(bx, floor, 70, 450, '#fff2b0', .9)` with a white core 24 wide, from the top of the frame, for 0.9 s.
  - He flashes white at 15 Hz.
  - From 2.55 to 3.15 he **burns away from the hem upward**. His picture is cut by a horizontal line rising from h 4 to h 90; everything below the line is gone, and the line is edged with gold sparks (3 every 0.03).
  - `sfx fin_bow_dawn` (a choir-like swell), then `fin_bow_burn` (a hiss).
- **Timings:** draw 1.35–1.70, loose 1.70, detonate 2.05–2.35 (KO stamp crimson + gold, "Count Carmine falls!"), dawn 2.35–3.25, flourish 3.25–3.65, bars out 4.05, end 4.40.

**End state.** The hero stands at his landing spot (start - 60 + 8 when he flipped), facing d, bow at rest.

**Needs:** stuck-arrow props riding on the picture, reticles and linking lines, a draw flag for the orb and for the Count's bat count, and a progressive horizontal cut.

---

## 6. Daggers: "Six Shadows"

**The memorable image.** Six purple afterimages of the hero ring the boss, each frozen mid-stab. Then they all shatter at once and a purple X is cut across the body.

**Length:** 3.20 s (Count 4.20 s). **Start mark:** gap = r + 20. **Zoom:** Z 1.28, centred on the boss (the action is all around it).

The hero uses the daggers' own poses (`stab2`, `cross`, the plunge thrust). Both blades come from one grip, as the game draws them.

**Beats:**

- **0.15 SINK** (0.20 s)
  - **Hero:** CROUCH, squash .90. Daggers turned to a reverse grip (`ang` 1.9, blades pointing down and back). At 0.30 his alpha goes 1 → 0 in 0.08, leaving a puff of 8 purple smoke particles (`rgba(60,30,90,.4)`, size 10, the `blast` smoke recipe).
  - **Sound:** `fin_dagger_vanish`.
- **0.35 BLINKS** (6 × 0.16 s): blink k starts at 0.35 + 0.16·k.
  - **Hero:** appears at position k in that position's stab pose, holds 0.10 (the stab lands 0.04 in), then vanishes. On leaving, he leaves an **afterimage**: a copy of him in that pose, tinted lc, alpha .5 easing to .35, which **stays until the finale**.
  - **Between positions:** `streak(previous chest → next chest, lc, w 5, t .18)`.
  - **Positions** (r = the half-width; every position faces the boss; far-side positions may hang over empty space because the hero is there for only 0.1 s):

    | k | Side, x from `bx` | h | Pose |
    |---|---|---|---|
    | 1 | near, r + 20 | 0 | STANCE; `stab2` forward, `ang` -.14, `off` 20, lean .20 |
    | 2 | far, r + 20 | 0 | CROUCH; low stab to the knee, `ang` .30, lean .25 |
    | 3 | near, r + 14 | 0.5·top | SCISSOR; stab down into the shoulder, `ang` .75, `rot` .15 |
    | 4 | far, r + 14 | 0.45·top | TUCK; rising stab into the side, `ang` -.5, `rot` -.10 |
    | 5 | over the head (0.2·r toward far) | top + 12 | TUCK; the plunge thrust straight down, `ang` 1.3, `off` 18, lean .34 |
    | 6 | far, r + 20 | 0 | KNEEL; heart stab, `ang` -.3, `off` 20, lean .28 |

  - **Effects, each stab:** `impact(stab point, lc, small)`, `spark(lc, 6)`. The boss flashes (`hf` .05) and jolts 3 away from the stab. `hst` .03, shake 4 (6 on stab 5).
  - **Body:** draw-state `stagger` from stab 2.
  - **Camera:** steady.
  - **Sound:** `fin_dagger_blink` (a soft "fft") on each appearance, and `fin_dagger_stab` on each stab, pitch 1.00 → 1.25.
- **1.31 PASS** (0.06 s)
  - **Hero:** from position 6 (far side) he cuts **back through the body to the near side**. He lands at near, r + 34, on the floor, *back turned to the boss* (facing -d), crouched low with both blades trailing back toward it (`ang` 2.6, front hand at (10, 24)).
  - **Effects:** `streak(far → near through the chest, lc, w 7, t .4)` with a white core. No impact yet.
  - **Sound:** `fin_dagger_pass` (a long thin "shhhk").
- **1.37 STILL: the still beat** (0.38 s)
  - Nothing moves. The six afterimages hold, and the boss is frozen in `stagger`.
  - **Camera:** the zoom drifts 1.28 → 1.33.
  - **Sound:** one drip-tick `fin_dagger_tick` at 1.55.
- **1.75 FINALE** (0.25 s)
  - **Hero:** flicks both blades once (`ang` 2.6 → 1.9, a snap of the wrist).
  - **Effects:**
    - The afterimages **shatter in order 1 → 6, 0.03 s apart**. Each becomes `spark(lc, 10)`, and a small `impact` lands at its stab point.
    - At 1.93 a **big X** is cut across the boss: the `cross` trail pair, centred on the chest, R = 0.55·top, lc with the white inner layer, drawn in 0.05 and fading over 0.3.
    - A big white `impact`. Flash .30, `hst` .15, shake 14, zoom kick +.06.
  - **Sound:** `fin_dagger_shatter` (a glassy cascade), then `fin_dagger_cross` (a double "shing" over a bass hit).
- **2.00 SINK INTO SHADOW** (0.50 s)
  - **Body:** the floor ellipse under the boss darkens into a purple pool (rx r + 16, ry 6, `rgba(60,20,90,.6)`). The picture sinks 0.6·top into it over 0.45 (easing in), clipped at the floor line so it truly goes *down*. Purple smoke rises.
  - **The KO stamp** fires at 2.20.
  - **Sound:** `fin_dagger_sink` (a low gulp) + `fin_ko`.
- **2.45 SHEATHE** (0.40 s)
  - **Hero:** turns to face d. Spins the daggers once (`ang` + TAU in 0.2) and the weapon goes to "stowed", into the sheaths at his hip. The pool fades.
  - **Sound:** `fin_dagger_sheathe` (a double click).
- **2.85 BARS OUT. 3.20 END.**

**Golem.**
- The positions use r 38 and top 122.
- The stab points are its joints: the near shoulder, the far fist, the near crack, the far crack, the head and the core.
- Stone does not sink: after the X it CRUMBLEs.

**Count Carmine (4.20 s): eight shadows and a failed escape.**
- **Eight blinks**, one every 0.14 s (0.35–1.47). Two extra positions are in the air beside his head (h 90, near and far).
- **The pass** at 1.47, and the still beat 1.53–1.80.
- **1.80 he tries to flee as bats.** His picture flickers (his own `tp` look: alpha .2–.5 at 30 Hz) and six bats peel off him.
- **2.10:** the afterimages shatter, and **each shatter's spark line shoots to one bat**. The bats burst crimson and drop. Then the X, crimson inside purple.
- **2.40:** his flicker stops. He drops from his hover to the floor (0.25, easing in) and runs the 0.6 `dying` fade into ash. The KO stamp (crimson + gold) and "Count Carmine falls!" come at 2.40.
- **Timings:** sheathe 3.20–3.60, bars out 3.85, end 4.20.

**End state.** The hero stands on the near side at r + 34 from `bx`, facing d, daggers sheathed.

**Needs:** up to 8 tinted hero afterimages held over time, a picture clipped at the floor line, a purple pool ellipse, and the Count's `tp` flicker as a draw-only look.

---

## 7. Rapier: "Pinhole"

**The memorable image.** The boss stands unbothered, still breathing, while the hero turns his back and slides the rapier home. On the **click**, a pinpoint of white light opens in the boss's chest.

**Length:** 2.85 s (Count 4.60 s). **Start mark:** the gap stays as it is, clamped to [r + 110, r + 200], because the dash covers the distance. **Front mark:** gap = r + 18, right in front of the boss, as the owner asked. **Zoom:** Z 1.25.

**Beats:**

- **0.15 SALUTE** (0.30 s)
  - **Hero:** narrow stance (legs STANCE at st .5), lean -.04.
    - Rapier up to his face (`ang` -1.45, grip at (8, 44)) for 0.12.
    - Then en garde: `ang` aimed at the chest, `off` -6. The back hand is raised behind his head at (-9, 52), the fencer's balance arm.
  - **Effects:** a glint runs to the tip, `star4` white r 5, at 0.40.
  - **Sound:** `fin_rapier_salute` (a swish and a "ting").
- **0.45 DASH** (0.06 s)
  - **Hero:** gone in one thin pink streak, `streak(start chest → front mark chest, lc, w 3, t .45)`, with one hero afterimage at the start (alpha .4). He arrives at the front mark **already finished**: the blade swept down and back (`ang` 2.7), lean +.10, legs STANCE.
  - **The only sign of the hit:** one frame (0.03 s) of `star4` white r 6 at the kill point.
  - **No** impact, flash, shake or hit-stop. **The boss does not react at all:** no white flash, and its picture stays *live*, breathing and with its orbiters turning.
  - **Sound:** `fin_rapier_dash` (a thin, quiet zip). From here the ambient sound is ducked to silence.
- **0.51 FACE TO FACE** (0.30 s)
  - **Hero:** rises to IDLE posture (lean .10 → 0) and holds, nose to nose with the boss, for 0.15.
  - At 0.66 he **turns his back** (facing → -d).
  - **Body:** idle, live.
- **0.81 WALK AWAY + SHEATHE** (0.44 s)
  - **Hero:**
    - Two RUN-frame steps away (14 in all).
    - A flick of the blade (`ang` 2.7 → .6 → .2 in 0.15) with a small white `crescent` (R 26, alpha .5) and 2 pink drops (`spark(lc, 2)`).
    - From 0.96 he slides the rapier into the hip sheath. This is the draw-a-weapon motion in reverse: the grip moves to STOW[5] (hip (1.5, 25), angle 2.5), and the hand rests on the hilt.
  - **Body:** idle, live. Completely unbothered.
  - **Sound:** `fin_rapier_flick` at 0.85. Then nothing.
- **1.25 CLICK + THE HOLE**
  - **Sound:** `fin_rapier_click` (a crisp guard-click, loud in the silence).
  - **Body,** on the same frame: the boss is **pierced** at the kill point. A round hole opens (r 0 → 3.5 in 0.12) and the background shows through it, with a white rim and a `halo` lc r 10 → 16. Thin rays of light leave the hole both ways along the line of the dash (`streak` ±60, w 2, alpha .7, t .5).
  - **Effects:** a soft flash .12.
  - **Camera:** a zoom kick to 1.42 on the hole over 0.12, as if the camera notices.
  - **Sound:** `fin_rapier_pierce` (a delayed pop and a rush of air).
- **1.40 REALISE: the still beat** (0.40 s)
  - **Body:** the boss's idle motion **stops dead**: its picture freezes, the cheapest readable "uh-oh". It trembles ±1 at 20 Hz and tilts 0.06 forward, and the hole's halo pulses once.
  - **Hero:** keeps his back turned, legs IDLE.
  - **Sound:** `fin_rapier_heart` (one muffled heartbeat).
- **1.80 FALL** (0.40 s)
  - **Body:** FALL-BACK, away from the hero. The hole's light becomes a short upward `pillar(hole, 14, 80, lc, .8)` and fades over 0.4.
  - **The KO stamp** fires at 2.15, with shake 10.
  - **Sound:** `fin_rapier_fall` (a heavy thud) + `fin_ko`.
- **2.15** The hero **never looks back** (a small chin lift, lean -.04).
- **2.50 BARS OUT. 2.85 END.**

**Golem.**
- The hole goes **through the core**. The core's glow shrinks to nothing and the core goes dark; the hole itself is white light, r 4 → 8.
- In REALISE its picture freezes (the shards stop orbiting).
- FALL becomes the head sliding off first: the piece above h 86 slides 10 forward and drops, over 0.3. Then the body CRUMBLEs.

**Count Carmine (4.60 s): his own blade.** The rapier *is* Carmine's rapier, the only one in the game.
- **1.05:** floating text over his head, `"...Missed."`, white, 0.8 s, during the walk-away.
- **1.25 click:** the hole goes **through the ruby**. The ruby cracks (two white lines across it, 4 long), and his eye halo goes out (eye colour → `#3a0812`).
- **1.55:** floating text, `"My own... blade."`
- **2.20:** he **stops floating**. He drops to the floor (B.y → floor - 4, 0.3, easing in), his knees buckle (his own crouch look, `sm1`), and the cape settles.
- **2.60:** he dissolves into **rose petals**: 40 slow-falling particles in lc / `#ff2d55` / white, drifting sideways, while his picture fades over 0.6.
- **3.20:** "Count Carmine falls!" and the KO stamp (crimson + gold).
- **3.45:** the hero **looks back over his shoulder** for the first time (facing → d).
- Bars out 4.25, end 4.60.

**End state.** The hero stands at the front mark + 14 on his own side, rapier sheathed. He faces away from the boss's spot (-d); in the Count's version he faces d.

**Needs:** a live picture during the unbothered beat, then a freeze; a pierce hole that shows the background; the sheathe as a reversed draw (weapon "stowed" at STOW[5]); an ambient-sound duck; and floating text for the Count.

---

## 8. Trident: "Stormfall"

**The memorable image.** The hero hangs high above the boss with the trident pointed down, at the instant a bolt of lightning strikes its three tines, a heartbeat before the dive.

**Colours:** TRC (water) and TRL (lightning) are placeholders; see the conventions. **The trident's drawing** is the trident feature's own; this scene needs only its grip, its tip and the three tine points along its line.

**Length:** 3.10 s (Count 4.60 s). **Start mark:** gap = r + 80. **Zoom:** Z 1.25, opening to 1.12 for the apex.

**Height check:** the hero's feet reach h top + 70, the golem's 192. With his head that is about 260, plus 30 of floor below, for a total near 290. 362 / 1.12 = 323 fits between the bars.

**Beats:**

- **0.15 BUBBLE** (0.35 s)
  - **Hero:** CROUCH. The trident spins once overhead (`ang` -1.57 → -1.57 + TAU in 0.30). The weapon's **shield bubble** forms around him: a circle r 0 → 34 at chest height, TRC fill alpha .18, TRC rim 2 px (the trident skill's own bubble drawing, if it has one).
  - **Effects:** `spark(TRC, 8)` droplets spiral in.
  - **Sound:** `fin_trident_bubble` (a "bloop" and a rising swirl of water).
- **0.50 LAUNCH** (0.35 s)
  - **Effects:** the bubble **bursts downward as a geyser**: `pillar(hero x, floor, 40, 130, TRC)` + a white core 12 wide, `ring(floor, 80, TRC)`, and `spark(TRC, 16)` spray.
  - **Hero:** shoots up an arc to the APEX: x = `bx` - d·0.3·r, feet at h = top + 70, in 0.35 (ease-out). Legs TUCK, leaning back. Trident pointing up (`ang` -1.45), `rot` -.3 → 0. A droplet trail drops one TRC particle every 0.02.
  - **Camera:** the zoom eases 1.25 → 1.12, and the centre rises to keep the apex and the boss's feet in view.
  - **Sound:** `fin_trident_launch` (a geyser roar and a whoosh).
- **0.85 THUNDER: the still beat** (0.25 s)
  - **Hero:** at the apex, floating. The trident flips to point down at the kill point (`ang` = atan2 in his facing frame, about 1.2–1.5), both hands on the shaft. Legs TUCK, lean +.10.
  - **The world dims:** a black overlay at alpha .35 over the background, under the actors.
  - **At 0.92, a bolt:** a zigzag from the top of the frame to the tines (6 segments, ±14 jitter, a TRL core 3 px over a TRC glow 7 px, 0.12 s). Flash .25, shake 6.
  - **Then the trident crackles:** `halo` TRL r 22 at the tines, and 3 tiny zigzags (10 long) around them every 0.04.
  - **Sound:** `fin_trident_thunder` (a crack-boom).
- **1.10 DIVE** (0.07 s)
  - **Hero:** straight down the line, trident first. Pose: the plunge thrust (`ang` along the line, `off` 18, lean .20, legs TUCK).
  - **Effects:** `streak(apex → kill point, TRC, w 9, t .3)` + two thin TRL streaks 5 either side (the outer tines).
- **1.17 IMPACT**
  - **Body:** the tines go into the kill point; the picture is **pierced at three points** 5 apart across the line.
  - **Effects:**
    - `hst` .20, flash .45, shake 18, zoom kick +.08.
    - A second bolt from the top of the frame to the hero.
    - Two short forked zigzags run down the boss's body into the floor.
    - `ring(kill point, 130, TRC)` + `ring` 80 white, `spark(TRC, 20)` + `spark(TRL, 10)`.
    - A crown of 12 TRC droplets (thrown up at 200–320).
  - **Sound:** `fin_trident_impact` (a big zap and a splash).
- **1.37 PERCHED** (0.30 s)
  - **Hero (humans):** crouched **on top of the boss's head**, feet at h = head + 7·sc, legs KNEEL. Both hands drive the shaft straight down (`ang` 1.57), the tines buried in the crown.
  - **Body:** draw-state `stagger`, flickering white (`hf` on and off at 15 Hz), trembling ±1. Three random zigzags (10–20 long, TRC / TRL) dance over it every 0.05.
  - **Sound:** `fin_trident_crackle` (a buzz, 0.3 s).
- **1.67 WAVE** (0.35 s)
  - **Hero:** kicks off in a backflip (`rot` 0 → -TAU in 0.35), ripping the trident out, and lands at the start mark at 2.02 (CROUCH).
  - **Body:** **water bursts out of it**, the bubble's wave in reverse.
    - `blast(bx, 120, TRC, floor)`.
    - Two low water crescents race 120 out along the floor both ways (`crescent` TRC, ys .3).
    - 12 steam puffs (grey-white smoke, rising).
    - FALL-BACK, steaming.
  - **The KO stamp** fires at 1.90.
  - **Sound:** `fin_trident_wave` (a wave crash) + `fin_ko`.
- **2.10 PLANT** (0.40 s)
  - **Hero:** stands and plants the trident upright beside him (`ang` -1.57, butt on the floor), back hand on his hip at (-6, 26).
  - **Effects:** the dim lifts (.35 → 0 over 0.3).
  - **Sound:** `fin_trident_plant` (a wet thud).
- **2.75 BARS OUT. 3.10 END.**

**Golem.**
- The dive comes in at about 45° into **the core**. The hero ends standing on the floor in front of it (gap r + 40) with the trident buried at an upward angle (`ang` -0.5).
- **PERCHED becomes BRACED:** legs PLANT, lean +.2.
- The lightning overloads the core: it goes white, and 3 white cracks run out of it.
- **WAVE:** the core bursts (`blast` TRC at core height) and steam pours out of the cracks. He backflips off as for the humans, then CRUMBLE.

**Count Carmine (4.60 s): pinned by the storm.**
- **1.10 dive:** the dive catches him at **the ruby** and **drives him down**. Hero and Count travel together from his hover height to the floor in 0.12.
- **1.22 the trident pins him:** his picture is laid back (rotated -1.3), lying on the floor, with the trident standing up out of the ruby at an angle. `blast(150, TRC)` and big cracks.
- **The verdict, three strikes:** three bolts strike the trident one after another at 1.70, 1.82 and 1.94, one per tine. Each brings flash .2 and shake 10. `sfx fin_trident_bolt` ×3.
- **2.10:** the hero backflips off, landing at 2.45. A **dome of water** swells over the Count (circle r 0 → 60, TRC fill alpha .3) until 2.70.
- **2.70:** the dome bursts (`blast` + the wave crescents). "Count Carmine falls!" and the KO stamp (crimson + gold).
  - When the water clears he is gone: only a red mist (`spark('#ff2d55', 30)` slow, fading by 3.40) and his rapier lying on the floor as a pink line, until the end.
  - `sfx fin_trident_dome` (a swelling rumble), then `fin_trident_wave`.
- **Timings:** plant 2.60–3.00, bars out 4.25, end 4.60.

**End state.** The hero stands at the start mark, facing d, with the trident planted upright beside him. The dim is cleared.

**Needs:** a zigzag bolt effect (a polyline with seeded jitter), a background dim overlay, a three-point pierce, the hero placed relative to the boss's head (perched), the Count's picture rotated and moved to the floor, and a translucent water dome.

---

## 9. Bare fists: "Homecoming"

Both daggers are thrown, so the hero is punching.

**The memorable image.** A rising uppercut launches the boss into the air, while both thrown daggers tear free (out of its body, or up off the floor) and spin home into the hero's open hand at the top of his jump.

**Length:** 2.90 s (Count 4.40 s). **Start mark:** gap = r + 18 (a fist reaches about 15). **Zoom:** Z 1.30.

**Beats:**

- **0.15 GUARD** (0.25 s)
  - **Hero:** a boxer's guard. Legs STANCE, lean +.08. Front fist at (12, 44), back fist at (6, 42); with a shield, the shield is at the chest instead. Two small bounces (up 2) at 0.15 and 0.27.
  - **Sound:** `fin_fist_ready` (a knuckle crack).
- **0.40 RUSH** (0.70 s): **7 punches, one every 0.10 s, in a boxer's rhythm** (1-2, 1-2-3, 1-2).
  - **Hero:**
    - Punches alternate front and back hands.
    - **The front hand** jabs: the hand target goes from (12, 44) to the punch point on the boss's surface in 0.035, back in 0.065.
    - **The back hand** throws a hook across the body: an arc from (6, 42) to the point. With a shield, the back-hand punches are the game's shield `bash` pose instead.
    - The hero advances 1.5 per punch.
  - **Punch points:** chest, head (if it is within reach: the hero hops 6 for heads above h 60), chest, belly, head, chest, chest.
  - **Effects, each hit:** `impact(point, '#f4f0ff', small, s .9)` + a puff `ring(point, 22, white)` + `spark(white, 4)`. The boss flashes (`hf` .05) and jolts 3 back. `hst` .025, shake 4 (6 on the 7th), zoom kick +.015.
  - **Body:** draw-state `stagger`.
  - **Sound:** `fin_fist_jab` ×7, alternating two samples, pitch 1.0 → 1.2.
- **1.10 WIND: the still beat** (0.25 s)
  - **Hero:** drops low (CROUCH, squash .90). The **front** fist (the uppercut hand) is cocked down at the hip (front hand at (2, 22)); the back hand guards the face at (6, 46). The fist glows: `halo('#ffd9a0')` r 8 → 22 + `star4` white r 2 → 6.
  - **Sound:** `fin_fist_charge` (creaking leather and a rising tone).
- **1.35 UPPERCUT** (0.15 s)
  - **Hero:** springs up. Up = max(14, head height - 60) for the boss's head, reached in 0.15 (ease-out). `rot` -.15. The front fist drives straight up past the face to (6, 66).
  - **Effects:**
    - Contact at the **chin** (the head point): a big `'#ffd9a0'` `impact` + a big white one.
    - `streak(fist → 120 straight up, '#ffd9a0', w 8, t .3)` and `ring(chin, 100, '#ffd9a0')`.
    - Flash .35, `hst` .18, shake 16, zoom kick +.07.
  - **Body:** **launched**. It rises 70 over 0.4 (ease-out) and rotates backward half a turn (π), head over heels.
  - **Sound:** `fin_fist_uppercut` (a big crunchy whack).
- **1.35 RECALL** (same moment, 0.35 s)
  - **Effects:** both daggers tear free from wherever they are.
    - If they are stuck in the boss, the stuck-dagger props drawn on its body vanish and two flying daggers start there.
    - Otherwise they rise from where they lie on the floor (the boss fight leaves no other foe to hold them).
    - Each flies to the hero's raised front hand on a curve (control point 60 above the midpoint) in 0.35, spinning at 22 rad/s, with an lc trail (`streak` segments every 0.04).
  - **Sound:** `fin_fist_recall` (a double rising "shing").
- **1.70 CATCH** (0.15 s)
  - **Hero:** at the top of his jump, the open front hand catches both. They snap into the one grip the game draws them from: `P.fst` ends and the weapon shows with count 2. An lc flash at the hand: `halo` lc r 14 + `star4`.
  - **Sound:** `fin_fist_catch` (two quick slaps of steel into a palm).
- **1.85 LAND** (0.10 s)
  - **Hero:** lands in CROUCH, daggers held forward (`ang` -.8).
- **1.95 CRASH**
  - **Body:** comes down 10 behind its start point and lands flat on its back (picture rotated -1.5 about its feet, or the `down` squashed look).
  - **Effects:** shake 12, `debris(th.dirt[0], 12)`, dust `ring(70)`, cracks.
  - **The KO stamp** fires here.
  - **Sound:** `fin_fist_crash` + `fin_ko`.
- **2.05 SPIN** (0.40 s)
  - **Body:** fades (alpha → 0 over 0.4).
  - **Hero:** rises to STANCE and spins the daggers once (`ang` + TAU in 0.2), then holds them ready.
- **2.55 BARS OUT. 2.90 END.**

**Golem.**
- It is too heavy to launch: **the uppercut knocks its head off**. The head piece (above h 86) flies up 90, spinning at 10 rad/s, while the body staggers back 6 and CRUMBLEs.
- The head lands at 2.00 behind the body and shatters (`debris('#8a9098', 12)`).
- The jump is 26, so the fist reaches the chin at about h 92.

**Count Carmine (4.40 s): only the cape comes back.**
- **The launch:** the uppercut at his chin (jump 20) launches him **straight up and out of the top of the frame** (rising 340 in 0.35, slowly turning). The camera **does not follow**; it holds on the hero.
- The daggers come home as above, and the hero lands.
- **A beat of silence** (2.0–2.6): the hero looks up (lean -.12).
- **2.60:** **his empty cape drifts back down alone.** This is a cut piece of his picture: everything behind x = -12 in his frame, which is almost all cape.
  - It swings side to side as it falls (x ± 20 at 1.2 Hz, rotation ± .3), from the top of the frame to the floor in 1.1 s.
  - It lands at the hero's feet, just in front, and settles flat (squash y .3).
  - Three bats flap away from it as it touches down.
  - `sfx fin_fist_cape` (a soft cloth flutter that loops gently while it falls).
- **3.70:** "Count Carmine falls!" and the KO stamp (crimson + gold).
- Bars out 4.05, end 4.40.

**End state.** The hero stands at the start mark + 10, facing d, **holding both daggers**. No dagger is left on the floor or stuck in anything (`P.dg` = 2, `P.fst` off). This applies even when the scene is skipped or `noScene()` is on.

**Needs:** flying dagger props on curves, a hide flag for the stuck-dagger props, cut pieces (the golem's head, the Count's cape) with their own motion, and the end state applied on skip.

---

## 10. Totals

| Scene | Humans | Golem | Count | Payoff (minis) | Still beat (minis) | Hit-stop total (minis) |
|---|---|---|---|---|---|---|
| Spear | 3.20 | 3.20 | 4.00 | 1.55 | 1.30–1.55 | about .44 (9 jabs: 3 × .03, pierce .16, kill .10, + the hold) |
| Axe | 3.10 | 3.10 | 4.40 | 1.25 | 0.95–1.25 | .30 |
| Bow | 3.20 | 3.20 | 4.40 | 1.70 / 2.05 | 1.35–1.70 | .46 → trim the per-shot hit-stop to .03 to stay at .43 |
| Daggers | 3.20 | 3.20 | 4.20 | 1.93 | 1.37–1.75 | .43 |
| Rapier | 2.85 | 2.85 | 4.60 | 1.25 | 1.40–1.80 (after the click) | .10 (only the kill's: the silence is the impact) |
| Trident | 3.10 | 3.10 | 4.60 | 1.17 | 0.85–1.10 | .30 |
| Fists | 2.90 | 2.90 | 4.40 | 1.35 | 1.10–1.35 | .45 |

All are within the limits (finishers 2.5–4 s, the Count up to 5 s).

---

## 11. What the scene system must provide

1. **A timeline.** Beats at absolute times, and numbers tweened with the game's eases (`ease`, `eOut`, linear, ease-in). Hit-stops freeze motion but not the scene clock.
2. **Hero pose override.** The override needs these fields:
   - Position: x, h and facing.
   - Body: `rot` about the hips, fwd/up offsets, lean, squash, alpha and tint.
   - **A leg preset** by name: STANCE, CROUCH, KNEEL, PLANT, TUCK, SCISSOR, RUN(phi), IDLE.
   - Weapon: `ang` (plus whole turns), `off`, and the bow's `off`/aim/charge glow. The weapon can also be hidden, or **stowed** (drawn at its STOW place, which is the code path camp already uses).
   - **Front- and back-hand targets.** The back hand is ignored while a usable shield is carried.
   - The game's own heavy-charge glow, recoloured.
3. **Hero afterimages.** Snapshot the current pose and draw it later at an alpha and tint; up to 8 at once (daggers, Count), plus quick dash ghosts.
4. **The boss as a picture.**
   - Minis: the `eSprite` canvas. It is **frozen** as a snapshot, or left **live** (the rapier's unbothered beat). It is repainted once when its draw-state changes (`stagger`, `idle`, `down`).
   - **The Count: an off-screen picture of `drawB`**, because `drawB` paints straight to the screen. It must have flags for:
     - his rapier hand and angle;
     - the number of circling bats (3 → 0);
     - eye out and ruby cracked;
     - float height;
     - the `tp` flicker look.
   - **The markers are suppressed:** no `'!'`, `'!!'`, `'✦'` or `'✦ ✦ ✦'` text, no telegraph outline or halo, and no health bar while a scene is drawing the body.
5. **Picture transforms.** Offset, rotation about a chosen pivot (the feet or an outer foot corner), scale, squash, alpha, the white flash (`hf`) and tremble. The picture can also be **clipped at the floor line** (the daggers' sink).
6. **Cuts and pierces.**
   - A pierce is a hole that shows the background, with a rim.
   - A weapon can pass "through the body" (the overlapping section drawn at 35% alpha).
   - Three-point pierces (trident).
   - Cuts by a horizontal line that can move (the dawn burn-up) and by a height (the golem's head).
   - A piece behind an x line (the Count's cape). Each piece has its own transform.
7. **Props that ride on the body.** Jab marks, stuck arrows, reticles and the lines between them, and a "hide stuck daggers" flag. Loose props: flying daggers on curves, the broken rapier pieces, and the dropped rapier line.
8. **Effects.** Every effect the game already has: `streak`, `impact`, `ring`, `spark`, `debris`, `blast`, `pillar`, `halo`, `crescent` (with `ys`), `thrustFx`, `star4`, cracks, `parryFx`, `dBat` drawings and floating text (`pops`). Three new cheap ones are needed:
   - a **zigzag bolt** (a polyline with seeded jitter);
   - **slow-falling particles** (petals, mist);
   - a **translucent dome or bubble** (one circle fill + a stroke).
9. **Camera.**
   - A zoom target with ease, and a centre target (a point, or the midpoint of two points), including a slide along d.
   - A **zoom kick** (+Δ for 0.10 s).
   - Shake, flash and hit-stop.
   - A **background dim** overlay drawn under the actors.
   - An **ambient-sound duck**.
10. **Safety and hand-off.**
    - A room check that can slide the boss's *picture and `bx`* (never `o.x`) away from a world edge during the bars-in, with marks clamped to [30, WW-30].
    - At t = 0, run the death clean-up and make the hero invulnerable.
    - At the KO beat, fire `miniDown`'s stamp (and say the Count's line). At the end: the chest, the message and the materials, or `mode = 'win'`. Never fire `miniDown`'s or `check()`'s shake, flash and hit-stop a second time, and never push `kill()`'s ghost.
    - Skip with Enter, and `noScene()`, both jump to the end state. That includes the fists' dagger recall.

---

## 12. Sound cues

Every cue is called once per event with `sfx(name, {p})`, pitch-jittered ±5%.

**Shared**

| Cue | Sound |
|---|---|
| `fin_start` | a deep "thoom" with a reversed swell: the world stops |
| `fin_step` | a quick dash scuff |
| `fin_ko` | a short triumphant sting, the same for every finisher |

**Spear**

| Cue | Sound |
|---|---|
| `fin_spear_set` | a shaft twirl and a foot stamp |
| `fin_spear_jab` | a short wooden-metal tick-thrust, rising pitch |
| `fin_spear_charge` | a 0.25 s rising whine |
| `fin_spear_pierce` | a sharp "shunk" with a whistling tail |
| `fin_spear_ring` | a high metallic ring |
| `fin_spear_rip` | a wet-free scrape out |
| `fin_spear_plant` | a wooden thump |
| `fin_spear_parried` | a bright clang (Count) |

**Axe**

| Cue | Sound |
|---|---|
| `fin_axe_heave` | a scrape of iron on stone |
| `fin_axe_whirl` | a heavy whoosh |
| `fin_axe_coil` | a deep, rising breath of fire |
| `fin_axe_smash` | a huge crunch and boom |
| `fin_axe_fly` | a falling whistle, fading |
| `fin_axe_crash` | a distant boom |
| `fin_axe_shoulder` | a thunk on the shoulder |
| `fin_axe_clash` | a ringing block (Count) |
| `fin_axe_strain` | grinding metal (Count) |
| `fin_axe_snap` | a blade snapping (Count) |

**Bow**

| Cue | Sound |
|---|---|
| `fin_bow_flip` | a cloth whoosh |
| `fin_bow_draw` | a short creak |
| `fin_bow_loose` | a "thwip" |
| `fin_bow_hit` | a "thock" |
| `fin_bow_land` | a soft skid |
| `fin_bow_charge` | a creaking string and a rising tone |
| `fin_bow_lock` | a crisp click |
| `fin_bow_pierce` | a heavy "thwack" with a ring |
| `fin_bow_burst` | a pop |
| `fin_bow_burst_big` | a deep bloom-boom |
| `fin_bow_dawn` | a choir-like swell (Count) |
| `fin_bow_burn` | a hiss (Count) |

**Daggers**

| Cue | Sound |
|---|---|
| `fin_dagger_vanish` | a smoky puff |
| `fin_dagger_blink` | a soft "fft" |
| `fin_dagger_stab` | a short "shk", rising pitch |
| `fin_dagger_pass` | a long thin "shhhk" |
| `fin_dagger_tick` | a single drip-tick |
| `fin_dagger_shatter` | a glassy cascade |
| `fin_dagger_cross` | a double "shing" over a bass hit |
| `fin_dagger_sink` | a low gulp |
| `fin_dagger_sheathe` | a double click |

**Rapier**

| Cue | Sound |
|---|---|
| `fin_rapier_salute` | a swish and a "ting" |
| `fin_rapier_dash` | a thin, quiet zip |
| `fin_rapier_flick` | a whip-flick |
| `fin_rapier_click` | a crisp guard-click, loud in the silence |
| `fin_rapier_pierce` | a delayed pop and a rush of air |
| `fin_rapier_heart` | one muffled heartbeat |
| `fin_rapier_fall` | a heavy thud |
| `fin_rapier_petals` | a soft rustle (Count) |

**Trident**

| Cue | Sound |
|---|---|
| `fin_trident_bubble` | a "bloop" and a rising water swirl |
| `fin_trident_launch` | a geyser roar and a whoosh |
| `fin_trident_thunder` | a crack-boom |
| `fin_trident_impact` | a big zap and a splash |
| `fin_trident_crackle` | an electric buzz |
| `fin_trident_wave` | a wave crash |
| `fin_trident_plant` | a wet thud |
| `fin_trident_bolt` | a lightning strike (Count, ×3) |
| `fin_trident_dome` | a swelling water rumble (Count) |

**Fists**

| Cue | Sound |
|---|---|
| `fin_fist_ready` | a knuckle crack |
| `fin_fist_jab` | a punchy thud, two variants |
| `fin_fist_charge` | creaking leather and a rising tone |
| `fin_fist_uppercut` | a big crunchy whack |
| `fin_fist_recall` | a double rising "shing" |
| `fin_fist_catch` | two slaps of steel into a palm |
| `fin_fist_crash` | a body slam |
| `fin_fist_cape` | a soft cloth flutter (Count) |

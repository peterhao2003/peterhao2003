# Mini boss executions: game-feel storyboards

Six scripted scenes, one per mini boss. Each one plays when the hero's health reaches 0 while that mini boss is alive, and it ends on the "Defeated" panel.
Each scene is built for the small screen: one clear silhouette action per beat, one peak hit-stop, and a still frame at the end.
No new character art is needed. The bosses are drawn by `human()` and `dGolem()` in states they already have, the effects come from the game's own list, and a few cheap props are drawn with `rr`/`circ`/`pillar`.

---

## Conventions used in every scene

**Positions**
- `B` is the boss's x. `H` is the hero's x at the start of the scene. `G` is the floor (370).
- `d` is the direction from the boss to the hero: +1 when the hero is to the boss's right. Every x in this file is written as `B + d*n` or `H + d*n`, so each scene mirrors itself.
- Boss facing: `o.f = d` (towards the hero) unless a beat says otherwise.

**Hero pose override** (what the scene system sets each frame)
- `x`, `y`: where the **body centre** is drawn. This is the point 30 above the soles in the upright pose, the same pivot as `P.flip`. Upright standing is `y = G-30`.
- `f`: facing, +1 or -1.
- `rot`: body rotation in the hero's own frame, applied about the body centre.
  - `+` topples forward. `+1.55` is lying face-down, with the head at `x + f*22` and the feet at `x - f*30`.
  - `-` topples backward. `-1.55` is lying on the back, face up, with the head at `x - f*22` and the feet at `x + f*30`.
  - A body lying flat has `y = G-7`.
- `legs`: `tf, kf, tb, kb`, as in `drawP`.
- `ang` / `off`: the weapon hand, as in `drawP`. `-0.3` is rest, about `-1.57` is straight up, `+1.25` points at the floor in front. Use the same values for every weapon, bow and fists included.
- `arm2`: the back arm angle. 0 hangs down; `-2.6` reaches up and forward.
- `limp`: 0 to 1. Arms and legs ease towards hanging with gravity, with a soft lag when the body moves.
- `pale`: 0 to 1. The skin colour mixes towards `#d8d4dc`.
- `eyes`: `open` or `shut`. The blink is always off during a scene.

**Standard hero poses** (starting values, tune by eye)
- **K0, dying kneel:** `y = G-24`, `rot 0`, `legs {tf:-1.3, kf:1.3, tb:.35, kb:1.22}` (front knee up, back knee near the floor), `lean +.25`, `ang 1.25`, `off -4` (weapon tip resting on the floor in front), `arm2 .3`, `limp .3`.
  The hero's head sags a little with the lean. Every scene except the Duelist's starts in K0.
- **S0, staggering stand:** `y = G-30`, `legs {tf:-.3, kf:.3, tb:.35, kb:.15}`, `lean +.15`, `ang .9`, `arm2 .2`, `limp .2`.
- **L-back, lying on the back:** `rot -1.55`, `y = G-7`, `legs {tf:-.1, kf:.2, tb:.15, kb:.1}`, `ang -1.6` (arm flung back past the head, blade flat on the floor), `arm2 .4`, `limp 1`.
- **L-face, lying face-down:** `rot +1.55`, `y = G-7`, the same legs, `ang -1.57` (the weapon arm reaches out past the head along the floor), `limp 1`.

**Boss states**
- These are named in the game's own terms: `s` (`idle`, `wind`, `run`, `stagger`, `roar`), `tel` (`w`, `r`, `s`), `af`, `inv`, `guard`, `roll`, `ph`.
- `wind` with `tel:'r'` raises the weapon overhead (angle -2.6). `af = .15` plays one swing with its crescent in the boss's colour.
- `dn` is the forced swing direction (see the needs list). `dn:1` cuts from -1.3 down to +0.9, ending low in front. `dn:0` cuts upward.

**Feel numbers** (taken from the game's own ranges)
- Shake runs from 4 (a jolt) to 18 (the peak).
- Flash runs from .14 to .3.
- Hit-stop (`hst`) is .03 to .06 for a small hit and .10 to .12 for the peak. There is **one peak per scene**.
- Every listed time is on the scene clock. A hit-stop is part of the beat it sits in: the clock keeps running while bodies and particles hold still.
- A tween that starts on a hit-stop frame begins when the hit-stop ends. The listed times already allow for this.
- **Glow boosts are overlays.** "Core ×2", "orb flare" and "plume flare" mean an extra `halo()` drawn in world space at the stated point, over the boss's cached sprite. No edit to `dGolem`, `eweap` or `miniExtra` is needed.

**Blood**
- `drops(x, y, n, dirx)` throws small round particles with gravity. 70% are `#ff4d6d` and 30% `#b0122e`, size 2 to 4, life .5 to .8 s, fanned towards `dirx`, with no glow.
- Each drop leaves a 3x1.5 dark red dot (`#7a0a1e`) where it lands, which fades over 2 s. On the volcano and crimson themes the drops get a 1 px white rim so they read against red.
- There are no cuts drawn on the body, no wounds and nothing stuck in or through the hero. The violence comes from timing, weight, streaks and drops.

**Sound**
- Every name starts with `exe_`. Each one plays once, at the frame named.

**Beat 0, shared by all six scenes (0.00 to 0.20 s)**
- The fight freezes. Every shot, zone, minion and timer is removed with the game's poof (`poofAll()` style), and the black bars slide in.
- `P.hurt = 0`, so the hurt flicker in `drawP` cannot hide the hero.
- If the hero died in the air or on a platform, they drop straight to the floor over .15 s and land in a puff of dust (`debris(x,G,th.dirt[0],6)`).
- The boss's move is cancelled: `run = null`, `roll = 0`, `inv = 0`, `af = 0`, `s = 'idle'`, `y = G`. He keeps his phase colour.
- The scene picks `d` and the start positions. Clamp every x to `[60, WW-60]`. If the space needed does not fit on the hero's side, use the other side (`d = -d`) and slide the hero there during this beat.
- Sound: `exe_freeze`.

---

## 1. Gorrak the Warlord: "Hooked and Cleaved"

**The image:** the chain hook rips the kneeling hero off their knees and drags them face-down across the crater to Gorrak's boots. The great axe comes down overhead, and an orange shockwave splits the floor under the body.

**Setup:** hero in K0, facing the boss (`f = -d`). Gorrak (scale 1.75, about 108 tall) stands at `B`.
The hero is **not moved** if the distance `D = |H-B|` is between 150 and 480 (his hook's reach):
- **Closer than 150:** in beat 0 the killing blow's knockback carries the hero in a low arc (.2 s, peak 20) to `B+d*150`, landing in K0.
- **Further than 480:** in beat 0 Gorrak charges (`s:'run'`, rush dust and afterimages, 1200/s) until he is 400 away. Every later time shifts by the length of the charge.

The table is written for `D = 260`. For any other `D`:
- The catch happens at `0.50 + (D-24)/900`.
- The drag lasts `(D-74)/700`.
- Every later beat shifts by the same amount.

The worst case (`D = 480`) adds .55 s, for a total of 3.95 s.
Total length at `D = 260`: **3.4 s.**

| t (s) | Hero | Gorrak | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0. Settles into K0 at `B+d*260`. | Idle, facing `d`. Banner sways (miniExtra). | Zoom 1.0 to 1.15 over .4 s. Focus midway between them, at `G-60`. | bars, poof | exe_freeze |
| 0.25 | K0, head lifts slightly (`lean .25` to `.15`). | `s:'wind'`, `tel:'w'`, .25 s: arm cocked, glint on the hand. Show the blue outline; hide the `!` glyph. | | | exe_war_hook_ready (chain rattle) |
| 0.50 | | Throw: `af .15`. The hook prop leaves his hand at `B+d*24, G-30` at 900/s, towards `d`. The chain is drawn by `MSK.hook.dr`. | | | exe_war_hook_throw (whistle of chain) |
| 0.76 | **Caught.** The hook reaches the hero's chest (`H, G-30`). The hero snaps from K0 to face-down: `rot 0 → +1.55` over .12 s, `f = -d`, `limp 1`, `ang -1.57` (arm thrown forward). | | Shake 8. | Hit-stop .05. `impact(H, G-30, '#ff8a3a')`, `spark(H, G-30, '#ffffff', 6)`, `drops(H, G-30, 5, -d)` | exe_war_hook_catch (meaty clank and grunt) |
| 0.81–1.09 | **Dragged.** The body centre follows the hook back at 700/s: `x = hook.x + d*10`, `y = G-7`. The limbs trail (`limp` lag). Each frame a 50% chance of dust `fx` (`#c9a46b`, the rush dust) at the feet. | Hand hauls back (`af` stays 0). Chain stays taut. | Pan with the hero; focus eases to `B+d*90`. Shake 4 throughout. | dust trail | exe_war_drag (scrape and chain) |
| 1.09 | Stops face-down with the body centre at `B+d*74`: head at `B+d*52` beside his boots, chest at `B+d*64`. The hook prop vanishes into his hand. A small bounce: `y` up 3 and back down over .1 s. | | | `debris(B+d*74, G, th.dirt[0], 6)` | exe_body_thud |
| 1.15 | Lies still. The weapon arm twitches once: `ang -1.57 → -1.3 → -1.57` over .2 s. | **Wind-up:** `s:'wind'`, `tel:'r'`, so the axe goes overhead (big pose). Red outline pulses, ground crack lines flicker (drawE). No `!!` glyph. Held .3 s. | Push in: zoom 1.15 to 1.35 over .3 s. Focus `B+d*40, G-60`. | The axe-head glint (eweap). Volcano embers keep rising. | exe_war_windup (deep inhale, axe haft creak) |
| 1.45 | | **Cleave:** `af .15`, `dn:1`. The axe-head ends on the floor at `B+d*64`, the hero's chest. | | `streak(B-d*55, G-110, B+d*64, G-6, '#ff8a3a', 9, .25)`, behind the eweap crescent. | exe_war_swing (heavy whoosh) |
| 1.50 | **Contact.** After the hit-stop, the blow throws the body clear: it bounces (`y` G-7 to G-25 to G-7) and skids, so its centre goes from `B+d*74` to `B+d*102` over .3 s (1.62 to 1.92). `rot` wobbles +1.55, +1.3, +1.55, `limp 1`. The axe is left in the cracked floor, 16 short of the head. | Holds at the end of the swing: `af` frozen near 0, trail hidden (see needs). | **Peak:** shake 18, flash .25. | Hit-stop .12. `blast(B+d*64, 90, '#ff8a3a')` (fire column, ring, cracks). `impact(B+d*64, G-10, '#ffffff', 1)`. `drops(B+d*64, G-10, 14, d)`. `debris(B+d*64, G, '#777777', 12)` | exe_war_cleave (crunching impact and rock split) |
| 1.95 | Lies still beyond the cracks (L-face). | Lowers the axe: `s:'idle'`. | Zoom eases back to 1.2 over .6 s. | | |
| 2.15 | | **Roar:** `s:'roar'` for .9 s (his `#ff8a3a` rings expand). Banner whips. | Shake 8 at the start of the roar. | `ring(B, G-60, 140, '#ff8a3a')`, `pillar(B, G+2, 70, 150, '#ff8a3a', .35)` behind him | exe_war_roar (bellow) |
| 3.05–3.40 | **End state:** L-face, body centre `B+d*102, G-7`, `f = -d`, `ang -1.57`, `pale 0`, `eyes shut`. | `s:'idle'`, facing `d`, axe at rest, standing over the hero. | Zoom 1.2, focus `B+d*55, G-60`. | Cracks fade on their own. | |

**Needs:** a visual-only hook prop (`own`, `dir`, `x`, `y`) with a scene-set return point. A forced `dn:1`. An "af held at the end of the swing, trail hidden" pose. The drag-follow (the hero's x set from the prop each frame).

---

## 2. Archmage Velisca: "Struck from the Sky"

**The image:** the hero hangs limp in mid-air inside a turning violet circle. A thin line from a rune high above turns red, and then a white-violet ray drives them straight down into the floor.

**Setup:** if Velisca stands 180 to 300 from the hero, she stays. If not, she blinks during beat 0 (the game's `blink` visuals) to `H - d*240`.
Hero in K0 at `H`, `f = -d`. Velisca (scale 1.25) at `B`.
Total length: **3.8 s.**

| t (s) | Hero | Velisca | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, K0. | Idle, facing `d`. Rune stones orbit (miniExtra). | Zoom 1.05. Focus midway between them, at `G-90`. | | exe_freeze |
| 0.20 | K0. | `s:'wind'`, `tel:'s'`: staff raised, orb swells, sparks spin fast. Show the purple rune circle and pillar under her; hide the `✦` glyph. | | | exe_mage_chant (rising choir note) |
| 0.40 | **Lift.** A violet ground circle opens under the hero (a visual zone at `H`, r 60, `#b08aff`; it fills as it runs). The hero rises: `y` G-24 to G-100 over .6 s (ease in-out), `rot` drifts to -.25, `limp 1` (arms and legs hang), `ang 1.4`, `legs {tf:.1, kf:.3, tb:-.1, kb:.4}`. Slow bob: ±2 at 3 Hz. | Holds the wind-up. | Slow push in: zoom 1.05 to 1.2, focus moves to `H, G-120` by 1.0. | The well's inward motes (from the well's `run`) stream into the circle, plus a few violet motes rising under the hero's feet. | exe_mage_lift (low hum rising) |
| 0.70 | Still hanging. Body slowly turns face-up: `rot` -.25 to -.45. | | | An **air circle** (visual `z.air`, `x:H`, `y:G-100`, `r:46`, `#b08aff`) appears around the hero and fills over .75 s, its arrowheads pointing up. | |
| 1.00 | | Staff points at the sky (wind pose held). | Zoom 1.2 to 1.3. | **The rune:** a small air circle (r 22) at `H - d*50, G-270`. **The aim line:** a visual ray prop from that rune, already locked (`w` ≤ .4): a red pulsing line through the hero's chest that ends on the floor at `H + d*29`. | exe_mage_lock (thin whine) |
| 1.45 | **Slammed.** Over .08 s the body centre runs along the ray, from `H, G-100` to `H + d*25, G-7`, and snaps to L-back (`rot -1.55`, `f = -d`, head pointing away from her). | | **Peak:** shake 14, flash .3. | The ray fires (`fi:1`, `l:.25`, the thick white-violet beam). Hit-stop .10 at the moment the body hits the floor. `airBurst` on the air circle. `blast(H+d*25, 70, '#b08aff')`. `impact(H+d*25, G-10, '#ffffff', 1)`. `drops(H+d*25, G-12, 10, 0)` straight up. `spark(H+d*25, G-12, '#b08aff', 14)` | exe_mage_ray (crack of the beam and a crater thump) |
| 1.65 | One bounce: `y` G-7 to G-15 to G-7 over .2 s. Then still. Smoke rises from the body: 1 dark puff every .12 s (`rgba(30,24,40,.34)`, s 8, like the smoke in `blast`) until 3.0. | Lowers the staff: `s:'idle'`. | Zoom eases to 1.2, focus `H, G-60`. | | exe_body_thud |
| 2.20 | | **Blink:** the game's `blink` visuals (spark plus a blast ring at her old spot), then she appears at `H + d*75`, past the hero's head, facing `-d` and looking down at them. | Focus slides to `H + d*35`. | `blasts` ring r 44, `#b08aff` | exe_mage_blink (soft pop) |
| 2.60 | Still. `pale .3`, `eyes shut`. | `s:'wind'`, `tel:'w'`, .3 s: the orb flares over the body (`halo` ×1.5). | | Three rune sparks fall from the orb onto the chest: `spark(H+d*10, G-14, '#b08aff', 8)` | exe_mage_seal (glassy chime) |
| 3.00 | | Turns away: `f = d`. `s:'idle'`. Orb back to normal glow. | | The ground circle fades. | |
| 3.30–3.80 | **End state:** L-back, centre `H+d*25, G-7`, `f = -d`, `ang -1.6`, `pale .3`, `eyes shut`. | Idle at `H+d*75`, facing `d`, her back to the hero. | Zoom 1.2, focus `H+d*35, G-60`. | | |

**Needs:**
- A visual-only ray prop with scene-set `x`, `y`, `an`, `w`, `fi` and `l`. It must not call `MSK.ray.up`, which hurts the hero.
- Visual-only ground and air circles: `d:0`, no hurt, kept out of `zones` damage checks.
- The hero moved along a straight line over .08 s.
- A dark smoke puff `fx`.

---

## 3. The Quarry Golem: "Buried"

**The image:** a stone pillar bursts up under the kneeling hero and tosses them end over end to the golem's feet. His fist comes down in a cyan shockwave, rocks pile onto the body, and the one hand still raised drops to the ground.

**Setup:** hero in K0 at `H`, where they died, `f = -d`. The Golem (scale 2.1, about 110 tall) is at `B`.
The hero is not moved unless `D = |H-B|` is under 140. In that case, in beat 0, the killing blow's knockback carries them in a low arc (.2 s, peak 20) to `B+d*140`.
The launch arc always lasts .9 s and always lands at `B+d*66`, so any `D` from 140 upwards works without changing the timing. The table pictures `D = 200`.
In phase 2 his core is orange (`#ff8a3a`); every "core colour" below follows it.
Total length: **3.7 s.**

| t (s) | Hero | Golem | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, K0. | Idle, facing `d`. Shards orbit. If he died rolling, `roll = 0` here. | Zoom 1.1, focus midway between them, at `G-70`. | | exe_freeze |
| 0.15 | K0, jolts at the stamp (`lean` +.1 for .1 s). | **Stamp:** `af .25`. | Shake 10. | `debris(B, G, '#777777', 8)`. Core `halo` pulses ×2 for .2 s. | exe_golem_stamp (deep stone thud) |
| 0.30 | | Idle. | | A warning circle (visual zone at `H`, r 42, core colour, .4 s) fills under the hero. Ground crack lines flicker. | exe_golem_rumble (grinding) |
| 0.70 | **Launched.** The body centre flies from `H, G-24` to `B + d*66, G-7` over .9 s: a parabola peaking at `G-170` at t 1.12. `rot` 0 to +4.71 (a tumbling three-quarter forward flip; the last .2 s eased out) ends face-up. `limp 1`, limbs flailing. | `s:'wind'` with `mv = MV.smash`: the front arm swings up (the game's smash wind-up pose), `tel:'r'`, red outline on, no glyph. | Shake 12. Focus tracks the hero's centre at 60%. | **Pillar prop:** a grey stone column (`rr`, `lg('#a8aeb6', '#5c626a')`, 26 wide, cracks in `#3a4046`) rises 0 to 90 at `H` in .08 s, with `pillar(H, G+2, 40, 120, core, .8)` light. Hit-stop .05. `debris(H, G, '#777777', 14)`. `drops(H, G-40, 6, -d)` | exe_golem_pillar (rock burst) |
| 1.10 | Peak of the arc, spinning. | | | The pillar prop starts to crumble: it shrinks back into the floor over .4 s, dropping debris. | |
| 1.60 | **Lands** in L-back (`rot -1.55`, `f = -d`): head at `B+d*88`, feet under his front fist. Bounce: `y` up 6 and back over .15 s. | | Shake 8. | `debris(B+d*66, G, th.dirt[0], 8)` | exe_body_thud |
| 1.75 | Back arm rises weakly, reaching up at the golem: `arm2` 0 to -2.4 over .4 s. `ang -1.6`. | Wind-up held. The core charges: core `halo` radius ×1 to ×2.2, and its centre tints towards white. | Push in: zoom 1.1 to 1.35 over .45 s, focus `B+d*40, G-70`. | `spark(B, G-55, core, 1)` every .05 s from the core | exe_golem_core_charge (rising hum) |
| 2.20 | | **Smash:** `s` from wind to rec, with `af .25`; the front arm drops. | **Peak:** shake 18, flash .3. | Hit-stop .12. `blast(B+d*72, 64, core)` (with cracks). `impact(B+d*72, G-12, '#ffffff', 1)`. `debris(B+d*72, G, '#777777', 20)`. `drops(B+d*72, G-10, 10, d)` | exe_golem_smash (crushing boom) |
| 2.35 | Still. The reaching arm stays up. | Recovers to idle. | Zoom eases to 1.25. | **Rubble:** four rock props (the `MSK.rock` drawing with `w = 0` and fixed `rot`) drop from G-80 with gravity onto the body at `B+d*(42, 54, 66, 76)`, landing .05 s apart. They cover the legs and chest and leave the head (at `B+d*88`) and the raised hand clear. Each landing: `debris(x, G, '#999988', 3)`, shake 4. | exe_golem_rubble (four stone clunks) |
| 2.95 | **The hand drops:** `arm2` -2.4 to .4 over .25 s (eased in, falling). | | | `debris(B+d*80, G, th.dirt[0], 3)` where the hand lands | exe_hand_drop (soft thud) |
| 3.20 | | Core glow back to normal. Arms at rest. Shards orbit. | | | |
| 3.20–3.70 | **End state:** L-back, centre `B+d*66, G-7`, `f = -d`, `arm2 .4`, `ang -1.6`, `eyes shut`, with the four rubble rocks over the body. | Idle, facing `d`. | Zoom 1.25, focus `B+d*40, G-70`. | | |

**Needs:**
- The pillar column prop and four rubble rock props, drawn **after** the hero.
- The golem forced into the `smash` wind-up (`s:'wind'`, `mv = MV.smash`).
- A core charge scale and white tint (one multiplier on the core `halo` in `dGolem`).
- A parabola with spin on the hero override.

---

## 4. Mortis the Necromancer: "The Soul Taken"

**The image:** bone walls slam up on both sides of the kneeling hero, and wailing skulls circle and dive in. Then a pale green ghost of the hero sits up out of the body and is pulled, stretching, into the Necromancer's orb.

**Setup:** if Mortis stands 180 to 260 from the hero, he stays. If not, he blinks during beat 0 (the game's `blink` visuals, in green) to `H - d*210`.
Hero in K0 at `H`, `f = -d`. Mortis (scale 1.3) at `B`.
His orb in the wind-up pose sits at about `B + d*23, G-73`.
Total length: **3.5 s.**

| t (s) | Hero | Mortis | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, K0. | Idle, facing `d`. Skull wisps orbit his head. | Zoom 1.1. Focus midway between them, at `G-60`. | | exe_freeze |
| 0.15 | | `s:'wind'`, `tel:'s'`: staff raised, orb flares and its sparks spin fast. Hide the purple rune circle and glyph; this boss's colour is green. | | A green `pillar(B, G+2, 50, 70, '#7dff9b', .3)` under him | exe_necro_call (low whispering) |
| 0.35 | Flinches: `lean` .25 to .1 to .25 over .2 s. | | Shake 6 at .55. | **Cage:** two bone-wall props at `H - 38` and `H + 38`, rising for .2 s (the `MSK.bwall` warning line, then the wall), standing by .55. `debris(x, G, '#e8f0e0', 10)` at each wall. | exe_necro_bones (bones cracking up out of the earth) |
| 0.70 | | Wind-up held. | Zoom 1.1 to 1.25, focus `H - d*40, G-60`. | **Skulls:** three skull props (the `MSK.skull` drawing) leave the orb and fly at 300/s to an orbit around `H, G-62`: radius 34, 6 rad/s, 120° apart, with green trail motes. | exe_necro_skulls (rising wail) |
| 1.25 | Skull 1 hits: `rot` +.15 then back over .15 s. | | Shake 6. | The skull flies into the chest (`H, G-34`): `impact(H, G-34, '#7dff9b')`, `spark(..., '#ffffff', 5)`, `drops(H, G-34, 3, d)` | exe_necro_skull_hit |
| 1.37 | Skull 2 hits: `rot` -.15 then back. | | Shake 6. | Same, from the other side, `drops(..., -d)`. | exe_necro_skull_hit |
| 1.49 | Skull 3 hits. **Collapses** backward to L-back over .25 s (`rot` 0 to -1.55, `y` G-24 to G-7). Head points away from Mortis. | | Shake 8. | Hit-stop .05. `impact(H, G-34, '#7dff9b', 1)` | exe_necro_skull_hit_big |
| 1.80 | **The body goes still:** `pale` 0 to 1 over .6 s (a grey-green cast), `eyes shut`. | Staff tilts towards the hero (wind pose held). | Zoom 1.25 to 1.35, focus `H, G-50`. | A green `halo(H, G-10, 40)` on the body grows. | exe_necro_soul_rip (long inhaled wail) |
| 1.90 | **The ghost sits up:** a copy of the hero, drawn in **pose S0** in green. Alpha .55, `lighter`, `#7dff9b` tint, rim halo. It starts matching the body (`rot -1.55`, at the body) and over .3 s rotates to `rot 0`, rising until its centre is at `H, G-50`. The body itself stays down. | | | Green motes stream off the ghost: 25/s, upward. | |
| 2.20 | The ghost is **pulled**: its centre runs along a curve (rising, then dipping) from `H, G-50` into the orb at `B+d*23, G-73` over .45 s, eased in. It stretches along its path (scale 1.3 along the motion and .7 across) and shrinks to .25. | The orb flares brighter as the ghost nears (`halo` ×1.6). | Focus slides with the ghost to midway between them. | A green `streak` follows the ghost's path (w 5, .3 s). | |
| 2.65 | | **Consumes:** `s:'roar'` for .7 s (green rings). | Shake 10, flash .2. | Hit-stop .08. `ring(orb, 60, '#7dff9b')`, `ring(orb, 34, '#ffffff')`, `spark(orb, '#7dff9b', 18)` | exe_necro_consume (deep gulp and a choral hit) |
| 2.95 | | | Zoom eases to 1.2. | The bone walls crumble: `debris(x, G, '#e8f0e0', 10)` each, and the props are removed. | exe_necro_bones_fall |
| 3.10–3.50 | **End state:** L-back at `H, G-7`, `f = -d`, `pale 1`, `eyes shut`, `ang -1.6`, `limp 1`. No ghost. | Idle, facing `d`, staff at rest. Skull wisps orbit. | Zoom 1.2, focus midway between them. | | |

**Needs:**
- Visual-only bone-wall props (`w`, `m`, `l` scene-set). Their `up()` pushes the hero and must not run.
- Visual-only skull props with scripted paths.
- A **hero ghost**: a second `drawP` pass at a given pose, position, scale and alpha, tinted green. Drawn into a small off-screen canvas and composited with `lighter`, once per frame while it lives.
- Suppress the purple rune circle on a `tel:'s'` wind-up.

---

## 5. Sable the Masked Duelist: "The Delayed Cut"

**The image:** Sable vanishes, and five white lines cross the hero in a quarter of a second. He reappears behind them with his back turned, then flicks his rapier. Only then do the lines turn red and the hero falls at his heels.

**Setup:** hero in **S0** (staggering stand, not kneeling) at `H = B + d*90`, `f = -d`. Sable (scale 1.2) at `B`.
If he died invisible or mid-dash, `inv = 0` and he stands at `B`.
Total length: **3.5 s.**

| t (s) | Hero | Sable | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, S0. | Idle, facing `d`. Scarf streams (miniExtra). | Zoom 1.15, focus `B+d*45, G-45`. | | exe_freeze |
| 0.15 | S0, sways (`lean` ±.04 at 2 Hz). | **En garde:** `s:'wind'`, `tel:'w'`, rapier raised, glint at the tip. Show the blue outline; hide the glyph. | | | exe_duel_salute (blade ring "shing") |
| 0.45 | Knife 1: jolts back (`x` += `d*4`, a step away from Sable; `lean` -.1 then back over .1 s). | Throw: `af .1`, `dn:0`. | Shake 4 per knife. | Three knife props (the `knife` shot drawing) leave his hand at `B+d*14, G-34`, .08 s apart, at 700/s, aimed at the hero's chest, upper arm and thigh. At each hit: `impact(hit, '#ffffff')`, `drops(hit, 2, d)`. | exe_duel_knife ×3 (thunk) |
| 0.53, 0.61 | Knives 2 and 3: two more jolts. After the third, the weapon arm drops (`ang` .9 to 1.3) and `limp .4`. | | | | |
| 0.95 | Head lifts (`lean` .15 to .05). | **Vanish:** `spark(B, G-36, '#ffffff', 14)`, `inv = 1`. | Push in: zoom 1.15 to 1.4 over .25 s, focus `H, G-35`. | | exe_duel_vanish (whoosh, then silence) |
| 1.05 | **Turns towards the sound:** `f` flips to `+d`. | (hidden) | | | |
| 1.20–1.45 | Frozen in S0. **No reaction yet.** | (hidden) | Tiny shake 3 at each line. | **Five white streaks** across the hero's centre `(H, G-30)`, .05 s apart (`'#ffffff'`, w 6, .18 s). Offsets: 1 `(-40,-40)→(40,30)`, 2 `(40,-35)→(-40,25)`, 3 `(-48,-5)→(48,-12)`, 4 `(-20,-55)→(25,40)`, 5 `(45,10)→(-45,-30)`. Each has a small `impact(mid, '#ffffff', 0, angle, .6)`. | exe_duel_flurry (five fast "tsing"s) |
| 1.45 | Still frozen. | **Reappears** at `H + d*70`, **facing `+d`** (his back to the hero), held at the end of a downward cut: `af` frozen at the end of the swing, `dn:1` (rapier low and out), trail hidden. `spark(H+d*70, G-36, '#ffffff', 12)`. | | | exe_duel_appear (soft step) |
| 1.45–1.95 | **The pause.** Nothing moves except the scarf and the ambient particles. This half-second of silence is the payoff. | Holds. | Hold zoom 1.4, focus `H+d*35, G-40`. | | (silence) |
| 1.95 | | **Flick:** one short swing, `af .15`, `dn:0` (a flick upward), then rapier lowered to rest. | **Peak:** shake 10, flash .2. | Hit-stop .10. The **five lines return in red**: same offsets, `'#ff4d6d'`, w 8, .4 s. `drops(H, G-30, 16, ±)` spread in all directions. `impact(H, G-30, '#ff4d6d', 1)` | exe_duel_snap (rapier flick) + exe_duel_bleed (wet burst) |
| 2.05 | **Falls:** first the knees buckle (legs from S0 to K0 over .15 s, `y` G-30 to G-24). Then the hero topples **forward** towards Sable's heels: `rot` 0 to +1.55 over .4 s (eased in, so it speeds up), `y` to G-7, `x` to `H + d*22`. `ang -1.57`, `limp 1`. | Still, back turned. | | | |
| 2.60 | **Lands** face-down, the outstretched hand short of his heel. | | Shake 6. | `debris(H+d*40, G, th.dirt[0], 6)` | exe_body_fall |
| 2.95 | | **Vanishes again:** `spark(H+d*70, G-36, '#ffffff', 14)`, `inv = 1`. | Zoom eases to 1.25. | | exe_duel_vanish_out (soft whoosh) |
| 3.10–3.50 | **End state:** L-face at `H+d*22, G-7`, `f = +d`, `ang -1.57`, `eyes shut`, the red dots fading on the floor. | Gone (`inv = 1`; the panel shows over the lone body). | Zoom 1.25, focus `H+d*30, G-40`. | | |

**Needs:**
- Knife props that fly and stop on contact. They are visual only and leave nothing stuck in the hero.
- Facing set by the scene, independent of `autoFace`.
- An `af` frozen at the end of the swing with the trail hidden.
- `inv` toggled by the scene.
- A **silence window**: the scene asks the sound layer to duck the ambience from 1.45 to 1.95, if the sound team supports it.

---

## 6. The Crimson Champion: "The Blood Brand"

**The image:** a shield bash throws the hero into the air. The Champion's whirling blade juggles them down to the floor, then he drives his sword down and a pillar of blood-red light erupts from the brand under the body.

**Setup:** hero in K0 at `H = B + d*110`, `f = -d`. The Champion (scale 1.6, about 99 tall) at `B`.
- Phase 1: `guard = 1`, so the shield shows, and beat 0.15 is a **shield bash**.
- Phase 2 or 3: `guard = 0`, and the same rush is a **shoulder charge** (same timing and effects; the impact sits on his shoulder instead).

Total length: **3.6 s.**

| t (s) | Hero | Champion | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, K0. | Idle, facing `d`. Burning plume (miniExtra). | Zoom 1.15, focus `B+d*80, G-70`. | | exe_freeze |
| 0.15 | K0. | `s:'wind'`, `tel:'w'` for .1 s, then `s:'run'`: he rushes from `B` to `B+d*70` over .2 s. The afterimages from `drawE` show (fast mover). | | Rush dust (`#c9a46b`) | exe_champ_charge (armoured footfalls) |
| 0.35 | **Bashed.** Launched up and away: the centre runs from `H, G-24` to `H + d*45, G-140` over .45 s, decelerating. `rot` 0 to -2.0 (thrown back). `limp 1`. | Stops at `B+d*70`. | Shake 12. | Hit-stop .06. `impact(H-d*12, G-34, '#ffffff', 1)`. `ring(H, G-34, 50, '#ff3a4a')`. `drops(H, G-34, 6, d)` | exe_champ_bash (shield clang) |
| 0.55 | In the air. | **Whirl:** `s:'run'` with the whirl marker (the `MSK.whirl` drawing, the dashed `WHR` circle and its pillar). `af .15` re-armed every .12 s, so the crescents keep turning. He edges from `B+d*70` to `B+d*115` by 1.1. | Focus rises with the hero, to `G-100` at 70%. | `ring(o.x, G-20, WHR, '#ff3a4a')` with every cut | exe_champ_whirl (whirring steel loop, .6 s) |
| 0.82, 0.94, 1.06 | **Juggled:** three cuts as the hero falls into the circle. The centre drops from G-140 to G-90, and each cut lifts it by 14 with a `rot` kick of ±.4. | Each cut: `af .15`, alternating `dn`. | Shake 6 per cut. | Each cut: `streak` across the hero (`'#ff3a4a'`, w 6, .18 s, a different angle each time), `spark(hero, '#ffffff', 5)`, `drops(hero, 4, ±)` | exe_champ_whirl_cut ×3 |
| 1.10 | **Dropped:** the centre falls from G-90 to `B+d*160, G-7` in L-back (`rot -1.55`, `f = -d`) over .2 s. | Whirl ends: `s:'idle'` at `B+d*115`, facing `d`. | | `debris(B+d*160, G, th.dirt[0], 8)` | exe_body_thud |
| 1.40 | Lies still. Chest heaves twice (`y` ±1, 2 Hz). | **Wind-up:** `s:'wind'`, `tel:'r'`, sword overhead (big pose). Red outline on, no glyph. Plume flares (`halo` ×1.5). | Push in: zoom 1.15 to 1.35 over .5 s, focus `B+d*140, G-80`. | **The brand:** a visual ground circle under the hero (`B+d*160`, r 44, `#ff3a4a`) fills over .6 s, together with a visual air circle above it (r 44). A red `pillar(B+d*160, G+2, 70, 40→140, '#ff3a4a', .5)` grows. | exe_champ_brand (low pulse, quickening) |
| 2.00 | | **Downstroke:** `af .15`, `dn:1`. The tip ends on the floor at `B+d*170`, beside the hero's chest. | | `streak(B+d*68, G-100, B+d*168, G-4, '#ffd24a', 8, .22)` (from the overhead sword tip), a gold edge on the red. | exe_champ_swing |
| 2.05 | **Eruption:** the body is lifted by the burst: `y` G-7 to G-32 to G-7 over .35 s, and `rot` arches -1.55 to -1.3 to -1.55. `limp 1`. | Holds at the end of the swing (frozen `af`, trail hidden). | **Peak:** shake 18, flash .3. | Hit-stop .12. **Blood pillar:** `pillar(B+d*160, G+2, 90, G, '#ff3a4a', 1)` full height, with a white core `pillar(..., 30, G, '#ffffff', .8)`, fading over .5 s. `blast(B+d*160, 80, '#ff3a4a')`. `airBurst` on the air circle. `impact(B+d*160, G-30, '#ffffff', 1)`. `drops(B+d*160, G-20, 20, 0)` thrown **upward** (vy -300 to -500). | exe_champ_brand_burst (roaring eruption) |
| 2.45 | Still, in L-back. | Pulls the sword back up to rest: `s:'idle'`. | Zoom eases to 1.25. | A scorched circle (the ground circle's ellipse at alpha .25, `#7a0a1e`) stays under the body and fades over 1 s. | |
| 2.70 | | **Triumph:** `s:'roar'` for .8 s (red rings), plume flaring gold. | Shake 6. | `ring(o.x, G-60, 120, '#ffd24a')` | exe_champ_roar (armoured bellow) |
| 3.10–3.60 | **End state:** L-back at `B+d*160, G-7`, `f = -d`, `ang -1.6`, `eyes shut`. | Idle at `B+d*115`, facing `d`, sword at rest. `guard` as it was in his phase. | Zoom 1.25, focus `B+d*140, G-70`. | | |

**Needs:**
- The rush done visually: the scene moves `o.x` and sets `s:'run'` for the afterimages, with no `foeHit`.
- Visual-only whirl marker, ground circle and air circle.
- `af` re-armed on a scene timer.
- `guard` forced per phase.
- A full-height `pillar` (it already exists; only the height is new).

---

## Sound cues (all `exe_`, once each)

| Name | What it should sound like |
|---|---|
| exe_freeze | a low muffled "thum" as the fight stops, with the music ducking |
| exe_body_thud | a body landing on stone: dull and heavy, with no voice |
| exe_body_fall | a softer toppling thud with a scrape |
| exe_hand_drop | a small soft thump with a pebble skitter |
| exe_war_hook_ready | a chain rattle, a quick metallic shake |
| exe_war_hook_throw | a whistling chain playing out |
| exe_war_hook_catch | a meaty iron clank and a short grunt |
| exe_war_drag | grinding gravel and a taut, rattling chain, .3 s |
| exe_war_windup | a deep inhale, a leather and haft creak |
| exe_war_swing | a heavy, low whoosh |
| exe_war_cleave | a crunching impact with stone splitting and a fire roar tail |
| exe_war_roar | a bellowing war-cry, echoing |
| exe_mage_chant | a rising, airy choir note |
| exe_mage_lift | a low hum that rises in pitch |
| exe_mage_lock | a thin, high whine (the ray locking on) |
| exe_mage_ray | the crack of a beam, then a crater thump |
| exe_mage_blink | a soft pop and a shimmer |
| exe_mage_seal | a glassy chime, three notes falling |
| exe_golem_stamp | a deep stone thud and a rumble |
| exe_golem_rumble | the ground grinding |
| exe_golem_pillar | rock bursting upward, a crack and boom |
| exe_golem_core_charge | a rising electric hum |
| exe_golem_smash | a huge crushing boom with a crystal ring |
| exe_golem_rubble | four quick stone clunks |
| exe_necro_call | low, overlapping whispers |
| exe_necro_bones | bones cracking up out of the earth |
| exe_necro_skulls | a rising, wavering wail |
| exe_necro_skull_hit | a hollow knock with a hiss |
| exe_necro_skull_hit_big | the same, heavier, with a shriek cut off |
| exe_necro_soul_rip | a long inhaled wail, drawn upward |
| exe_necro_consume | a deep gulp and a choral hit |
| exe_necro_bones_fall | bones clattering down |
| exe_duel_salute | a bright blade ring, "shing" |
| exe_duel_knife | a knife thunk, short and dry |
| exe_duel_vanish | a whoosh that cuts to silence |
| exe_duel_flurry | five very fast, thin "tsing"s |
| exe_duel_appear | a single soft step |
| exe_duel_snap | a crisp rapier flick, "whip" |
| exe_duel_bleed | a short wet burst, not gory |
| exe_duel_vanish_out | a soft whoosh |
| exe_champ_charge | armoured footfalls, quick |
| exe_champ_bash | a shield clang, very loud and metallic |
| exe_champ_whirl | a whirring steel loop, .6 s |
| exe_champ_whirl_cut | a short steel slice |
| exe_champ_brand | a low pulse that quickens, like a heartbeat |
| exe_champ_swing | a heavy downward whoosh |
| exe_champ_brand_burst | a roaring eruption with a choir stab |
| exe_champ_roar | an armoured bellow and a metal rattle |

---

## What the scenes need from the scene system

### 1. Hero pose override

Every field below must win over the hero's normal pose, including during a swing, skill, dash, camp or forge pose:
- `x`, `y` (the body centre), `f`, `rot` (about the body centre, in the hero's own frame)
- `legs {tf, kf, tb, kb}`, `ang`, `off`, `arm2` (the back arm), `lean`
- `limp` (0 to 1, with gravity lag), `pale` (0 to 1), `eyes` (open or shut; the blink is always off)
- `P.hurt` is forced to 0 for the whole scene.

The pose must work with any weapon, shield, race or vampire skin. Pallor stacks on the vampire's pale skin.

### 2. Tweening

- Keyframe each field with these eases: linear, ease (`ease`), ease-out (`eOut`), ease-in.
- Support a parabola path with spin, for "launched" beats.
- Support "follow a prop" (the hook drag).

### 3. Forced boss states without the AI

- Set `s`, `tel`, `mv` (the Golem's smash pose), `af`, `inv`, `guard`, `roll = 0`, `f` and `x`.
- Re-arm `af` on a timer (the whirl).
- Force the swing direction `dn` (today it comes from `floor(o.x/40 + o.a) & 1`).
- Freeze `af` at the end of a swing with the `eSwing` trail hidden.
- Per-beat flags to hide the telegraph glyph (`!`, `!!`, `✦`) and the purple rune circle while keeping the coloured outline.
- No `miniAI`, `foeHit`, `hurtP` or `rush` runs during a scene.

### 4. Visual-only props

Props are drawn with the game's existing draw functions, but never run their `up()` (which hurts or moves the hero):

| Prop | Fields the scene sets |
|---|---|
| hook | `own`, `dir`, `x`, `y`, plus a scene-set return point |
| ray | `x`, `y`, `an`, `w`, `fi`, `l` |
| bone wall | `x`, `w`, `m`, `l` |
| skull | `x`, `y` on a scripted path |
| knife | `x`, `y`, `vx`, `vy`; stops on contact |
| rock | `x`, `y`, `rot`, `w = 0` |
| whirl marker | `x` |

Two more kinds of prop:
- **Circles:** ground and air circles with no damage, which fill on the scene clock and can burst (`airBurst`).
- **New cheap props:** a stone pillar column (Golem) and a scorched floor ellipse (Champion).

### 5. Draw order

The rubble rocks are drawn after the hero. The bone walls and skulls are drawn in front of the hero.

### 6. Hero ghost (Mortis only)

- A second hero drawing at its own pose, position, scale (x and y separately) and alpha.
- It is tinted (`#7dff9b`) and composited with `lighter`.
- Drawn into one small off-screen canvas per frame.

### 7. Blood drops

- The `drops(x, y, n, dirx)` helper, built on `fx`.
- A landing dot that fades over 2 s.
- A white rim on the volcano and crimson themes.

### 8. Camera

- Zoom and focus are keyframed in world coordinates.
- `shake`, `flash` and `hst` are settable from beats.
- Particles and bodies hold still during `hst`, while the scene clock keeps running (every time in this file already includes the hit-stops).

### 9. Start and end

- **Start:** beat 0 normalises any death state: airborne, on a platform, at a wall, boss mid-move or invisible, minions, shots and zones on screen. It picks `d`, and flips it when there is not enough room.
- **Enter and `noScene()`:** jump straight to the listed **end state**: final positions, `rot`, `pale`, `eyes`, rubble present, boss state, and Sable invisible.
- **After the panel opens:** the end state holds still under the "Defeated" panel, for as long as the panel shows.

### 10. Sound

- `sfx('exe_…')` is called once at each listed frame.
- Optional: an ambience duck for Sable's silent half-second.

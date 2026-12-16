# Boss finishers: the final storyboards (spear, axe, bow, daggers, rapier, trident, fists)

These are the director's cut of three full sets: `animator.md`, `game-feel.md` and `character.md`, all in this folder. Every beat below comes from one of them; the source is named at the head of each scene. The sword's scene (`FIN[0]` in `KIT/work/scenes/blk_scenes.js`) is the model. These scenes are checked against that **draft** scene engine (`blk_engine.js`, `blk_pz.js`) and against base.html 1.4.1. Wherever a beat needs something the draft does not have yet, the scene's "Needs" list says so and gives a fallback that works with what exists. Each programmer builds one scene as `FIN[k]=c=>({d,beats,go,tick,bk,fr})`.

---

## STYLE GUIDE (shared by all seven scenes)

**Pacing.** Every finisher has the same shape:

| part | when | what |
|---|---|---|
| SET | 0.00 to 0.30 | bars in (the engine does it), zoom set, hero snapped to the first pose, `sfx('fin_start')` |
| BUILD | about 0.3 to 1.5 | a rhythm that speeds up (jabs, chops, shots, blinks, punches) |
| STILL BEAT | one per scene, 0.25 to 0.5 s | everything holds except the one thing the eye should follow |
| PAYOFF | lands between 1.3 and 2.2 s | the scene's only big flash and its biggest shake |
| EXIT | 0.6 to 1.0 s | the body leaves in this scene's own way (see the endings grid) |
| TAIL | the last 0.35 s | nothing new spawns, and the body and every prop have faded |

**Why the tail matters.** At the scene's end the engine runs the game's own death:
- for a mini boss, `kill()` then `miniDown()`: gold rings, shake 20, the chest and the message;
- for the Count, the win.

That gold burst is the full stop of every finisher, so **no scene fires its own gold KO ring**.

**Length.**
- Mini bosses and the golem: 3.3 to 3.5 s (the sword runs 3.45).
- Count Carmine: exactly **4.00 s**, the engine's limit for finishers. His version is grander through his exit, not through extra time.

**Hits.**
- Hit-stops are written as **pose holds** on a clock that keeps running: about 0.03 s on barrage hits, at most 0.20 s on the payoff, at most 0.45 s in a whole scene.
- Shake: 2 to 4 on barrage hits, 12 to 20 on the payoff, 6 to 12 when a body lands.
- Flash: only on the payoff (0.25 to 0.45). The trident's lightning is the one exception.
- Zoom (`SCN.z`) stays between 1.08 and 1.36 and is always eased. The engine smooths it; there are no snap cuts.

**Colours.** Each scene uses its weapon's `WP[w].lc`, plus white.

| scene | colour |
|---|---|
| spear | `#ffe45e` |
| axe | `#ffa040` |
| bow | `#9dff7a` |
| daggers | `#c58bff` |
| rapier | `#ff7a92`, deep `#ff2d55` |
| trident | `WP[6].lc` from the trident feature (teal `#4fe0c8`), lightning `#eaf6ff` |
| fists | `#f4f0ff` light, `#ffd9a0` heavy |

- The boss's own colour (`c.col`) is used only for light that comes out of the boss.
- The Count's matter (motes, petals, bats, ash) is crimson `#ff2d55` or `#ff2846`.
- Gold `#ffd24a` belongs to the hand-off burst, so no scene uses it.
- **Nothing may look like a warning:** no outline round the boss, no `!` or `✦ ✦ ✦` text (except the fists' scene-drawn stars on a body already down), no parry blue `#46cdff`, and no red `hc` `#ff4a4a` light.

**Blood: a cartoon, with no gore.**
- **Humans:** no blood at all, with one exception. The rapier's blade-flick throws **at most 3** drops of `#c4142e`.
- No pools, and no human body is ever cut into pieces; cutting a body apart belongs to the sword alone.
- Holes are clean round holes that show the background, with a thin crimson rim.
- **The golem** is stone, so it can break; what leaves it is light, sand and steam.
- **The Count** leaves as vampire matter (motes, petals, bats, ash), never as a bleeding wound. At most 6 red drops in any of his scenes.

**Skipping.**
- **Enter** (or a tap) skips at any moment. The engine ends the scene and runs the old death at once.
- The hero is left where the scene's `go()` put `P.x`. So every scene puts `P.x` on its **END MARK** at frame 0 and moves the hero only through `PZ` offsets.
- The END MARK must be on the floor, inside [30, WW - 30], and facing as listed.
- **Mirror rule:** if a scene's END MARK or any mark it uses falls outside [30, WW - 30], the whole scene plays on the boss's other side (swap `f`).
- **`noScene()`** means no scene at all: the old code runs exactly as before. All existing tests rely on this.
- **The fists' dagger return is the one outcome a scene adds.** Decision, flagged for the engine owner:
  - played or Enter-skipped: the daggers come back (`recall()`);
  - `noScene()`: the old behaviour, so the suite cannot change.

**Sound.**
- Call `sfx('fin_<weapon>_<event>')` once per event, never every frame.
- The shared cues are the sword's own: `fin_start` at 0, `fin_end` near the end, and `fin_boss_fall` (a body hits the ground).
- Cues only the Count uses start `fin_count_`.

**Readability.**
- At zoom 1.15 or more, the smallest thing worth drawing is a `star4` of radius 3 or a line 1.5 px wide.
- The kill point always flashes in the weapon colour plus white.
- Each beat names one thing for the eye to follow.

---

## SHARED REFERENCE

### The engine draft, as these scenes use it
- **Context `c`:**
  - `c.x`, `c.y`: the boss's centre x and its floor;
  - `c.top`, `c.h`, `c.hw`: the top of its head, its height and its half width;
  - `c.px`, `c.py`, `c.pf`, `c.ps`: where its picture is drawn (origin, flip, scale);
  - `c.hx`, `c.hy`, `c.hf`: where the hero was and which way they faced;
  - `c.col`: the boss's colour; `c.pt`: the scene's own particles.
- `f` below means the facing **from the hero toward the boss** at the start. `u` is a distance from `c.x` measured toward the hero's side, so the hero's x = `c.x - f*u`.
- **Helpers:**
  - `scSnap` (the picture, taken once), `scPic(c,a,dx,dy,rot)` (drawn whole, turned about its feet);
  - `scCut`, `scPcsGo`, `scPcsStep`, `scPcs` (pieces);
  - `scHero(x,y,pose)` (sets `PZ`), `scGhost` (an afterimage, **6 at most**), `scGhosts`;
  - `scPart` (**160 particles at most**; kinds `bone chunk shard drop wisp rune petal dust bat mote stream`), `scBurst`, `scSlit`, `scFloor`.
- **Other caps:** `streak` keeps 40 at once. Hero afterimages: 6.

### Pose words (the fields of `PZ`; see `blk_pz.js`)
- `ang`: the weapon angle in the body frame. 0 is forward, negative is up, positive is down, rest is -0.3, and ±3.14 is behind.
  - Angles are written as continuous values, so 2.7 → 6.38 means sweeping behind, over the top and down to level.
- `off`: a push along the weapon, or how far the bow is drawn.
- `lean`: positive is forward. `rot`: the whole body about `piv` (default 30, the waist), positive tips forward.
- `sx`, `sy`: squash about the feet. `a`: alpha. `air`: drawn as in a jump.
- `hand`: the weapon hand, `[x,y]` in body units with the feet at 0 and y negative up. The front shoulder is at (3.9, -38.6).
- `back`: the free hand.
- `nw`: no weapon in the hand. `nb`: no hurt blink (always set it).
- `legs`: `[front thigh, front knee, back thigh, back knee]`. The presets used below:

| preset | legs | from |
|---|---|---|
| STAND | `[0,0,0,0]` | PZ doc |
| EASY | `[-.15,.15,.2,.1]` | sword end pose |
| STRIDE | `[-.6,.3,.5,.6]` | PZ doc |
| DASH | `[-.8,.55,.85,.7]` | sword dash |
| LUNGE | `[-1.0,.9,.75,.05]`: front bent, back straight | animator |
| LOW | `[-1.05,1.45,.95,1.55]`: deep crouch or landing | sword |
| KNEEL | `[-1.2,1.5,.5,2.2]` | PZ doc |
| AIR | `[-.95,1.2,.75,.9]` | sword |
| TUCK | `[-.9,1.4,.3,1.3]` | `FIN.gen` jump |
| TRAIL | `[.3,.2,.6,.3]`: legs streaming behind in a dive | animator |

`aim(P)` is the angle from the hero's front shoulder to point P, in the body frame.

### The body map
Points are in each picture's own units (x toward the hero, y up negative). Multiply by `c.ps`, mirror by `c.pf`, and add the picture origin. Heights `h` are world units above the floor. Values marked ≈ are read off the drawing, not constants in the code.

**Humans.** `tall` = 4 for the wide bodies (warlord, champion) and 0 for the others. `w2` = 12.5 wide, 9.5 otherwise.

| point | picture units |
|---|---|
| HEAD (centre) / CROWN | (1, -43.5-tall) / (1, -50.5-tall) |
| CHIN | (2, -37-tall) |
| HEART | (1, -26-tall) |
| BELLY | (1, -19) |
| FRONT KNEE | (3.6, -9); on robed casters, the robe at the knee |
| REAR SHOULDER | (-w2+3.4, -32-tall) |
| BACK HEEL / FRONT FOOT | (-5, 0) / (6, 0) |
| WEAPON HAND | (8, -24-tall); for the archmage and necro, use the STAFF ORB, ≈ (36, -20-tall) (read its drawn centre at snapshot time if possible) |

| boss | ps | HEAD h | HEART h | hw |
|---|---|---|---|---|
| warlord | 1.75 | 83 | 52 | 35 |
| champion | 1.6 | 76 | 48 | 32 |
| archmage | 1.25 | 54 | 32 | 25 |
| necro | 1.3 | 57 | 34 | 26 |
| duelist | 1.2 | 52 | 31 | 24 |

The champion has cast his shield aside by phase 2. **If the shield is still up** (one huge hit can skip a phase), the snapshot shows it and the bow treats it as his first weak spot.

**Golem** (ps 2.1):

| point | picture units | h |
|---|---|---|
| CORE, radius 4 | (1, -26) | 55 |
| HEAD BLOCK | (-6..7, -52..-41) | 86 to 109 |
| JAW (under the head block) | (1, -41) | 86 |
| SHOULDER JOINTS | (±17, -36) | 76 |
| FISTS | (±17, -12) | 25 |
| CRACK A | (-10,-36) → (-4,-28) → (-8,-20) | |
| CRACK B | (8,-38) → (5,-30) | |
| BACK HEEL / FRONT FOOT | (-13, 0) / (13, 0) | |

The core is drawn in its **live colour**: `#5ae8e0` in phase 1, `#ff8a3a` in phase 2. Use whichever it is.

**Count Carmine.** No scale. The origin is (B.x, B.y), and a scene holds him at B.y = G - 34.

| point | position | h |
|---|---|---|
| HEAD | (0, -45) | 79 |
| EYE | (4.5, -44) | |
| CHIN | (2, -37) | 71 |
| RUBY (the cravat pin = his heart) | (0, -31.6) | 66 |
| GOLD BUTTONS | (0,-16), (0,-9.5), (0,-3) | 50 / 43.5 / 37 |
| RAPIER HAND | (10, -18) | 52 |
| COLLAR TIPS | (-19,-52), (18,-51) | |
| CAPE TIPS | (-48, 6), (-31, 18) | |

His snapshot is drawn once in a phase-1 look, with no circling bats and no red halo, so no scene relies on them.

### "The weak spots", "the core" and "the hole"

| body | weak spots (bow), in shot order | the core (trident target) | the hole (rapier) |
|---|---|---|---|
| humans | weapon hand or staff orb, front knee, rear shoulder, chin; the final arrow goes to the HEART | the HEAD (its crown, struck from above) | through the HEART, radius 5·ps |
| golem | left shoulder joint, crack A middle (-5,-28), right shoulder joint, crack B middle (6.5,-34); final: the CORE | the CORE | through the CORE, radius 9; its light goes out |
| Count | six stars that make a bat: left collar tip, eye, right collar tip, rapier hand, outer cape tip, lower cape tip; final: the RUBY | the RUBY (minis' version) and, in his own version, his three GOLD BUTTONS, one tine on each | through the RUBY, radius 5; the pin is gone |

### Endings grid (no two cells alike; none comes apart like the sword)

| | humans | golem | Count |
|---|---|---|---|
| sword (model) | comes apart along the cuts | comes apart | comes apart |
| spear | held up on the spear, then kneels and pitches forward onto its face | its core light shoots out along the line, then it **sinks knee-deep** like a standing stone | **raised on the spear like a banner**, then rises away as crimson motes |
| axe | **felled backward, rigid as a tree**, and the world bounces | topples like a tower and **shatters into rocks** on impact; the core rolls out | **hooked out of the air and slammed to the floor**: the first time he touches it. His rapier sticks quivering in the floor |
| bow | **sinks to its knees and stays kneeling**, head bowed | **turns to a grey statue** where it stands | the arrow-bat **constellation lifts off him and flies out the window**; he hangs grey and fades |
| daggers | strings cut: **drops in a heap** like a puppet | purple floods its cracks; it **slumps forward onto its knuckles** | out-blinked; at the X he **unravels into bats** that pop |
| rapier | looks down at the hole, **topples forward** past the hero, who steps aside | **glowing sand runs out** of the hole, then it tips face-down | says **"Touché."**, bows, and **dissolves into rose petals** |
| trident | electrified, then **falls backward into a splash** | **quenched**: steam bursts out and it sits down heavily | **pinned in mid-air**, three bolts strike, and he **crumbles to ash** that water washes away |
| fists | **launched off the screen**, crashes onto its back behind the hero | **head punched off**; it rolls to the hero's feet, then the body falls | launched into the vault and never comes back: **only his empty cape drifts down** |

**Kept to one scene each, so the set doesn't repeat itself:**

| motif | the only scene that has it |
|---|---|
| afterimage trails and a weapon twirl | sword |
| the hero's back turned | fists (the crash behind him) |
| the Count's boots touching the floor | axe |
| a launched boss | fists |
| the hero in the air | bow (the backflip volley) and trident (the flight) |

---

## 1. SPEAR: "One Line"

*Sources: character's "One Line" (the line, the banner Count, the standing-stone golem); animator's accelerando timing, the jab stars that light up again and the Count's parries; game-feel's jab marks and how far the spear reaches.*

**Owner's words:** "the spear does a jab barrage and finishes it with a pierce." There are 12 jabs, then one pierce through the heart. The feet never step forward: it is all reach.

**Memorable image.** The hero is frozen in the deepest lunge of the game, the spear dead level and the boss run through. One ruled gold line runs from the hero's back hand through the boss's heart to the edge of the screen. Twelve small gold stars on the body all throw their light into the wound.

**Length:** minis and golem 3.40 s, the Count 4.00 s.

**Marks:**

| | u (from `c.x`) |
|---|---|
| humans | 130 |
| golem | 140 |
| Count | 125 |

- **END MARK** = the same mark, facing `f`. `go()`: `P.x = c.x - f*u`.
- At `off` +30 the tip bites about 20 past the boss's centre line, and at `off` -8 it rests short of the body.

**Targets.**
- **Jab points** in this order: chest, belly, front shoulder, hip, rear shoulder, thigh, sternum, belly, shoulder, belly, chest, and beside the heart. **Never the head.** Each angle is `aim(point)` plus a seeded jitter of ±0.04.
- **Pierce:** the HEART on people, the CORE on the golem, the RUBY on the Count.

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Set** | Guard: legs STRIDE, `ang` = aim(HEART), `off` -6, lean -.05, `back` [-4,-32] on the shaft. A carried shield stays on the back arm, and the back hand is ignored. | picture still | z 1.15, fx = midpoint, fy = c.y-60 | `star4` white r 2→5→0 at the tip, 0.30–0.40 | `fin_start`; `fin_spear_ready` at .10 |
| 0.45–1.53 | **Barrage: 12 jabs** at .45 .56 .67 .77 .87 .96 1.05 1.14 1.22 1.30 1.38 1.46 | Each jab: `off` -8 → +30 in .025 (eOut), holds .015, then back to -8. `ang` = aim(jab k). Lean +.08 at full push. The hero creeps forward 1 per jab (x +12 in all). | Each jab jolts the picture 1.5 back along the spear and it springs back in .06. A white flash on every 3rd jab. A **jab star** (`star4` `#ffe45e` r 3) stays at each point, riding the picture: alpha 1 → .3 over 0.6 s, then held at .3. | z 1.15 → 1.20 | per jab: `impact(tip,'#ffe45e',0,ang,.7)` and `thrustFx` L 60 at alpha .55 for .15 s, so the jabs bloom into a fan of gold lances. `spark` white ×3 every 3rd jab. Shake 2, or 4 on every 3rd. | `fin_spear_jab` ×12, pitch +3% each |
| 1.53–1.90 | **Cock: the still beat** | Yanks back: `off` -24, x +12 → +4, lean -.12, legs `[-.6,.3,.5,.9]`, sy .96, `ang` = aim(HEART), `back` [-4,-35]. | Trembles in x ±0.8 (sin T·40). Nothing else moves. | hold. **Eye:** the tip. | At the tip: `halo` r 8 → 22, gold → white; `star4` r 2 → 7 | `fin_spear_charge` |
| 1.90 | **Pierce** (0.06) | `off` -24 → +58, x +4 → +18, lean -.12 → +.28, rot +.10, legs LUNGE | **Run through at the HEART.** The shaft disappears into the chest, and the leaf blade plus 40 of shaft stand out of the back (see Needs). The picture is pushed 4 along the line. | z 1.20 → 1.28, centred on the HEART | **The line:** a scene-drawn band from the back hand along the spear to the screen edge, 3 wide `#ffe45e` with a 1 white core, alpha 1 until 2.20, fading to 0 by 2.60. Also a `streak` along it (w 8, t .3) as the flash, a big white `impact` at the entry, a big gold `impact` at the exit (s 1.3), `ring(exit,90,gold)`, `spark(exit,gold,14)` out of the back, flash .30. A dim layer of .35 over everything but hero, boss and line, for 0.30 s. | `fin_spear_pierce` |
| 1.96–2.20 | **Hold** | frozen in the lunge (a pose hold) | frozen | hold; no shake | | |
| 2.20–2.55 | **The answer** | The spear rises a little, `ang` -.03 → -.10 | The picture rides the spear: rot -.10 about the feet, lifted 4. The 12 jab stars light up again one by one (2.22 → 2.55), each throwing a thin gold line (1.2 px) into the wound. | shake 12 once at 2.20. **Eye:** the stars, then the spear. | the line fades | `fin_spear_answer` (a rising run of tiny chimes) |
| 2.55–3.00 | **Rip and plant** | `off` 58 → 0 in .12, x +18 → 0, lean → 0, legs STRIDE → EASY. **Plants** at 2.85: `ang` -1.57, `hand` [6,-40], the butt on the floor. (No twirl; the twirl belongs to the sword.) | At 2.57 the stars and lines burst: `spark` gold ×16, `ring` 50 gold. The knees go: sy 1 → .82 (2.57–2.70). Then it **pitches forward onto its face**: rot +1.45 about the FRONT FOOT, 2.70–3.00, easing in. | z → 1.15 | At 3.00: `debris(th.dirt[0],10)` and `ring(floor,60,white)`, shake 8 | `fin_spear_rip` 2.55, `fin_spear_plant` 2.85, `fin_boss_fall` 3.00 |
| 3.00–3.40 | **Tail** | stands with the spear planted | fades 3.00 → 3.30 | (the engine zooms out) | | `fin_end` 3.05 |

**End state:** the hero at the END MARK, facing `f`, and the boss gone. At hand-off the spear is back in its rest pose.

### Golem (3.40 s): "the standing stone"
- **Barrage:** the jab points climb from its legs (h 12) to the core (h 55), like stairs. Each jab chips stone: `debris('#8a9098',2)`. There are no white flashes.
- **Pierce:** through the CORE (`ang` = aim(CORE), about -.2). The golem is too heavy to lift, so there is no push.
  - The far half of the line, from the exit to the screen edge, is drawn in **the core's live colour**: its light shoots out along the line.
- **The answer:** both cracks glow in the core's colour (strokes over the crack lines) for 0.2 s. Then the core drains: a disc over it blends from the live colour to `#3a4046` over 0.5 s.
- **2.57–3.05: it sinks knee-deep** instead of falling.
  - The picture moves down 12·ps (25) over 0.5 s (ease), **clipped at the floor line**.
  - A ring of `cracks.push` round it, `debris(th.dirt[0],16)` to both sides, shake 12.
  - It fades 3.05 → 3.30.
  - Sound: `fin_spear_sink` replaces `fin_boss_fall`.

### Count Carmine (4.00 s): "the banner"
- **0.45–1.53 barrage** at the same times, the fan centred on `ang` -.38 (his chest is high).
  - **He parries jabs 1 to 3.** His picture switches to the **wind** picture (rapier forward). Each parry gets `parryFx` at 0.6 along the spear, with no star and no jolt, and `fin_spear_parried`.
  - From jab 4 his stagger picture returns, and jabs 4 to 12 land with stars.
- **1.90 pierce through the RUBY.** The line crosses the whole hall. If a high crimson window is on screen, it flares gold for 0.3 s; otherwise skip that.
- **2.20–2.90 the banner.** The hero does not withdraw. He heaves the spear up like a standard: `ang` -.38 → -1.20, `hand` [8,-50], `back` [-2,-22], legs LOW, lean -.10.
  - He rides the tip, his picture turned to hang from the pierce point (rot following the spear angle).
  - Camera: fy rises 40, z 1.28 → 1.12. His head reaches about h 190.
  - Sound: `fin_spear_raise` at 2.20.
- **2.90–3.55: motes.** Held aloft, his picture fades 1 → 0 while crimson motes (`scPart` `mote` `#ff2d55`, 6 every 0.12 s, slowing as they rise) drift up out of the top of the frame. Sound: `fin_count_motes` at 2.90.
- **3.55–3.75:** the hero lowers the spear (`ang` -1.20 → -1.57) and plants it. Then `fin_end` at 3.65, and the scene ends at 4.00.

### Needs (spear)
1. **The spear through the body.** Draw the boss picture **in front of** the hero (in `fr()`) while the pierce is held, then redraw only the far part of the spear (leaf blade + 40 of shaft) past the exit point with `weapon2`. That works with the engine as it is. A weapon-behind-boss layer would be neater.
2. **A body point mapped through the picture transform** (offset, rotation, squash), so that jab stars and lines ride the picture: `scPt(c, x, y)`.
3. **`scPic` extensions:**
   - a pivot choice (front foot, or a given point);
   - squash `sy` about the feet;
   - a white-flash copy;
   - **clipping at the floor line** (golem).
4. **A dim layer** under the actors. Fallback: leave it out.
5. **The Count's wind picture:** a second snapshot of `drawB`. Picture budget: 2.

**Sounds (spear):**

| cue | sound |
|---|---|
| `fin_spear_ready` | a steel ring |
| `fin_spear_jab` | a short wooden-metal tok |
| `fin_spear_parried` | a bright clang |
| `fin_spear_charge` | a rising whine |
| `fin_spear_pierce` | a dry crack and a long ringing note |
| `fin_spear_answer` | a run of 12 tiny chimes |
| `fin_spear_rip` | a scrape out |
| `fin_spear_plant` | a wooden butt-thunk |
| `fin_spear_sink` | a deep grinding settle into earth |
| `fin_spear_raise` | a strained heave |
| `fin_count_motes` | a sigh of rising sparks |

The shared cues `fin_start`, `fin_end` and `fin_boss_fall` are also used.

---

## 2. AXE: "Timber" (invented)

*Sources: character's "Timber" (two chops at the base, the creak, the rigid fall, the world bouncing, the tower-golem, the Count brought to earth); game-feel's coil, with fire gathering on the axe head as the still beat; animator's two harmless dust shockwaves and the axe carried on the shoulder.*

**Why this one.** The owner gave no brief for the axe. The heaviest weapon does not cut the boss apart (that belongs to the sword) and does not launch it (that belongs to the fists). It **fells** it, like a woodsman: chop... chop... CHOP. Its weight shows in the landing: the whole world jumps once.

**Memorable image.** The boss falls stiff as a felled tree, slowly at first and then all at once. The instant it lands flat, everything on screen jumps: the hero, the dust, the camera.

**Length:** minis and golem 3.40 s, the Count 4.00 s.

**Marks:** u = c.hw + 40, which is close. The END MARK is the same, facing `f`.

**Targets:** the FRONT KNEE for the two chops, and the HEART for the felling blow. On the golem, the chops hit its shins (h 12) and the felling blow its CORE. On the Count, chop one hits his RAPIER HAND, and the hook catches his collar.

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Size it up** | Axe on the shoulder: `ang` -2.4, `back` [0,-34], legs EASY, lean -.05 | stagger picture, swaying rot ±.03 at 2 Hz about the feet | z 1.12, fx = midpoint, fy = c.y-55 | ember motes rising from the axe head (`motes`, `#ffa040`, n 3) | `fin_start`; `fin_axe_heft` .10 |
| 0.30–0.52 | **Chop one** (forehand, low) | Wind 0.30–0.42: `ang` -2.4 → -2.8, sy .96, lean -.10. Strike 0.42–0.52: `ang` -2.8 → +.55 (the head at the FRONT KNEE), lean +.20, x +6, legs DASH. | Contact .50: the picture tips back, rot -.12 about the BACK HEEL, then settles to -.06 by .70 | shake 6 | `impact(knee,'#ffa040',0,.5)`, `spark(knee,'#ffb36b',8)`, `debris(knee,th.dirt[0],4)` | `fin_axe_chop` |
| 0.75–0.95 | **Chop two** (backhand) | `ang` +.55 → -1.6 (0.75–0.85), then -1.6 → +.75 (0.85–0.95). Lean +.22, x +10. | Contact .93: rot -.20, held there **trembling** ±.01 at 18 Hz | shake 7 | as chop one, plus 2 `cracks.push` at its feet | `fin_axe_chop` (pitch .9); `fin_axe_creak` .97 (a long trunk groan, about 0.6 s) |
| 1.00–1.50 | **Coil: the still beat** | Steps back, x +10 → 0 (1.00–1.10), and sinks: legs LOW, sy .92, lean -.16. The axe lies low behind him, `ang` +2.7, the head near the floor; `back` [2,-24]. | still tipped at -.20, creaking | z 1.12 → 1.18. **Eye:** the axe head. | Fire gathers on the axe head: `halo` `#ffa040` r 8 → 30, `star4` white r 3 → 9, and a small `pillar(head,18,40,'#ffa040',.6)` flickering | `fin_axe_coil` 1.05 (a deep breath of fire) |
| 1.50–1.70 | **The felling blow** | Hop y 0 → -12 → 0 (1.50–1.70). `ang` +2.7 → +6.38 in .10 (behind, over the top, down to level). Lands at 1.70: lean +.28, sy .90, legs LOW; follow-through `ang` +6.38 → +6.9. | Contact 1.58 at the HEART. **It falls as one rigid piece** about its BACK HEEL: θ = -.20 - 1.37·u² over 1.58–2.13, until it lies flat (-1.57). No bending. | shake 8; fx drifts 30 toward the landing | `impact(heart,'#ffa040',1)` plus white; `ring(heart,50,'#ffa040')`; a fading arc along the fall (`crescent` about the heel, R = c.h, alpha .25) | `fin_axe_fell` |
| 2.13 | **TIMBER** (payoff) | **Bounced:** y -8 for .12 (feet off the ground), sy 1.08, then lands at sy .90 → 1 | Lands flat, bounces once (lifts 6, rot +.04), settles by 2.30 | **The world bounce:** a camera jolt (fy -10, back over .25), shake 20, flash .18, hold 2.13–2.21 | `blast(landing middle,90,'#ffa040')`; `debris(th.dirt[0],24)` along the body; `cracks.push({big:1})`; `ring(mid,160,'#ffe0a0')`; a dust bank of 10 large slow `scPart` `dust`; **two dust shockwaves** running both ways along the floor at 520 u/s, faded by 250 (harmless, scene-drawn) | `fin_axe_timber` (champion: `fin_axe_timber_plate`) |
| 2.40–2.75 | **Shoulder it** | `ang` +.6 → -2.4 (the axe back onto the shoulder), legs EASY, lean -.05 | lying flat | | dust settles | `fin_axe_shoulder` 2.70 |
| 2.75–3.40 | **Tail** | weight shifts, axe on the shoulder | fades 2.75 → 3.05 | | | `fin_end` 3.05 |

**End state:** the hero at the END MARK with the axe on the shoulder, facing `f`.

### Golem (3.40 s): "the tower falls"
- **The chops bite stone:** `debris('#8a9098',8)` and a fist-sized rock (a `scPart` `chunk`) flying off behind. A dark wedge-shaped notch grows on its shin with each chop. Stone may be notched; flesh is not.
- **The felling blow hits the CORE.** It topples more slowly, 1.58–2.25.
- **2.25: it shatters on impact.**
  - `scCut` the picture along four lines: under the head block, both shoulder joints, and the waist. That gives five rocks that scatter and roll 20 to 60 (`scPcsGo` pow 60).
  - The core rolls out last: a scene-drawn ball in its live colour, r 8, rolling 40 ahead and dimming to grey by 2.90.
  - Shake 22, plus the world bounce and both shockwaves.
  - Sounds: `fin_axe_shatter` 2.25, `fin_axe_core_roll` 2.40.
- Shoulder it 2.45–2.80. The pieces and the ball fade 2.80 → 3.05. `fin_end` at 3.05.

### Count Carmine (4.00 s): "brought to earth"
He has floated through the whole game. The axe is the one thing that makes him touch the floor; **no other scene in the set lets him touch it.**

- **0.30 chop one** goes high, at his rapier hand, and **spins** him like a weathervane: his picture turns 0 → +1.2 → -.4 about (0,-20) over .45.
- **0.75 chop two** spins him back (-.4 → +.9) and leaves him tilted and lower, B.y G-34 → G-24.
- **1.05–1.45 the hook** (it replaces the coil).
  - The hero jumps: y 0 → -40, `air`, legs TUCK, axe overhead `ang` -2.9, `hand` [16,-62]. The axe's beard **hooks his collar**.
  - The fire gathers on the head as in the coil.
  - Sound: `fin_axe_hook` 1.45.
- **1.45–1.80 the slam.** The hero drops with the axe, `ang` -2.9 → +1.3, dragging him down and over in a half circle. His picture moves along the axe head's path and turns to lie flat on his back (rot -1.57).
- **1.80: he hits the floor, the first time in the game.**
  - `blast(B.x,120,'#ff2d55')`, `ring(200,'#ffa040')`, a big crack, `debris('#4a4258',26)`, both shockwaves, the world bounce.
  - Shake 22, flash .30, hold 1.80–1.90.
  - Sound: `fin_count_earth`.
- **2.05–2.55 his rapier flies.** From here his picture is the no-blade picture. A rapier prop (the blade, guard and ruby as `drawB` draws them) spins two turns and **sticks point-down in the floor** 70 beyond him, quivering ±.08 at 14 Hz and damping. Sound: `fin_count_rapier_twang` 2.55.
- **2.55–3.40 stillness.** The hero rises and shoulders the axe (2.55–2.90) and looks at the quivering blade. The Count's picture fades 2.90 → 3.50, and the rapier prop fades 3.30 → 3.65. `fin_end` at 3.65; the scene ends at 4.00.

### Needs (axe)
1. **`scPic` extensions:** rotation about the BACK HEEL with a scripted angle, a bounce offset, and move-and-rotate along a path (the Count).
2. **A camera jolt** (a short vertical offset of the focus). Fallback: shake only.
3. **Scene-drawn shockwave crests.** Base.html's `wave()` is a harmful foe shot and **must not** be used. Draw two low `crescent` arcs (ys .3) that travel out instead.
4. **Golem:** a notch drawn over the picture (a dark polygon), the `scCut` pieces, and a core-ball prop.
5. **The Count:** his snapshot turned about a chosen point, a **no-blade picture** (a `drawB` flag), and a rapier prop. Picture budget: 2.

**Sounds (axe):**

| cue | sound |
|---|---|
| `fin_axe_heft` | a heavy grip creak |
| `fin_axe_chop` | a deep thock into wet oak |
| `fin_axe_creak` | a long creaking trunk |
| `fin_axe_coil` | a deep, rising breath of fire |
| `fin_axe_fell` | a whump and a rising whoosh |
| `fin_axe_timber` | an enormous ground thud with a wooden crack |
| `fin_axe_timber_plate` | the same, with a bell-like clang of plate |
| `fin_axe_shoulder` | a heavy resting clunk |
| `fin_axe_shatter` | a rockslide |
| `fin_axe_core_roll` | a ceramic rolling hum, fading |
| `fin_axe_hook` | a metal catch |
| `fin_count_earth` | a colossal impact, the castle shaking |
| `fin_count_rapier_twang` | a point biting stone, then a ringing wobble |

---

## 3. BOW: "Constellation"

*Sources: game-feel's structure (backflip, shots in the air, landing, a kneeling big draw, the loose); character's stars and self-drawing lines, the kneeling end, the grey-statue golem and the bat constellation leaving through the window; animator's reticles, the caster's orb bursting and the Count deflecting the first two arrows.*

**Owner's words:** "Bow does multiple shots into the weak spots." There are four shots (six on the Count) into the named weak spots, joined into a figure, then one heavy arrow into its centre.

**Memorable image.** The hero kneels with the bow drawn huge. Four green arrows stand in the boss's weak spots, joined by thin lines of light into a constellation that closes on its heart.

**Length:** minis and golem 3.40 s, the Count 4.00 s.

**Marks:**
- Start: u = c.hw + 150.
- END MARK (the landing spot): u = c.hw + 190, facing `f`. `go()` puts `P.x` there; the start pose is drawn with an offset of +40 toward the boss.

**Targets:** the weak spots in the table in the shared section. The final arrow goes to the HEART (CORE, RUBY).

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Read the target** | at the start: bow raised level, `ang` 0, `off` 0, lean 0, legs EASY | stagger picture | z 1.10, fx = midpoint, fy = c.y-70 | | `fin_start` |
| 0.15–0.55 | **Marking** | still | still | **Eye:** follows the reticles | Four green reticles snap on at .15 .25 .35 .45: a ring r 11 → 6 in .1 plus `star4` r 3 `#9dff7a`, twinkling. A dim fifth reticle on the HEART (r 9, alpha .4). | `fin_bow_mark` ×4, the pitch stepping up |
| 0.55–0.85 | **Backflip** | Leaps back 40 and up to y -70 (eOut). rot 0 → -2π, legs TUCK, the bow held close | | | dust puff where he jumped | `fin_bow_flip` |
| 0.85–1.35 | **Four shots in the air** at .88, 1.00, 1.12, 1.24 | Hangs upright in the air-bow pose: lean -.16, legs AIR, `air`, drifting y -70 → -58. Each shot: `off` 0 → 12 in .06, then release to 0 with kick `ang` -.16; aim = aim(spot k). | Each arrow arrives .04 after release and **sticks** along its flight line: a scene-drawn arrow riding the picture (shaft 16 `#d9b27a`, green fletch). The picture nudges 2 along the arrow and flashes white (.04). **Casters:** the staff-orb shot bursts it (`spark(orb colour,10)` and a dark disc over the orb). | shake 3 per hit | Per shot: `streak` bow → spot, green, w 3, t .14. The reticle becomes a solid white `star4` r 5 with a green `halo` r 12. A thin green line (1.5 px, alpha .85) draws itself from the previous star to this one over .08. | `fin_bow_loose` + `fin_bow_hit` per shot |
| 1.35–1.50 | **Land on one knee** | y → 0, legs KNEEL, skids 8 back | | | `spark` dust ×4 | `fin_bow_land` |
| 1.50–1.90 | **The draw: the still beat** | KNEEL, the big draw: `off` 0 → 15.6. The charge glow is **green and white**, not the game's red. | still | z 1.10 → 1.22 on the HEART. **Eye:** round the figure, then into its centre. | The closing line, spot 4 → spot 1 (1.50–1.60). Then a line from each spot to the HEART grows (1.65–1.80), and the HEART reticle closes, r 14 → 8, white and green. The figure pulses (alpha .85 ↔ 1). | `fin_bow_charge` 1.50; `fin_bow_lock` 1.80 |
| 1.90 | **The last star** (payoff) | Releases: `off` 15.6 → 0, kick -.3, lean -.06 | The big arrow sticks in the HEART, drawn 1.4× | flash .30, shake 12, hold 1.90–2.04 | `streak` bow → HEART+40 (green w 7, and white w 3, t .3); `thrustFx` along it; a big white and a big green `impact`. The whole constellation flashes white, and each star throws `ring` r 18 green. | `fin_bow_pierce` |
| 2.05–2.55 | **The kneel** | Stands (KNEEL → EASY, 2.20–2.50) and lowers the bow, `ang` 0 → .9 | The lines fade over .4 and the stars shrink back to the arrows. It **sinks to its knees**: sy 1 → .72 about the feet (2.10–2.35). Then **the head bows**: rot +.25 forward (2.35–2.55). It stays kneeling. | z → 1.12 | | `fin_bow_kneel` 2.30 (a soft thump) |
| 2.55–3.40 | **Tail** | stands, bow at rest | the kneeling body and the arrows fade 2.70 → 3.05 | | | `fin_end` 3.05 |

**End state:** the hero at the END MARK, bow at rest, facing `f`.

### Golem (3.40 s): "it was only ever a statue"
- **The spots** are the two shoulder joints and the two crack middles. Each arrow makes its joint or crack glow in the core's live colour (a stroke over the crack, halo 10).
- **The last star** strikes the CORE. The core **goes out**: a disc over it blends from the live colour to `#6c727a` in 0.3 s, and the lines sink into the stone.
- **2.05–2.70: it turns into a plain grey statue** where it stands. It does not kneel.
  - A grey wash over the picture (a grey `source-atop` fill, alpha 0 → .75).
  - The arrows stay in it.
  - It fades 2.70 → 3.05.
  - Sound: `fin_bow_stone` replaces `fin_bow_kneel`.

### Count Carmine (4.00 s): "the bat in the stars"
- **0.15–0.55 marking:** six stars sit at the edge of his outline: both collar tips, the eye, the rapier hand, both cape tips. Joined, they will make **a bat**, wings out.
- **0.85–1.70 the air volley:** eight shots, every 0.12 s (.88 to 1.72).
  - **He deflects shots 1 and 2.** His **wind** picture comes up (rapier forward), with `parryFx` at his blade. Each arrow ricochets up spinning (a prop that fades in .4). Sound: `fin_bow_deflect`.
  - Shots 3 to 8 land on the six stars. The lines grow as they land, and he goes back to his stagger picture.
- **1.75–1.90:** the hero lands on one knee. **1.90–2.30:** the draw, while the bat figure links up and its centre closes on the RUBY.
- **2.30 the last star** through the ruby: flash .35, `ring` 120 green and `ring` 80 crimson. Hold until 2.44.
- **2.45–3.40: it flies.** The seven stars and their lines **lift off his body as one shape**. The shape flaps twice (the wing stars move ±10 at 3 Hz) and flies on a curve into the nearest high window, shrinking to a point at its centre. The window flares white for 0.1 s at 3.35.
  - **Fallback**, if no window is on screen: it flies up out of the top of the frame.
  - Camera: fy rises 50, z 1.22 → 1.10.
  - Sounds: `fin_count_lift` 2.45, `fin_count_window` 3.35.
- **Emptied, he stays hanging in the air.** He washes grey (2.50–2.90) and fades 2.90 → 3.50, and the arrows drop from him to the floor and fade 3.40 → 3.65. He never touches the floor.
- `fin_end` at 3.65; the scene ends at 4.00.

### Needs (bow)
1. **Scene-drawn arrows stuck in the picture**, riding its transform. This uses `scPt` (Needs, spear 2).
2. **Self-drawing lines and stars,** and a whole figure that moves as one (the Count).
3. **`PZ` fields for the bow's charge glow:** its amount and its colour.
4. **A grey wash on the picture,** and a disc over a point.
5. **The Count:** his wind picture (budget 2), and the screen positions of the castle windows turned into world positions. Fallback: fly off the top.

**Sounds (bow):**

| cue | sound |
|---|---|
| `fin_bow_mark` | a soft chime |
| `fin_bow_flip` | a cloth whip |
| `fin_bow_loose` | a twang |
| `fin_bow_hit` | an arrow thocking in |
| `fin_bow_land` | a soft skid |
| `fin_bow_charge` | a creaking string and a rising tone |
| `fin_bow_lock` | a crisp click |
| `fin_bow_pierce` | a bright snap, then a sustained chord |
| `fin_bow_kneel` | a soft thump |
| `fin_bow_stone` | a low settling grind |
| `fin_bow_deflect` | a ringing parry |
| `fin_count_lift` | a shimmering wing beat, fading up |
| `fin_count_window` | a high glassy chime |

---

## 4. DAGGERS: "Shadow Star"

*Sources: character's "Shadow Star" (eight blinks weaving an {8/3} star of lines, the boss turning one beat late, the poise above, the X, the strings snapping, the cut puppet, the golem slumping); game-feel's purple smoke on vanishing; animator's Count who blinks away and is followed along his own red streak.*

**Owner's words:** "If daggers you tp back and forth delivering multiple stabs." There are eight blinks, each one **across** the boss to its other side, so the hero goes back and forth, with a stab at every station.

**Kept apart from the sword.** No trail of afterimages and no back-turned stillness. What stays behind is a star of purple lines.

**Memorable image.** An eight-point star of purple blink-lines woven around the boss, with the hero dropping out of its top, both daggers crossed for the final X.

**Length:** minis and golem 3.30 s, the Count 4.00 s.

**Marks:**
- The start is the hero's current spot, clamped to u ≤ c.hw + 50.
- **END MARK:** on the **far** side, x = c.x + f·(c.hw + 30), **facing the boss** (`-f`). Mirror rule applies.

**Stations.**
- A circle of radius R = max(55, .75·c.h) about the HEART. (Golem: R 70 about the CORE. Count: R 72 about the RUBY.)
- Station k sits at angle θk = 200° + k·135°, so every jump crosses the boss. A station below the floor is raised to h 4 (a crouched stab at the feet).
- Times the hero appears: .30, .54, .76, .96, 1.14, 1.30, 1.45, 1.59 (the gaps shrink from .24 to .14).

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Crouch** | Low: legs LOW, sy .86, lean +.18. Reverse grip: `ang` +1.3, `back` [-6,-24]. | stagger picture | z 1.14, fx = c.x, fy = HEART h + 20 | | `fin_start` |
| 0.20 | **Vanish** | hidden (`a` 0) | | | `spark(chest,'#c58bff',12)`, a purple smoke puff (`scPart` `dust` `rgba(60,30,90,.4)` ×6), `ring` 30 purple | `fin_dag_vanish` |
| 0.30–1.67 | **Eight blinks** | At each station, for .08 s: facing the HEART, body rot = (angle to the HEART) clamped to ±1.2, so he tips down from above and back from below. Pose: the `stab2` shape toward the HEART, `off` +20, `back` [-8,-46], legs DASH on the ground or AIR in the air. Then hidden again. | Each stab: a 2-unit jolt and a white flash (.04). **It turns to look where the hero was:** the picture flips its facing .06 s after he leaves, always one beat late. | shake 2 per stab | Per station: `impact(stab point,'#c58bff',0,ang,.8)`, `spark` white ×2. On leaving station k, a **star line** k → k+1: a scene-drawn constant band, `#c58bff` 2.5 wide with a 1 white core, drawing itself in over .05 and then **staying**. After station 8, the closing line 8 → 1. A `streak` (w 5, t .15) along each new line is the flash. | `fin_dag_blink` + `fin_dag_stab` per station, pitch +4% each |
| 1.75–1.95 | **Poise: the still beat** | Appears **above the boss** at h = HEAD h + 34, in the air: sy .88, rot +.4, both daggers raised and crossed overhead (`ang` -1.6, `back` [-2,-60]). A purple `halo` r 30. | still, facing wherever it last turned | z 1.14 → 1.24 | The eight lines glow brighter (2.5 → 3.5 wide), pulsing at 6 Hz | `fin_dag_poise` (a hush and a high whine) |
| 1.95–2.05 | **The X** (payoff) | Drops straight down the boss's **far side** in .10; both blades slash through the `cross` arc, `ang` -1.6 → +1.0 | | flash .20, shake 12, hold 1.97–2.10 | **The strings snap:** each line's endpoints whip into the HEART over .15 and vanish. Two big crossing `impact`s at the HEART (angles ±.78), `ring` 90 purple, `spark` white ×16. | `fin_dag_cross` |
| 2.10–2.35 | **Cut puppet** | Lands crouched at the END MARK **facing the boss**. Flicks both daggers to reverse grip (`ang` +1.3), then rises (sy .85 → 1, 2.20–2.60). | **It drops straight down in a heap:** sy 1 → .35 in .22 about the feet, rot +.25 as it folds. The head bobs once (sy .35 → .40 → .35). | | `debris(th.dirt[0],8)`, `ring(floor,50,'#5a3a8a')` | `fin_dag_drop` |
| 2.60–3.30 | **Tail** | standing, daggers in reverse grip | the heap fades 2.60 → 2.95 | | | `fin_end` 2.95 |

**End state:** the hero at the END MARK, facing the boss's old spot, both daggers in hand.

### Golem (3.30 s): "dark in the cracks"
- **The stations** are on R 70 about the CORE. Each stab lands on a crack or a joint, and leaves a **purple glow in that crack** (a purple stroke over the crack line, growing).
- **The X** crosses the core. The lines snap into the core, which flickers purple ↔ its live colour three times, then goes dark (a grey disc).
- **2.20–2.90: it slumps forward onto its knuckles:** rot +.35 about the feet, and it drops 21. Purple smoke leaks from the cracks: `scPart` `dust` purple, ×4, 0.15 s apart. It fades 2.75 → 3.00.
- Sound: `fin_dag_slump` replaces `fin_dag_drop`. `fin_end` at 3.00.

### Count Carmine (4.00 s): "the hunter out-blinks the vampire"
- **0.30–1.67: eight blinks.** **On blinks 2 and 4 he blinks away first.**
  - His picture flickers (alpha .2–.5 at 30 Hz, his own `tp` look) for .08 s, six scene bats burst off him, and he moves 60 sideways along a red streak (`#ff2d55`).
  - Blink 2 takes him one way and blink 4 takes him back again, so he ends at his starting spot: back and forth.
  - The hero's next appearance **follows his red streak exactly** (a purple line drawn over the red one) and stabs him at his new spot. The stations are recomputed about his current RUBY.
  - From blink 5 he can no longer escape, and at each stab two bats break off him and flutter away: his form is fraying.
  - Sound: `fin_count_blink` on his blinks.
- **1.75 the poise** above him. **1.95 the X** (flash .30).
- **2.10–2.90: he unravels into bats.** His picture fades 2.10 → 2.60 while 16 bats (`scPart` `bat`) spray outward from the stab points. Each pops into red sparks (`spark('#ff2846',3)`) between 2.60 and 2.90. Sound: `fin_count_bats` 2.10.
- The hero lands on the far side, facing. `fin_end` at 3.65; the scene ends at 4.00.

### Needs (daggers)
1. **The hero hidden and placed anywhere,** in the air, with rot each frame. This works with the existing PZ: `a`, `rot`, `air`, `x`, `y`.
2. **Up to 9 scene-drawn star lines** that draw themselves in, hold, then whip their endpoints to a point. Plain `streak` only for the flash.
3. **The boss's picture facing flipped during the scene** (`scPic` with `c.pf` negated).
4. **Squash of the picture to a heap** about its feet.
5. **The Count:** his picture moved during the scene, and an alpha flicker. No extra picture is needed.

**Sounds (daggers):**

| cue | sound |
|---|---|
| `fin_dag_vanish` | a breathy smoky pop |
| `fin_dag_blink` | a whoosh-pop |
| `fin_dag_stab` | a short slice tick |
| `fin_dag_poise` | a hush with a high whine |
| `fin_dag_cross` | two blades scissoring |
| `fin_dag_drop` | a limp, soft thud |
| `fin_dag_slump` | a grinding sag and a hiss |
| `fin_count_blink` | his own bat-flutter blink |
| `fin_count_bats` | a fluttering rush |

---

## 5. RAPIER: "Touché"

*Sources: game-feel's "Pinhole" (the dash that arrives already finished, the one-frame glint, the click that opens the hole); animator's rule that the strike is never shown landing, the salute and the boss that keeps living; character's salute and en garde, the boss looking down at the hole, the glowing-sand golem, and the Count's "Touché." and bow.*

**Owner's words:** "Rapier dashes in front of the boss or mini boss and at first no reaction but then there's a hole and they fall."
- It **dashes** in one thin line and stops **in front of** the boss, nose to nose.
- **No reaction:** the boss goes on breathing.
- **Then a hole** opens at the heart, and **it falls.**

**Kept apart from the sword.** The hero **faces the boss the whole time**; the sword's hero turns his back.

**The rule of this scene:** the strike is never shown landing. There is no impact star, no shake, no hold and no hit sound until the hole.

**Memorable image.** Nose to nose, the hero slides the rapier home without looking away. On the click, a small clean round hole opens through the boss's chest, and the sky shows through it.

**Length:** minis and golem 3.30 s, the Count 4.00 s.

**Marks:**
- Start: u = the hero's current distance, clamped to [c.hw + 110, c.hw + 200].
- Arrival: u = c.hw + 18 (golem c.hw + 20; Count 42).
- **END MARK:** the arrival + 10 (he steps back half a pace), facing `f`.

**Targets:** the hole goes through the HEART, the CORE, or the RUBY (see the shared table).

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Salute** | At the start: rapier vertical before the face, `ang` -1.57, `hand` [7,-46], legs STAND, `back` [-6,-24] (hand on the hip) | stagger picture | z 1.15, fx = midpoint, fy = c.y-55 | A crimson glint runs up the blade (`halo` r 6 `#ff7a92`, guard → tip, 0.05–0.30) | `fin_start`; `fin_rap_salute` .05 |
| 0.30–0.45 | **En garde** | `ang` -.03, `off` -13, `back` [-12,-52] (the fencer's raised back hand), legs STRIDE, sy .96, lean -.04 | | | `star4` white glint at the tip .40 | `fin_rap_guard` .30 |
| 0.45–0.51 | **The dash** | Gone. He arrives at the arrival mark **already finished**: the blade swept low and back (`ang` +2.6), lean +.10, legs STRIDE. One afterimage (`scGhost`) at the start, in a full lunge (aim at the HEART, `off` 30, lean .22, legs LUNGE), alpha .4, fading over .5. | **No reaction.** | z eases 1.15 → 1.30, centred between the two faces | **The only trace:** one needle `streak` (`#ff2d55`, w 2, t .5) from the start at heart height, through the HEART, to 40 past the boss; and **one frame** (.03 s) of `star4` white r 6 at the HEART. Nothing else. | `fin_rap_dash` (a thin whisper). No hit sound. |
| 0.51–1.40 | **Nothing** | Straightens: lean .10 → 0, legs EASY (0.51–0.70). Holds, face to face. **0.85 blade-flick:** `ang` +2.6 → +.6 → +.2 in .12. **1.00–1.40 sheathes without looking away:** the hand to STOW[5] (1.5,-25), `ang` → 2.5, `off` 0 → -60 (the blade slides into the sheath). | **It goes on breathing:** the picture swells sy 1 ± .012 at 0.5 Hz with a bob of 0.6. It doesn't know yet. | hold | the flick: a small crimson `crescent` (R 26, alpha .5) and **3** drops of `#c4142e` (the whole blood budget) | `fin_rap_flick` .85; `fin_rap_sheathe` 1.00 (a long scrape) |
| 1.40 | **Click** | Weapon stowed (`nw`) | **The breathing stops dead.** A pinpoint of white at the HEART: `halo` r 2 → 7, `star4` r 2 → 4 (1.40–1.55). **Eye:** snaps to it. | | | `fin_rap_click` (loud in the silence); `fin_rap_glint` 1.45 |
| 1.55–1.80 | **The hole** (payoff) | still, facing it | **Pierced** at the HEART: a round hole grows r 0 → 5·ps over .25 (eOut). The real background shows through it, with a crimson rim (`#ff2d55`, 1.4 px). | z 1.30 → 1.36, drifting onto the hole | A thin beam out of its back (`streak` hole → 70 behind, white, w 3, t .5); four white motes blow **through** the hole toward the hero; a soft flash .12 | `fin_rap_hole` (a hollow pok and a thin whistle of wind) |
| 1.80–2.10 | **It looks down: the still beat** | still | The picture tips forward +.10 about the feet | hold | | |
| 2.10–2.55 | **It falls** | At 2.25 he steps back half a pace (x 10 away over .2, legs STRIDE → EASY), eyes still on it | The knees go (sy 1 → .85, 2.10–2.22). Then it **topples forward**, past where he stood: rot +1.45 about the FRONT FOOT (2.22–2.55, easing in) | | At 2.55: `debris(th.dirt[0],8)`, `ring(floor,50,white)`, shake 6 | `fin_rap_fall` 2.55 |
| 2.60–3.30 | **A bow** | A small courtly bow: lean 0 → +.25 → 0 (2.60–2.95) | fades 2.70 → 3.00 | | | `fin_end` 2.95 |

**End state:** the hero at the END MARK, facing `f`, rapier sheathed. It is back in his hand at hand-off.

### Golem (3.30 s): "the light runs out"
- The hero arrives at c.hw + 20, with his head at its belly: a joke of scale.
- **The hole** opens dead centre in the CORE, r 9. The core's glow is covered by a grey disc as it **drains out of the back of the hole as glowing sand**: `scPart` `stream`/`drop` in its live colour, s 2, trickling to the floor 1.60–2.20 into a small glowing mound that fades.
- **1.95, 2.05, 2.15:** three pebbles drop out of its cracks, tink, tink, tink (`scPart` `chunk` ×1 each, `fin_rap_tink`).
- **2.20–2.65:** it tips face-down toward the hero, slowly. He steps aside. Shake 14. Sound: `fin_rap_golem_fall`.
- It fades 2.70 → 3.00.

### Count Carmine (4.00 s): "Touché"
He is beaten by his own blade, and he knows it.
- **0.05 he returns the salute.** His **salute picture** (rapier vertical before his face) comes up with the hero's, and the glint runs up both blades. Sound: `fin_count_salute`, a matching ting one note lower.
- **0.45 the dash** at his heart's height (h 66). The hero arrives 42 away, the arrival pose leaning back -.06 to look up at him.
- **0.51–1.40:** he goes on hovering in his salute: a bob of ±2 at 1 Hz. He does not know.
- **1.40 the click.** The ruby glints. **1.55 the hole through the ruby,** r 5; the pin is gone and the dark wall of the hall shows through.
- **1.80:** he tips forward to look down at the hole, then back up.
- **2.00: "Touché."** Floating text (`pops`, `#ff2d55`, small, l 1.4, rising slowly). His only line in the whole set. Sound: `fin_count_touche`, one low plucked string.
- **2.10–2.50:** he bows: his picture turns +.35 about (0,-20). The hero bows back (lean +.25).
- **2.50–3.40: rose petals.** He dissolves into 40 petals (`scPart` `petal`, in `#ff2d55`, `#ff7a92` and white, falling slowly and drifting sideways) while his picture fades out (2.55 → 3.20). He never touches the floor. Sound: `fin_count_petals` 2.50.
- `fin_end` at 3.65; the scene ends at 4.00.

### Needs (rapier)
1. **A growing round hole cut through the picture** (destination-out), with a rim, and the real background showing through. The scene draws its own copy of the picture for this.
2. **"No reaction":** the draft's picture is a frozen copy.
   - **Fallback (good enough, and cheap):** breathe it with `sy` 1 ± .012 and a small bob, then stop on the click.
   - **Better:** a live picture (`eSprite` drawn again each frame in its idle state).
3. **The weapon slid into the sheath:** a negative `off`, then stowed. Also a `PZ` field that draws the weapon at its STOW place.
4. **`scPic`:** a pivot at the FRONT FOOT, or about a given point (the Count's bow).
5. **The Count:** his salute picture (budget 2), and `pops` text.

**Sounds (rapier):**

| cue | sound |
|---|---|
| `fin_rap_salute` | a thin ting |
| `fin_rap_guard` | a soft boot scuff |
| `fin_rap_dash` | a silk whisper |
| `fin_rap_flick` | a whip-flick |
| `fin_rap_sheathe` | a long scrape |
| `fin_rap_click` | a crisp guard-click |
| `fin_rap_glint` | a tiny high ting |
| `fin_rap_hole` | a hollow pok and a wind whistle |
| `fin_rap_fall` | a muffled fall |
| `fin_rap_tink` | a small stone tink |
| `fin_rap_golem_fall` | a heavy landing |
| `fin_count_salute` | a matching ting, one note lower |
| `fin_count_touche` | one plucked low string |
| `fin_count_petals` | a soft rustle |

---

## 6. TRIDENT: "Stormfall"

*Sources: character's "Stormfall" (the bubble flattening, then bursting into a geyser launch, the storm answering at the apex, riding the bolt down, the crown of water, the boss electrified, a short shower, the quenched golem); game-feel's dimmed world at the thunder, the height check and the three-point pierce; animator's bubble bursting **as a wave**, the hero hanging on the shaft, and the Count's three tines on his three gold buttons with three bolts.*

**Owner's words:** "Trident does a flying launched stab on the head or core or whatever."
- **Launched:** the skill's bubble bursts as a wave and a geyser that throws the hero up.
- **Flying:** an arc up, then a long diagonal dive.
- **A stab on the HEAD** (humans) and **on the CORE** (golem). "Or whatever" covers the Count: his three gold buttons.

The trident's drawing, its bubble and its colour (`WP[6].lc`, teal `#4fe0c8` at present) come from the trident feature (`KIT/work/trident`, prefix `tr`). Read them from there; do not copy numbers. Lightning is `#eaf6ff`.

**Memorable image.** A fork of white lightning runs straight down the trident's shaft into the boss's head, while a crown of water bursts up around the strike.

**Length:** minis and golem 3.40 s, the Count 4.00 s.

**Marks:**
- Start: u = c.hw + 120.
- **END MARK:** u = c.hw + 70, facing `f` (the vault lands him there).
- **Apex A:** the target + (-f·80, -115) for humans, a 55° dive about 140 long. For the golem, the CORE + (-f·110, -130), a 50° dive.
- **Height check:** the warlord's crown is at h 90, so the apex puts his feet at about h 205 and his head at about 255. At z 1.08 the screen shows about 330 between the bars, with fy = c.y - 150. It fits.

**Placing the hero on the trident:** wherever the tines must be, put the hero's hand at the target minus (the trident's grip-to-tine length) along the dive line, and the body follows the line.

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Gather** | At the start: trident low and level, `ang` +.3, legs STRIDE, lean -.05 | stagger picture | z 1.10, fx = midpoint, fy = c.y-110 | A dark overlay over the sky (alpha 0 → .25); fallback, leave it out | `fin_start`; `fin_tri_gather` .05 (a distant rumble) |
| 0.15–0.55 | **The bubble** | Crouches deep inside it: legs LOW, sy .80, the trident pulled in vertical (`ang` -1.4) | | | The trident's own bubble forms, r 0 → 36. At 0.40–0.55 it **flattens** (rx 36 → 42, ry 36 → 28, its bottom on the floor). Three tiny lightning ticks on the tines at .30, .40 and .50 (6-unit white zigzags). | `fin_tri_bubble` |
| 0.55–0.90 | **Burst and launch** | Shoots up to A (eOut) in a forward somersault: rot 0 → +2π, legs TUCK, `air`, trident close (`ang` -1.4) | | z → 1.08, fy → c.y-150 | The bubble **bursts as a wave**: two low water crescents race out both ways along the floor (R 40 → 120, ys .3, teal, fading over .3). A geyser under him: `pillar(x,G,40,150,teal,.8)` with a white core 12 wide, for .4 s. `ring` 70 teal, `spark` teal ×20 spray, then a droplet trail (`spark` 1 every .03). | `fin_tri_launch` |
| 0.90–1.25 | **Apex: the storm answers** (the still beat) | Upright at A, floating y ±1. The trident raised high in both hands: `ang` -1.57, `hand` [3,-58], `back` [1,-48], sy 1.06. At 1.12–1.25 the trident turns to point down the dive line and his body leans into it. | **It looks up:** the picture tips back .08 | hold | **1.00, a bolt** from above the frame to the tines: a scene-drawn zigzag (6 segments, ±14 seeded jitter, white core 3 over a teal glow 7, .12 s). Flash .25, shake 6. Then the tines crackle: a white `halo` r 24, and three 10-unit zigzags every .05. | `fin_tri_thunder` 1.00 |
| 1.25–1.35 | **The dive: riding the bolt** | Along the line in .10: body rot ≈ the line's angle (about +.9), legs TRAIL, the trident leading. Two afterimages (`scGhost`). | | | A second zigzag, A → the target (w 7, t .4) | `fin_tri_dive` |
| 1.35 | **Strike** (payoff) | The tines on the CROWN of the HEAD. The hero hangs off the shaft above and in front: legs AIR, lean .5. | **Electrified** (1.35–1.75): the picture alternates white and a dark navy silhouette (`#0a1430`) at 12 Hz, trembling ±1 | flash .40, shake 16, hold 1.35–1.55 | The bolt grounds through the body: `pillar(c.x,G,12,320,white,1)` and `pillar(…,30,…,teal,.7)` for .25 s. **The crown of water:** 18 drops (`scPart` `drop`, teal and white) thrown up and out. Floor rings: 110 teal, 60 white. Three small white `impact`s at the three tines. Three short zigzag forks run from the body into the floor. | `fin_tri_strike`; `fin_tri_crackle` 1.55 |
| 1.75–2.25 | **Vault off** | Yanks the trident free and backflips (rot 0 → -2π over .35). Lands at the END MARK at 2.25: legs LOW → EASY. **Plants** the trident upright (`ang` -1.57, its butt on the floor), `back` [-6,-26] on the hip. | stiff, a last flicker | z → 1.12, fy → c.y-70 | **A short shower:** about 40 thin slanting screen-space rain lines, 1.75–2.75, fading | `fin_tri_land` 2.25; `fin_tri_rain` 1.80 |
| 2.30–2.65 | **Into the splash** | holds the planted trident | **Falls backward**, away from the hero: rot -1.45 about the BACK HEEL (easing in). At 2.65 it lands in a splash; two tiny zigzags crawl over it until 2.90. | shake 6 at 2.65 | `ring` 70 teal and 10 water drops | `fin_tri_splash` 2.65 |
| 2.70–3.40 | **Tail** | stands with the trident | fades 2.75 → 3.05; the dim lifts | | | `fin_end` 3.05 |

**End state:** the hero at the END MARK, facing `f`, the trident upright in hand. The rain and the dim are gone.

### Golem (3.40 s): "quenched"
- **The dive** comes in at 50° to the **CORE**. At the strike the hero ends **braced on the floor** (legs LOW, lean +.2) with the trident buried at an upward angle.
- **1.55–1.90: the core is quenched.**
  - A disc over the core blends from its live colour to grey-blue `#50606c` in .4 s.
  - **Steam bursts from every crack and from the core:** 5 bursts of `scPart` `dust` in `rgba(235,240,245,.55)`, s 12–20, rising, .1 s apart, and one white `pillar` (alpha .4) rising from the core.
  - Sound: `fin_tri_quench`.
- **1.90:** the vault off.
- **2.30–2.70: it sits down heavily:** sy .80, drops 10, rot -.05 back, no splash. Sound: `fin_tri_golem_sit` 2.40.
- It fades 2.75 → 3.05.

### Count Carmine (4.00 s): "three bolts"
**Indoors:** no sky dimming and no rain. Every lightning flash turns the four crimson castle windows white for .08 s. If the windows can't be drawn, use the flash alone.

- **0.15–0.55 the bubble.** At 0.55 he **rises** to escape: B.y G-34 → G-60 (0.55–0.85). His gold buttons are now at h 63 to 76.
- **0.55–0.90 the waterspout.** The bubble bursts downward into a spout: a teal `pillar` growing 0 → 110 under the hero, lifting him, crouched on its top, until his chest is level with the buttons (his feet at h about 30).
- **0.90–1.12 the flying stab, horizontal.** He launches off the spout top in a flat flight from u c.hw+150 to the target: lean +1.2 (the body flat), legs TRAIL, the trident level (`ang` 0), with a teal `streak` (w 6) and a zigzag thread along the path.
- **1.12: three tines on his three gold buttons.** The tines are spread across the shaft, so in level flight they line up with the buttons' column (6.5 apart). If the trident's drawing spaces them differently, put the three impacts on the buttons anyway.
  - **Both hang in mid-air**: the hero on the shaft, legs AIR. Hold 1.12–1.28.
  - Sound: `fin_tri_strike`.
- **1.30, 1.50, 1.70: three bolts,** one per tine, each bigger: flash .25 / .30 / .40, shake 10 / 12 / 16. On each bolt he shows as a **black silhouette** for 2 frames against the white flash. Sound: `fin_count_bolt` ×3.
- **1.90:** the hero pulls free and backflips off, landing on the END MARK at 2.25. The spout collapses into spray (`spark` teal ×20).
- **2.00–3.10: ash.** Still hanging in the air, he washes to grey (`#6a6470`, 2.00–2.40) and **crumbles to ash**.
  - His picture fades 2.40 → 3.00 while grey ash (`scPart` `dust`, s 2–4, falling, not rising) drifts to the floor.
  - The spout's water spreads across the floor (a thin teal ellipse, rx 20 → 140, alpha .4 → 0, 2.20–3.20) and **carries the ash sideways** (ash vx ±60 along the floor).
  - He never touches the floor. Sound: `fin_count_ash` 2.40.
- `fin_end` at 3.65; the scene ends at 4.00.

### Needs (trident)
1. **The trident feature's own pieces:** its weapon drawing and grip-to-tine length (for `weapon2`/`drawP` with weapon 6), its bubble drawing at a given squash, and `WP[6].lc`. The finisher must be registered as `FIN[6]`. If the trident feature isn't merged yet, `FIN.gen` stays the fallback.
2. **A zigzag lightning effect:** a polyline with seeded jitter, a white core and a coloured glow, drawn in `bk`/`fr` for a set time.
3. **Rain** (about 40 slanting lines in screen space) and **a sky dim layer.** Fallback for both: leave them out.
4. **Picture tints:** a flicker between white and a navy silhouette, a black silhouette, and a grey wash.
5. **A moving pillar** under the hero (the spout). This is drawing only; the hero's height comes from `PZ.y`.
6. **Castle windows flashing** (the Count). Fallback: `flash` only.

**Sounds (trident):**

| cue | sound |
|---|---|
| `fin_tri_gather` | a distant rumble |
| `fin_tri_bubble` | a wobbling, rising hum |
| `fin_tri_launch` | a bursting splash and an upward whoosh |
| `fin_tri_thunder` | a close thunderclap |
| `fin_tri_dive` | a short tearing hiss |
| `fin_tri_strike` | thunder and a big splash together |
| `fin_tri_crackle` | a sizzling buzz |
| `fin_tri_land` | a wet boot landing |
| `fin_tri_rain` | a brief downpour |
| `fin_tri_splash` | a body into water |
| `fin_tri_quench` | a huge "TSSSHH" |
| `fin_tri_golem_sit` | a grinding thud |
| `fin_count_bolt` | a lightning strike |
| `fin_count_ash` | a dry crumble under running water |

---

## 7. BARE FISTS: "Return to Sender" (both daggers thrown)

*Sources: character's "Return to Sender" (the march that walks the boss back, the uppercut launch, looking up with his back turned, the catch, the crash behind him, the stagger stars, the golem's head rolling to his feet); game-feel's still beat with the fist glowing, the daggers recalled from wherever they lie, and the Count's empty cape drifting down; animator's head-height reach and dagger glints.*

**The owner gave no words for this scene.** It is the only scene where a boss is launched, and the only one where the hero turns his back.

**Memorable image.** The hero catches both daggers out of the air, his back to the boss, while the boss crashes to the ground right behind him.

**Length:** minis 3.40 s, the golem 3.50 s, the Count 4.00 s.

**Marks:**
- Start: u = c.hw + 20, close.
- **The march** shoves the boss 9 per punch (6 punches: 54), and the hero follows. If 54 + c.hw + 40 of room is not there behind the boss, the shove shrinks to fit.
- **END MARK:** x = c.x - f·(c.hw + 20) + f·(march - 12), **facing `-f`**. The hero ends with his back to the boss.
- **Golem:** a march of 3 per punch, facing `f`. **Count:** facing `f`.

**Targets:** punch heights stay within what the hero can reach (hero-local -24 to -50): the face on small minis, the belly on the warlord and champion. The uppercut takes the CHIN; the golem's JAW; the Count's CHIN.

**The daggers.** `P.dg` is 0, and each dagger is in one of these places:
- stuck in the boss (`o.stuck`);
- lying on the floor (`drops`);
- carried by a thief (`o.loot`; the start-of-death clean-up already drops it);
- still in flight (`knives` with `dag`).

From the uppercut on, the scene **hides the real records** and draws two dagger props from their real positions. **At the catch it calls the game's own `recall()`**, which sets `P.dg` = 2 and clears every record. Skip rule: see the style guide.

### Beat sheet (humans)

| t | beat | hero (PZ) | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | **Inside the guard** | A boxer's guard: `hand` [11,-42], `back` [6,-46], lean +.10, legs STRIDE, bouncing y = -1.5·\|sin(T·12)\|. A carried shield stays on the back arm, and that arm's punches use the shield-bash pose. | stagger picture | z 1.18, fx = midpoint, fy = c.y-50 | | `fin_start`; `fin_fist_ready` .05 |
| 0.15–1.15 | **The march: six punches** | **.15** jab, front → [24,-46]; **.30** jab, front; **.45** straight, back fist → [26,-44]; **.66** body blow, front → [22,-28]; **.84** body blow, back; **1.02** overhand, back fist from [2,-56] down to [24,-44] with a hop (y -5). Each fist reaches its target in .05 and returns in .08. After each punch the hero steps in by the same shove. | **Shoved 9 back per punch**, so the pair walks across the floor. A head punch snaps the picture back (rot -.10 for .1); a body blow folds it (rot +.12). | fx follows the pair; shake 3 (5 on the overhand) | Per punch: `impact(target,'#f4f0ff',0,ang,.9)` (`'#ffd9a0'` on the body blows and the overhand) and `ring(target,22,white)`. Two dust puffs at the boss's feet as it skids. | `fin_fist_jab` / `fin_fist_body` / `fin_fist_over`, one per punch |
| 1.20–1.50 | **Wind-up: the still beat** | Drops low: legs LOW, sy .82, lean -.05. The back fist goes down by the knee [4,-14]; the front arm guards the face [10,-48]. | sways, dazed (rot ±.03) | z 1.18 → 1.22. **Eye:** the fist. | The fist glows: `halo` `#ffd9a0` r 10 → 20, `star4` white r 2 → 6. A dust `ring` r 30 at his feet. | `fin_fist_charge` |
| 1.50–1.65 | **The uppercut** (payoff) | Springs up: y 0 → -30 in .12, rot -.15, sy 1.10. The back fist sweeps [4,-14] → [16,-72] straight up past his head; the front arm drops to [4,-30]. | Contact at the CHIN at 1.53. **Launched straight up** after the hold: 1400 u/s, turning +1.2 rad/s; out of the top of the frame by 1.85. | flash .30, shake 14, hold 1.53–1.65 | `impact(chin,'#ffd9a0',1,-1.57,1.4)`, `streak` chin → top of the frame (w 6, t .35), `ring(chin,60,white)`. **The daggers tear free:** out of its body with it, or bounced up off the floor. Two dagger props spin up to h 210 (12 rad/s) on arcs that bring them back over the hero. | `fin_fist_upper` |
| 1.70–2.20 | **Looking up** | Lands at 1.70 (sy .90 → 1). **Turns his back at 1.85** (facing → `-f`) and takes one easy step away (12 over .25). Fists lowered, looking up over his shoulder: lean -.12, rot -.10. | gone | z → 1.12, fy rises 40 | A white `star4` twinkle (r 6) at the top edge at 2.00, where the boss vanished; the daggers glint at their peak | `fin_fist_twinkle` 2.00 |
| 2.25–2.45 | **The catch** | The front hand goes up to [12,-56]. **Dagger one** is caught at 2.30 and the weapon is drawn holding 1. **Dagger two** at 2.40, drawn holding 2: the same hand, as the game draws both from one grip. **`recall()` at 2.40.** | falling back in from the top edge at 2.30, at 1100 u/s, turned flat | | `spark('#c58bff',6)` at the hand on each catch | `fin_fist_catch` ×2 |
| 2.45 | **The crash, right behind him** | **Doesn't look round.** Flicks the daggers into reverse grip (`ang` +1.3). | Lands flat on its back (rot -1.57) at its shoved x, right behind his back | shake 16, hold .06 | `blast(x,70,'#ffd9a0',G)`, `debris(th.dirt[0],20)`, a crack, `ring` 120 white | `fin_fist_crash` |
| 2.55–3.40 | **Stars** | stands, back turned | Three ✦ circle over its head (an ellipse 16 × 5, 3 rad/s, scene-drawn on a body already down). It fades 2.75 → 3.05. | | | `fin_end` 3.05 |

**End state:** the hero at the END MARK, facing away from the boss (`-f`), **holding both daggers** (`P.dg` = 2, the records cleared by `recall()`).

### Golem (3.50 s): "heads up"
- **The march** shoves it only 3 per punch, and the punches raise rock chips (`debris('#8a9098',3)`) instead of rings.
- **1.53: the uppercut lands under the JAW.** The body doesn't fly.
  - **The head block is cut off** (`scCut` with a level line at picture y -41) and rockets up out of the frame together with the daggers.
  - The headless body stands, its core flickering.
  - Sound: `fin_fist_pop`.
- **The hero does not turn his back here,** because the punchline is in front of him: he faces `f`. The catch is at 2.30 and 2.40.
- **2.50–2.85:** the head comes down in front of him with a thunk, bounces once and **rolls to his feet**, stopping against his boot (the piece spinning as it rolls). Sound: `fin_fist_head_roll` 2.50.
- **2.60–2.95:** the headless body **falls backward whole** (rot -1.45 about the BACK HEEL). The core goes dark when it lands. Shake 16. Sound: `fin_fist_golem_fall` 2.95.
- Everything fades 2.95 → 3.20. `fin_end` at 3.15.

### Count Carmine (4.00 s): "only the cape comes back"
- **The march** pushes him back through the air, still bobbing.
- **1.53: the uppercut** at his CHIN (the jump reaches about h 100). He is **launched up into the dark of the vault**, 340 up in .35. The camera does not follow; it holds on the hero.
- **2.30 / 2.40: the catch,** facing him. The hero does not turn away; he watches the dark above.
- **2.45–2.85:** dust and grit fall from above (`scPart` `dust` grey ×8, falling), as if he hit the vault. Sound: `fin_count_vault`.
- **2.55–3.30: his empty cape drifts down alone.**
  - It is a cut piece of his picture: `scCut` on a vertical line at picture x -12, which leaves almost all cape.
  - It swings x ±20 at 1.2 Hz and turns ±.3 as it falls from the top of the frame, landing at the hero's feet at 3.30 and settling flat (sy .3).
  - Three bats (`scPart` `bat`) flap away from it as it touches down.
  - Sound: `fin_count_cape` 2.55.
- **He never comes back,** and he never touches the floor. The cape fades 3.40 → 3.70. `fin_end` at 3.65.

### Needs (fists)
1. **Hide the real dagger records** (`o.stuck`, `drops`, dagger `knives`) from the uppercut on, and draw dagger props from their positions. Call `recall()` at the catch.
2. **The skip rule:**
   - Enter-skip also calls `recall()`; this needs a fists-only hook on `scEnd(skip)`.
   - `noScene()` does not, which keeps the old behaviour and the suite unchanged.
   - Flag for the engine owner: this is the one outcome a finisher adds.
3. **A `PZ` field for how many daggers are in hand** (0, 1, 2), so the weapon is drawn holding 1, then 2, while `P.dg` is still 0.
4. **Moving the picture and the hero together** (the march), launching the picture off the screen and dropping it back, and `scCut` pieces with their own motion (the head, the cape).
5. **The ✦ stars** drawn by the scene. This is not the game's stagger text.

**Sounds (fists):**

| cue | sound |
|---|---|
| `fin_fist_ready` | a knuckle crack |
| `fin_fist_jab` | a quick smack |
| `fin_fist_body` | a deep thud |
| `fin_fist_over` | a heavier smack |
| `fin_fist_charge` | a spring winding up |
| `fin_fist_upper` | a cracking whump and a rising whistle |
| `fin_fist_twinkle` | a small ding |
| `fin_fist_catch` | a bright metal click into a palm |
| `fin_fist_crash` | a body slam with a bounce |
| `fin_fist_pop` | a stone cork popping |
| `fin_fist_head_roll` | a grinding roll |
| `fin_fist_golem_fall` | a heavy crash |
| `fin_count_vault` | a distant stone thud overhead |
| `fin_count_cape` | a soft cloth flutter |

---

## WHAT THE SCENE SYSTEM MUST ADD (all seven, most important first)

Nothing here pushes a finisher past the engine's 4 s limit: the Count's versions run exactly 4.00 s.

1. **Body points through the picture transform:** `scPt(c,x,y)` gives the world position of a point in picture units, after the picture's offset, rotation and squash. Everything that rides the body depends on it: jab stars, arrows, lines, holes.
2. **`scPic` grows:**
   - a pivot choice: feet, BACK HEEL, FRONT FOOT, or any point;
   - squash `sy` about the feet;
   - mirroring (a facing flip);
   - a white flash;
   - tints: a grey wash, a navy or black silhouette;
   - clipping at the floor line;
   - **round holes** cut out with a rim (destination-out).
3. **More `PZ` fields:**
   - how many daggers are in hand (0, 1, 2);
   - the bow's charge amount and its colour;
   - the weapon drawn at its STOW place (sheathed);
   - (optional) the weapon drawn behind the boss. Fallback: the spear's method of redrawing the picture in `fr()`.
4. **Count pictures:** extra snapshots of `drawB`, each drawn once:
   - wind (rapier forward): spear, bow;
   - salute (rapier vertical): rapier;
   - no blade: axe.

   No scene needs more than 2 pictures.
5. **New cheap effects:**
   - zigzag lightning;
   - screen-space rain (about 40 lines);
   - a dim layer under the actors;
   - shockwave crests drawn by the scene (`crescent`, never `wave()`, which harms);
   - a camera jolt;
   - castle windows flashing.

   Each one has a fallback in its scene.
6. **Props drawn by the scene:** dagger props starting from the real records, with those records hidden; the Count's rapier stuck in the floor; the golem's core ball; star lines and constellations; jab stars.
7. **Hand-off:** at the end, a mini's body and every prop are already faded (the engine's `kill()` and `miniDown()` then fire the gold burst and the chest). The Count leaves with `B.scGone` = 1. The fists' `recall()` also runs on an Enter-skip.
8. **Caps respected:** 6 afterimages, 160 particles, 40 streaks. Every hit-stop is a pose hold on the scene's clock.

## RUNNING TIMES

| scene | humans | golem | Count | still beat (minis) | payoff (minis) |
|---|---|---|---|---|---|
| spear | 3.40 | 3.40 | 4.00 | 1.53–1.90 | 1.90 |
| axe | 3.40 | 3.40 | 4.00 | 1.00–1.50 | 2.13 (the landing) |
| bow | 3.40 | 3.40 | 4.00 | 1.50–1.90 | 1.90 |
| daggers | 3.30 | 3.30 | 4.00 | 1.75–1.95 | 1.95 |
| rapier | 3.30 | 3.30 | 4.00 | 1.80–2.10 (after the hole, as the owner asked) | 1.55 (the hole) |
| trident | 3.40 | 3.40 | 4.00 | 0.90–1.25 | 1.35 |
| fists | 3.40 | 3.50 | 4.00 | 1.20–1.50 | 1.53 |


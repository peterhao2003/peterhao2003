# Finishing moves: one per weapon (character pass)

Storyboards for the seven boss finishers that sit beside the sword's model scene ("cut to pieces"). This file contains no game code. Every number refers to base.html 1.4.1.

Each scene is built around one picture. Its weapon, its rhythm and the way the boss ends all belong to that scene, and no other scene in the set shares them:

| weapon | approach | rhythm | how the boss ends | the one image |
|---|---|---|---|---|
| sword (model) | rush of slashes | fast, then still | comes apart along the cuts | (built already) |
| spear | rooted, from reach | accelerating drumroll, silence, one crack | run through, held up, slides off | one gold line ruled across the whole screen through the boss's heart |
| axe | lumberjack at the base | chop ... chop ... CHOP | felled stiff like a tree; the world bounces | the boss falling rigid as a felled tree |
| bow | from the air, at range | five ticks, a held breath, a snap | a constellation burns on it, then it drops | gold stars joined into a constellation on the boss |
| daggers | from every side (blinks) | eight blinks, faster each time | strings cut: drops like a puppet | an eight-point star of purple blink streaks woven around the boss |
| rapier | one pass, a duel | salute, one silk "shff", nothing, nothing ... | looks down at a hole, falls at your back | a clean round hole through the chest, sky showing through it |
| trident | launched up, falls with the storm | rising, hang, thunder | lightning down the shaft, a crown of water | lightning running down the trident into the boss, water crowning up |
| bare fists | close, marching forward | pummel, wind-up, launch, quiet, catch | knocked into the sky, crashes back | the hero catching both daggers out of the air as the boss crashes behind |

---

## 0. Conventions (read once)

**Scene clock.** Each beat has a start time in seconds on a single clock that begins when the boss reaches 0 health. Hit-stops are held frames, and they count toward the scene's time. Black bars slide in over 0.00 to 0.20 and out over the last 0.25 s, and that slide-out is included in every total. Enter, or `noScene()`, jumps straight to the **End state**.

**Places.** `F` is the hero's facing (+1 when the hero faces right). `bx` is the boss's x at the start. A hero position is written `u`, meaning hero x = `bx + F*u`, so a negative u puts the hero on the near side of the boss. Heights are written `h`, units above the ground (y = G − h). Before the scene starts, the boss is turned to face the hero (`o.f = −F`).

**Hero pose words** match the names in `swingPose` and `drawP`:
- `ang`: the weapon angle in the hero's frame. 0 points ahead, −1.57 straight up, +1.57 straight down.
- `off`: the weapon pushed along its own line (a thrust), as in the code.
- `rot`: body rotation about the hips. Positive pitches forward. (This is the scene system's body rotation.)
- `lean`: the game's own lean, positive forward. `st`: stance spread, 0..1. `sq`: squash in y (1 = normal, less than 1 = crouched). `dx`/`dy`: offset from the hero's x and feet.
- Hands are in the hero's local units: x ahead, y up and negative, as in the code. The shoulder is at (3.9, −38.6) and the head centre at about (0, −52). The "front hand" is the weapon hand, the "back hand" the off hand.
- Base weapon poses already in the swing tables are named when one fits, for example "SWG spear H[0] thrust (pull −20, push 52)".

**Effect tags.** Each effect is tagged with how it is drawn.
- **[once]**: spawned a single time with the game's spawners: `spark`, `debris`, `ring`, `impact` (star burst), `streak`, `blast`, `cracks.push`, `pops.push` (floating text), plus `shake`, `flash`, `hst`.
- **[frame]**: drawn every frame of the beat by the scene: `halo`, `pillar`, `thrustFx`, `crescent`, `star4`, lines, props.
- Streaks are capped at 40, so a scene never needs more than 24 alive at once. Colours are the weapons' own `WP[w].lc`/`hc`; for the trident, whatever its feature sets (aqua `#5fd8ff` and white are assumed here).

**Framing.** With bars at about 36 px each, the visible height at zoom 1.12 is about 300 units. The camera centre is given as `cx` (x) and `ch` (height above ground of the screen's centre). Default: `cx` = midway between hero and boss, `ch` = 120.

**Placement.**
- The boss is snapped to the ground: a mini boss to `o.y = G`, the Count to `B.y = G−34`.
- The hero is placed at the beat's `u`. If that x would fall outside 30..WW−30, or beyond an arena wall, the whole scene is **mirrored**: the hero goes to the other side and F flips.
- At the start, other foes, shots, zones and timers are cleared. `miniDown`'s own cleanup and `check()` already do this. The scene runs that cleanup first and keeps the chest and the message for its end.
- A shield the hero carries (sword, spear, fists) stays on the back arm, drawn as usual at the back hand. No beat uses it.

**Before the first frame** the scene forces the following:
- On the boss: no wind-up outline or "!" marks, `o.roll = 0` (the golem must not be a ball), stagger pose (`o.s='stagger'`) with the ✦ text hidden unless a beat asks for it, and `o.hf = 0`.
- On the hero: not in bat form (`P.dash = 0`, `P.sk0 = ''`, so drawP's vampire bat branch never fires), `P.hurt = 0` (no hurt blink), no swing (`P.act = null`).

---

## 1. The body map: weak spots, the core, the hole

All points are in the boss's own picture units (x ahead of the boss, y up and negative), multiplied by its scale `s = o.sc`. The foe picture is 144 × 124 with its origin at (60, 92). The Count is drawn live with no scale, so his points are relative to `(B.x, B.y)`.

### 1a. Landmarks (h = height above ground)

These come from `human()`, `eweap()`, `dGolem()` and `drawB()`.
- **HEAD**: head centre `(1, −43.5−tall)`, radius 7.2.
- **HEART**: the middle of the torso, which runs from the shoulders at `SHY = −33.5−tall` down to the waist at −14.6. The heart is taken as `(0, −26−tall)`.
- **KNEE**: the thigh hangs 9.8 from the hip at −17, so the knee is at about −8.
- **Weapon hand**: in the stagger pose the grip is at `(8, −24−tall)`, and the weapon points forward and slightly down (ang about 0.15). A caster's staff orb therefore sits 28 along it, at about `(36, −20−tall)`.
- `tall` = 4 for the wide bodies (warlord, champion) and 0 for the others. Half width `w2` = 12.5 for the wide bodies, 9.5 for the rest.
- A value marked "≈" is my estimate from the drawing, not a constant in the code.

| body | s | HEAD | HEART | KNEE | weapon hand / orb | half width |
|---|---|---|---|---|---|---|
| warlord (wide, `tall`=4) | 1.75 | h 83 | h 52 | h 14 | axe hand (8, −28)·s, h 49 | 22 |
| archmage (robe) | 1.25 | h 54 | h 33 | robe hem h ≈ 3 | staff orb (36, −20)·s, h 25 | 12 |
| necro (robe) | 1.3 | h 57 | h 34 | robe hem h ≈ 3 | staff orb (36, −20)·s, h 26 | 12 |
| duelist | 1.2 | h 52 | h 31 | h 10 | rapier hand (8, −24)·s, h 29 | 11 |
| champion (wide, plate) | 1.6 | h 76 | h 48 | h 13 | sword hand (8, −28)·s, h 45 | 20 |
| golem | 2.1 | head block (1, −46.5)·s, h 98 | **core** (1, −26)·s, h 55 | — | fists ≈ (±17, −12)·s, h ≈ 25 | 38 (+ fists 46) |
| Count (hovering, `B.y = G−34`) | 1 | (0, −45), h 79; burning eye (4.5, −44) | ruby cravat pin (0, −31.6), h 66 | — | rapier hand (10, −18), h 52 | 12 (cape to −48) |

**The Count's hall** (`castleWin`, `castleLive`). Four tall arched windows are painted into the screen-fixed background at screen x 130, 310, 490 and 670, from h 134 up to h 298. Each casts a faint shaft of light down to the floor. At his death he is in his third phase, so the windows are **crimson `#a01428` with a black eclipse disc** ringed in red. Two chandeliers hang from the top of the screen at x 310 and 490, down to h 318. "The dark of the vault" means above the top of the frame.

Two facts about the state of these bodies when they die:
- The champion is always in his third phase at 0 health. His shield was cast aside in the second (`noG`, `guard = 0`), and `human()` draws it only while `o.guard > 0`, so he dies **without a shield**. The plate is what is left to beat.
- The golem is always in its second phase at 0 health, so its core is its **live colour, orange `#ff8a3a`**. Every "core" beat below uses the core's live colour; it is not a fixed colour.

### 1b. "The weak spots" (bow)

The bow lights **five** spots. The last one, the signature, is shot with the final heavy arrow. Each spot is a gold ring that turns white when an arrow lands in it.

| body | spots 1 to 4, in shot order | spot 5 (signature, the final arrow) |
|---|---|---|
| warlord | front knee, axe wrist, rear shoulder, heart | the brow between his horns |
| archmage | robe hem, staff hand, shoulder, heart | the orb at the head of her staff (it bursts into violet sparks) |
| necro | robe hem, staff hand, shoulder, heart | the green skull-orb on his staff |
| duelist | front knee, sword wrist, shoulder, heart | the mask (it cracks in two) |
| champion | front knee, sword wrist, heart, rear shoulder | the gap in his plate under the sword arm, just below the shoulder plate (≈ (9, −32.5)·s) |
| golem | the midpoints of its two crack lines, (−7, −28)·s and (6.5, −34)·s, plus its two moss tufts (−12, −38)·s and (12, −36)·s | the core |
| Count | seven stars that make **a bat**: left collar-wing tip (−18, −51), head/eye (4.5, −44), right collar-wing tip (18, −51), outer cape tip (−48, 6), rapier hand (10, −18), lower cape tip (−31, 18) | his heart, the ruby pin (0, −31.6) |

### 1c. "The core" (trident: its dive aims here)

| body | the core | the dive angle |
|---|---|---|
| the five humans | the crown of the head, HEAD + 0.5·head size. On the champion it is the helm's crest and plume. | straight down (ang +1.57) |
| golem | its glowing core, h 55. Water meets fire here. | 50° down and forward |
| Count | his heart (the ruby pin), so the trident works as a stake | 60° down and forward, pinning him to the floor |

### 1d. "The hole" (rapier)

A clean round hole, cut out of the boss's picture, through which the real background shows.

| body | where | radius |
|---|---|---|
| the five humans | the HEART | 5·s |
| golem | dead centre of the core: the core's light drains out of it | 7·s |
| Count | the ruby pin over his heart; the pin is gone and the hole is in its place | 7 |

---

## 2. Endings side by side (checked so that no two match, and none comes apart like the sword)

| | humans | golem | Count |
|---|---|---|---|
| sword | comes apart | comes apart | comes apart |
| spear | held on the spear, then pitches forward onto the face as it slides off | core pierced, its light **shoots out along the line**, then the whole body **sinks knee-deep into the ground** like a standing stone, in one piece | **lifted high on the spear like a banner** and dissolves into crimson motes that rise to the vault |
| axe | felled backward, **rigid like a tree**; the world bounces | topples like a tower and **shatters on impact** into five rocks; the core rolls out and dims | **hooked out of the air and slammed flat to the floor** for the first time; his rapier flies out and sticks quivering upright in the floor |
| bow | arrows studding it, sinks to its knees, then falls onto its side | **turns into a plain grey statue where it stands**; the shards fall out of orbit, the moss stays | the bat constellation **lifts off his body and flies out of the high window**; he drops limp |
| daggers | the blink streaks snap like strings, and it **drops in a heap like a cut puppet** | purple light floods its cracks, and it **slumps forward onto its knuckles**, head bowed, purple smoke leaking | **his rapier snaps at the hilt** (the blade rings on the floor), then he sinks down |
| rapier | looks down at the hole, then **falls forward at the hero's back** as the blade is sheathed | glowing sand trickles out of the hole, the shards drop one by one (tink, tink, tink), then it **tips face-down** | says "Touché.", bows, and **bats pour out through the hole**; the empty cape falls |
| trident | flickers white and black (electrified), then **falls backward into a splash** | the core is **quenched**: steam bursts from every crack and it **sits down heavily** | **staked to the floor**; he crumbles to **grey ash that the spreading water washes away sideways**, and **the trident is left standing alone** in the floor |
| fists | **launched into the sky**, crashes down on its back behind the hero, with stagger stars circling | the **head is punched off** and flies up; it lands and rolls to the hero's feet, and the body falls back whole | launched up into the dark of the vault, crashes down; **his white cravat drifts down last and settles over his face like a white flag** |

**Places.** Each mini boss dies on its own island theme (`MTH`): warlord in the volcano, archmage in the arcane observatory, golem in the quarry, necro in the grave marsh, duelist on the moonlit bridge, champion at the crimson gate. The Count dies **indoors** in his hall (`th.castle`). Any sky, rain or off-the-top beat therefore has an indoor version for him: the dark of the vault above the frame, and the high windows (`castleWin`) for flashes.

---

## 3. SPEAR: "One Line"

**The memorable image:** the hero frozen in a deep lunge, spear dead level, the boss run through. One ruled gold line runs from the hero's back hand straight through the boss's heart and on to the edge of the screen, and for a heartbeat the rest of the world is dimmed grey.

The spear does not move its feet. It is all reach: a drumroll of jabs that never steps forward, a silence, then one line.

### Beat sheet (human mini boss)

**0.00 Coil**
- Hero: snaps to `u = −(halfwidth + 66)`, facing F. Pose: SWG spear H[0] wind-up held (ang −0.04, off −20, lean −0.07, st 0.6). Back hand on the shaft at (−4, −32), front hand at the shoulder line.
- Boss: stagger pose, still.
- Camera: bars in. Zoom 1.0 → 1.12 by 0.25. cx midway, ch 110.
- Effects: [frame] halo on the spear tip, gold `#ffe45e`, r 8.
- Sound: `fin_spear_coil` (leather creak and a short indrawn breath).

**0.25 to 1.40 The drumroll: 14 jabs, accelerating**
- Timing: jab k (k = 0..13) starts at `0.25 + Σ(0.11 − 0.004·i)` for i < k. The first gap is 0.11 s and the last about 0.06 s. Jab 13 lands at about 1.37.
- Each jab takes 0.035 s out and 0.04 s back: off −6 → +30 → −6. Its angle is the aim at the HEART plus this cycle: [−0.30, +0.22, −0.12, +0.34, −0.04, +0.26, −0.36, +0.10, −0.22, +0.30, −0.16, +0.18, −0.28, +0.06]. The points spread from knee to head.
- Hero body: feet planted (dx stays 0). Lean pulses .10/.16 per jab. The front hand slides along the shaft (front hand x = 8 + off·0.5), and the back hand stays at (−4, −32).
- Boss: each jab shoves it 1.3 units back, about 18 in all. Every second jab it flashes white (`hf = .05`). It is pinned in place, never knocked off its feet.
- Camera: zoom creeps 1.12 → 1.18. Shake 2 per jab, never above 4.
- Effects:
  - [frame] `thrustFx` along each jab's line, L 70, gold, for 0.18 s. At top speed four or five overlap, so a **fan of gold lances** blooms from the hero's hands.
  - [once] per jab: `impact(tip, '#ffe45e', 0, ang, .7)`.
  - [once] every third jab: `spark(tip, '#ffffff', 3)`.
- Sound: `fin_spear_jab` once per jab, pitch +3% per jab. Under jabs 9 to 13, one `fin_spear_rattle` (a rolling wooden drumroll).

**1.40 Silence**
- Hero: stops dead. Draws the spear all the way back: ang −0.02 (aimed level at the HEART), off −24, back foot slides back (dx −8), sq 0.94, lean −0.12, st 1.
- Boss: sways half a step forward, and the head drops 3 units. Dazed.
- Camera: holds still with no shake.
- Effects: [frame] the tip's halo grows r 8 → 22 and turns gold → white over 0.35 s.
- Sound: nothing for 0.25 s, then `fin_spear_glint` (one high, thin "ting").

**1.80 to 2.10 The line (a held frame: hit-stop 0.30)**
- Hero: in 0.06 s, dx −8 → +34 into a deep lunge. st 1, lean +0.28, rot +0.10, ang −0.03, off +54 (SWG spear H[0] push).
- Boss: the spear is drawn **behind the boss's picture**, so the shaft disappears into the chest and the tip comes out of the back about 30 units.
- Camera: zoom snaps 1.18 → 1.26 on the HEART. No shake until the held frame ends.
- Effects:
  - [frame for 0.3 s] the world except the hero, the boss and the line is drawn at 50% (a dim layer).
  - [frame 1.80 → 2.40] **the line across the whole screen**, drawn by the scene: a constant ruler-straight band from the back hand to the screen edge in F, 3 units wide, gold `#ffe45e` with a 1-unit white core. Alpha 1 through the held frame, then fading to 0 by 2.40.
  - [once] a `streak` along it, w 6, t 0.2, only as the flash on top (`drawStreaks` tapers and fades from its first frame, so it cannot be the line itself).
  - [once] `impact(exit point, '#ffe45e', 1, 0, 1.3)` big star at the exit, `ring(entry, 40, '#ffffff')`, flash 0.25.
- Sound: `fin_spear_pierce` (a dry crack, then a long ringing note).

**2.10 Held on the spear**
- Hero: holds the lunge. The spear rises a little (ang −0.03 → −0.10).
- Boss: rides the spear. The picture rotates 0.10 back about its feet, and the feet lift 4 units.
- Camera: shake 10 [once] as the held frame ends. Zoom eases back to 1.18.
- Effects: [once ×4, 0.1 s apart] `spark(exit, '#ffe45e', 2)` dripping off the tip.
- Sound: `fin_spear_hold` (a low wooden groan).

**2.45 Withdraw and twirl**
- Hero: steps back (dx +34 → +8) pulling the spear out (off 54 → 0). The weapon then spins once overhead, ang −0.3 → −0.3 − 2π in 0.35 s, with the hands at (2, −44) and (−2, −40). The butt is planted at 2.85: ang −1.57 with the spear upright, the front hand on the shaft at (6, −40), lean 0, st 0.4.
- Boss: as the tip leaves, its knees give (picture sq 1 → 0.8 over 0.2 s, pivot at the feet). It then pitches **forward onto its face** toward the hero (rotate 1.45 about the front foot, 2.65 → 3.0, accelerating).
- Camera: zoom 1.18 → 1.08.
- Effects: [once at 3.0] `debris(feet line, th.dirt[0], 12)`, `ring(bx, G−4, 60, '#ffffff')`, shake 6.
- Sound: `fin_spear_twirl` (a whoosh circle), `fin_spear_plant` (a butt-thunk on the ground at 2.85), `fin_spear_fall` at 3.0.

**3.05 Bars out** (3.05 to 3.30)

**End state:** the hero stands upright with the spear planted, at `u = −(halfwidth + 58)`. The boss is laid flat face-down at bx, and the scene hands it to `miniDown(o)` (chest and message). **Total 3.30 s.**

### Golem version (total 3.50 s): "the standing stone"
- **0.25 drumroll:** the cycle climbs from its legs to its core: aim heights h 12 → 55 over the 14 jabs instead of a fan around the heart. Each jab chips stone: [once] `debris(tip, '#8a9098', 2)` and a grey `spark`.
- **1.80 the line:** it goes through the **core**, h 55, so the hero aims up (ang −0.22). The core's light **shoots out along the line**: for the held frame the far half of the line (from the exit point to the screen edge) is drawn in the core's live colour instead of gold.
- **2.10 held:** the golem does not lift. Its cracks glow in the core's colour for 0.2 s (strokes over its two crack lines), then the core's live colour drains: core fill and halo blend core colour → `#3a4046` over 0.5 s.
- **2.45 → 3.25:** the hero withdraws the spear. The golem does not fall. **It sinks knee-deep into the ground** as its weight lets go: the picture moves down 26·s over 0.6 s, eased, **clipped at the ground line** so its legs disappear into the floor. It ends standing like a menhir, dark.
  - The three orbiting shards stop and drop at its feet.
  - [once] a ring of `cracks.push` around it, `debris(bx, th.dirt[0], 16)` pushed out to both sides, shake 12.
- Sound: `fin_spear_sink` (a deep grinding settle into earth) in place of `fin_spear_fall`.
- **End state:** a dark golem buried to the knees at bx, core grey, its shards on the ground. The hero stands upright with the spear planted. Hand to `miniDown(o)`.

### Count version (total 4.60 s): "the banner"
- **0.00:** `u = −84`. The hero aims up at his heart, h 66, with the barrage fan centred on ang −0.38.
- **0.25 drumroll:** each jab makes the Count's cape snap. He is drawn with his hover bob stopped.
- **1.80 the line:** it pierces the ruby pin. The gold line crosses the whole hall below the windows, and as it passes, **the nearest crimson window flares gold** for 0.3 s: a gold arch shape drawn over that window, alpha 0.5 → 0.
- **2.10 → 3.10 Lift:** the hero does not withdraw. He **heaves the spear upright like a banner pole**: ang −0.38 → −1.25 over 0.7 s, back hand down at (−2, −20), front hand up at (8, −50), lean −0.10, st 1. The Count rides the tip, limp, his cape hanging straight down. His picture is rotated to hang from the pierce point. Camera: ch 120 → 160, zoom 1.18 → 1.08 to keep him in frame (his head reaches about h 190).
- **3.10 → 4.20 Dissolve:** held aloft, he comes apart into **crimson motes that rise into the dark of the vault**. The picture fades over 0.9 s while [once ×6, 0.15 s apart] `spark(around him, '#ff2d55', 6)` with upward drift; the motes slow and rise instead of falling. Then the hero lowers the spear (ang −1.25 → −1.57) and plants it at 4.20.
- Sound: `fin_spear_raise` (a strained heave) at 2.10, and `fin_spear_mist` (a sigh of red sparks) at 3.10.
- **4.35 → 4.60:** bars out.
- **End state:** the Count is gone. His picture faded out by 4.0 inside the scene, which replaces his 2.4 s dying fade. The hero stands with the spear planted upright. Hand to the win (`B.t` set so the victory follows at once).

### What this scene needs from the scene system
- The weapon drawn **behind the boss layer** while the hero stays in front (the shaft passing through).
- A transform on the boss picture: rotation about a chosen pivot (feet, front foot, or the pierce point), squash, offset, and fade. The golem needs to be **lowered into the ground, clipped at the ground line**.
- A scene-drawn constant line with its colour switching part-way along it.
- A **dim layer** for 0.3 s that leaves the hero, the boss and chosen effects at full brightness.
- Per-frame `thrustFx` at a given angle and length. Streaks longer than the screen.
- The Count rendered into a picture so it can be rotated and hung, and a castle window flash.

---

## 4. AXE: "Timber" (invented)

**The memorable image:** the boss falling stiff as a felled tree, slowly at first and then all at once, hitting the ground flat. On the impact everything on screen jumps once: the hero, its loose weapon, the dust, the camera.

The heaviest weapon does not cut the boss; it **brings it down**. The axe is a woodsman's here: two chops at the base, a creak, then the push. This is not the hero's Quake Slam. The quake comes from the boss's own weight landing, not from the hero's blow.

### Beat sheet (human mini boss)

**0.00 Size it up**
- Hero: `u = −(halfwidth + 40)`, close. The axe rests on the shoulder: ang −2.4 (head behind the shoulder), off 0, lean −0.05, st 0.5. Back hand on the haft at (0, −34).
- Boss: stagger pose. It sways slightly, rot ±0.03 at 2 Hz.
- Camera: bars in, zoom 1.0 → 1.10. ch 110.
- Effects: [frame] faint ember motes rising from the axe head (`motes`, orange `#ffa040`, n 3).
- Sound: `fin_axe_heft` (a heavy grip creak).

**0.30 Chop one (forehand, low)**
- Hero: the SWG axe L[0] shape, re-aimed low. Wind 0.12 s: ang −2.4 → −2.8, sq 0.96, lean −0.10. Strike 0.10 s: ang −2.8 → +0.55, ending with the axe head at the boss's KNEE line. lean +0.20, dx +6, st 1.
- Boss: the blow knocks its front leg. The picture rotates −0.12 (tips back, away from the hero) about its back heel, then sways back to −0.06.
- Camera: shake 6 [once].
- Effects: [once] `impact(knee, '#ffa040', 0, 0.5)`, `spark(knee, '#ffb36b', 8)`, and `debris(knee, th.dirt[0], 4)` thrown up behind.
- Sound: `fin_axe_chop` (a deep thock, like into wet oak).

**0.75 Chop two (backhand)**
- Hero: SWG axe L[1] shape re-aimed. Ang +0.55 → −1.6 back up, then strikes −1.6 → +0.75 across the other side of the knee. lean +0.22, dx +10.
- Boss: tips further, rot −0.20, and holds there **trembling** (±0.01 at 18 Hz). Its weapon arm hangs.
- Camera: shake 7.
- Effects: same as chop one, plus [once] two `cracks.push` at its feet.
- Sound: `fin_axe_chop` (lower pitch), then `fin_axe_creak` right after: a long creaking groan of a trunk about to go.

**1.15 Hold (the creak)**
- Hero: steps back half a pace (dx +10 → 0). Sets the axe head down on the ground, ang +1.2, and leans on the haft with both hands at (8, −28) and (2, −30). Looks at the boss.
- Boss: still tipped at rot −0.20, creaking. Nothing else moves. One leaf, ember or mote drifts across (theme `amb`).
- Camera: slow push, zoom 1.10 → 1.14.
- Sound: the creak continues and ends at 1.55.

**1.55 The push**
- Hero: one final heavy. Hop (dy −12): the SWG axe H[0] arc, ang −3.0 → +1.0 in 0.14 s, the flat of the axe striking the boss's chest/HEART line. Lands at 1.75 with lean +0.28 and sq 0.9.
- Boss: the blow does not cut, it **fells**. From rot −0.20 the boss falls backward as a single rigid piece about its back heel. Angle follows θ(t) = −0.20 − 1.37·(t/0.55)² until −1.57 (flat) at 2.10. There is no bending; this is a tree falling.
- Camera: shake 8 [once] at the push. As it falls, cx drifts 30 units toward where it will land.
- Effects: [once] `impact(chest, '#ff4a4a', 1, 0, 1.1)` (the axe's heavy colour), `ring(chest, 50, '#ffa040')`. [frame] a fading arc trail along the fall (a `crescent` about the heel, radius = boss height, col `#ffa040`, 0.25 s).
- Sound: `fin_axe_fell` (a heavy whump, then a rising whoosh as it falls).

**2.10 TIMBER (the bounce)**
- Boss: lands flat. The picture bounces once: lifts 6 units, rot +0.04, then settles by 2.30.
- Hero: **is bounced**. dy −8 for 0.12 s (feet leave the ground), sq 1.08 in the air, then lands at sq 0.9 → 1.
- Everything loose on screen hops once: dropped items and chests get vy −160 (if any). All live `fx` on the ground get vy −120.
- Camera: **jolt**, ch −10 then back over 0.25 s. Shake 22, hit-stop 0.08 [once], flash 0.18.
- Effects: [once]
  - `blast(bx + falling direction·(height/2), 90, '#ffa040', G)`.
  - `debris` along the whole body line, theme `th.dirt[0]`, 24.
  - `cracks.push({x: landing middle, y: G, l: 5, big: 1})`.
  - `ring(landing middle, G−4, 160, '#ffe0a0')`.
  - A dust bank: 10 large slow grey puffs, `fx` with c `rgba(30,24,40,.34)`, s 10 to 20, rd 1.
- Sound: `fin_axe_timber` (an enormous ground thud with a wooden crack in it), and `fin_axe_rattle` (loose stones and armour clattering down for 0.4 s).

**2.40 Shoulder it**
- Hero: lifts the axe back onto the shoulder (ang +1.2 → −2.4 over 0.35 s), then turns half away (lean −0.05). The hair and cape settle.
- Sound: `fin_axe_shoulder` (a heavy resting clunk).

**3.15 Bars out** (3.15 to 3.40)

**End state:** the boss lies flat on its back behind its start x, its feet at bx. The hero stands at `u = −(halfwidth + 40)` with the axe on the shoulder. Hand to `miniDown(o)`. **Total 3.40 s.**
- Warlord (volcano): his axe bounces out of the picture's hand only if a separate weapon prop exists (see needs). Fallback: an extra [once] `spark(hand, '#ff8a3a', 10)` ember burst.
- Champion: the plate rings on landing. Use the variant `fin_axe_timber_plate` (adds a bell-like clang).

### Golem version (total 3.75 s): "the tower falls"
- **Chops (0.30, 0.75):** they bite stone. [once] `debris(knee, '#8a9098', 8)`, and a fist-sized rock flies off behind it. A wedge-shaped dark notch (a small cut out of the picture at the shin, 6·s deep) grows on each chop. Stone may be notched; flesh is not.
- **1.55 → 2.25:** it topples like a tower. The fall is slower (0.70 s), since it is heavier.
- **2.25 impact:** it **shatters**. The picture is cut into five rocks along its crack lines: head block, left shoulder, chest with core, right shoulder, legs. They scatter and roll 20 to 60 units (each a cut piece with spin). The **core rolls out** last: a ball of its live colour that rolls 40 units ahead, slows, and dims to grey by 3.20. Shake 26.
- Sound: `fin_axe_shatter` (a rockslide) at 2.25; `fin_axe_core_roll` (a ceramic rolling hum fading out) from 2.4.
- **3.50 → 3.75:** bars out.
- **End state:** five rocks and a grey core ball lie scattered beyond bx (scene props that stay until the island is left, or fade with the golem's normal death fade). The hero has the axe on the shoulder. Hand to `miniDown(o)`.

### Count version (total 4.80 s): "brought to earth"
The Count has floated through the whole game, and the axe is the one thing that makes him touch the floor.
- **0.00:** `u = −56`. The Count hovers at h 34 (`B.y = G−34`) in his stagger pose.
- **0.30 chop one:** this one is high, at his rapier hand (ang ends +0.1). It does not fell him; it **spins** him. The Count rotates in the air like a weathervane, picture rot 0 → +1.2 → −0.4 over 0.45 s, the cape wrapping (the cape tails follow by `drawB`'s own wave).
- **0.75 chop two:** the backhand spins him the other way, −0.4 → +0.9, and leaves him **tilted and bobbing**, lower (h 34 → 24).
- **1.15 → 1.55 The hook:** the hero jumps (dy 0 → −40 over 0.25 s), reaching above him. The axe goes overhead (ang −2.9) and its beard **hooks his collar** (front hand at (16, −62)).
- **1.55 → 1.95 The slam:** the hero drops with the axe, ang −2.9 → +1.3 (the SWG axe H[0] arc), dragging the Count down and over in a half circle. His picture is moved along the axe head's path and rotated to lie flat on his back. **He hits the floor at 1.95**: the first time in the game that his body touches it.
- **1.95 impact:** a crater. [once] `blast(B.x, 120, '#ff2d55', G)`, `ring(B.x, G−4, 200, '#ffa040')`, a big crack, `debris('#4a4258' castle stone, 26)`. The hall's floor tiles jump (the dust bank). Shake 26, hit-stop 0.10, flash 0.25. The hero bounces as above.
- **2.20 → 2.70 The rapier:** **his rapier flies out of his hand**, spins over two turns, and **sticks point-down into the floor**, 70 units beyond him, **quivering** (angle ±0.08 at 14 Hz, damped over 1.2 s). The scene draws it as a prop: the same blade, guard and ruby that `drawB` draws. His own picture is drawn without its rapier from here on.
- **2.70 → 4.30:** stillness. The hero shoulders the axe and walks two steps toward the quivering rapier, then stops and looks. The Count's picture **fades out over 3.3 → 4.3**, inside the scene and in place of the 2.4 s dying fade.
- Sound:
  - `fin_axe_hook` (a metal catch) at 1.55.
  - `fin_axe_earth` (a colossal impact: the castle shaking, dust falling) at 1.95.
  - `fin_axe_rapier_twang` (a sword point biting stone, then a ringing wobble) at 2.70.
- **4.55 → 4.80:** bars out.
- **End state:** the Count is gone, leaving a crater crack in the floor. **His rapier stands quivering-still, upright in the floor**, a prop kept until the victory screen. The hero has the axe on the shoulder. Hand to the win.

### What this scene needs from the scene system
- A boss picture **rotation about its back heel** with a scripted curve, a bounce, and move-and-rotate along a path (the Count).
- A **world bounce**: a short vertical jolt of the camera, plus pushing velocity into loose props and particles.
- A notch: a small polygon cut out of the picture (golem only). A cut into named pieces along crack lines, with each piece getting its own velocity and spin (golem).
- Scene-drawn props: a rolling core ball, and the Count's rapier sticking out of the floor (reusing `drawB`'s rapier strokes).
- The Count drawn **without his rapier** after 2.20, so `drawB` needs a "no blade" flag or a picture taken without it.

---

## 5. BOW: "Constellation"

**The memorable image:** gold stars burning on the boss's weak spots, joined by thin lines of light into a constellation that the last arrow closes.

The bow finds the body's weak points. The finish works like connect-the-dots: the hero lights the points one by one and joins them into a figure.

### Beat sheet (human mini boss)

**0.00 Read the target**
- Hero: `u = −(halfwidth + 150)`, out at range. Bow raised level (ang 0, off 0), standing tall, lean 0.
- Boss: stagger pose.
- Camera: bars in, zoom 1.0 → 1.08, cx 40% of the way from the hero to the boss, ch 120.

**0.15 Marking**
- The five weak spots (table 1b) light one at a time, 0.10 s apart.
- Effects: [frame] each spot is a gold ring (`#ffd24a`, r 9, lineWidth 1.5) with a small `star4` at its centre, twinkling at 3 Hz.
- Sound: `fin_bow_mark` per spot (a soft chime, pitch rising a step each time).

**0.70 Backflip**
- Hero: jumps back and up. Body path: x moves back 40, height h 0 → 70 by 1.00 (ease-out). Body rot runs 0 → −2π (a backflip) over 0.70 → 1.90, on a slow-middle curve that **lingers near −π (upside-down) from 1.00 to 1.50**. The legs stay tucked (st 0, sq 0.9).
- The bow keeps aiming at the next spot through the rotation: ang = (aim to spot) − rot. Bow pose is the `lb` leaning-back air shot, without the lean.
- Sound: `fin_bow_flip` (a cloth whip).

**1.00 to 1.45 Four arrows, upside-down**
- Shots at 1.00, 1.12, 1.24 and 1.36, at spots 1 to 4. Each shot: string off 12 → 0 in 0.05 s (the `bow` swing shape).
- Effects, per shot:
  - [once] `streak` from the bow to the spot, green `#9dff7a`, w 3, t 0.14. The arrow arrives in 0.04 s.
  - [once] `impact(spot, '#9dff7a', 0, flight angle, .8)`.
  - [frame from then on] **an arrow stuck in the spot** along its flight angle. This is a scene drawing (a shaft, a green fletch, and a halo like `drawKnife`'s arrow). It is not `o.stuck`, which draws the hero's daggers.
  - [frame] the spot's ring becomes a **solid white star** (`star4`, r 5, halo gold r 14).
  - [frame] a thin gold line (lineWidth 1.4, alpha 0.85, plus a soft halo) **draws itself** from the previous lit star to this one over 0.08 s.
- Boss: a 2-unit nudge along each arrow, and `hf` 0.04.
- Sound: `fin_bow_loose` (a twang) and `fin_bow_thock` (an arrow biting in) per shot.

**1.50 to 1.90** The flip completes (rot → −2π). The hero falls back toward the ground.

**1.90 Kneel and draw**
- Hero: lands on one knee, sq 0.85 → 0.92, st 0.8, front knee forward. The big bow draw (SWG bow H[0], `big`): off 0 → 15.6 over 0.45 s, with charge glow `chg` 0 → 1.
- Effects: [frame] the constellation **pulses brighter** (line alpha 0.85 ↔ 1, star halos r 14 ↔ 20 at 4 Hz). The fifth spot's ring spins.
- Camera: zoom 1.08 → 1.16 on the boss.
- Sound: `fin_bow_draw` (a long creak, rising).

**2.40 The last star (hit-stop 0.12)**
- Hero: looses. off 15.6 → 0. Kick −0.3, the bow's recoil from the swing pose.
- Effects: [once]
  - `streak(bow → spot 5, '#9dff7a', 7, 0.30)` and a white core streak w 3.
  - `impact(spot 5, '#ffffff', 1, angle, 1.2)`.
  - The closing line draws from spot 5 back to spot 1 in 0.05 s, completing the figure.
  - The whole constellation **flashes white**, each star throwing a small `ring(r 18, '#ffd24a')`. Flash 0.2, shake 8.
- Sound: `fin_bow_final` (a bright snap, then a sustained chord).

**2.65 Fall**
- Effects: the lines fade over 0.4 s. The stars shrink to the stuck arrows.
- Boss: **sinks to its knees** (picture sq 1 → 0.72 over 0.25 s, pivot at the feet), then **falls onto its side**, away from the hero (rot 0 → 1.45 about the back foot, 2.90 → 3.20). The five arrows go with it.
- Hero: stands and lowers the bow (ang 0 → 0.9), then turns to face out (lean 0).
- Sound: `fin_bow_fall` at 3.20.
- Per boss: the signature spot also does its own thing: the archmage's orb bursts into violet sparks [once `spark(orb, '#b08aff', 14)`], the necro's into green, and the duelist's mask cracks with a white `streak` across it.

**3.35 Bars out** (3.35 to 3.60)

**End state:** the boss on its side with five arrows in it (they vanish with the picture's normal death fade). The hero standing at about `u = −(halfwidth + 190)`. Hand to `miniDown(o)`. **Total 3.60 s.**

### Golem version (total 3.60 s): "it was only ever a statue"
- **The spots:** its two crack midpoints, its two moss tufts, then the core.
- **2.40 last star:** the final arrow strikes **the core**. The core does not burst; it **goes out**, live colour → `#6c727a` in 0.3 s, and the constellation lines sink into the stone.
- **2.65 → 3.30:** the golem **stops**, mid-gesture. It does not fall: it turns into **a plain grey statue standing where it was**. The picture's colours wash to grey (draw it with a grey `source-atop` fill, alpha 0 → 0.75). The breathing bob stops (the scene freezes the picture's clock). The three orbiting shards **fall out of orbit** and clatter at its feet. The moss stays green. The arrows stay in it.
- Sound: `fin_bow_stone` (a low settling grind, then three small clinks) in place of `fin_bow_fall`.
- **End state:** a grey statue standing at bx with five arrows in it and its shards at its feet. The hero stands with the bow lowered. Hand to `miniDown(o)`.

### Count version (total 4.80 s): "the bat in the stars"
- **0.15 marking:** seven stars. Four of them (both collar-wing tips and both cape tips) **sit at the very edge of his outline**, and the lines join all seven into **a bat**: wings out, head and body at the centre. Marking takes 0.7 s.
- **0.70 → 2.10:** the same backflip, but the hang lasts longer: six arrows, 1.00 → 1.60, every 0.12 s.
- **2.10:** kneel and draw.
- **2.60 last star:** the heart (the ruby pin). The bat figure is complete and flashes.
- **2.85 → 4.20 It flies:** **the glowing bat figure lifts off his body.** The seven stars and their lines move together as one shape, rise, flap twice (the wing stars move ±10 units at 3 Hz), and fly on a curve **into the nearest crimson window**, shrinking to a point at the eclipse disc in its centre. As it vanishes, the window flares white for 0.1 s. The arrows stay in him.
- **2.95:** the Count, emptied, **drops limp** from his hover to the floor (h 34 → 0 in 0.3 s, rot 1.3) and lies there. His picture fades out over 3.6 → 4.4, in place of the dying fade.
- Camera: ch 120 → 170, to follow the bat to the window.
- Sound: `fin_bow_constellation_lift` (a shimmering wing beat, fading upward) and `fin_bow_count_drop` (a soft cloth heap).
- **4.55 → 4.80:** bars out.
- **End state:** the Count is gone, and so is the bat figure. The hero stands with the bow lowered, about 190 back. Hand to the win.

### What this scene needs from the scene system
- Hero **body rotation through a full turn with a held middle**, and a weapon angle that counter-rotates to stay on target.
- **Persistent per-frame drawing** owned by the scene: spot rings, stars, lines that draw themselves over time, and a whole figure that can move as one (the Count's bat).
- A scene drawing of **arrows stuck in the boss** that move with the boss picture's transform.
- Washing the picture to grey and freezing its animation clock (golem). The Count dropping from his hover.

---

## 6. DAGGERS: "Shadow Star"

**The memorable image:** an eight-point star of purple blink streaks woven around the boss, with the hero dropping out of its centre, both daggers crossed for the final X.

This is the owner's "teleport back and forth with many stabs". It differs from the Shadow Dance skill (blinks between different foes in a line) in three ways. All eight blinks circle **one** body. Each jump goes **across** the boss, so the streaks stay and weave a star polygon {8/3}. And the boss keeps turning its head to where the hero **was**, always one beat late.

### Beat sheet (human mini boss)

**0.00 Crouch**
- Hero: `u = −(halfwidth + 50)`, low (sq 0.86, st 0.8, lean +0.18). Both daggers in reverse grip, held by the hips: front dagger ang +1.3 (pointing down), back hand at (−6, −24).
- Boss: stagger pose, facing the hero.
- Camera: bars in, zoom 1.0 → 1.14, cx bx, ch = the boss's HEART h + 20.

**0.20 Vanish**
- Hero: hidden.
- Effects: [once] `spark(hero chest, '#c58bff', 12)`, `debris(feet, '#2a1640', 6)`, and a purple `ring(r 30)`.
- Sound: `fin_dag_vanish` (a breathy pop).

**0.30 to 1.80 Eight blinks around one body**
- Stations: on a circle of radius R = 0.75·boss height (minimum 55) about the boss's HEART. Station k sits at angle `θk = θ0 + k·3·45°`, where θ0 = 200° (behind-low), so each jump crosses 135° over the boss. Stations below the ground are pushed up to h 4 (a crouched stab at the feet).
- Timing: the hero appears at station k at `t_k = 0.30 + Σ gaps`, gaps 0.24, 0.22, 0.20, 0.18, 0.16, 0.15, 0.14 (last appearance at 1.59).
- At each station, for 0.08 s:
  - The hero faces the HEART, with body rot = angle to the heart minus the facing angle, clamped ±1.2. This tips the hero forward when stabbing down from above and back when stabbing up from below.
  - Pose: SWG daggers L[2] `stab2` toward the heart, front dagger off +20, back hand raised behind at (−8, −46).
  - Then the hero vanishes again.
- Effects, per station:
  - [once] `impact(stab point, '#c58bff', 0, angle, .8)` and `spark(stab point, '#ffffff', 2)`.
  - On leaving station k, the scene adds **a star line** from station k to station k+1. On leaving station 7, it adds the closing line 7 → 0, so the {8/3} star closes with eight lines.
  - The star lines are **drawn by the scene every frame** [frame], not left to `streak`, because `drawStreaks` tapers each one to a lens and fades it from its first frame. Each line is a constant purple band `#c58bff`, 2.5 wide, with a white 1-unit core and soft halos at the stations. It draws itself from its start to its end over 0.05 s and then **stays** at full strength. Together they **weave the star** around the boss.
  - [once] a `streak` along each new line (w 5, t 0.15) as the flash of the blink.
- Boss: on each stab, a 2-unit jolt away from the stab and `hf` 0.04. **Its facing flips to look at the station the hero just left**, 0.06 s after he leaves: always a beat late. The flips speed up with the blinks.
- Camera: shake 2 per stab.
- Sound: `fin_dag_blink` (a whoosh-pop) and `fin_dag_stab` (a short slice tick), pitch +4% per station.

**1.80 Poise at the centre-top**
- Hero: appears **directly above the boss**, at the top centre of the star (h = HEAD h + 34). Crouched in the air with sq 0.88, rot +0.4 (tipped down at the boss). Both daggers raised and crossed over the head: the `cross` shape held at its start, ang −1.6, with the back hand mirrored at (−2, −60). Hangs 0.20 s.
- Effects: [frame] purple halo r 30 round the hero. The star's eight lines **glow brighter**: width 2.5 → 3.5, with halos pulsing at 6 Hz.
- Camera: zoom 1.14 → 1.24.
- Sound: `fin_dag_poise` (a hush: all sound drops out except a high whine).

**2.00 The X (hit-stop 0.14)**
- Hero: drops straight down the boss's **far side**, in 0.10 s. Both daggers slash through the `cross` arc, ang −1.6 → +1.0, the X crossing over the boss's back.
- Effects:
  - [frame 0.15 s] the star's eight lines **snap**: each line's endpoints whip in to the boss's HEART, like strings cut, and vanish.
  - [once] `impact(heart, '#c58bff', 1, 0.78, 1.2)` and `impact(heart, '#c58bff', 1, −0.78, 1.2)` (two big stars crossing), `ring(heart, 90, '#c58bff')`, `spark(heart, '#ffffff', 16)`. Shake 10, flash 0.2.
- Sound: `fin_dag_cross` (two blades scissoring, sharp).

**2.15 Cut puppet**
- Hero: lands crouched on the far side of the boss, **back to it**. Flicks both daggers to reverse grip (ang +1.3), then rises slowly (sq 0.85 → 1 over 0.4 s).
- Boss: with the strings gone, it **drops straight down in a heap like a cut puppet**: picture sq 1 → 0.35 in 0.22 s with the pivot at the feet, and a small rot (+0.25) as it folds. Its head bobs once after landing.
- Effects: [once] `debris(bx, th.dirt[0], 8)` and a soft `ring(bx, G−4, 50, '#5a3a8a')`.
- Sound: `fin_dag_drop` (a limp, soft thud).

**2.95 Bars out** (2.95 to 3.20)

**End state:** the hero stands on the far side of the boss at `u = +(halfwidth + 30)`, facing away from it (facing F). The boss is folded in a heap at bx. Hand to `miniDown(o)`. **Total 3.20 s.**

### Golem version (total 3.45 s): "dark in the cracks"
- **Stations:** R = 70, centred on the core (h 55). Each stab lands on a crack or a joint, and [frame] leaves **a purple glow in the crack it struck**: a purple stroke over that crack line, growing.
- **2.00 the X:** it strikes across the core. The star snaps into the core instead of a heart. The core flickers purple ↔ its live colour three times, then cracks with a small pop and goes dark.
- **2.20 → 3.10:** it **slumps forward onto its knuckles**. Picture rot +0.35 about its feet, and the body drops 10·s. The head bows forward (if the head can be moved as a piece: rot +0.4, or else the whole picture). Purple smoke leaks from every crack: [once ×4, 0.15 s apart] slow purple `fx` puffs, s 8 to 14.
- Sound: `fin_dag_golem_slump` (a grinding sag and a hissing exhale).
- **3.20 → 3.45:** bars out.
- **End state:** the golem slumped forward on its knuckles at bx, core dark, its cracks still faintly purple. The hero on its far side. Hand to `miniDown(o)`.

### Count version (total 4.60 s): "the broken blade"
- **Stations:** R = 72 about his heart (h 66). Twelve blinks instead of eight, along a {12/5} star (each jump 150°), gaps from 0.20 down to 0.09. Eleven jump lines plus the closing line 11 → 0 make twelve scene-drawn lines. He does more than turn his head: after each blink he **swings his rapier at where the hero was** (his rapier arm `ra` snaps −0.7 → +0.4), always missing, always late.
- **2.10 poise above him, 2.30 the X.**
- **2.45 The blade breaks:** he whirls to face the hero, raising the rapier for one last thrust, and **his rapier snaps at the hilt**. The blade (a scene prop: the same white and crimson line that `drawB` draws, length 60) spins away end over end and **rings on the floor**, bouncing twice. He is left holding the gold hilt.
- **2.90 → 3.60:** he looks at the hilt, and his hover gives out. He **sinks** slowly from h 34 to the floor (0.7 s), the cape pooling around him. His picture fades out over 3.6 → 4.3, in place of the dying fade.
- Sound: `fin_dag_snap` (a bright steel snap) at 2.45, `fin_dag_blade_ring` (a blade bouncing on stone, two rings) at 2.70, and `fin_dag_count_sink` (a long velvet sigh).
- **4.35 → 4.60:** bars out.
- **End state:** the Count is gone. **The broken blade lies on the floor**, a prop kept until the victory screen. The hero stands on his far side. Hand to the win.

### What this scene needs from the scene system
- The hero **hidden** and **placed anywhere**, including in mid-air, with rotation set per frame.
- **Scene-drawn star lines** (up to 12) that draw themselves in, hold at full strength, then whip their endpoints to a point. `streak` is used only for the flash.
- Control of the **boss's facing** during the scene, and (for the Count) his rapier-arm angle.
- Picture **squash to a heap** about the feet.
- The Count's rapier hidden and replaced by a hilt plus a falling blade prop.

---

## 7. RAPIER: "The Pinhole"

**The memorable image:** a small, clean, round hole right through the boss's chest with the sky clearly visible through it, and the boss slowly looking down at it.

This is the owner's "dashes in front of the boss, at first no reaction, then there's a hole and they fall". The rapier is the Count's own blade: a duellist's weapon, so the scene is a duel in miniature. A salute, a single pass, and a wait that nearly becomes a counterattack.

### Beat sheet (human mini boss)

**0.00 Salute**
- Hero: `u = −(halfwidth + 120)`. Rapier raised vertical in front of the face: ang −1.57, front hand at (7, −46), the blade standing up before the eyes. Heels together (st 0.1), back hand on the hip at (−6, −24), lean 0.
- Boss: stagger pose, facing the hero.
- Camera: bars in, zoom 1.0 → 1.10, ch 110.
- Effects: [frame] a crimson glint runs up the blade (a halo r 6, `#ff7a92`, travelling from the guard to the tip over 0.3 s).
- Sound: `fin_rap_salute` (a thin ting as the blade comes up).

**0.40 En garde**
- Hero: rapier level, ang −0.03, off −13 (SWG rapier H[0] pull). Back arm curled up behind the head with the hand at (−12, −52), the fencer's raised back hand. st 0.8, lean −0.04, sq 0.96.
- Sound: `fin_rap_guard` (a soft boot scuff).

**0.70 The pass**
- Hero: in 0.08 s, from `u = −(halfwidth + 120)` to `u = +(halfwidth + 100)`, **passing across the front of the boss** at heart height. The hero is drawn in front of the boss picture. The hero ends in a long lunge **with his back to the boss** (still facing F): ang −0.03, off +40, lean +0.28, st 1.
- Effects: [once] one `streak` from start to end at the HEART's height, crimson `#ff2d55`, **w 2** (a needle line, not a slash), t 0.5. Plus three small crimson sparks along it. No impact, no flash, no shake.
- Sound: `fin_rap_pass` (a single silk "shff"). Nothing else.

**0.80 to 1.70 Nothing happens**
- Boss: **nothing happens to it.** It stands. At 0.95 it **turns to face the hero's back** (facing flips) and **starts a wind-up**. Use the real `o.s = 'wind'` pose, but **without** the outline, halo or "!" (those marks would promise an attack that will never come). The threat looks real.
- Hero, unbothered:
  - Rises from the lunge to upright (0.80 → 1.10).
  - At 1.15, **flicks the blade**: ang −0.03 → +0.6 → −0.03 in 0.12 s. [once] five crimson droplets fly off in an arc (`fx` with gravity, c `#c4142e`, s 2).
  - At 1.35, brings the blade back up to the salute (ang −1.57), then lowers it to the side (ang +1.2, point down).
- Camera: a slow push. Zoom 1.10 → 1.22, centring on the boss's HEART.
- Sound: `fin_rap_flick` at 1.15. Otherwise only the theme's ambience.

**1.70 The hole**
- Boss: a point of light appears at the HEART and **opens to radius 5·s over 0.25 s**. The picture is cut out there, so **the real background shows through**. A thin crimson rim (lineWidth 1) runs round the hole.
- Effects: [once ×4] tiny white dust motes blow **through** the hole toward the hero (a breath of wind).
- Boss: freezes mid wind-up. At 1.90 its arms drop (back to the stagger pose). At 2.00 its picture tips forward 0.10, about the waist if possible (otherwise about the feet): **it looks down at the hole.**
- Sound: `fin_rap_hole` (a soft hollow "pok", then a thin whistle of wind through it).

**2.30 The fall and the sheath**
- Boss: the knees go (sq 1 → 0.82, 0.15 s). It then **falls forward, toward the hero's back**: rot +1.45 about the front foot, 2.45 → 2.85, landing just short of the hero's heels.
- Hero: sheathes the rapier, which moves to its stow at the hip (STOW[5]: ang 2.5) over 0.4 s. **The hilt clicks home at exactly 2.85, the instant the body lands.**
- Effects: [once at 2.85] `debris(landing, th.dirt[0], 8)`, `ring(landing, 50, '#ffffff')`, shake 5.
- Sound: `fin_rap_sheathe` (a crisp click), synced with `fin_rap_fall` (a muffled fall).

**3.20 Bars out** (3.20 to 3.45)

**End state:** the hero at `u = +(halfwidth + 100)`, facing away from the boss, rapier sheathed. The boss lies face-down between them with the hole still showing. Hand to `miniDown(o)`. **Total 3.45 s.**

### Golem version (total 3.70 s): "the light runs out"
- **1.70 The hole:** it opens dead centre in the core (radius 7·s). The core's halo does not vanish at once. **It drains out of the back of the hole as glowing sand**: a thin stream of particles in the core's live colour (s 2, with gravity) trickling from the hole's far edge to the ground for 0.7 s, piling into a small glowing mound that fades. The core ring dims as the sand runs out.
- **2.40 → 2.80:** the three orbiting shards drop **one at a time**, 0.15 s apart: tink, tink, tink.
- **2.85 → 3.30:** it **tips face-down** toward the hero (rot +1.45, slow, 0.45 s), all of a piece. Shake 14. The hilt clicks home on the landing.
- Sound: `fin_rap_sand` (a fine hiss), `fin_rap_tink` ×3, `fin_rap_golem_fall` (a heavy landing).
- **3.45 → 3.70:** bars out.
- **End state:** the golem face-down toward the hero with the hole in its core, a small fading mound of glowing sand where it stood. The hero facing away, blade sheathed. Hand to `miniDown(o)`.

### Count version (total 5.00 s): "Touché"
He is beaten by his own blade, and he knows it.
- **0.00 Salute:** **the Count salutes back.** His rapier arm goes up (the `up` pose, ra −1.5), blade before his face, at the same moment as the hero's. Both glints run up both blades.
- **0.40 / 0.70:** en garde, then the pass, as above (`u` from −130 to +110), at his heart's height, h 66.
- **0.90:** he turns to face the hero and **smiles**. Nothing else happens.
- **1.40 The hole:** the ruby pin on his cravat is gone, and in its place a hole opens (r 7) **through his heart**. Through it shows the hall behind him: the dark wall and the faint crimson shaft of window light on the floor (the real background).
- **1.90 The bow:** he looks down at the hole, looks up, and **bows**: a courtly bow, rot +0.35 about the waist, his rapier arm sweeping out (ra −1.5 → +0.6). Floating text: `pops.push({t: 'Touché.', c: '#ff2d55', l: 1.4})` over his head, small and italic if possible. **His only line in the whole set.**
- **2.60 → 4.00 The bats:** from the hole, **bats pour out**: 14 `dBat` drawings over 1.2 s, streaming out of the hole toward the hero's side, then wheeling up to the vault and away. As each one leaves, his picture empties (fade 1 → 0). **The empty cape** (the scene draws the cape shape from `drawB`, the outer and inner tails) **falls** from h 34 to the floor and crumples (sq 0.4) at 3.6.
- **2.95:** the hero's hilt clicks home, as the last bat leaves the hole.
- Sound:
  - `fin_rap_count_salute` (two blades ringing in unison).
  - `fin_rap_touche` (no voice: a single plucked low string under the word).
  - `fin_rap_bats` (a fluttering rush).
  - `fin_rap_cape` (velvet settling).
- **4.75 → 5.00:** bars out.
- **End state:** the Count's picture is fully faded (by 3.8, through the bats, in place of the dying fade). **The empty cape lies crumpled on the floor**, a prop kept until the victory screen. The hero at `u = +110`, sheathed. Hand to the win.

### What this scene needs from the scene system
- A **hole cut through the boss picture** (a destination-out circle, growing) with the real world visible through it. For the Count, he must first be **rendered to a picture**.
- **Forcing a boss pose** (`wind`) while suppressing its telegraph marks.
- The hero drawn **in front of** the boss for the pass.
- Picture tilt about a pivot at the waist if possible (otherwise the feet).
- Floating text with the Count's colour. `dBat` drawn by the scene along paths, and a cape-shape prop.
- An exact sync point (the sheath click on the landing frame).

---

## 8. TRIDENT: "Stormfall"

**The memorable image:** a white-blue fork of lightning running straight down the trident's shaft into the boss, while a crown of water bursts up around the impact.

This is the owner's "flying launched stab on the head or core". The trident's own skill launches it: the shield bubble bursts downward as a geyser and fires the hero into the air. The storm answers the raised tines, and the hero falls with the lightning.

### Beat sheet (human mini boss)

**0.00 Gather**
- Hero: `u = −(halfwidth + 100)`. Trident held low and level, ang +0.3, lean −0.05, st 0.6.
- Boss: stagger pose.
- Camera: bars in. Zoom stays 1.0 (this scene needs height). ch 120 → 160 by 0.6.
- Effects: [frame] theme ambience darkens: a dark overlay over the sky band, alpha 0 → 0.25.
- Sound: `fin_tri_gather` (a low distant rumble).

**0.15 The bubble**
- Hero: the trident's shield bubble (use the trident feature's own bubble drawing; otherwise a circle r 34, aqua fill alpha 0.25, white rim) forms around the hero. The hero **crouches deep** inside it: sq 0.78, st 1, the trident pulled in vertical, ang −1.4.
- The bubble **flattens at the bottom** under the pressure: rx 34 → 40, ry 34 → 26, with its bottom edge on the ground.
- Effects: [frame] three small rising bubbles.
- Sound: `fin_tri_bubble` (a wobbling, rising hum).

**0.60 Geyser launch**
- Hero: shoots up from h 0 to h 190 by 0.95 (ease-out), drifting forward to `u = 0`, **directly above the boss**, so the straight-down dive meets the crown of its head. For the golem the apex is `u = −113` (a 50° line to the core); for the Count, `u = −72` (a 60° line to his heart). Body rot 0 → +2π, a **forward somersault**, tucked (sq 0.85), trident held close (ang −1.4).
- Effects:
  - The bubble **bursts downward** into a geyser.
  - [frame 0.6 s, fading] `pillar(hero start x, G, 40, 170, '#5fd8ff', .8)` and a white core `pillar(.., 12, 170, '#ffffff', .6)`.
  - [once] `ring(start x, G−4, 70, '#5fd8ff')`, `debris(start x, '#8fe0ff', 20)` (spray thrown up).
- Sound: `fin_tri_launch` (a bursting splash, then a whoosh going up).

**0.95 to 1.30 Apex: the storm answers**
- Hero: upright at the top. **Trident raised high in both hands**: ang −1.57, front hand at (3, −58), back hand at (1, −48), body stretched (sq 1.08), cape blowing.
- Boss: **looks up**. Its facing is held toward the hero, and the picture tips back 0.10.
- At 1.05, lightning strikes the tines from above the top of the frame.
- Effects:
  - [once] a 6-segment zigzag of `streak`s, white/aqua, w 5, t 0.25.
  - Flash 0.35. The sky overlay goes white for one frame, then dark again.
  - [frame] the tines glow (halo r 26, white).
- Sound: `fin_tri_thunder` (a close, cracking thunderclap) at 1.05.

**1.30 The dive (riding the bolt)**
- Hero: flips the trident to point **straight down** (ang +1.57), body rot +0.5 (leaning into the dive), legs trailing (st 0). Falls the 130 units to the boss's head in **0.12 s**.
- Effects: [once] a second zigzag of five streaks from the apex to the impact point, aqua/white, w 7, t 0.4. **The hero rides the lightning down.**
- Sound: `fin_tri_dive` (a short, tearing hiss).

**1.42 Strike (hit-stop 0.22)**
- Hero: the tines meet **the crown of the head** (table 1c). The hero is on top, compressed (sq 0.85), both hands on the shaft at (4, −30) and (2, −40).
- Effects: [once]
  - `pillar(bx, G, 12, 320, '#ffffff', 1)` and `pillar(bx, G, 30, 320, '#5fd8ff', .7)`: the bolt grounding straight through the body, drawn [frame] for 0.25 s.
  - **The crown splash:** 18 droplets, `fx` in aqua and white, thrown up and out in a crown (vy −220 to −340, vx ±60 to ±140, with gravity).
  - `ring(bx, G−4, 110, '#5fd8ff')` and `ring(bx, G−4, 60, '#ffffff')` on the ground.
  - `impact(tines, '#ffffff', 1, 1.57, 1.3)`.
  - Three short zigzag forks from the boss's body to the ground.
  - Flash 0.4, shake 16.
- Boss: **electrified.** The picture alternates white (`hf`) and dark navy (a `#0a1430` silhouette fill) at 12 Hz for 0.40 s.
- Sound: `fin_tri_strike` (thunder and a big splash together), then `fin_tri_crackle` (a sizzling buzz under the flicker).

**1.85 Vault off**
- Hero: plants on the trident and **vaults back**, pulling it out. A backflip arc to the ground at `u = −(halfwidth + 70)`, 0.40 s, with body rot −2π. Lands crouched (sq 0.86) at 2.25, spins the trident once in hand (ang −0.3 → −0.3 − 2π, 0.3 s), and stands it upright, butt down (ang −1.57).
- Effects, by theme:
  - **On every island except the Count's hall:** a **short rain shower** falls over the screen for 1.2 s. These are thin slanted lines in screen space; reuse the `rain` ambient drawing if possible, otherwise 40 lines.
  - In the volcano (warlord), the rain **hisses into steam** where it hits: puffs instead of splashes.
- Sound: `fin_tri_land` (a wet boot landing), `fin_tri_rain` (a brief downpour, fading).

**2.35 Falls backward into a splash**
- Boss: stiff for a moment, then it **falls backward**, away from the hero: rot −1.45 about the back heel, 2.35 → 2.70.
- Effects: [once at 2.70] it lands in **a splash**: `ring(landing, 70, '#5fd8ff')` and 10 water droplets. Shake 6. The last few sparks of electricity crawl over it (two tiny zigzags) until 3.1.
- Sound: `fin_tri_splash` at 2.70.

**3.30 Bars out** (3.30 to 3.55)

**End state:** the hero at `u = −(halfwidth + 70)` with the trident upright and the rain gone. The boss lies on its back at bx, wet. Hand to `miniDown(o)`. **Total 3.55 s.**

### Golem version (total 3.80 s): "quenched"
- **1.30 dive:** angled 50° forward-down at **the core** (h 55) instead of straight down, from the apex at `u = −113`, h 190: a drop of 135, a run of 113. ang +0.87.
- **1.42 strike:** the tines **pierce the core**. Lightning and water meet the fire.
- **1.60 → 2.60 Steam:** the core is **quenched**: its live colour goes to a dull grey-blue in 0.4 s. **Steam bursts from every crack** and from the core: [once ×5, 0.12 s apart] big slow white-grey puffs (`fx` c `rgba(235,240,245,.55)`, s 12 to 20, vy −40 to −90, no gravity), plus one long `pillar('#ffffff', .4)` from the core upward.
- **2.40 → 2.90:** it **sits down heavily**. The picture drops 18·s, sq 0.82, with a rot −0.05 back. It stays sitting: dead.
- Sound: `fin_tri_quench` (a huge "TSSSSHH"), `fin_tri_golem_sit` (a grinding thud).
- **3.55 → 3.80:** bars out.
- **End state:** the golem sitting at bx, core grey-blue, the last steam drifting. The hero with the trident upright. Hand to `miniDown(o)`.

### Count version (total 5.00 s): "the stake"
- **Indoors.** There is no sky and no rain. The lightning comes **through the four tall windows**: every flash turns the crimson windows white (white arch shapes drawn over them for 0.08 s), and the apex hangs just under the chandeliers (the camera does not show the ceiling).
- **1.30 dive:** 60° forward-down at **his heart**, from the apex at `u = −72`, h 190: a drop of 124, a run of 72.
- **1.42 strike:** the tines pin him through the heart, and **the dive keeps going**, driving him down from his hover (h 34 → 0 in 0.10 s) and **pinning him to the floor**. The trident is left **standing in him, slanted** (a scene prop at ang +1.05).
- **1.85:** the hero vaults off **without** the trident. They land empty-handed at 2.25, the weapon hidden.
- **2.25 → 3.60:** lightning keeps **arcing along the standing trident**: three small zigzags at 0.3 s intervals, and the windows flash each time.
  - The Count, staked, **crumbles to grey ash**: his picture washes to grey (a `source-atop` fill `#6a6470`, alpha 0 → 1 over 0.4 s), then fades out over 2.70 → 3.40.
  - [once ×6] grey ash `fx` (s 2 to 4, no glow) that do **not** rise. **The water from the crown splash runs across the floor** (a thin aqua ellipse spreading under him, rx 20 → 140, alpha 0.4 → 0) and **carries the ash away sideways** (ash vx ±60 along the floor, fading).
- **3.60:** **the trident stands alone** in the empty floor. Hold the shot (zoom 1.15 on it) for 0.4 s.
- **4.00 → 4.60:** the hero walks two steps to it and **pulls it out** (the hand reaches (16, −36), the trident returns to the hand), then turns.
- Sound: `fin_tri_stake` (a heavy wet impact into stone) at 1.42, `fin_tri_arc` per arc (a crackle), `fin_tri_ash` (a dry crumble under running water), and `fin_tri_pull` (a scrape of tines out of stone) at 4.30.
- **4.75 → 5.00:** bars out.
- **End state:** the Count is gone (faded by 3.40, in place of the dying fade), leaving a wet sheen on the floor. The trident is back in the hero's hand. Hand to the win.

### What this scene needs from the scene system
- The hero moved **along a path in the air** (up, across, then the dive), with full body rotation.
- Drawing the **trident feature's bubble** at a given squash, then bursting it.
- A **sky darkening overlay** with one-frame white flashes, and on the Count's version **lighting the castle windows**.
- Multi-segment **zigzag lightning** (chains of short streaks).
- A boss **flicker fill** (alternating white and silhouette colour).
- A short **rain** layer in screen space for about a second.
- The weapon **left in the world as a prop** (trident in the floor), the hero with weapon hidden, then the weapon returned to the hand.

---

## 9. BARE FISTS: "Return to Sender"

**The memorable image:** the hero catching both daggers out of the air, one in each hand, as the boss crashes down behind.

Both daggers are thrown. The hero fights the boss with nothing and gets the daggers back in the same blow. Fists come in **close and walk the boss backward**: the spear never moved, but the fists march. Then a launch into the sky, and a quiet moment looking up.

**Where the daggers really are.** The hero has `P.dg = 0`. Each of the two daggers is in one of these places:
- stuck in the boss (`o.stuck`, drawn by `drawE`/`drawB` as small blades in its body),
- carried by a thief (`o.loot`). The start-of-scene clearing turns this into a floor drop: `clearEnemies()` calls `dropDagger` for a living foe's loot. A thief killed by `miniDown`'s own sweep needs the same; the scene treats any loot as a drop at the thief's x.
- lying on the floor as a `drops` entry,
- still flying (`knives` with `dag`).

The scene **hides all of these**: `o.stuck` is drawn as 0 and the dagger drops and knives are hidden. It draws two dagger props starting from each dagger's real position, so whether they were in the boss or on the floor, the uppercut's shockwave sends them spinning up. At the end the scene does what `recall()` does: `P.dg = 2`, `o.stuck = 0`, `o.loot = 0`, dagger `drops` and dagger `knives` removed.

### Beat sheet (human mini boss)

**0.00 Inside the guard**
- Hero: `u = −(halfwidth + 20)`, **close**. Boxer's guard: front fist at (11, −42), back fist at (6, −46), lean +0.10, st 0.6. Bouncing on the feet (dy = −1.5·|sin(T·12)|).
- Boss: stagger pose, facing the hero.
- Camera: bars in, zoom 1.0 → 1.18, cx midway, ch 90.
- Sound: `fin_fist_ready` (a knuckle crack).

**0.15 to 1.20 The march: six punches, each shoving the boss back**
- Sequence and times:
  - 0.15 jab, front fist to (24, −46), head height.
  - 0.30 jab, front.
  - 0.45 straight, back fist to (26, −44).
  - 0.66 body blow, front fist to (22, −28).
  - 0.84 body blow, back fist.
  - 1.02 overhand, back fist from (2, −56) down to (24, −44), with a hop (dy −5).
- Each punch: the fist reaches its target in 0.05 s and returns in 0.08. The shapes come from SWF L[0..2]/H[0..1] (pull −7, push 13 to 18).
- Boss: **is pushed back 9 units per punch** (54 in all). **The hero steps in after it** the same distance, so the pair **walks across the floor**. On a head punch the boss's head snaps back (picture rot −0.10, back over 0.1 s). On a body blow it folds (rot +0.12).
- Camera: cx follows the pair. Shake 3 per punch, 5 on the overhand.
- Effects: [once] per punch, `impact(target, fist colour '#f4f0ff' light or '#ffd9a0' heavy, 0, angle, .9)` and `ring(target, 22, '#ffffff')`. Two dust puffs at the boss's feet as it skids.
- Sound: `fin_fist_jab` (a quick smack), `fin_fist_body` (a deep thud), `fin_fist_over` (a heavier smack), one per punch, with the pitch varied a little.

**1.30 Wind-up**
- Hero: drops low, sq 0.80, st 1, lean −0.05. The back fist goes down by the knee at (4, −14) and the front arm guards the face at (10, −48).
- Effects:
  - [frame] the back fist glows (halo r 10 → 18, `#ffd24a`).
  - [frame] dust swirls at the feet: small `fx` circling.
  - [once] a ground ring, r 30.
- Boss: sways, dazed.
- Sound: `fin_fist_charge` (a rising whoosh, like a spring winding).

**1.60 The uppercut (hit-stop 0.15)**
- Hero: springs up. dy 0 → −30 over 0.12 s, body rot −0.15 (leaning back into it), sq 1.10 (stretched). The back fist sweeps (4, −14) → (16, −72) **straight up past the head**. The front arm drops to (4, −30).
- The fist meets **the chin** (HEAD h − 0.4 · head size).
- Effects: [once]
  - `impact(chin, '#ffd24a', 1, −1.57, 1.4)`.
  - `streak(chin → top of the screen, '#ffd24a', 6, 0.35)` (the line of flight).
  - `ring(chin, 60, '#ffffff')`.
  - Flash 0.3, shake 14.
- Boss: **launched straight up** at 1400 units/s, slowly turning (rot +1.2 rad/s). It covers the 280 units to the top of the frame (top ≈ h 250 at zoom 1.18, ch 90) in the 0.20 s after the hit-stop, so it is **out of the frame by 1.95**.
- The daggers: **both pop out** at the impact (if they were stuck in the boss), or are **bounced up off the floor** by the uppercut's shockwave (if they were lying there). Two dagger props (the hero's dagger drawing, as in `weapon2` for weapon 4) rise to h 210 and spin at 12 rad/s, on separate arcs that bring them back over the hero.
- Sound: `fin_fist_upper` (a huge cracking whump, then a rising whistle as the boss goes up).

**1.95 Looking up**
- Hero: lands (sq 0.9 → 1), then **turns his back on the boss's spot**. Facing flips to −F, and he takes one easy step away (12 units back toward where he started). He stands with the fists lowered, looking up over his shoulder: lean −0.12, body rot −0.10 (head tilt is not in the pose override, so the whole body leans back).
- Camera: ch 90 → 130.
- Effects:
  - [frame] **a twinkle** at the top edge of the frame where the boss vanished (`star4`, white, r 6, one sparkle cycle).
  - The two daggers glint as they peak.
- Sound: `fin_fist_twinkle` (a small "ding") at 2.05. Otherwise quiet.

**2.35 The catch**
- Hero: both hands up, front at (12, −56) and back at (−4, −58).
- **Catch one at 2.42**, front hand. **Catch two at 2.52**, back hand. Each dagger **snaps into the reverse grip**. From here the weapon is drawn in hand (the real `P.dg` is set to 2 at this moment).
- Effects: [once] `spark(hand, '#c58bff', 6)` at each catch.
- Sound: `fin_fist_catch` ×2 (two bright metal clicks, left then right).

**2.52 The crash (just behind)**
- Boss: reappears at the top edge at 2.33 and falls at 1100 units/s, rotated flat, landing **on its back** at 2.60 at the x where it was launched: **right behind the hero's back**, halfwidth + 32 away.
- Effects: [once]
  - `blast(landing, 70, '#ffd9a0', G)`.
  - `debris(landing, th.dirt[0], 20)`.
  - A crack.
  - `ring(landing, 120, '#ffffff')`.
  - Shake 18, hit-stop 0.06.
- Hero: **does not look round.** Spins both daggers once (ang −2π over 0.2 s) and settles them in the reverse grip (lean −0.05).
- Sound: `fin_fist_crash` (a body slam with a bounce), `fin_fist_flip` (two small whirs).

**2.90 Stars**
- Boss: lies flat. **The stagger stars** (the game's own ✦ ✦ ✦ marker) **circle over its head**: the scene draws three ✦ orbiting on an ellipse r 16 × 5 at 3 rad/s until the end.

**3.30 Bars out** (3.30 to 3.55)

**End state:** daggers in hand, `P.dg = 2`, and all thrown-dagger records cleared as in `recall()`. The hero faces away from the boss (−F), at `u = −(halfwidth + 20) + 54 − 12` against the original bx. The boss lies on its back behind him, 54 back from its start x, with stars circling. Hand to `miniDown(o)`. **Total 3.55 s.**

### Golem version (total 3.90 s): "heads up"
It is too heavy to launch.
- **0.15 → 1.20 march:** each punch shoves it only 3 units. The punches raise rock chips (grey debris) instead of rings.
- **1.60 the uppercut:** the blow lands under its jaw block. The body does not fly. **The head block pops off** (the head piece, cut from its picture) and **rockets up** out of the frame, together with the daggers. The headless body stands, the core flickering.
- **2.35 → 2.55:** catch the daggers.
- The hero does **not** turn away here, because the punchline is in front of him.
- **2.70:** **the head comes down**, lands in front of the hero with a thunk, bounces once, and **rolls to the hero's feet**, stopping against his boot (the head piece with spin).
- **2.95 → 3.40:** at the thunk, the headless body sways and **falls backward whole** (rot −1.45 about the heel). The core goes dark on impact. Shake 20.
- Sound: `fin_fist_pop` (a stone cork popping), `fin_fist_head_roll` (a grinding roll), `fin_fist_golem_fall` (a heavy crash).
- **3.65 → 3.90:** bars out.
- **End state:** the headless golem on its back at bx − F·12, its head block resting against the hero's boot. Daggers in hand, `P.dg = 2`, records cleared as in `recall()`. Hand to `miniDown(o)`.

### Count version (total 5.00 s): "the white flag"
- **Indoors.** The launch goes up into **the dark of the vault**: the frame never shows the ceiling, so he vanishes into darkness above.
- **1.95 → 2.35:** **dust and grit fall** from above for 0.4 s (a few grey `fx` falling from the top of the frame), as if he hit the vault. Sound `fin_fist_vault` (a distant stone thud above).
- **2.40 / 2.50:** the dagger catch, as above.
- **2.60:** he crashes down on his back, the cape flung out wide. The castle floor jumps.
- **2.90 → 4.20 The white flag:** **last of all, his white cravat** (the cravat shape from `drawB`, with the ruby pin) **drifts down** from the vault: a slow zig-zag like a falling leaf (x ±24 at 1.5 Hz, falling 180 units/s from just above the frame top at h 250), flipping over twice. It **settles over his face like a white flag** at 4.10.
- **4.20:** the hero glances back over his shoulder once (facing flips to the Count for 0.3 s), then turns away again. The Count's picture and the cravat fade out over 4.20 → 4.70, in place of the dying fade.
- Sound: `fin_fist_cravat` (a soft, very small fabric flutter, nearly silent). Silence on its landing.
- **4.75 → 5.00:** bars out.
- **End state:** the Count is gone, and the daggers are in hand (`P.dg = 2`, records cleared). The hero faces away from where he lay. Hand to the win.

### What this scene needs from the scene system
- Moving the **boss picture and the hero together** across the floor, with the camera following.
- **Launching** the boss picture out of the frame and dropping it back (velocity, spin, landing rotation).
- **Hiding the real dagger records** (`o.stuck`, dagger `drops`, dagger `knives`) and drawing **dagger props** from their real positions. The `recall()` bookkeeping at the catch and on Enter-skip.
- **Cutting off a named piece** (the golem's head block) and animating it on its own.
- Props: the Count's cravat.
- Drawing the ✦ stagger stars at a point with the scene's own orbit.

---

## 10. Everything the scene system must provide (all seven)

### Hero
1. **A full pose override:** position on a path, including in the air; body rotation about the hips through full turns; lean, squash, stance; two hand targets; weapon angle, offset, spin and hidden.
2. **The hero hidden** (daggers' blinks).
3. **The hero forced out of** bat form, hurt-blink and swing state.
4. **The weapon as a world prop:** a trident in the floor, flying daggers, then returned to the hand.
5. **The hero's weapon drawn behind the boss layer** (spear through the body).

Head tilt and per-leg control were avoided; every scene uses whole-body rotation and lean instead.

### Boss picture
6. **The picture transformed as one piece:**
   - offset;
   - rotation about a chosen pivot (back heel, front foot, waist, pierce point);
   - squash about the feet;
   - launch with velocity and spin;
   - fade;
   - colour wash (grey statue, white/navy flicker);
   - its animation clock frozen.
7. **The picture cut:**
   - a growing round hole with the background through it (rapier);
   - a small notch (axe on the golem);
   - named pieces along given polygons with their own motion (the golem's head block, its five rocks, its horizontal bands).
8. **The Count rendered to a picture** for cuts, holes and rotations, since `drawB` draws him live. He also needs `drawB` flags or a picture without his rapier, and a hilt-only version.
9. **Boss state forced:**
   - stagger (or `wind`) pose, without the telegraph outline, halo and "!";
   - `o.roll = 0`;
   - the boss's facing controlled per beat;
   - the Count's rapier-arm angle (daggers) and salute and bow poses (rapier).
10. **Boss-shaped props:** the golem's core ball, the Count's rapier stuck in the floor, his broken blade, his cape, his cravat, scene-drawn arrows stuck in the boss, and `dBat` swarms along paths.

### World and camera
11. **Camera:**
    - zoom;
    - centre x and centre height;
    - shake;
    - a short vertical jolt (axe bounce);
    - following a moving pair (fists).
12. **Layers:**
    - a dim layer that spares chosen bodies and effects (spear);
    - a sky darkening overlay with single-frame white flashes, and lighting the castle's high windows (trident, spear, rapier);
    - a short screen-space rain (trident).
13. **Persistent scene drawings:**
    - lines that draw themselves over time (constellation);
    - long-life streaks that can be refreshed and pulled to a point (shadow star);
    - zigzag lightning built from streaks;
    - per-frame `thrustFx`, `pillar` and `halo`.
14. **Pushing velocity into loose world things** (chests, drops, ground `fx`) for the axe's bounce.

### Hand-off and skip
15. **Sound cue at a time,** once per event.
16. **Hand-off:**
    - Mini bosses: call `miniDown(o)` (chest, message, cleanup) once at the end, or the cleanup at the start and the chest at the end.
    - Count: `check()` already sets `B.s = 'dying'` with a 2.4 s fade. The finisher runs **in place of that fade**, then sets `B.t` so the win follows at once.
    - Enter and `noScene()` jump to the end state, including `P.dg = 2` and the cleared dagger records for the fists scene.

---

## 11. Sound cues (all start with `fin_`; a few words on each)

**Spear**
- `fin_spear_coil`: leather creak and a breath.
- `fin_spear_jab`: a short wooden tok (once per jab, pitch rising).
- `fin_spear_rattle`: a rolling drumroll under the last jabs.
- `fin_spear_glint`: one thin high ting.
- `fin_spear_pierce`: a dry crack, then a long ringing note.
- `fin_spear_hold`: a low wooden groan.
- `fin_spear_twirl`: a circling whoosh.
- `fin_spear_plant`: a butt-thunk on the ground.
- `fin_spear_fall`: a body hitting the ground.
- `fin_spear_crumble`: rolling rock.
- `fin_spear_raise`: a strained heave.
- `fin_spear_mist`: a sigh of sparks.

**Axe**
- `fin_axe_heft`: a heavy grip creak.
- `fin_axe_chop`: a deep thock into wet oak.
- `fin_axe_creak`: a long creaking trunk groan.
- `fin_axe_fell`: a whump, then a rising whoosh.
- `fin_axe_timber`: an enormous thud with a wooden crack.
- `fin_axe_timber_plate`: the same, plus a bell-like clang.
- `fin_axe_rattle`: loose stones clattering.
- `fin_axe_shoulder`: a heavy resting clunk.
- `fin_axe_shatter`: a rockslide.
- `fin_axe_core_roll`: a ceramic rolling hum fading out.
- `fin_axe_hook`: a metal catch.
- `fin_axe_earth`: a colossal impact, the castle shaking.
- `fin_axe_rapier_twang`: a point biting stone and a ringing wobble.

**Bow**
- `fin_bow_mark`: a soft chime (pitch steps up).
- `fin_bow_flip`: a cloth whip.
- `fin_bow_loose`: a twang.
- `fin_bow_thock`: an arrow biting in.
- `fin_bow_draw`: a long rising creak.
- `fin_bow_final`: a bright snap and a sustained chord.
- `fin_bow_fall`: a body on its side.
- `fin_bow_stone`: a settling grind and three clinks.
- `fin_bow_constellation_lift`: a shimmering wing beat fading up.
- `fin_bow_count_drop`: a soft cloth heap.

**Daggers**
- `fin_dag_vanish`: a breathy pop.
- `fin_dag_blink`: a whoosh-pop.
- `fin_dag_stab`: a short slice tick.
- `fin_dag_poise`: a hush with a high whine.
- `fin_dag_cross`: blades scissoring.
- `fin_dag_drop`: a limp soft thud.
- `fin_dag_golem_slump`: a grinding sag and a hissing exhale.
- `fin_dag_snap`: a bright steel snap.
- `fin_dag_blade_ring`: a blade bouncing on stone.
- `fin_dag_count_sink`: a long velvet sigh.

**Rapier**
- `fin_rap_salute`: a thin ting.
- `fin_rap_guard`: a boot scuff.
- `fin_rap_pass`: a single silk "shff".
- `fin_rap_flick`: a flick with droplets.
- `fin_rap_hole`: a hollow pok and a thin wind whistle.
- `fin_rap_sheathe`: a crisp click.
- `fin_rap_fall`: a muffled fall.
- `fin_rap_sand`: a fine hiss.
- `fin_rap_tink`: a small stone tink.
- `fin_rap_golem_fall`: a heavy landing.
- `fin_rap_count_salute`: two blades ringing in unison.
- `fin_rap_touche`: one low plucked string.
- `fin_rap_bats`: a fluttering rush.
- `fin_rap_cape`: velvet settling.

**Trident**
- `fin_tri_gather`: a distant rumble.
- `fin_tri_bubble`: a wobbling rising hum.
- `fin_tri_launch`: a bursting splash and an upward whoosh.
- `fin_tri_thunder`: a close cracking thunderclap.
- `fin_tri_dive`: a short tearing hiss.
- `fin_tri_strike`: thunder and a big splash.
- `fin_tri_crackle`: a sizzling buzz.
- `fin_tri_land`: a wet landing.
- `fin_tri_rain`: a brief downpour.
- `fin_tri_splash`: a body into water.
- `fin_tri_quench`: a huge steam hiss.
- `fin_tri_golem_sit`: a grinding thud.
- `fin_tri_stake`: a heavy wet impact into stone.
- `fin_tri_arc`: a crackle.
- `fin_tri_mist`: a long receding sigh.
- `fin_tri_pull`: tines scraping out of stone.

**Fists**
- `fin_fist_ready`: a knuckle crack.
- `fin_fist_jab`: a quick smack.
- `fin_fist_body`: a deep thud.
- `fin_fist_over`: a heavier smack.
- `fin_fist_charge`: a spring winding up.
- `fin_fist_upper`: a cracking whump and a rising whistle.
- `fin_fist_twinkle`: a small ding.
- `fin_fist_catch`: a bright metal click.
- `fin_fist_crash`: a body slam with a bounce.
- `fin_fist_flip`: a small whir.
- `fin_fist_pop`: a stone cork popping.
- `fin_fist_head_roll`: a grinding roll.
- `fin_fist_golem_fall`: a heavy crash.
- `fin_fist_vault`: a distant stone thud overhead.
- `fin_fist_cravat`: a tiny fabric flutter.

## 12. Running times (bars in and out included)

| scene | humans | golem | Count | limits |
|---|---|---|---|---|
| spear | 3.30 | 3.50 | 4.60 | 2.5–4 / Count ≤ 5 |
| axe | 3.40 | 3.75 | 4.80 | ok |
| bow | 3.60 | 3.60 | 4.80 | ok |
| daggers | 3.20 | 3.45 | 4.60 | ok |
| rapier | 3.45 | 3.70 | 5.00 | ok |
| trident | 3.55 | 3.80 | 5.00 | ok |
| fists | 3.55 | 3.90 | 5.00 | ok |

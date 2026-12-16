# Boss finishers: animator's storyboards (spear, axe, bow, daggers, rapier, trident, fists)

These are seven finishing moves, one for each weapon. A finisher plays when a mini boss or Count Carmine drops to 0 health. The sword's scene ("cut to pieces") is the model, and these follow its grammar: build-up, strike, a beat of stillness, then the body gives way. To keep the weapons from feeling alike, each one has its own **kind of stillness**:

| weapon | what the stillness is | how the body gives way |
|---|---|---|
| spear | the hero holds the spear in the boss after the pierce | the twelve jab marks light up and join the hole, then the boss slides off |
| axe | the crater and the dust after the slam | a pillar of light rises from the crater (the golem splits in two) |
| bow | the hero hangs in the air at full draw, and the stuck arrows link into a constellation | the boss is pinned and tips forward |
| daggers | the hero stands back to back with the boss while the ring of afterimages fades | every stab opens at once in a cross, then the boss crumples |
| rapier | **nothing**: no hit, no sound, the boss keeps breathing | a small point of light grows into a hole you can see through, then the boss falls stiff |
| trident | the hero hangs on the shaft while lightning runs through it | rain falls on the boss, and it sinks and falls |
| fists | the boss is off the top of the screen while the hero catches the daggers | the boss lands behind the hero, who doesn't look |

---

## 0. Shared conventions (read once, used by every scene)

### Units and frames
- World units: the hero is about 60 tall. Feet are at y 0, the hips at -23, the shoulder at (3.9, -38.6) and the head centre at about (0.9, -49.6). The ground is G = 370. The screen is 800 x 450.
- **Hero-local** points (x forward toward the boss, y up negative) are the points `drawP` uses. Hand targets and offsets are written in this frame.
- **ang** is the weapon angle in radians, in the hero's own frame (it turns with `lean`, as it does in `drawP`): 0 points forward and level, -1.57 straight up, +1.57 straight down, and ±3.14 backward. **woff** is the push along the weapon (it is `off` in drawP). **lean** is the body rotation, where + tips the head forward. **dx/dy** are the body offset (dy negative is up). **sq** is (sx, sy). **flip** is a whole-body rotation about the hero's middle (0, -30), the same one `P.flip` uses.
- **Leg presets** (tf, kf, tb, kb as in drawP; the hips sink on their own):
  - `stand` 0, 0, 0, 0
  - `stance` -.46, .3, .4, .12 (the swing stance, st = 1)
  - `lunge` -1.0, .9, .75, .05 (back leg straight)
  - `crouch` -.55, 1.1, .3, .9 (the landing crouch)
  - `deep` -.95, 1.5, .45, 1.25 (the smash/plunge tuck)
  - `kneel` -1.4, 1.5, .35, 1.6
  - `tuck` -.8, 1.4, .2, 1.35 (the air tuck)
  - `stretch` .25, .1, .45, .2 (legs trailing behind in a dive)
- **Body points** are given in the boss's own frame (x toward the hero) **before** the scale `sc`. Multiply by `sc` and mirror by the boss's facing. The scales are: warlord 1.75, archmage 1.25, necro 1.3, duelist 1.2, champion 1.6, golem 2.1, and Count 1 (his origin is B.x, B.y).

### The bodies: where "the core", "the weak spots" and "the hole" are

**Human-shaped mini bosses.** For the warlord and champion, which are wide, tall = 4 and w2 = 12.5. For the archmage, necro and duelist, tall = 0 and w2 = 9.5.

| name | point (pre-scale) | notes |
|---|---|---|
| HEART / "the hole" / "the core" | (2, -27) | under the front collarbone; it is the same point for all five |
| STERNUM | (1, -30 - tall) | where the trident strikes on people (a fork in the face reads badly) |
| THROAT | (2.4, -36.5 - tall) | |
| HEAD | (1, -43.5 - tall) | |
| WEAPON HAND | (12, -25 - tall) | for the archmage and necro, use the STAFF ORB at (10, -48 - tall) |
| FRONT KNEE | (3.6, -9) | |
| BACK KNEE | (-3.6, -9) | |
| BACK SHOULDER | (-w2 + 3.4, -31.9 - tall) | |
| KIDNEY (behind) | (-w2 + 1, -21) | |
| CHAMPION SHIELD | (15, -27 - tall) | only while `guard > 0` |

The **weak spots** (bow) for people are W1 the weapon hand or staff orb, W2 the front knee, W3 the back shoulder and W4 the throat. The final shot goes to the HEART. For the champion, W1 is the shield, and the arrow knocks it off.

World heights of the HEART above the ground: warlord 47, champion 43, necro 35, archmage 34, duelist 32. The head of the warlord is at 83, and the champion's at 76. The hero's own head is at 50. Big minis are hit low and small ones are hit at chest height.

**The golem** (sc 2.1, core colour `#5ae8e0`, or `#ff8a3a` in phase 2):

| name | point (pre-scale) | world (x2.1) |
|---|---|---|
| CORE / "the hole" | (1, -26), radius 4 | (2, -55), r 8.4 |
| HEAD | (0, -47) | (0, -99) |
| SHOULDER JOINTS | (±17, -36) | (±36, -76) |
| HIP JOINTS | (±8, -12) | (±17, -25) |
| CRACKS (existing lines) | (-10,-36)→(-4,-28)→(-8,-20) and (8,-38)→(5,-30) | |

Its weak spots are the four joints, which glow core-coloured once hit. The final shot goes to the CORE.

**Count Carmine.** The origin is B.x, B.y. At rest he hovers at B.y = G - 34. The scenes say when he sinks.

| name | point | notes |
|---|---|---|
| JEWEL / "the hole" | (0, -31.6) | the ruby on his cravat; this is the rapier's hole |
| HEART | (0, -24) | under the jewel |
| BUTTONS | (0, -16), (0, -9.5), (0, -3) | three gold buttons in a column, the trident's three tines |
| HEAD / CHIN | (0, -45) / (2, -37) | |
| RAPIER WRIST | (10, -18) | |
| OFF HAND | (-13, -6) | |
| CAPE CLASP | (-4, -34) | |
| KNEES | (±3.8, 20) | |
| BOOT SOLES | (0, +30) | when he lands, B.y = G - 30 |

His weak spots (bow) are W1 the rapier wrist, W2 the off hand, W3 the cape clasp, W4 the front knee, W5 the back knee and W6 the chin. The final shot goes to the HEART.

**The Count's motif.** He has floated all game. In several of his versions, **his boots touch the floor for the first time** just before the end. Then he goes the way a vampire goes: he bursts into bats (`dBat`) and leaves an empty cape or red dust behind. Use this for the "grander" feel instead of making the fight longer.

### Colours
- Hero weapons (WP lc): spear `#ffe45e`, axe `#ffa040`, bow `#9dff7a`, daggers `#c58bff`, rapier `#ff7a92` with a crimson edge `#ff2d55`, fists `#f4f0ff` (jabs) and `#ffd9a0` (heavy).
- Trident: use its own WP lc when it lands. The placeholder is sea blue `#4ad0ff` for water and `#eaf6ff` white for lightning. Don't use pure `#46cdff`, because that is the "can be parried" telegraph blue.
- The boss's own colour (`foeCol(o)`) is used for its death light. The Count's is `#ff2d55`.

### Shared first beat: "Set" (0.00 to 0.25 s, all scenes)
- **Freeze.** Everything else stops. Hostile shots, zones and timers are cleared at once, so nothing hangs in mid-air. The hero is untouchable.
- **Bars.** Black bars slide in from 0 to 34 px over 0.20 s (ease-out).
- **Hero.** The current swing is dropped. The hero glides on the ground to the scene's mark (ease, 0.25 s) and faces the boss. If the mark is more than 220 away, there is a quick blink instead: a puff of the weapon colour (`spark` x6) at both ends. If there is no room on the hero's side, meaning the mark would be within 30 of a world edge, the whole scene is mirrored to the boss's other side.
- **Boss.** A mini settles to the ground (y → G, `roll = 0`) and shows its stagger look (`o.s = 'stagger'`, no wind-up outline). The Count drifts to B.y = G - 34 in his stagger pose, **without** the "✦ ✦ ✦" text.
- **Camera.** Focus on the midpoint between the hero's mark and the boss, at y = G - 60. Zoom goes 1.00 → the scene's first zoom (ease, 0.30 s).
- **Sound.** `fin_start`: a low *thoom* while the music ducks.

### Shared last beat: "Release"
- At the scene's **release** moment, the normal death runs (`miniDown`, chest drop, foes poofed) **without** its usual ghost of the body, because the scene has already shown the body going. The Count's rewards and win follow, and his body is already gone.
- The bars slide out over 0.25 s and the zoom returns to 1.00 over 0.30 s. The hero goes back to the normal idle pose with the weapon in hand, unless the scene says the weapon is stowed or sheathed.
- **Enter / `noScene()`:** jump straight to each scene's END state.

### Hit-stop inside scenes
The times below **already include** every hit-stop. During a hit-stop the current pose simply holds. The scene clock must not stretch, so every scene ends exactly on time. Each `hst` value given is how long that hold is.

---

## 1. SPEAR: "Hundred Jabs, One Pierce"

**The image:** The hero is in the deepest lunge of the game, and the spear has gone clean through the boss. The leaf blade sticks out of the boss's back, and a gold line of light runs the whole length of hero, spear and boss. Twelve small gold stars glint on the boss's body where the jabs landed.

**Length:** minis and golem 3.30 s; the Count 4.60 s.
**Marks:** humans d = 130, golem d = 140, Count d = 125 (d is the distance from the hero's feet to the boss's x). At woff 30, the spear tip reaches about 20 past the boss's centre line, so the jabs bite into the body.
**Target of the pierce:** HEART on people, CORE on the golem, HEART on the Count.
**Jab points (12):** these are spread over the body from the knees to the shoulders, never the head. In order: chest, belly, front shoulder, hip, chest-high on the back side, thigh, sternum, belly-left, shoulder, belly, chest, heart-adjacent. Every angle is `ang = aimAt(point)` from the shoulder.

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark | stagger look | zoom → 1.15 | bars in | `fin_start` |
| 0.25 | **Guard** (0.20) | legs `stance`. Spear level, ang aimed at the boss's middle, woff -6, lean -.05. Off hand forward on the shaft at (2, -36). **Still.** | still | hold | `star4` glint at the spear tip at 0.35 (white, r 2→5→0 over 0.1 s) | `fin_spear_ready` (steel ring) |
| 0.45 | **Barrage** (12 jabs, to 1.53) | Jabs start at 0.45, 0.56, 0.67, 0.77, 0.87, 0.96, 1.05, 1.14, 1.22, 1.30, 1.38 and 1.46 (accelerando). Each jab: woff -8 → +30 in 0.025 s (eOut), holds 0.015, then back to -8 for the rest. lean +.08 at full push and 0 back. ang = aimAt(jab point k). The hero creeps 1 unit forward per jab, 12 in all: pressure. | Each landed jab jolts the sprite 1.5 back along the spear and it springs back over 0.06. Hit flash (`hf` 0.04) on every third jab. The marks stay: a gold `star4` (r 3) at each point, fading over 1.2 s. | Zoom creeps 1.15 → 1.22 across the barrage. `shake` 2 on each jab. | Each jab: `impact(tip, '#ffe45e', 0, ang)` and `thrustFx` at alpha .55, L 60. An **afterimage spear** stays at each jab's angle (alpha .35, fading in 0.15 s), so the fan of jabs reads as a porcupine of light. | `fin_spear_jab` x12 (once per jab, pitch rising) |
| 1.53 | **Wind-up** (0.37, to 1.90) | Pull back all the way: woff -22, dx -8, lean -.18, legs `stance` with the back knee bent more (kb .4). Two-hand grip: off hand to (-4, -35). ang = aimAt(pierce point). | Trembles in place (x ±0.8, sin(T·40)). Otherwise frozen. | Push in 1.22 → 1.28 toward the spear tip. | The heavy-charge glow at the tip (the existing look: halo 6 → 22 gold, motes converging). | `fin_spear_charge` (rising whine) |
| 1.90 | **Pierce** (0.06) | woff -22 → +58 (ease-in, then eOut over the last third). lean -.18 → +.28. dx -8 → +14. Legs `lunge`. | **Pierced** at the target (hole r 5·sc, hidden by the spear). The leaf blade and 40 units of shaft are drawn **past** the boss's back. The boss is shoved 4 along the line. | `shake` 12, `flash` .25, `hst` .12 | `streak` from the hero's hand to 120 past the boss (`#ffe45e`, w 8, t .5). `impact` big at the entry and exit points (s 1.6). `thrustFx` L 200. | `fin_spear_pierce` (heavy punch, then a tear) |
| 1.96 | **Hold** (0.55, to 2.51) | Frozen in the lunge. Only the tassel swings (it already moves with T). | Frozen on the spear. The 12 jab stars **answer**: they relight one at a time (0.04 s apart, 0.48 s in all) and each one throws a thin gold line to the hole. Eye: they travel across the body and gather at the spear. | Very slow drift +4 in x. | The gold streak pulses (alpha .6 ↔ 1). | `fin_spear_answer` (12 tiny chimes, one per star) |
| 2.51 | **Rip and plant** (0.45, to 2.96) | The yank: woff 58 → -4 in 0.12 and dx back to -6. Then a twirl: the weapon alone turns ang through +2π over 0.22 and ends upright, ang -1.52, with the butt planted at the feet (hand at (11, -40)). Legs `stand`, lean 0. | It jerks 6 toward the hero with the spear, then comes free. The marks and hole burst: `spark` gold x20, `ring` 50 gold. Then it falls: **people** fall backward stiff (rotate -1.35 about the back foot over 0.35 s, ease-in) and fade; the **golem**'s core goes dark (a grey disc over it) and it slumps straight down in 3 chunks (cut at the waist and the shoulders), with `debris` rock x18. Release at 2.70. | `shake` 8 at 2.86 (the body lands) | dust `ring` at its feet | `fin_spear_rip`, `fin_spear_twirl`, `fin_boss_fall` |
| 2.96 | **Tail** (0.34) | stands with the spear planted like a standard | gone | bars and zoom out | | |

**END:** The hero is at the mark minus 6, facing the boss's old spot, with the spear in its rest pose. The boss is dead and its chest has dropped.

**The Count's version (4.60 s).**
- 0.00 Set, as above, with d = 125. The Count's chest is high, so every jab angle tilts up (from -.20 to -.45).
- 0.30 Guard (0.20).
- 0.50 Barrage of **16 jabs**, to 1.85, at intervals of 0.10 → 0.07. **He parries the first three**: he shows his `wind` look (rapier forward). Red and white `spark` x6 fly at the clash point, 0.6 along the spear, and the spear bounces back. Sound `fin_spear_parried`. From jab 4 on, they land, and his rapier arm drops (the stagger look returns).
- 1.85 Wind-up (0.40).
- 2.25 Pierce through the HEART. Exit point and effects are as above, but bigger: `ring` 140, `flash` .35.
- 2.31 **The lift** (0.55): the hero levers the spear up, ang aimed → -.55, lean -.12, legs `deep`, back hand dropping to the hip. The Count rises 30 units on the blade, and his cape hangs straight down (stop its ripple).
- 2.86 Hold (0.40).
- 3.26 **Bats**: he bursts into 14 `dBat` that scatter up and away over 0.7 s (each one with its own velocity, plus a slight wing-beat). His **empty cape** (the cape polygon from drawB, drawn alone) is left on the blade, slides down the shaft toward the hero's hands (0.4 s) and drops to the floor in a crumple (squash .4). Release at 3.40.
- 3.90 The hero plants the spear upright (as above).
- 4.30 Tail; end at 4.60.

**Sounds:** `fin_start`, `fin_spear_ready`, `fin_spear_jab`, `fin_spear_parried`, `fin_spear_charge`, `fin_spear_pierce`, `fin_spear_answer`, `fin_spear_rip`, `fin_spear_twirl`, `fin_boss_fall`, `fin_count_bats`.

**What this scene needs from the scene system:** `aimAt(point)`; afterimage copies of the **weapon alone**; a pierce hole hidden under the weapon, plus a way to draw the weapon's far part over the boss (the blade out the back); per-point marks that persist on the boss (stars and lines); a weapon-only spin (ang += 2π) with an upright plant; the Count's `wind` look on demand; a cape-only polygon draw; a bat burst.

---

## 2. AXE: "Skybreaker" (invented: the heaviest weapon sends the boss up and meets it coming down)

**The image:** The axe is at the bottom of its arc, buried in a glowing orange crater. The boss is flattened in the crater under it, and two shockwaves race away from it along the ground in both directions. The hero is crouched over the haft, head down.

**Length:** humans 3.45 s; golem 3.45 s; the Count 4.90 s.
**Marks:** humans d = 62, golem d = 78, Count d = 60.
**Why this one:** the axe is about weight, so its anticipation is the longest of the seven (the overhead wind-up lasts as long as the boss is in the air). The release is the biggest impact in the game (the largest `blast` short of a screen-wide one).

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark | stagger look | zoom → 1.12 | bars in | `fin_start` |
| 0.25 | **Load** (0.35) | Sinks into legs `crouch` (sq 1, .92). The axe sweeps low behind: ang 0 → 2.4 (blade low and behind). Both hands low on the haft: main at (-2, -22), off at (2, -24). lean -.12 (weight back). | still (stagger sway) | hold | The axe gem glows (the halo at the blade grows 6 → 14 orange). Back-foot dust: `debris` dirt x4 at 0.40. | `fin_axe_load` (heavy grind) |
| 0.60 | **Hook-up** (0.10) | An underhand upswing: ang 2.4 → -2.0 (through down, forward, up). lean -.12 → +.10 → -.08. A small hop: dy 0 → -10 → 0 over 0.18. | **Contact at 0.63** (ang ≈ .6, at the boss's belly). **People** are launched: they rise 150 over 0.42 s (eOut), drift back 20, and tumble backward (rotate 0 → -2.4 about the sprite centre). Apex at 1.05, a hang of 0.12, then they fall (ease-in) to land at 1.42 exactly under where the blade will strike. The **golem** rises only 45 in 0.30 s (rotate -.3) and drops back onto its feet at 0.95 (thud: `shake` 10, `debris` rock x8), standing dazed. | `shake` 8, `hst` .06 | `crescent` at the shoulder, R 70, from 2.4 to -2.0, `#ffa040`, th .45. `impact` big at contact (angle -1.2, pointing up). | `fin_axe_hook`, `fin_axe_launch` |
| 0.70 | **Overhead wind-up** (0.68, to 1.38) | Lands from the hop at 0.78 (a small crouch, 0.06). Then raises the axe: ang -2.0 → -3.0 (blade behind the head), hands high at (-2, -62) and (2, -60), lean -.22 (arched back), sq (.97, 1.06) stretched tall, legs `stand` on the toes. | Humans are in the air (see above). The golem is dazed (sway ±.04). | Pan up 40 and zoom 1.12 → 1.05 so the airborne boss stays in frame. **Eye:** up to the tumbling boss (apex 1.05), down to the glowing blade (1.20), then to the floor under it (1.35). | Blade charge: halo 10 → 30 orange, ember motes converging (the existing heavy-charge look). The ground cracks under the hero at 0.90 (a small `cracks` entry). Pebbles hop at 0.90, 1.10 and 1.25 (`debris` dirt x3 each). | `fin_axe_charge` (rising groan), `fin_boss_whoosh` at the apex |
| 1.38 | **Slam** (0.06) | ang -3.0 → 1.35 (the blade ends buried in front of the hero, below level). lean +.34, legs `deep`, sq (1.08, .88), dy +2. | **People** reach the floor at 1.42, one frame before the blade. At 1.44 the sprite is squashed (sx 1.25, sy .5) and **sunk 10 below the ground line** (clipped at G, with a dirt lip drawn over its bottom edge). **Golem:** the blade comes down on its head and **cuts** the sprite along a vertical line through its centre. The halves stay together for now, and a bright seam of core light shows in the cut. | `shake` 24, `flash` .45, `hst` .18 | `blast(bx, 130, '#ffa040')`; `ring` 200 orange and `ring` 110 white; big `cracks`; `debris` rock x30 (`th.dirt[0]`). **Two shockwaves**: the existing `wave` crest drawing, harmless, running both ways at 520 u/s and fading out by 250. | `fin_axe_slam`, `fin_axe_quake` |
| 1.44 | **Hold** (0.70, to 2.14) | Frozen over the haft, head down. Only the haft trembles: ang ± .02 at 40 Hz, fading out over 0.4. | frozen | Zoom 1.05 → 1.22 on the crater (ease, 0.3), then a slow 6-unit drift up. **Eye:** the crater. | Smoke puffs from the blast; embers drift up; the shockwaves run away. **Still:** everything else. | (tail of the quake rumble) |
| 2.14 | **Heave and shoulder** (0.60, to 2.74) | Heaves the axe out of the floor: ang 1.35 → -.6 over 0.20, popping `debris` dirt x6 out of the crater. Then swings it up onto the shoulder: ang → -2.5 over 0.25 (haft across the shoulder, blade behind the head), hand at (6, -40). lean 0, legs `stand`, standing tall. | **People:** a pillar of the boss's colour rises from the crater (`pillar` w 40, h 0 → 130 over 0.3) and the squashed body fades into it (alpha 1 → 0 over 0.4). Release at 2.30. **Golem:** the two halves topple outward (each rotates ±.9 about its bottom outer corner over 0.45, ease-in). The core falls out between them, bounces once (4 high) and dims from cyan to grey. Thud at 2.62: `shake` 10, `debris` rock x14. Release at 2.30. | | | `fin_axe_heave`, `fin_axe_shoulder`, `fin_golem_split` (golem only) |
| 2.74 | **Tail** (0.71, to 3.45) | A weight shift with the axe on the shoulder (a small bob) | gone | out from 3.20 | dust settles | |

**END:** The hero is at the mark, facing the crater, with the axe back in the rest pose when the bars leave. The crater is the cracks entry, which fades on its own.

**The Count's version (4.90 s): "Meteor".**
- 0.00 Set and 0.25 Load (as above).
- 0.60 The hook-up launches him: he rises 140 over 0.40, cape streaming (his `sm2` air look).
- 1.00 He catches himself at the apex with the off hand raised and glowing (`cast` look), and bats start to flicker around him (`tp` shimmer, 0.15): he is trying to escape.
- 1.05 **The hero leaps after him**: dy 0 → -150 over 0.30 (eOut), legs `tuck`, axe overhead (ang -3.0) as in the wind-up. The camera follows up 90.
- 1.35 Both are at the apex. **Mid-air cleave**: ang -3.0 → 1.3 in 0.06. `impact` big, `hst` .12.
- 1.41 He **meteors down** (ease-in, 0.14 s) with a crimson `pillar` and an orange streak trailing above him, and hits the castle floor at 1.55: `blast` 150 in `#ff2d55` and `#ffa040` (two blasts), flagstones flying (`debris` x30), both shockwaves, `shake` 26, `flash` .5. He is sunk into the floor (clipped, sy .55).
- 1.55 The hero falls after him and lands at 1.85 in `kneel`, with the axe buried in the floor beside the crater (ang 1.35). A second, smaller `blast` 80 goes off, with `shake` 10.
- 1.85 Hold (0.85). The camera comes down to the crater, zoom 1.25.
- 2.70 **Bats**: a fountain of 18 `dBat` erupts from the crater and scatters up and out. The last one circles the hero's head twice (0.6 s) and bursts into red dust (`spark` `#ff2d55` x10). Release at 2.80.
- 3.60 The hero rises and shoulders the axe (0.5).
- 4.30 Tail; end at 4.90.

**Sounds:** `fin_start`, `fin_axe_load`, `fin_axe_hook`, `fin_axe_launch`, `fin_axe_charge`, `fin_boss_whoosh`, `fin_axe_slam`, `fin_axe_quake`, `fin_axe_heave`, `fin_axe_shoulder`, `fin_golem_split`, `fin_count_bats`, `fin_count_dust`.

**What this scene needs from the scene system:** boss flight paths (rise, hang and fall with eOut and ease-in, rotation about the sprite centre); squash plus **clip below the ground line** (sunk in the crater); a vertical **cut** with two pieces that topple about their own corners; a falling prop (the golem core ball); harmless shockwave crests using the `wave` drawing; a camera vertical pan; a big hero air jump with a fixed pose.

---

## 3. BOW: "Constellation"

**The image:** The hero hangs at the top of a backflip, leaning back, with the bow drawn huge and the arrow tip blazing green. Below, the boss is down on one knee with four glowing arrows stuck in it, joined by thin green lines into a constellation with a reticle at its centre.

**Length:** humans and golem 3.40 s; the Count 4.80 s.
**Marks:** d = 190 for all.
**Spots:** W1 to W4 and the final point, as in the table in section 0. The Count has six spots.

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark | stagger look | zoom → 1.10 | bars in | `fin_start` |
| 0.25 | **Mark** (0.30) | Raises the bow and draws: woff 0 → 12 over 0.20 (the `bow` pose), aimed at W1, lean -.05. | still | hold. **Eye:** follows the reticles. | Four green reticles snap on at 0.27, 0.34, 0.41 and 0.48. Each is a `ring` that shrinks from r 14 to 6, plus a `star4` r 3 in `#9dff7a`. | `fin_bow_mark` x4 (ticks) |
| 0.55 | **Volley** (4 shots at 0.55, 0.70, 0.85, 1.00) | Each shot: release woff 12 → 0 in 0.03 with kick -.16 (the existing recoil), tilt = aimAt(W_k), then re-draw 0 → 12 in 0.09. lean swings -.05 → +.03. | Each arrow arrives 0.07 s after release and **sticks** at its spot: a 16-unit shaft along the flight line (shaft `#d9b27a`, red fletch), with the reticle turning into a solid glowing dot (halo 8, pulsing). Each hit jolts the sprite 2 units along the arrow and back over 0.08. **W2 (the knee)** drops the sprite onto "one knee" (sy → .88, y + 4·sc, lean +.10, kept from then on). **Champion W1:** `guard` → 0, and the shield is drawn falling and clattering at its feet. **Archmage and necro W1:** the orb bursts (`spark` in its colour x10). | `shake` 3 per hit | Each shot: a green `streak` (w 3, t .2) along the path and a small `impact` at the spot. **Golem:** each joint hit leaks core-coloured light (halo 10) and spits `debris` rock x3. | `fin_bow_shot` and `fin_bow_hit` x4 |
| 1.12 | **Leap** (0.30, to 1.42) | Jumps back and up: dx 0 → -50, dy 0 → -80 (eOut). **Backflip**: flip 0 → -2π over 0.30, ending upright. Legs `tuck`, opening to `stretch` near the end. At the apex the hero is in the air-bow lean (lean -.16) and starts the big draw: woff 0 → 15.6, with the charge glow (`chg` 0 → 1) **in green**. | still, on one knee | Zoom 1.10 → 1.22, focus raised 30. | dust puff where the hero jumped | `fin_bow_leap` |
| 1.42 | **Apex hang** (0.40, to 1.82) | **Holds in the air** at dy -80 (a 2-unit float), fully drawn. Glow at the arrow tip, halo 8 → 24 green. **Still.** | Still. The four spots **link up**: green lines (1.5 px, alpha .7) grow W1→W2→W3→W4→W1, each over 0.06 (starting 1.44). Then each line from a spot to the final point grows (1.70 to 1.78), and a big reticle at the centre shrinks from r 18 to 8. **Eye:** around the constellation, into its centre, then up to the arrow tip. | hold | | `fin_bow_link` x4 (chimes), `fin_bow_charge` (rising tone) |
| 1.82 | **Final shot** (0.06) | Release: woff 15.6 → 0, kick -.48 (a big recoil), lean -.22. | The arrow arrives at 1.88 at the centre (HEART or CORE). The link lines snap inward to the centre over 0.08, the four arrows burst (`ring` 20 green and `spark` x6 each) and the centre takes the hit. | `shake` 14, `flash` .22, `hst` .14 | The pierce-arrow look (the long green trail of `k.pierce`) flies in 0.06. `impact` big green, then white (s 1.5). `ring` 90 green. | `fin_bow_loose`, `fin_bow_pierce` |
| 1.90 | **Descent** (0.40, to 2.30) | Floats down, knees tucked (legs `tuck` → `crouch`), lands at 2.30 with a dust `ring` r 30. Bow lowered (aim .4). | **Pinned:** completely still, the arrow standing out of the centre. | Ease back to the midpoint. | The stuck arrows' glow fades. | `fin_land` |
| 2.30 | **Fall** (0.55, to 2.85) | Rises (legs `stand`), relaxes the bow (aim 0). | **People:** tip forward from one knee onto the face: rotate +1.35 about the front foot over 0.45 (ease-in). Thud at 2.75 (`shake` 6, dust `ring` 50), then fade over 0.3. **Golem:** the joints fail. Both arms are cut off at the shoulder joints and drop to the floor (each piece rotates ±.6 as it falls 0.3 s), the legs buckle (sy → .7) and the body drops onto them. The core dims to grey. Thud at 2.70, `shake` 12, `debris` rock x16. Release at 2.45. | | | `fin_boss_fall` |
| 2.85 | **Tail** (0.55, to 3.40) | Stands, bow at rest | gone | out from 3.10 | | |

**END:** The hero is at the mark minus 50, facing the boss's spot, with the bow in its rest pose.

**The Count's version (4.80 s): "the arrows he can't parry".**
- 0.00 Set (d = 190).
- 0.25 Mark: **six** reticles snap on (0.27 to 0.52), W1 to W6.
- 0.60 and 0.75 Shots 1 and 2 are **deflected**: his `wind` look, rapier forward, red `spark` x8 at the rapier. The arrows ricochet up, spinning end over end (they fall as props and fade). Sound `fin_bow_deflect`. **Eye:** his smirk (the existing face).
- 0.95, 1.15 and 1.35 The hero answers with the **double shot** (the E move's two arrows, split ±.06). That is six arrows, landing on W1 to W6 in pairs. His rapier arm drops after the W1 (wrist) hit. W4 and W5 (the knees) make his legs hang limp: stop the leg sway, ls 0.
- 1.50 Leap; 1.80 to 2.35 apex hang with a **hexagon** constellation.
- 2.35 Final shot to the HEART: `flash` .3, `ring` 120 and a crimson `ring` 80.
- 2.45 **His hover fails.** He drops 34 in 0.25 s (ease-in) and **his boots touch the floor for the first time** (2.70: a dust puff at the boots, `shake` 8). He sags to a crouch (his `sm1` squash: scale 1.08, .84). The hero lands at 2.80.
- 3.20 He dissolves into 16 bats that stream past the hero out of frame (0.8 s). The six arrows fall to the floor where he was and fade. Release at 3.30.
- 4.20 Tail; end at 4.80.

**Sounds:** `fin_start`, `fin_bow_mark`, `fin_bow_shot`, `fin_bow_hit`, `fin_bow_deflect`, `fin_bow_leap`, `fin_bow_link`, `fin_bow_charge`, `fin_bow_loose`, `fin_bow_pierce`, `fin_land`, `fin_boss_fall`, `fin_count_land`, `fin_count_bats`.

**What this scene needs from the scene system:** arrows stuck at arbitrary body points (props that ride the boss's transform); reticles and link lines; a hero **flip** with a held air pose and a float; a choice of charge-glow colour (green, not the red `chg`); forcing the champion's `guard` off and a falling shield prop; limb **cuts** at the golem's joints; the Count's leg sway frozen; the Count sinking to the floor.

---

## 4. DAGGERS: "Shadow Waltz" (blinking back and forth)

**The image:** A ring of eight purple afterimages of the hero is frozen around the boss, each in a different stab: from behind, from the front, from above. The real hero crouches back to back with the boss, both daggers held out low at the sides.

**Length:** humans and golem 3.30 s; the Count 4.70 s.
**Mark:** d = 60.
**Blink ring:** R = 22·sc + 14. That is about 40 to 52 on people and 60 on the golem. "Front" is the hero's starting side and "back" is the other side. At every blink the hero faces the boss.

| # | t (s) | where | pose (hero-local) | target |
|---|---|---|---|---|
| B1 | 0.45 | back, ground, x = bx - R | legs `crouch`; stab low: ang +.35, woff 20 | BACK KNEE |
| B2 | 0.58 | front, air, foot height G - 30·sc, x = bx + .8R | legs `tuck`, lean +.15; ang +.25 down | THROAT |
| B3 | 0.70 | back, air, G - 40·sc | legs `tuck`; ang +.45 | back of the neck: HEAD + (-4, 6) |
| B4 | 0.81 | front, ground | legs `lunge`; ang -.10 | belly: HEART + (0, 8) |
| B5 | 0.91 | above, feet at the boss's head top + 14, x = bx | the plunge pose (ang 1.40, legs `deep`) | collarbone: THROAT + (-3, 3) |
| B6 | 1.01 | back, ground | legs `stance`; ang 0 | KIDNEY |
| B7 | 1.10 | front, air, low (G - 18) | legs `tuck`; ang -.25 up | HEART |
| B8 | 1.19 | back, air, G - 30·sc | legs `tuck`; ang +.2 | BACK SHOULDER |

The intervals shrink from 0.13 to 0.09 (an accelerando).

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark | stagger look | zoom → 1.20, centred on the boss | bars in | `fin_start` |
| 0.25 | **Ready** (0.20) | Sinks to legs `crouch`, lean +.12, both blades crossed in front of the chest (the `cross` look: ang -1.2). Off hand holds the second dagger at (8, -36). | still | hold | Purple wisps at the feet (`spark` `#c58bff` x4, slow) | `fin_dag_ready` (soft *shink*) |
| 0.45 | **Waltz** (8 blinks, to 1.27) | At each blink time: **frame 0**, the hero is not drawn and there is a purple puff at the old spot (`spark` x5, `ring` 16). A `streak` runs from the old spot to the new one (`#c58bff`, w 4, t .15). **+0.02 s**, the hero appears at the new spot in its stab pose: the stab drives woff 0 → 20 in 0.03. The hero stays visible until the next blink. | Each stab: `impact` small purple at the target, hit flash `hf` 0.04, and a 1.5 jolt away from the stab. | `shake` 3 per stab | **An afterimage of the hero is left at every spot**, frozen in that stab pose: alpha .45 with a purple wash, fading out over 0.9 s **in order**. | `fin_dag_blink` and `fin_dag_stab` at each (pitch climbing) |
| 1.27 | **Back to back** (0.06 blink) | Reappears behind the boss at x = bx - (R + 30), **facing away** from it. Legs `crouch`, lean +.15, head down. Both arms out low at the sides: main hand at (18, -30) with ang .6, off hand at (-14, -30) holding the second dagger. | | | puff | `fin_dag_blink` |
| 1.33 | **Stillness** (0.45, to 1.78) | **Perfectly still.** | **Perfectly still**: no sway, no breath. | A slow push-in 1.20 → 1.28 on the gap between them. **Eye:** the hero's pose, then the ring of ghosts fading one after another. | Only the ghosts fade. | Silence, then `fin_dag_hush` (a soft wind) |
| 1.78 | **The cross** (0.12) | One snap of both wrists: ang .6 → -.2 (both hands). | Eight purple slash marks (short crescents, 10·sc) appear at the eight targets one after another, 0.01 s apart. Then a **big X**: two `streak`s crossing the whole body (`#c58bff` w 7, then white w 3, t .45). | `shake` 12, `flash` .18, `hst` .12 | | `fin_dag_cross` (a ripple of cuts, then a heavy *shing*) |
| 1.90 | **Collapse** (0.55, to 2.45) | Rises (legs `stand`). Spins both daggers (weapon ang +4π over 0.30), then slides them into the hip sheaths: hands to STOW[4] at (2, -24.5), weapon hidden at 2.40. | **People:** crumple (sy 1 → .55 over 0.35, ease-in, lean ±.1 wobble), then a puff of purple-black smoke (`debris` `#2a1840` x14 and `spark` purple x10) and a fade over 0.3. **Golem:** the 8 points glow cyan and crack. It is cut into six chunks that drop straight down, the rocks bounce, and the core falls and dims. Release at 2.10. | `shake` 6 at 2.20 | | `fin_dag_spin`, `fin_dag_sheathe` at 2.40 |
| 2.45 | **Tail** (0.85, to 3.30) | Stands with its back to the remains | gone | out from 3.00 | | |

**END:** The hero is behind the boss's old spot, facing away. The weapon returns to the hand in the normal idle pose when the bars leave (drawing it from the sheath plays the normal draw).

**The Count's version (4.70 s): "the hunter out-blinks the vampire".**
- 0.00 Set; 0.25 Ready.
- 0.45 Blinks 1 to 10 run to 1.75. **On blinks 2 and 4 he blinks away first**: `tp` shimmer for 0.08 s with 6 bats, and he moves 60 to a new spot with a red streak. The hero's next blink **follows the red streak exactly** (the purple streak is drawn over it) and stabs him at his new spot. From blink 5 he can't escape any more, and at each stab two bats break off him and flutter away: his form is fraying.
- 1.75 **Above him**: the hero appears over his head in the plunge pose (ang 1.45 with both daggers, legs `deep`) and drives down at 1.85.
- 1.85 He is **driven to the floor**. His boots touch the floor for the first time at 2.05 (`shake` 14, dust `ring` 60, cracks). The hero rides him down, then backflips off him (flip -2π, 0.35) and lands 70 away facing away from him at 2.45 in the back-to-back pose.
- 2.45 Stillness (0.40). His 10 stab points glow purple, one after another.
- 2.85 The cross, with a bigger X (`flash` .3).
- 3.00 He comes apart into 22 bats that spray outward from the stab points. Release at 3.10.
- 3.40 Spin and sheathe.
- 4.20 Tail; end at 4.70.

**Sounds:** `fin_start`, `fin_dag_ready`, `fin_dag_blink`, `fin_dag_stab`, `fin_dag_hush`, `fin_dag_cross`, `fin_dag_spin`, `fin_dag_sheathe`, `fin_count_blink`, `fin_count_land`, `fin_count_bats`.

**What this scene needs from the scene system:** the hero placed anywhere, in the air, with no physics; hero visibility on and off; **frozen hero afterimages** (a stamp of the full pose with tint and fade, at least 10 at once); an off-hand dagger draw; a weapon spin and a weapon hidden or sheathed; a boss idle freeze (no sway); the Count's `tp` shimmer and a scripted move for him; a chunk cut for the golem.

---

## 5. RAPIER: "Touché" (the hole that comes late)

**The image:** The hero has turned away and is sliding the rapier home. Behind, the boss still stands, perfectly calm, with a small clean round hole through its heart that you can see the sky through. A thin thread of light runs out of its back.

**Length:** humans and golem 3.45 s; the Count 4.90 s.
**Marks:** the start is at d = 170. The arrival is **nose to nose**: d = 24 on people, 40 on the golem (the hero comes up to its belly, a joke of scale) and 26 on the Count.
**The hole:** HEART on people, CORE on the golem (the core's light goes out and the hole is where it was), JEWEL on the Count.
**The rule of this scene:** the strike is **never shown landing**. There is no impact star, no shake, no hit-stop and no hit sound until the hole. The comedy and the chill are in that silence.

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to the start mark. En garde: legs `stance` at st .6, side-on (sq .92, 1). Rapier level, ang -.04. The off hand is raised behind the head at (-12, -56), wrist curled. lean -.04. | stagger look | zoom → 1.15 | bars in | `fin_start` |
| 0.25 | **Beat** (0.20) | The blade tip draws one small circle (ang ± .06 over 0.20) and the hero sinks a little (crouch .3). | still | hold | `star4` glint at the tip at 0.38 | `fin_rap_ready` (thin *tsing*) |
| 0.45 | **Dash** (0.08, to 0.53) | **The hero vanishes and reappears at the arrival mark**, standing tall: legs `stand`, heels together, rapier raised in **salute** (ang -1.5, blade vertical in front of the face, hand at (7, -46)), off hand behind the back at (-6, -28). | **No reaction.** | **Snap cut** (not eased) to zoom 1.28, centred between the two faces at the hero's head height. | **Three crimson afterimages** of the hero in a full lunge (ang = aimAt(hole), woff 30, lean .22, legs `lunge`) are left along the path at 0.33, 0.60 and 0.85 of the way, alpha .55/.40/.25, fading over 0.6. One thin needle line through the hole point (`streak` `#ff2d55`, w 2, t .5) from the start mark to 40 past the boss. That line is the only trace of the cut. | `fin_rap_dash` (a whisper). **No hit sound.** |
| 0.53 | **Nothing** (0.55, to 1.08) | Holds the salute, perfectly still. | **The boss goes on living**: it is switched from the stagger look to its **normal idle** (breathing, cape and blinks run). It doesn't know yet. | hold | nothing | **near silence** (music at its lowest) |
| 1.08 | **Flick and turn** (0.40, to 1.48) | Lowers the salute in a sharp **blood-flick**: ang -1.5 → +.9 in 0.07. Turns his back at 1.20 (facing flips) and walks 2 slow steps away (dx 16 over 0.28, walk cycle), the rapier hanging at the side (ang 1.1). | idle | hold | A small crimson `crescent` (R 28, alpha .5) along the flick, and 3 red drops (`spark` `#ff2d55` x3, low speed) | `fin_rap_flick`, `fin_step` x2 |
| 1.48 | **The point** (0.22, to 1.70) | walking ends; standing, facing away | **Its idle stops dead**: a freeze. That is the first reaction. A pinpoint of white light at the hole point (halo r 2 → 7, `star4` r 2 → 4, white). **Eye:** snaps to it. | Drift to centre on the hole, zoom 1.28 → 1.30 (slow). | | `fin_rap_glint` (tiny high *ting*) |
| 1.70 | **The hole** (0.25, to 1.95) | still | **Pierce** the sprite at the point: a round hole growing r 0 → 4.5·sc over 0.20 (eOut). The background shows through, and the rim glows crimson (stroke `#ff2d55`, 1.4 px, alpha .9). On the **golem** the hole replaces the core: its light goes out, so there is no core glow from here. | | A thin beam out of the boss's back (`streak` from the hole to 70 behind it, white into crimson, w 3, t .5). `spark` `#ff2d55` x4 out of the back. | `fin_rap_hole` (a hollow *pok*, then an air hiss) |
| 1.95 | **Look down** (0.30, to 2.25) | Facing away, slowly slides the rapier into the sheath: hand to STOW[5] at (1.5, -25), ang → 2.5, and woff 0 → -60 over 0.30, so the blade goes into the sheath. | The sprite tilts forward +.08 (looking down at the hole), over 0.25 | | | `fin_rap_sheathe` (a long scrape) |
| 2.25 | **Click and fall** (0.40, to 2.65) | The hilt clicks home at 2.25 (weapon hidden). The hero doesn't turn. | **The click triggers the fall.** **People:** fall straight back, stiff as a plank (rotate -1.5 about the back foot, ease-in 0.38), landing at 2.63: `shake` 8, dust `ring` 60, `debris` dirt x8. **Golem:** topples forward like a felled tree toward the hero's back (rotate +1.5 about its front foot), crashing at 2.63 with `shake` 16. It breaks into 3 chunks on impact (cut), `debris` rock x20. Release at 2.40. | | | `fin_rap_click`, `fin_boss_thud` |
| 2.65 | **Hold** (0.45, to 3.10) | still, back turned | Remains fade from 2.80 (0.3) | | dust drifts | |
| 3.10 | **Tail** (0.35, to 3.45) | | | out | | |

**END:** The hero is 16 past the arrival mark, facing away from the boss, rapier sheathed. It returns to the hand in idle when the bars leave.

**The Count's version (4.90 s): "duellist to duellist".**
- 0.00 Set. He has sunk to B.y = G - 26, his stagger. Start mark d = 170.
- 0.25 Beat.
- 0.45 Dash to d = 26, ending in the salute. **Looking up at him**: the head angle can't change, so the salute leans back -.06.
- 0.53 Nothing: he goes on hovering and bobbing (his idle bob).
- 0.75 **He returns the salute**: his rapier arm comes up to vertical (rapier angle → -1.5, his hand at (8, -40)) and holds. **Eye:** the two raised blades side by side. Sound `fin_count_salute` (a matching *ting*, one note lower).
- 1.30 Both lower their blades. The hero flicks and turns (as above, shifted 0.22 later).
- 1.90 The point on the **JEWEL**.
- 2.10 The hole through the jewel: the jewel cracks into a ring (the hole is r 3 with a crimson rim and two hairline cracks).
- 2.35 Floating text **"Touché."** above him (white, `pops`, l 1.4, rising slowly). He lowers his rapier.
- 2.60 **His hover fails**: he sinks over 0.45 and his boots touch the floor for the first time (3.05: dust puff, `shake` 6). He kneels into his crouch squash.
- 3.30 The hero's sheath clicks (the sheathe starts at 3.00). At the click he bursts into 20 bats and red petals (`spark` `#ff2d55` x16, slow and drifting) that stream past the hero, who doesn't turn, and out of frame. Release at 3.40.
- 4.40 Tail; end at 4.90.

**Sounds:** `fin_start`, `fin_rap_ready`, `fin_rap_dash`, `fin_rap_flick`, `fin_step`, `fin_rap_glint`, `fin_rap_hole`, `fin_rap_sheathe`, `fin_rap_click`, `fin_boss_thud`, `fin_count_salute`, `fin_count_land`, `fin_count_bats`.

**What this scene needs from the scene system:** a **snap** zoom (a cut); hero afterimages in a pose different from the hero's current one; a weapon slide into the sheath (negative woff, then hidden); a hero facing flip mid-scene; forcing a boss back to its **live idle** (not frozen) and then freezing it on cue; a **growing pierce hole** with a rim and background showing through; the golem's core glow switched off; a rotation of a whole stiff sprite about either foot; the Count's rapier angle override; `pops` text.

---

## 6. TRIDENT: "Stormcaller" (the flying launched stab)

**The image:** The hero flies through the air like a thrown harpoon, body stretched flat behind the trident. A spiral of water and a jagged thread of lightning trail behind, and the three tines are a hand's width from the boss's core.

**Length:** humans and golem 3.40 s; the Count 4.90 s.
**Mark:** d = 200 (a long flight).
**Target ("the head or core"):** STERNUM on people, CORE on the golem, and on the Count **his three gold BUTTONS**, one tine on each (three tines, three buttons).
**The trident** is assumed to be a long shaft like the spear (about 100 from grip to tines), with three tines 12 long spread ±6 from the centre line. Use its real drawing when it exists.

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark. **Javelin hold**: main hand above the shoulder at (2, -46), ang -.25, woff -20 (shaft running back past the head). The off hand points at the target at (20, -40). lean -.08, legs `stance`. | stagger look | zoom → 1.10 | bars in | `fin_start` |
| 0.25 | **Bubble** (0.45, to 0.70) | Sinks into legs `crouch` (sq 1, .9) as the bubble squeezes. | still | hold. **Eye:** the bubble, then the tines. | The skill's **shield bubble** forms around the hero: a circle at (0, -30), r 0 → 36 over 0.20, fill `#4ad0ff` alpha .18, rim alpha .7, white highlight arc. Water motes spiral up inside it. From 0.55 it squeezes to an ellipse (rx 40, ry 30). Three tiny lightning ticks on the tines (6-unit white zigzags) at 0.40, 0.50 and 0.60. The sky flickers once at 0.50 (`flash` .06). | `fin_tri_bubble` (water swell), `fin_tri_crackle` |
| 0.70 | **Burst and launch** (0.06) | Leaves the ground. | | | The bubble bursts **as a wave behind the hero**: a backward water `crescent` (R 50, `#4ad0ff`, from 2.2 to 4.0), `spark` blue x24 thrown backward and `ring` 70 blue. | `fin_tri_launch` (splash and whoosh) |
| 0.70 | **Flight** (0.30, to 1.00) | The path runs from the mark to (target - 110 along the final direction), a shallow arc with its apex 50 above the straight line at the middle. The body is **flat**: lean +1.2 (head leading), legs `stretch`, both hands at the shaft's end. The weapon follows the **flight tangent** (world angle -.35 rising to +.30 at impact; in drawP's frame, ang = world - lean). | still | Follows the hero, zoom 1.10 → 1.20. **Eye:** the tines. | **Water spiral**: two sine trails of blue dots wound round the path (amplitude 10, 3 turns, fading over 0.4). **Lightning thread**: a 5-segment zigzag `streak` along the path (white w 2 with a blue glow, t .25). 3 hero afterimages (alpha .40/.25/.12). | |
| 1.00 | **Strike** (0.06) | Tines in. The hero is at the end of the shaft, 110 out. | `impact` big blue on the centre tine and two small white ones on the side tines (±6 across the shaft). | `shake` 16, `flash` .25, `hst` .16 | `ring` 90 blue and `ring` 50 white. **Lightning finds the trident**: a 6-segment zigzag from the top of the screen down to the trident's butt (white core w 6 with a blue glow, t .35), with a `pillar` at the strike (w 24, h 300, blue, alpha .7). | `fin_tri_strike`, `fin_tri_thunder` (crack) |
| 1.06 | **Hang** (0.34, to 1.40) | Hangs on the shaft, feet off the ground. lean .5, legs `tuck`, both hands on the shaft. | **Electrified**: the sprite flashes between white and normal at 15 Hz (`hf` toggling) for 0.34, and jolts ±1.5 x on each flash. | hold | Cheap sparks run along the shaft, two blue sparks every 0.05 s. | `fin_tri_buzz` (crackle loop, once) |
| 1.40 | **Pull and flip** (0.45, to 1.85) | Yanks the trident free and pushes off backward in a **backflip** (flip 0 → -2π over 0.35). It lands at d = 100 at 1.85. During the flip the trident twirls once (weapon ang +2π over 0.30). | Three small water jets spurt from the three tine holes (`spark` blue x5 each, pointing away from the hero). | Ease back to the midpoint. | | `fin_tri_pull` |
| 1.85 | **Land and plant** (0.25, to 2.10) | Lands (legs `crouch` → `stand`) and plants the trident butt-down beside the body, upright (ang -1.57, hand at (12, -42), the butt on the ground). Stands tall facing the boss. | still | | A water splash `ring` at the feet (ellipse r 40 at G) and droplets x10 | `fin_tri_land` |
| 2.10 | **Downpour** (0.55, to 2.65) | still, holding the trident | A **local rain** falls on the boss: 30 short streak lines (`#a8dcff`, alpha .5, falling at 900 u/s) over a span of 60·sc, from the top of the frame. The sprite dims (darkened 30%). **People:** sink to the knees (sy .85, y + 4), then fall forward (rotate +1.3 about the front foot) from 2.40 to 2.65, with a splash `ring` where they land. **Golem:** steam hisses from the core (grey puffs x10 rising), the core goes dark (a grey disc), three cyan cracks grow out from it and dim, and it crumbles straight down (cut into 5 chunks). Release at 2.45. | | | `fin_tri_rain`, `fin_boss_fall` |
| 2.65 | **Hold and tail** (0.75, to 3.40) | Stands with the planted trident. The rain stops at 2.80. | gone | out from 3.10 | puddle ripples (2 ellipse rings) | |

**END:** The hero is at d = 100, facing the boss's spot. The trident returns to the hand in idle.

**The Count's version (4.90 s): "three bolts".**
- 0.00 Set. He hovers higher, at B.y = G - 50.
- 0.25 Bubble.
- 0.70 The bubble bursts **downward into a waterspout**: a blue `pillar` (w 30) grows under the hero 0 → 130 over 0.40 and lifts the hero, crouched on its top, to his height (dy -90). Sound `fin_tri_spout`.
- 1.10 The flying stab, **horizontal**, 0.22 s.
- 1.32 The three tines hit his three gold BUTTONS.
- 1.32, 1.50, 1.68 **Three bolts**, one after another, each bigger (`flash` .30/.35/.45, `shake` 12/14/18). On each bolt he flashes as a **black silhouette** for 2 frames against the white flash. The hall lights up.
- 1.85 The hero pulls free and backflips off; the spout collapses into spray.
- 2.25 The hero lands and plants the trident.
- 2.30 Rain over **the whole hall** (screen-wide lines, to 3.60). He sinks to the floor and his boots touch the floor for the first time (2.80). Then the rain **washes him away**: he fades from full to nothing over 0.8 s while dark red drips run down from him (`spark` `#7a1030` falling, 2 every 0.05 s) and a few bats shake loose and flee (6). Release at 3.10.
- 3.60 The rain stops.
- 4.30 Tail; end at 4.90.

**Sounds:** `fin_start`, `fin_tri_bubble`, `fin_tri_crackle`, `fin_tri_launch`, `fin_tri_spout`, `fin_tri_strike`, `fin_tri_thunder`, `fin_tri_buzz`, `fin_tri_pull`, `fin_tri_land`, `fin_tri_rain`, `fin_boss_fall`, `fin_count_land`, `fin_count_bats`.

**What this scene needs from the scene system:** a hero on a scripted **path** (an arc with a tangent-aligned weapon, and the body angle split between lean and weapon); a **zigzag lightning streak** (a new cheap effect: a few segments, a white core and a coloured glow); a water spiral trail; the bubble circle; local and full-screen rain lines; a white/normal flicker on the boss; **black silhouette** frames for the Count; the golem's core glow off; a pillar under the hero as a moving platform.

---

## 7. BARE FISTS: "Last Round" (both daggers already thrown)

**The image:** The hero is at the top of a jumping uppercut, fist straight up at the sky, body stretched. The boss is a spinning speck going off the top of the frame, and the two lost daggers glint as they come spinning back down.

**Length:** humans and golem 3.30 s; the Count 4.90 s.
**Marks:** humans d = 30, golem d = 40, Count d = 30.
**Targets:** for punches, the hit height is clamped to what a 60-tall hero can reach (hero-local -24 to -50). That means the face on small minis and the belly on the warlord and champion. On the Count: his ribs, then his chin. The weapon is not drawn; these are the existing fist pose and the big fist circle.

| t (s) | beat | hero | boss | camera | effects | sound |
|---|---|---|---|---|---|---|
| 0.00 | Set | glide to mark. **Boxing guard**: main fist (12, -44), off fist (8, -40), lean +.08, legs `stance`. Bouncing on the toes: dy = -1.5·\|sin(T·10)\|. | stagger look | zoom → 1.18 | bars in | `fin_start` |
| 0.25 | **Jab** (off hand, 0.15) | Off fist → (26, -42) in 0.04, back in 0.08. | Small `impact` `#f4f0ff` at the hit point; the boss jolts 2 back; `hf` .04. | `shake` 2 | | `fin_fist_jab` |
| 0.40 | **Jab** (main, 0.15) | Main fist → (27, -41), the same timing. | same | `shake` 2 | | `fin_fist_jab` |
| 0.55 | **Body hook** (0.18) | Dips: legs `crouch` at .5, dy +4, lean +.25. The main fist hooks into the belly on a curve: (6, -30) → (16, -22) → (24, -26). | **Folds over the fist**: rotate +.20 forward, sy .94, slides back 4, `hf` .06. | `shake` 6, `hst` .06 | `impact` big `#ffd9a0` (s 1.2) | `fin_fist_body` |
| 0.73 | **Load** (0.27, to 1.00) | Sinks low: legs `crouch` full, sq (1.04, .88). Main fist cocked back at the hip at (-4, -22), off fist guarding the chin at (8, -44), lean -.05. **Still.** | Hangs folded, still. | Zoom 1.18 → 1.22. **Eye:** the fist. | Fist glow (halo `#ffd9a0` 4 → 14). Two little dust arcs swirl at the feet. | `fin_fist_load` (rumbling creak) |
| 1.00 | **Uppercut** (0.10, to 1.10) | Main fist drives from the hip straight up to (14, -74), arm fully extended. The hero **leaps with it**: dy 0 → -36 over 0.12, sq (.94, 1.12), lean -.12, back leg kicked (legs `stretch`). | **Contact at 1.03.** **People** are launched straight up: they rise 260 over 0.50 (eOut), spinning (rotate 0 → -4.0), and leave the top of the frame by 1.40. | `shake` 14, `flash` .2, `hst` .10. At 1.10 the camera tilts up 30 to follow, then comes back down by 1.50. | A rising `crescent` behind the fist (at the shoulder, R 40, from .9 to -1.6, `#ffd9a0`). `impact` big at contact with the star pointing up (angle -π/2). | `fin_fist_upper` |
| 1.10 | **Apex** (0.30, to 1.40) | **The freeze-frame**: hangs at the top of the hop, fist up (a 2-unit float), then drops to land at 1.40 in a crouch. | off the top | | The **daggers come home**. If they are stuck in the boss (`o.stuck` or `B.stuck`), they pop out of it at 1.15 as two glints and spin down toward the hero. If they lie on the ground, they rise spinning from where they lie and arc to the hero (0.50 s). Either way they arrive from **behind** the hero. | `fin_fist_glint` |
| 1.40 | **Catch** (0.45, to 1.85) | Turns his back on the boss at 1.45 (facing flips: the daggers come from that side). Raises both hands: main at (8, -52), off at (-2, -50). **Catches** the daggers at 1.62 (main) and 1.70 (off). From then on the daggers are drawn again (as in-hand count 1, then 2). | | | A white `star4` glint at each hand on each catch | `fin_fist_catch` x2 (metal slap) |
| 1.85 | **Crash** (0.10) | **Doesn't flinch.** | **People** fall back into frame and crash at their own x, which is now **behind** the hero: they lie flat (rotate -1.57, sy .9), then ghost-fade over 0.35. Release at 1.95. | `shake` 14 | `blast(bx, 60, '#c9a46b', G, 1)` (dust colour, no cracks); `debris` dirt x16 | `fin_boss_crash` |
| 1.95 | **Flourish** (0.55, to 2.50) | Twirls both daggers (weapon ang +2π over 0.30), then crosses them in front of the chest (the `cross` look, ang -1.2) and holds. | gone | Ease to the hero, zoom 1.22. | | `fin_dag_spin` |
| 2.50 | **Tail** (0.80, to 3.30) | holds the cross, then the normal idle | | out from 3.00 | | |

**Golem changes** (same times). The two jabs hit its **knees** (stone chips: `debris` rock x3 each). Its knees buckle at 0.50 (sy .86, lean +.15), which brings the CORE down to the hero's reach. The body hook lands **on the core**: cyan and gold `impact`, and the core flickers. The **uppercut doesn't lift it**: cracks run from the core up to the head (three cyan lines growing over 0.15), and the **head is cut off and flies up spinning** (the same flight as people above, as a cut piece). The rest crumbles down into rubble at 1.10 to 1.40 (4 chunks, `debris` rock x24, `shake` 12). The daggers pop out of the rubble. The **head** crashes behind the hero at 1.85 and shatters (`debris` rock x14).

**END:** The hero holds both daggers again (in-hand count 2, fists mode off). The dropped dagger pickups are gone. The hero faces away from the boss's spot.

**The Count's version (4.90 s): "the palm catch".**
- 0.00 Set. He sags to B.y = G - 22 (exhausted), so his ribs are in reach.
- 0.25 and 0.40 Jabs to the ribs.
- 0.55 The body hook. He folds (rotate +.15).
- 0.80 **He laughs**: a floating "Ha!" (`pops`, white). Then he **thrusts his rapier** at the hero's face (his `strike` look, 0.10).
- 0.95 **The palm catch**: the hero claps both palms on the blade (main hand (30, -42), off hand (30, -36), lean -.10, legs `stance`). The point stops a hand's width from the hero's nose. **Hold 0.35**: total stillness, with a `star4` glint where the palms meet. Sound `fin_fist_clap`.
- 1.30 **The twist**: both hands turn (the rapier angle spins in his grip, his arm pulled over). His rapier tears out of his hand, flies up spinning, and turns to **red mist** at the top of its spin (`spark` `#ff2d55` x14): it was always part of him.
- 1.55 Load (0.25).
- 1.80 **Uppercut to the CHIN**: he spins up and off the top of the frame (`flash` .3).
- 2.30 It's not a body that comes down but **16 bats**, fluttering down and scattering. The daggers drop out of the swarm (they were stuck in him), or fly back from the floor.
- 2.60 and 2.70 The hero catches them (facing him, not turned away: the hero watches the Count go).
- 2.90 A last bat dissolves into red dust in front of the hero's face. Release at 2.90.
- 3.10 Flourish; 4.30 tail; end at 4.90.

**Sounds:** `fin_start`, `fin_fist_jab`, `fin_fist_body`, `fin_fist_load`, `fin_fist_upper`, `fin_fist_glint`, `fin_fist_catch`, `fin_boss_crash`, `fin_dag_spin`, `fin_fist_clap`, `fin_count_laugh` (a short breathy chuckle, not a voice line), `fin_count_bats`.

**What this scene needs from the scene system:** separate **main and off-hand targets** for punches (the off hand must leave the shield/guard position); daggers as props flying on arcs into the hands; switching the hero's drawn dagger count mid-scene and the END state giving the daggers back (P.dg = 2, fists mode off, ground pickups removed); a boss launched off-screen and falling back in; the golem's head as a cut piece that flies; the Count's rapier angle forced and the rapier drawn as a separate prop when it is torn free; `pops` text.

---

## 8. What all seven finishers need from the scene system (summary)

1. **Hero pose override**, everything optional and eased between keys:
   - body: dx/dy (world, no physics, can be in the air), lean, sq (sx, sy), flip (whole-body turn about (0, -30)), facing (can flip mid-scene), visible on/off;
   - legs: one of the presets in section 0;
   - weapon: main-hand target, off-hand target (independent of shield and guard), ang (in the body frame), woff (negative slides into a sheath), a weapon-only spin (ang + n·2π), weapon hidden, the charge-glow colour, an off-hand dagger drawn at the off hand, and a drawn dagger count.
2. **Hero afterimages:** stamp a frozen copy of the hero in any pose (not only its current one), with a tint colour and fade time, up to about 12 alive. Afterimages of the **weapon alone** too (spear fan).
3. **Body points:** `point(o, name)` gives the world position of HEART, STERNUM, THROAT, HEAD, CORE, JEWEL, BUTTONS, knees, shoulders, weapon hand, staff orb, shield and the golem joints, with scale and facing applied (table in section 0). Also `aimAt(point)` gives ang from the hero's shoulder.
4. **Boss transform:** translate, rotate about a named pivot (centre, front foot, back foot, a bottom corner), squash, alpha and darken, hit flash, flicker, jolt, and flight paths (rise with eOut, hang, fall with ease-in).
5. **Boss state on demand:**
   - minis: stagger look, **live idle**, frozen (no sway or breath);
   - Count: stagger **without the ✦ text**, `wind`, `cast`, `strike`, `sm1` crouch squash, `tp` shimmer, a rapier angle override, the leg sway frozen, the hover height (down to boots on the floor at B.y = G - 30), and black silhouette frames.
6. **Cutting and piercing the real picture:**
   - cuts along a line (vertical split, the golem's shoulder joints, head off, n chunks), with pieces that fall, rotate and bounce;
   - pierce holes at a point with a radius that can grow, a crimson or coloured rim, and the background showing through;
   - a hole hidden under a weapon that passes through, with the far part of the weapon drawn beyond the body;
   - **clip below the ground line** (sunk in a crater);
   - the golem's core glow switched off (a grey disc).
7. **Props that ride the boss** (stuck arrows, jab stars, slash marks, link lines, reticles) and **free props** (falling shield, the golem's core ball, the Count's empty cape polygon, his rapier tearing free, daggers flying home, arrows ricocheting).
8. **Effects:** all the existing ones (`streak`, `impact`, `ring`, `spark`, `debris`, `blast`, `pillar`, `halo`, `crescent`, `thrustFx`, `star4`, `cracks`, `pops`, `shake`, `flash`), plus a few cheap new ones:
   - a zigzag lightning streak;
   - a water spiral trail;
   - rain lines (local or full screen);
   - the trident's bubble circle;
   - the harmless `wave` crest used as a shockwave;
   - a **bat burst** (n `dBat` with their own velocities and fade) for the Count.
9. **Camera:** a focus point, eased zoom **and snap cuts**, vertical pan, shake, flash. Hit-stop holds the pose inside the given timeline and never stretches the scene clock.
10. **Timing and safety:**
    - every scene ends by itself, between 2.5 and 4 s for minis and the golem, and at most 5 s for the Count;
    - Enter or `noScene()` jumps to the END state: boss dead, hero at the end mark in idle, daggers returned for fists, props cleared;
    - hostile shots and zones are cleared at the start;
    - the normal death runs once at the release beat (no double ghost, no double shake);
    - if the hero's side lacks room, the whole scene is mirrored.
11. **Sound:** one `sfx('fin_…')` per event as listed in each scene. Nothing is called every frame; the jab and stab cues are once per jab or stab.

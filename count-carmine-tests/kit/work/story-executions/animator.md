# Mini boss executions: the animator's storyboards

Six scenes, one per mini boss, that play when the hero's health reaches 0 while that boss is alive, before the "Defeated" panel.
Each runs 3.7 to 4.4 s. Each closes the gap with the boss's own move, kills with the boss's own move, and ends on one held picture.
The brutality comes from weight (anticipation, then a hard stop with hit-stop and shake), from the long hold of dread before the
blow, and from red streaks and droplets. No wounds are drawn on the body and no part of the hero ever comes off.

Read from base.html 1.4.1: MB, MV, MSK, ES, SC, human, eweap, miniExtra, dGolem, dWraith, drawE, drawP, swingPose,
blast, drawZone, drawShot, streak, impact, ring, spark, debris, pillar, halo, crescent, ghosts, cracks, TH.

---

## 0. Conventions (shared by all six scenes)

**Time.** `t` is in seconds from the scene's start (the frame the hero's health reached 0). Easing words:
`ease` = smoothstep (the game's `ease`), `out` = fast start and soft landing (`eOut`), `in` = slow start that speeds up (t squared), `lin` = linear.

**Space.** Ground `G` = 370. `hx` = the hero's x at t = 0, clamped to [90, WW-90]. `bx` = the boss's x.
`d` = +1 when the hero stands to the right of the boss, -1 when to the left. **u** is a distance along `d` (+u = from the boss
towards the hero and beyond), **h** is a height above the ground. "Chest" = the hero's point 33 above the feet, "hips" = 23 above.

**Room rule.** A scene that throws or knocks the hero back needs room on the far side. If `hx + d*(needed room)` leaves
[30, WW-30], flip the layout: the boss's start x is mirrored to the other side of the hero, and `d` changes sign.

**Gap rule.** Each scene gives a "start gap" range. If the boss is outside it at t = 0, the boss is moved to the nearest
end of the range while the black bars slide in (0 to 0.2 s), hidden under the hit-stop and the flash of the killing blow.

**Hero pose fields** (what the scene system's pose override must accept; these are drawP's own variables where it has one):

| field | meaning |
|---|---|
| `x, y` | the feet point in the world (y = G when standing) |
| `f` | facing (+1 right, -1 left) |
| `rot` | body rotation in radians about `pivot`. **+ pitches towards the facing (face down), - falls back (on the back)** |
| `pivot` | `feet` (default), `knees` (h 10), `hips` (h 23), `chest` (h 33) |
| `sx, sy` | squash and stretch of the whole body (1 = none) |
| `tf, kf, tb, kb` | front and back thigh and knee, as in drawP (thigh - = swung forward, knee + = bends the normal way) |
| `ab` | back arm, as in drawP (0 = hangs straight down, -2.3 = raised forward and up, + = swung back) |
| `ang, off` | weapon arm, as drawP's `ang`/`off` (-0.3 = rest, -1.5 = straight up, 1.3 = pointing at the floor ahead). With no weapon, the empty hand goes where the grip would be |
| `lean` | extra upper-body lean (+ forward) |
| `hd` | head tilt (+ chin to chest, - head thrown back) |
| `pal` | pallor 0..1 (skin towards `#d8d4dc`, lips and cheeks lose colour) |
| `eyes` | `open`, `shut` (the blink line, held), `glow:<colour>` (two small glowing dots, no pupils) |
| `wpn` | 1 = weapon in hand, 0 = empty hand (the weapon is then a prop, see below) |
| `limp` | 1 = limbs not given above hang towards world-down with a small lag (spring 18/s, damping 0.7) |

Blink off and the hurt flicker off for the whole scene. The cape and the plume keep their own motion (they trail on their own).

**Named hero poses** (starting values; tune on film):

- **SAG** (dazed, standing): `tf -.2 kf .35 tb .25 kb .3`, `lean -.12`, `hd -.15`, `ab .4`, `ang .9` (blade drooping, tip near the floor).
- **KNEEL** (on one knee): `tf -1.35 kf 1.45 tb .25 kb 1.7`, `lean .25`, `hd .35`, `ab .15`, `ang 1.2` (blade tip resting on the floor ahead). drawP's own hip drop (about 8) lowers the body; no extra y.
- **HANG** (lifted, limp): `tf .05 kf .15 tb .12 kb .25`, `lean .1`, `hd .45`, `ab 0`, `ang 1.5`, `limp 1`.
- **SPRAWL** (on the back): `rot -π/2` about `hips`, `y` so the hips rest at h 5 (dy +18), `tf -.3 kf .5 tb .05 kb .15` (one knee half up), `ab -2.6` (arm flung back past the head, along the floor), `ang 2.2`, `hd -.2`.
- **PRONE** (face down): `rot +π/2` about `hips`, hips at h 5, `tf 0 kf .1 tb .1 kb .2`, `ab -2.9` (arm stretched out past the head), `ang 1.9`, `hd .2`.
- **CURL** (balled up): `tf -1.4 kf 2.2 tb -1.2 kb 2.2`, `ab -1`, `ang 1.0` (hands at the chest), `hd .5`, `lean .3`.
- **SPLAY** (spread in the air): `tf -.35 kf .2 tb .35 kb .2`, `ab -1.9`, `ang -1.4`, `hd -.3`.

**Props** (cheap scene-drawn things, listed again at the end): the dropped weapon (`weapon2` at a point and an angle; it can
fly with gravity and spin, and stick in the floor at an angle), a knife stuck in the floor, boulders, bone ribs, rune diamonds,
a soul wisp, floor stains.

**Droplets.** "N droplets" = N `fx` particles `{c:'#d0102a' or '#a00c22' at random, s 2.5-4, rd 1, no gl, gravity on, l .5-.8}`.
They stop at G and leave a stain (a flat dark-red ellipse 3-6 wide, `#5a0812`, alpha .6) that stays until the scene ends.
"Spray" gives the direction and spread; speeds 120-260.

**Boss control.** The boss is drawn by drawE in the state the scene sets: `idle` (breathing), walking (x moving), `wind`
(weapon raised; `tel:'r'` = the big overhead wind-up, weapon at -2.6 behind the head), `af` (the swing, with eSwing's
crescent; **the scene forces the direction**: `dn` = downward cut from -1.3 to 0.9, `up` = rising cut), `rec`, `stagger`, `roar`
(rings in his colour), golem `roll`, `inv` (hidden). The telegraph marks ("!", "!!", the pulsing outline, the cracks and rune
rings under him) are **off** unless a beat says "outline on".

Boss hand points (local, before facing; multiply by the boss's `sc`): rest (8, -24-tall), wind (5, -31-tall), big wind (2, -39-tall),
swing (12, -25-tall); `tall` = 4 for the wide bosses (warlord, champion). Heights: Gorrak ~116 to the horn tips (sc 1.75),
Velisca ~88 to the hat tip (1.25), the Golem ~109 (2.1), Mortis ~68 (1.3), Sable ~70 (1.2), the Champion ~100 to the plume (1.6).
The hero is ~60.

**Camera.** `zoom` 1.0 to 1.3 at most, always eased over at least 0.25 s, with a named centre point. `shake` in the game's own
units (8 = a stomp, 14 = a smash, 20 = a boss falling). `hst` = hit-stop seconds. `flash` = the game's white flash (0..0.5).

**Sound names** start with `ex_` and the boss's short key (`war`, `arc`, `gol`, `nec`, `due`, `cha`). Each is called once per event.

**Opening beat, all scenes (0.00 to about 0.30).** The killing blow already landed: `hst .1`, black bars slide in over 0.2 s,
the fight freezes (eshots and zones cleared as miniDown does, minions fade to 50% and freeze). If the hero is in the air, they
drop to the ground with gravity (at most 0.3 s, `limp 1`) before the first pose; each scene names its first pose.

---

## 1. Gorrak the Warlord: "The Chain"

Crater (volcano theme), colour `#ff8a3a`, horned helm, war banner, axe, chain hook.

**The single memorable image:** the hero hanging upside down at the top of the chain's arc, high above Gorrak's horns,
cape streaming, an orange smear of the swing trailing behind, the instant before the second slam.

**Start gap:** 60 to 400. **Room:** 70 behind Gorrak, 70 beyond the hero. **Length:** 4.4 s.

### Beats

**0.00 Blow lands.** Hero: if standing, rocks back into SAG (0.00-0.20, `out`), weapon in hand. Gorrak: `rec`, facing `d`.
Camera: zoom 1.0. Effects: the game's normal hit. Sound: (the killing hit's own sound).

**0.20 Anticipation: the hook.** Gorrak `wind` (`tel:'w'`, weapon arm back), 0.2 s; he leans back (drawn by `wind`).
Eye: Gorrak. Sound `ex_war_hook_wind` (chain rattling up).

**0.40 Hook thrown.** The hook (MSK `hook` drawing: dashed grey chain from his hand, hook head with its orange halo) flies along
the ground at chest height (h 30) at 900/s; flight time = gap/900 (0.07-0.45 s). Gorrak `af .15`, `up`. Sound `ex_war_hook_throw`.

**hook arrives (0.47 to 0.85) Catch.** The hook bites the hero at the chest: `impact` small, orange, at the chest; hero snaps
from SAG to SPRAWL in 0.12 s (`out`, rot about `hips`, falling back away from Gorrak) and **drops the weapon** (`wpn 0`;
the weapon prop spins up 40 and lands 30 beyond, `ex_war_drop`). `shake 6`. Sound `ex_war_hook_bite` (a heavy clank).

**catch + 0.12 Reel.** The chain goes taut (solid line, not dashed). The hero is dragged on the back towards Gorrak at
700/s, `ease`, to u = +48 from Gorrak (chest at h 6). Dust: `debris` in the dirt colour, 1 per 0.04 s at the hero's hips.
The trailing arm `ab -2.6` bounces (±0.15 at 12 Hz). Gorrak steps back 10 (pulling). Must end by **0.95**.
Sound `ex_war_drag` (a scrape, the length of the drag).

**0.95 Lift (anticipation of the swing).** Gorrak `wind`, `tel:'r'` (big wind: arm and axe high behind his head), outline **on**
(orange-red rim of the heavy move). The chain hand (his weapon hand) rises to (3.5, -75) in world units above his feet.
Hero, hooked at the chest, is yanked up into HANG with a jerk (chest from h 6 to h 55 at u +40 in 0.12 s, `out`), then
hangs and sways 0.08 s. `limp 1`. Camera: zoom 1.0 to 1.2 (0.95-1.25), centre between Gorrak's head and the hero.
Sound `ex_war_heave` (a grunt and the chain snapping taut).

**1.15 Over the top.** The hero's chest travels on an arc over Gorrak's head, keyframes (u, h):
(+40, 55) at 1.15, (+30, 120) at 1.22, (0, 150) at 1.30, (-35, 115) at 1.38, (-55, 8) at 1.45. Body axis along the swing, head
towards the hub (Gorrak's hand), feet outward: world body angle = arc tangent; at (0,150) `rot = π` (upside down). `limp 1`,
arms and legs stream outwards (`ab -2.4`, `ang -2.0`, legs straight). **This is the memorable frame (1.28-1.32): hold the
speed down there (the arc's timing is slow at the top, fast down the far side).** Effects: an orange `crescent` trail
(radius 95 about the hand, alpha .6, the last 1.2 rad of the arc), 3 `fx` embers from the cape. Gorrak `af .2` (`dn`) at 1.30.
Sound `ex_war_whoosh`.

**1.45 Slam one (behind him).** Chest at (-55, 8): hero lands flat in SPRAWL (behind Gorrak). `hst .1`, `shake 18`,
`blast(x, 70, '#ff8a3a')`, `debris` dirt 16, `cracks` big, 6 droplets, spray up. Squash: hero `sy .8` for 0.06 s then
back to 1 over 0.1. Sound `ex_war_slam` (a deep body-on-stone thud plus the blast).

**1.47 to 1.62 Bounce.** The hero bounces: chest up to h 20 and back down (`out` up, `in` down). Limbs flop (`limp 1`).

**1.62 to 2.05 The second swing (back over the top).** Gorrak stays in big wind. Arc mirrored: (-55, 8) at 1.62,
(-35, 115) at 1.75, (0, 150) at 1.85, (+35, 115) at 1.95, (+55, 8) at 2.05. Same body rules. Crescent trail as before.
Sound `ex_war_whoosh`.

**2.05 Slam two (in front of him).** Harder than one: `hst .14`, `shake 22`, `flash .2`, `blast(x, 90, '#ff8a3a')`, `cracks` big,
`debris` 20, 10 droplets spray up and towards +u. Hero lands in SPRAWL at u +55, `sy .75` squash for 0.08 s.
Gorrak `af .2` `dn` at 2.03. The chain falls slack (dashed again, drawn sagging to the floor) and the hook drops off the hero.
Sound `ex_war_slam` (once more, pitched lower).

**2.05 to 2.35 Settle.** The hero does not move after the bounce (chest h 10 at 2.15, h 0 at 2.30). Stillness.
Camera holds at 1.2, centre moves to the hero.

**2.35 Step in.** Gorrak walks forward 22 (2.35-2.55, his own walk), stopping with the hero's chest at u +40 from him.
Shake 6 on the foot plant at 2.55. Sound `ex_war_step`.

**2.55 Anticipation: the axe.** Gorrak big wind (`tel:'r'`, outline **on**), the axe high behind his head, glint running to the edge
(eweap draws it in a wind). He trembles (drawE's own wind tremble). Light gathers at the axe head: `halo` orange from r 6 to 22.
Camera: zoom 1.2 to 1.28 (2.55-2.95), centre on the axe head's path. Eye: the axe. **0.4 s of dread.**
Sound `ex_war_axe_raise` (a slow breath and a creak of leather).

**2.95 Chop.** Gorrak `af .15`, `dn` (forced downward cut). A red streak along the blade's path (`streak` from the axe head's raised
point to the hero's chest, `#ff3b3b`, w 9, t .25). **Contact at 3.00**: `hst .12`, `flash .25`, `impact(chest, '#ff3b3b', big)`,
`shake 18`, 14 droplets spraying up and to both sides. The hero's body jolts (chest up 5 and down in 0.12 s, `rot` shiver ±0.05).
Sound `ex_war_chop` (a heavy wet thud with the axe biting the stone underneath).

**3.00 to 3.40 Hold.** Gorrak stays in the follow-through (af ends, weapon down); nothing moves but the banner and drifting embers.

**3.40 Roar.** Gorrak `roar` (orange rings), `shake 10`, banner whips. Camera eases out 1.28 to 1.1 (3.4-4.2). The hero lies
in SPRAWL in a ring of stains, the weapon prop on the floor beyond. Sound `ex_war_roar`.

**4.40 End.**

**End state (also the skip state):** hero in SPRAWL at u +55 from Gorrak's start, `wpn 0`, weapon prop on the floor 30 beyond,
stains around; Gorrak standing at u +33 from his start in `idle`, facing the hero; cracks under both slam points.

**Sounds:** `ex_war_hook_wind` chain rattling up; `ex_war_hook_throw` chain whipping out; `ex_war_hook_bite` hook clanking home;
`ex_war_drop` a blade clattering on stone; `ex_war_drag` a body scraping over gravel; `ex_war_heave` a grunt and a taut chain;
`ex_war_whoosh` a heavy body whooshing through air; `ex_war_slam` a deep thud and a burst of rock; `ex_war_step` one heavy boot;
`ex_war_axe_raise` a slow breath, leather creak; `ex_war_chop` a heavy axe blow that bites stone; `ex_war_roar` a war cry.

**Needs:** a chain line the scene can draw from Gorrak's hand to any point (taut, or sagging to the floor); keyframed hero path
with the body angle along the arc; forced `dn` swings; outline on/off; the weapon prop.

---

## 2. Archmage Velisca: "The Weight of Stars"

Observatory (arcane theme), colour `#b08aff`, tall hat, white beard, robe, staff with a purple orb, three orbiting rune stones.

**The single memorable image:** the hero hanging in mid-air, balled up inside a ring of eight purple runes that have shrunk tight
around them, while a white-hot ray from the rune above Velisca's head spears down through the ring.

**Start gap:** 120 to 320 (she blinks if farther: her own blink, `spark` + two `blasts` in purple, at 0.15). **Room:** 80 beyond the hero.
**Length:** 3.7 s.

### Beats

**0.00 Blow lands.** Hero drops into KNEEL (0.00-0.30, `out`), weapon in hand, tip on the floor. Velisca `rec`, facing `d`.

**0.30 She casts.** Velisca `wind` with her staff, `tel:'s'`, outline **on** (her purple rune circle under her feet and the column of
light are her casting look). The orb swells and its sparks circle faster (eweap does this in a wind).
Sound `ex_arc_cast` (a rising glassy hum).

**0.40 The well opens.** Under the hero: a ground circle in `#b08aff`, r 85 (drawZone's look, filling over 1.4 s), and motes drawn
inward to its middle as in MV.well. Camera: zoom 1.0 to 1.2 (0.40-0.80), centre midway between Velisca and the hero, raised 40.
Sound `ex_arc_well` (a low suck of air).

**0.55 to 1.15 Lifted.** Hero rises: feet from G to h 80 (`ease`). Pose blends KNEEL to SPLAY over the same 0.6 s; `rot` drifts
0 to -0.4 (tipping back, face to the sky). The weapon slips out at **0.70** (`wpn 0`; the prop falls, spinning once, lands at 1.00
under the hero, `ex_arc_drop`). Eye: the rising body.

**1.15 The runes.** Eight rune diamonds (miniExtra's rune: diamond 6 x 9, purple fill, black outline, white glint, each with a
`halo` r 9) pop in around the hero's chest at r 64, evenly spaced, spinning about the chest at 2.5 rad/s. Each pops in with a
tiny `spark` (4) in purple. Sound `ex_arc_runes` (eight quick chimes, a rising run).

**1.15 to 2.15 Compression.** Ring radius 64 to 20 (`in`), spin speeding up 2.5 to 7 rad/s. Hero blends SPLAY to CURL
(`ease`), `sx .9 sy .85` at the end, `rot` keeps turning slowly: +0.9 rad over the second (a slow tumble). Shake rises from 2 to 8.
At **1.60** and **1.95**: a white `spark` (8) at the chest and a `ring` white r 26. Camera: zoom 1.2 to 1.26.
Sound `ex_arc_crush` (a deep thrum that rises in pitch; a hard pulse at 1.60 and 1.95).

**1.90 Aim.** The ray's aiming line (MSK `ray` before it fires): from the rune above Velisca's head (bx, G-150) to the hero's chest,
dashed purple, moving. **2.15**: it holds still and turns red and pulsing (the ray's lock look). Eye: the line.
Sound `ex_arc_ray_lock` (a bright tone that stops dead).

**2.35 Fire.** The ray fires along the line (MSK `ray` fire look: 28 wide purple and 8 wide white core, `lighter`, 0.25 s), to the floor.
The eight runes burst outward (eight purple `streak`s 30 long from the chest, w 4, t .18). The hero is driven down the ray's line:
chest from h 80 to the floor in 0.08 s, ending ~25 further along +u, flat in PRONE. **Contact at 2.43**: `hst .12`, `flash .3`,
`shake 18`, `blast(x, 80, '#b08aff')`, `cracks` big, 8 droplets spraying low to both sides.
Sound `ex_arc_ray_fire` (a searing crack) then `ex_arc_slam` (a body hitting stone, under the blast).

**2.45 to 2.80 Settle.** The hero bounces once (chest h 10 at 2.55, h 0 at 2.70) and lies still. Purple smoke wisps rise from the body
(`fx` `rgba(60,30,90,.35)`, s 8-12, nog, vy -40, 1 per 0.06 s for 0.6 s) and a few purple embers. The ray fades out by 2.60.

**2.90 She turns away.** Velisca back to `idle`; at **3.10** she turns her back (`f = -d`), the hat tip sways (her own drawing),
the three rune stones keep circling her. Camera eases 1.26 to 1.08 (2.9-3.6), centre slides to the hero.
Sound `ex_arc_turn` (robes and a soft chime).

**3.20 Last rune.** One rune diamond drifts down from where the ring burst (a slow zigzag, 0.4 s) and settles on the hero's back,
its glow fading out by 3.6. Eye: the small light going out.

**3.70 End.**

**End state:** hero in PRONE about 25 beyond their start along +u, `wpn 0`, weapon prop under where they hung; a crack and stains
around; Velisca at her place (or blink spot) in `idle`, facing away from the hero.

**Sounds:** `ex_arc_cast` rising glassy hum; `ex_arc_well` low suck of air; `ex_arc_drop` a blade landing on stone; `ex_arc_runes`
eight quick chimes; `ex_arc_crush` deep rising thrum with two hard pulses; `ex_arc_ray_lock` bright tone that stops dead;
`ex_arc_ray_fire` a searing crack of light; `ex_arc_slam` a body hitting stone; `ex_arc_turn` robes and a soft chime.

**Needs:** rune diamonds on a ring (centre, radius, spin); the ray's aiming and fire visuals callable with a given origin and target;
a "push along a line" path for the hero; squash (`sx, sy`).

---

## 3. The Quarry Golem: "The Cairn"

Quarry theme, core `#5ae8e0` (`#ff8a3a` in his second phase: use whichever he has), stone body, orbiting shards, two round fists.

**The single memorable image:** a cairn of grey boulders where the hero was, with the hero's own sword spinning down out of the sky
and planting itself point-first in the top of the pile, the golem's core light dimming beside it.

**Start gap:** 90 to 220 (farther: he arrives in his `roll`, see 0.00). **Room:** 90 beyond the hero. **Length:** 4.2 s.

### Beats

**0.00 Blow lands.** Hero into KNEEL (0.00-0.30), weapon in hand. If the gap was over 220, the golem was placed at 220 and **rolls**
in (`roll` on, 460/s) to a gap of 120 by 0.40, stopping with `debris` grey 10 and `shake 10`, then stands (`roll` off).
Sound `ex_gol_roll` if he rolls.

**0.30 to 0.90 Two stomps.** The golem walks forward 30 per step (legs move because x moves). Plants at **0.50** and **0.85**: each
`shake 8`, `debris` grey 6 at his feet, the hero's body jolts (chest down 2 and back, 0.08 s). His gap ends at about 70.
Camera: zoom 1.0 to 1.15, centre between them. Sound `ex_gol_step` (twice).

**0.95 Warning.** Under the hero: a ground circle in the core colour, r 42 (MV.pillars' zone look), 0.3 s; the core flares (a scene
`halo` at the core point, r 12 to 30). Eye: the hero's knees, the floor glowing. Sound `ex_gol_rumble` (a grinding rumble).

**1.25 The pillar.** A stone pillar shoots up under the hero (scene-drawn: a column 34 wide, `#a8aeb6` to `#5c626a`, outline
`#14181c`, crack lines in `#3a4046`, height 0 to 70 in 0.08 s), `blast(x, 50, core)`, `debris` grey 12, `shake 12`.
The hero is launched: chest up to h 150 by 1.52 (`out`), `rot` tumbling backward -3π/2 over the whole flight (1.25-1.80),
`limp 1`. The weapon flies out of the hand at **1.30** on its own, higher: up to h 230 by 1.80, spinning 3 turns a second.
Sound `ex_gol_pillar` (stone bursting from stone).

**1.35 Anticipation: the fist.** The golem goes to his smash wind-up (`wind` with MV.smash: the right arm swings up, fist high
in front, about (81, -97) from his feet), outline **on** (the red rim and the ground cracks under him are his heavy-move warning).
The core flare grows (`halo` r 30 to 44). Camera: zoom 1.15 to 1.22.

**1.52 to 1.80 The fall.** The hero falls back down (`in`) towards u +70 from the golem, still tumbling.

**1.78 Smash.** The arm snaps down (the drawing changes from wind to rec in one frame: cover it with a smear, a `streak` from the
raised fist to the hero's chest, core colour, w 12, t .15). **Contact at 1.80** with the chest at h 40: the hero is driven flat
to the floor in 0.05 s and lands in PRONE, `sy .7` squash for 0.1 s then back to 1 over 0.15.
`hst .14`, `flash .2`, `shake 20`, `blast(x, 64, core)`, `debris` grey 16, `cracks` big, 8 droplets spraying low and sideways.
The pillar crumbles at the same time (height 70 to 0 over 0.2 s, `debris` grey 10). Sound `ex_gol_smash`.

**1.80 to 2.20 Hold.** Nothing moves except the orbiting shards and the dust settling. The core stays flared.

**2.20 Stamp.** The golem stamps (`shake 12`, `debris` grey 10 at his feet), the floor jumps. Three boulders shake loose above, at
y = top of the view + 30, at x = hero chest -14, +8, -3 (the MSK `rock` look with its red warning glow and jitter, 0.25 s).
Sound `ex_gol_stamp`.

**2.50, 2.70, 2.90 Boulders.** Each falls (`in`, 0.18 s) onto the hero: the first on the legs, the second on the chest, the third
on top of those two (resting 18 higher), each drawn larger than a thrown boulder (r 18, `rot` random, no glow once falling).
Each landing: `shake 10`, `debris` grey 8, dust; the visible limbs jolt (one 0.06 s twitch at 2.50 and 2.70; **nothing at 2.90**).
By 2.90 the hero is hidden except one hand and a boot (draw the rocks over the hero). Sound `ex_gol_rock` (three times).

**3.10 to 3.30 The sword comes down.** The weapon falls back from its height, spinning, and its spin slows so that it arrives
point-down: it plants in the top of the cairn at **3.30**, standing at 0.12 rad from vertical, quivering (±0.04 rad, 20 Hz, dying
out by 3.6). `halo` white r 14 and a `star4` glint at the pommel. `shake 4`. Sound `ex_gol_sword_plant` (a bright clang that rings).

**3.35 to 4.10 The light goes down.** The golem stands up (`idle`), the core flare shrinks back to normal (`halo` r 44 to 12),
then at **3.80** he turns away (`f = -d`) and takes one slow step. Camera: zoom 1.22 to 1.25 drifting onto the cairn.
Sound `ex_gol_hum` (the core's hum dropping to nothing).

**4.20 End.**

**End state:** the cairn of three boulders over the hero in PRONE at u +70 from the golem's end place, the weapon stuck upright in
its top; cracks; the golem one step away, facing away, in `idle`.

**Sounds:** `ex_gol_roll` a rolling boulder; `ex_gol_step` a stone foot landing; `ex_gol_rumble` grinding stone; `ex_gol_pillar`
stone bursting up; `ex_gol_smash` a huge stone blow on the floor; `ex_gol_stamp` a heavy stamp and falling grit; `ex_gol_rock`
one boulder landing; `ex_gol_sword_plant` a ringing clang; `ex_gol_hum` a hum dying away.

**Needs:** the pillar and the boulders as props (the game's rock and boulder shapes, bigger, drawn over the hero); the weapon prop
that can stick in a pile at an angle; a core-flare halo at the golem's core point; the smear streak to hide the arm snap.

---

## 4. Mortis the Necromancer: "The Dead Answer"

Marsh (grave theme), colour `#7dff9b`, hood, robe, staff with a green orb, two orbiting skulls, skulls, bone walls, wraiths.

**The single memorable image:** the hero's body standing back up after death, hunched and grey, with two green lights where the
eyes were, beside a cage of broken bones, while Mortis lowers his staff behind.

**Start gap:** 150 to 330 (he blinks if farther: green `spark` + `blasts`, at 0.15). **Room:** 40 each side of the hero. **Length:** 4.3 s.

### Beats

**0.00 Blow lands.** Hero into KNEEL (0.00-0.30), weapon in hand. Mortis `rec`, facing `d`.

**0.30 The call.** Mortis `wind` (outline off): his orb swells and its sparks speed up. The two skulls around him spin faster
(their own drawing). Sound `ex_nec_call` (a low whispered chant).

**0.35 The cage.** Two bone walls (MSK `bwall`: warning line, then the stacked bones and the skull cap) at hero x ±40, warning
0.35 to 0.55, risen by 0.65 (`debris` bone `#e8f0e0` 8 each, `shake 6`). Then three pairs of **ribs** curve in from the walls' tops
over the hero (scene-drawn: arcs of bone, width 5, `#ece6d8` with a dark outline), the lowest pair first, each pair taking 0.06 s,
meeting above the hero's head at h 80 by **0.80**. Camera: zoom 1.0 to 1.2 (0.35-0.8), centre on the hero, raised 30.
Sound `ex_nec_bones` (bones clattering up, a snap as the ribs close).

**0.80 Wraiths.** Two wraiths (dWraith drawing, solid, red eyes) fade in inside the cage at hero x ±24, h 40, alpha 0 to 1 in 0.25 s,
with `spark` `#99aadd` 10 each. Sound `ex_nec_wraith` (a cold breath, a moan).

**1.05 They take the arms.** Both wraiths raise their striking hand (their `wind` look) to the hero's wrists. The weapon falls from
the hand (`wpn 0`, the prop drops and lies at the hero's feet, `ex_nec_drop`). The hero is lifted from KNEEL into a held
crucifix pose over 1.05-1.45 (`ease`): feet to h 18, arms up and out (`ab -2.2`, `ang -1.9`), legs dangling (`tf .1 kf .25 tb .15 kb .3`),
`hd .5`. The wraiths rise with them.

**1.45 The pull.** Mortis raises the staff higher (stays in `wind`). From the hero's chest to his orb: three wavy green lines
(polylines of 12 points, sideways offset `sin(T*9 + i)*4`, `lighter`, alpha .5), and green motes flowing along them towards the orb
(`fx` `#7dff9b`, gl, nog, 1 per 0.03 s). Eye: the chest. Sound `ex_nec_soul_pull` (a rising wail, held).

**1.60 to 2.40 The soul.** A soul wisp comes out of the chest: a pale teardrop (12 x 24, `#b8ffc8` alpha .8, `halo` `#7dff9b` r 18,
two dark eye dots), its tail held at the chest while its head is pulled towards the orb, stretching from 10 to 70 long.
The hero fights it: body arches (`lean -.25`, `hd -.4`, head thrown back), `pal` 0 to 1 (`lin`), skin and cape colours lose
saturation. Shake 3 rising to 8. Camera: zoom 1.2 to 1.27, centre between the chest and the orb.

**2.40 Snap.** The tail tears loose: `ring` green r 40 at the chest, `flash .15`, `hst .08`. The hero goes fully limp at once
(`limp 1`, `hd .6`, `lean .15`, `eyes shut`). The wisp flies into the orb (0.15 s); **2.55**: the orb flares (`halo` r 50, `ring` green r 50,
`spark` 14 green). Sound `ex_nec_soul_snap` then `ex_nec_orb_eat` (a hollow gulp, a chime).

**2.60 Let go.** The wraiths fade (alpha 1 to 0 in 0.25 s). The hero drops: feet hit the floor at **2.70** and the knees fold
(KNEEL by 2.80), then the body tips forward to PRONE (2.80-3.00, `in`, about `knees`). `shake 6` when the chest lands.
At 2.70 the cage breaks: each wall and rib falls apart into bone `debris` (10 per wall, 4 per rib). Sound `ex_nec_collapse`.

**3.00 to 3.30 Stillness.** Nothing moves. Mortis lowers the staff (`idle`). The motes fade.

**3.30 The twitch.** The hero's body twitches: `rot` jumps ±0.05 twice (3.30, 3.38). Sound `ex_nec_twitch` (a dry crack).

**3.40 to 3.95 The dead answer.** The body rises like a puppet, in three jerks with holds between them (each jerk 0.08 s, `out`):
3.40 PRONE to KNEEL; 3.60 KNEEL to SAG with the head still hanging (`hd .7`); 3.85 the head lifts (`hd .25`, `lean .2`, hunched).
`pal 1`, `eyes glow:#7dff9b` from 3.85 (two dots with a small `halo`), green wisps curl around the feet (`fx` green nog, slow, 1 per 0.08 s).
The arms stay limp. Camera: zoom 1.27 to 1.3 (3.6-4.2), centre on the hero's head. Sound `ex_nec_rise` (bones creaking, a low choir).

**4.30 End.** (Hold the risen hero; the "Defeated" panel comes up over this.)

**End state:** the hero standing hunched in SAG with `hd .25 lean .2`, `pal 1`, green eyes, `wpn 0`, weapon prop on the floor at the
feet; bone debris around; Mortis in `idle` at his place, facing the hero.

**Sounds:** `ex_nec_call` low whispered chant; `ex_nec_bones` bones clattering up and a snap; `ex_nec_wraith` a cold moan;
`ex_nec_drop` a blade falling in mud; `ex_nec_soul_pull` a rising held wail; `ex_nec_soul_snap` a tearing gasp; `ex_nec_orb_eat`
a hollow gulp and a chime; `ex_nec_collapse` a body falling and bones scattering; `ex_nec_twitch` a dry crack; `ex_nec_rise`
creaking bones and a low choir.

**Needs:** bone walls placed at any x with a short warning; bone rib arcs; wraiths drawn as scene figures with alpha (not live foes);
the green stream lines and the soul wisp; `pal`, desaturation and `eyes glow` on the hero.

---

## 5. Sable the Masked Duelist: "Already Cut"

Bridge (moon theme), colour `#ffffff`, white mask, black and grey clothes, red scarf, rapier, throwing knives, vanishing.

**The single memorable image:** Sable standing back to back with the still-standing hero, rapier lowered, while six thin red lines
hang across the hero's body, glowing, a heartbeat before they burst.

**Start gap:** 60 to 260 (any gap works: he vanishes). **Room:** 60 beyond the hero. **Length:** 3.9 s.

### Beats

**0.00 Blow lands.** `hst .08`. The hero is **not** allowed to fall in this one: into SAG by 0.25 (weapon in hand, tip down),
swaying (lean ±0.05 at 1.5 Hz). Sable `rec`, facing `d`.

**0.25 The feint.** Sable hops back 80 (his feint: `vx` away at 330 for 0.24 s), lands at 0.50 facing the hero, rapier forward.
All ambient sound dips. Sound `ex_due_feint` (a light scuff and a sharp breath).

**0.55 Vanish.** Sable `inv`; white `spark` 14 at his chest, `ring` white r 30. Camera: zoom 1.0 to 1.15, centre on the hero.
Sound `ex_due_vanish` (a whip-crack whoosh).

**0.70 to 1.20 Six cuts, one every 0.1 s.** Each is a white `streak` 120 long through a point on the hero, w 6, t .22, alternating
direction. Angles from horizontal and heights above the hero's feet:
20 deg at h 40; -35 deg at h 28; 70 deg at h 35; -10 deg at h 20; 45 deg at h 45; -60 deg at h 30.
At each: `impact` small white at the point; an afterimage of Sable at the streak's far end (a `ghost` copy, alpha .45, `af .15`,
facing along the streak, fading in 0.25 s); a thin red line stays on the hero (scene-drawn: 26 long, 1.5 wide, `#ff3050`, same angle,
through that point, drawn over the hero). The hero jolts 2 along the cut's direction and back (0.06 s), lean flicks ±0.04,
**but stays standing**. Sound `ex_due_cut` (once per cut: six thin slices).

**1.40 Reappear.** Sable appears behind the hero (x = hero + d*48), **facing away** from them (`f = d`), back to back, in `rec`
(rapier low). White `spark` 10. Sound `ex_due_appear` (a soft tap of heels).

**1.40 to 2.10 The hold.** 0.7 s of stillness. Nothing moves but Sable's scarf and the hero's sway (slowing down). The six red lines
pulse (alpha .6 to 1, a small red `halo` r 6 on each). Camera: slow push, zoom 1.15 to 1.3, centre between the two.
Sound: silence, then `ex_due_heartbeat` once at 1.70.

**2.10 The flick.** Sable flicks the rapier without turning (`af .12`, `up`): 6 droplets fly off its tip in an arc behind him.
Sound `ex_due_flick` (a flick and a tiny ring of steel).

**2.15 The cuts open.** All six red lines flash white for 0.05 s, then each becomes a red `streak` along its own line (w 4, t .3,
`#ff3050`) and sprays 5 droplets out along its normal (30 in all). `hst .1`, `flash .12`, `shake 8`. The weapon slips out of the hand
(`wpn 0`; the prop drops, lands at 2.40, `ex_due_drop`). Sound `ex_due_bloom` (all six slices at once, reversed and heavy).

**2.25 to 2.55 The knees.** The hero drops into KNEEL (`in`), arms hanging (`ab .1`, `ang 1.5`), `hd .5`.

**2.55 to 2.90 The fall.** The hero tips forward to PRONE about `knees` (`in`, accelerating), lands at 2.90: dust (`debris` 6),
`shake 6`. Camera eases 1.3 to 1.2. Sound `ex_due_fall`.

**3.00 The calling card.** Without turning, Sable tosses one knife back over his shoulder (the game's `knife` shot look, spinning
4 turns a second): up to h 120, down to stick in the floor beside the hero's head at **3.35**, standing at 60 deg, a white glint
(`star4` + `halo` r 10). Sound `ex_due_knife_stick` (a thunk and a quiver).

**3.50 Gone.** Sable vanishes (`inv`, white `spark` 14). Only the hero and the knife remain; the camera holds.
Sound `ex_due_vanish`.

**3.90 End.**

**End state:** the hero in PRONE where they stood (head towards the side Sable came from), `wpn 0`, weapon prop beside them,
the six red lines gone, stains around, the knife stuck in the floor by the head; Sable hidden (`inv`).

**Sounds:** `ex_due_feint` a light scuff and breath; `ex_due_vanish` a whip-crack whoosh; `ex_due_cut` one thin fast slice;
`ex_due_appear` a soft tap of heels; `ex_due_heartbeat` one low heartbeat; `ex_due_flick` a flick and a small ring of steel;
`ex_due_bloom` six slices at once, heavy; `ex_due_drop` a blade on wooden planks; `ex_due_fall` a body falling on planks;
`ex_due_knife_stick` a knife thunking into wood.

**Needs:** afterimage copies of the boss at given points and facings (the game's `ghosts`, with a chosen pose); red lines drawn over
the hero that stay; a knife prop that can stick in the floor; the boss hidden and shown on cue.

---

## 6. The Crimson Champion: "The Blood Oath"

Crimson Gate theme, colour `#ff3a4a`, plate armour, helm with a gold plume of flame, crimson cape, sword, a shield while he still
has it (phase 1), whirl, blood brand.

**The single memorable image:** the Champion standing over the hero with his sword high above his head, the blood brand blazing
red on the floor under the hero, a column of crimson light rising behind him.

**Start gap:** 70 to 220. **Room:** 150 beyond the hero (the bash throws them). **Length:** 3.9 s.

### Beats

**0.00 Blow lands.** The hero staggers back into SAG (0.00-0.25), weapon in hand. If the gap is over 150 the Champion walks in
(his own walk) from 0.00 to 0.25.

**0.25 Anticipation: the bash.** Champion `wind` (`tel:'w'`, outline off), shield up (phase 1: his `guard` shield is drawn).
He settles his weight back (0.25 s). Sound `ex_cha_bash_wind` (armour settling, a breath behind the visor).

**0.50 The charge.** He rushes at 480/s (`run`, his rush: dust `fx` behind his heels) until the shield meets the hero (gap 30).
**Contact at about 0.55 to 0.62** (depends on the gap): `impact(big, '#ffffff')` at the hero's chest, `ring` white r 50, `shake 14`, `hst .1`.
Phase 2 and 3 (no shield): the same rush with the sword hand forward (a shoulder charge); the impact is `#ff3a4a`.
Sound `ex_cha_bash` (a shield ringing on armour, a crunch).

**contact to contact + 0.45 Thrown.** The hero flies back along +u: 110 across, up to h 30 and down (`out` up, `in` down),
`rot` 0 to -π/2 (falling onto the back), `limp 1`. The weapon flies out of the hand separately and lands 60 further on (`wpn 0`,
`ex_cha_drop`). Landing (about 1.05): SPRAWL, slides 20 more with `debris` dirt 6, `shake 8`. Sound `ex_cha_land`.
The Champion stops at the contact point, in `rec`.

**1.05 to 1.40 The last struggle.** The hero lifts the head (`hd .3`) and reaches up with the back arm (`ab` from -2.6 to -1.5,
`ease`), trying to rise. Eye: the reaching hand. Sound `ex_cha_gasp` (a weak breath).

**1.15 The brand.** Under the hero: the blood brand blooms (MV.brand's ground circle in `#ff3a4a`, r 64, its turning rune ring and
light pillar; it fills from 1.15 to 2.50). Camera: zoom 1.0 to 1.15 (1.15-1.5), centre between the Champion and the hero.
Sound `ex_cha_brand` (a sizzle and a low drone).

**1.15 to 1.75 He walks to the body.** The Champion walks to stand at the hero's chest (his gap 26, facing the hero), steps landing
at **1.40** and **1.70** (`shake 4` each, `ex_cha_step`). At **1.50** the brand pins the hero: the reaching arm falls back to the floor
(`ab` to -2.6 in 0.15 s, `in`), the head drops back (`hd -.2`), `sy .95`.

**1.80 to 2.45 Anticipation: the execution.** Champion big wind (`tel:'r'`, outline **on**: the red rim), sword high behind his head,
the glint running to the tip, his plume flames lashing. He trembles. Light gathers: `pillar(hero x, G+2, 40, 120, '#ff3a4a', a)` with a
rising from .3 to .6, a `halo` at the sword tip r 6 to 20. Camera: zoom 1.15 to 1.3, centre between the raised sword and the hero's
chest. **0.65 s of dread: the longest wind-up of the six.** Sound `ex_cha_raise` (steel drawn up, a rising drone).

**2.45 Strike.** `af .15`, `dn` (forced downward cut). A red `streak` from the sword tip's raised point down to the hero's chest
(`#ff3a4a`, w 9, t .25). **Contact at 2.50**: `hst .16`, `flash .3`, `impact(chest, '#ff3a4a', big)`, `shake 20`, 16 droplets spraying
up and falling back on both sides. Sound `ex_cha_strike` (a heavy blow through plate onto stone).

**2.50 The brand erupts.** `blast(hero x, 64, '#ff3a4a')` and a tall column: `pillar(hero x, G+2, 90, 300, '#ff3a4a', 1)` fading out over
0.6 s, `ring` red r 90, `cracks` big. The hero's body arches up (chest up 6, `lean -.3`) from 2.50 to 2.65 (`out`) and falls flat
and limp from 2.65 to 2.80 (`in`). Sound `ex_cha_erupt` (a roaring burst of fire).

**2.90 to 3.60 The salute.** The Champion recovers (`rec` to `idle`), then at **3.20** lifts his sword upright before his face (`wind`,
`tel:'w'`, outline off; the raised rest of the wind) and holds it. `ring` red r 40 around him. Where the brand was, a burnt circle
stays on the floor (a dark-red ellipse r 60, `#3a0a10`, alpha .5) under the hero. Embers rise from it (`fx` red, nog, vy -60,
1 per 0.04 s). Camera eases 1.3 to 1.15. Sound `ex_cha_salute` (one heavy bell toll).

**3.90 End.**

**End state:** the hero in SPRAWL 130 beyond their start along +u, `wpn 0`, weapon prop 60 beyond them, a burnt circle and stains
under them; the Champion standing at their chest (gap 26), facing them, sword raised in salute (`wind`, outline off).

**Sounds:** `ex_cha_bash_wind` armour settling and a breath; `ex_cha_bash` a shield ringing on armour; `ex_cha_drop` a blade landing
on stone; `ex_cha_land` a body landing and sliding; `ex_cha_gasp` a weak breath; `ex_cha_brand` a sizzle and a low drone;
`ex_cha_step` a plate-armoured footstep; `ex_cha_raise` steel drawn up and a rising drone; `ex_cha_strike` a heavy blow through
plate onto stone; `ex_cha_erupt` a roaring burst of fire; `ex_cha_salute` one heavy bell toll.

**Needs:** the blood brand's ground circle drawn as a scene visual (not a live zone); a burnt-circle floor decal; forced `dn` swing
and the outline on cue; the knockback path with a slide; a shield-or-no-shield branch read from `o.guard` at t = 0.

---

## What the scenes need from the scene system

1. **Hero pose override** with every field in section 0 (`x, y, f, rot, pivot, sx, sy, tf kf tb kb, ab, ang/off, lean, hd, pal, eyes, wpn, limp`),
   keyframed with the easings named here, blink and hurt flicker off. `pal` also desaturates the tunic and cape a little.
   `eyes: glow` draws two small dots with a halo instead of the eye.
2. **Hero paths:** keyframed (u, h) points with the body angle set along the arc (Gorrak), straight pushes along a line (Velisca),
   ballistic throws with a landing slide (the Champion, the Golem's launch).
3. **Boss control:** position, facing, state (`idle`, walk, `wind` with `tel`, `af`, `rec`, `roar`, golem `roll`), **forced swing
   direction** (`dn`/`up`), `inv`, alpha (for wraiths), and a switch for the telegraph marks (the "!", "!!", the pulsing outline, the cracks
   and runes under him): off by default, on when a beat says "outline on". The "!" text never shows in a scene.
4. **Props**, drawn by the scene: the hero's weapon (falls, spins, lands flat, or sticks at an angle and quivers); a stuck knife;
   boulders (the game's rock shape at r 18) drawn over the hero; a stone pillar column; bone walls (MSK `bwall` at any x) and bone rib
   arcs; rune diamonds on a ring; the soul wisp; a chain line from a hand to a point (taut or sagging); figures such as wraiths that
   are not live foes.
5. **Effects** the game already has, callable at any point: `streak`, `impact`, `ring`, `spark`, `debris`, `blast`, `pillar`, `halo`,
   `crescent`, `cracks`, `ghosts` (afterimages with a chosen pose), MSK `ray`'s aim and fire looks with a given origin and target,
   drawZone's ground-circle look as a visual only, `fx` particles.
6. **Droplets and stains:** droplet particles stop at the floor and leave a small dark-red stain; floor decals (stains, the burnt circle)
   live until the scene ends and stay in the skip state.
7. **Camera:** zoom 1.0 to 1.3 eased to a named centre point; `shake`, `hst`, `flash` as in the game.
8. **Placement:** the gap rule (move the boss to the nearest end of his start range under the bars) and the room rule (mirror the layout
   when a throw would leave the arena).
9. **Freeze and clear at t = 0:** eshots and zones cleared, other foes frozen and faded to 50%.
10. **Skip:** Enter, and `noScene()`, jump straight to each scene's end state (listed under each scene), then the "Defeated" panel.

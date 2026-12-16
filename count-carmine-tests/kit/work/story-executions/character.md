# Mini boss executions: character storyboards

Six scenes. Each one plays when the hero's health reaches 0 while a mini boss is alive, and ends on the "Defeated" panel.
Each runs 3.9 to 4.4 s. Times are counted from the frame where health hits 0, and each total includes the shared fall beat.

| Boss | Verb | The one image | Silhouette |
|---|---|---|---|
| Count Carmine (model, not designed here) | lift, bite, throw, bow | blood streaming from the lifted hero into him | a figure held up by the collar |
| Gorrak the Warlord | DRAG, then CHOP | axe raised against the lava sky, chain taut to the hero face-down at his feet, the hero's hand reaching for a weapon just out of reach | a horned giant over a body pulled flat on a chain |
| Archmage Velisca | SUSPEND, then CONVERGE | the hero hanging limp in mid-air while four red aim-lines from runes in the sky lock onto them | a dangling figure at the centre of a star of lines |
| The Quarry Golem | BURY | two boulders rolling in from both screen edges to crash together over the hero, then a cairn with the hero's boots sticking out | a heap of rocks with two boots |
| Mortis the Necromancer | REAP, then RAISE | the hero's body jerking back to its feet, head lolling, eyes burning green, shambling after him | two figures walking away, one hunched |
| Sable the Duelist | STILLNESS | Sable's back turned under the big moon while five thin red lines light up on the kneeling hero, a heartbeat before they fall | two figures back to back, with silence between them |
| The Crimson Champion | JUDGE, then BURN | the hero kneeling as a black silhouette inside a pillar of crimson light rising from a blood brand | a kneeling statue that never falls |

No scene repeats the Count's grip, bite, throw or bow. Only Velisca lifts the hero, and she does it from a distance. Sable reappearing on the hero's far side echoes the Count's blink, but he never touches the hero and is walking away when they fall. Nobody else throws the hero, and nobody bows.
The overhead blow belongs to Gorrak alone (the Champion's peak is the brand's pillar, and he never raises his blade over his head).
The Archmage lets the hero drop; she does not slam them into the floor. The Golem never touches the hero: stone buries them.
End poses: Gorrak's hero is face-down, Velisca's on their back, the Golem's buried, the Necromancer's standing, the Duelist's face-down after a delayed fall, and the Champion's kneeling and charred.
Each scene uses its island's theme once: volcano embers, arcane runes, quarry dust, grave green, moon snow, crimson embers.

Violence is in the timing, weight, red streaks and droplets. Every killing blow lands behind a blast, a flash, a beam or rocks. The body stays whole. Red droplets stay small and few (6 to 24 per event).

---

## Shared conventions

### Directions
- `s = sign(boss.x - P.x)` is the direction from the hero to the boss. At the start the hero faces the boss: `P.f = s`.
- "Toward the boss" means `+s` and "away" means `-s`.
- Every scripted x is clamped to [40, WW-40]. When a scene's target spot lies past a wall, the scene says what to do (mirror it to the other side of the hero, or shorten).
- **Recompute `s` after the approach beat.** Once the boss has stepped, rolled, dashed or blinked into place (that is, before the next beat starts), set `s = sign(boss.x - P.x)` again and turn the hero to face it. Every later `s`, every end-state x, and phrases such as "feet toward the golem" use this new `s`, with `P.x` meaning the hero's x at that moment.

### Hero pose vocabulary
These are in `drawP`'s own terms, in the hero's local space after `scale(P.f,1)`: +x is the way the hero faces, the feet are at (0,0), and up is -y.
- **Legs:** `tf`/`kf` are the front thigh angle and front knee bend; `tb`/`kb` are the back leg's. A thigh angle is measured from straight down, and a negative value swings it forward. A positive knee value folds the shin back. `drawP` already lowers the hips (hipY) from the more extended leg.
- **Weapon:** `ang` is the weapon angle (0 points level forward, -1.57 straight up, +1.57 straight down). `off` pushes the weapon along that angle.
- **Back arm:** `ab` is the back-arm angle, used as in `drawP`: the hand sits at (-3.9-13.2 sin ab, bsy+13.2 cos ab). So 0 hangs straight down, a negative value swings the hand forward and up (-2.3 is the jump reach), and a positive value swings it behind.
- **Body rotation:** `rot` rotates the whole body about a named pivot: feet (0,0), back knee (-2,-2) when kneeling, hips (0,-20), or chest (0,-35). A positive value tips the hero forward (face toward the floor); a negative value tips them back.
- **Offset:** `dx` and `dy` are in world units, with `dx` along the hero's facing.
- **Other fields:**
  - `lean`: as in `drawP`.
  - `tilt`: a new head tilt; a positive value bows the head.
  - `limp`: no idle sway, no breathing, no blink.
  - `eyes`: open, half, closed, or a glow colour.
  - `pallor`: 0 to 1, mixing the skin toward a pallor colour (grey #c9cfd6 by default).
  - `tint`: 0 to 1, mixing every fill toward a colour (for the Champion's char).

Named poses:
- **KNEEL**:
  - Legs: front leg `tf -1.45, kf 2.3`; back leg `tb .1, kb 1.75`. The hips drop about 13 and the back knee rests on the floor.
  - Arms and body: weapon arm `ang +.45, off -4`, so the weapon point rests on the floor ahead (with the bow, `ang +1.2`, hanging). Back arm `ab +.2`, the hand by the thigh. `lean +.15`, `eyes half`.
- **SLUMP**: KNEEL with `lean +.35`, `tilt +.35`, weapon arm `ang +1.0`, and `ab +.05`.
- **PRONE** (face-down):
  - Legs straight: `tf .05, kf .1, tb -.05, kb .2`.
  - `rot +1.57` about the feet and `dy -7`, so the body rests on the floor line with the head 55 ahead of the feet.
  - Limp arms lie along the floor, and the eyes are closed.
- **SUPINE** (on the back): `rot -1.57` about the feet and `dy -7`, so the head is 55 behind the feet. Legs `tf -.2, kf .4, tb 0, kb .3`, limp arms, eyes closed.
- **HANG** (limp in mid-air):
  - Legs `tf .15, kf .35, tb -.1, kb .5`, so the toes point down.
  - Weapon arm `ang +1.45`, `ab +.1`, `lean +.1`, `tilt +.3`. A `dy` below 0 lifts the hero.

**Dropped weapon:** the weapon in hand (`P.w`) is drawn flat on the floor with `weapon2` at angle 0 or pi, and a carried shield beside it. It is called the WEAPON PROP below. Bare fists (both daggers thrown) drop nothing.

### Beat 0, shared by all six scenes: the fall (0.00-0.25)

**The fight**
- **Frozen:** the fight stops and the black bars slide in.
- **Faded:** foe shots, zones, the hero's own knives and the boss's minions fade out with a few sparks in their colour.

**The boss**
- **Reset:** `run`, `roll`, `inv` and `af` are cleared and `y` is set to the floor. The state becomes `idle`, facing the hero, unless the scene says otherwise.
- **Hidden marks:** the telegraph glyph ("!", "!!", "✦") is hidden for the whole scene. Each scene says whether the wind outline, cracks and rune circle stay.

**The hero**
- **In the air or on a platform:** the hero drops straight down to the floor at their own x (gravity, about 0.25 s), lands in KNEEL, and a dust puff rises.
- **On the floor:** the hero sinks into KNEEL in 0.2 s.
- **Drawing:** no hurt flicker, no swing or skill pose, no blink.

**Sound:** every cue is called once per event and starts with `ex_`.

---

## 1. Gorrak the Warlord: "The Crater Chain" (4.2 s)

**The image:** Gorrak's great axe held high, its edge glowing red against the lava-red sky. The hook's chain is pulled taut down to the hero lying face-down at his feet, and the hero's hand reaches for their fallen weapon, which lies just out of reach under his boots.

**Contrast:** the only scene where the hero is dragged across the floor, and the only overhead blow in the set. Theme: volcano. Embers rise, and the cracks glow #ff5a1a.

| t (s) | Hero | Gorrak | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL, facing him. | Idle, facing the hero. Let `d=abs(o.x-P.x)`. If `d<140` he walks back to `P.x+s*140`; if `d>420` he strides in to `P.x+s*420`. Either takes 0.25 s, with the walk cycle playing. If there is no room behind him (a wall within 140 of the hero on his side), he strides past in front of the kneeling hero to `P.x-s*140` instead, and `s` is recomputed. The drag always needs at least 140. | 1.0 | Dust at the hero's knee. | ex_warlord_step (only if he moved) |
| 0.25 | KNEEL, head up (`tilt -.15`). | `af=.2`: the axe-hand flick. The hook leaves his hand. | 1.0 | Hook drawn with `MSK.hook.dr`, `a={own:o, dir:-s, y:G-30}`. `a.x` runs from `o.x-s*24` to the hero's chest x, timed to arrive at 0.45 whatever the distance. Its dashed chain is drawn by the same function. | ex_warlord_hook (whip of chain) |
| 0.45 | Caught by the collar (the hook bites the cape at the neck). Jolt toward him: `rot +.25` about the back knee, arms flung back (`ab +1.0, ang -.6`). | Holds. | 1.0 | `impact(chest,'#ff8a3a')`, 8 orange sparks, 4 red droplets. Hit-stop `hst=.06`. | ex_warlord_catch (hook bite) |
| 0.55 | Yanked off the knees: `rot` goes 0 to +1.57 (PRONE) about the back knee in 0.15 s, head toward him. The weapon stays in the hand. | `af=.15`: a short jerk of the arm. | Shake 6. | Chain drawn taut (straight). | ex_warlord_yank |
| 0.70-1.15 | Dragged head-first in PRONE. The hero's x eases in (accelerating) until the head is 40 from his centre, so `P.x` ends at `o.x - s*95`. Limp arms trail behind the shoulders. The weapon scrapes along the floor still in the hand. | Planted, idle. | Follows the hero. | A dust puff at the hero's hip every 0.05 s (debris '#c9a46b', 2). The weapon's tip throws orange sparks (3 every 0.05 s). A DRAG LINE floor decal (#7a1010, alpha .45, width 3) stretches from the start x to the hero's chest and fades over 3 s. | ex_warlord_drag (gravel scrape, 0.45 s) |
| 1.15 | Stops with a jolt (`dx` overshoots 3 then settles). The weapon skids out of the hand and stops 22 beyond the fingertips, toward his boots (WEAPON PROP). | `s:'wind', tel:'r'`: the big wind-up, axe overhead (angle -2.6, hand at 2,-39). KEEP the red outline and the ground cracks; the glyph stays hidden. | Zoom 1.0 to 1.22 over 1.0 s, centred between his head and the hero (y about G-70). | Shake 5, dust at the hero's head. The hook stays caught in the hero's collar with the chain taut. Embers spawn at twice the usual rate. | ex_warlord_heave (deep grunt, the haft creaks) |
| 1.45-1.95 | The reach. The head lifts (`tilt -.3`). The weapon arm stretches forward along the floor toward the weapon, fingers creeping 0 to 8 units closer and stopping 14 short, while the arm trembles (±.03 at 18 Hz). | Holds the wind-up. The banner waves (miniExtra). | Holds the zoom. | Nothing extra: the stillness is the point. | ex_warlord_breath (a low rumble under silence) |
| 2.05 | The CHOP lands at 2.10. The body bounces (`dy` -6 to 0 in 0.15 s). The reaching arm drops flat, the head goes down, the eyes close. | `af=.2` with the swing forced downward (see needs). | At contact: zoom snaps to 1.32 for 0.1 s, then eases to 1.1. Shake 18. | Streak from (o.x-s*10, G-130) to the hero's back (w 9, '#ff8a3a', t .3). At contact: `hst=.15`, `flash=.45`, `blast(chestX,64,'#ff8a3a')`, which hides the hero for about 0.3 s. Also big cracks, a big white impact, 18 red droplets in an upward fan (vy -200 to -420, gravity), and 20 orange embers. | ex_warlord_chop (whoosh, then crunch and rock split) |
| 2.45 | Still. | The swing ends and he goes back to the idle pose. | 1.1 | A CRATER decal (dark ellipse rx 40, with orange crack glow fading over 2 s). | |
| 2.70 | Jerks 4 toward him as the hook tears free of the collar, then settles. | `af=.12`: the off-hand pull. | | The hook flies back to his hand over 0.25 s, trailing a torn scrap of the hero's cape (a small flapping quad in the cape colour) and 3 red droplets. The chain is gone at 2.95. | ex_warlord_rip |
| 3.10 | Still. | `s:'roar'` for 1.1 s: drawE's own rings in '#ff8a3a'. | Shake 10. Zoom eases to 1.0 by 3.9. | `ring(o.x,cy,180,'#ff8a3a')` and 30 embers burst from the ground around him. | ex_warlord_roar |
| 4.20 | End. | | | | |

**End state (also what Enter skips to):**
- **Hero:** PRONE with the head 40 from his centre (`P.x = o.x - s*95`), eyes closed, the weapon arm stretched toward the WEAPON PROP, which lies 14 past the fingertips.
- **Floor decals:** the CRATER under the hero's chest and the DRAG LINE from the hero's original x.
- **Gorrak:** at his post-step x, facing the hero, idle. The hook is in his hand (no hook drawing).

---

## 2. Archmage Velisca: "Star of Rays" (4.3 s)

**The image:** the hero hanging limp in mid-air above a purple well. Four red aim-lines from four runes high in the night sky have locked onto them, a heartbeat before they fire.

**Contrast:** she never comes within 180 of the hero, and the only thing she does with her body is raise and lower a staff. Theme: the arcane observatory. Stars, drifting runes, #a060ff glow.

| t (s) | Hero | Velisca | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL. | If `d` is outside [180,320], she blinks to `P.x+s*240` (or `P.x-s*240` past a wall) using the visuals of `MV.blink`: sparks and a small blast in '#b08aff' at the old and the new spot. She faces the hero. | 1.0 | | ex_arch_blink (only if she blinked) |
| 0.30 | KNEEL, looking at her. | `s:'wind', tel:'s'`: the staff orb blazes. KEEP the purple outline and her rune circle (they are her magic); hide the glyph. | 1.0 | A ground zone opens under the hero, drawn by `drawZone` (no damage): x = P.x, r 85, c '#b08aff', `m=2.6` with `t` counting down so it fills slowly. Particles spiral in from its rim (as in `MV.well`). | ex_arch_well (low hum, rising) |
| 0.50-1.40 | The lift: `dy` 0 to -95 (ease in-out), legs unfolding from KNEEL to HANG. The body drifts `rot -.1` to `+.15` about the chest. The arms float up a little (`ab -.4`, `ang -.2` at 0.9 s), then hang limp. `pallor` 0 to .3. At 0.80 the weapon slips and falls to the floor (WEAPON PROP at `P.x+s*6`). | Holds. | Zoom 1.0 to 1.15, centred between the hero (at G-95) and her. | Purple motes rise from the well to the hero (vy -60, glowing, no gravity), emitted by the scene. | ex_arch_lift (warble); ex_arch_clink at 0.80 |
| 1.20 | Turns slowly in the hang. | Holds. | Framing: the centre is at x = `P.x+s*120` and y = the hero's chest y (about G-130 = 240) minus 40. At zoom 1.15 this keeps the floor, the hero, Velisca and all four runes in view, under the black bars. | Four RUNES pop into the sky at x = P.x-180, -70, +70, +180 and y = the hero's chest y minus 120, 150, 150, 120 (about 120, 90, 90, 120). Each is clamped to the framed view. Each is a diamond like her miniExtra runes at twice the size (6 by 9), '#b08aff', with a halo of 18 and a small ring. One appears every 0.08 s. | ex_arch_rune x4 (rising glass chimes) |
| 1.40-2.10 | The hang continues. | Holds. | | From each rune comes an aim-line drawn by `MSK.ray.dr` in its not-fired state (`a.w>.4`: dashed, purple, moving). `a.an` points at the hero's chest plus a wobble of ±.08 rad, as if sniffing. | ex_arch_aim (thin whine) |
| 2.10 | The last look: the head lifts (`tilt -.2`). | Holds. | | Lock: `a.w=.4`. The four lines turn red, thicken and flicker, with red halos at the runes. The wobble stops and the hum cuts out. | ex_arch_lock (a single high tone over silence) |
| 2.50 | Hit: arched back (`rot -.35` about the chest), arms flung wide (`ang -1.2, ab +1.6`), legs spread (`tf -.4, tb +.4`). The eyes flash white for 0.25 s. | Holds. | Shake 12. | All four rays fire (`a.fi=1, a.l=.25`, the fired drawing): each beam passes through the hero to the floor. `flash=.4`, `hst=.12`, a big white impact at the chest, rings of 60 ('#b08aff') and 35 (white) at the chest, 30 purple sparks, 6 red droplets, and a small blast (r 30) where each beam meets the floor. | ex_arch_rays (four layered zaps and a boom) |
| 2.75 | Sags back into HANG, smoking. `pallor .6`. | Holds. | | The rays fade. Dark smoke wisps rise from the chest ('rgba(40,30,60,.4)', s 8). | ex_arch_sizzle |
| 3.00 | Dropped. The hero falls from -95 to 0 under gravity (about 0.33 s), tipping backward on the way from `rot +.15` to SUPINE. Lands at 3.33 with arms flung out and bounces 6 once. | `s:'rec'`: the staff comes down. | Shake 8 on landing. | The well snaps shut: a ring of 85 and a small blast (r 40, '#b08aff'). The runes go dark and fall like stones, spinning, each landing with a tick and 3 sparks. Dust where the hero lands. | ex_arch_drop, ex_arch_thud |
| 3.40-4.30 | Still. Smoke thins. | Turns her back (`f` flips) at 3.6; her own runes keep orbiting. | Back to 1.0 by 4.0. | The fallen runes flicker out one by one, 0.15 s apart. | ex_arch_fade |
| 4.30 | End. | | | | |

**End state:**
- **Hero:** SUPINE at their own x, arms out, `pallor .6`, eyes closed. The WEAPON PROP lies at `P.x+s*6`.
- **Floor:** no runes (they have faded).
- **Velisca:** at her (blink) spot, facing away from the hero, idle.

---

## 3. The Quarry Golem: "The Cairn" (4.4 s)

**The image:** two boulders roll in from the two edges of the screen and crash together over the hero lying on their back. A third boulder caps the heap, and only the hero's boots stick out from under the cairn while the golem's core glows above it.

**Contrast:** the golem never touches the hero, and the hero vanishes under stone (the only burial). Theme: the quarry, with dust. The core is '#5ae8e0' in phase 1 and '#ff8a3a' in phase 2 ("The core ignites!"); use the same core colour (CORE) for every effect below.

| t (s) | Hero | Golem | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL. | If `d` is outside [70,150]: `roll=1` (dGolem's ball, with the core spinning), and he rolls to `P.x+s*110` (or `-s*110` past a wall) in 0.6 s at whatever speed that takes. Otherwise he only turns. | 1.0 | Dust trail and grey debris behind the ball. | ex_golem_roll (stone rumble), only if he rolled |
| 0.60 | The ground jolt knocks the hero over backward: `rot` 0 to -1.57 about the back knee in 0.25 s, into SUPINE with the feet toward the golem. Bounces 4. The weapon flies out and lands 20 beyond the head (WEAPON PROP). | `roll=0`: he unfolds and stands. | Shake 10. | 10 grey debris pieces at his feet and a CORE ring of 60. | ex_golem_stand (heavy stone clack) |
| 0.85 | SUPINE. | `s:'wind', mv:MV.smash, tel:'r'`: the front fist rises forward to head height and the far arm swings back (dGolem's wind pose). KEEP the red outline and the cracks. | | An extra CORE halo at the core, 1.6 times the size. | ex_golem_wind (grinding) |
| 1.05 | Jolts 3 off the floor. | `s:'rec'`: the arm stamps down. | Shake 16. | 14 grey debris pieces, a ring of 120 in CORE along the floor, and a dust wave. | ex_golem_stamp |
| 1.10 | The pathos beat: the back arm lifts weakly toward the sky, palm open (`ab -1.57`: in SUPINE, local forward is world up), and the head turns aside (`tilt -.2`). | Idle. | | The quarry sheds two rocks, one at each edge of the view (`cam+26` and `cam+W-26`). Near a wall, a rock that would start less than 120 from the hero falls from above instead (from y -40 down to G-16 at its meeting point, over the same 0.75 s, landing at the same moment). They are drawn by `MSK.rock.dr` in their warning state (`a.w>0`: shaking, with a pulsing red halo) for 0.35 s, with grey debris trickling down onto them from y 100. | ex_golem_loose (a crack high above) |
| 1.45-2.20 | The arm still raised and trembling. | Idle. The rock on his side rolls past in front of him; he does not flinch. | Zoom 1.0 to 1.15 on the hero's chest. | The rocks roll toward the hero's chest x from both sides (`a.w=0`, `a.vx` sign toward the hero for the drawing's spin, `a.rot += distance/16`). Each moves at its distance divided by 0.75 so that they arrive together. Their dust and debris bits are emitted by the scene (`MSK.rock.up` does not run). | ex_golem_rumble (two rumbles converging) |
| 2.20 | CRASH. The rocks meet over the chest at chestX±13 (y G-16), covering the torso and head. The raised arm drops behind them; only the legs from the knees down still show, on the golem's side. | Idle. | Shake 18. | `hst=.14`, `flash=.3`, a big impact in CORE at the meeting point, 20 grey debris pieces, a dust ring, and the rocks' CORE crack lines flaring. 6 red droplets squirt up between the rocks. | ex_golem_crash |
| 2.45 | Hidden. | `s:'wind', mv:MV.boulder, tel:'r'`: the same arm-raised pose. | | A BOULDER (the `boulder` shot drawing) appears in the front fist, at local (39,-46) times the scale 2.1 in his facing: about `o.x + o.f*82`, `G-97`. | ex_golem_lift |
| 2.85 | Hidden. | `s:'rec'`: the throw. | | The boulder arcs onto the top of the heap (chestX, G-40) in 0.35 s, spinning. | ex_golem_heave |
| 3.20 | The boots twitch once (both knees bend +.3 and straighten within 0.2 s), then stay still. | Idle. | Shake 12. | 10 debris pieces and a dust puff. | ex_golem_cap (heavy thud) |
| 3.40-4.40 | Still. | The core pulses twice (its halo swells and settles); the shards keep orbiting. At 3.9 he turns away and takes heavy steps (20 units). | Back to 1.0 by 4.2. | Grey dust settles slowly. | ex_golem_hum (a low pulse) |
| 4.40 | End. | | | | |

**End state:**
- **Hero:** SUPINE at their own x with the feet toward the golem, drawn under the CAIRN: two rock drawings at chestX±13, y G-16, plus the boulder drawing at chestX, G-40. Only the boots and shins show.
- **Floor:** the WEAPON PROP lies 20 beyond where the head is.
- **Golem:** 20 further from the hero than where he stood at 0.60 (`P.x+s*130` if he rolled), facing away, idle, with the core in its phase colour.

---

## 4. Mortis the Necromancer: "Risen" (4.4 s)

**The image:** the hero's body jerks back up to its feet in three snaps, head lolling and eyes burning green, and shambles after Mortis as his newest servant.

**Contrast:** the only scene where the hero ends on their feet, and the only one where something is taken out of them rather than done to them. Theme: the grave marsh, with fireflies, the moon and a #4aff8a glow.

| t (s) | Hero | Mortis | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL. | If `d` is outside [100,200], he blinks (`MV.blink` visuals in '#7dff9b') to `P.x+s*140` (or `-s*140` past a wall). He faces the hero. | 1.0 | | ex_necro_blink (only if he blinked) |
| 0.30 | KNEEL. The head follows the skulls. | `s:'wind', tel:'s'`: the staff orb blazes and its sparks spin fast. HIDE the purple outline and the rune circle (he is green); hide the glyph. | | Three SKULLS (`MSK.skull.dr`, c '#7dff9b') rise from the staff orb (about `o.x+o.f*36, o.y-58`), fan upward, and arc down to the hero's head in 0.5 s, leaving green trail motes emitted by the scene (as in `MSK.skull.up`). | ex_necro_skulls (three wails) |
| 0.80 | Flinches from side to side (`rot` ±.06), eyes wide. | Holds. | | The skulls make one full orbit (r 22) around the hero's head and chest in 0.3 s. | |
| 1.10 / 1.22 / 1.34 | Each skull dives into the chest. Each jolts the hero back by `rot -.12` about the back knee (to -.36), adds .15 `pallor` toward green-grey #8a9a84 (to .45), and makes the arms sag more. The eyes close after the third. | Holds. | Shake 4 on each. | Each hit: a small `impact(chest,'#7dff9b')` and 8 green sparks. | ex_necro_bite x3 (hollow crunch) |
| 1.45 | Slumped back. | Holds. | | The bone CAGE: two bone walls (`MSK.bwall.dr`) at `P.x±34`, warning for 0.3 s, then rising over 0.12 s. The script drives `a.w`, `a.m` and `a.l`. White bone debris, shake 6. | ex_necro_cage (bone rattle) |
| 1.70-2.70 | The soul rip. The body arches back (`rot -.36` to -.6 about the knees, `tilt -.4`), the limp arms hang behind, and the eyes stay closed. A green SOUL COPY of the hero is drawn over the body: `drawP` again with alpha .45, every fill tinted '#7dff9b', and no weapon. It peels out of the body and is pulled along the tendril into the orb over 1.0 s, stretching along the pull (x scale 1 to 1.6, y scale 1 to .5) and shrinking to .25. Its arms trail back toward the body, as if clinging. | Holds the wind (staff raised). | Zoom 1.0 to 1.2, centred between the orb and the hero. | A TENDRIL from the hero's chest to the orb: three jittered green streaks re-issued every 0.06 s (`streak`, '#7dff9b', w 3, t .12). Green motes flow along it. | ex_necro_rip (a long ghostly inhale, rising) |
| 2.65 | Still arched. | Holds. | | The walls crumble, clearing the way for the body: 12 white debris pieces each, and the walls drop (`l` to 0) within 0.05 s. | ex_necro_crumble |
| 2.70 | The empty body collapses forward into PRONE where the cage stood (`rot -.6` to +1.57 in 0.25 s). `pallor 1`. | Swallows the soul: the orb's halo flares to 40. A THIRD SKULL WISP now orbits him with his two. | `flash=.2` (green). | A green ring of 60 at the orb, and dust where the body lands. The tendril is gone. | ex_necro_swallow (a gulp and a chime) |
| 3.15 / 3.35 / 3.55 | Raised in three jerks, each snapping in 0.08 s and then holding: `rot` +1.57 to +.9, to +.3, to 0, standing. Legs straight (`tf 0, kf .15`), `lean +.35` (hunched), `tilt +.5` (the head lolls), and both arms hanging forward like the zombie's (`ang +.7, ab -.9`). The weapon is left on the floor (WEAPON PROP at the hand's last spot). At 3.55 the eyes become two glowing green dots ('#7dff9b', halo 4). | `s:'wind'` again (the orb flares), then `rec`. | | A small green spark at the hips, the knees and the neck on each jerk. | ex_necro_raise (three bone cracks); ex_necro_eyes at 3.55 (low hum) |
| 3.75 | Hunched, swaying (`rot` ±.04 at 2 Hz). | Turns his back (`f=+s`) and walks away at 60 per second (the walk cycle plays). | Back to 1.0 by 4.3. | | |
| 3.95-4.40 | Turns (`P.f=+s`) and shambles after him at 25 per second with a limping bob (`dy` ±2 at 3 Hz). | Walking. | | Fireflies drift. | ex_necro_shamble (dragging steps) |
| 4.40 | End. | | | | |

**End state:**
- **Hero:** standing hunched at `P.x+s*10`, facing `+s`, head lolled, green eye dots, `pallor 1` (green-grey).
- **Floor:** the WEAPON PROP lies at the hero's original x. No walls, no tendril.
- **Mortis:** at `P.x+s*180`, facing `+s`, idle, with the third skull wisp still orbiting.

---

## 5. Sable the Masked Duelist: "The Fifth Line" (3.9 s)

**The image:** Sable stands with his back turned under the big moon, rapier lowered and red scarf fluttering, while five thin red lines slowly light up across the kneeling hero, a heartbeat before they fall.

**Contrast:** the killing blow is never seen. The violence is a silence and a delayed fall; he toys with the hero, then is already gone. Theme: the moon bridge, with the big moon, slow drifting snow and #8aa8ff light. HIDE every telegraph visual of his for the whole scene (outline, glyph, rune circle).

| t (s) | Hero | Sable | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL, head up. | If `d>140`, he dashes to `P.x+s*90` in 0.25 s (dust, and two AFTERIMAGES of him trailing at alpha .3 and .14). If `d<60`, he hops back to 90 in 0.2 s. He faces the hero. | 1.0 | | ex_duel_dash (only if he moved) |
| 0.30 | KNEEL, watching him. | `s:'wind', tel:'w'`: his small wind-up raises the rapier toward his mask. With the marks hidden it reads as a salute. | | | ex_duel_salute (a thin steel ring) |
| 0.65 | Flinches: `lean -.25`, the back arm thrown across the face (`ab -2.2`), the weapon arm up (`ang -.8`). Holds that for 0.3 s, then lowers, trembling (`rot` ±.02 at 20 Hz). | The feint: a jerk 18 forward in 0.07 s with `af=.12` (a short white crescent that stops 20 short of the face), then a hop back 30 over 0.2 s. | | | ex_duel_feint (swish); ex_duel_laugh at 0.85 (a short, dry laugh) |
| 1.20 | KNEEL, eyes wide. | Vanishes: `inv=1`. | Zoom 1.0 to 1.3 on the hero's chest in 0.35 s (fast ease). | 14 white sparks at his chest and a small white blast (r 30). The snow ambient slows to 20%. | ex_duel_vanish (a breath, then the sound drops away) |
| 1.40-1.68 | NO reaction: frozen in the pose, eyes wide. | Unseen. | Holds. | FIVE CUTS, 0.07 s apart: white streaks 70 long through the chest and torso at -35°, +40°, 0°, -70° and +15° (`streak`, '#ffffff', w 4, t .25). Each has a tiny white impact, and an AFTERIMAGE of Sable (alpha .3) flickers for 0.06 s on alternate sides of the hero (±40), facing the hero. | ex_duel_cuts (five rapid whispers) |
| 1.72 | Frozen. | Unseen. | | THE FIFTH LINE: one long horizontal white streak across the whole view at chest height (`cam-20` to `cam+W+20`, w 2.5, t .35). `hst=.1`. | ex_duel_line (a high, clean ring) |
| 1.80 | Frozen. | Reappears at `P.x-s*100` (on the hero's far side; use `P.x+s*100` past a wall), FACING AWAY from the hero, idle (rapier low), scarf fluttering. | | A small white spark ring at his feet. | ex_duel_appear (one soft step) |
| 1.85-2.55 | THE SILENCE. The hero does not move. Five HAIRLINES appear on the body along the cut angles: red '#ff2d3a', 1.2 px, 22 long, clipped to the torso and drawn in the hero's own transform, with alpha 0 to .9 over 0.6 s and a tiny red halo at each. | Still, back turned. | Holds 1.3 (both figures are in view). | Snow drifts slowly. | (silence; at most a faint wind) |
| 2.55 | Still. | `af=.12`: he flicks the blade clean without turning. | | A fan of 10 red droplets leaves the blade tip in the swing's direction and lands as small dark-red DROPLET STAINS on the bridge. | ex_duel_flick (a wet flick and a steel ring) |
| 2.70 | The fall. Each hairline lets out 4 small droplets (short, low). The head drops (`tilt +.4`), the weapon slips (WEAPON PROP), and the body tips forward toward PRONE (`rot` 0 to +1.57 about the back knee, ease-in, accelerating, 0.45 s), arms limp. | Still. | | | ex_duel_slip (the weapon clinks) |
| 3.15 | Lands face-down and bounces 3. | Still. | Shake 6. Zoom back to 1.0 over 0.5 s. | A dust puff. | ex_duel_fall (thud) |
| 3.35 | PRONE. | Without turning, flicks one knife back over his shoulder. | | The knife (the `knife` shot drawing) flies from his hand in 0.18 s, rotated along its path, and sticks in the floor beside the hero's head at 40°: the STUCK KNIFE prop. 3 white sparks. | ex_duel_card (a whip, then a tink) |
| 3.55 | PRONE. | Walks away at 50 per second (walk cycle). | | | ex_duel_walk (unhurried steps) |
| 3.90 | End. | | | | |

**End state:**
- **Hero:** PRONE at their own x, falling toward `+s`, with the five hairlines faint (alpha .6).
- **Props:** the WEAPON PROP at the hand, the STUCK KNIFE at the head's x plus `s*12`, and the droplet stains.
- **Sable:** at `P.x-s*117`, facing away (`-s`), idle.

---

## 6. The Crimson Champion: "The Brand" (4.4 s)

**The image:** the hero kneels as a black silhouette inside a pillar of crimson light rising from a blood brand on the floor. The Champion stands at the brand's edge, rings of his oath pulsing from him and his plume burning. When the light goes, the hero is still kneeling, charred, and never falls.

**Contrast:** a ritual judgement, not a kill. The whirl breaks the hero, the brand burns them, and he walks away from a kneeling statue. Theme: the crimson gate, with towers, embers and #ff3a4a light. Phase 1 keeps his shield on his arm (`guard`), and phase 2 and later draw no shield. The timing is the same in every phase.

| t (s) | Hero | Champion | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Fall into KNEEL. | Faces the hero. | 1.0 | | |
| 0.15-0.75 | KNEEL, bracing (`lean -.1`). | The whirl, from 0.15 to 1.40: `s:'run'`, with `af` reset to .15 every 0.15 s and counted down by the scene, so the blade sweeps each time. `o.f` flips every 0.1 s so that he reads as spinning, including while he stands still on the hero (0.75 to 1.40). He closes in to `P.x+s*28`, arriving at 0.75 at whatever speed that takes. | 1.0 | The whirl marker (`MSK.whirl.dr` with `a={x:o.x, own:o}`, whose up() never runs, so x follows him by script): a dashed red ellipse WHR 100 and a pillar glow. `ring(o.x,o.y-20,100,'#ff3a4a')` every 0.2 s, and embers spiral. | ex_champ_whirl (spinning whoosh, 1.1 s) |
| 0.75 | Cut 1: rocked back (`rot -.25` about the back knee), then back to 0. | Whirling in place. | Shake 6. | A red streak across the chest (chest-s*30 rising to chest+s*30, w 6, t .2), a small red impact, 6 red droplets flung along the whirl's tangent, `hst=.05`. | ex_champ_cut |
| 0.95 | Cut 2: jolted forward (`rot +.2`), arms flung out (`ang -1.0, ab +1.2`). The weapon is knocked out and flies spinning 40 behind (WEAPON PROP). | Whirling. | Shake 6. | As cut 1, mirrored. | ex_champ_cut; ex_champ_clang |
| 1.15 | Cut 3: knocked sliding back on the knees, `dx -50` over 0.25 s (still kneeling). | Whirling. | Shake 8. | As cut 1, plus dust and skid marks under the knees. | ex_champ_cut |
| 1.40 | Settles into SLUMP: the condemned, head bowed, arms hanging. | Stops: `s:'rec'` then idle. He stands about 78 from the hero. The marker is gone. | | | ex_champ_halt (armour clank) |
| 1.55 | SLUMP. | `s:'roar'` until 2.75: drawE's rings pulse from his chest in his colour. He is invoking the oath, without raising the blade. | Zoom 1.0 to 1.18 on the hero over 1.2 s. | The BLOOD BRAND: a ground zone (`drawZone`, r 64, '#ff3a4a', no damage, `m=1.2`). It appears 30 off and slides under the hero over 0.4 s (the brand's follow), then holds still for 0.8 s and fills, its ticks pulsing faster. A faint pillar glow (w 110) grows with it, and embers are drawn into it. | ex_champ_brand (a low drone rising); ex_champ_oath at 1.55 (his roar) |
| 2.75 | ERUPTION. The hero stays kneeling, drawn as a SILHOUETTE (`tint 1` toward #120408) with a red rim light, arms forced slightly out from the body (`ang +.6, ab +.6`), head thrown back (`tilt -.4`). No lift and no fall. | Idle at the brand's edge. | Shake 16. | `pillar(x,G+2,120,G,'#ff3a4a',1)` up the whole screen, with a white core `pillar(x,G+2,40,G,'#ffffff',.8)`. Also `blast(x,64,'#ff3a4a')` at the base, `flash=.5` (red), `hst=.12`, rings of 120 (red) and 70 (white), and 24 red droplets and embers spraying up inside the pillar (vy -300 to -520, gravity). | ex_champ_pillar (a roaring column and a bell) |
| 2.75-3.45 | Silhouette, the head sinking back to bowed (`tilt` to +.35). | Watches. | Holds the zoom. | The pillar holds for 0.4 s, then thins from 120 to 0 by 3.45. | |
| 3.45 | Revealed CHARRED: SLUMP with `tint .7` toward #2a1418. Grey smoke rises from the shoulders, and embers drift up off the body. | Idle. | Back to 1.0 by 4.3. | The brand becomes a SCORCH decal: a dark ellipse with a faint red star fading over 1 s. | ex_champ_hiss (sizzle) |
| 3.70 | Kneels. Never falls. | Turns his back (`f=+s`) and walks away at 50 per second. The cape trails and the plume burns. | | Embers drift. | ex_champ_steps (armoured steps) |
| 4.40 | End. | | | | |

**End state:**
- **Hero:** SLUMP (kneeling) at `P.x-s*50`, `tint .7` charred, with a thin wisp of smoke.
- **Floor:** the SCORCH decal under the hero, and the WEAPON PROP 40 further behind.
- **Champion:** at `P.x+s*63`, facing away (`+s`), idle. His shield shows only if he is in phase 1.

---

## Sound cues

All cues start with `ex_` and each is called once per event.

| Cue | What it should sound like |
|---|---|
| ex_warlord_step | heavy boot steps on cinder |
| ex_warlord_hook | a chain whipping out |
| ex_warlord_catch | a hook biting into leather |
| ex_warlord_yank | a chain snapping taut with a grunt |
| ex_warlord_drag | a gravel scrape with a metal screech, 0.45 s |
| ex_warlord_heave | a deep grunt as the haft creaks |
| ex_warlord_breath | a low rumble under near silence |
| ex_warlord_chop | a whoosh, then a crunch and splitting rock |
| ex_warlord_rip | a chain jerked back with a cloth tear |
| ex_warlord_roar | a war roar over lava hiss |
| ex_arch_blink | an arcane pop |
| ex_arch_well | a low hum, rising |
| ex_arch_lift | a warbling float |
| ex_arch_clink | a weapon hitting stone |
| ex_arch_rune | a glass chime (four, rising) |
| ex_arch_aim | a thin whine |
| ex_arch_lock | a single high tone as everything else cuts out |
| ex_arch_rays | four layered zaps and a boom |
| ex_arch_sizzle | smoke hiss |
| ex_arch_drop | air rushing as the hero falls |
| ex_arch_thud | a body landing |
| ex_arch_fade | a soft tinkle dying away |
| ex_golem_roll | a rolling stone rumble |
| ex_golem_stand | a heavy stone clack |
| ex_golem_wind | grinding stone |
| ex_golem_stamp | a deep stamp and a quake |
| ex_golem_loose | rock cracking high above |
| ex_golem_rumble | two rumbles converging |
| ex_golem_crash | two boulders smashing together |
| ex_golem_lift | stone scraping as he raises his arm |
| ex_golem_heave | a throw, with air whooshing |
| ex_golem_cap | a heavy thud |
| ex_golem_hum | a low core pulse |
| ex_necro_blink | a ghostly pop |
| ex_necro_skulls | three wails |
| ex_necro_bite | a hollow crunch |
| ex_necro_cage | bones rattling up out of the ground |
| ex_necro_rip | a long ghostly inhale, rising |
| ex_necro_swallow | a gulp and a chime |
| ex_necro_crumble | bones collapsing |
| ex_necro_raise | a bone crack (three, one per jerk) |
| ex_necro_eyes | a low green hum |
| ex_necro_shamble | dragging steps |
| ex_duel_dash | a swift rush of air |
| ex_duel_salute | a thin steel ring |
| ex_duel_feint | a swish |
| ex_duel_laugh | a short, dry laugh |
| ex_duel_vanish | a breath, then near silence |
| ex_duel_cuts | five rapid whispers |
| ex_duel_line | a high, clean ring |
| ex_duel_appear | one soft step |
| ex_duel_flick | a wet flick and a steel ring |
| ex_duel_slip | a weapon clinking on stone |
| ex_duel_fall | a soft body thud |
| ex_duel_card | a knife whip, then a tink |
| ex_duel_walk | unhurried steps |
| ex_champ_whirl | a spinning blade whoosh, 1.1 s |
| ex_champ_cut | a heavy slash |
| ex_champ_clang | a weapon knocked away |
| ex_champ_halt | an armour clank |
| ex_champ_oath | a knightly roar |
| ex_champ_brand | a low choir drone, rising |
| ex_champ_pillar | a roaring column of fire and a bell |
| ex_champ_hiss | a sizzle |
| ex_champ_steps | armoured steps |

---

## What these scenes need from the scene system

1. **Start of a scene:**
   - **Freeze and clear:** freeze the fight; fade the shots, zones, knives and minions with sparks.
   - **Boss reset:** reset the boss (`run`, `roll`, `inv`, `af` cleared, y on the floor, idle).
   - **Hero to the floor:** bring an airborne hero, or one on a platform, down to the floor at their own x.
   - **Effects keep running:** keep the effect lists (fx, blasts, rings, bursts, streaks, ghosts, cracks) updating during the scene. `fxStep` returns early when `mode!=='play'` or `hst>0`.
2. **Hero pose override**, with the fields named in the pose vocabulary above: `tf, kf, tb, kb`, `ang, off`, `ab`, `lean`, `rot` with a pivot (feet, knee, hips or chest), `dx, dy`, a new `tilt` (head), `limp`, `eyes` (open, half, closed, or a glow colour drawn as two dots), `pallor` with a colour (grey by default, green-grey for the Necromancer), `tint` with a colour (the Champion's silhouette and char), and `P.f` set by the scene. It must also suppress the hurt flicker (`drawP` returns early on alternate frames while `P.hurt>0`), blinking, and swing and skill poses.
3. **A second, translucent copy of the hero** (the Necromancer's soul): `drawP` drawn again with an alpha, a tint, an x/y scale and an offset, and no weapon. `ghosts` only copies foes, so this is new.
4. **Boss control:**
   - **Set by the scene:** `x`, `y`, `f`, `s` (`idle`, `wind`, `run`, `rec`, `roar`), `tel`, `mv` (the golem's wind pose needs `MV.smash` or `MV.boulder`), `af` (re-triggerable), `roll` and `inv`.
   - **Forced chop:** a flag that forces the downward swing. `human()` picks downward or rising from `floor(o.x/40+o.a)&1`, and the Warlord's chop must go down.
   - **Telegraph marks:** per-scene switches for the wind telegraphs. The glyph is always hidden. The TELC outline, the ground cracks and the purple rune circle are kept for the Warlord, the Archmage and the Golem, and hidden for the Necromancer and the Duelist.
   - **Walking:** the fight is frozen, so `upE` no longer sets `o.px=o.x` or pushes `o.hx`. The scene must do that each frame: `o.px` = last frame's x, which drives `mvd()`, the walk cycle, the leg stride, the cape trail and the golem's steps. It must also count down `o.af` itself, which drives the swing arcs and `eSwing`, and push `o.hx` if drawE's own motion afterimages are wanted. Five scenes have a boss walking.
   - **Afterimages** (Sable's dash and his five cuts): draw a copy of the boss with `drawE({...o, x, f, inv:0, hf:0})` at alpha .3 or .14. Do not use `ghosts`: they rise 30 and fade like a slain foe. A copy made while `o.inv=1` would hit drawE's early return, so the copy must carry `inv:0`.
   - **Extra drawings:**
     - **Necromancer:** a third skull wisp in his orbit after the soul is taken.
     - **Golem:** a bigger core halo.
5. **Shot drawings with fields driven by the script.** These reuse the game's drawings, with no `up()` and no damage:

   | Drawing | Fields the scene drives |
   |---|---|
   | `MSK.hook.dr` | `own`, `dir`, `x`, `y` (the chain is drawn from the boss) |
   | `MSK.ray.dr` | `x`, `y`, `an`, `w` (it turns red at `w<=.4`), `fi`, `l` |
   | `MSK.rock.dr` | `x`, `y`, `w`, `rot`, `vx` |
   | `MSK.bwall.dr` | `x`, `w`, `m`, `l` |
   | `MSK.skull.dr` | `x`, `y` |
   | `MSK.whirl.dr` | `x`, `own` |
   | the `boulder` and `knife` shot drawings | position and rotation, plus a still "stuck in the floor" knife |

   **Trails come from the scene:** the trail particles these shots make in play come from their `up()`, so the scene emits them itself: the skulls' green motes, the rolling rocks' dust, the well's inward spiral, and the hook's sparks.
6. **Ground zones drawn without harm** (`drawZone`, with `x`, `r`, `c`, `t` and `m` set by the scene): the Archmage's well and the Champion's brand. They never erupt by themselves; the eruption is a scripted `blast`, `pillar` or `ring`.
7. **Existing effects:** `blast`, `ring`, `impact`, `spark`, `debris`, `streak`, `pillar`, `halo`, `ghosts`, `cracks`, `shake`, `hst`, `flash`, and the `MV.blink` visuals.
8. **Small new drawings and effects:**
   - **Red droplets:** fx particles with gravity, '#b0102a', `rd:1`, sizes 2 to 3.5.
   - **Floor decals** that stay into the "Defeated" panel: the drag line, the crater, droplet stains, and the scorch.
   - **Props:**
     - **WEAPON PROP:** `weapon2` lying flat, plus a dropped shield.
     - **Rune stones:** big diamonds that fall and flicker out.
     - **STUCK KNIFE:** a knife standing in the floor.
   - **Hero-attached drawings:** the Duelist's hairlines, drawn in the hero's transform, and the Necromancer's tendril (jittered streaks).
9. **Camera:** a zoom with an eased target and centre (up to 1.32), a quick snap (the Warlord's chop), and an ambient particle speed scale (the Duelist's snow at 20%). The theme's ambient effects keep running during every scene.
10. **Skip:** Enter and `noScene()` jump straight to each scene's listed end state. Every end state is concrete: poses, x, facing, props and decals, with no particles needed. The "Defeated" panel then draws over that frame.

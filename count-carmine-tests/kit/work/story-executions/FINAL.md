# Mini boss executions: the final storyboards

Six scenes. Each one plays when the hero's health reaches 0 while that mini boss is alive, and the "Defeated" panel follows it.
Each programmer builds one scene as `EXE.<type>` in the scene system that already exists (`work/scenes`: `blk_engine.js`, `blk_pz.js`,
`blk_scenes.js`). The model scene is `EXE.count`, and these scenes use its vocabulary. Sources: the animator, game-feel and character drafts.
Each scene names what it kept from which draft.

---

## Style guide (shared by the whole set)

**The owner's words.** "Claude adds a defeat animation from every mini boss and boss. For dracula he will suck your blood and throw your
body. The other bosses must be brutal." Brutal means weight, dread and finality. It never means gore.

**What only the Count does.** Only the Count grips the collar, lifts by hand, bites, drains blood into himself, throws the body across
the floor, or bows. No scene below repeats any of these.

**The set at a glance.** No cell repeats in any column.

| Boss | Verb | Peak (the only hit-stop of 0.1 s or more) | Hero's end pose | Sign-off |
|---|---|---|---|---|
| Gorrak | DRAG, then CHOP | the overhead axe on the hero's back (**the only overhead blow in the set**) | PRONE at his boots | wrenches the hook free and **roars** |
| Velisca | SUSPEND, then CONVERGE | four rays fire through the hero hanging in the air (**the only long airtime**) | SUPINE in a scorched ring | the sky runes die and fall like stones while she stands still |
| Golem | BURY | two boulders crash together over the hero | BURIED, only the boots show | stands as still as a statue while his core dims |
| Mortis | REAP, then RAISE | the green soul tears loose into his orb | STANDING, hunched, eyes glowing green | walks away, and the dead hero shambles after him |
| Sable | STILLNESS | the five cuts open, a heartbeat after he strikes | FOLDED (knees down, forehead on the floor) | a knife over his shoulder, then he **vanishes** |
| Champion | JUDGE, then BURN | the blood brand's pillar with the hero a black silhouette inside it | KNEELING and charred, never falls | turns his back on the kneeling body |

**Pacing.** Every scene uses the same five-part grammar:
1. **Fall** (0.00 to 0.25, shared beat 0).
2. **Trap.** The boss uses his own move to take the hero.
3. **Dread.** The one long hold of 0.4 to 0.6 s, on the big wind-up or a silence. The scene's biggest stillness comes right before its peak.
4. **Peak.** Exactly one, with hit-stop 0.12 to 0.14, `flash` 0.3 to 0.45 and `shake` 14 to 18.
5. **Aftermath and sign-off.** The last *event* (a new pose, a prop appearing or vanishing, a change of state) happens **at least 0.5 s
   before the end**, because the engine pulls the zoom and the black bars back by itself over the last 0.4 s. After that, only looping
   motion may go on: walking, breathing, embers, a cape.

**Clock and length.**
- `hst` (hit-stop) pauses the scene clock: `frame()` skips `step()` while `hst > 0`. Every time in this file is scene-clock time.
- On-screen length = `d` + the sum of every `hst`. That sum is capped at 0.25, and the on-screen length at **4.5 s**. Each scene states both.

**Camera.**
- Give the camera **targets**, not tweens: `SCN.z` (1.0 to 1.32), `SCN.fx` and `SCN.fy` (a world point). The engine eases toward them
  (rate `dt*7`, about 0.15 s), so a "snap" is not possible and none is asked for.
- The black bars are 46 px each. At zoom `z` the visible world band is `358/z` tall, centred on `fy`: ±156 at 1.15, ±143 at 1.25, ±136 at 1.32.
  Every tall beat below has been checked against this. The floor and the top of the action stay in the band.

**Colours.**
- Each scene is painted in its boss's colour:
  - Gorrak `#ff8a3a`
  - Velisca `#b08aff`
  - Golem core: `#5ae8e0` in phase 1, `#ff8a3a` in phase 2. Read it from `o.ph`. CORE below means this colour.
  - Mortis `#7dff9b`
  - Sable white `#ffffff`
  - Champion `#ff3a4a`
- White is for impacts and flashes. Red is for blood only.
- **Telegraph marks** (TELC):
  - The glyph (`!`, `!!`, `✦`) is **never** drawn in a scene.
  - The coloured outline and the ground marks under the boss (cracks or the rune circle) show **only on the one big wind-up before the
    peak**, as menace. That is `o.scTel = 1` (see Needs). The rest of the time it is `o.scTel = 0`.

**Blood.**
- Use the engine's `scBlood(c, x, y, n, vx)`, which gives `#ff2846` and `#c4142e` drops that fall and splat.
- At most **16 drops per event and 40 per scene**. Drops come only from the point of a blow, at the moment of the blow.
- At most one floor **pool** per scene: a flat ellipse, at most 18 x 4, `rgba(150,14,34,.75)`, growing as in `EXE.count`.
- Red `streak`s are allowed: they are the motion of a blow.
- Never: a wound drawn on the body, a weapon shown inside the body, or a part of the hero coming off.
- Every killing contact is hidden behind a blast, a beam, rocks or a flash, or happens unseen (Sable).
- On the volcano and crimson themes, red drops read poorly against red. Each blood event there also throws 4 white sparks. Check it on film.

**Sound.**
- `sfx('exe_<key>_<event>')`, once per event, never every frame. The keys are `war`, `arc`, `gol`, `nec`, `due` and `cha`.
- The Count's `exe_body` is reused for every body hitting the floor.

**Skipping.**
- Enter, or a tap, calls `scEnd(true)`. That runs the scene's `last()`: the boss goes to his final x, facing and state.
- The engine then sets `P.x = kx` and `P.scKO = ko`, and the "Defeated" panel opens.
- `last()` does not run on a natural end. **So the final beats must leave the boss exactly where `last()` puts him.**
- Under `noScene()` (tests) the scene never starts.
- Anything the scene draws itself (props, pools, rocks, the knife) vanishes when the scene ends, unless it is in the scene's `kd`/`kf`
  end drawing (see Needs). Each scene lists its `kd`/`kf`, and only the Golem *needs* it.

---

## Conventions for the programmers (shared by the whole set)

**Where the scene happens.**
- `y1` = the boss's floor (`c.y`, normally G). `hx` = the hero's x at t = 0. `ox` = the boss's x after placement.
- `d` = +1 when the hero is to the right of the boss, else -1. `x = ox + d*n` means n units from the boss towards the hero.
- **Floor rule.** If the hero died above `y1` (in the air or on a platform), beat 0 drops them straight down to `y1` at their own x
  (gravity, at most 0.3 s, `air:1`, `limp:.6`).
  - The engine keeps `P.y` where they died. So **`ko.y` = `(y1 - P.y)` + the pose's own `y`**, and every `scHero` call uses world y.
- **Placement and room.**
  - Every scripted x is clamped to [40, WW-40].
  - When a scene's layout does not fit, it **mirrors**: the boss goes to the other side of the hero and `d` flips. Each scene states the room it needs.
  - A boss that must move does it inside beat 0 with his own visible move (walk, roll, blink or dash), never with an invisible jump.
- **Minions** stay frozen where they are: the engine already does this.

**Beat 0 (0.00 to 0.25), the same in every scene unless the scene says otherwise.**
- **The boss** is reset in `go()`: `inv:0`, `roll:0`, `af:0`, `run:null`, `s:'idle'`, `f:d`, `scTel:0`, `scDn` unset.
  A boss caught mid-leap (above `y1`) drops to `y1` over 0.15 s with grey `debris` 6 as he lands.
  A boss caught mid-rush stops where he is.
- **The hero** sinks from the pose they died in into KNEEL (or SAG, where the scene says) over 0.25 s (ease), facing the boss
  (`f:-d`), with the floor rule above. Blink, hurt flicker, swing and skill poses are off (PZ does this).
- **Camera:** the scene's first `SCN.z`, `fx` and `fy`. The bars slide in by themselves.
- **At the end** (natural or skipped), `last()` and the final beat clear `scTel` and `scDn` on the boss, so the game draws him as before.

**The hero.**
- Poses are PZ objects set with `scHero(x, y, pose)` (feet at world x, y; see `blk_pz.js`).
- Every scene sets `nb:1`. Rotation is `rot` about `piv` units above the feet (default 30, the waist).
- Lying: `rot ±PI/2` and feet y = `y1 + 20`. `+PI/2` is face down, with the head towards the facing `f`. `-PI/2` is on the back, with the head away from `f`.
- **Where a lying body is.** With the default pivot, the x given to `scHero` stays at the **waist**. The head lies 22 from it (towards `f` face down,
  away from `f` on the back), the feet lie 30 the other way, and the chest lies about 3 from the waist on the head's side.
  Every "x" given below for a lying hero is that waist x.
- Named poses (starting values, tune on film):
  - **KNEEL** `{legs:[-1.15,1.55,.45,2.1], lean:.28, ang:1.35, limp:.25}`: weapon tip on the floor (as in `EXE.gen`).
  - **SAG** `{legs:[-.3,.3,.35,.2], lean:.15, ang:.9, limp:.2}`: a staggering stand.
  - **SLUMP**: KNEEL with `lean:.42, ang:1.0, limp:.6`.
  - **PRONE** `{rot:PI/2, limp:1, shut:1, ang:1.4}` with feet at `y1+20`.
  - **SUPINE** `{rot:-PI/2, limp:1, shut:1, ang:1.4}` with feet at `y1+20`.
  - **HANG** `{air:1, limp:1, legs:[.15,.35,-.1,.5], lean:.1, ang:1.45}`: in mid-air, toes down.
- **Reach.** An arm is about 13 long. `hand` is measured from the front shoulder `(3.9,-38.6)` and `back` from the back shoulder
  `(-3.9,-38.9)`, in body units. Keep every `hand`/`back` target within 13 of its shoulder: further, and the arm breaks.
- The weapon stays in the hand unless a beat drops it (`nw:1` plus a drawn weapon prop, `weapon2(x,y,ang,P.w)`).
  - Fists (`c.w==='fists'`) drop nothing.
  - The bow and the daggers drop like any weapon.

**The boss.**
- He is drawn by the game (`drawE`) in the state the scene sets.
- Each scene's `tick` does these chores:
  - set `o.px = o.x` **before** moving `o.x` (otherwise the walk cycle never plays);
  - count `o.af` down itself (`o.af = Math.max(0, o.af - dt)`): the swing arc needs it;
  - set `o.y = y1`.
- The Golem's raised arms need `o.mv = MV.smash` (or `MV.boulder`) with `o.s = 'wind'`.
- **Visual-only circles** are drawn by `drawZone(z)` with a zone object that is **not** in `zones`: `{x, r, c, t, m}`.
  `t` counts down from `m` to 0 (the fill is `1 - t/m`). Never set `done` (that is the burst look). Add `air:1, y` for a circle in the air.
- Afterimages of a boss are copies drawn with `drawE({...o, x, f, inv:0, hf:0})` at alpha .3 or .14. Do not use `ghosts`: those rise and fade like a slain foe.

---

## 1. Gorrak the Warlord: "The Chain and the Axe"

**The image:** the axe held high over Gorrak's horns, edge glowing, the red outline pulsing. The chain runs down to the hero lying face
down at his boots, one arm stretched along the floor towards their own weapon, which lies just out of reach beside his foot.

**Built from:**
- **Character:** the core (hook, yank, drag, the reach for the weapon, the hook torn free, the roar).
- **Animator:** the dread on the axe (light gathering at the head) and the streak along the blade's path.
- **Game-feel:** the blast-and-cracks contact.
- **Cut:**
  - the animator's swing over his head and the double slam (too like the Count's throw, and 0.5 s too long);
  - the torn cape scrap (too small to read);
  - the "taut solid chain" (the hook drawing stays as the game draws it).

**Length:** `d` 4.1, with hit-stops .06 + .14 = .20, so **4.3 s** on screen.

**Placement:**
- `D = |hx - o.x|`.
- If `D < 140`, Gorrak steps back (walk, `o.px` set) to `hx - d*140` over 0.00 to 0.25.
- If `D > 460`, he walks in to `hx - d*460` over the same time.
- Otherwise he stays.
- If stepping back would leave the arena, mirror.
- The hook's flight (0.2 s) and the drag (0.45 s) take fixed times whatever the distance.

| t | Hero | Gorrak | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, into KNEEL facing him (`f:-d`). | `idle`, `f:d`, `scTel:0`. | z 1.12, fx between them, fy `y1-60`. | | |
| 0.20 | Head up (`lean` .28 to .15). | `s:'wind'`, `tel:'w'` (arm cocked). | | | `exe_war_hook_wind` (chain rattle) |
| 0.40 | | Throw: `s:'idle'`, `af:.15`, `scDn:0` (a rising flick). | | The hook: `MSK.hook.dr({own:o, dir:d, x, y:y1-30}, '#ff8a3a')`, with x linear from `ox+d*24` to `hx` over 0.20 s. Its dashed chain comes from his hand. | `exe_war_hook_throw` |
| 0.60 | **Caught.** Yanked off the knees: `rot` 0 to +PI/2, `piv:8`, over 0.15 s (eOut). Face down, head towards him. | | `shake 8`. | `hst .06`, `impact(hx, y1-30, '#ff8a3a')`, `spark(...,'#ffffff',6)`, `scBlood(c, hx, y1-30, 4, -d*60)`. | `exe_war_hook_bite` |
| 0.75 to 1.20 | **Dragged** head first: x from `hx` to `ox+d*90`, ease-in (accelerating). The head ends at `ox+d*68`. PRONE (feet `y1+20`), `limp:1`. | `af:.15` at 0.75 (the haul). | fx follows the hero at 60%. | Hook x = the hero's chest x. Dust (`scPart` kind `dust`) at the hips every 0.05 s. 2 orange sparks at the weapon hand every 0.05 s (a weapon scraping). The **smear**: a dark line (`rgba(122,16,16,.45)`, w 3, at `y1-1`) from `hx` to the chest. | `exe_war_drag` (0.45 s) |
| 1.20 | Stops with a jolt (overshoots 3 towards him, settles in 0.08 s). The weapon skids out of the hand (`nw:1`): a prop slides 0.15 s to lie flat at `ox+d*48`, between his front boot and the hero's head. | **Big wind-up:** `s:'wind'`, `tel:'r'`, `scTel:1` (red outline and ground cracks, no glyph). The axe goes overhead. | z 1.25, fx `ox+d*45`, fy `y1-80`. | `shake 5`, dust at the head. | `exe_war_heave` (grunt, the haft creaks) |
| 1.30 to 1.95 | **The reach** (the dread). The weapon arm sweeps from limp (hand at the side) to stretched past the head towards the prop: `hand:[4,-52]`, 13 straight along the body from the shoulder (in PRONE, body-up points at him), ease. The fingertips end at about `ox+d*68`, 20 short of the weapon. They tremble ±1 at 18 Hz. With fists, the hand claws towards his boot instead. | Holds and trembles (drawE's own wind tremble). The banner waves. | Holds. | A `halo` at the axe head (about `ox-d*4*1.75`, `y1-70*1.75`) grows from r 6 to 22. Embers at twice the rate. | `exe_war_breath` (low rumble, near silence) |
| 1.95 | | **Chop:** `s:'idle'`, `af:.15`, `scDn:1` (forced downward). `eSwing` draws the arc while `af` runs from .15 to 0, so the blade comes down over 1.95 to 2.10. | | `streak(ox-d*10, y1-140, chestX, y1-12, '#ff8a3a', 9, .3)`, where chestX = `ox+d*88`. | |
| 2.07 | **Contact** when `af` is about .03 (the blade near the end of its arc, low in front), hidden by the blast. The hit-stop freezes that frame, `af` included. Check on film that the arc ends on the back at chestX; if it ends short, move the drag's end, not the timing. The body bounces (feet y +20, to +14, to +20 over 0.15 s). The reaching hand drops (`hand` cleared, so it goes limp). | | `shake 18`, z 1.32, then 1.15 at 2.20. | **Peak:** `hst .14`, `flash .4`, `blast(chestX, 64, '#ff8a3a')`, `cracks.push({x:chestX, y:y1, l:3, big:1})`, a big white `impact`, `scBlood(c, chestX, y1-12, 14, 0)` in an upward fan, 16 orange sparks. The pool starts growing under the chest. | `exe_war_chop` (whoosh, crunch, rock splitting) |
| 2.15 to 2.55 | Still. | `af` runs out, then `idle` at 2.45. | | | |
| 2.60 | Jerks 4 towards him as the hook tears free, then settles over 0.1 s. | `af:.12`, `scDn:0` (the pull). | | The hook flies from the chest back to his hand in 0.25 s, then is no longer drawn. `scBlood(c, chestX, y1-14, 4, -d*90)`. | `exe_war_rip` |
| 2.95 | Still. | **Roar:** `s:'roar'` (his orange rings) until 3.55, then `idle`. | `shake 10`. z 1.12, fx `ox+d*50`, fy `y1-70`. | `ring(o.x, y1-60, 160, '#ff8a3a')`, 24 orange sparks from the floor around him. | `exe_war_roar` |
| 3.60 to 4.10 | Held picture: the hero face down at his boots, the weapon out of reach, the smear behind. | `idle` (from 3.55), breathing. | | | |

**End state (also `last()`):**
- `ko` = PRONE `f:-d`, with `y` set by the floor rule. `kx = ox + d*86` (after the jerk at 2.60).
- Gorrak at `ox`, `f:d`, `s:'idle'`, `af:0`.
- `kd`: the smear line from `hx` to the chest, the pool, and the weapon prop flat at `ox+d*48`.
**Needs (see the list at the end):** new 1 (`scTel`), new 2 (`scDn`, the chop), new 4 (`kd`, nice to have). Existing: `MSK.hook.dr`, `blast`, `cracks`, `scBlood`, `weapon2`.

**Sounds:**
- `exe_war_hook_wind`: a chain rattling up
- `exe_war_hook_throw`: a chain whipping out
- `exe_war_hook_bite`: a hook clanking home, with a grunt
- `exe_war_drag`: gravel scraping under a rattling chain, 0.45 s
- `exe_war_heave`: a deep grunt and a creaking haft
- `exe_war_breath`: a low rumble under near silence
- `exe_war_chop`: a heavy whoosh, then a crunch and splitting rock
- `exe_war_rip`: a chain jerked back
- `exe_war_roar`: a war roar over hissing lava

---

## 2. Archmage Velisca: "Star of Rays"

**The image:** the hero hanging limp in mid-air over her purple well, at the centre of a star of four red aim lines from four runes in the
night sky, a heartbeat before they fire.

**Built from:**
- **Character:** the core (the lift by the well, four sky runes, four aim lines, the lock, the fire, the runes falling dead).
- **Animator and game-feel:** the well **caving in** to slam the body down (her well's own ending), the smoke from the body, and the bounce.
- **Cut:**
  - the animator's compressing ring of eight runes (the third circular effect in one scene, and costly);
  - game-feel's blink over the body;
  - her turning away (the Champion's sign-off).

She never comes within 180 of the hero.

**Length:** `d` 4.25, with hit-stop .12, so **4.37 s** on screen.

**Placement:**
- She must stand 180 to 320 from the hero.
- If not, at 0.10 she **blinks** to `hx - d*240` (mirror past a wall). Use her `MV.blink` look: `spark` 20 and a purple `blasts` ring (r 34, then r 44) at the old spot and at the new one.
- She needs 200 clear on the far side of the hero for the runes.

| t | Hero | Velisca | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, KNEEL facing her. | `idle`, `f:d`, `scTel:0`. | z 1.08, fx between them, fy `y1-70`. | | |
| 0.10 | | Blink, if needed. | | (as above) | `exe_arc_blink` (only if she blinked) |
| 0.30 | | **Casts:** `s:'wind'`, `tel:'s'`, `scTel:1` (her purple rune circle and pillar are her casting look; no glyph). The orb blazes. | | The **well**: `drawZone({x:hx, r:85, c:'#b08aff', t, m:2.6})` with `t` counting from 2.6 down to 0, visual only, filling. 30 motes a second spiral from its rim to its middle (`scPart` kind `mote`, as `MV.well` does). | `exe_arc_well` (a low suck of air, rising) |
| 0.50 to 1.30 | **Lifted:** feet from `y1` to `y1-90` (ease). The pose blends KNEEL to HANG, `limp` .25 to 1, `rot` drifting 0 to -.15. From 1.30: a bob of ±2 at 3 Hz. | Holds. | z 1.15, fx `hx-d*35`, fy `y1-130`. The band is then 85 to 395: it holds the floor and the runes. | Purple motes rise from the well to the feet. | `exe_arc_lift` (a warbling float) |
| 1.30 to 1.54 | Hangs, turning a little. | Holds. | | **Four runes** pop in, one every 0.08 s, at x = `hx` + (-170, -65, +65, +170) and y = `y1-235`, `y1-255`, `y1-255`, `y1-235`. Each is her miniExtra rune at twice the size (a diamond 6 x 9.2, `#b08aff`, dark outline, white glint) with a `halo` of 18 and a `ring` of 16 as it appears. | `exe_arc_rune` (once per rune: a glass chime, rising) |
| 1.50 to 2.10 | | | | **Aim lines:** `MSK.ray.dr(a, '#b08aff')` from each rune with `a = {x, y, an, w:1, fi:0}`, which gives the dashed purple aiming look. `an` points at the chest (`y` - 33 of the hanging feet), plus a wobble of `.08*sin(T*5+i)`. | `exe_arc_aim` (a thin whine) |
| 2.10 to 2.50 | **The dread:** still. The head lifts (`lean` .1 to -.1). | | | **Lock:** `w:.4` on all four (the red pulsing look). The wobble stops. | `exe_arc_lock` (one high tone; the hum cuts out) |
| 2.50 | **Hit:** it arches. `rot -.35`, `piv:33`, arms flung wide (`ang:-1.2`, `back:[-12,-49]`), legs `[-.4,.2,.4,.2]`, eased in over 0.1 s. It sags back to HANG from 2.65 to 2.85. | | `shake 14`. | **Peak:** `fi:1`, `l:.25` on all four. The fired look carries each beam through the hero to the floor. `hst .12`, `flash .35`, a big white `impact` at the chest, `ring` 60 (`#b08aff`) and 35 (white) at the chest, 24 purple sparks, `scBlood(c, chest, 8, 0)`. A small `blast` (r 28, purple) where each beam meets the floor. | `exe_arc_rays` (four layered zaps and a boom) |
| 2.75 to 3.40 | Smoking. | | | A dark puff (`scPart` kind `dust`, `rgba(40,30,60,.5)`, `vy -40`) from the chest every 0.08 s. | |
| 2.90 | **The well caves in.** The body is pulled down: feet from `y1-90` to `y1` in 0.16 s (ease-in, fast), turning to SUPINE (`rot -.35` to -PI/2) on the way. | `s:'rec'`: the staff comes down. This gesture drops them. | | The well flashes and stops drawing. | `exe_arc_cave` (air rushing down) |
| 3.06 | **Lands.** Bounces once (feet y +20, to +14, to +20 over 0.18 s), then lies still. | | `shake 16`. z 1.18, fx `hx-d*90`, fy `y1-70`. | `blast(hx, 85, '#b08aff')`, `cracks` big at `hx`, dirt `debris` 10, `scBlood(c, hx, y1-10, 4, 0)`. | `exe_body` |
| 3.10 | | `s:'idle'` from 3.25, facing the body. Her own three rune stones keep circling. | | **The lights go out.** The four runes turn grey (`#6a5a8a`, no halo) and fall like stones, spinning: `vy` 350 at the start, gravity 760. Each lands (about 3.60) with a tick and 3 purple sparks, then winks out 0.15 s later (all gone by 3.75). | `exe_arc_runes_fall` (ticks of stone) |
| 3.75 to 4.25 | Held picture: on the back in the scorched ring, smoke thinning. | Still, watching. | | | |

**End state (also `last()`):**
- `ko` = SUPINE `f:-d` (head away from her), with `y` set by the floor rule. `kx = hx`.
- Velisca at her (blink) spot, `f:d`, `idle`.
- `kd`: a scorch ellipse under the hero (rx 50, ry 6, `rgba(42,24,56,.55)`).
**Needs (see the list at the end):** new 1 (`scTel`), new 4 (`kd`, nice to have). Existing: `MSK.ray.dr` (all three looks), `drawZone`, `blast`, `cracks`, `scPart`.

**Sounds:**
- `exe_arc_blink`: an arcane pop
- `exe_arc_well`: a low suck of air, rising
- `exe_arc_lift`: a warbling float
- `exe_arc_rune`: one glass chime (four calls, rising)
- `exe_arc_aim`: a thin whine
- `exe_arc_lock`: a single high tone over sudden silence
- `exe_arc_rays`: four layered zaps and a boom
- `exe_arc_cave`: air rushing down
- `exe_arc_runes_fall`: small stones ticking on the floor

---

## 3. The Quarry Golem: "The Cairn"

**The image:** two grey boulders crashing together over the hero lying on their back. The golem's arms are still raised, his core blazes, and
only the hero's boots stick out from under the stone.

**Built from:**
- **Character:** the core (the golem never touches the hero; his rockslide rolls in from both sides; the thrown boulder caps the heap; the boots twitch).
- **Animator and game-feel:** the pillar bursting under the hero (his pillars move), cut down to a **low** knock-back. Velisca owns the airtime.
- **Animator:** the core flare as his "face".
- **Cut:**
  - the high launch and the fist smash (a third airborne scene, and a second downward blow);
  - the sword planting on the cairn (it fails for the bow, the daggers and the fists);
  - his turning away.

**Length:** `d` 4.2, with hit-stops .05 + .12 = .17, so **4.37 s** on screen.

**Placement:**
- He must stand 90 to 200 from the hero.
- If not, he **rolls** (`roll:1`: dGolem's ball with its spinning core) to `hx - d*130` from 0.00 to 0.50. He unrolls at 0.50 with grey `debris` 10, `shake 10` and `exe_gol_roll`.
- The hero is knocked 48 away from him, so the scene needs 48 + 60 of room beyond the hero. If that is missing, mirror.

| t | Hero | Golem | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, KNEEL facing him. | `idle`, `f:d`, `scTel:0` (or rolling). | z 1.1, fx between them, fy `y1-65`. | | `exe_gol_roll` (only if he rolls) |
| 0.55 | Jolts (`lean` +.1 for 0.1 s). | **Stamp:** `s:'rec'` for 0.2 s. | `shake 10`. | Grey `debris(o.x, y1, '#777777', 10)`. Extra core `halo` pulse. A warning circle under the hero (`drawZone({x:hx, r:42, c:CORE, t, m:.4})`, `t` from .4 down to 0, visual only). | `exe_gol_stamp` |
| 0.95 | **Knocked down.** A low arc away from him: feet to `hx+d*48`, peak 34 high, over 0.35 s. `rot` 0 to -PI/2 (onto the back), `air:1`, `limp:1`. | `idle`. | `shake 12`. | **Pillar:** a stone column at `hx` (scene-drawn: `rr` 30 wide, `lg('#a8aeb6','#5c626a')`, outline `#14181c`, two crack lines `#3a4046`) shoots from 0 to 60 high in 0.07 s. With it, `pillar(hx, y1+2, 40, 120, CORE, .8)`. `hst .05`, grey `debris` 14, `scBlood(c, hx, y1-30, 5, d*60)`. | `exe_gol_pillar` |
| 1.30 | **Lands** SUPINE (`f:-d`, so the feet point at him). Bounces 4. | | `shake 8`. | Dust. The pillar sinks back into the floor (1.20 to 1.60), shedding grey `debris`. | `exe_body` |
| 1.45 to 1.85 | The back arm rises weakly at the sky: `back` from limp to `[9,-36]`, 13 forward of the back shoulder (in SUPINE, body-forward points up), trembling ±1. | | | | |
| 1.50 | | **Arms up:** `s:'wind'`, `mv:MV.smash`, `tel:'r'`, `scTel:1` (red outline and cracks). | z 1.15, fx `hx+d*20`, fy `y1-70`. | Core `halo` at the core (`o.x + o.f*2`, `y1-55`) grows to 1.8x. Two **rocks** appear in their warning look (`MSK.rock.dr({x, y:y1-16, w:.3, rot:0, vx}, CORE)`: shaking, red halo) at the band's two edges, 26 inside: `SCN.fx ± (W/2/1.15 - 26)`. | `exe_gol_loose` (rock cracking high above) |
| 1.85 | | **Arms crash down:** `s:'rec'`, then `idle` at 2.05. | `shake 12`. | The rocks roll (`w:0`, `vx` towards the hero, `rot += dist/16`). Each moves at its distance divided by 0.6, so they arrive together. The rock on his side passes in front of him (drawn in `fr`). Each throws 1 grey `debris` every 0.05 s. | `exe_gol_rumble` (two rumbles converging) |
| 2.45 | **Crushed.** The rocks meet over the chest, at chestX ± 14 (chestX = the waist x + d*14), at `y1-16`, each drawn 1.25x. They cover from `x-d*20` to `x+d*48` (x = the waist), so the head, the torso and the raised arm are hidden (`back` cleared). The shins and boots, at `x-d*20` to `x-d*30`, show on his side. | | `shake 18`. | **Peak:** `hst .12`, `flash .3`, a big `impact(chestX, y1-20, CORE, 1)`, grey `debris` 20, 8 dust puffs, `scBlood(c, chestX, y1-30, 6, 0)` squirting up between the rocks. | `exe_gol_crash` |
| 2.70 | Hidden. | `s:'wind'`, `mv:MV.boulder`, `scTel:0`. | | A boulder (`drawShot({kind:'boulder', x, y, vx:0, vy:0})`) sits in his raised fist at `o.x + o.f*82`, `y1-97`. | `exe_gol_lift` (stone scraping) |
| 3.00 | | `s:'rec'`: the throw. | | The boulder arcs onto the top of the heap (chestX, `y1-42`) in 0.30 s, spinning. | |
| 3.30 | **The boots twitch** once (`legs` knees +.35 and back over 0.2 s), then never move again. | `idle`. | `shake 12`, z 1.1. | Grey `debris` 10 and dust. | `exe_gol_cap` (a heavy thud) |
| 3.50 to 4.20 | Held picture: the cairn and the boots. | **Sign-off:** stands as still as stone. The core `halo` swells twice (3.5, 3.85) and settles back to normal. The shards keep orbiting. | | | `exe_gol_hum` (a low core pulse, dying away) |

**End state (also `last()`):**
- `ko` = SUPINE `f:-d`, with `y` set by the floor rule. `kx = hx + d*48`.
- The golem at `ox`, `f:d`, `idle`, `roll:0`.
- **`kf` (required):** the two rocks at chestX ± 14, `y1-16` (fixed `rot`, `w:0`, 1.25x), and the boulder at chestX, `y1-42`, all drawn **over** the hero.
- Fallback if the end drawing is not built: the rocks crumble to grey `debris` from 3.80 and the hero is left lying in the open. This is weaker; build `kf`.
**Needs (see the list at the end):** new 1 (`scTel`), **new 4 (`kf`, required)**. Existing: `MSK.rock.dr`, `drawShot` (`boulder`), `drawZone`, `pillar`, `o.mv = MV.smash`/`MV.boulder`, and `roll`.

**Sounds:**
- `exe_gol_roll`: a rolling stone rumble
- `exe_gol_stamp`: a deep stone thud
- `exe_gol_pillar`: rock bursting upward
- `exe_gol_loose`: rock cracking high above
- `exe_gol_rumble`: two rumbles converging
- `exe_gol_crash`: two boulders smashing together
- `exe_gol_lift`: stone scraping
- `exe_gol_cap`: a heavy thud
- `exe_gol_hum`: a low core pulse dying away

---

## 4. Mortis the Necromancer: "The Dead Answer"

**The image:** the hero's body jerking back up onto its feet in three snaps, hunched, arms hanging, two green lights for eyes, and then
shambling after Mortis as he walks away. His phase line is "The dead answer!".

**Built from:**
- **Character:** the core (skulls diving in, the soul copy pulled into the orb, the rise in three jerks, the shamble after him).
- **Animator:** the bone walls closing the hero in first, and the stillness before the twitch of life.
- **Game-feel:** the green rings when the orb swallows the soul.
- **Cut:**
  - the animator's wraiths and the crucifix lift (a lift by hand is the Count's, and the wraiths are a third creature to build);
  - the bone ribs over the cage (too thin to read);
  - the soul wisp's eye dots.

The body never leaves the ground until it is raised.

**Length:** `d` 4.3, with hit-stops .04 + .08 = .12, so **4.42 s** on screen.

**Placement:**
- He must stand 140 to 300 from the hero.
- If not, at 0.10 he **blinks** (the `MV.blink` look in `#7dff9b`) to `hx - d*200` (mirror past a wall).
- The cage needs the hero at least 60 from the arena's ends. If they are closer, the cage stands 60 in and the hero is inside it all the same.
- He needs 60 of room behind him for his walk.

| t | Hero | Mortis | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, KNEEL facing him. | `idle`, `f:d`, `scTel:0` for the whole scene (a purple circle would be the wrong colour). | z 1.1, fx between them, fy `y1-60`. | | |
| 0.10 | | Blink, if needed. | | | `exe_nec_blink` (only if he blinked) |
| 0.25 | | **The call:** `s:'wind'`, `tel:'s'`. The orb blazes. | | A green `pillar(o.x, y1+2, 65, 90, '#7dff9b', .3)` under him (scene-drawn, in place of the hidden purple circle). | `exe_nec_call` (low whispering) |
| 0.35 | Flinches (`lean` .28 to .1 to .28 over 0.2 s). | | `shake 6` at 0.60. | **The cage:** two `MSK.bwall.dr` drawings at `hx ± 36`. The warning line shows from 0.35 to 0.60. They rise over 0.12 s (the scene drives `w`, `m` and `l`). Bone `debris(x, y1, '#e8f0e0', 10)` at each. | `exe_nec_bones` (bones cracking up out of the earth) |
| 0.70 to 1.05 | Head follows the skulls. | Holds. | z 1.2, fx `hx-d*40`, fy `y1-60`. | **Three skulls** (`MSK.skull.dr({x, y}, '#7dff9b')`) leave the orb (about `o.x+d*30`, `y1-75`), arc over the wall and circle the hero's head at r 26 and 6 rad/s, 120° apart. A green mote trails each (`scPart` kind `mote`). | `exe_nec_skulls` (three wails) |
| 1.10, 1.22, 1.34 | Each skull dives into the chest: a jolt back of `rot -.12` (`piv:8`), adding up to -.36. The arms sag more. After the third, `shut:1`. | | `shake 5` each. | Each hit: `impact(chest, '#7dff9b')`, 5 white sparks, `scBlood(c, chest, 3, ±60)` (alternating sides). The third also gets `hst .04`. | `exe_nec_skull_hit` (×3, a hollow crunch) |
| 1.50 to 2.30 | **The soul torn out.** The body arches back (`rot -.36` to -.55, `lean -.2`). Over it, a **soul copy** of the hero (see the drawing note below) peels upwards and is pulled along a curve into the orb (ease-in). On the way it stretches (`sx` 1 to 1.5, `sy` 1 to .6) and shrinks to .3. Its back hand trails towards the body (`back:[-13,-30]`), as if clinging. | Holds the wind. | z 1.25, fx between the chest and the orb, fy `y1-70`. `shake` 2 rising to 6. | The **tendril:** 3 jittered green `streak`s from the chest to the copy (w 3, t .12), re-issued every 0.06 s. Green motes flow along it. | `exe_nec_soul_rip` (a long ghostly inhale, rising) |
| 2.30 | It goes still. `pal` 0 to 1 over 0.3 s (the body is empty). | **Swallows:** `s:'roar'` (green rings) until 2.90. | `flash .2`. | **Peak:** `hst .08`, `ring(orb, 50, '#7dff9b')`, `ring(orb, 30, '#ffffff')`, 18 green sparks, and a `halo` of 40 at the orb that fades over 0.4 s. | `exe_nec_swallow` (a gulp and a choral hit) |
| 2.45 to 2.70 | The empty body pitches forward to PRONE (`rot -.55` to +PI/2, `piv:8`, ease-in). It lands at 2.70. | | `shake 6`. | The walls crumble at 2.60: 12 bone `debris` each, `l` down to 0 within 0.15 s. Dust where the body lands. | `exe_nec_crumble`, `exe_body` |
| 2.70 to 3.00 | **Stillness.** Nothing moves. At 2.95 the pose is re-expressed with `piv:0` (the feet): the feet x and y are chosen so that the body is drawn exactly where it lies, with no visible jump. | `idle`, then at 2.95 `s:'wind'` again (the orb flares). | | | |
| 3.05, 3.25, 3.45 | **Raised** in three jerks. Each snaps in 0.08 s (eOut) and holds. The pivot is the feet (`piv:0`), so the body swings up stiffly like a plank. `rot` +PI/2 to +.9, then to +.35, then to 0. The feet stay on the floor: about `y1+6` while lying, so the body rests on the floor line, easing to `y1` standing. Tune it on film. At the last jerk: legs `[0,.15,.05,.2]`, `lean:.45` (hunched), `limp:1` (the arms hang). | Holds the wind. | `shake 3` each. z 1.3 on the head at 3.45. | Each jerk: a green spark at the hips and one at the neck. | `exe_nec_raise` (×3, a bone crack) |
| 3.45 | **Eyes:** `eg:'#7dff9b'` (two glowing dots). | | | | `exe_nec_eyes` (a low hum) |
| 3.55 | Sways (`rot` ±.03 at 2 Hz). | `s:'idle'`. Turns his back (`f:-d`) and walks away at 60 a second (walk cycle via `o.px`). | z 1.15, fx `hx-d*60`, fy `y1-60`. | | |
| 3.75 to 4.30 | **Shambles after him:** 25 a second towards `-d` (already its facing). A limping bob of `y` ±2 at 3 Hz, with small strides (`legs` alternating `[-.3,.2,.3,.4]` and its mirror at 1.5 Hz). | Walking. | | | `exe_nec_shamble` (dragging steps) |

**Drawing the soul copy.** This works like `scGhosts`:
- Save `PZ`.
- Set `PZ` to the current pose plus `{a:.5, nw:1, sx, sy}`, with an offset so the copy's waist sits on its path point.
- Draw a green `halo` of 30 under it, then call `drawP()` with `globalCompositeOperation = 'lighter'`.
- Restore `PZ`.

This is one extra `drawP` per frame for 0.8 s. No new hero code is needed.

**End state (also `last()`):**
- `ko` = `{legs:[0,.15,.05,.2], lean:.45, limp:1, pal:1, eg:'#7dff9b', nw:0, f:-d}` (standing), with `y` set by the floor rule. `kx = hx - d*14`.
- Mortis at `ox - d*45`, `f:-d`, `idle`. The walk is looping motion: the last event, the shamble's start, comes 0.55 s before the end.
- `kd`: none needed.
**Needs (see the list at the end):** new 1 (`scTel:0`), new 3 (`eg`, also in `ko`). Existing: `MSK.bwall.dr`, `MSK.skull.dr`, `scGhosts` technique, `PZ` `piv`/`pal`/`sx`/`sy`.

**Sounds:**
- `exe_nec_blink`: a ghostly pop
- `exe_nec_call`: low overlapping whispers
- `exe_nec_bones`: bones cracking up out of the earth
- `exe_nec_skulls`: three rising wails
- `exe_nec_skull_hit`: a hollow crunch with a hiss
- `exe_nec_soul_rip`: a long ghostly inhale, rising
- `exe_nec_swallow`: a gulp and a choral hit
- `exe_nec_crumble`: bones clattering down
- `exe_nec_raise`: one dry bone crack
- `exe_nec_eyes`: a low green hum
- `exe_nec_shamble`: dragging steps

---

## 5. Sable the Masked Duelist: "Already Cut"

**The image:** Sable standing with his back to the hero, rapier lowered, red scarf moving. The hero is still on their feet behind him, five
thin red lines glowing across their body, in total silence, a heartbeat before the lines burst.

**Built from:**
- **All three drafts:** the delayed cut with his back turned.
- **Animator:** the hero stays standing through the cuts, and the knife thrown over the shoulder as a calling card.
- **Character:** the salute, the feint and laugh, the fifth line across the whole screen, and the silence.
- **Game-feel:** the flick that releases the cuts.
- **Cut:**
  - game-feel's three opening knives (nothing is stuck in the hero);
  - his walking away (Mortis's sign-off);
  - the 1.2 px hairlines (unreadable). The lines use the engine's `scSlit` glow instead, which is about 6 px wide on screen.

**Length:** `d` 3.9, with hit-stops .06 + .10 = .16, so **4.06 s** on screen.

**Placement:**
- He starts 90 from the hero.
- If he is farther than 140, he **dashes** there (0.00 to 0.25, `s:'run'`, two afterimage copies at alpha .3 and .14).
- If he is nearer than 60, he hops back.
- He reappears at `hx + d*80`, beyond the hero. If that is past a wall, he reappears at `hx - d*80` instead, still facing away.

| t | Hero | Sable | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, but **SAG**: the hero stays standing, swaying (`lean` ±.04 at 1.5 Hz), facing him. | `idle`, `f:d`, `scTel:0` for the whole scene. Dash or hop if needed. | z 1.15, fx between them, fy `y1-45`. | | `exe_due_dash` (only if he moved) |
| 0.25 | | **Salute:** `s:'wind'`, `tel:'w'` (rapier raised to the mask; with no marks it reads as a salute). | | A glint (`star4`) at the rapier tip. | `exe_due_salute` (a thin steel ring) |
| 0.55 | **Flinches:** `lean:-.25`, back hand thrown across the face (`back:[6,-46]`), `ang:-.8`. Holds 0.3 s, then lowers, trembling. | **Feint:** a jerk 18 forward in 0.07 s with `af:.12` (the crescent stops 20 short of the face), then a hop back 40 over 0.2 s. | | | `exe_due_feint` (a swish); `exe_due_laugh` at 0.85 (a short dry laugh) |
| 1.05 | Wide awake, still. | **Vanishes:** `inv:1`. | z 1.3, fx `hx`, fy `y1-32`. | 14 white sparks and a white `blasts` ring (r 30) at his chest. | `exe_due_vanish` (a breath, then the sound drops away) |
| 1.20 to 1.41 | **No reaction at all.** Frozen in SAG; the sway stops. | Unseen. | | **Four cuts**, 0.07 s apart: white `streak`s 80 long (w 5, t .22) through points on the hero at angles and heights above the feet of -35° at 40, +40° at 28, -70° at 35 and +15° at 20. Each gets a small white `impact`, and an afterimage copy of Sable (alpha .3, fading over 0.12 s) at the streak's far end, facing along it. | `exe_due_cuts` (four rapid whispers) |
| 1.52 | Frozen. | Unseen. | | **The fifth line:** one horizontal white `streak` across the whole visible band at chest height (`y1-33`), w 2.5, t .35. `hst .06`. | `exe_due_line` (a high, clean ring) |
| 1.65 | Frozen. | **Reappears** at `hx + d*80`, **facing away** (`f:d`), `s:'rec'` (rapier low). | z 1.3, fx `hx+d*40`, fy `y1-38`: both figures in view. | A small white spark ring at his feet. | `exe_due_appear` (one soft step) |
| 1.70 to 2.30 | **The silence** (the dread). Five glowing lines fade in on the body along the five cut angles: `scSlit({x, y, a}, 13, alpha 0 to 1, '#ff3050', 2)`. Each has a red `halo` of 6, pulsing. | Still, back turned. Only the scarf moves. | Holds. | | `exe_due_heartbeat` once at 2.00 |
| 2.30 | | **Flick:** `af:.12`, `scDn:0`, without turning. | | `scBlood(c, tip, 8, d*80)` off the blade tip, behind him. | `exe_due_flick` (a wet flick and a steel ring) |
| 2.35 | **The cuts open.** The lines flash white for 0.05 s, then each becomes a red `streak` along its own line (`#ff3050`, w 5, t .3). | | `shake 10`. | **Peak:** `hst .10`, `flash .15`, 3 drops sprayed along each line's normal (15 in all). | `exe_due_bloom` (all the slices at once, heavy) |
| 2.45 to 2.70 | The knees go: SAG to KNEEL (ease-in), `lean:.45`, `limp:1`. | | | | |
| 2.70 to 3.05 | **Folds** forward about the knees: `rot` 0 to +1.15, `piv:8`, ease-in. The forehead reaches the floor at 3.05. | | `shake 6`. | Dust 4. A small pool under the head. | `exe_body` |
| 3.05 to 3.30 | Still. | Without turning, flicks one knife back over his shoulder. | | The knife flies up 60 and down, spinning, then sticks in the floor beside the hero's head at `hx-d*40`, `y1-6`, standing at 50°. It is drawn **still**, like the knives `drawE` puts in a foe (`o.stuck`): blade `#e8f0ff` 9 x 2.4, guard `#caa24a`, grip `#3a2414`, at about 1.5x. Not the `knife` shot drawing, whose 46-long motion trail is wrong for a still knife. 3 white sparks and a `star4` glint. | `exe_due_card` (a whip, then a thunk) |
| 3.40 | Held picture to 3.90: the folded body and the knife. | **Vanishes:** `inv:1`, 14 white sparks. | z 1.15. | | `exe_due_vanish` |

**End state (also `last()`):**
- `ko` = **FOLD** `{legs:[-1.15,1.55,.45,2.1], rot:1.15, piv:8, lean:.45, limp:1, shut:1, f:-d}`, with `y` set by the floor rule. `kx = hx`.
- Sable at `hx + d*80` (or the mirrored spot), `inv:1`.
- `kd`: the stuck knife and the small pool.
**Needs (see the list at the end):** new 1 (`scTel:0`), new 2 (`scDn`, the flick), new 4 (`kd`, nice to have). Existing: `scSlit`, `streak`, afterimage copies, `inv`.

**Sounds:**
- `exe_due_dash`: a swift rush of air
- `exe_due_salute`: a thin steel ring
- `exe_due_feint`: a swish
- `exe_due_laugh`: a short dry laugh
- `exe_due_vanish`: a breath, then near silence
- `exe_due_cuts`: four rapid whispers
- `exe_due_line`: a high, clean ring
- `exe_due_appear`: one soft step
- `exe_due_heartbeat`: one low heartbeat
- `exe_due_flick`: a wet flick and a small ring of steel
- `exe_due_bloom`: five slices at once, heavy
- `exe_due_card`: a knife whip, then a thunk in wood

---

## 6. The Crimson Champion: "The Brand"

**The image:** the hero kneeling as a black silhouette inside a full-height pillar of crimson light rising from a blood brand. The
Champion stands at the brand's edge with his oath rings pulsing and his plume burning. When the light goes out, the hero is still kneeling,
charred, and never falls.

**Built from:**
- **Character:** the core (the whirl cuts on the kneeling hero, the brand, the pillar with the silhouette, the charred statue).
- **Animator and game-feel:** the **shield bash** that opens it (his phase 1 move, with a shoulder-charge branch for phases 2 and 3).
- **Cut:**
  - the animator's and game-feel's overhead execution blow (Gorrak's alone);
  - the air juggle (Velisca owns the airtime);
  - the sword salute (too close to the Count's bow).

**Brutal check.** A shield bash, three whirling cuts with blood, a weapon struck away, burning in a pillar, and a charred body: yes.

**Length:** `d` 4.3, with hit-stops .04 + .12 = .16, so **4.46 s** on screen.

**Placement:**
- He starts 70 to 260 from the hero. The rush covers any gap in 0.15 s, so no other move is needed.
- The hero slides back 70 + 30 on the knees, so the scene needs 120 of room beyond the hero. If room is short, shorten both slides to fit. Do not mirror.
- Read `o.guard > 0` at t = 0, because that field is what draws his shield (`human`). Shield: the **shield bash**. No shield (phases 2 and 3, or a guard already broken in phase 1): the **shoulder charge**. Never change `guard` in the scene.

| t | Hero | Champion | Camera | Effects | Sound |
|---|---|---|---|---|---|
| 0.00 | Beat 0, but **SAG** (standing), facing him. | `idle`, `f:d`, `scTel:0`. | z 1.12, fx between them, fy `y1-60`. | | |
| 0.20 | | `s:'wind'`, `tel:'w'` (the shield comes up in phase 1). | | | `exe_cha_bash_wind` (armour settling) |
| 0.40 to 0.55 | | **Rush:** `s:'run'`, `o.x` to `hx - d*30` (eOut), with two afterimage copies trailing. | | Rush dust (`#c9a46b`). | `exe_cha_charge` (quick armoured steps) |
| 0.55 | **Bashed** onto the knees (to KNEEL in 0.08 s), rocked back (`lean -.2`, then .25). The knees slide 70 away over 0.35 s (eOut). | `s:'rec'`. | `shake 14`. | Shield: a big white `impact` at the chest and a white `ring` of 50. Shoulder: the same in `#ff3a4a`. 10 white sparks. `scBlood(c, chest, 4, d*80)`. Two skid lines under the knees (scene decal, `rgba(40,20,20,.4)`). | `exe_cha_bash` (a shield ringing on plate, or a plate crunch) |
| 0.95 to 1.90 | KNEEL. | **Whirl:** `s:'run'`. `af:.15` is re-armed every 0.15 s (0.95, 1.10, 1.25, 1.40, 1.55, 1.70) with `scDn` alternating, and `f` flips every 0.1 s, so he reads as spinning. He edges in to 40 from the hero by 1.25. | z 1.2, fx the hero, fy `y1-50`. | The whirl marker (`MSK.whirl.dr({x:o.x, own:o}, '#ff3a4a')`, its x set by the scene). `ring(o.x, y1-20, 100, '#ff3a4a')` every 0.2 s. | `exe_cha_whirl` (spinning steel, 0.95 s) |
| 1.33 | **Cut 1** (mid-swing of the 1.25 re-arm): rocked back (`rot -.25`, `piv:8`, and back). | | `shake 6`. | A red `streak` rising across the chest (w 6, t .2), a small red `impact`, `scBlood(c, chest, 5, d*90)`. | `exe_cha_cut` |
| 1.48 | **Cut 2** (the 1.40 swing): jolted forward (`rot +.2`), arms flung out (`ang:-1.0`, `back:[-12,-46]`), then hanging. **The weapon is struck away** (`nw:1`): the prop flies spinning to land flat 50 behind the hero (not for fists). | | `shake 6`. | As cut 1, mirrored. | `exe_cha_cut`, `exe_cha_clang` |
| 1.63 | **Cut 3** (the 1.55 swing): knocked sliding back 30 more on the knees (0.2 s). | | `shake 8`. | As cut 1, plus `hst .04` and `scBlood` 6. | `exe_cha_cut` |
| 1.90 | Settles into SLUMP: head bowed, arms hanging. | `s:'rec'`, then `idle` at 2.05, `f:d`. The marker is gone. | | | `exe_cha_halt` (an armour clank) |
| 2.05 to 3.15 | SLUMP. The dread: it does not move. | **The oath:** `s:'roar'` (his red rings) until 3.15. He never raises the blade. | z 1.25, fx the hero, fy `y1-80`. | **The blood brand:** `drawZone({x, r:64, c:'#ff3a4a', t, m:1.1})` with `t` from 1.1 down to 0, visual only. It appears 30 towards him and slides under the hero over 0.4 s (the brand's follow), then holds and fills. A faint `pillar(x, y1+2, 110, 40 to 160, '#ff3a4a', .3)` grows with it, and embers are drawn in towards its middle. | `exe_cha_oath` (a knightly roar) at 2.05, `exe_cha_brand` (a low drone, rising) |
| 3.15 | **Burned:** a silhouette (`tn:['#120408',1]`). Arms forced out (`ang:.6`, `back:[-10,-40]`), head thrown back (`lean:-.3`). It stays kneeling: no lift, no fall. | `idle`, watching from the brand's edge. | `shake 16`. | **Peak:** `pillar(x, y1+2, 120, y1+2, '#ff3a4a', 1)` (the full height) with a white core `pillar(x, y1+2, 40, y1+2, '#ffffff', .8)`. Also `blast(x, 64, '#ff3a4a')`, `hst .12`, `flash .45`, `ring`s of 120 (red) and 70 (white), and 16 drops and embers thrown **up** inside the pillar (`scPart` kind `drop`, `vy` -300 to -500). | `exe_cha_pillar` (a roaring column and a bell) |
| 3.15 to 3.70 | Silhouette. The head sinks back to bowed (`lean` -.3 to .42). | | | The pillar holds 0.25 s, then thins from 120 to 0 by 3.70. | |
| 3.70 | **Charred:** SLUMP with `tn:['#2a1418',.7]`. | | z 1.12, fx between them. | Grey smoke from the shoulders (`dust`, `rgba(60,50,50,.5)`, every 0.1 s), embers rising off the body. The brand becomes a scorch decal. | `exe_cha_hiss` (a sizzle) |
| 3.80 | Held picture to 4.30: the charred kneeling statue, smoke and embers rising. | **Sign-off:** turns his back (`f:-d`) and stands. | | | `exe_cha_turn` (one armour clank) |

**End state (also `last()`):**
- `ko` = SLUMP `{..., nw:1, tn:['#2a1418',.7], f:-d}` (fists: `nw` as it was), with `y` set by the floor rule. `kx = hx + d*100` (less if the slides were shortened).
- The Champion at his whirl-end x, `f:-d`, `idle`, `guard` as in his phase.
- `kd`: the scorch ellipse (rx 60, ry 7, `rgba(58,10,16,.55)`), the skid lines, and the weapon prop.
**Needs (see the list at the end):** new 1 (`scTel`), new 2 (`scDn`, the whirl), new 3 (`tn`, also in `ko`), new 4 (`kd`, nice to have). Existing: `MSK.whirl.dr`, `drawZone`, full-height `pillar`, afterimage copies.

**Sounds:**
- `exe_cha_bash_wind`: armour settling, a breath behind the visor
- `exe_cha_charge`: quick armoured footfalls
- `exe_cha_bash`: a shield ringing on plate (a plate crunch with no shield)
- `exe_cha_whirl`: a spinning steel whoosh, about 1 s
- `exe_cha_cut`: a heavy slash
- `exe_cha_clang`: a weapon struck away
- `exe_cha_halt`: an armour clank
- `exe_cha_oath`: a knightly roar
- `exe_cha_brand`: a low choir drone, rising
- `exe_cha_pillar`: a roaring column of fire and a bell
- `exe_cha_hiss`: a sizzle
- `exe_cha_turn`: one armour clank

---

## Needs from the scene system

### Already there (use, do not rebuild)

- **Hero pose:** `scHero` and `PZ` (`x, y, f, rot, piv, lean, sx, sy, a, air, legs, limp, ang, off, hand, back, nw, pal, shut, nb`), and `ko`/`kx` under the panel.
- **Scene structure:** `beats`, `tick`, `bk`, `fr` and `last`. `SCN.z`, `SCN.fx` and `SCN.fy`, eased by the engine. `flash`, `shake`, `hst` and `hurtV`.
- **Particles and helpers:** `scPart` with the kinds `drop`, `dust`, `mote`, `bone`, `chunk` and `wisp`; `scBlood`; `scSlit` (Sable's lines); the `scGhosts` technique (Mortis's soul copy).
- **Effects:** `streak`, `impact`, `ring`, `spark`, `debris`, `blasts`/`blast`, `pillar`, `halo`, `star4`, and `cracks.push`.
- **The game's own drawings, called with fields the scene drives:**
  - `MSK.hook.dr`
  - `MSK.ray.dr` (aim at `w > .4`, locked at `w <= .4`, fired at `fi:1` with `l`)
  - `MSK.rock.dr`
  - `MSK.bwall.dr`
  - `MSK.skull.dr`
  - `MSK.whirl.dr`
  - `drawShot` for the `boulder`, and the still knife drawn like `drawE`'s `o.stuck` knives
  - `drawZone` with a zone object that is not in `zones` (`{x, r, c, t, m}`)
  - `weapon2` for the dropped weapon

  Their `up()` functions must never run: they hurt or move the hero.

### New (small, each needed by a chosen beat)

1. **`o.scTel`** on the scene's boss, read by `drawE`:
   - `0`: no telegraph marks at all (no glyph, outline, halo, cracks or rune circle) while he is in `wind`.
   - `1`: the outline, the halo and the ground marks, but **never the glyph**.
   - Unset: as today.
   - Today `drawE` draws `!`, `!!` or `✦` whenever `s==='wind'`, and `EXE.gen` shows them. Fix that too.
2. **`o.scDn`**, read by `eSwing`: `1` forces the downward cut, `0` the rising one, and unset keeps today's `floor(o.x/40+o.a)&1`.
   Gorrak's chop must go down. (A scene could fake it by nudging `o.x`, but that moves him.)
3. **Two PZ fields:**
   - **`eg`**, an eye glow colour: two dots of about 2 px with a small `halo`, drawn where the eyes are and following `rot` and `lean`. Used by Mortis, including in `ko`.
   - **`tn:[colour, amount]`**, a tint over the whole hero: the hero is drawn into one small off-screen canvas, `source-atop` filled with the colour at that amount, and copied back, like `eOutline` does for foes. It costs nothing when unset. Used by the Champion, including in `ko`.
4. **An end drawing that survives the panel.** An execution may return `kd()` (drawn behind the hero) and `kf()` (in front).
   - The engine keeps them on `P.scKD`/`P.scKF` at `end()` and draws them in `drawWorld` while `mode==='lose'`, the same way it uses `P.scKO`.
   - It clears them where `scKO` is cleared.
   - They must be static and cheap: no particles, no randomness, no `T`.
   - **Required by the Golem** (the cairn). The other scenes use it for the weapon prop, the knife, the pools and the scorch.

### Per scene, done by the scene itself (no engine work)

- **Boss chores in `tick`:** `o.px` before moving, the `af` countdown, `o.y = y1`, and `o.mv` for the Golem.
- **Afterimage copies** with `drawE({...o, inv:0, hf:0, x, f})` at alpha.
- **The Golem's stone pillar column.**
- **Velisca's four sky runes.**
- **Decals:** the smear, the skid lines, the pools and the scorch.
- **Matching end positions:** the natural end must leave the boss exactly as `last()` does.

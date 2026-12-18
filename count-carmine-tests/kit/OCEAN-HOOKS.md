# The ocean quest: hooks for the builders of the crab, the sea serpent and the Hydra

This page describes the skeleton (prefix `oq`, the block "the ocean side quest" placed right after the water block, after `wtStep`).
Everything here is checked by tests in this folder; the worked example at the end is the file `ex-boss.js`, which `rx.sh` runs as a real boss.
You add ONE new block of your own after the oq block. You do not need to edit any existing line, and you must not edit the oq block:
if a hook is missing, ask for it.

Your prefixes: `oqc` (crab), `oqs` (serpent), `oqh` (Hydra), `oqp` (poses), `oqf` (defeat scenes), `oqt` (trident parts). Sound names start with `oq_`.

## 1. What the skeleton already does (do not rebuild it)

- The card at the route choice after isle 11 (Hard and God, once in a run), the three levels in a row, the dive between them, the return to
  the same route choice, the reward, the clock and both of its outcomes, pillars and hiding, the HUD box, saving and the run checkpoint.
- The level is 1000 wide (`WW`, you may change it with `W` in your record), one screen high, with no ledges (`PL` is empty). The sea floor is `G` (370).
  The hero can be anywhere from the floor up to `OQ_TOP` (feet at y 100); the screen is 800 x 450.
- The hero's rules in the ocean (all tested): swims at 0.6 of running speed (0.51 with any armour piece; a heavily armoured hero about 97 px a second),
  sinks slowly to the floor when no key is held, W swims up without end, S dives, no double jump, no air attack, swings 15% slower, the dash is a swim boost
  of about 70 px (a land dash is about 115), the bow and the thrown shield do 0.6 of their damage. The sea race is exempt from the two slow-downs
  and has no clock.
- Hiding: the hide key (default H, its own row in the bindings list, a Hide button on the touch pad) within `OQ_HIDR` (40 px) of a pillar's middle.
  Pressed during a swing, a skill or a swim boost it waits up to 1.1 s for that to end. While hidden the hero slides behind the pillar, cannot
  attack (E, R, G, Q, X do nothing; a bow draw is dropped), may block; the same key, or a move, jump, dive or dash key pressed anew, leaves at once.
- The bow locks onto your targets while the hero swims (never with mouse aim). All weapons, skills, arrows, the thrown shield, burn and bleed work
  on your targets without any work from you.

## 2. Registering a boss

```js
oqBoss(key, record)        // key: 'crab' (level 1), 'serp' (level 2), 'hydra' (level 3). Returns record. Replaces the placeholder of that key.
```
The record is read when a level is set up, so a block placed after the oq block simply registers over the placeholder. Fields:

| field | meaning |
| --- | --- |
| `nm` | the name in the HUD box and in "X is beaten!" |
| `lim` | seconds on the clock. Optional: default 240 / 270 / 330 for level 1 / 2 / 3 (`OQ_LIM`). Do not change it without the owner |
| `W` | optional: width of the level (default 1000) |
| `pil` | optional: x of each pillar's middle (default `[200,500,800]`). Each pillar is 44 wide and stands from the floor to the top of the screen |
| `setup(b)` | called once when the level is built (also when a run is continued inside it). Make your targets here. Required |
| `ai(b,dt)` | called every step of play while the boss lives: not during a scene, a cutscene, the camp, or after the boss is beaten. Required |
| `draw(b,k)` | optional. `k==='bk'`: behind the pillars, the foes and the hero. `k==='fr'`: in front of everything in the world (under the blue tint and the HUD). World coordinates, `g` is the context; the skeleton saves and restores it. Still called during your defeat scene (`b.dead` is then 1), not after the win |
| `bar(b,x,y,w,h)` | optional: called after the health bar of the HUD box is drawn (its rectangle is x,y,w,h), for phase marks. The bar itself shows the sum of all targets |
| `down(b,o)` | optional: target `o` of yours has just fallen (health 0). The fight ends by itself when no target of `b.tg` is alive; if you want another phase, add a new target here with `oqTgt` |

`b` is the boss object of this level, made by the skeleton: `b.key`, `b.def` (your record), `b.L` (level 1..3), `b.nm`, `b.tg` (every target made with
`oqTgt`, in order), `b.st` (an empty object for your state), `b.t` (seconds the boss has lived), `b.dead` (1 from the moment the last target fell),
`b.gone` (1 after the win: nothing of the boss is drawn any more). You may put more fields of your own on `b` (with your prefix). It is `gs.oqB`.
Nothing on `b` or `gs` is saved: continuing a run restarts the level with a full clock and calls `setup` again.

An error thrown inside any of your functions is caught, kept in the global `oqErr` (tests read it) and the game goes on.

## 3. Hit targets

```js
const o = oqTgt(b, {x, y, r, hp, touch})
```
- Makes a target that every weapon already hits: an entry of `enemies[]` of type `'oqt'`, flagged `o.oq===b`. `x,y` is its middle (world units).
- `hp` is the HARD number. On God the skeleton multiplies it by `OQ_GOD` (1.25), in this one place. Health NEVER goes through `HPMUL`.
  Decided totals on Hard: crab 1,800; serpent 2,100; Hydra heads 800 + 900 + 1,000.
- `r` is the radius you draw. The game's hit tests do not know `r`; they know "big or not" through `o.sc = max(1, r/22)`:
  - melee: the target is hit when it is at most `reach + 20 + 12*(sc-1)` ahead of the hero and its middle is within 55 px above or below the hero's chest
    (75 px when `r > 22`). The chest is 26 above the feet.
  - arrows and knives: within 18 px sideways (28 when `r > 22`) and `28` px up or down (`28 + 14*sc` when `r > 22`) of the target's middle.
  The width of the hit box does NOT grow further with `r`: it has exactly these two sizes.
  So a long body needs several targets (one per segment), and a target with `r` above about 40 is easier to hit by height than its picture says.
- MOVE it by writing `o.oqx`, `o.oqy` in `ai`. Never write `o.x`, `o.y`: the skeleton copies oqx/oqy into them right after `ai` and again every step,
  which is also what undoes every push, pull and knock-back of the hero. A target cannot be stunned.
- `o.inv=1` makes it untouchable: no hit, no lock-on, no arrow stops at it (a sleeping head). Set it back to 0 to wake it.
- `o.hp`, `o.mh` health; `o.hf>0` for 0.12 s after a hit (draw it white); `o.dead` once it fell; `o.oqi` its number in `b.tg`; `o.oqr` = r.
- `touch:1`: touching the target hurts like touching any foe (the game's own rule; hiding does not protect against it). Default: touching is harmless.
- The skeleton draws NOTHING for a target. Draw it in `draw(b,k)` at `o.oqx, o.oqy` (or `o.x, o.y`: the same after `ai`).
- When its health reaches 0 the skeleton marks it dead, calls `down(b,o)`, and if none is left: stops every warning, plays your defeat scene
  (section 7) and then `oqWin(key)`.

## 4. Attacks: `oqWarn` is the only way to hurt the hero

```js
const w = oqWarn(kind, shape, t)
```
- `kind`: `'w'` blue = can be blocked and parried; `'r'` red = cannot; `'s'` purple = special, cannot. (The game's `TELC` colours.)
- `shape`: a circle `{x, y, r}` (middle and radius) or a box `{x, y, w, h}` (x,y = top left), in world units, plus any of:
  - `d`: damage. It is multiplied by `DMUL` like every foe's damage: times 10 on Hard and on God (more with Peril). For comparison the Count's
    heavy moves use `bd(20)` to `bd(24)` (his `bd()` multiplies by 1.6 and by his phase).
  - `pc`: the least share of the hero's max health the hit takes (0.1 = 10%). The Count's heaviest moves take 0.3 to 0.4.
  - `unb`: cannot be blocked or parried. Default: true for `'r'` and `'s'`, false for `'w'`.
  - `hide`: a hero hidden behind a pillar is missed. Default: the same as `unb`. THE rule of the quest: every attack that cannot be blocked should
    be flagged `hide` (leave the default) unless it can be dodged by swimming out of its shape in time.
  - `cost`: stamina a block costs (default 12).
  - `on(w,res)`: called once when it goes off. `res`: 0 missed, 1 hurt (it reached `hurtP`), 2 parried, 3 blocked, 4 the hero was hidden.
- `t`: seconds of warning. The skeleton raises it to at least `OQ_WMIN` (0.45), and to at least `OQ_HMIN` (2.8) for a `hide` attack: the slowest
  hero may be inside the longest heavy swing (1.3 s under water) and then needs 1.4 s to reach a pillar from the farthest point of a default
  level (test t-hide.js, "fair"). If you move the pillars, keep every point of the floor within 170 px of one. An unblockable attack that is
  dodged by swimming out of its shape may be flagged `hide:false` and then only needs `OQ_WMIN`: its fairness is then yours to prove.
- While it warns you may move the shape (`w.x`, `w.y`) and read `w.t` (time left) and `w.m` (the whole warning). It is drawn by the skeleton:
  a filling circle, or a box with a bar that fills along its bottom edge, in the kind's colour, with a flash when it goes off. Draw your own
  animation on top in `draw(b,'fr')` if you like; never an attack without an oqWarn.
- When it goes off the skeleton tests the hero's body (20 wide, 52 tall, over the feet) against the shape in x AND y, then decides in ONE place
  (`oqResolve`): hidden and flagged hide -> missed ("Hidden"); blue and parried in time -> no damage; blue and blocked -> stamina; else `hurtP(d,pc)`,
  which keeps every protection of the hero (the 0.7 s of safety on arrival, the trident's ward, the second after a hit).
- Do NOT use `zones`, `mkZone`, `foeHit` or `eshots` for the ocean: they test the floor only (a swimming hero dodges them for free) and know nothing
  about hiding. `oqHid()` is true while the hero is hidden, if you need it for a picture; `gs.oqPil` is the list of pillars `[{x,w}]`.
- All warnings are removed when the boss is beaten or the clock runs out.

## 5. Rules and state you can read

| name | what |
| --- | --- |
| `oqIn()` | true while the hero is in an ocean level (false on the shore after the clock ran out, and on the title screen) |
| `oqSpd()` | swim speed against running: 0.6, the sea race 1.3; 1 outside the ocean (armour's further 0.85 is in `wtSpd`) |
| `oqSwing()` | swing speed: 0.85, the sea race 1; 1 outside |
| `oqWeak()` | damage of arrows, bow skills and the thrown shield: 0.6 in the ocean, 1 outside |
| `oqHid()` | true while the hero hides behind a pillar |
| `gs.oqT` | seconds left on the clock (`Infinity` for the sea race); `gs.oqT0` the limit of this level |
| `gs.oqPil` | the pillars `[{x,w}]`; `gs.oqW` the live warnings; `gs.oqParts` bit flags of the trident parts picked up in this fight |
| `P.oqHid`, `P.oqPx` | hidden (1), and the x of the pillar the hero hides behind |
| `SAVE.oq` | saved bit flags: 1 crab beaten once, 2 serpent, 4 Hydra |
| `OQ_*` | the numbers, at the top of the oq block. `OQ_OUT` ('ashore' or 'lose') and `OQ_FISHFREE` are the two switches of the clock |

## 6. Outcomes, parts and the unlock

- `oqFail()`: the clock ran out. Called by the skeleton; with `OQ_OUT==='ashore'` the hero is washed ashore with 25% of max health, the quest is closed
  for this run and the run goes on; with `'lose'` it is a defeat. A boss that kills the hero is the game's usual defeat: nothing to do.
- `oqWin(key)`: the boss of this level is beaten. Called by the skeleton after your defeat scene. Levels 1 and 2: healed, 4 skill points, the dive to the
  next level 3.2 s later. Level 3: the island's usual reward (healed, skill points, a boon offer, the exit), then `oqGive()`.
- `oqDrop(part,x,y)`: a part of the trident (0 the back of the shaft, 1 the middle, 2 the head) appears at x,y, sinks to the floor and is picked up by
  touching it (the HUD box counts them). The Hydra calls it from `down(b,o)`, one part per head. Parts still lying around when the Hydra is beaten are
  picked up by themselves. Parts are not saved: only the finished trident is.
- `oqGive()`: the unlock, called by `oqWin('hydra')`: `SAVE.wf[6]=1`, or 20 skill points (`OQ_SPOWN`) for a player who already owns the trident.

## 7. Defeat scenes and underwater poses

```js
oqScene(key, b => sceneObject)     // key as in oqBoss
```
The function gets the boss object and returns a scene for the game's scene engine (`scPlay`; read "ADDING A SCENE" above `let SCN` in the game):
`{d, beats, go, tick, bk, fr}`: `d` seconds; `beats` = `[t,fn]` or `[t0,t1,fn(u)]` in time order; `bk()` / `fr()` optional drawing behind / in front of the hero.
The skeleton adds `k:'oq'`, `here`, `over` and `end`. The scene only draws: Enter skips it, tests (`noScene()`) never start it, and however it ends the
skeleton then calls `oqWin(key)`. Never give rewards, change health or the mode in a scene; never use `after()` or `defer()` in it.
The targets are dead during the scene; your `draw(b,k)` is still called (see the example: the scene only moves `b.sink`).

```js
oqPose(w, k, sp => sp2)            // weapon w (0 sword, 1 spear, 2 axe, 3 bow, 4 daggers, 5 rapier, 6 trident), attack k 'L' or 'H'
```
In the ocean `swingPose()` (the pose of a swing, used by `drawP`) passes its result through your function; return the pose to draw (or nothing to keep it).
`sp` has: `t` (kind of swing: 'arc', 'cross', 'spin', 'thr', 'phal', 'stab2', 'bash', 'slam', ...), `ang` (weapon angle), `off` (thrust), `spin`, `tilt`, `kick`,
`lean` (body lean), `dx`, `dy` (body shift), `st`, `p` (0..1 through the swing), `hp` (the hit moment as a share), `q`, `r`, `col`, `R` (arc radius), and for
arcs `a0`, `a1`. Outside the ocean nothing changes. One function per weapon and attack; registering again replaces it.
Tested: all 14 (7 weapons, L and H) reach your function when the hero is drawn in mid-swing, the bow and the trident too. Not tested: how much of
the returned pose `drawP` uses for the bow (which has its own draw) and the trident (`trPose`): film it. Bare fists use the daggers' keys
(`4L`, `4H`, with `P.fst` true) and a shield bash uses its weapon's keys (with `P.sb` true): test those two flags inside your function.

## 8. Sounds

Call `sfx('oq_...')` once per event. An unknown name is silent and harmless (tested). The skeleton already plays: `oq_warn_blue`, `oq_warn_red`,
`oq_warn_purple` (a warning starts), `oq_attack_lands` (it goes off), `oq_hide`, `oq_unhide`, `oq_hide_miss`, `oq_swim_boost`, `oq_target_down`,
`oq_boss_down`, `oq_part_drop`, `oq_part_get`, `oq_clock_warn`, `oq_clock_tick`, `oq_ashore`, `oq_drown`, `oq_dive`. Do not play them again.

## 9. Testing your boss

Copy the pattern of this folder: `hdr.js` (helpers) + your boss file + your checks + `ftr.js`, joined into one test and run with the kit's `run.sh`
(see `rx.sh`; give `run.sh` an ABSOLUTE output folder). Helpers in `hdr.js`: `ocean(L,d,pre,quiet)` builds level L (1..3) on difficulty d (2 Hard,
3 God) and returns the boss object; `run(sec,each)` steps the game; `rec(name,ok,info)`. `ftr.js` fails the test when `oqErr` is not empty.
In a test scenes are off (`window.__noCamp=1`): the win follows the last blow at once. Set `window.__noCamp=0` around the part that must play your scene.
`bot.js` (run by `rb.sh <level>`) is the budget bot: it fights your boss through the real keys, swims out of blue shapes, parries, and hides from
warnings flagged `hide`. It only understands `oqWarn` shapes; if your boss needs smarter play, extend a copy of it.
For films use the kit's `film.sh` with `ex-boss.js`-style code in front of the film script (see `f-e2e-body.js`: the whole quest with scenes on).

## 10. Where this differs from the scout's sketch (section (c) of trident-quest.md)

- `setup(b)` and `ai(b,dt)` get the boss object, once per level and once per step; `ai` is not called per target and not from `upE`.
- There is no `hp:[hard,god]` in the record: health is given per target in `oqTgt` as the Hard number, and God is times 1.25 inside `oqTgt`.
- `oqTgt(b,{x,y,r,hp,touch})`: its first argument is the boss object.
- `draw(b,k)` with `k` 'bk' or 'fr' instead of two functions; `bar(b,x,y,w,h)`; `down(b,o)` is called per fallen target.
- No `exe` (a boss executing the hero) in this round: a hero killed in the ocean gets the plain Defeated panel.
- `oqWarn(kind,shape,t)`: the flags (`unb`, `hide`, `d`, `pc`, `cost`, `on`) are fields of `shape`.
- `oqScene(key,fn)`: `fn(b)` returns the scene object. `oqPose(w,k,fn)`: `fn(sp)` returns the pose.

## 11. Budget and fairness (measured, bot.js)

- A mid-journey hero (Might 3, one Whetstone, one forge enhance) deals about 17 to 18 damage a second with the spear and 22 to 23 with the sword
  against the one-target placeholders (more on the Hydra's three heads, which stand close together), fighting about 80% of the time.
  To be beaten inside 60% of its limit on God the crab needs 15.6 a second, the serpent 16.2, the Hydra 17.0. Last run of the bot on God with the
  spear: crab 133 s of 144 allowed, serpent 141 of 162, Hydra 138 of 198; earlier runs of the same bot gave 132 to 137 for the crab and 152 for the
  serpent, so the margin on God is about as large as the spread between runs. A boss that keeps the hero away from its targets for more than
  about 20% of the time will NOT be beaten inside 60% of the limit on God with the weakest weapon.
- The bow alone (0.6 damage, a quiver of 5 that refills one arrow every 2 s) does 7 to 13 a second: it did not beat the crab inside 4:00 at all.
- Every attack needs its warning, and a way out for a hero at half speed: swim out of the shape, block, parry, or hide.
- The speed rule of the game holds: no `shadowBlur` in loops, no big allocation per frame, cache what does not change (`mkCv`, `onto`, `blit`).

## 12. Worked example (ex-boss.js: run by `rx.sh`, 18 checks in t-example.js)

```js
 /* A whole boss made only with the hooks of the oq block. It replaces the placeholder crab (same key). */
 oqBoss('crab',{nm:'Example Snapper',lim:240,pil:[220,520,820],
  setup(b){                                   /* once, when the level is built. b.st is yours; keep your targets on b */
   b.st.cd=2;b.st.ph=1;b.st.n=0;
   b.body=oqTgt(b,{x:WW-240,y:G-50,r:34,hp:1200});     /* hp is the HARD number; God gets 1.25 times that by itself */
   b.claw=oqTgt(b,{x:WW-300,y:G-90,r:18,hp:600});b.claw.inv=1},   /* inv=1: cannot be hit or locked onto yet */
  ai(b,dt){const st=b.st,o=b.body;            /* every step while the boss lives (not in scenes, not while the camp is open) */
   if(!o.dead){o.oqx=WW-240+Math.sin(b.t*.8)*120;o.oqy=G-50}                 /* move a target: write oqx and oqy, never x and y */
   if(!b.claw.dead){b.claw.oqx=o.oqx-60;b.claw.oqy=G-90+Math.sin(b.t*3)*8}
   if(st.ph===1&&o.hp<o.mh*.5){st.ph=2;b.claw.inv=0;say('The claw comes out!',2);sfx('oq_ex_phase')}
   st.cd-=dt;if(st.cd>0)return;st.cd=st.ph===2?3:4;st.n++;
   if(st.n%3===0)oqWarn('r',{x:0,y:G-120,w:WW,h:130,d:20,pc:.3},2);          /* red sweep over the sea floor: hide, or swim above it */
   else oqWarn('w',{x:o.oqx-70,y:G-40,r:60,d:14,pc:.12,on:(w,res)=>{if(res===2)st.cd+=1.5}},.8)},   /* blue snap; a parry makes the boss wait */
  draw(b,k){if(k!=='bk')return;               /* 'bk' behind foes and hero, 'fr' in front of everything. Still called during your defeat scene */
   const o=b.body,s=b.sink||0;g.globalAlpha=1-s*.6;
   g.fillStyle=o.hf>0?'#ffffff':'#d8603a';g.strokeStyle='#04121e';g.lineWidth=2;g.beginPath();g.ellipse(o.oqx,o.oqy+s*40,46,30,0,0,TAU);g.fill();g.stroke();
   if(!b.claw.dead){const c=b.claw;g.fillStyle=c.inv?'#7a3a2a':c.hf>0?'#ffffff':'#ff8a5a';circ(c.oqx,c.oqy,c.oqr);g.fill();g.stroke()}},
  bar(b,x,y,w,h){g.fillStyle='#120a22';g.fillRect(x+w/3-1,y-1,2,h+2)},        /* a mark on the health bar */
  down(b,o){if(o===b.claw)say('The claw breaks!',2)}});                       /* one target fell; the skeleton ends the fight when all are down */
 oqScene('crab',b=>({d:1.6,beats:[[0,()=>sfx('oq_ex_death')],[0,1.5,u=>{b.sink=u}]]}));   /* the defeat scene: a scene object for scPlay */
 oqPose(0,'L',sp=>{sp.lean+=.2;return sp});                                   /* the sword's light swing leans further under water */
```

What the test proves about it: `setup` ran and `pil`/`lim` were read; the targets have 1,200 and 600 health on Hard and 1,500 and 750 on God; the claw with
`inv=1` cannot be hit; `ai` moves the body through `oqx`; two blue snaps and then the red sweep appear; a hero swimming above the sweep is not hit;
`down` hears of the claw; when the body falls the scene plays, the clock stands still, and the level is then cleared; Enter skips the scene with the
same outcome; with scenes off the win comes at once; the registered pose is used in the ocean only; an error thrown by a boss does not stop the game.

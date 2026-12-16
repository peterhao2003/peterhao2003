# Journey scenes: the contract

This is what `core/core.html` gives a scene builder. Everything here was checked by the tests in `core/tests/`.

## Where your scene goes
In core.html, these two lines sit next to each other:

```
const JNY={};JNY.walk=JWALK;
/* @journey-scenes */
```

`JNY.walk` (the plain fallback walk) is set on the same line as `const JNY={};`, so it comes before the marker.
`kit/with-scenes.py core.html out.html yourscene.js` inserts your file right after the marker.

Your file contains only these things:

- `JNY.<kind>={ init(J){...}, back(J){...}?, world(J){...}, front(J){...}?, over(J){...}?, step(J,dt){...}?, noAmb?:true };`
- helper functions named `<kind>_something` (function declarations).

You may not edit anything else, and you may not reassign `JNY.walk`.

Your file is pasted into the game's own script, not added as a separate one. So:

- A top-level `const`, `let` or `class` in your file can clash with a game name and stop the whole page. Keep state on `J`, and name helpers `<kind>_...`.
- A syntax error in your file breaks the whole game.

Here is how the engine picks a scene:

- **The kind:** the island ahead decides it. The castle always gets `stairs`. Any other island takes one of the kinds in its theme's row of `JKIND`, chosen from the island number, and never the same kind twice in a row (the last one is kept in `jLast`).
- **A missing kind:** if `JNY[kind]` does not exist, the walk fallback is used. `J.k` keeps the kind that was asked for, and `J.use` is the kind that actually runs.
- **Forcing a kind:** `window.__jforce='climb'` forces the kind.

## J: the journey state (`cut.j`, passed to every hook)

| field | set by | meaning |
|---|---|---|
| `k` | engine | the kind picked, e.g. `'stairs'` |
| `use` | engine | the kind actually running (`k`, or `'walk'` if `JNY[k]` is missing or its `init` threw) |
| `sc` | engine | the scene object in use |
| `t` | engine | seconds since the journey started. **Drive your animation from `J.t`** (or `T`; both advance in tests and sheets) |
| `dur` | **init** | total length in seconds, 5.5 to 7. The engine clamps it to 1..12. If you leave it out, it is the sum of the segment durations |
| `th` | engine | the destination theme; the global `th` is the same object. For the castle it is `TTH` (dusk without a sun), never `TH.castle`. `th.leaf` and `th.trunk` are missing on `ar` themes |
| `def` | engine | the destination island def (`name`, `th`, `goal`, `kind`, ...) |
| `boss` | engine | `true` for the castle |
| `label` | engine | `'Isle 7 of 23'`, `'Endless isle 3'` or `"Count Carmine's castle"` |
| `name` | engine | `def.name`, e.g. `'Golden Hour'` |
| `segs` | **init** | the hero's script (see Segments). The engine adds its own fields to each segment: `t0` (start time), `pv` (the segment before), and `lip`, `shw`, `sht`, `sts` (its plan for the holds and the weapon). Do not use these names |
| `gy` | **init** | `x => y` of the ground, deck or stair line. `walk` and `hop` use it. Define it over the whole of `x0..x1` |
| `x0, x1` | **init** | x bounds of the scene for the camera. Keep `x0 >= -500`. The engine sets `WW = max(W, x1-min(0,x0)) + 400` so the parallax background covers the camera |
| `y0, y1` | **init** | y bounds. `y0` may be negative for tall scenes. The camera's y stays in `[y0, y1-H]` |
| `cx, cy` | engine | camera, top-left of the screen in world px. Each frame it eases toward `P.x - W*.38` and `min(0, P.y-300)`, clamped to the bounds. You may nudge it in `step` |
| `parts` | engine and you | particles, see below |
| `seed` | engine | an integer for `RNG(J.seed)`. Use only `RNG` and `hsh` for layout, never `Math.random` |
| `S` | engine | the screen scale of the last frame drawn. When `S` changes, `J.S` keeps the old value until that frame has been drawn, so `step`, `back`, `world`, `front` and `over` can all see `J.S!==S` |
| `cv` | you | **put cached pictures here** (`J.cv.cliff=...`). When `S` changes, the engine sets `J.cv={}` before drawing, so build lazily: `const c=J.cv.cliff||(J.cv.cliff=kind_cliff(J))`. Pictures kept elsewhere on `J` also work if you rebuild them when `J.S!==S` |
| `seg, u, si` | engine | the current segment, its progress (0..1) and its index |
| `st` | engine | sum of the segment durations |

Keep your own state on `J`, under a key named after your kind, e.g. `J.bridge={planks:[...]}`.

## Segments (`J.segs`, played in order)
Every segment has `k` and `d`, its length in seconds.

The engine sets the hero (`P.x, y, f, on, vy, mv, wt, jt, lt, ln, ear`) every frame from the current segment. Nothing else may move `P`.

What happens when the segments and `J.dur` disagree:

- **Segments shorter than `dur`:** the hero holds the end of the last segment.
- **Segments longer than `dur`:** the journey still ends at `dur`.

Plan `dur` as the sum of `d` plus about 0.2 s, so the fade-out happens while the hero is still moving.

| k | fields | what the hero does |
|---|---|---|
| `walk` | `x0, x1, pose?` | Walks from `x0` to `x1` at y=`J.gy(x)`. The run cycle is matched to the speed. Faces left if `x1<x0`. `pose:'bal'` holds both arms out for balance, with the weapon stowed. `pose:'stow'` walks with the weapon away and the front arm swinging |
| `hop` | `x0, x1, h?=40, y0?, y1?, pose?` | Jumps in an arc `h` px high. `y0`/`y1` default to `J.gy(x0)`/`J.gy(x1)`. Dust kicks up at take-off. On landing (when the next segment is not a hop) the engine adds dust and a short crouch. `pose` takes `'bal'` or `'stow'` as on a walk |
| `climb` | `x, y0, y1` (`y1 < y0`) | Climbs hand over hand up a vertical face whose surface is at **x+10**. The feet go from `y0` up to `y1`, with one hand-over-hand cycle for about every 26 px climbed. Each gripping hand stays fixed on the rock: the front hand takes holds at x+10.3, 53 px above the feet, the back hand at x+9.4, 48.6 px above the feet (in front of the face). One knee draws up against the wall while the other leg pushes. The hero is off the ground (`P.on=false`) and the weapon is stowed. When a `mantle` follows, no hold goes above its lip |
| `mantle` | `x, y0, y1` | Both hands go on the lip at `(x+12, y1)`. The hero pulls the chest up to the lip, shuffles the hands forward onto the top (to about x+13..x+17) and presses up on straight arms, brings the hips up and the front foot onto the top, then stands up pushing on the front knee and ends **standing at `(x+18, y1)`**. Use `y0 = y1+50`, and make the climb before it `{x, y0:..., y1:y1+50}` with the same `x`: the first 18% blends out of the climb's last pose. The top must be flat from x+10 to about x+30 |
| `look` | `x?, y?` | Stands and shades the eyes with the front hand, the back hand on the hip, the weapon stowed. The hand rises over the first 0.35 s and comes down in the last 0.3 s. Give it about 1.2 s |
| `wait` | `x?, y?, f?` | Stands still and breathes, with the weapon in hand (unless the engine puts it away or keeps it away, see below) |
| `custom` | `path(u,J)`, `pose(u,J)?` | `path` returns `{x, y, on?=true, f?=1, mv?, v?, vy?}`, where `v` is the speed for the run cycle. `pose` returns a `jp` or `null`. `u` goes from 0 to 1 through the segment. The engine does not sheathe the weapon before or during a custom segment: if your pose stows it, put a `pose:'stow'` walk before it |

`custom`: `mv` (the run cycle) only applies while `on` is true. With `on:false` the hero is drawn in the air.

For `look` and `wait`, a missing `x, y` means they stand where the segment before them ended (for example `(x+18, y1)` after a mantle).

The weapon, without any work from the scene:

- **Put away:** a `walk`, `hop` or `wait` sheathes it on the way (the game's draw animation played backwards) when it leads, through more plain walks and hops, to a `climb` or `mantle`: it starts 130 px before the wall face and is away by 60 px, so it never goes through the rock. Before any other stowed pose (a `look`, a `pose:'bal'` or `'stow'` walk, or a climb straight after a `wait`) it is put away in the last half second.
- **Kept away:** a short `walk`, `hop` or `wait` between two stowed poses (under 1.5 s, or under 300 px to the next wall) keeps it on the back.
- **Drawn again:** when a stowed pose ends, the engine sets `P.wsw=.3`, so the hero draws the weapon again with the game's own animation. A usable shield stays slung on the back until the weapon is half out (and goes there once it is half in).

## Hero poses (`cut.jp`, what `custom.pose` returns)
`jp = {fh:[x,y]?, bh:[x,y]?, lg:[tf,kf,tb,kb]?, lean?, stow?, wall?}`. Every field is optional.

Coordinates are in the hero's own frame: the origin is at the feet, `y` is negative upward, and the hero faces +x. The frame turns with `lean`.

The shoulders are at front (2.9, -38.6) and back (-3.9, -38.9), and an arm reaches about 16.5. **The engine pulls any hand that is further than 16.4 from its shoulder back along that line** (built-in poses and your `custom.pose` alike), so an arm is never drawn stretched; plan hands within reach or they will float short of their target. Useful marks:

- the head centre is at about (0.9, -49.6)
- the brow band is at y -52.9 .. -50.4
- the hip is at y -23
- the toes reach x of about 9 when the leg is straight

The fields:

- **`fh`, `bh`:** front-hand and back-hand positions. On the ground the engine adds the body's bob and hip drop (`by`) to hand y. In the air `by` is 0, so the hands are exact. The back arm is drawn behind the body, so only that hand shows.
- **`lg`:** thigh and knee angles for the front and back legs. A negative thigh angle swings the leg forward and up. A positive knee angle bends the knee. For reference:
  - standing: `[0,0,0,0]`
  - knee drawn up (the climb uses this): `[-.85,1.6,...]`
  - straight and pushing: `[.12,.1,...]`
  - in the air (`P.on=false`), the hips stay put
- **`lean`:** the body's tilt in radians, positive toward the front.
- **`stow`:** `true` unless you set `false`. It puts the weapon away the way making camp does: on the back, or at the hip for daggers and the rapier. The usable shield is slung on the back and the front hand is empty. With `stow:false`, the hand that holds the weapon stays and only the fields you give apply.
- **`wall`:** `true` while the hero hangs on a wall (the climb and the start of the mantle set it). A goblin then folds its front ear back so it stays out of the rock. Set it in a `custom.pose` that hugs a wall.

## Particles (`J.parts`)
Push plain objects:

```
J.parts.push({x, y, vx, vy, gy, l, m, c, s, k})
```

| field | meaning |
|---|---|
| `x, y` | position |
| `vx, vy` | velocity in px/s |
| `gy` | gravity |
| `l` | life left in seconds |
| `m` | starting life, used for the fade |
| `c` | colour `'#rrggbb'` |
| `s` | size |
| `k` | kind (below) |

The kinds:

- **`'dot'`:** a round dot.
- **`'dust'`:** a soft puff that grows.
- **`'drop'`:** a streak along its velocity.
- **`'leaf'`:** a spinning oval.
- **`'spark'`:** a glow.
- **`'pebble'`:** an outlined chip.

The engine moves them, drops dead ones, keeps at most 400, and draws them in world space after `front`.
`jDust(J,x,y,n,c?)` adds `n` dust puffs (in the theme's dirt colour by default).

## What the engine draws, in order (`drawJourney`)
1. **Background, in screen space.**
   - With `back(J)`, your `back(J)` draws it.
   - Without `back(J)`, the default:
     1. fill `th.sky[0]`;
     2. `translate(0,-J.cy*.25)` (the far background sinks as the camera rises);
     3. `drawBg()` (the theme's sky, sun or moon, mountains, isles or ruins, clouds and hills), scrolled by `cam = J.cx`;
     4. for the castle, add `titleSky()` (the blood moon and bats).
2. **World**, translated by `-J.cx, -J.cy`, in this order:
   1. `world(J)`;
   2. a shadow under the hero when `P.on`;
   3. the hero (`drawP`);
   4. `front(J)` (things in front of the hero);
   5. `J.parts`.
3. **Overlay:** `over(J)` in screen space (darkness, mist, foreground leaves...).
4. **Weather and edges:** `drawAmb()`, the theme's weather (skipped if the scene has `noAmb:true`), then the vignette.
5. **Title and bars:** letterbox bars (32 px, sliding in over 0.4 s). The title card ("Journey to", the island name, the label) fades in at 0.3-0.9 s and out by `min(4, dur-1.6)` + 0.6 s. "Enter skips" ("Tap to skip" on a touch screen) sits in the bottom bar.
6. **Fade:** dark at the start (the frame loop fades it out), and fading out over the last 0.45 s.

The HUD is not drawn during a journey. Keep 32 px at the top and bottom free of anything important, and keep the area around the title, about y 40..105 in the middle, calm for the first 4 s.

Leave `g` as you found it: use `g.save()`/`g.restore()`, and reset `globalAlpha` and `globalCompositeOperation`.

## Safety nets
- If anything throws while the journey is set up, the scene is replaced by the walk. That covers `init`, your `gy`, a bad `segs` entry, a `custom.path` at u=1, and `x0, x1, y0, y1` or a hero position that are not numbers.
- If `step`, `world`, `front`, `back` or `over` throws, or the hero's position stops being a number, the journey ends and the hero arrives at the island. After an error while drawing, the engine resets the whole canvas state, so a `clip` you left open cannot stay on the game's screen.
- If the journey cannot start at all, the hero goes straight to the next island.

Either way the error goes to `window.__jerr` and the console. Tests treat any `__jerr` as a failure.

## Tests and contact sheets
**Give `kit/run.sh` and `kit/shot.sh` absolute paths** (the work dir and the page). A relative work dir makes a bad `file://` URL, and you get "NO RESULT".

All of these are in the game file:

- **`jTest(kind, opts)`:** starts a fresh run. It **clears localStorage** and uses slot 1. It clears island `opts.s` (default 5), with the destination `routeOpts(s+1)[0]` overridden by `opts.th` / `opts.goal` / `opts.name`. Then it starts the journey at once and returns `J`. The other opts:
  - `dsel`: difficulty;
  - `w`, `w2`: carried weapons, 0 sword, 1 spear, 2 axe, 3 bow, 4 daggers, 5 rapier;
  - `race`: `'human'`, `'vampire'`, `'wolfkin'`, `'goblin'` or `'sylph'`;
  - `armor`: `true` for all four pieces, or a list such as `['chest','helm']`;
  - `shield`: `'std'`, `'thr'` or `'lng'`; it is used with weapons 0 and 1 and slung on the back otherwise.
- **`jAt(t)`:** steps the journey (`T += 1/60; step(1/60)`) until `J.t >= t`. It returns `J`, or `null` if the journey has ended.
- **`jShot(t, label?)`:** `jAt(t)`, then `fade=0; draw(); SHEET.grab(label)`.
- **`window.__jforce = 'kind'`:** forces the kind.

A contact sheet script for `kit/shot.sh` (`kit/sheet-lib.js` is added for you):

```js
try{SHEET.start(3,400);
 for(const o of [{th:'meadow'},{th:'snow',w:3,race:'sylph'},{th:'volcano',w:2,armor:true}]){jTest('bridge',o);for(const t of [.8,2.5,4,5.5])jShot(t,o.th+' t='+t)}
}catch(e){SHEET.fail(e)}
SHEET.done();
```

A test for `kit/run.sh` (the `rec`/`finish` pattern of `kit/smoke.js`):

```js
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(window.__jerr||[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const J=jTest('bridge',{th:'meadow'});rec('uses my scene',J.use==='bridge');
 const w0=wv;let n=0;while(cut&&cut.kind==='journey'&&n++<1000)step(1/60);
 rec('ends and arrives',wv===w0+1&&cut&&cut.kind==='arrive',{wv,w0});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
```

To see the hero's hands up close, draw your world and `drawP()` into your own canvas at 3x around `P`. `core/tests/pose-scene.js` (`zoomCell`) does this.

## A minimal scene that works
This is `core/tests/skeleton-scene.js`, run by `robust-tests.js` and drawn in `core/shots/demo.png`:

```js
JNY.demo={
 init(J){const r=RNG(J.seed);
  J.x0=0;J.x1=1600;J.y0=-260;J.y1=H;                      /* camera bounds (world px) */
  J.gy=x=>x<700?G:G-160;                                  /* the walking line: ground below, cliff top above */
  J.segs=[{k:'walk',x0:60,x1:690,d:2.4},                  /* to the foot of the wall (face at x+10 = 700) */
   {k:'climb',x:690,y0:G,y1:G-160+50,d:1.6},               /* up to where the hands reach the lip */
   {k:'mantle',x:690,y0:G-160+50,y1:G-160,d:1},            /* over the lip: ends standing at 708, G-160 */
   {k:'look',d:1},                                         /* shade the eyes where the mantle ended */
   {k:'walk',x0:708,x1:900,d:1,pose:'bal'}];
  J.dur=7.1;J.demo={birds:[0,1,2].map(i=>({x:200+i*300,y:80+r()*60}))}},
 world(J){
  const c=J.cv.cliff||(J.cv.cliff=demo_cliff(J));blit(c,700,G-160);   /* cached picture, rebuilt by the engine's J.cv reset when S changes */
  g.fillStyle=J.th.gr[1];g.fillRect(J.x0,G,700,H-G);
  g.strokeStyle=OL;g.lineWidth=1.3;for(const b of J.demo.birds){const x=b.x+J.t*40,f=Math.sin(J.t*8+b.x)*4;g.beginPath();g.moveTo(x-6,b.y-f);g.lineTo(x,b.y);g.lineTo(x+6,b.y-f);g.stroke()}},
 step(J,dt){if(J.seg.k==='climb'&&hsh(Math.floor(J.t*6),9)<dt*6)J.parts.push({x:P.x+8,y:P.y,vx:20,vy:0,gy:600,l:1.2,m:1.2,c:J.th.dirt[1],s:3,k:'pebble'})}};
function demo_cliff(J){const p=mkCv(900,H-(G-160));onto(p[1],()=>{g.fillStyle=lg(0,0,0,200,J.th.dirt[0],J.th.dirt[1]);g.fillRect(0,0,900,H);g.fillStyle=J.th.gr[1];g.fillRect(0,-2,900,8)});return p[0]}
```

## Leaving and arriving (the core does these; no scene work needed)
- **Leaving:** there are no stones any more (`rightStones()` now sets `stones=[]`).
  - On a normal island the hero walks to the right edge (`WW+4`, where the ground ends at `WW+10`), and the screen fades over the last stretch, at least 0.6 s.
  - On a tower summit the hero takes slow steps to `gs.top.x1-8` while the screen fades.
  - Before the walk starts, the island's checkpoint is saved again after the iron and wood are banked, so reloading mid-journey cannot count them twice.
  - Then `endCut('leave')` starts the journey. Enter during the leave walk skips straight to the next island.
- **Arriving:** the hero walks in from x=-40 to 70 (80 in the castle) on the ground, and the screen fades in. The camera stays at the island's left end: only `'leave'` may look past the ends, and the frame loop leaves the camera alone during a journey.
- **Ending:** a journey ends at `J.dur`, on Enter, or on a tap or mouse click on the game (touch screens have no Enter; a tap or click during the leave walk does nothing). The engine then sets `cut=null`, resets `P.ln`, `P.lt` and `P.ear`, and calls `setupStage(wv, NEXT)`, which plays the usual arrival.

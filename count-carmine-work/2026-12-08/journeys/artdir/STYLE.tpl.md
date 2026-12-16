# STYLE.md: how journey scenes should look

The 8 journey scenes must look like the rest of Count Carmine. This guide comes from reading base.html
(drawBg/buildBg/strip/clouds/isles/ruins, rockCv/grassCap/slabCap/rockTex, tree, drawP, human/dBat/dSlime, halo/pillar/blast,
buildCastle, brazier, drawCamp, the NEXT ISLE sign in drawWorld, titleSky) and from the reference sheets in `artdir/`:
`themes.png` (the game in all 15 themes), `specimens.png` (zoomed props and foes), `board.png` (the snippets below on
4 themes, plus water on 8 themes and the stairs palette), `water.png` (water on autumn, sunset, dusk and grave, plus the stairs),
and `zoom.png` (the snippets at 3x, with the cave lit and unlit). Every snippet below is copied verbatim from `artdir/snips.js`.
`kit/run.sh artdir/style-test-run.js <dir>` (this file's code blocks plus `snips-test.js`) runs each snippet on all 15 themes
plus TTH without an error.

## 0. Ten rules
1. **Flat shapes with soft gradients.** No canvas `shadowBlur` or `filter` anywhere: they are the slowest thing a canvas can do. For light, use `halo()` and `pillar()`.
2. **Light comes from the upper left, whatever the sun's position.** The orb is drawn at the upper right (x 610), but every shaded thing in the game is lit from the upper left: rocks are lit on the left and darkened on the right 38%, and highlights sit up and to the left. Don't relight the hero.
3. **Outline creatures and props; never outline terrain.** Rocks, ground, trees, clouds, water, far things and glows have no outline.
4. **Colours come from the theme** (`J.th`, use it through `K_pal`). Fixed colours are kept for wood, rope, fire, gold and the castle stair.
5. **Depth:** far things are mixed toward the sky, near things toward black. See §3.
6. **Scale:** the hero is about 64 px tall. Size everything against that (§2).
7. **Animate from `J.t`, not `T`.** `T` advances only in the frame loop, so `jAt()`/`jShot()` (which call `step()`) would show a still scene.
8. **Cache static art** in `init` (mkCv/onto) and rebuild it when `J.S!==S`. A frame only blits and adds a few small moving pieces.
9. **Name helpers `<kind>_x`.** The snippets are written as `K_x`, so rename `K_` to your kind (`bridge_rope`). Never write a top-level `const` or `let`: if two scenes paste the same one, the whole page stops with a syntax error. Use functions or fields on `J`.
10. **Never assume `leaf`, `trunk`, `hill`, `glow` or `orb` exist.** The `ar` themes (volcano, arcane, quarry, grave, moon, crimson) have no leaf, trunk or hill. Only the ar themes and castle have glow. Storm has no orb, and TTH's orb is ''.

## 1. Palette header (put it in init: `J.pal=K_pal(J.th)`)
`mix(a,b,t)` and `hexA(c,a)` accept only `#rrggbb`. Every colour `K_pal` returns is `#rrggbb` (checked on every theme) except `snow[2]`, which is an rgba: use it only as a fill.
```js
{{K_pal}}
```
- `glow` falls back to ice blue `#8fdcff` on star or moon themes (night) and warm `#ffc870` otherwise. Torches always use fire colours (§5.9).
- Wood is the game's sign and chest browns pulled 25% toward `dirt[0]`, so it sits in the theme. It is outlined in `#2a1608`.
- Water mixes sky and mountain colours and is then pulled 45% toward blue `#3a7ac0`, so it reads as water on orange skies (autumn, sunset) too.
- Fixed colours borrowed from the game: gold `#caa24a`/`#ffd24a`; banner red `#b01c44`→`#6a0f28`; fire `#ff7a2a`, `#ffb23a`, `#fff0a8` with halo `#ff9a3a`; dust puffs `#c9a46b`; iron `#2a2430`; stones `#8a8698`/`#6c6878` (camp ring).

## 2. Sizes next to the hero (logical px; feet at P.y, y up is negative)
| thing | size | where it comes from |
|---|---|---|
| hero | 64 tall (plume tip about -64, head centre -50, shoulders -39, hips -23); body about 18 wide | drawP |
| hero shadow | `ellipse(P.x,P.y+2,15,4)` `rgba(0,0,0,.25)`; draw it under the hero on any floor | drawWorld |
| hand reach | about 16.5 from the shoulder; climb holds about 17 px apart (one hand cycle per 34 px) | DESIGN |
| signpost | post 6-7 wide, 58-62 tall; board 22 tall from -78 to -56; `bold 11px FB` text in `#2a1608` | NEXT ISLE sign |
| bridge | posts 40-46; back handrail 30 above the deck, front 26; planks 9x4.6 every 11 (2 px gaps); suspenders every 30-35; sag 15-20 per 300 span; snapped gap 16-22 | new |
| stone steps | rise 10-12, run 26-32 (a boot is 13 long) | new |
| stepping stones | 22-30 wide, 5-8 above the water, 40-60 apart | new |
| trees | `tree()` is (70..120)*s tall with s .7-1.3, so 1.1-2 times the hero; pines the same | tree |
| crystals | 20-40 tall at hero depth (`K_crystal` s 1-1.4) | ruins() crystal, enlarged |
| torch | stick 17, flame about 14, mounted 56-70 above the floor (head height) | brazier/camp |
| stalactites | 18-45 long; keep the tips above the walk line minus 80, so the head never pokes through | new |
| gate / door | 90-110 tall, 60-70 wide (1.5-1.7 hero) | archPath |
| cairn | 20-30 tall from 4-6 stones (camp ring stones, OL 1); flag pole 40 | camp |
| fallen column (to hop) | 18-24 across, hop h 30-40 | new |
| birds | 12-16 span far (`K_bird` s .6-1); eagle about 40 span at s 1, s .5-.8 when circling far | new |
| bats | `dBat` is 44 wide at 1x; the title uses .55-.73 | dBat/titleSky |

## 3. Depth and parallax
Inside `world(J)` (already translated by -J.cx,-J.cy), give a layer parallax q with
`g.save();g.translate(J.cx*(1-q),J.cy*(1-q));...;g.restore()`. Wrap the layer width or tile it.
| layer | q | colour rule | details |
|---|---|---|---|
| sky + far mountains (drawBg) | .1 | `ridgeU` fades from `mt` to `mix(mt,sky[2],.45-.6)` at the base | game |
| clouds | .1-.35, plus drift T*(5+2k) | `cl`, underside `mix(cl,sky[0],.35)` | game |
| floating isles | .22-.32, bob 3 px | `mix(c,sky[1],.4-.5)` | game |
| hills | .32 / .5 | `hill[n]`, falling to `mix(hill,'#000',.28)` | game |
| ruins silhouettes | .25 / .5 | `mt[0]` / `mt[1]` flat | game |
| mid props (far trees, cliffs) | .6-.8 | `p.far(c,.25-.35)`, or a `hexA(sky[2],.3)` wash with source-atop (as decorCv) | wash is game, q is mine |
| world (hero, props) | 1 | theme colours, texture, outlined props | game |
| cloud sea below the hero | .7-.9 | `K_cloudSeaCv`, `cl` mixed toward `sky[2]` | mine |
| foreground (leaves, rocks, grass at the bottom edge) | 1.25-1.5 | `p.near(c,.4-.55)`, no outline, no texture; never cover the hero for more than about .3 s | mine |
More sky in the mix means further away: about .25 for a little distance, .45 for far, .6 at the horizon. Far things lose texture first, then highlights.

## 4. Shading, outlines, glow
- **Masses** (rock, ground): a vertical gradient from `dirt[0]` to `dirt[1]`. Strata are wavy `rgba(0,0,0,.13)` lines 2-4 px wide every 17-24 px. Blobs use `rockTex(w,h,r)`, which is global and theme-free: dark `rgba(0,0,0,.22)` pebbles with a `rgba(255,255,255,.13)` highlight up and to the left. Cracks are `rgba(20,10,6,.45-.75)` at 1.3-1.6. Finally a horizontal shade: the left edge brighter by .06-.1, the right 38% darker by .16-.22.
- **Cylinders** (trunks, posts, pillars): a horizontal gradient light→mid→dark, left to right, e.g. `lg(x-w,0,x+w,0,light,mid,dark)`.
- **Top edges:** a 2-2.5 px band of `gr[2]` or `rgba(255,255,255,.25)`, then a dark `rgba(0,0,0,.3-.35)` line under the lip (slabCap).
- **Outlines:** characters use `OL` `#161020` at 1.3 (joints 1.1), `lineJoin='round'`. Wood props use `#2a1608` at 1.1-1.4. Iron, stone props and cairn stones use `OL` at 1-1.1. Creatures use a dark tint of their own colour: bat `#12061a` at 1, wolf `#14121c` at 1.3, slime `#143a26` at 1.4. For a thick outlined line (rope, handrail), stroke the dark colour at w+1.4 and then the colour at w, the same trick as arm2.
- **Glow:** `halo(x,y,r,c,a)` is an additive cached sprite, cheap; use alpha .3-.6. `pillar(x,y,w,h,c,a)` is a column of light (gates, shafts, a lit doorway). On bright skies keep glows small or skip them, because additive light washes out.
- **Highlights:** use white at .06-.25 and shade at .13-.35, never pure white or black fills on props. Wet rock gets short `rgba(255,255,255,.3-.45)` streaks on the lit edge.

## 5. Recipes
### 5.1 Rock face, cliff, ledge (climb, bridge ends, falls)
Build the outline path yourself (keep a straight-ish face where the hands go), then fill it. Cache the result.
Narrow masses (300 px or less: cliffs, columns) get the side light. Wider ones (floors, ceilings, long ground) get only the vertical gradient, so tiles join.
```js
{{K_rockFill}}
```
Caps on a ledge: `g.save();g.translate(0,y);p.ar?slabCap(x0,x1):grassCap(x0,x1,r);g.restore()`. Snow themes add `K_snowCap` (§5.11).
`grassCap`, `slabCap` and `rockCv` read the global `th` (equal to `J.th` during a journey). `rockCv` is a floating platform, not a cliff.
Handholds: small dark ledges, a 6x2 `rgba(0,0,0,.35)` lip under a 6x1.5 `rgba(255,255,255,.18)` top, every 17 px up the climb line.
Pebbles falling from the boots: J.parts `k:'pebble'`, colour `mix(th.dirt[0],'#888888',.5)`.

### 5.2 Wooden post, rope, planks (bridge, sign, fences)
```js
{{K_post}}
{{K_sagY}}
{{K_rope}}
{{K_plank}}
```
Draw order for the bridge: back handrail rope, then suspenders (1 px `p.rope[0]` straight strokes), then the deck planks, then the posts, then the hero, then the front handrail (`K_rope` w 1.8). The deck: `y=K_sagY(y0,y1,sag,u)` plus an extra dip of about 6 px * (1-|x-P.x|/60) near the hero. Plank angle is about the slope of the sag. A snapped plank tumbles as a J.parts-like piece: draw it with `K_plank` while it rotates, then fade it into the clouds.

### 5.3 Signpost with the island's name (the NEXT ISLE board, re-coloured)
```js
{{K_sign}}
```
Long names: shorten to "Isle 6 of 23" on the board and put the name in the title card.

### 5.4 Water: stream, pool, ripples
```js
{{K_water}}
{{K_ripple}}
```
Splashes are J.parts `k:'drop'` in `p.water[0]`, with `vy` -60..-140 and gy 500. A stepping stone is an ellipse in `mix(th.dirt[0],'#888888',.5)` with a light facet `rgba(255,255,255,.18)` up and to the left (the decor rock), plus a `K_ripple` at its waterline.

### 5.5 Waterfall
```js
{{K_fallCv}}
{{K_fall}}
{{K_rainbow}}
```
Build the strip in init (`J.fc=K_fallCv(p,40,180)`). Each frame, `K_fall(p,J.fc,x,y,h,J.t)`. Behind-the-falls: draw the fall in `front(J)` at `g.globalAlpha=.6-.7`, so the hero shows through. Add spray as J.parts 'drop' (white, .4 alpha). The rainbow (sunny themes only) goes behind the fall at the foot.

### 5.6 Cave walls, stalactites, darkness
The back wall is `lg(0,0,0,H,p.cave[0],p.cave[1],p.cave[0])` with `rockTex` at .5 alpha. Ceiling and floor are `K_rockFill` masses; give the floor a 2 px lit lip. Stalactites hang from the ceiling edge. Drops fall from the tips (J.parts 'drop', `p.water[0]`) and splash.
```js
{{K_stalactite}}
{{K_dark}}
```
Call `K_dark` in `over(J)` with screen-space lights `[x-J.cx, y-J.cy, r, colour?]`. Use the hero at r 110, each crystal or torch at 90-120, and the mouth and exit at 200-260. Darkness alpha .72-.82 (.78 in board.png). Fade it in at the mouth and out at the exit. It costs one screen fill and a few sprite draws.

### 5.7 Crystals (cave, ruins, quarry); they glow in `p.glow`
```js
{{K_crystal}}
```
Far crystals: the ruins() diamond (`hexA(glow,.85)` with a white half facet at .5), no halo.

### 5.8 Runes (ruins)
Stroke `hexA(p.glow,.8)` at lineWidth 1.5 (small angular glyphs, 6-10 px) cut into stone, and put `halo(x,y,14,p.glow,.35+.25*Math.sin(J.t*3+i))` over each. Rune circles use the arcane pattern: dashed rings at `hexA(glow,.28)`, lineWidth 3. Motes are J.parts 'spark' in the glow colour, rising slowly.

### 5.9 Fire: torch, brazier
```js
{{K_flame}}
{{K_torch}}
```
A standing fire bowl is the game's `brazier(x)` (global; it draws at G and uses `th.glow`, which only ar themes have), so copy its shapes rather than calling it. Sparks: J.parts 'spark' `#ffd24a`, rising and fading.

### 5.10 Stone steps and the castle (stairs scene)
```js
{{K_steps}}
{{K_castle}}
```
Stairs palette (fixed; the stairs do not use TH.castle, whose drawBg draws the throne hall):
- Sky: TTH, which is dusk with no sun. In `back(J)` swap the theme for the call (tested: renders, and `th` comes back): `const o=th;th=TTH;BGC=J.bgc&&J.bgS===S?J.bgc:null;drawBg();J.bgc=BGC;J.bgS=S;th=o;titleSky()`. titleSky paints the blood moon at a fixed (668,200) in screen space, plus 6 bats.
- Steps: `['#2e2640','#4a4060','#6a5e86']` (buildCastle's pillars).
- Castle body: `#1a1024` near; mix toward TTH.sky[1] `#8a5fc0` by .2-.35 for the far wings.
- Windows: `#ffb04a`, flickering .75-1.
- Banners: `#b01c44` with `#caa24a` trim.
- Gate: `archPath(x,y,w,h)` (global) filled `#120e1a`, opening to `#ffd9a0` with `halo(...,'#ffaa50',.5)` and `pillar(x,y,w*1.2,h*1.3,'#ffd27a',.5)`.
- Mist at the foot: `lg(0,y,0,H,'rgba(200,180,220,0)','rgba(200,180,220,.35)')` in two drifting bands.

### 5.11 Snow, wind
```js
{{K_snowCap}}
```
Use snow when `th.amb==='snow'||th.pine` (snow, and moon, which has amb snow). Ridges on highsky, storm and sunset are rock with grass, or dust on sunset. Wind streaks are white lines `rgba(255,255,255,.5)` 12-30 long, moving at 300-500 px/s (snow), or `hexA(th.dirt[0],.4)` (dust). The cape and tufts lean downwind by adding a constant to the sway.

### 5.12 Grass tufts
```js
{{K_tuft}}
```
For long runs, cache `mkGrass(x0,x1)` and draw it with `drawGrass(c,y,ox)`. Both are global; drawGrass culls by the global `cam`, which the CORE sets to J.cx in the default background. Set `cam=J.cx` yourself if your scene draws its own `back`. Stone themes (`p.ar`) get no grass and no flowers: use pebbles, `th.gr` ellipses with a white .2 top highlight.

### 5.13 Trees, and what to use when the theme has none
```js
{{K_snag}}
{{K_tree}}
```
`tree()` reads the global `th` and throws on ar themes; `K_tree` guards that. Snow themes get pines automatically (`th.pine`). Without leaves:
- volcano: charred snags (`K_snag(...,mix(th.dirt[1],'#000000',.3))`) and rock spires (ruins 'spires' triangles), lit from below by `halo(...,th.glow,.3)`.
- quarry: spires plus `K_crystal` clusters.
- arcane: broken pillars (`gr` gradient, slab cap) and floating crystal shards.
- grave: snags in `mix(th.mt[1],'#000000',.2)` and tombstones (`rr` with a round top, `th.gr[0]`).
- moon: pale snags `mix(th.gr[1],th.sky[1],.3)` and towers.
- crimson: black snags and towers with `hexA(glow,.8)` windows.
Ivy (ruins) only when `p.leaf`: 1.2 px strokes in `leaf[0]` with 2 px `leaf[1]` leaves.

### 5.14 Birds, eagle, bats
```js
{{K_bird}}
{{K_eagle}}
```
- Day themes: flocks of 3-5 `K_bird`s, 25-40 apart, with phases 1.7 apart, drifting 20-40 px/s.
- Storm: 1-2 birds struggling.
- Night, ar themes (grave too: dark birds vanish on its sky) and stairs: bats instead, as in titleSky: `g.save();g.translate(x,y);g.scale(s,s);dBat({a:J.t*34+i*2,hf:0});g.restore()`, with s .5-.75.
- Eagle (climb): circle on `x=cx+cos(J.t*.6)*R`, `y=cy+sin(J.t*.6)*R*.35`, `dir=-sgn(sin(J.t*.6))`.

### 5.15 Clouds below, far peaks
```js
{{K_cloudSeaCv}}
{{K_peak}}
```
`cloud(x,y,s,col,shade)` is global (cl and its shade are passed in). Cache the cloud sea once, then blit it at q .7-.9 with a 2 px bob (`Math.sin(J.t)*2`). Peaks go in rows at q .15/.3/.5 with `k` .6/.45/.3 (further means more sky).

## 6. Motion recipes (everything from `J.t`)
- Sway (grass, ropes, flags): `Math.sin(t*1.8+x*.03)`.
- Bridge sway: `Math.sin(t*1.3)*2` px, applied to the deck and rails together.
- Flicker (fire): `Math.sin(t*11+x)`, `t*13` and `t*15` mixed in.
- Glow pulse: `.75+.25*Math.sin(t*2.4+x)`.
- Bob (floating things): 3 px, `Math.sin(t*.5+i)`.
- Flag wave: `Math.sin(t*7)*2.5`.
- Bats: `a=t*34+i*2`.
- Birds: flap `t*9`; eagle: flap `t*3.2`.
- Water: glints scroll `t*(.06..14)` of the width; falls scroll 170 px/s.
- Give each repeated thing a different phase: `hsh(i,k)` or `+x`.
- Each scene needs at least 4 of these moving at once (DESIGN).
- Particle colours:
  - dust `#c9a46b`
  - snow puff `#ffffff`
  - splash `p.water[0]`
  - pebble `mix(th.dirt[0],'#888888',.5)`
  - spark `#ffd24a`/`p.glow`
  - leaf `p.leaf?p.leaf[1]:'#e0702a'`

## 7. Composition
- The camera keeps the hero at screen x of about 304 (.38W) and the feet at y of about 300 while climbing. Put the goal (sign, gate, exit light, next cliff) to the right.
- Letterbox bars cover y < 32 and y > 418. The title card sits at the top centre (about x 220-580, y 32-110) from .3 s to near the end, so keep faces, gates and the moon out of that box.
- The hero must read against everything. Keep a calm, mid-value area behind the hero, and keep the hero's saturated blue (`#2548a8`-`#4f80f4`), red cape and gold out of the props right behind him.
- Every floor the hero touches needs a visible top edge (a cap, a plank lip, a step highlight) and the contact shadow.

## 8. Performance
- Cache any static picture in a canvas: `if(!J.art||J.art.S!==S){J.art={S,...}}`, made with `mkCv(w,h)`/`onto(ctx,fn)` and drawn with `blit(c,x,y)`. A canvas costs w*h*S² pixels: tile wide scenes in pieces of 1024 px or less and blit only the tiles in view. To avoid seams, each tile replays the whole layer in world coordinates with the same seed, clipped by its own canvas: `onto(tile,()=>{g.translate(-tx,0);<kind>_layer(RNG(J.seed+7))})`.
- `el()` does not begin a path. Begin one, add many ellipses, then fill once.
- Gradients created per frame are fine a few at a time; inside loops, use a cached canvas.
- `setLineDash` only on a few ropes.
- Per frame, aim for under ~40 animated paths plus particles (≤ 150). In `snips-test.js`, the animated snippets together cost about 1 ms per frame headless (fall, water, crystal, torch, rope, bird, eagle, darkness).
- No per-frame `getImageData`, `shadowBlur`, `filter`, or text measuring in loops.

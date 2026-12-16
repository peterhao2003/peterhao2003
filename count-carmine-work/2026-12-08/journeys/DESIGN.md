# Journeys between islands — design brief (read all of it)

## What the owner asked for (their words)
"I want more getting-to-next-level animations. Currently I think the level jumping is lame. I want something like
climbing a mountain, walking from place to place. In short I want more animations, and make them with details."

Today, when the hero leaves a cleared island, they hop over three floating stones, the screen fades, and on the next
island they hop over three stones again (`startCut`/`upCut`/`endCut`, about line 597 of base.html, "island-to-island
cutscene"). We replace that with JOURNEYS: a short animated scene of its own (about 5.5 to 7 s) in which the hero
really travels: walks, climbs a cliff, crosses a rope bridge, wades a stream, goes through a cave, climbs the stair to
the castle. Detailed, alive, and in the colours of the island ahead. Enter skips it at any moment.

## The game (base.html, version 1.4.0, read-only)
A single-file canvas game, 800x450 logical pixels (W=800, H=450, ground line G=370), drawn with `g` (the 2D context,
already scaled by S). Terse JS, comments in plain English. Helpers you should use (all global):
mkCv(w,h)->[canvas,ctx] (logical size, scaled by S; canvas.lw/.lh), onto(ctx,fn) (draw into it: swaps g), blit(c,x,y),
lg(x0,y0,x1,y1,...colors) linear gradient, radg(x,y,r0,r1,...colors), hexA('#rrggbb',a), mix(c1,c2,t), rr(x,y,w,h,r)
rounded-rect path, circ(x,y,r) circle path, el(x,y,rx,ry) adds an ellipse to the path, halo(x,y,r,color,alpha) soft
additive glow, pillar(x,y,w,h,c,a), star4(x,y,r,rot), tree(x,scale,rng) (uses th.leaf/trunk, th.pine), rockCv(w,seed),
dBat({a,hf:0}) draws a bat at the origin, RNG(seed)->()=>0..1, hsh(i,k) hash noise 0..1, clamp, lerp, ease, eOut,
sgn, PI, TAU, T (game clock, seconds), DT (frame dt), OL='#161020' (outline colour, lineWidth ~1.3), FB / FD fonts
(body, display "Cinzel"). The hero is drawn by drawP() at P.x,P.y (feet), facing P.f. `th` is the current theme.

Themes (TH[key]) have: sky[3], mt[2], gr[3] (grass dark..light), dirt[2], cl (cloud colour), orb (sun/moon colour or
null), amb (pollen, leaves, fireflies, rain, snow, embers, runes, dust), and some of: hill[2], leaf[3], trunk, pine,
stars, moon, big, glow (magic light colour), ar ('spires','pillars','tombs','towers' = ruined/rocky themes without
leaf/trunk), castle. Keys: meadow highsky sunset autumn dusk storm snow night volcano arcane quarry grave moon crimson
castle. Theme of island index s: STH[s] (ROUTE defs carry .th, .name, .goal, .kind, .tall).
Background: drawBg() draws the current theme's sky, sun/moon, far mountains, floating isles or ruins, clouds and hills,
scrolled by the global `cam` (parallax strips sized from the global WW). drawAmb() draws the theme's weather particles
(set up by initAmb()). vignette() darkens the screen edges. TTH is the title scene's theme (dusk without a sun) and
titleSky() paints the title's blood moon with bats — useful for the castle approach.

## Architecture (the CORE builds this; scenes plug into it)
1. Leaving an island: no more stones. The hero walks to the right edge (on a tower summit: along the summit ledge) and
   the screen fades to dark while they walk on. `rightStones()` stops making stones (keep the function, make it set
   stones=[]), so nothing floats at the exit any more.
2. endCut('leave') starts the JOURNEY (cut.kind 'journey') instead of setting up the next island.
3. The journey: `startJourney()` picks a scene kind for the island ahead (table below, never the same kind twice in a
   row, deterministic from wv), sets `th` to the destination theme (TH.castle's look is NOT used: for the boss the
   scene is 'stairs'), sets WW large enough for the parallax strips (e.g. the scene width + 400), BGC=null (so drawBg
   rebuilds in the new colours) and initAmb(). It builds `J` (cut.j) = {k, t, dur, th, def, label, segs, gy, x0, x1,
   y0, y1, cx, cy, parts:[], seed, S}. Next-island label: def.goal==='boss' ? "Count Carmine's castle" :
   (wv+1>NS+1 ? 'Endless isle '+(wv-NS) : 'Isle '+(wv+1)+' of '+(NS+1)), plus def.name.
4. `upJourney(dt)` (called from upCut when cut.kind==='journey'; step() already routes to upCut while `cut` is set):
   advances J.t, positions the hero from the segment list (below), runs scene.step, updates J.parts (simple particles:
   x,y,vx,vy,gy(gravity),l(life),m,c,s(size),k(kind: 'dot','dust','drop','leaf','spark','pebble'; drawn by the engine)),
   moves the camera (J.cx toward P.x - W*0.38, J.cy toward min(0,P.y-300), both clamped to the scene bounds), and
   ends the journey when J.t >= J.dur or tap('enter'). Ending: cut=null; setupStage(wv,NEXT||undefined) (which itself
   calls startCut('arrive')).
5. Arriving: the hero walks in from the left edge (x -40 to 70 on the ground, like the castle arrival today); no
   stones; the camera stays at the island's left end (fix the camera line in the frame loop, which today lets
   cutscenes look past the island ends: only 'leave' may do that). Fade in as today. Everything else about arriving
   stays (endCut('arrive') messages, arrived(), saving).
6. `drawJourney()` (called from draw() right after `if(dirty)buildCaches();` when cut&&cut.kind==='journey', then
   draw() returns): draws in this order:
   a. background, screen space: scene.back(J) if the scene has one, else the default: fill the sky colour, then
      g.translate(0, -J.cy*0.25) (the far background sinks as the camera rises), set cam=J.cx (and camP) and call
      drawBg();
   b. g.save(); g.translate(-J.cx,-J.cy): scene.world(J); then the hero drawP(); then scene.front(J); then J.parts;
      g.restore();
   c. scene.over(J) (screen space, optional: cave darkness, mist, foreground leaves...);
   d. drawAmb() unless scene.noAmb; vignette();
   e. letterbox bars (top and bottom, ~32 px, slide in over 0.4 s at the start), a title card at the top centre:
      small "Journey to" + the label and the island name in FD (Cinzel) with a thin ornament, fading in at 0.3-0.9 s
      and out before the end; "Enter skips" small at the bottom inside the bar;
   f. fade: dark at the start (fade=1 then the frame loop fades it) and fading out over the last 0.45 s.
   No HUD during a journey.
7. Tests and shots need: `window.__jforce='kind'` forces the kind; `jTest(kind,opts)` sets up a fresh run (localStorage
   cleared, slot 1, opts.dsel difficulty), clears island opts.s (default 5) and leaves toward a destination def
   ({th:opts.th, goal:opts.goal||'clear', name, ...} merged over routeOpts(s+1)[0]) and starts the journey right away
   (no leave walk); `jAt(t)` steps the journey with step(1/60) until J.t>=t (returns J; if the journey ended returns
   null); `jShot(t,label)` = jAt(t), fade=0, draw(), SHEET.grab(label). Put them in the game file (they are tiny).

## Segments (J.segs): the hero's script, in order. Each has d (seconds) and k:
- walk {x0,x1,(speed implied), pose?:'bal'}: y follows J.gy(x) (the ground/deck/stair line of the scene); run cycle
  speed matched to the walking speed (P.wt += dt * v * 0.05); 'bal' = arms held out for balance.
- hop {x0,x1,y0?,y1?,h}: a jump arc of height h (y0/y1 default to J.gy at x0/x1); dust and a little crouch on landing.
- climb {x,y0,y1}: hand over hand up a vertical face whose surface is at x+10 (hero's front = right); see poses.
- mantle {x,y0,y1}: hands on the lip at (x+12,y1); pull up and roll forward onto the top (ends standing at x+18,y1).
- look {}: stand, the front hand shades the eyes, looking ahead (admiring the view / the destination).
- wait {}: stand still (idle breathing).
- custom {path(u,J)->{x,y,on}, pose(u,J)->jp|null}: for a scene's own moves (u = 0..1 through the segment).
The engine sets P (x, y, f=1, on, vy, mv, wt, jt, lt) every frame from the current segment; nothing else may move P.

## Hero poses (the CORE adds them to drawP; base.html drawP is at about line 1776)
cut.jp (null when not in a journey pose) = {fh:[x,y] front hand, bh:[x,y] back hand (local coords), lg:[tf,kf,tb,kb]
leg angles, lean, stow:true}. Local coords: origin at the feet, y negative is up, the hero faces +x. Front shoulder
(3.9, -38.6+by), back shoulder (-3.9, -38.9+by) (by = 0 in the air), arm length about 16.5 (two 8.3 bones, see
arm2). Leg angles: tf/tb thigh angles (negative swings the leg forward/up), kf/kb knee bends (positive bends); see the
existing run/air/crouch cases. Hooks, all small:
- when cut.jp exists: stow the current weapon like making camp does (`if(cp>=0&&!STOW[w].hip)stowW(w,STOW[w])` and its
  hip twin: make them (cp>=0||jp)); the usable shield is slung on the back (shFront false, `if(she2&&!sk)` allows jp);
  set ftool='grip' (add an empty `else if(ftool==='grip'){}` branch so no weapon is drawn in the hand), hov=jp.fh
  (front hand position; `if(hov){hX=hov[0];hY=hov[1]}` already exists), ang/off/spin 0, lean=jp.lean||0;
- back arm: `if(jp&&jp.bh)arm2(-3.9,bsy,jp.bh[0],jp.bh[1],sleeve,sleeve2)` before the bow/shield/swing cases;
- legs: `if(jp&&jp.lg){tf=..;kf=..;tb=..;kb=..}` before the other leg cases;
- after a stowed pose ends, set P.wsw=.3 so the hero draws the weapon again (the existing draw animation).
Climb pose: the body faces the wall (P.f=1), P.on=false (so hips are fixed), hands alternate: each hand grips and
slides from about y-53 down to y-39 while the body rises, then reaches up again in an arc (x about 8-12 for the front
hand, 4-6 for the back hand: stay within reach); legs alternate: one knee drawn up high against the wall while the other
leg pushes straight; one hand-over-hand cycle per ~34 px climbed. Mantle: both hands on the lip, legs tucked, body rises
then rolls forward. Look: front hand at the brow (check the head position in a screenshot), weapon stowed. 'bal':
arms out to both sides, walking.

## Scene modules (built in parallel, one file each; the CORE provides the registry and a fallback)
`const JNY={};` then the marker line  /* @journey-scenes */  — each scene file is inserted right after the marker and
contains only:  JNY.<kind>={ init(J){...}, back(J){...}?, world(J){...}, front(J){...}?, over(J){...}?, step(J,dt){...}?, noAmb?:true };
plus, if needed, helper functions named <kind>_something. Nothing else, no edits elsewhere. init(J) must set J.dur,
J.segs, J.gy, J.x0, J.x1 (scene x bounds for the camera), J.y0, J.y1 (y bounds; J.y0 may be negative for tall
scenes) and may cache static art (rebuild if J.S!==S; mkCv/onto). Use only deterministic randomness for layout
(RNG(J.seed), hsh), the theme in J.th (never assume leaf/trunk exist: ar themes have none), and keep per-frame work
small (cache, no thousands of paths). The CORE also writes a plain fallback scene 'walk' (the hero walks along a
grassy ridge), used when a kind is missing.

## Scenes (one builder each) and when they are used
| kind   | scene |
|--------|-------|
| bridge | A long rope bridge between two floating islands above a sea of clouds: posts, two handrail ropes (one behind, one in front of the hero), planks that dip under each step (the deck sags most where the hero is), suspender ropes, a gentle sway; halfway a plank snaps and tumbles into the clouds and the hero hops the gap; birds, clouds drifting below; a signpost with the next island's name at the far end. |
| climb  | A mountain cliff: walk to the foot of a rock face, climb it hand over hand (cracks, strata, ledges with grass or snow, a few pebbles falling from under the boots), mantle over the top, stand and shade the eyes to look at the view (the camera has risen: clouds and floating islands far below), then walk on along the top; an eagle circling. |
| trail  | A path from place to place through woods/countryside: rolling hills, trees near and far (foreground trees darker, in front of the hero), a stream with three stepping stones the hero hops across with splashes, a wooden signpost with the next island's name, butterflies/fireflies/falling leaves by theme. |
| cave   | A cave passage: walk in through a dark mouth, along a tunnel lit by glowing crystals in the theme's glow colour (or torches), stalactites dripping (drops fall and splash), bats fluttering out, a darkness overlay with light around the hero and the crystals, then out into the light at the far end. |
| stairs | Only for the castle (the boss): night, the blood moon (titleSky), a long stone stair rising toward Count Carmine's castle (dark silhouette with lit windows and spires), torches flickering along the balustrade, mist at the bottom, bats; the hero climbs the steps; at the top the great gate opens with warm light spilling out; walk in as it fades. |
| ridge  | A high mountain pass: walking along a narrow snowy/rocky ridge with wind (cape and grass blowing, snow or dust streaking), balancing ('bal' pose) on the narrowest part, a cairn with a flag, then down a switchback path; peaks all around, clouds below. |
| ruins  | Ancient ruins: through broken arches and toppled columns with glowing runes (theme glow colour), a fallen column to hop over, a crumbling stair down, floating rubble, ivy if the theme has leaves, motes of light. |
| falls  | A cliff path behind a waterfall: walk along a ledge, the water roaring down in front (animated falling streaks, foam, spray particles, a rainbow in sunny themes), a gap to hop, wet rocks shining, then out into the open. |

Which kinds each destination theme may use (castle/boss is always 'stairs'):
meadow: bridge trail falls | highsky: bridge climb ridge | sunset: bridge trail ridge | autumn: trail falls bridge |
dusk: trail falls bridge | storm: climb ridge bridge | snow: ridge climb trail | night: trail cave bridge |
volcano: cave ruins climb | arcane: ruins cave | quarry: climb cave ruins | grave: ruins cave trail |
moon: ridge ruins climb | crimson: ruins cave

## Quality bar
- Matches the game's art: flat shapes with soft gradients, dark outline OL on characters and props, light from the upper
  left, theme colours. Detailed: every scene has at least 4 moving details (birds, swaying, water, particles, flicker...).
- The hero's moves must look right (feet on the ground/deck/steps, hands on the rock, no sliding through things).
- 5.5 to 7 s per scene. Never stuck: the journey always ends, Enter always skips, nothing throws on any theme, race,
  weapon (0 sword, 1 spear, 2 axe, 3 bow, 4 daggers, 5 rapier), shield or armour.
- Fast: a journey frame must not cost much more than a normal game frame.

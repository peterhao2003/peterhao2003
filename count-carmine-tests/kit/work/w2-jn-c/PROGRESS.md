# w2-jn-c (prefix jc): journeys 7 sky ferry, 8 mini boss gate, 9 walk down to a rest stop
Block inserted directly BEFORE "function jnBanner(" (one edit). Build: src/jc.js -> python3 mk.py -> edits.json + page.html.
Tests: tests/jc-test.js (run.sh with ABSOLUTE dirs). Films: films/ via fl.sh.

## Status
- [x] rest (jcRest, src/jc-rest.js): tests/jc-test.js all ok (JCK=['jcRest']); films rest-meadow, rest-z1 (autumn spear), rest-z2 (night), rest-storm
- [x] gate (jcGate, src/jc-gate.js): tests ok (JCK=['jcGate']); films gate-warlord (meadow by mistake), gate-all (6 bosses, own themes)
- [x] edits.json/page.html = shared+rest+gate (parts.txt)
- [x] ferry (jcFerry, src/jc-ferry.js): tests ok; films ferry-hs, ferry-z (sunset spear)
- [x] edits.json/page.html = all four parts
- [x] sound render test tests/jc-sound.js ok (axe, name, bump volumes lowered)
- [ ]  - [x] final page.html: tests/jc-test.js 43/43 ok; smoke ok; suite: only minis-usage fails (known)
- [x] perf (tests/jc-perf.js, ms/frame, noisy): forest .100, ferry .096-.097, rest .102-.107, gate .115-.125 (the zoomed background, jnPart, is
      the main cost; steady glows baked into backgrounds, merchant cached at 15 fps, portcullis cropped instead of clipped)
- [x] perf v2 (tests/jc-perf.js now compares against the forest in alternating blocks): gate background + front baked through the
      settled camera after 2.4 s (jcSnap), rest after 4.4 s; last run ferry .111/.101 vs forest .107/.102, gate .106/.102 vs .097/.100,
      rest .102/.095 vs .097/.093 (within about 9%, noise is about the same size)
- [x] final films on page.html: gate-all, gate-golem, gate-necro-z, gate-port, ferry-end-z, ferry-moon, rest-snow, rest-storm
- DONE. Possible polish: gate cost (drop its push-in zoom to make it cheaper), more boss-specific gate details.

## Decisions
- No edit outside my block. Card hidden for the gate by pre-filling s.lay.card with an empty picture (jnCard blits the cached layer).
- Rest camp redrawn in my block with runProps' exact shapes (no refactor of runProps: other agents edit near it).
- Picks: rest 60 on goal rest (storyboard 20; jnPick is weighted, 60 makes it ~95%); gate 3 on goal mini; ferry: highsky 3, meadow 2, sunset/autumn/moon 1, 0 on rest/boss.
- Rest: camera adapted (storyboard: static z 1.0): wide establishing view, closes in on the hero (z 1.3, 1.36 at the catch), ends on the fireside at 1.55;
  background baked once at 1.6x grain (jcCv) and drawn with jnPart. Hero x from a table (s.xt): stroll, faster at 3.35, stands at XS 532 at 4.3, sits at log 525.
  Storm rest: rain drawn at 40% by lowering AMB.rain.a during jnAmb (restored at once). Shadow: ellipse along the slope.
- Gate: boss sprite baked once from a mk() stand-in (never in enemies) as a black mask + eOutline rim; eyes per type (golem core lights; humans at the head front).
  Title layer 760 wide, font shrinks for long names (<=600 px). Card hidden by pre-filling s.lay.card with a 1x1 picture.
  Warlord's axe lands at a slant (-0.5) to read as chopped in. Particles (sparks, rings) are scene-owned (spark/ring/debris are not drawn in journeys).
- Ferry: camera adapted (storyboard: z 1.0 -> .92): close on the boat (1.4), easing out to 1.05 at 2.5-3.5 s to take in the island; sky/clouds unzoomed.
  Island layer has 130 px headroom for trees. Helmsman = human() on a mk('rogue') stand-in in the merchant's colours, drawn in front of the sail.
  Hero stays 'air' (legs hang from hips) all the time on the boat: sitting origin = gunwale+23, standing origin = gunwale. Hop start/land precomputed in start (s.hop).
- Test snapshot compares only mini bosses among foes (setupStage places the others at random each run).

# w2-jn-b (prefix jb): journeys 4 cave, 5 graveyard, 6 lava

## Layout
- src/jb.js (shared helpers + cave), src/jb-grave.js, src/jb-lava.js; `python3 mk.py` joins them into ONE block inserted directly before
  the line "function jnGlows(s,l){" -> edits.json (1 edit) + page.html
- tests/jb-test.js (prefix window.JBK=['cave'] to test one), tests/jb-sound.js (offline render of my 27 recipes), tests/jb-prof.js;
  rt/ = run dirs (ALWAYS pass absolute paths to run.sh)
- films: ./fl.sh <name> "<js prefix: window.JK/JT/JG/JM/JZ/JA/JB/JNM>" -> films/<name>.png
- perf: rt/p-all.js = JKS prefix + ../journey/jn-perf.js

## Status: DONE (final checks)
- all three built; tests/jb-test.js 37/37; jb-sound 2/2; suite on final page: run in rt/suite.txt (earlier run: all ok but minis-usage, smoke ok)
- films (16+ each): cave quarry/arcane/volcano + volcano zoom; grave night/dusk/grave + dusk & grave zooms; lava volcano/crimson/sunset + zoom
- perf ms/frame (headless software render, noisy): forest .11-.13, castle .17-.19, lava .14, grave .13-.16, cave .23
  cave: tried baking nodes/lit walls (after 3.8 s), dark copies + torch pool (before 2.5 s), no zoom (no gain) -> cost is spread out.

## Decisions
- All names jb*: jbHero (PZ wrapper, restores PZ/P.ln/P.flip/P.wsw/P.jt), jbDark (quarter-size darkness), jbDim/jbRing (night baked into
  copies + a clipped true-colour pool of light with a rim ring = same picture without a full-screen overlay), particles in s.pt.
- NEVER use s.kind (it is cut.kind='journey'!) -> node kind is s.nk.
- Journey keys 'cave','grave','lava'; sounds jn_cave_*, jn_grave_*, jn_lava_*; recipes <= 3 s; beds re-fired once.
- Picks: cave quarry/arcane 2, volcano 1; grave night 3, grave 2, dusk 2; lava volcano 2, crimson 2, sunset 1 (2 on Ember Fields/Ashen Span); 0 rest/boss.
- Departures: cave kneel strikes his own weapon over the torch (no camp flint outside camp), exit at x 560, weapon at ang .45 walking;
  grave camera only drifts 12/s, gate face-on at x 420 with the hero passing behind its right post, lantern hand lower (10,-36);
  lava columns tops at 300 (60 above the lava) sink 70, balance beat at 2.12 (he lands at 2.12), sunset lava body deeper, sc 1.

# w2-jn-a (prefix ja) progress
Task: three new journeys (mountain climb, snow pass, storm crossing) as ONE block directly BEFORE "function jnFlame(" in base.html 1.5.0.
Storyboards: work/story-journeys/FINAL.md sections 1-3.
Build: src/ja.js -> python3 mk.py -> edits.json + page.html. Tests in tests/, run with run.sh into rt/ (run.sh overwrites <dir>/page.html!).

## Decisions
- No edit outside my block. drawP is not touched: poses through PZ, set around jnHero by jaHero(); `air:1` makes the legs hang.
  jaHero saves/restores PZ, P.ln, P.jt (air stretch), P.wtSw (swim legs), P.dk (duck squash). Hands given as body points; pz.sp=1
  means they came from screen points (hipY subtracted).
- Stowed weapon: jaStow draws STOW[w] behind the hero (hip-worn ones after the hero).
- Cape wind: jnHero forces P.dash=0 (so cs stays small): jaCape draws an extra streaming tail behind the hero.
- Hold / shake / zoom are scene-owned: s.c = scene clock (stops while s.hd>0), s.shk decays, zoom applied inside my draw.
- fx/spark do not draw in journeys: every particle is scene-owned (s.pt, jaPart/jaTick/jaParts).
- Sound recipes <= 3 s (render-test limit), beds re-fired once mid-scene.
- Picks: climb 60 on goal climb (storyboard "10 wins outright", jnPick is weighted), 1 on highsky; snow 5; storm 5; all 0 for rest.
- Climb numbers (JAC): hero sc 1.4 (storyboard 1.2, bigger for detail), feet (416,340), wall face x 430, hold spacing SP 33.6 px, high hold
  screen y HI 265, 6 pulls -> scroll 201.6, the lip ends at screen y LS 267 (world LIP = LS-6*SP), so the top edge is visible from the start
  under the card (adapted from "slides in at 4.10"; the sun glow still rises behind it at 4.10). Slip drop 6 (not 8): the gripping arm is
  not over-stretched. Pulls 1-3 are 0.38 s (not 0.42) so the piton (1.44-1.96) fits before pull 4 at 2.05. Eagle scale 2 (not 1.2).
- Snow: no 'out' colour (the arrival starts black, a white fade-out would jump). Storm: spear/trident carried at ang .15 (not .9).
- Sound: jn_storm_crack and jn_storm_thunder_near were too loud (peak 1.65, 1.54): volumes halved; re-check with tests/ja-sound.js.

## Status (14 Dec, attempt 2)
- [x] all three journeys coded in src/ja.js (jaClimb, jaSnow, jaStorm), edits.json + page.html built by mk.py
- [x] tests/ja-test.js: 38/38 ok (start, own end, Enter, noScene, same end state, sounds have recipes, all themes/weapons/races, picks)
- [x] tests/ja-perf.js (vs forest) ok; tests/ja-sound.js ok except the two loud ones (fixed, re-check)
- [x] films (final build): climb-hs, climb-close (autumn), climb-sunset, climb-storm; snow-snow, snow-moon, snow-night; storm-storm,
      storm-night, storm-highsky (night/moon/highsky are forced robustness checks: snow and storm are only picked on their own theme)
- [x] suite: only minis-usage fails (known) - run on the build before the last visual tweaks (HX/HI, flash strip, pebbles); smoke ok on final
- [x] ../journey/jn-test.js on page.html: all ok except "rope bridge is the fallback" on snow (by design: snow now gets the snow pass)
- Final tweaks (after the suite run): pitons x1.6, eagle path closer (passes ~35 px from the helmet), its shadow on the rock, tink/crack/thunder
  volumes lowered (all 34 recipes peak <= .71). Films climb-hs/sunset/storm, snow-moon, storm-night re-shot on the final build.
- DONE. Possible polish later: rock ledges still a little regular; the stowed sword is hidden by the cape/head (as in camp).
- Run tests with ABSOLUTE dirs: ../../run.sh $PWD/tests/ja-test.js $PWD/rt $PWD/page.html
- Snow numbers: surface GY 350, feet sunk 12, sc 1.3, hero world 230+55c, camera 30c, gust 2.2 (hold .06, shake 3), pine bough y GY-92
- Storm numbers: path GY 360, sc 1.25, tree TX 430, hero 180+70c (pause 2.3-2.9), camera softplus-follow at screen 264, bolt 2.30 hold .10

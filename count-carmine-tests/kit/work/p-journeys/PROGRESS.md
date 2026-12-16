# p-journeys (prefix pj) - polish of rope bridge, forest trail, castle road, journey card (base 1.5.0)
## Status
- 09:xx started. Read README, docs. Builder folder work/journey (tests jn-test.js, jn-perf.js).
## Next
- run builder tests on base.html; film; list problems; fix.
- NOTE: run.sh/film.sh need an ABSOLUTE work dir (relative -> ERR_INVALID_URL, "NO RESULT").
- 09:50 base.html: tests/jn-test.js all 35 ok. tests/jn-perf.js (limit set to 1.3x): bridge 1.4-1.7x, castle 1.5-1.65x, forest 1.2-1.3x -> FAIL.
- films: films/fj.sh <name> '<config>' (fj-body.js). b-snow, b-snow-z, f-aut, c-cas, c-cas-z, f-night-z, b-volc, b-moon, card, sun.
## Problems found (by priority)
1. cost per frame over 1.3x play (bridge, castle). Calls/frame (tests/pj-calls.js): castle dBat ~845 calls, banners ~196, bridge planks save/rotate x40.
2. feet slide: planted foot sweeps ~11 px per rad of P.wt; journeys move 1.2-1.27x faster than the steps (bridge 170 @12/s, forest 178 @11/s sc1.25, castle 175 @12).
3. castle stair: hero follows the slope line, treads are 9 px steps (check feet).
4. sun disc darker than its halo ring (jnSky, shared helper - maybe leave).
5. night bridge: birds at night, no light on the bridge (lanterns would add light).
- 10:40 build: src/E.py -> python3 mk.py -> edits.json + page.html. tests/pj-perf.js = steadier cost test (median of paired 10-frame
  blocks; 'raster' = readback each frame, 'calls' = readback per block). FOUND: builder's perf restart bug (s.t=0 without restart: castle
  torches flare forever) -> fixed in my tests by JN[k].start(s) on wrap.
- DONE (cost): castle bats = 8 cached wing frames (pjBatFr), castle glows smaller flare (pjGlows), opaque sky picture (pjSkyO) for bridge
  (rays baked in, no breathing) and forest, forest shafts sliced (pjShaft), pjX rounding for mid islets/sign/trunk.
  Raster ratio now: bridge 1.2-1.45, forest 1.4, castle 1.8 (was 1.8-2.2 / 2.0 / 2.0).
- 11:20 bridge: sky+rays+far baked in one opaque strip W+80 sliding at .08 (pjSkyO w); forest: sky+ridge strip W+60; forest shafts
  baked into the mid tree layer (no breathing now); castle: zoom ends at z=1 at t=5.6 + camera snapped to device px (pjX), opaque
  csky, mist lowered 346->388 (it hid the feet), stair feet lifted 4.5 (pjCy). Raster ratio: bridge 1.06-1.24, forest 0.9, castle 1.3-1.6.
- 11:45 castle zoom ends at t=4.8 (e over 4.4 s); castle/road drawn in pieces (pjParts). castle raster 1.28-1.44 (noisy), calls ~1.0.
- walk cadence matched to speed (v/(11*sc)): bridge 14.5/19, forest 13, castle 15/11.7/13, enter 8.5. 24 edits.

## Session 2 (2026-12-14 afternoon) - base.html is now VERSION 1.6.0 (journey code unchanged from 1.5.0; jnFlame/jnGlows/jnBanner moved below).
- All 24 edits of session 1 still apply (mk.py rebuilt edits.json + page.html on the 1.6.0 base).
- Next: rerun tests (jn-test, pj-perf), film all three + card, list remaining problems, fix.
- 13:30 rerun on page (1.6.0): jn-test 34/35 (fallback check stale: 1.6.0 has jaSnow for snow -> bridge alternates; rewrite check);
  pj-perf: all ok except bridge/grave raster 1.33, castle raster 1.31 (noise level; recheck at end).
- Films s2-*.png. PROBLEM LIST (session 2), by priority:
  1. bridge: trees/spires on both islands are CLIPPED by the island picture (layer starts 50 above the grass): bare trunks, flat spires.
  2. castle: the walk into the hall (mode 'enter' at ~7.15 s) is hidden by the white fade (starts at dur-1.3=7.0).
  3. bridge hop: hero's shadow hangs in mid-air over the gap (pass sh:false in 'hop').
  4. forest: bottom rows 444-450 not covered by the path picture? (check crop)
  5. forest light shafts (baked into mid trees) barely visible.
  6. bridge to a dark theme: island left behind in full daylight colours; birds at night (bats?); no lantern light on the bridge.
  7. coverage film: bridge in every TH theme, forest in dusk/sunset/meadow.
  8. tests: fallback check; card width check (names x goals x hazards, widest + 70 <= 620?).
- 13:40 FIX 1 done (islands 460 tall, offset 180): films s2-b-trees, s2-b-spires show whole trees/spires.
- 13:55 FIX 2 done (castle walk-in: wait .5, walk to DX, pjIn 0..1 over .6 s, scale 1.05->.75, light swallows; wash dur-.9 over .6). film s2-c-in.
- 14:00 FIX 4 done (forest: fill rows GY+62..H under the path; film s2-bot2).
- 14:05 FIX 3 done (bridge hop: sh:false; film s2-b-hop).
- 14:20 FIX 5 done (forest shafts drawn OVER the mid trees, alpha day .55 / dark .3; film s2-f-sh2 shows them). Sign: one board when from name == to name.
- 14:30 FIX 6 done (bridge into dark sky: pjDark(c) 0..1 from sky[1] brightness; pjDim washes island A (.6), planks (.45), ropes mixed;
  pjLamps: lantern on each end post with flickering glow when pjDk>.3; bats (zigzag wings, sfx pj_bats_far) instead of birds when pjDk>.5).
  films s2-b-night, s2-b-night1.
- NEXT: perf recheck (bridge grave/night, castle), coverage sheet of all themes, tests (fallback rewrite, card width), suite.
- 14:50 bridge cost: pjTops (islands drawn by filled parts), planks/hangers culled outside view, one glow per lamp. bridge raster grave 1.28 night 1.05 snow 1.02.
- 15:05 castle cost: closed doors baked into the castle picture (pjDoors), drawn per frame only while opening. castle raster 1.275. film s2-c-door2 ok.
- 15:20 coverage sheets s2-cov-b (all 15 themes), s2-cov-f (5 themes) look right. tests/jn-test.js fallback check rewritten (castle-themed normal island; bridge pickable for all non-boss). tests/pj-card.js added: 11016 cards, widest 488 <= 620.

## Session 3 (14:05) - restarted after a cut-off. Last thing of session 2: castle stair IK (pjGy/pjXs/pjFoot/pjIK/pjStair, wt = position),
  appended to src/E.py and built (53 edits) but NOT yet filmed or tested. src/E-before-stair.py = the state before it (49 edits, tested).
  The suite run of 13:53 was killed half-way (o/suite). Next: film the stair (films/_feet-c.js), keep or drop it, then perf/tests/suite.
- 14:20 stair IK filmed (s3-stair, s3-c-z spear/wolfkin, s3-c-bow fish, s3-c-dag sylph): feet on the treads, reads well -> KEPT (fallback src/E-before-stair.py).
  page.html (53 edits): tests/jn-test.js 36/36 ok; pj-perf all ok (bridge grave raster 1.29, castle 1.275, rest <=1.11).
  Films s3-b-snow, s3-b-grave-z, s3-f-meadow, s3-f-night-z, s3-c, s3-card look right.
  TODO (s3 list): stair switch points (cape/weapon pop at x 480 / 920?), axe/rapier/trident on stair, door gap carpet looks like a flat bar,
  hero stops mid-stride at the door (stop on a passing phase: hx 997), forest day has no small moving things (butterflies),
  run builder tests work/journey/jn-{bridge,castle,forest,sys}.js on page, check _cb.js covers Object.keys(TH) incl. lagoon.
- 14:35 FIX s3-1 done: castle walk uses the pose (pjStair) for the whole walk from the fade-in (cape/weapon no longer jump at the stair's
  foot and top); hero stops on a passing step at pjDS=997 (was 985) and settles to standing over 24 px; body shadow fades into foot
  shadows on the stair. 54 edits. Film s3-sw2 (60 fps at t .6, 2.56, 5.72, 6.02). NOTE: never use JNC in a top-level const of my block
  (it is defined after it: page broke once).
- 14:45 FIX s3-2 done: the hall behind the doors = one cached picture pjHall (floor in perspective, near/far columns, shaded carpet,
  chandelier, the Count's throne silhouette at the far end); was a per-frame clip+gradient that read as a flat bar. 56 edits. Film s3-door2.
- NEXT: forest butterflies by day (small moving things), then axe/rapier/trident sheet, perf alone, smoke, suite.
- 14:55 FIX s3-3 done: forest by day (meadow/autumn/sunset) has 7 butterflies (pjFlies, s.pjBf) hovering over the path that take off
  up-and-ahead when the hero is 70 px away. 59 edits. Film s3-f-fly.
- 15:10 tests on 59-edit page: jn-test 36/36, smoke ok, pj-perf ok except bridge/grave raster 1.341 (noise around 1.3; castle now .72).
  Profile (o/prof-bg.js): hero 30%, isB 13%, planks 11%, ropes 9%. FIX s3-4: planks placed with one setTransform each (pjRT). 63 edits.
- 15:25 pj-perf after FIX s3-4: all ok but bridge/grave raster 1.318 (calls .95) - left as is: hero is 30% of it, within "about 1.3".
  tests/pj-card.js ok (11016 cards, widest 488). NEW tests/pj-s3.js 8/8 ok (castle pose every walk frame, stop at pjDS with wt=33PI,
  stair feet on treads, butterflies by day / none at night, bridge leaves the transform as it was). 63 edits. Suite running (o/suite3).

## Session 4 (19:02) - suite3 on 63-edit page: 30/30 tests 0 FAIL. mk.py rebuilt edits.json+page.html (63 edits apply on base 1.6.0).
- Next: smoke + jn-test + pj-s3 on page, axe/rapier sheet if time, deliver.

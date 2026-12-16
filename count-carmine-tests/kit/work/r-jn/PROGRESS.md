# r-jn (prefix rj): review of the nine new journeys (ja climb/snow/storm, jb cave/grave/lava, jc ferry/gate/rest)
## Status
- [ ] rerun builders' tests on base.html
- [x] builders' tests on base: ja-test 38/38, jb-test 37/37, jc-test 43/43 ok
- perf (rt/perf-all.txt, jn-perf method): cave 2.0-2.7x play (quarry .20 vs .10, volcano .20 vs .075), lava 1.5x, others <=1.25x
- picks (tests/rj-picks.js, 660 real-route transitions): climb island missed climb 2/44 (weight 60 is not "outright"); rest same risk; gate ~45% of minis (storyboard weight 3: left)
- films: films/*.png via fl.sh (body.js)
## Findings so far (films in films/, all on base.html)
1. Spear/trident clip into the ground: grave (JBGP ang .6, tip ~20px under the path), cave walk (JBCP.torch ang .45, tip ~30px under the floor;
   kneel ang 1.05 plunges the pole deep). Storm already uses .15 for w1/w6. Fix: long weapons at most .15 in grave and cave poses.
2. Picks: climb (60) and rest (60) are weighted, not outright: climb:night missed 2/44 in tests/rj-picks.js. Fix: 1e6 (wins outright).
3. Cave perf (rj-perf2 'prog' = jn-perf method): 2.1-2.5x. Held moments: t1.5 ~3x, t3.0 ~4x, t4.5 ~1.6x. drawImage is the cost
   (switching drawImage off: .2 -> .05 ms). Experiments in exp/: no zoom (v1), no jbDark (v2), no pool (v3), view-box tiles (v4), rect clip (v5):
   each alone ~no change in jn-perf. v8 (dark pass replaced by a fill) 2.46 -> 1.86 (noisy). Idea: bake the dark pass (all parallax 1 + plain far
   wall) into one opaque picture; bake the static layers while cx is constant (t 2.3-4.0).
Looked fine: climb (holds/hands ok, mantle), snow, storm (lightning silhouette), lava hops land on columns, ferry, gate (6 bosses), rest (dusk grade by design).
## Session 2 (resumed 14:xx): edits.json (8 edits: picks 1e6, weapon caps, snow trailing edge) still applies to base.html; page.html rebuilt.
- next: cave perf (bucketed profile tests/rj-pbk.js), then films of the fixes, builders' tests + smoke + suite on page.html
- perf model (tests/rj-split.js, rj-micro.js): jn-perf = script time + one paint per 20 frames. base: play .075+.40/20, cave .146+2.04/20.
  paint is resampling (zoom 1.25 / fractional offsets: .64 ms per full picture vs .08 aligned), not draw count. One-time bakes ~15 ms/trip (~.046/frame).
  tried: bake parallax-1 walls into one picture (exp/mk-bake.py): ~10% only -> parked, NOT in edits.json.
- TODO now: kneel strike for w1/w2/w6 (my fix keeps the weapon upright, no strike toward the torch) -> fix; re-film fixes on page; tests; then one time-boxed perf try (prescaled 1.25 walls).
- gate: weighted (~45-55% of minis) left: quarry/arcane/volcano/crimson are only mini islands, an outright gate would kill cave/lava there.
## Session 3 (resumed ~15:20): edits.json (8 edits) still applies; kneel strike filmed OK for w0 (kn7-w0), w5 (kn7-w5), w1/w2/w6 (kn4/kn5) - DONE
- next: builders' tests + smoke + suite on page.html (rt/pg-*.txt), then a time-boxed cave perf try, then final report
- builders' ja 38/38, jb 37/37 ok on page.html (rt/pg-ja.txt, pg-jb.txt)

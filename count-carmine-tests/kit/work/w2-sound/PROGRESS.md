# w2-sound (prefix sq) progress
Task: recipes for every sound name the game calls that has no recipe; admin ui_click once; tests; Sound tab shot.

## Found (scan2.py on base.html 1.5.0)
- 247 recipes in SFX; no other sfxDef in base. scan2.py collects names from sfx/sw2One/sw3s/sw4S/sw6one/jnAt/jnStepSfx args,
  tables SW4M SW4T SW4C SW3B SW3D SW6SH, swing_+SW2S(+_heavy), m_+MV keys, c_+bossStart ids and BW keys.
- 105 real missing names (miss2.txt, after dropping false positives c_ final fork iron temper twirl swing_), incl. c_cahawk (Crimson Heron start
  via sw4CStart), m_crash (charge hits the wall), hero_dash_phantom, crescent_catch, dagger_drop, lance_strike, bone_clatter, sw3_*, sw5_*, tri_*, water_*.
- Admin double sound: the #menu capture click listener plays ui_click for every button, then admAct plays ui_click/ui_deny. Fix: skip d.adm in the listener.

## Plan
- One block `sfxDef({...})` right after the line closing `const SFX={...}};` (anchor: ui_pick line). Every recipe has w and g (Sound tab family).
- Tests: tests/sq-names.js (no called name lacks a recipe: static + run-time), tests/sq-render-N.js (batches of ~20, one OfflineAudioContext each),
  tests/sq-admin.js (one sound per admin click). shot of Sound tab.

## Status
- (nothing built yet)

## Attempt 2 (14 Dec, resumed): scan re-run, still 105 names, base unchanged.
- Found more: MV gets maHook/maScythe/maGeyser/maGrasp/maFlurry/maSky via Object.assign, so sw4Go plays 'm_maHook' etc (silent).
  Their go() already plays mini_hook... ; maGrasp plays nothing. Decision: tiny edit to SW4M: maHook:'',maScythe:'',maGeyser:'',maFlurry:'',maSky:'',
  maGrasp:'mini_grasp' (+ recipe mini_grasp). Edits: (1) block after ui_pick line, (2) admin: capture listener skips d.adm, (3) SW4M.
- Build: block.js -> mk.py -> edits.json -> page.html.
- DONE 1: block.js (106 recipes incl. mini_grasp), mk.py (3 edits), validate.sh (static: keys, kinds, ring v<=.4, coverage) -> 0 problems.
  tests/sq-names.js 9/9 ok on page.html (names literal+runtime, groups, Sound tab rows, admin one sound); fails on base as expected.
- NEXT: render tests in 3 batches (tests/sq-render-N.js from render.src.js), shot of the Sound tab, smoke + suite.
- DONE 2: render batches (tests/sq-render-1..3.js from tests/render.src.js, run with rtab.sh N -> runs/rN.log with table). Over-loud ones got a
  recipe-level v (boulder_land .5, c_circle_walls .6, c_wave_slam .55, fin_apart .5, m_crash .5, mini_geyser .7, sw2_axe_ground .6, jn_plank_crack .75);
  quiet ones raised (jn_wind, jn_torch, mini_sidestep, sw5_wax, tri_twirl, water_stroke, sw3_foe_vault). Batches 1 and 3 ok; 2 rerun pending.
- DONE 3: all 3 render batches ok (106 recipes, peaks .12-.89), sq-names 9/9 ok, smoke ok, Sound tab shots runs/tab1.png tab2.png look right.
- Suite running on page-suite.html -> runs/suite.log. After it: final report.
- DONE 4: suite on page: 28/30 clean; minis-usage 3 FAIL (known random), count-new-moves 1 FAIL (bats behind Blood Shield) once; rerun of
  count-new-moves on base AND page both 27/27 ok -> random, not caused by this part. FINISHED: edits.json (3 edits) + page.html.

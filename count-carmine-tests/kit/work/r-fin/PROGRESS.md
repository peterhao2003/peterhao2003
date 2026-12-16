# r-fin (prefix rf): review of the hero's finishers FIN[0..6], fists, gen on base 1.6.0
## Status
- [x] read README, docs/scenes.txt, builders' PROGRESS
- [ ] rerun builders' tests on base.html (t5/t6/t_fc, t_fa, t_fin, t_outcome)
- [ ] t5 golem 5 sounds failure: find why
- [ ] films per weapon x (human mini, golem, Count), sides, wall
- [ ] list, fixes, edits.json, page.html, suite
- [x] builders' tests on base 1.6.0: t5 120 ok + 1 FAIL, t6 122 ok, t_fa 273 ok, t_fin 418 ok, scenes t_outcome 759 ok; modes.py (scene on vs off, same run): all equal
- [x] t5 golem 5 FAIL = stale test: t5.js is an older copy of t_fc.js; the golem rapier scene plays fin_rap_tink 3 times ON PURPOSE (3 pebbles at 1.95/2.05/2.15 s);
      t_fc.js and t6.js allow it (RP={fin_rap_tink:3,fin_count_bolt:3}); t5.js was never updated. Not a game bug.
- [x] films (film/*.png): every weapon x warlord/golem/Count (w*_*.png), walls and sides (e*.png). All 8 scenes show what the owner described. Fists film needs
      daggers placed away (body.js does it). A Count scene "reappearing" in my first films = my own noScene() at 4.2 s (a skip): scenes run longer than d in
      frame() time; aft3n.png shows no reappearing after a natural end.
- FOUND: 'E  pull dagger' / 'E  open' prompts are drawn during scenes (drawWorld line "if(mode==='play'&&!cut){", no SCN check): seen over the Count daggers scene.
- NEXT: t_rf.js = Enter at many moments x 8 weapons x (warlord, golem, Count): outcome = scenes off, nothing left behind
- [x] FIX 1 (edits.json, 1 edit): prompt wrapped (rfPr) before "/* ===== FIN.gen": no 'E ...' prompt painted while SCN. t_rf.js dag1 cases: FAIL on base, ok on page; E open after scene still shows.
- t_snd.js: every finisher sound has a recipe (repeats like 12 jabs are by design).
- NEXT: tight films of falls onto the floor (warlord axe/spear/fists banner/axe under the floor?), rapier hole on red bodies, shield + fish race film.
- [x] FIX 2+3 (edits 2-4): spear (humans pitch forward) and axe (humans felled backward) clip the boss picture at the floor (q.clip=Yb+1): the warlord's
      banner and axe no longer paint over the floor bricks (films fa1/fa2 base vs pa1w/pa2w page).
- FOUND: rapier on human minis: the boss topples forward (1.45 rad about its front foot) onto/through the hero, who only steps back to ua+10 (w5_war t=2.6-2.8,
      e5 champion). Plan: uE=max(ua+10, c.h+6*c.ps+12) for humans so the head lands at his feet.
- Fish race + tower shield films (pfs*.png): fine. Fists on the Count (pfc.png, knife thrown away from hero): fine.
- [x] FIX 4 (edits 5-6, session 2 confirms): rapier on human minis: uE=max(ua+10, c.h+6*c.ps+8), hero hops back (beat 2.2-2.5) when uE>ua+30; pw5.png: head lands at his feet.
- session 2 (resumed): edits.json = 6 edits, applies to base, page.html current. NEXT: run t_rf.js base/page, near-wall rapier film, suite.
- [x] FIX 4 (edits 5-6): rapier on people: uE=max(ua+10, c.h+6*c.ps+8) and the golem's hop back is used whenever uE>ua+30: the hero hops out from under
      the toppling boss, its head lands at his feet (pw5.png, pe5.png on page).
- NEXT: rerun t_fc, t_fa, t_fin, t_outcome, t_rf, t_snd, smoke, suite on page.html
- session 2: NOTE run.sh needs an ABSOLUTE work dir (relative -> NO RESULT). old ta/tb copies counted prompt() calls (wrapper still called) -> false FAIL; rebuilt ta/tb from t_rf.js.
- [x] page: t_rf (ta 603 ok, tb 816 ok, 0 FAIL); builders on page: t5 120+1 known FAIL, t6 122, t_fc 247, t_fa 273, t_fin 418, t_outcome 759 (pg/*.txt). pe5.png (rapier walls) fine.
- NEXT: suite-run.sh + smoke on page, scenes t_pz/t_exe, t_snd's, final report.
- [x] suite-run on page: 30/30 tests, 0 FAIL. smoke ok. t_pz 14 ok. builders' t_snd all ok. my t_snd: 15 "repeats>4" = jab x12, arrows x6-8, blinks x8: by design (same on base).
- scenes/t_exe.js: 5 FAIL "ends in 2.5-4 s" (4.1-4.3 s) SAME ON BASE: executions, not my part (r-exe); stale expectation.
- [x] FIX 4b (session 2): my uE change also hit the Count (cnt has its own beats, hero stays at xa, go() sets P.x=xe) -> the hero would jump ~1 body back at the end
      and the side flip used the larger uE. uE now cnt?ua+10:... (Count unchanged from base). Re-verify: t_rf, film Count rapier end.
- [x] FIX 5 (session 2): t_jump.js (hero x at the last scene pose vs after the scene, 8 weapons x 7 bosses x 2 sides): only rapier on the Count snapped 10 px
      at the end (beats hold him at xa=ua, go() puts him at xe=ua+10). Now uE=cnt?ua:... so xe=xa. Count's hero otherwise unchanged.
- [x] final page (6 edits, FIX 5 in): ta 603 ok, tb 816 ok, t_jump 112 ok (base: 2 FAIL), t6 122, t_fc 247 all ok. NEXT: t5/t_outcome, Count rapier film, suite.
- [x] pw5c.png (Count rapier, page): hero holds his spot to the end, no snap. after-frames = film's own skip at 4.2 s (by design).
- [x] FINAL: smoke ok, suite 30/30 0 FAIL on final page.html (6 edits). DONE except report.
- session 2 advisor: FIN.gen unreachable in play (scCtx w = fists()?'fists':P.w, FIN has 0..6+fists); forced test t_gen.js + film/gen.js; t_late.js = Count Enter 3.6-4.3 s; rapier wall: uE<us for every human (warlord ua53 uE127 us>=145) so side flip unchanged.
- session 3 (19:02): edits.json (6 edits) still applies to base, page.html identical. run/late (t_late.js on page) 359 ok 0 FAIL; run/gen (t_gen.js) 153 ok 0 FAIL.
  run/snd2 (t_snd.js) was cut off: rerun. NEXT: look at film/gen.png, rerun t_snd, report.

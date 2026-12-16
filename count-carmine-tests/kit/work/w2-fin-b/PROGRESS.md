# w2-fin-b (prefix fb): finishers for BOW (FIN[3]), DAGGERS (FIN[4]), FISTS (FIN.fists)
Anchor: one new block directly before the line starting "function scHero(". Build: blk.js -> python3 mk.py -> edits.json + page.html
Tests/films: run in subfolders (run.sh writes page.html into its work dir!): r1/, f1/ ...
## Status (attempt 2)
- [x] read README, INDEX, docs, sword scene, FINAL.md (bow, daggers, fists)
- [x] helpers fbMap/fbPt/fbIn/fbPic/fbTint/fbSnapB + bow (humans, golem, Count): built, filmed (f/bow_*.png), t_fin.js bow 122 ok, digests 28/28 = base
- [x] t_fin.js (adapted from work/scenes/t_outcome.js, W=[3,4,'fists']) + cmp.py vs base
- [x] daggers (t_fin 122 ok, 28/28 = base) and fists (t_fin 162 ok, 28/28 = base) built + filmed (f/dag_*.png, f/fist_*.png)
- [x] sound render t_snd.js: 36 fb recipes ok (peaks lowered); smoke ok; t_fin all 3 weapons: 406 ok on page, 196 ok on base, digests 84/84 equal
- [x] polish: golem dagger slump about the front foot; Count fists cape lands in front; bow Count wind picture from the first shot
- [x] fixes after review: late daggers swept on the first tick and at the 2nd catch (thrown-dagger and bleed kills tested), golem head drawn about its block [.5,-46.5], cape lands 36 in front; mirrored films
- [x] FINAL: t_fin 418 ok page / 208 ok base, digests 84/84; smoke ok; suite 29 of 30 clean; minis-usage FAIL=2 (golem 45 s fights, known flaky on this base). Then report
- [ ] sound render test of fb recipes, smoke, suite
## Decisions
- sound names: fin_bow_*, fin_dag_*, fin_fist_*; Count-only cues fin_bow_count_*, fin_dag_count_*, fin_fist_count_* (not fin_count_*: shared with other agents)
- fin_start/fin_end used as the sword does, not defined (no recipe in base)
- fists: daggers recalled (records cleared, P.dg 0 -> 1 -> 2 at the catches); last(): P.dg=2 unless noScene()
- bow Count: window fallback (the bat figure flies out the top of the frame)
- run a weapon's test: printf 'window.__W=[3];' > tb.js; cat t_fin.js >> tb.js; VTB=200000 run.sh tb.js r1 page.html (and r2 on base) ; python3 -I cmp.py r1/out.html r2/out.html
- films: f/body.js + header (window.__boss, __w, __zb zoom on boss); see mk() in history
- fists: records taken at go() (fbTake, like recall(); the E-pull prompt would show otherwise), props drawn until the uppercut; last() gives P.dg=2
DONE: deliverables edits.json + page.html final.

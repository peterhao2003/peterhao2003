# r-flow progress (prefix rw) - whole runs with every scene switched on

## Status
- edits.json = [] (no fix yet), page.html = base.html.
- Tools: sl.sh A B [cut] prints base.html lines.
## Plan
1. baseline builders' tests (scenes/t_outcome, t_exe, t_pz, journey/jn-test, smoke)
2. tester in real frame() loop without __noCamp: twin matrix (bosses x weapons finisher played/skipped vs __noCamp twin), executions,
   seeded whole runs from title, save/reload mid journey/finisher/execution, camp at awkward moments, Second Wind / Helm.
3. probes: hidden boss if scPlay fails after scGone; same-tick deaths; double 'defeat' sfx (runOver in scExe and frame);
   close mid mini finisher -> Continue replays the boss; after exe Enter -> new run clean.
## Notes
- rnd = Math.random bound at load: seed it with a prelude in a test copy of the page.
- scene errors go to scErr (not __errs): check scErr. jnDraw is not guarded.
- 13:55 lib.js + build.sh (seeded.html) + rt.sh done. t/run.js: 2 seeds, whole runs title->win, A scenes on vs B __noCamp, 527 ok on base.
  Findings: no stuck/NaN/errors in whole runs. Hero P.x after a finisher stays where the scene left it (not equal to scenes-off; judged OK).
  A Tab pressed during a scene is buffered 0.15 s and opens the camp right after the scene ends (minor, buffered input).
- 14:30 tests t/run.js (whole runs twin), t/exe.js (7 bosses x blow/ai x play/skip + last stands), t/save.js (reload mid journey/finisher/exe/camp/hop), t/tick.js (same-tick deaths)
  FOUND+FIXED (mk.py -> edits.json, 3 edits):
   1. hero killed and mini boss killed in the same tick: exe scene dropped by here() (dead mini left enemies) -> hero revived at full hp, island cleared, run saved again. Fix: exe here() ||o.dead.
   2. goalStep/hazStep/exitStep ran in the tick an execution began (island_clear sound + heal + saveRun under the execution). Fix: step() `if(mode!=='play'||SCN)return`.
   3. 'defeat' sound twice (scExe runOver + frame runOver at panel). Fix: scExe does runOver's work without the sound.
  NOT FIXED (report): closing the page during a mini boss finisher -> Continue replays the mini boss (scenes off: already cleared). Duelist hidden under the panel = his scene's vanish (ok). Count B.s='scx' under the panel (drawing only).
- 15:00 more tests: t/fin.js (7 bosses x 8 weapons x off/play/skip, 648 ok), t/jn.js (every journey forced, played+skipped, endless isles: 136 ok),
  t/camp.js (keys at awkward frames: 73 ok), t/jnerr.js. All pass on page.
  FOUND+FIXED 4-6: a journey whose step() throws hangs the game for ever on base (input dead); start/draw throws leave a broken arrival / unbalanced g.save.
  Fix: try/catch in jnBegin (start -> plain hop in), jnStep (-> trip ends), jnDraw (-> trip ends), error in scErr. mk.py has 6 edits.
  Next: films (finisher->exit->camp, journey skip->arrival, exe->panel, same-tick), smoke + suite.
- (attempt 2, 14:05) Resumed. Dropped fix 3 (double defeat): r-sound's edits.json changes runOver to `if(!SCN)sfx(...)`, same effect; exe.js checks it only when runOver has !SCN.
  ptwin.js diff (island name after journey) = random route names differ in the first loop only (RNG state), not a bug. edits.json now 5 edits.
  Next: rerun t/*.js on page, builders' tests, look at films, smoke + suite.
- 14:20 page (5 edits) passes all my t/*.js (run 532, exe 312, fin 648, save 40, jn 136, camp 73, jnerr 12, tick) and builders' t_outcome 759, t_pz 14,
  t_exe 202 (+5 FAIL "ends in 2.5 to 4 s" also on base: stale), jn-test 34 (+1 FAIL rope bridge fallback also on base: stale).
  films/count.png (Count exe -> panel -> title; Count fin skipped -> dying -> victory): clean. tick2.js: Count same tick, twins equal except
  'dead hero, no scene' (stubbed scExe) leaves B.scGone=1 under the panel: unreachable, report only.
  Next: smoke+suite, r-sound combo check, p-scenes/p-journeys tests, KO pose shot, boss-first divergence verdict.
- 14:40 smoke ok. p-scenes/t/t_exe.js 207 ok (base same), p-journeys/tests/jn-test.js 36 ok (base same); pj-perf fails on base and page alike (machine load).
  tick.js: added a knife+shot same-tick case (real order): on = off, hero unhurt -> the 'boss first' on/off difference only comes from the test calling hurtP by hand.
  combo page (page + r-sound's runOver edit): exe.js 354 ok incl. 42 defeat-once checks. films/ko.png: hero lies under the panel after fix 1 (fine).
  Suite running (suite/). Then report.
- 14:50 suite on page.html: 30/30 pass, 0 FAIL. DONE; report sent.

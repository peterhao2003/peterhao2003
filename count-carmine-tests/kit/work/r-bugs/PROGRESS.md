# r-bugs (prefix rb) - progress
Bug hunt across water/swim, trident (w6), fish race, blood bar, throwing shield 3 s wait, smarter bosses, their saves. base = 1.6.0.
## Status
- [x] step 1: builders' tests on base ALL PASS (runs/*.txt): t-hero 35, t-world 40, t-escape 3, pw-tri 81, pw-owner 36, fi-race 41, bd-rules 71, pr-fish 18, pr-float 2, pr-blood 3, pw-play 29, t-soak 28. b1.sh/b2.sh rerun them; dec.py decodes out.html
- [ ] step 2: own probes (tests/rb-*.js), films
- [ ] step 3: list of bugs
- [ ] step 4: fixes in edits.json
- [ ] step 5: rerun all + smoke + suite
## Notes
- edits.json = [] and page.html = base copy (empty deliverable is valid)
- probe plan: scenes on (film), bubble vs bosses (foeHit truthy checks), admin fish drop (fiN), flood on odd theme, checkpoint bd/en a/b/w, fuzz w6/fish/flood, old saves, scripted rest
- BUG 1 (fixed, build.py FIX 1, 2 edits: trDraw cut->cut||SCN, shield draw line catches it on cut||SCN): flying trident / bubble / tide / thrown shield drawn
  frozen over executions, other weapons' finishers, the trident finisher (tides) and the leave cutscene (shield). tests/rb-scene.js: base 16 FAIL, page 44/44.
  films/f-scene.png (base), f-scene2-page.png (page: trident in hand during the execution, stowed during the sword finisher). build.py writes edits.json+page.html
- BUG 2 (fixed, FIX 2 adDrop): admin removes fish race, fiN stays >=3, mergeSave gives it back at once. fiN set back to 2 (as goblin gk 49).
- BUG 3 (fixed, FIX 3 resumeRun 'w' line): continue after beating the Count -> endless with empty blood bar. tests/rb-saves.js: base 6 FAIL, page all ok.
  (old save B*, save code C*, merges D*, 'a'/'b' bd E0/E1, flooded checkpoints F* all fine on base)
- NEXT: tests/rb-play.js (drowning+second wind/helm, shield 3 s, swim foes, sniper, goblin, totems, chest, forge, gust, ledges), fuzz
- FIX 1 extended: shield also caught when the forge (FG) opens while it flies (rb-scene case 5: base FAIL, page ok).
- OK on base (no bug): rb-play.js (drowning + Second Wind/Helm/vampire x4 diffs, shield 3 s wait + 60% return x3 weapons wet/dry, fish+trident+storm x1.2x1.25,
  sniper arrows, goblin, totems, chest, forge under water, gust/ledges), rb-tri.js (throw+clear, +death/retry, +camp put away, +quit/continue, bubble vs Count grab x4x3),
  rb-fuzz.js (12 runs w6/fish/vampire/flood, 25 resumes incl bd/en: 0 problems). Shots s-inv/s-forge/s-adm fine.
- NEXT: combo film in water, then final reruns (builders' b1/b2 on page, smoke, suite)
- FINAL on page.html (4 edits): smoke ok; suite 30/30 clean; rb-scene 44+8 ok, rb-saves 34, rb-play 86, rb-tri 68, rb-fuzz 6/6 (24 resumes);
  builders on page: t-hero 35, t-world 40, t-escape 3, pw-tri 81, pw-owner 36, fi-race 41; pb2 (bd-rules, pr-*, pw-play, t-soak) running.
  films/f-combo-page.png looked at: vampire heal/bubble/shield/throw/float under water, fish in bolts event, dash, thrust: fine.
- (attempt 2, 14:05) edits.json still applies to base (4 edits, page.html identical). pb2 on page all pass (bd-rules 71, pr-fish 18, pr-float 2, pr-blood 3, pw-play 29, t-soak 28).
  rb-scene.js was extended (cases 6 trident-throw kill, 7 held-burst kill) but not yet run: from 14:01 EVERY run.sh (even smoke.js) returns NO RESULT in <1 s:
  headless Chrome stopped answering (GoogleUpdater active 14:03-14:05). Waiting and retrying; not a game bug.
- CORRECTION: the "outage" was mine: run.sh needs an ABSOLUTE work dir (it builds file://$W/page.html). Relative runs/... gives NO RESULT. Always pass $W/runs/...
- DONE (attempt 2): rb-scene full (cases 1-7 x4 diffs): base 40 ok/20 FAIL, page 60/60. tests/rb-s67d.js (cases 6+7 with draw() every tick during the scene,
  so FIX 1's trHome-in-draw is exercised mid Tidal Burst hold): base 8/8, page 8/8. pb2 on page all pass. smoke on page ok (14:2x).
  Suite 30/30 was run on this identical page at 13:49 (not rerun). Drowning death -> mode='lose' directly: same as hurtP's death path minus scExe (no boss
  to execute), lastStand honoured: not a bug. Deliverable final: 4 edits.
- FINAL (attempt 2): tests/rb-hook.js (tapped bubble + held burst vs Warlord hook, Warlord maHook ground/air, Necro maGrasp ground/air, x4 diffs, with
  no-bubble controls): base 100/100, page 100/100: no bug. rb-saves on base (current file): 31 ok / 6 FAIL (A2 x2, E2 x4), page all ok.
  Flooded mini islands cannot happen (wtRoute skips mini/boss/rest). Edit 1's comment trimmed (no finisher sets the throw aside); page rebuilt,
  smoke ok, rb-scene on the rebuilt page rerun.

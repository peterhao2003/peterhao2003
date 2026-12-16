# w2-ai (prefix ai2) progress
Task: check and finish new boss AI (ma* minis, ca* Count) on base 1.5.0. Anchor: block directly BEFORE "function miniAI(".

## Harness (mine)
- t.sh <m|c> <body.js> <live|base|page> <run-name> [prelude]  -> seeded copy (seed.py), libs m = mlib.js+mpol.js, c = clib.js; runs via KIT/run.sh.
  NOTE: prelude runs before the libs: do not use ISLE etc. in it. Big labs need VTB=600000.
- mlab.js = mini lab (pol jumper|grounded|hopper, T, d, low, bosses, phs). mtab.py prints it. dump.py decodes any run.
- cmeasure.js (count-ai's measure) for the Count: ledge/steer/ground bots, 3 seeds.
- jscheck.sh <file.js>: syntax check via osascript (no node on this Mac).

## Baselines (minis, 90 s/phase, % max hp per min)
- Jumper d=1: live141 ~40-320, base 1.5.0 770-2290 (5-30x). Base: answers 90%+ of starts, punisher ~50%, regular moves almost never.
- Grounded d=0: live total 343, base total 421 (1.23x). New grounded hits on base: warlord leap, golem pillars, champion slam (the tall columns).
- minis-usage on base: FAIL golem mixed 45 (roll+spikes), archmage melee 45 (circles), golem melee 45 (spikes), champion melee 45 (floor x2).
  Its heroes jump 0.8/s at random (= ~59% air time): they count as campers.
- Fairness signal: chained follow-ups hit very soon after their start in the lab (upcut+ .03, maGrasp+ .02) but 'since' is measured from the current
  move, so lingering skulls etc. are misattributed -> need forced trials (answer started while hero mid-jump; hero then plays it on the floor: 0 dmg).

## Status (attempt 3, 2026-12-14)
- [x] read code, harness, baselines (minis + Count, runs/ml-*-*, runs/cm-*-d1)
- [x] picker: block.js ai2Pick (cap 1 mild / 3 hard answers in a row) + ai2New (never-used move of the phase first). mk.py -> edits.json + page.html (5 edits)
- [x] minis-usage replacement = work/w2-ai/minis-usage.js (made by mkmu.py from suite copy): grounded mixed/melee (0.15 hops/s) 45/60/120 s every move;
      hopping (0.8/s) 60/120 s every move (45 s reported only); jumper 45 s: punisher most used + reaching moves >= 60% (measured 76-89%). PASS x2 on page.
- [x] minis labs on page (1 seed): jumper d1 ml-page-j1 4-20x live except golem ph1 ~1.9x (geyser misses the ledge jumper); grounded d0 == base (no camping).
- [x] minis forced fairness trials = mfair.js (t.sh m mfair.js page X): page PASS both checks (rain excluded: unchanged move, bot); base FAILS (upcut .69 with fall .76, maHook+ .63 ...)
- [x] Count edits (11 edits total now): caFall sign; CAP weights (sky .6/.8, rise/lance up); caIdle*AI2CI(.75) while camping; caPick prob AI2CP .96 (low 1);
      AI2PD 1.25 damage on answers that land (dm for minis via o.maK.cw, bd for Count via B.caP); caHawk B.ng=.4 (blink-onto-hero touch, 0 warning: real bug).
- [x] Count tests: cans.js (c-answers-old + keeps-hopping first-hit >= .7/.45): page all answer checks PASS, base FAILS. Grounded per-move failures (grab/smash touch, rain) same on base.
- [x] Count numbers (6 seeds x 60 s, ledge bot, dmg/min %): Normal live 658/868/1442 -> page 1974/2988/3379 (3.0/3.44/2.34x); Easy 242/289/462 -> 553/709/903 (2.28/2.46/1.96x)
      grounded 12 seeds (bot taught smash hop + heron parry range in clib.js): Easy live 120 total -> page 131 (1.10x); Normal 214 -> 241 (1.13x)
- [x] minis 3-seed tables (mtab3.py): jumper Normal page/live 2.38x (golem) .. 8.96x; grounded Easy was 1.35x (9 seeds) mostly body touches from the 1.2x walk
      -> edit 12: AI2WK=[1,MASPD,..] Easy keeps old walking pace (variant C 6 seeds: 1.13x, touches = live)
- [x] tests/ai2-rules.js PASS on page (fall times, cap 3/1, wind-up >= max(.7,fall+.2), AI2PD, AI2CI, heron no touch, CAP sky smallest); smoke PASS
- [x] final Easy grounded 9 seeds (mgF): page 229 vs live 176 = 1.30x (warlord tall leap 43 = 1.5.0 base change; touches 102 vs 78). Jumper Easy page/live 4.6x (golem 2.6x min)
- [x] standalone tests (mktests.py -> tests/): ai2-rules, ai2-minis-fair, ai2-count-fair, ai2-goal-minis, ai2-goal-count: all PASS on page
- [x] suite on page: all pass except old minis-usage (26 ok / 5 FAIL: the 0.8/s hopping hero; known failing on base)
- [x] ai2New: fallback ignoring min distance (as pickMove) + reach-limited unseen moves first; ai2Wk: walk in x1.4 while an unseen move needs the hero nearer.
      minis-usage.js replacement: 4 runs on final page all 49 ok (base: golem/archmage flakes)
- [x] FINAL (12 edits, page.html == apply(edits.json, base.html)): minis jumper Normal page/live 2.64x (golem) .. 8.68x, total 5.46x; grounded Easy 9 seeds 211 vs 177 = 1.19x
      tests/ ai2-rules 8 ok, ai2-minis-fair 2 ok, ai2-count-fair 9 ok, ai2-goal-minis 12 ok, ai2-goal-count 6 ok; smoke ok; minis-usage.js replacement 49 ok (x4);
      suite: all pass except old minis-usage 30 ok / 1 FAIL (golem melee 45 s, hopping hero; base: 4-5 FAIL). Film films/answer.png (champion answer, 27 pictures).
- DONE. Left from the Count TODO: per-move prediction horizon, beaten-twice -> delete, tracker fields, idle per move per difficulty, vortex tall (not needed for 1-3).
- [ ] smoke, suite, final tables
- No films / no new sounds: no scene and nothing new drawn (advisor agreed).

## Findings 2 (Count + forced trials on base)
- Count jumper(ledge) d=1 base/live: ph1 2.09x, ph2 2.08x, ph3 2.16x; steer: 1.6x, 2.6x, 1.28x. Grounded d=1: 13/0, 194/118, 349/209.
- BUG caFall(): (v+sqrt(v*v+3000h))/1500 must be (-v+...): for a hero going up it returns ~0, so first answers warn only .7 and stars/rise
  hit a mid-jump hero at .69 s before he can land (count-ai answers.js on base: 12-17 hits per phase). Fix = one char.
- Count grounded misses on base: grab touch, smash, rain: same on live141 (bot weakness).
- Minis forced moves on base: only archmage rain (also on live141, bot) ; golem maGeyser misses the ledge jumper (not a fairness issue).
## Plan (decided)
- ai2Pick in miniAI (tiny edit): camping answers capped in a row (1 when mild camping, 3 when hard: air>.75 or 6 jumps/4 s or low), then a round move.
- minimum warning of an answer = max(.7 first / .45 follow-up, hero's fall time + AI2FM) applied BEFORE the move's pre (miniAI and maStart edits, maPre edit).
- Count: caFall fix; idle .75x while the hero camps (caIdle edit), check jumper >=2x.
- Tests in my folder (suite is read-only): mu45 grounded + jumper dominance, fairness trials, goal lab.

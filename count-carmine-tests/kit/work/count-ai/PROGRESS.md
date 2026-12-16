# count-ai (prefix ca) progress

## Harness (2nd attempt)
- run2.sh deleted (it started Chrome itself: RULE 11). Now: ./t.sh tests/X.js base|page  -> wraps lib.js+test in one function, seeded copy
  of the page (seed.py: Math.random replaced before the game loads, state window.__rs settable from the test), runs via KIT/run.sh.
- mk_edits.py builds edits.json from block.js + draw.js + small hooks; then apply.py -> page.html.

## Baseline on base.html (Normal, 3 seeds x 60 s, dmg/min as % of max health, fresh hero)
- ph1: ledge 783, steer 425, ground 126 (geyser, blades) ; idle 24-29%
- ph2: ledge 857, steer 557, ground 179 (smash 110)      ; idle ~19%
- ph3: ledge 1379, steer 1626, ground 562 (smash 279)   ; idle ~12%
- grounded bot needs to handle smash/geyser/blades better before comparing.

## Status
- [x] draft (block.js, draw.js, mk_edits.py) applies cleanly (30 edits)
- [ ] fix draft defects (advisor): chain counts only non-free jumps; punisher warnings >=0.7 s measured; tall zones verified; whiff punish
      only on real miss/recovery; beaten-twice moves excluded next pick; tracker fields (since block/dash/attack, low st, mid-swing)
- [ ] tests i-v, film, suite

## 3rd attempt (resumed)
- suite count-moves + count-new-moves PASS on the draft page. tests/answers.js = test (iii) (per move, grounded answer, + punisher versions from mid-jump).
- Found: first answers (rise .7, chained stars .5) hit a hero who just jumped before he can land -> unfair. Fix: every punisher's hit time >= max(.7 first/.45 chain, time to fall to the floor + .12).
- Grounded bot loses to geyser, grab (touch after jumping over him), blades on base too -> fix bot, then re-measure base.
- TODO list: per-move prediction horizon; lance dl>=.7 first; vortex tall? (check walk-out); caBegin for thrust; beaten-twice -> delete;
  tracker fields; idle per move per difficulty; films; suite.

# mini-ai (prefix ma) progress

## Status
- [x] read README, INDEX, mini boss code (MB, MV, MSK, pickMove, miniAI, rush, foeHit, zones, upE)
- [ ] edits.json v1 (tracker, pace, punishers)
- [ ] tests: per-move answers, jumper vs grounded, usage, idle
- [ ] film, suite

## Plan (decisions)
- Tracker on the boss: o.maK (ring buffer 40 x 0.1 s of air/ledge time, jump times, last parry/block/dash/attack, heavy whiff, repeated heavy).
  Called from upE (new `if(o.mini)maSee(o,dt)` before the stagger line) so it runs in every state.
- Camping: air+ledge share > .55 or >= 4 jumps in 4 s (low health < 40%: .4 / 3).
- Punishers (never in MB rotation, like lunge/ripcut): warlord skyhook (blue hook at lead point, drags down), archmage scythe (red tall sweep, dash through),
  golem geyser (red floor-to-sky column at landing point), necro grasp (blue hands column, parry or dash), duelist skyflurry (blue rising 3-cut, parry),
  champion rend (red tall blade waves, dash through). Existing air moves (upcut/flare/stars) aimed at the lead point when camping.
- First answer wind >= .7 s, chained second answer .45 s.
- Pace: idle gap x [.85,.75,.7,.7] by DIFF; walk x1.2; low hero: press.
- Parry stagger x1.4 (detected in maSee on the stagger transition right after a parry).
- Tall red: slam, pillars, leap get a 'matall' column (true height drawn) so a hop on the spot does not clear them.

## Attempt 2 (resumed)
- Drafts checked against base.html (same file). Test kit: mk.sh (lib.js + pol.js + body -> test), rd.py (reads rb/out.html as a table).
- Base jumper lab (d=1, 60 s/phase) ran in 9 s. Fixes to draft: vx/vy on new shots (NaN otherwise), MATH 200, hf-hit detection, tall slam/leap/pillars by wrapping MV in my block.
- Hooks planned: upE (maSee before stagger line), miniAI (maWalk, maPick||pickMove, gap*maGap). Block goes right before `function minions(o)`.
- [x] edits.json v1 built (build.py makes edits.json + page.html from ma-block.js; 4 edits). smoke ok.
- First jumper lab on page: 3-8x base, but boss spammed its punisher (33 of 37 moves). Fixed: camping answers now = punisher ~45% (always if not in last 2), else MAA moves (air bursts, tall leap/pillars, ray, rain, skulls, fan, brand).
- maHook bends 2.2 rad/s toward hero until it passes him.
- NOTE: on mini isles a ledge breaks the moment you land on it (platStep) -> no "ledge sitter" test; use jumper (ledge hopper) + hopper on the spot.
- Baseline jumper (base, d=1, 60 s/phase) hits/min: war 5/4, arch 3/4, golem 7/1, necro 5/6, duel 5/9, champ 1/6 (noisy: use longer runs).

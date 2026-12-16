# water (prefix wt) - progress

## Plan / decisions
- Surface WTY = G-70 = 300. Hero "in water" = P.y-24 > WTY (body); wetP() = head under = P.y-48 > WTY.
- Theme 'lagoon' (TH, TNAMES.lagoon added AFTER FREE_TH so it is never a free random theme), HAZ.lagoon='flood', HZN.flood.
- wtRoute(o,s) hook before `return ROUTE[s]=o}`: from s>=3 (isle 4), non-mini/boss/rest, goals clear/survive/totems/goblin, at most one per pair, prob tuned to ~1/6 of options.
- STH untouched (story slot follows fixed order; a fixed flood would clash with climb/chase goals).
- Events (gust/bolts/ledges) may roll on flooded isles (setupStage edit).
- Hero: wtSwim(dt,free) inserted in upP before the jump code: strokes (tap W) unlimited, breach leap -560 near surface, hold W = swim up/float with head out, S = swim down, gravity 420 (compensate before land), sink cap 150; skills skip water physics.
- Speed x.75 in water (fish x1.3), any armour x.85 more: wtSpd() in the walking line. Dash P.dsp x.75.
- Air 12 s, 6 bubbles, refill 2 s; drown 8% max hp / s (waits while P.hurt>0), lastStand applies. wtAirMax().
- Fish: P.fish -> air Infinity, speed 1.3, dmg x1.2 in hurtFoe.
- wtStep(dt) called from hazStep (before its cleared return): hero splash/air/drown, foes x.8 walkers (post-scale from o.px), flyers clamp above surface unless attacking, arrows/bolts/snipe x.7 in water, things splash.
- wtDraw() after drawBlasts in drawWorld. drawP: leg kick + cape drift (two tiny edits).

## Status
- [ ] edits.json

## Attempt 2 (resumed)
- Drafts checked against base.html: anchors exist. build.py failed: the swim hook anchor ' if(free&&D.w>0){' also occurs inside blockA (wtSwim) -> use a longer anchor.
- NOTE: run.sh writes page.html into the dir given -> run tests with dir work/water/runs/, never work/water itself.
- Next: fix build, run t-hero/t-world, films, perf, suite.

## Attempt 3 (resumed 10:21)
- build.py now applies (16 edits). Running t-hero / t-world / smoke next.
- run.sh needs an ABSOLUTE work dir (relative -> ERR_INVALID_URL, NO RESULT).
- Decision: air no longer drains once the island is cleared (calm water; the forge is on the sea floor). FG/cut/menu already stop step().
- Renamed AMB.spray->AMB.wtSpray, TH.lagoon.stone->wtStone.
- t-draw.js passes (arrive hop, play, camp, title; draw +21% on a flooded isle: .47 vs .39 ms).
- t-world failures were test artifacts (random split elites; flyers spawned under water). t-hero: stroke count / fall test artifacts.
- Next: fix tests, "always get out" test, films, suite.
- KIT slots changed: 5 browsers, lockf queue: a run can wait 10 min. Run tests in background, never with `timeout`.
- f-island film #1 looked good for the water; script was wrong (bounce ledge threw the hero up). Rewrote f-island.js, added f-air.js, f-fish.js.
- t-escape.js: holding W -> head out within .72 s from any x of all 7 layouts. Ledge half: bot now targets LOW ledges (high ones are reached from low ones).
- t-hero / t-world tests fixed (wipe() loop, flyers spawn at 120, submerged flyer rises, stroke count only in water, fall from surface + gravity 420 check).
- 10:5x ALL PASS: t-world (40), t-hero (35), t-escape (3), t-draw (6). edits.json current (build.py). Next: films f-island/f-air/f-fish, smoke, suite.

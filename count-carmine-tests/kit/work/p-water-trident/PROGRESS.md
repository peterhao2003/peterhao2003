# p-water-trident (prefix pw) - progress
Review/polish of the trident (work/trident) and water (work/water) features in base.html 1.5.0.
## Status
- [ ] step 1: run feature tests on base.html (running: runs/tri0, runs/t-hero, runs/t-world)
- [x] step 1: base.html: water t-hero/t-world all pass; trident t-trident: 2 fails = TEST ARTIFACT: any skill cast keeps P.hurt>=.2 (line ~2055,
      `if(P.sk0){if(!P.hk)P.hurt=...2}`), the test checked at .2 s inside the cast; hurtP/foeHit are no-ops while P.hurt>0 anyway, so no damage leaks.
      Fixed copy: pw-tri.js (waits .55 s). Parry still works inside the bubble (pw-owner S3).
- [x] pw-owner.js: one check per owner sentence (S1..S11). Found: tide bonus missed when swimming head-out (used wetP = head under).
- [x] FIX 1 (build.py edit 1-2): trWet uses wtIn(P). pw-tri.js stub updated (wtIn). pw-tri + pw-owner all pass on page.html.
- NOTE: global `pw` exists (parry waves): never name anything exactly `pw`.
- [ ] step 2: bot play soak (pw-play.js), [ ] films, [ ] suite
- [x] pw-play.js (random bot, 13 configs + Count): no NaN/errors/stuck trident (one sword-skill >3 s on a flood isle: random held G, not trident).
- [x] films f-melee, f-skills, f-glow, f-water, s-camp, s-forge looked at: moves/bubble/burst/glow/camp fine; HUD slot head overflows like the spear's (style).
- [x] FIX 2 (build.py): pwThrowHit: thrown trident pierces a raised guard (not minis/Count); guard stays. pw-owner S5 checks it. all pass.
- [ ] next: tide visibility under water (film f-tide), suite + smoke
- [x] FIX 3 (build.py): pwTideFront (foam crest after wtFront) + bubbles in the tide's wake under water. Filmed f-tide2.png: readable now.

## FINAL (all on page.html, 8 edits; apply.py edits.json base.html == page.html)
- smoke ok; pw-tri (fixed copy of t-trident) all ok; pw-owner all ok (incl. champion guard still blocks the throw); pw-play 14 configs + Count full 14 s each, no NaN/err/stuck;
  water t-hero, t-world, t-escape, t-draw all ok; trident t-soak 28 ok; suite: all pass except minis-usage (4 known random fails).
- Bot deaths on hard/god were one-hit kills: DIFM=[1,4,10,10] (game rule), bot now plays on.
- Sword skill >3 s happens on dry land too (sword's own held skill), not water.
- "Touched" in f-melee film is the film's calm loop: the spear gets the same (pw-touch.js), not the trident.
- Fix 2 (guard pierce) is my reading of "pierces"; edits 3-5 in edits.json (pwThrowHit + 2 call sites) can be dropped together.
- Films: films/f-melee, f-skills, f-water, f-tide (before) / f-tide2 (after fix 3), f-glow, f-glow1, f-ledge, s-camp, s-forge.

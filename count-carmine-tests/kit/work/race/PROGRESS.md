# fish race (prefix fi) - progress

## Plan (anchors checked unique on base.html)
1. RC.fish after sylph (`to its beacon'}};`)
2. readSave reads s.fiN (after gk), cleanSave clamps fiN (before `SAVE.races=SAVE.races.filter(`), mergeSave max + push 'fish' at 3 (after `a.races.push('goblin');`)
3. stats: `P.fish=rc==='fish';` before `P.gob=rc==='goblin';`
4. clearStage: after `if(g0==='climb')unlockRace('sylph');` call fiFlood() (gs.fiC guard, SAVE.fiN++, pop, unlock at 3)
5. Race tab: lock count `(n so far)`
6. drawP: helpers block (fiBack, fiFace, fiEye, fiEar, fiCrest, fiWeb) placed before the `/* the hero: about four...` comment; small hook calls next to the wolfkin/sylph hooks
7. icon('race','fish') picture

## Status
- [ ] edits.json
- [ ] tests
- [ ] films

## Attempt 2 (resumed)
- build.py applies all 18 edits cleanly to base.html; tests/fi-race.js: 39/40 pass (the Race-tab menuAct check needs the menu open: test bug).
- films/: hires.js forces a 4x canvas for sharp close-ups (append after film-common.js). head.png shows crest+ear fins merge into one big blob that hides the plume and the back of the head, the pale throat covers most of the visible face, webs on hands invisible -> redesign smaller fins, smaller throat, visible scales/gills/web.

## Attempt 3 (resumed 2026-12-12)
- build.py still applies (18 edits). run.sh needs ABSOLUTE paths for the work dir (relative = NO RESULT). 40/41 pass; fixing menuAct test.
- next: redesign drawing (draw.js) per head.png notes, then films (shot Race tab, poses x outfits x weapons x themes vs human), suite.
- draw.js REDESIGNED (fiCol replaces FIC; smaller 3-spine ear swept back, 4-spine crest on helmet front, smaller throat, 2 gills, 3 scales,
  wrist fin for webbed hands, one walking glint per fin). films/head2.png looks good. films/fl.sh <name> films films/<name>.js with hires+common.
- test fixed (menuAct needs openMenu). no double count on resume: resumeRun of a cleared island sets cleared=true without clearStage.
- suite1: many runs were killed from outside (Terminated); rerun at the end. minis-usage golem FAIL = the known random one.
- next: matrix films (outfits x poses, weapons, dark theme, shield+bow), shot of Race tab + Inventory, final tests, suite.
- tests/fi-race.js: 42/42 pass (added resume test; race choice needs cleared island). films mx.png wp.png race-tab.png inv-tab.png checked OK.

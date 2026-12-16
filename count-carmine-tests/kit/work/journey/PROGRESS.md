# journey (prefix jn) - progress

## Plan (decided)
- endCut('leave'): remember from=CUR, setupStage(wv,NEXT) as today, then jnBegin(from): unless noScene(), pick a journey,
  write the DESTINATION's arrival checkpoint now (cut=null; arrived()), then cut={kind:'journey',...}.
  Journey end (or Enter): startCut('arrive') as today (castle: arrive at once in the hall, flash instead of fade).
- Continue after closing mid-journey: lands on the destination island (its arrival checkpoint), with the normal hop-in.
- Hero position stays at the arrival spot during the journey; journey sets P.x/P.y/... only while drawing it (restored after),
  so cut=null cancels cleanly.
- upCut: first line dispatches cut.kind==='journey' to jnStep. draw(): early return to jnDraw while a journey runs.
- Registry jnDef(name,{pick,dur,start,step,draw,castle}).

## Status
- [ ] code  - [ ] tests  - [ ] films  - [ ] suite

## Attempt 2 (10:22)
- Found: jn-sys.js, jn-bridge.js, jn-forest.js, jn-castle.js, jn-test.js, mk.py (builds edits.json + page.html). Code written for all 3 journeys.
- Now: running jn-test.js, then films, then perf test, suite.
- 10:30 jn-test.js: all 35 checks pass. Films bridge2/forest2/castle2 look good. Fixed: the owl's stump flew up with the owl (jnAnimal got a.y twice).
- Next: bats in the castle road swoop across the screen (were off-screen), perf test (jn-perf.js), smoke + suite.
- 10:45 castle bats now swoop past the moon (visible). jn-perf.js written (interleaved 20-frame blocks + pixel readback):
  first result journeys 40-50% dearer than play -> optimizing. Done so far: 'Enter skips' pill cached, forest foreground split
  into a small trunk picture + a bush strip (was a full-screen transparent picture). jn-prof.js = profiling helper (not a deliverable).

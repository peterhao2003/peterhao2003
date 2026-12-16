# blood (prefix bd) - progress

## Plan (decided)
- stats(): drop the race's `P.ls+=` (perk lifesteal untouched).
- dmg(): `if(P.vamp)bdHit(o,d)`; dots(): `if(P.vamp)bdHit(o,d*BDDOT,1)` (half rate).
- New block right after dmg(): bdGain(d,rapier)=d/500*(rapier?1.6:1), BDDOT=.5, bdHit, bdStep (heal + drops), bdDraw (glow + drops), bdBar (HUD).
- upP: bdStep(dt) after the regen line. drawWorld: bdDraw() before drawP(). hud(0): bdBar() after the Health line (slim bar y 27, h 3).
- runSnap p.bd, resumeRun restores (old runs -> 0). New run: P rebuilt by init -> P.bd undefined = 0.
- Fields: P.bd (0..1), P.bdH (healing), P.bdT (tick timer), P.bdS (sound throttle); top-level bdDr (drops).
- Sounds: blood_gain, blood_full, blood_heal_start, blood_heal_tick (every .5 s), blood_empty.

## Status
- [x] edits.json built by build.py from block.js (2nd attempt checked: applies to base)
- fields now: P.bd, P.bdOn, P.bdK, P.bdF, P.bdFl, P.bdQ, P.bdS; consts bdRate bdLow; fns bdGain bdHit bdStep bdHud
- [ ] tests
- [ ] film
- [ ] suite
- [x] bd-rules.js all pass (stage helper got a sleeping far zombie: an empty island clears and heals to full)
- [x] same.sh: other races + human with perk identical to base (fights ordered so vampire ones go last)
- next: film (film-bar.js, fix field names bd/bdOn), suite-run, advisor
- [x] film-bar.png looked at: drops, glow, pulse, 20% rule visible. Drops enlarged to s 4.4+2.4.
- suite running in background -> suite.txt (page rebuilt mid-run with a cosmetic change: rerun at the end)
- race text polished; bdStep guards need<=0 (hp above max): new test added. Shot of Race tab pending (shot-race.js).
- [x] bd-rules all pass after guard; shot-race.png fine. Suite rerunning (first run got killed: Terminated 15) -> suite.txt
- remaining: final suite result, same.sh final, StructuredOutput

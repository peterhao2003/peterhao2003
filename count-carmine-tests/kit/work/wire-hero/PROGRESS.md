# wire-hero PROGRESS (sound wiring: hero body, movement, defence)

STATUS (attempt 2): edits.json REBUILT by mk.py (23 edits), applies, page.html built, script parses. Chrome runner (run.sh) gives NO RESULT
even for smoke on base (machine overloaded). Fallback that works: ./runjsc.sh <page-script.js> <test-jsc.js> runs the game in
JavaScriptCore (osascript) with stub.js as a fake DOM. Results there: t-hero 41/41 ok (fails 22 on base); t-same identical hash
base vs page (seed.js seeds Math.random), 174 sfx calls. Test fixes: stage() clears PL, settle() clears stun and puts hero on ground.

## Events -> sfx
- hurtP after damage: hero_hurt, v .5..1 and p 1.08..0.8 by damage share of max health (touching a foe goes through hurtP)
- chase goal fall (line ~2574): hero_hurt v .85
- lastStand: Second Wind -> hero_second_wind; Warded Helm -> hero_second_wind p .85; final `return false` -> hero_death
- ducks(): hero_duck (NEW NAME)
- parryFx: hero_parry {x}; parry lock-out start (2 places): hero_parry_miss v .45
- guard raised (P.blk=1): hero_guard_up v .5 (NEW NAME)
- blow blocked: foeHit -> hero_block, or guard_break when the guard breaks; hook (line ~1117) and foe shots (~4025) -> hero_block {x}
- dash: hero_dash / hero_dash_bat (vampire, incl. rapier blink) / hero_dash_phantom (NEW NAME)
- jump hero_jump; air jump hero_jump_air p up per extra jump
- landing: vy>300 hero_land v .3..1 by fall speed, p .8 for the boots stomp; 120<vy<=300 hero_land v .22 p 1.1 (soft)
- steps: footfall when floor(P.wt/PI-.5) changes, v .5 (.3 guarding), p alternating .96/1.04
- heal(): hero_heal; low health: P.sw1hb timer, beat when hp<30% and >=4 s since last
- no stamina: sw1NoSt(k,low), once per buffered press of c / e / r
- weapon switch keys 1/2 (step()): hero_switch_weapon, p by weapon

## ATTEMPT 2 (2026-12-12): edits.json, mk.py, page.html and t-same.js of attempt 1 were LOST (folder held only base.html, ctx.py,
PROGRESS.md, t-hero.js). Rebuilding from the design above with mk.py -> edits.json -> page.html. t-hero.js kept as the test.
- 10:50 edits.json rebuilt by mk.py (23 edits), page.html built, script parses (osascript JSC check, chk.js). run.sh returned
  NO RESULT for every test (smoke on base too; other agents' runs also empty since ~10:32): tooling/load problem, retrying.

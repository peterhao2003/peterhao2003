# wire-foes (prefix sw3) progress

## Attempt 2 (this one): read the earlier plan + t-foes.js draft; no edits.json existed. Checked the other wiring agents' work:
- wire-world (done) already wires edgeWave -> foe_spawn (+ elite_spawn when a wave brings an elite) and totem -> totem_break in lootFrom. NOT mine any more.
- wire-shots wires arrow_deflect at the parried snipe (step), bone_clatter / acid_splash on landing, zone_burst on every zone. NOT mine.
- wire-attack wires the thief's dagger knocked loose (dagger_pull in hurtFoe). NOT mine.
- wire-bosses: mini_down in miniDown. My kill() death cry skips minis.

## Plan (final)
- helper block after the "enemies" banner: sw3one (one per name per tick), SW3P pitch by type / size, sw3Die, sw3Wind, SW3SW melee blow table, sw3Seen
- sw3Seen(o) at the top of upE, once per foe (o.sw3s): tgob_jingle when the treasure goblin first acts (the hero has landed), elite_spawn once per tick
  for elites that are not from a wave (o.spm: edgeWave's, wire-world sounds those)
- kill: zombie collapse zombie_die v.7; death sw3Die (skips mini, totem, a bomber that blew itself up); split sw3_elite_split; boom bomber_fuse + after(.75) bomber_boom if its zone is still there
- zombie rises: zombie_groan p.8
- stun: wraith knocked out of phase -> wraith_phase
- bat: screech at 170 px (o.sw3d, cleared when its stagger ends); bite pop foe_die p1.6 v.4
- harpy foe_windup / harpy_swoop; wraith wraith_phase in, wraith_strike, wraith_phase out (2 places)
- sniper sniper_aim, sw3_sniper_lock, sniper_shot
- guard back up: sw3_guard_up (only if it was down)
- tgob vault tgob_jingle, escape tgob_escape; rogue vault sw3_thief_vault; steal thief_steal
- goblin duck sw3_goblin_duck; slime hop (near only: ad<600)
- bomber fuse / boom; archer bow_draw/archer_shot; spitter foe_windup/spitter_spit; shaman shaman_cast/bolt_fly (no bolt when circle)
- wolf growl / leap; melee wind (zombie groan) and blow table; skeleton throw wind-up + sw3_bone_throw

## Status
- [ ] mk.py + edits.json
- [ ] tests (t-foes.js rewritten for the final plan)
- [ ] suite

## Attempt 3 (re-checked the siblings' CURRENT edits.json, which override their notes)
- wire-attack DOES wire the thief letting go ('o.loot=0;pops.push(' -> dagger_pull) and guard_break in hurtFoe: so NO sw3_thief_drop from me.
- wire-world dropped edgeWave: foe_spawn is mine (edgeWave top). totem_break stays theirs (lootFrom): sw3Die skips totems.
- wire-shots: arrow_deflect mine (deflect top); zone_burst on every ground zone unless z.sw6q -> the explosive elite's zone gets sw6q:1 and I play bomber_boom via after(.75).
- elite_spawn / tgob appear: sw3Seen(o) at upE top, once per foe (o.sw3n), deduped per tick -> plays when play starts after the arrive cut.
- bat: screech when it comes within 170 px from beyond 260 (hysteresis o.sw3d), bite pop foe_die.
- parried guarded foe: guard_break v.6 (only if guard was up). Guard back: sw3_guard_up.
- dedupe helper sw3s(n,o,v,p): once per name per tick using ST.time (T does not move in step()).
- run tests with dir W/t1 (run.sh overwrites <dir>/page.html).

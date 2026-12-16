# wire-attack (prefix sw2) progress

Found a draft from an earlier attempt: tools/mk.py (edits builder) and tools/t-sfx.js (recorder test). No edits.json yet.
Reworked it after reading the sibling agents' notes (wire-shots sw6, wire-bosses sw4, wire-foes sw3, wire-hero sw1):
- wire-shots already wires arrow_hit and dagger_stick in the knife loop of step() -> I do NOT add them (would double).
  My hurtFoe hit sound stays silent for arrows (unless critical) and for a dagger that sticks (alive after the hit).
- wire-bosses plays c_shield_break when the Count's Blood Shield breaks in hurtFoe -> my guard_break is for other foes only.
- wire-foes plays thief_drop at the "Dagger knocked loose" line -> not mine.
- wire-hero: hero_dash_bat for the rapier blink() and dashes, hero_parry in parryFx -> not mine.

## Plan (events -> names)
- swingStart: swing_<weapon>[_heavy] (pitch up through a light chain), bow_draw (bow), punch (fists); shield bash silent at start
- strike: bow_shot / bow_shot_heavy at release; shield_bash when the bash lands; sw2_axe_ground for the heavy axe's ground blast
- Velvet Waltz step: hero_dash_bat
- hurtFoe: hit_light / hit_heavy / hit_crit (once per tick per name, pitch lower for big foes and bosses), hit_guard (raised guard, not X/T),
  guard_break (not the Count), hit_elite_shield + guard_break when it breaks, warded: hit_elite_shield soft high
- zap (Storm): sw2_zap; parry shockwave: sw2_parry_wave; pull: dagger_pull; recall: sw2_dagger_recall
- throwQ: orb_cast / dagger_throw / knife_throw; no dagger: ui_deny
- throwShield: shield_throw; refusal ui_deny; bounce shield_bounce; catch shield_catch
- skills: lunge, slam wind-up, rain draw at G; big moments skill_whirl, skill_quake, skill_arrow_rain, skill_shadow_step, skill_crescents;
  held: Whirlwind spins, Piercing Charge, Bat Swarm skill_bat_swarm + sw2_bat_burst; skill_ready once; fists G refusal ui_deny
- air: plunge start heavy swing whoosh / bow_draw / punch; air_smash at landing; sky_shot; sw2_sky_burst; vampire smash start + air_smash
- bow lock target switch (V): ui_pick soft

## Attempt 3 (current)
- Re-read sibling notes: wire-shots (attempt 2) says arrow_hit on a foe + dagger_stick are MINE; wire-foes says the thief's dagger knocked loose is MINE.
  So: sw2Hit plays arrow_hit for arrows (lower for heavy); dagger_stick in the knife loop; dagger_pull p1.2 when a thief lets go.
- mk.py (top level, NOT tools/mk.py) builds edits.json (46 edits) AND page.html. Run tests with dir t1/ (run.sh overwrites <dir>/page.html).

## Status
- [x] mk.py rewritten, edits.json (46 edits), page.html
- [x] t-sfx.js (work dir, run with t1/, VTB=150000) 67/67 ok. Fixed: sw2One stamp keeps the ST object (new run = new ST at time 0)
- [ ] smoke + suite

- [x] t-sfx.js on base.html: 1 ok / 66 FAIL (not vacuous)
- [x] merge check: my 46 edits apply before and after every other agent's edits.json (16 folders), both orders
- [x] every list name I call has a recipe in sound/page.html; new: sw2_zap sw2_parry_wave sw2_dagger_recall sw2_bat_burst sw2_sky_burst sw2_axe_ground
- [x] smoke ok; suite 30/30 on page.html, no FAIL. DONE: report sent.

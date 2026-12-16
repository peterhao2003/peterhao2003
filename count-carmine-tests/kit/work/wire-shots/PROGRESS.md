# wire-shots (sw6) progress

## Decisions (attempt 2, after reading the other wiring agents' drafts)
- NOT mine (others wire them, avoid doubles): arrow_hit on a foe + dagger_stick (wire-attack, hurtFoe / knife loop),
  hero_block on shots (wire-hero), arrow_deflect (wire-foes in deflect()), thunder_strike at z.bolt (wire-world), parry (hero).
- mk.py builds edits.json (22 edits, insert-only). Helpers before `const SHTR={`: sw6one(n,o,gap) once per tick/gap, sw6burst(x,r,v) zone_burst
  scaled by radius, SW6SH/SW6B + sw6shot(a,'f'|'b'|'h').
- zones: generic zone_burst where a ground zone fires, skipped for instant zones (t:0 -> z.t<=-dt: drop / boulder / Count dive have own sound) and z.sw6q;
  tide zone_burst (r=WW: lowest); air_burst in airBurst().
- shots: brand lock tel_purple, brand erupt zone_burst p.8, lance launch lance_fly, Count orb launch bolt_fly p.8, drop landing zone_burst, boulder_land,
  lance floor lance_strike, floor/guard/hero end via sw6shot. Hero arrows into the floor: quiet arrow_hit (gap .1 s). Crescent caught: crescent_catch.
- chests: chest_land (vy>60 before land), chest_open, item_get after .3 s (not for an SP chest). daggers: dagger_drop on landing, dagger_pickup.

## Status
- [x] edits.json applies (22), page.html built
- [x] attempt 3: sw6one now keys on the ST object too (a new run's clock restarts at 0, an equal time used to swallow a sound)
- [x] t-wire.js passes all 48 checks (run with ABSOLUTE dir W/t1: a relative dir gives ERR_INVALID_URL; NOT W: run.sh overwrites <dir>/page.html)
  rate check = peak per 1 s window; geyser row peaks at 8 zone_burst/s (9 zones .14 s apart: one per eruption, intended)
- [x] smoke passes on page.html
- [x] merge dry-run (python): all 16 other drafts apply, none of my 22 anchors breaks after the guard edit was re-anchored
  on `if(P.blk){P.st=Math.max(0,P.st-(a.kind` (wire-hero adds hero_block at that line's end). wire-foes uses sw6q:1 on the boom affix zone.
- [x] t-wire.js: real mini chest + treasure goblin chest land once; E-key chest item_get===1
- [ ] suite on page.html (running) ; t-wire on page2.html (new build) ; then copy page2 -> page.html and rerun suite

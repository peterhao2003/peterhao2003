# wire-world progress (sound wiring: island events, forge, merchant, camp animation)

## Status
- [x] read README, INDEX, whole section (run structure 2396-2727, forging 3028-3185, buy, CAMPA in frame, drawCamp)
- [x] edits.json written (mk_edits.py -> 29 edits, applies cleanly; page.html built)
- [x] 2nd attempt: dropped names other wiring agents own with overlapping anchors: race_unlock, boon_pick, route_pick, shop_buy, shop_deny (wire-ui), foe_spawn/elite_spawn in edgeWave (wire-foes), chase-fall hero_hurt/hero_death (wire-hero), thunder_strike (wire-shots, same 'if(z.bolt){' line). totem_break kept in lootFrom (flag: wire-foes sw3Die also plans it)
- [ ] tests (recorder) written and passing
- [ ] suite passes on page.html

## Event list (plan)
- unlockRace -> race_unlock
- edgeWave -> foe_spawn once per wave (+ elite_spawn once if an elite came)
- clearStage -> island_clear (not on rest), climb also sw5_beacon; exit_open after .8 s
- totemClock: clock runs out -> sw5_totem_call; last 3 s -> sw5_clock_tick
- totem death -> totem_break in lootFrom (kill passes every foe there)
- survive: arrows appear (gs.wave crosses 1.3) -> sw5_wave_horn
- chase: ledge_crumble every 150 px of the edge; platform_break per platform; fall -> hero_hurt / hero_death
- evStep gust: warn wind_gust v.35, start wind_gust; bolts: thunder_warn once; ledges: ledge_warn, ledge_crumble
- step zones: thunder_strike once per strike group (event: other 3 zones marked sw5q)
- hazStep lightning thunder_warn {x}; wind gust start wind_gust
- platStep boss/mini give way platform_break; cr ledge: ledge_warn soft on step, platform_break on break
- PL return in step -> sw5_ledge_return once per frame
- bounce pad -> bounce_pad
- pickBoon -> boon_pick; pickRoute -> route_pick; buy -> shop_buy / shop_deny
- matStep -> pickup_iron / pickup_wood (once per kind per frame, cooldown)
- forgeStep: bellows forge_hiss soft, white hot forge_hiss, hammer forge_hammer, carve sw5_carve, bend forge_hiss soft, string bow_draw, temper sw5_grind, wax sw5_wax, cancel ui_close, done forge_done (+forge_hiss quench), enh forge_enhance
- camp (frame CAMPA): camp_hammer at .115/.325, camp_flint at .58/.70, camp_fire at .74 (sw5Camp(a,b))

## Attempt 3 (this one)
- checked other agents' notes: wire-ui mk.py says buy() shop_buy/shop_deny are MINE (wire-world); wire-shots mk.py says thunder_strike at z.bolt is MINE;
  wire-foes PROGRESS says edgeWave foe_spawn/elite_spawn are MINE. wire-ui owns race_unlock, boon_pick, route_pick, weapon_unlock. wire-hero owns the chase fall hero_hurt.
- todo: restore those 3 in mk_edits.py, fix the test's "wire-ui owns" check, run tests + suite + twin
- DONE: mk_edits.py now 38 edits (added buy() shop_buy + 6 shop_deny, edgeWave sw5Wave foe_spawn/elite_spawn, thunder_strike at z.bolt once per step via sw5TS/sw5F). page.html built.
- sw5-sound.test.js: 62 checks all ok on page.html (one test condition fixed). NOTE: run.sh needs ABSOLUTE work-dir paths (relative gives NO RESULT).
- next: smoke, suite-run.sh, twin.sh (base vs page digest), then report
- CORRECTION: after the thunder_strike condition fix the test has NOT been rerun yet. OPEN: (1) suite NO RESULT lines (0-byte out.html, likely Chrome not the page) -> rerun each alone with abs paths, compare on base; (2) twin.sh never completed on page -> rerun alone, check out.html fresh; (3) rerun sound test on page and on base (non-vacuous)
- wire-foes now wires foe_spawn (edgeWave top) + elite_spawn (sw3Seen): my sw5Wave edit DROPPED (37 edits). page.html to rebuild after the suite
- sound test 61/61 on page.html (37 edits). next: base run, twin, suite reruns
- twin: 19/19 scenarios identical base vs page (fresh outputs 11:02/11:03)

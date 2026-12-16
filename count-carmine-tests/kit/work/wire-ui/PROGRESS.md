# wire-ui (prefix sw7) progress

## DONE (all tested)
- mk.py builds edits.json (58 edits; buy() left to wire-world; every old_text checked count==1 in order) -> page.html via apply.py
- t-wire.js: 98 checks, all ok on page.html (76 FAIL on base.html, so not vacuous). smoke ok. suite: 30/30 ok.

## Wiring (events -> names)
Title: titleAct branches (ui_click; cont ui_start; dgo ui_pick+ui_start; open save ui_pick; wrong pw / missing pw ui_deny), toggleFs ui_click,
frame title keys Tab-back ui_click; win/lose keys: Enter/M/Tab ui_click, E endless ui_start.
Camp menuAct: d.s/d.pu/d.shu/d.aru success ui_upgrade (NEW NAME, pitch rises with level), refused ui_deny; equip toggles (p,r,arw,she,wc,w,race) ui_pick (unequip p .8), full ui_deny;
GEARK refused ui_deny; d.tier/d.diff ui_pick; save tab refusals ui_deny; camp Continue ui_start.
pickBoon: boon_pick. pickRoute: route_pick.
gainSP: sp_gain throttled 0.25 s on ST.time (let sw7SpT). saveRun: run_saved when the notice appears (or any manual save).
unlockRace: race_unlock. openChest perk: perk_unlock. forge done (wf set): weapon_unlock. check(): Count's race/perk/rapier (v .75).
runOver(won): victory / defeat.
Silent: say() banner, Peril tier unlock, mergeSave goblin race (data merge), d.dev/d.tab/d.adm/forge buttons (others' areas).

## Attempt 2 (resumed)
- re-checked: edits apply to base.html, page.html identical; t-wire 96 ok, smoke ok, suite 30/30 (suite-out)
- t-wire: the 10 s play check now fights respawning zombies (it was empty before): 97 ok, 0 FAIL
- merge note: sound engine draft adds capture listeners on #title (ui_click every button) and #menu (ui_click/ui_deny via snDeny): same-name doubles are dropped by its 40 ms rule

## Next
- report only (done)

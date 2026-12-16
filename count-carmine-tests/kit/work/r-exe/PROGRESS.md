# r-exe (prefix re): review of the bosses' executions of the hero (EXE table)
## Status
- builders' tests rerun on base.html: runs/sc.txt (202 ok, 5 FAIL = stale "2.5 to 4 s" limit for the generic scene; minis now run 4.1-4.3 s, fine),
  xa 105 ok, xb 97 ok, xc 596 ok. Lose-state digests equal across off/end/enter/nos.
- films in f/ (rf.sh name 'body' builds f/name.js from f/common.js and films it). c_*.png close-ups, v_*.png air/walls/ledge, ledge3.png
## Findings (most important first)
1. EXE.count: the Count never blinks behind the hero at 60 fps (beat [.4,.6] moves him only if u<.05 on its first tick; at dt=1/60 u=.08).
   He stays where he was and his arm/mouth stretch across the hall (films c_cnt, v_count). Works only at >100 fps.
2. EXE.count: ko y:20 is relative to P.y = where the hero died: killed in the air, the body under the Defeated panel floats (also EXE.gen).
   Thrown from a ledge, the body lands at the ledge height 270 away: floats in the air (ledge3.png).
3. EXE.count air death: the hero hangs frozen in the air 0.6 s before the lift (other scenes drop the hero first).
4. Champion/duelist on a ledge: champion fights from the ground below, slides the hero off the ledge end, weapon lands in mid air; duelist knife/pool may float past a ledge edge.
5. Champion at a wall: ex only 30+30ps from the hero: his blade passes through the kneeling hero's head for ~2 s.
6. Minor: necro risen/duelist standing poses push the weapon deep below the floor; supine poses hang the cape below the floor line.
## Fixes done (mk.py builds edits.json + page.html; 37 edits)
- F1 Count blink one-shot beat; lean/aura no longer frame-rate dependent. t/t_cnt.js: 72 ok on page (base FAILs blink at 30/60 fps). Filmed p_cnt1/2.
- F2 Count floors: ly landing floor, kx slides only on it, ko.y=ly+20-P.y, air death drops first, c.y. EXE.gen ko.y absolute.
- F3 reDP clip of the hero at the scene floor (SCN.reFl / ko.reFl) during exe and under panel; wraps plain drawP before xa/xc wrappers. reLie for dropped
  bow/axe/trident (warlord decal + champion kd/bk/flight; flight now 2 whole turns). Filmed p_weap.
- F4 reFloor (lower floor) for duelist+champion, reOn keeps knife/pool/slides/weapon on that floor. F5 champion ex=h2-d*(60+30ps). Filmed p_ledge, p_chawall.
## Session 2 (resumed)
- NOTE: run.sh needs an ABSOLUTE work dir (relative -> empty out.html, 'NO RESULT').
- page runs: psc 202/5 (same as base), pxa 105/0, pxb 97/0, pxc 590/6: the 6 FAILs are 'duelist/champion plat' asserting the hero stays on the
  ledge (old behaviour); F4 deliberately drops to the lower floor like the other four minis -> expected, report it.
- t_re.js on page: 133 ok; 15 'under the floor' FAILs = panel shot through the outer drawP (xa/xc floor drawings, not cut) -> measure with xaDP.
- Count: natural end leaves B.y at by-8+bob, Enter (last) at by -> fix (ease back to by).
## Next: t_re panel fix; Count B.y; frame-rate scan of mini scenes (1/30,1/60,1/144 end states); Second Wind/Helm; ordinary-foe deaths; Enter at
  t=0/3.2/last; boss mid-move; zoom Count wallR / ledge pool; then builders' tests + smoke + suite on final page.
- DONE F6 Count settles on the floor after the throw (3.5-3.8 B.y -> y1-34), last() same: 39 edits. Filmed f/cb.png (stands on floor, panel too).
- t_re.js now 157 ok on page (panel measured with xaDP; end same at 30/60/144 fps and Enter at 0/3.2/d-.1 for all 7).
- t/t_src.js probe: Second Wind then Helm save before any execution (all 7 ok); ordinary island zombie death: no scene. Boss islands have no hazards/events
  and no foes but the boss's own summons; a death by a summon brings the boss's execution (engine rule "hero dies with a boss alive") - reported, not changed.
  Boss caught mid-air / charging / bats / ph3: all end on a floor, no error.
- DONE F7 duelist+champion airborne: spots on scene floor (fy=scFloor(x,y1-1), by=scFloor(rx,y1-1)); Sable landed on a ledge above before. f/dair.png. 41 edits.
- Final-page builders' tests (41 edits): psc 202/5 (same 5 stale '2.5 to 4 s' as base; lose digests 32/32 = base, identical across off/end/enter/nos),
  pxa 105/0, pxb 97/0, pxc 590/6 (the 6 'plat' = old ledge rule, expected). Next: suite, t_re/t_src final, final film f/fin.png.
- Final page: t_re 157/0, t_src 44/0 (mid-move: boss ends on the hero's lying floor), f/fin.png (7 races/armour/weapons/situations) looked OK.
- Session 3: re-checked edits.json (41) applies to base.html == page.html; re-viewed f/fin.png; smoke rerun on page (runs/smoke2).
- Suite on final page: 30/30 tests, 0 FAIL. smoke ok. edits.json (41) applies to base.html and gives page.html exactly. DONE except report.

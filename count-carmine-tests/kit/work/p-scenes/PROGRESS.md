# p-scenes (prefix ps) - review and polish of FIN[0] (sword), EXE.count, FIN.gen, EXE.gen on base 1.5.0
Tools: mk.py builds edits.json + page.html from E/*.txt (old / '=====>' / new). film.sh <film.js> <png> '<json opts>' [page]; f/fin.js, f/exe.js.
run.sh needs an ABSOLUTE work dir (a relative one gives file://r/... = invalid URL, no result).
cmpoff.py: within one run, digests of end/enter/nos must equal off (= old code path).

## Base results (base.html 1.5.0, before my edits)
- t/t_exe.js 207 ok, on-vs-off 21/21 equal; t/t_outcome.js 759 ok, on-vs-off 147/147; t/t_pz.js 14 ok, 570 hero hashes equal to live141 (PZ=null = old hero)

## Edits done
- 01 EXE.count: the blink behind the hero was `if(u<.05)` inside a ramp: never fires at 60 fps (first tick u=.083) -> Count stayed where he was,
  arm and blood streams stretched 90 px across the hall. Now a one-shot beat at .4. Filmed: he now appears behind the hero.

- 02 EXE.count bite composition (filmed, pose lab f/explore.js): hold point hx=clamp(h0,50,WW-50), Count 24 behind (bx=hx-td*24), standing by=y1-34
  (rises 2), lean .4, his head drawn again over the hero's neck in fr() (clip circle r12 at local (2,-44)), hero rot .25 lean .25 (head forward,
  nape open), streams start at the chest/neck, smaller ring at his chest, halo() call in a beat removed (drawn outside draw: no effect),
  st.aura/st.lean per-tick decay replaced, dust per-tick rnd -> .03 s timer; throw lands on ly=scFloor(lx,y1), slide only if same floor, ko.y=20+ly-hy
- 03 EXE.count: weapon angle capped so the tip stays above the floor (cap(a,h,x), wl as drawP's lengths), the limp hand drops the weapon at drain
  u>.3: it falls, tips flat, bounces (sfx ps_exe_drop), ko and later poses nw:1. Filmed sword + spear: no clipping.
- 04 FIN[0]: per-cut end angle ae=lerp(.15,1.25,height/40) (no blade through the floor at a ground cut end), landing/still pose ang .12 (blade held
  low forward, tip above floor: chosen in pose lab f/lab_still.png), chiburi beat from .15. Filmed golem, duelist (goblin, all armour, meadow).
- 05 FIN[0]: near a wall the cuts are short (R small) and the hero landed on the boss: now lands nd=hw+26 clear on the roomy side, facing away (fe).
  Filmed necro at the right wall.
- t/t_ps.js: blink at 60/120/240 fps; Count ends on the floor and body lies on a floor (ground, air, platform, both walls; played and Enter):
  66 ok on page; base fails 34 (floating Count, body 80px in the air after an air/platform death).
- 06 EXE.gen: kneeling weapon angle capped (amax by weapon length), flight angle eased from low to 1.4, ko.y=20+y1-hy (body on the floor after an air
  death), kx only along the same floor, the boss's o.px/o.hx kept like its AI does (stale history drew a ghost copy of the boss at its start point
  for the whole scene and the panel). Filmed golem (sword) and duelist (spear, vampire, air death). t_ps.js: 90 ok on page.
- FIN.gen filmed (warlord spear, archmage bow): reads fine, no change.
## Problem list (most important first)
1. [FIXED 02/03] EXE.count bite does not read: rapier skewers the hero (drawB idle rapier), mouth ~19px above neck, collar arm drawn across hero's face, rings cover heads
2. [FIXED 02] EXE.count: Count left floating 20px after the throw / in Defeated panel; body floor on platforms / air deaths (check with scFloor)
3. [FIXED 04] FIN[0]: blade through the floor in landing + still poses (ang 1.25 / 1.05 when on ground)
4. [FIXED 02] per-tick frame-rate-dependent bits (st.aura*=.96, st.lean*=.95, rnd()<.5 dust)
5. [FIXED 05 for walls] FIN[0]: hero lands on the boss near a wall
TODO coverage: FIN.gen (melee + bow), EXE.gen (2 minis), duelist/champion/necro, armour, races, airborne blow, light theme
## Test results on page.html (49 edits)
- t_exe 207 ok, on=off 21/21, = base digests 32/32; t_outcome 759 ok, on=off 147/147, = base 197/197; t_pz 14 ok, 570/570 hero hashes = base
- t_ps 90 ok; smoke ok; suite: running
## Next
- suite result; pallor close-up (goblin); final advisor check; StructuredOutput

## 2nd session (13:25): base.html is now 1.6.0 (merge: adds EXE.warlord, EXE.golem and others). FIN[0], FIN.gen, EXE.count, EXE.gen and
the sc* helpers are byte-identical to 1.5.0; all 49 edits apply cleanly; page.html rebuilt on 1.6.0. Rerunning all tests on 1.6.0 (base and page).
- t_exe.js: mini-boss length bound 2.5-4 s -> 2.5-4.5 s (1.6.0 gives five minis their own 4.1-4.3 s executions; failed on base too)
- 1.6.0 results on page: t_exe 207 ok (after bound fix; base same), on=off 21/21, =base 32/32; t_outcome 759 ok, on=off 147/147, =base 197/197;
  t_pz 14 ok, 570/570 hashes = live141 and = base; t_ps 90 ok
- smoke ok; suite on 1.6.0 page: 29 of 30 pass, minis-usage 2 FAIL (champion 45 s fights: known random failure on this base)
- films 2nd session (f2/): duelist meadow side 1, warlord night wolfkin armour side -1: FIN[0] reads (rush, still, apart); EXE.count goblin + armour/spear
  from the left: reads, BUT the Count's idle rapier (drawB, ra~0, L 60) sticks out through the far side of the held hero during grab+bite (f2/exe_bite_l.png)
- 07 DONE EXE.count: st.rv; in bk() drawB clipped (evenodd) minus a 12-high strip along his level blade from forward 18 to 82 (leaned frame, B.f side)
  from the blink (.4) until 2.7; the strip shrinks 2.7-2.9 (blade slides out as he swings the body up). Filmed ph 3 armour spear from the left
  (f2/exe7_bite_ph3.png): no blade through the hero, no notch in the phase-3 halo. (advisor: 'blades'/'fl1' states put the blade through his face/hero head)
## Next: Count EXE at walls hx 30 / -30; FIN[0] slide-apart 2.0-2.6 at .04; end into Defeated panel (played + Enter); check EXE.gen/FIN.gen tests still reach the fallbacks
- 08 DONE EXE.count: hold point clamp 50 -> 72 from the walls (at 50 he stood at x 26 and his cape, 48 behind him, went off the screen; filmed
  f2/exe_wallL2.png before, f2/exe8_wallR.png after: right wall, sylph air death, all on screen). t_ps.js bx formula updated to 72.
- 09 DONE FIN[0]: psSlide (new helper above FIN[0]) - each piece slips along the nearest cut under it, v 80/c.ps (was scPcsSlide 50: sums over crossed cuts cancelled, top barely moved). Filmed champion snow fish f2/apart9_champ_snow.png: layers shear visibly before the burst
- 10 DONE FIN[0]: psReach(c,s) scans the boss picture (scSnap) for its farthest opaque pixel on the landing side; nd=max(hw+26, reach+24). Before, the
  Count's rapier tip / champion's greatsword / warlord's axe touched the hero's back in the still beat (looked like a stab). Filmed all 7 bosses both sides
  f2/still_all2.png: landing 51..117 from the boss, weapon clear
- 11+12 DONE EXE.count: dropped weapon rest pose table psRest [grip height, angle] measured by t/m_weap.js (axe was lying flat with its lower bit
  ~20 px through the floor, sword guard 6 px, bow belly down through the floor, daggers stacked one floating above the other). Now sword/rapier on
  guard+tip, axe on bit+butt, trident on prong+butt spike, bow string down belly up, daggers drawn one by one, 38 apart. Filmed f2/drop12.png (all 7, both facings)
- t_ps.js section 3 now hides EXE.golem so the fallback EXE.gen really plays (1.6.0 gives every mini its own execution)
## Final results on page.html (62 edits, 1.6.0 base; also apply cleanly to live150.html)
- t_exe 207 ok, on=off 21/21, =base 32/32; t_outcome 759 ok, on=off 147/147, =base 197/197; t_pz 14 ok, 570/570 = base (same run day);
  note: 6 'vampire/*/dash' hero hashes vary between browser runs on base itself (r2 vs r4 base), so vs live141 they can show 564/570; t_ps 90 ok; smoke ok
- suite: running (r4/suite.txt)
- 13 DONE EXE.count: with the 72 clamp a hero dying within 48 of a wall stood behind the Count's back and was pulled through him; now they stagger from h0 to the hold point in 0-.4 (no change when h0 is already there). Filmed f2/exe13_wallL.png
## 3rd session (14:05): old session closed (user moved to iTerm); its r4/suite run was orphaned/killed - ignore r4/suite.
- f2/fin_airboss.png (duelist killed 70 px up): FIN[0] hero kneels in the air and the pieces rest in the air (c.y = o.y for minis, not the floor).
  NEXT 14: in FIN[0] only, Yb = scFloor under the boss, hero lands on scFloor under ex, pieces/particles fall to the real floor; t_ps.js case; film air + platform edge.
- 1.6.0 has FIN[0..6] and FIN.fists: FIN.gen is reached by no weapon now; film it once with FIN[1] hidden.
- Then: freeze page.html copy -> suite, smoke, t_exe/t_outcome/t_pz/t_ps on the copy.
- 14 DONE FIN[0]: Yb=c.y=scFloor(c.x,c.top+c.h-2) (floor under the boss: pieces + particles fall to it), Ye=scFloor(ex,...) for the hero's landing
  (8 edit files E/14_fin_air*.txt). Filmed f2/fin14_air.png (duelist 70 up, night) + f2/fin14_plat.png (warlord on a meadow platform edge): hero
  kneels/ends on the floor, pieces rest on the floor. t_ps.js section 4 added: page 120 ok / 0 FAIL; base fails 16 of them (air + platform).
- FIN.gen (unreachable on 1.6.0: FIN[0..6]+fists exist) filmed with FIN[1]/FIN[3] deleted: f2/gen16_spear.png (champion meadow goblin), f2/gen16_bow.png
  (necro, armour): reads fine. Not changed (it has the same air-floor issue as 14, but no weapon reaches it: left alone to keep the merge small).
- Final on frozen r6/p14.html (= page.html, 72 edits, reproduced by apply.py; also applies to live150.html): t_outcome 759 ok, on=off 147/147,
  =base 197/197; t_exe 207 ok, on=off 21/21, =base 32/32; t_pz 14 ok, 570/570 = base; t_ps 120 ok; smoke ok. Suite: r6/suite.txt (running)
- Suite on r6/p14.html: 29 of 30 pass; minis-usage 2 FAIL (golem / champion 45 s fights: the known random failure). f2/fin14_air_zoom.png: golem 60 up,
  meadow, fish race, armour, hero on the right: kneels on the grass, pieces drop to the floor. DONE - ready to report.
- 15 DONE FIN[0]: after 14 the hero landed off screen (under the bottom bar) when the boss died 130 up or on the highest platform (f2/fin15_*.png).
  psLand (new helper): keep the landing on the boss's own floor when x or the other side is on it; beat at t1 pulls SCN.fy down to Ye-110;
  landing pose air:1 while dropping >30. Filmed f2/fin15b_hiplat.png, f2/fin15b_air130.png: hero in frame, kneels beside the boss on the platform.
  Retesting on frozen r7/p15.html (76 edits).
- Final on frozen r7/p15.html (= page.html, 76 edits, reproduced by apply.py, also applies to live150.html): t_ps 120 ok; t_outcome 759 ok, on=off 147/147,
  =base 197/197; t_exe 207 ok, on=off 21/21, =base 32/32; smoke ok; suite 29/30 (minis-usage 1 FAIL, golem 45 s fights: known random). t_pz unchanged
  (PZ untouched since r6: 570/570). DONE.

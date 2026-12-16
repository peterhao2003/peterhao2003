# axe-fin: a more dramatic FIN[2] (axe finisher) on base.html 1.6.2

Task: owner asked "make a more dramatic axe kill boss animation". Redesign FIN[2] (w2-fin-a's "Timber", prefix fa) in place.
New top-level names start with `fax` (grep: unused in base). New sounds start fin_axe_ / fin_count_.

## Status
- [x] film the current scene (warlord, golem, count; whole + zoom) -> films/old_war_z.png old_gol_z.png old_cnt.png old_cnt_z.png
      (seen: small, low drama; warlord's own axe ends up floating above the felled body; golem falls out of frame)
- [x] design the new beat sheet (below)
- [x] build v1: ax_head.js + ax_body.js (source), `python3 -I build.py` -> edits.json (11 edits), page.html
      (edit 0 = the FIN[2] block sliced by markers; 5 deletions of dead recipes; 5 w-text updates)
- [x] t_fa.js (copied here, pins changed: 3.4->4.2, 4.0->4.9, win within 7 -> D+3): 273 ok on page; digests 56/56 = base (cmp.py)
- [x] base became 1.7.0 (coordinator): build re-run, all 11 edits apply unchanged
- [x] t_ax.js (mine): 136 ok / 0 FAIL on page (1.7.0); t_fa 273 ok; digests 56/56 = base 1.7.0; smoke ok
- [x] t_snd.js (copy, 21 recipes + the 5 deleted are gone): all render ok. Tuned: breath v .7, cleave crack .55, bats v 1.6
- [ ] suite-run (running), final re-run of t_ax/t_fa/smoke after the last change
- [~] films v1..v3 looked at (war, gol, cnt): heave raised overhead, smear crescent, slip+gap seam, lit slabs done
- [x] dense payoff film v4_war_pay (cleft reads: slip + gap + seam), platform film v4_plat (camera fixed to keep a boss above in view)
- [ ] final films (new page): war/gol/cnt whole + zoom

## Design "Cleave" (minis D=4.2 s, Count D=5.2 s: +.25 still beat, +.35 hang, +.4 tail)
- marks (u = distance from c.x toward the hero): end mark M0 u0=hw+48 (unchanged, t_fa checks it), heave mark Mb ub=hw+125
  (shrunk toward u0+20 to stay on the boss's floor if possible), strike mark Ms us = where the lower blade edge lands on c.x
  at the impact pose (solved once), takeoff Mt = us+55. Mirror rule on Mb and on the halves' fall (c.x +- c.h).
- 0.00-.25 back-step to Mb. .25-.50 dip (axe low in front, sy .92). .50-.95 heave over the head to behind (ang .9 -> -3.5, two hands),
  light gathering (converging sparks to the blade, halo), dim layer in.  .95-1.40 STILL BEAT (hold, white-hot blade, dim .42, zoom 1.32).
- 1.40-1.62 run-up (3 heavy strides, dust). 1.62 takeoff (dust ring). Apex 1.86-1.94 (high: c.h+28), axe drawn further back.
- 1.94-2.02 the blow over the top (crescent smear), TI=2.02 PAYOFF: hst .12 (< .15 so a tapped Enter survives), flash .55, shake 24,
  zoom punch, white impact + vertical streak, scCut along the vertical centre line, glowing seam, pillar of light, blast, rings,
  fissure running both ways (scene-drawn, glowing), ground slabs bursting up around the buried blade (fr), chunks, debris,
  dust bank, two dust shockwaves (faWave), scBurst for minis (own debris, no blood); golem core bursts out.
- 2.02-2.75 HANG: hero holds the crouch with the axe buried; halves stand, the seam opens slowly with light through it.
- 2.75-3.17 FALL: halves topple outward (about their outer heels, 1.45 u^2), land with dust + shake; golem halves shatter into rocks, core rolls.
- 2.85 wrench free (rubble), 3.05-3.40 drag back to M0 (head scraping, sparks), 3.40-3.62 heave onto the shoulder, heavy settle; breathing.
- halves fade 3.35-3.75, fin_end 3.85.
- Count: blow knocks his rapier away (faRap prop, sticks quivering in the floor), his halves are pressed to the floor (boots touch it),
  hang longer with crimson motes leaking, then the halves burst into bats (no drops) mid-fall.

## Notes
- base.html 1.6.2: FIN[2] block ~7147-7263 (faWave/faRap/FIN[2]); fin_ recipes in sfxDef right after (7266..).
- hst (hit-stop) pauses step() in frame() only: tests that call step() ignore it.
- t_fa.js pins: axe length 3.4 (minis) and 4.0 (count) -> 4.2 / 5.2; "win within 7 s" -> within D+3; end mark hw+48 kept.

## Departures from the storyboard (FINAL.md section 2) - keep for the report
- Humans are cleft in two (storyboard reserves cutting for the sword); the task asks for it. Distinct: one vertical cut, 2 halves, no blood, they drop into the split floor.
- Count runs 4.9 s (storyboard 4.00). Minis 4.2 (3.40).
- Flash .55/.65 and shake 24/26 exceed the guide (.25-.45 / 12-20); a real hst .12 instead of a pose hold.
- Chops, the Timber fall, the coil-as-still-beat, the hook/slam are gone; the dim layer is new.
- Recipes deleted: fin_axe_chop, fin_axe_creak, fin_axe_timber, fin_axe_timber_plate, fin_axe_hook. w updated: heft, coil, fell, shatter, count_earth.

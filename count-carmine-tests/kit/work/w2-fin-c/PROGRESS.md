# w2-fin-c (prefix fc): FIN[5] rapier "Touche" and FIN[6] trident "Stormfall"
## Status
- attempt 1 started. Orientation done (README, scenes engine, sword FIN[0], FIN.gen, drawP PZ fields, trident drawing trDrawW, bubble in trDraw, SFX format).
- Anchor: one block directly BEFORE the line starting "function scPcs(".
## Plan
- src: blk.js (the whole block), mk.py builds edits.json (one edit: insert before "function scPcs(") -> page.html
- tests: t_fc.js (both weapons x 5 humans + golem + count, modes off/end/enter/nos, digests compared to base.html with cmp.py)
- films: film/*.js per weapon x (duelist/warlord, golem, count)
## Decisions
- fin_start/fin_end are shared cues (no recipe from me); my names fin_rap_*, fin_tri_*, fin_count_* get recipes via sfxDef in my block.
## attempt 2 (base 1.5.0)
- re-oriented; earlier attempt left only PROGRESS.md (no drafts). Base is 1.5.0 now (README still says 1.4.1).
- run.sh writes <dir>/page.html: ALWAYS pass $D/run (not $D) as its work dir.
- design choices: own picture renderer fcPic (hole by destination-out + crimson rim via source-atop, tints, discs, pivot, squash);
  minis drawn LIVE in idle (eSprite with o.s='idle' temporarily) until the click, then frozen; Count drawn from own snapshots (fcSnapB 'fl1' = salute);
  boss picture is mirrored to face the hero (c.pf=-f). Hero tip positions via fcW(pz,L) (mirrors drawP's maths).
- one hook in drawP: pz.fcSt draws the in-hand weapon at its hip STOW place (the sheathed rapier).
- [done, tested, filmed] FIN[5] rapier on humans, golem, Count (t5.js all ok; films film/r_*.png look right). Fixes after films: floor clip (fl),
  light behind the hole, golem: hero hops back to c.hw+105 (the golem falls toward him).
- NEXT: FIN[6] trident. Thrown trident: stash P.trO/trW/trA/trSw in go(), restore in a last beat at d-.001 and in last() (skip).
- run.sh: ALWAYS pass an ABSOLUTE work dir (a relative one makes file://run/x/page.html and returns NO RESULT). I use /private/tmp/.../scratchpad/fcrun/<x>.
- [done, tested] FIN[6] trident on humans, golem, Count. t_fc.js (both weapons): 243 ok, 0 FAIL on page.html; cmp.py vs base: 67/67 digests equal
  (cmp ignores px = the hero's end x, which is each scene's END MARK). Films t_*.png looked right; fixed: golem brace search sign, apex margin.
- NEXT: re-film golem (both), sound render check, smoke + suite, final notes.
- sounds rendered offline (tests/t_snd.js, the sound team's render test on my names + 5 references): peaks .15..1.14, rebalanced. Done.
- NEXT: smoke + suite on page.html, then final report.
- smoke ok; suite: all pass except minis-usage (known flaky on this base: golem/champion 45 s fights).
- films checked: r_duelist r_golem r_count r_champion t_duelist t_golem t_count t_warlord_edge. All deliverables current. STATUS: complete, final report next.
- final fixes: P.f=f in go(), blade kept above floor (2.75/2.9), tails capped d-.4, peaks trimmed, apex bolt from the upper sky (visible under the bar). Re-running final tests.
- FINAL: t_fc 247 ok / 0 FAIL, cmp 69/69, smoke ok, suite only minis-usage (random: base 1 FAIL, page 2-3 FAIL in other fights), sound peaks .18..1.01. DONE.

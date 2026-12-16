# w2-fin-a: FIN[1] spear ("One Line") and FIN[2] axe ("Timber")

Prefix fa. One new block inserted directly BEFORE the line starting "function scSlit(" in base.html (1.5.0).
Source: fa_block.js; `python3 -I build.py` writes edits.json (one edit) and page.html. Films: films/f.js (set __boss, __w, zoom), contact sheets in films/.

## Status
- [x] helpers faM/faPt/faPic/faWh/faCnt/faHand/faAim/faL/faClip/faFar
- [x] FIN[1] spear: humans / golem / count built and filmed (sp_war.png, sp_gol.png, sp_cnt.png) - look OK
- [x] FIN[2] axe: humans / golem / count built and filmed (ax_war.png, ax_gol.png, ax_cnt.png, ax_cnt_z.png)
- [x] sounds: 26 recipes in sfxDef at the end of the block (g:'Scenes', ring v<=.4); t_snd.js renders them (copied from w2-sound's render test)
- [x] tests t_fa.js (273 ok, digests 56/56 equal to base), t_snd.js (26 recipes render OK), smoke ok, suite: only minis-usage fails (known). t_fa.js written; base digests in base_out.html; compare: python3 -I cmp.py rp/out.html base_out.html. t_fa.js (outcome digests vs base, W=[1,2], scErr, draw during scene, sounds valid, odd positions)
- [x] smoke + suite. Films also: sp_arch.png, ax_champ.png, ax_necro.png (mirrored). REMAINING: only the final report.

## Decisions
- off is capped at 28 (drawP's hand follows only clamp(off,-10,15)); the pierce's extra reach comes from pz.x (+34), lean .28 and rot .1.
- Picture drawn behind the hero (bk) all the time; while run through it is drawn again in fr, clipped to the half-plane past the entry point, so the
  spear disappears into the body; faFar redraws the spear beyond the exit point. (Warlord's axe stays behind the hero.)
- Count: own snapshots with B.f=1 (faCnt); c.pic replaced; c.pf=-f (picture faces the hero) for every boss.
- Parried jabs (Count 1-3): own small impacts + streaks, no parryFx.
- Never write to o or B: only the picture moves.
- Axe: u0 = c.hw+48 (storyboard hw+40 put the warlord's own axe over the hero). Felling swing drives pz.hand on an arc (arc()) since drawP clamps the arm.
- Axe Count (adapted): chops spin him edge-on (picture sx = cos(spin)), the 2nd half-turn leaves him facing away and lifted 22 (not lowered), the hero
  leaps 40 up, the axe hooks his collar (his collar is pinned to the axe head), slam turns him +1.57 about the collar -> on his back, head to the hero.
- Golem axe shatter: scCut for piece canvases only; pieces live in world space (own physics), core ball rolls out.
- final fixes applied (axe Count shoulder path, particles clamped to the scene end, debug removed, axe mirror also checks where the body lands, rapier clamped, earth v .33); t_fa 273 ok, 56/56 digests, smoke ok, suite rerun.

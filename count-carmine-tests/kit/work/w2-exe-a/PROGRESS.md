# w2-exe-a (prefix xa): EXE.warlord and EXE.golem
## Status
- attempt 1: read README, INDEX, FINAL.md (sections 1 and 3), engine; wrote blk.js (both scenes + sfx recipes) and mk.py. NOT tested.
- attempt 2: ONE edit now (drawP wrapped in my block instead of a drawWorld hook). Fixed: wind-up shown (xaMove leaves o.s alone when not moving),
  xaFree sets inv 0, boulder colour, golem core glow over the sprite, both floors = the lower floor, golem wall placement, lying poses carry f,
  warlord: hero drag end ox+d*100 (axe hangs low), weapon prop grip at ox+d*58 blade towards him, nw in hand once it skidded; golem heap 1.5x over chest/head.
- t_xa.js (runs/p on page, runs/b on base; cmp.py digests 12 of 12 equal): 103 ok. Films film/war4.png, film/gol4.png look right.
- sounds: t_snd.js (render of my 19 recipes, from w2-sound's render.src.js) ok 3 runs in a row, max peak .86-.91 (loud ones scaled with recipe v, brown layers lowered).
- final: t_xa 103 ok, digests 12/12 equal to base, smoke ok. Suite runs/suite.txt: all pass but minis-usage (2 FAIL; base itself gives 3 FAIL in runs/mu-base.txt). Golem: weapon buried (nw) from the crash, heap cX=wx+d*14; t_xa now 105 ok incl. 2 real mirror cases. Films war4, gol4, var1. DONE. Run tools with ABSOLUTE paths (relative dir -> empty out.html).
## Plan / decisions
- engine has NO scTel/scDn/kd/kf. To stay out of drawE/eSwing (merge), the boss is hidden from drawE during the scene (o.inv=1)
  and drawn by my own xaBoss(o,k) in bk(): same sprite, outline+cracks only when k.tel, never the glyph; k.dn forces the swing direction
  by nudging o.a only while drawing.
- kd/kf: functions stored on the scene's own ko object (ko.xaKD/ko.xaKF); drawP is wrapped inside my block (no drawWorld edit)
  (P.scKO lives on P, which init() recreates each run, so it clears itself)
- files: blk.js (my block), mk.py builds edits.json + page.html
- sound names follow the storyboard: exe_war_*, exe_gol_*; base has NO exe_* recipes, so the golem landing has its own exe_gol_land

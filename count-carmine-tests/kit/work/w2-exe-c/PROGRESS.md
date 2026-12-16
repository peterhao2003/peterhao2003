# w2-exe-c: the Duelist's and the Champion's executions of the hero (prefix xc, anchor before "function scPcsStep(")

## Plan (decided)
- ONE block (src/block.js) inserted before `function scPcsStep(`; no other edit. `python3 mk.py` builds edits.json + page.html.
- EXE.duelist ("Already Cut") and EXE.champion ("The Brand") per work/story-executions/FINAL.md sections 5 and 6.
- Engine lacks scTel/scDn/tn/kd. Done inside the block:
  - boss hidden from drawE (o.inv=1 in go()) and drawn by xcBoss(o,dn,tel,al) in bk: sprite, shadow, roar rings, af lunge, eSwing; dn forced by adding whole turns (TAU) to o.a temporarily.
  - drawP wrapped: pose field xcTn:[col,amt] tints the hero (scratch canvas over the hero's screen box, source-atop); xcKd() drawn behind the hero under the Defeated panel (P.scKO).
- Sounds: exe_due_* and exe_cha_* with recipes via sfxDef in the block.

## Status
- [x] Duelist written, tests pass (tests/t_exe.js, digests = base), filmed (films/due*.png), fold pose rot .55 lean 1.25, knife hx+hf*68  - [x] Champion written (src/cha.js), t_exe.js 544 ok, digests = base; filmed cha*.png; rx=hx-d*(12+20ps), ex=h1-d*(30+30ps)  - [x] sounds (src/snd.js, tests/t_sound.js renders all 25 within peak .05..1)  - [x] suite: all pass except minis-usage (known; 4 FAIL golem/champion move-usage over 45 s fights, AI not touched). smoke ok. t_exe 544 ok, digests 66/66 = base
- Final: films re-shot on final page (due, due_c, due_z(older), due_wall, cha, cha_c, cha_ng, cha_ngc, cha_end). t_exe 596 ok incl. platform variant. exe_body given a fallback recipe only if no other block defines it. t_sound 26 recipes ok. DONE.

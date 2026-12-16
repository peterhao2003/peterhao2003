# w2-exe-b (prefix xb): EXE.archmage (Velisca "Star of Rays") and EXE.necro (Mortis "The Dead Answer")
## Files
- blk.js = my block (inserted before "function scPcsSlide("); mk.py [outdir] builds edits.json + page.html (dev builds go to dev/)
- t_xb.js = test (window.__MT='archmage' or 'archmage,necro'); t_xb_a.js = archmage only. cmp.py base/out.html dev/out.html compares digests
- hook (1 line, new line before " if(shFront)drawShield(" in drawP): if(pz&&pz.xbEg)xbEye(hy,pz.xbEg);
## Decisions
- boss hidden from drawE (o.inv=1) for the whole scene, drawn by xbBoss (no glyph; tel outline + rune circle only on the cast). xbTake() in go()
  wraps SCN.end so natural end and skip leave the boss identical (x, f, idle, inv/tel restored).
- floor rule: y1 = scFloor(o.x,o.y-2); ko.y = y1+20-P.y (Velisca), y1-P.y (Mortis)
- Velisca scorch under the panel: no kd engine -> a long crack cracks.push({x:hx,y:y1,l:9,big:1}) at landing (dark mark ~9 s); scorch ellipse drawn in-scene.
- exe_body: called, not defined (shared name, base has no recipe).
## Status
- [x] Velisca built, test passes (t_xb_a.js: 0 digest diffs vs base), edits.json saved with Velisca only (08:50)
- [x] Velisca filmed (film/a1-a3.png), Mortis built + filmed (n1-n5), t_xb.js 91 ok, 0 digest diffs vs base (runs/base vs runs/dev); edits.json saved with both + eye hook (09:2x)
- [x] smoke ok; suite all pass except minis-usage (known, golem/warlord 45 s fights); t_snd.js renders my 20 recipes ok (rays v .5 -> peak .76)
- [x] final t_xb.js on page.html: 91 ok, 0 digest diffs vs base. Films a1-a4, n1-n6.
- [x] late fixes: runes shift inwards near arena ends; xbTake clears hf, ends inv 0; stuck knives drawn; Mortis ko ang 1.4; real-fight tests (3 per boss)
- [x] FINAL (09:3x): t_xb.js 97 ok 0 FAIL, cmp 0 diffs; smoke ok; suite all FAIL=0 except minis-usage (3 random FAILs, base also 3 random FAILs)
- DONE: only the report is left

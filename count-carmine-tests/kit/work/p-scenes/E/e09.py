from mkE import put
put('09_fin_slide',[
 ("FIN[0]=c=>{", "/* ps: the first moment of FIN[0]'s coming apart: each piece slips down along the nearest cut under it. (Summing every cut above a piece, as\n   scPcsSlide does, cancels out on these crossed cuts and the boss barely moved: now the layers visibly shear apart in turn) */\nfunction psSlide(c,pcs,v){pcs.hold=1;\n for(const p of pcs){let b=null,bd=1e9;for(const l of pcs.L){const s=l.dx*(p.cy-l.y)-l.dy*(p.cx-l.x);if(s<0&&-s<bd){bd=-s;b=l}}\n  if(!b)continue;const k=b.dy>.05?1:b.dy<-.05?-1:(b.dx*c.pf>0?1:-1);p.vx+=b.dx*k*v;p.vy+=b.dy*k*v+2}}\nFIN[0]=c=>{"),
 ("pcs=scCut(c,LN);scPcsSlide(c,pcs,50/c.ps)", "pcs=scCut(c,LN);psSlide(c,pcs,80/c.ps)"),
])

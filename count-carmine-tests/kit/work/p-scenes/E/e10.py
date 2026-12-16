from mkE import put
put('10_fin_reach',[
 ("FIN[0]=c=>{", "/* ps: how far the boss's picture reaches out on side s (x of its farthest opaque pixel: a held-out blade, an axe), so that FIN[0]'s hero lands clear of it */\nfunction psReach(c,s){let r=c.hw;\n try{const p=scSnap(c),w=p.cv.width,h=p.cv.height,k=w/p.w,d=p.cv.getContext('2d').getImageData(0,0,w,h).data;let lo=w,hi=-1;\n  for(let y=0;y<h;y+=2)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){if(x<lo)lo=x;if(x>hi)hi=x}\n  if(hi>=0)r=Math.max(r,(s*c.pf>0?p.ox+hi/k:-(p.ox+lo/k))*c.ps)}catch(e){}\n return r}\nFIN[0]=c=>{"),
 ("nd=c.hw+26,", "nd=Math.max(c.hw+26,psReach(c,e0>=X?1:-1)+14),"),
])

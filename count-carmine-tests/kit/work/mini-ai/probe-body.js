const o={};for(const t in ISLE){const m=miniIsle(ISLE[t],0);o[t]={pl:PL.filter(p=>!p.dead).map(p=>[Math.round(p.x),Math.round(p.w),G-p.y]),ww:WW,mx:Math.round(m.x),reach:m.reach,sc:m.sc,keys:Object.keys(P).filter(k=>/^(jt|pok|camp|act|sk0|blk|bt|dash|dcost|maxj|ivx|drop|spd|st|ms)$/.test(k)).map(k=>k+'='+P[k]).join(' ')}}
out.data.o=o;rec('probe',true);

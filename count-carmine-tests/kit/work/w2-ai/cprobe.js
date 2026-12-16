/* probe: the Crimson Heron against the grounded bot on Easy: where are they when it hits */
const res=[];
for(const [px,bx] of [[250,600],[600,250],[90,300],[700,520],[400,470],[60,200],[740,600],[300,320]]){window.__rs=px*31+bx;bs=px*7+bx;castle(0,1,px,bx);HL=[];const bot=mkGround();B.f=P.x>B.x?1:-1;bossStart('cahawk',P.x-B.x);
 let t=0;const tr=[];while(t<3){TT=t;const [h,tp]=bot(t);act(h,tp);P.hp=P.mh;step(DT);t+=DT;T+=DT;if(mode!=='play')mode='play';
  if(B.s==='cah1'&&B.t<.2||B.s==='cah2')tr.push([R2(t),B.s,R2(B.t),Math.round(P.x),Math.round(B.x),Math.round(P.y),Math.round(B.y),P.blk?1:0,R2(P.bt),P.f,P.dash>0?1:0,R2(P.st)]);
  if(B.s==='idle'&&t>.3)break}
 res.push({px,bx,hits:HL.length,hl:HL.map(h=>[h.s,h.t,Math.round(h.x),Math.round(h.bx),h.y]),tr:HL.length?tr.slice(0,30):[]})}
out.data.res=res;rec('probe',true);

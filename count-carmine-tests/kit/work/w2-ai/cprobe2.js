/* probe: Crimson Heron hits on the grounded bot inside real fights (Easy): the last 0.9 s before each */
const res=[];
for(const ph of [1,2,3])for(const sd of [11,12,13,14,15,16,17,18]){window.__rs=sd*7919;bs=sd*104729;castle(0,ph);HL=[];const bot=mkGround();let t=0;const ring=[];
 while(t<60&&res.length<8){TT=t;const [h,tp]=bot(t);act(h,tp);P.hp=P.mh;B.hp=B.mh;P.st=Math.max(P.st,0);const n=HL.length;step(DT);t+=DT;T+=DT;if(mode!=='play')mode='play';
  ring.push([R2(t),B.s,R2(B.t),Math.round(P.x),Math.round(B.x),Math.round(B.cahx||0),Math.round(P.y),P.blk?1:0,R2(P.bt),P.f,P.dash>0?1:0,Math.round(P.st),P.act||'',h.join(''),tp.join('')]);if(ring.length>108)ring.shift();
  if(HL.length>n&&HL[n].mv==='cahawk')res.push({ph,sd,hit:HL[n],tr:ring.filter((x,i)=>i%3===0||i>100)})}}
out.data.res=res;rec('probe',true);

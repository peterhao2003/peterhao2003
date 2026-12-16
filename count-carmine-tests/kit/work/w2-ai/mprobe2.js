/* probe: warlord leap hits on the grounded hero in real fights (Easy, phase 2): the last 1.2 s */
const res=[];
for(const sd of [1,2,3,4,5,6,7,8,9]){window.__rs=sd*7919+2*31+7;bs=sd*104729+2;const m=miniIsle(4,0);CURM=m;m.tm=1.2;m.ph=2;const hp=m.mh*.5-1;m.hp=hp;LOG=[];FT=0;const pol=mkGrounded();P.x=400;const ring=[];
 while(FT<90&&res.length<6){P.hp=P.mh;pol(m);const n=LOG.length;step(DT);FT+=DT;m.hp=Math.max(Math.min(m.hp,hp),hp*.98);
  const z=zones.filter(z=>!z.done&&!z.air).map(z=>Math.round(z.x)+'/'+z.r+'/'+R2(z.t)).join(' ');
  ring.push([R2(FT),m.s,m.last,Math.round(P.x),Math.round(G-P.y),Math.round(m.x),z,K.a?'a':K.d?'d':'',K.f?'f':'',K.c?'c':'',K.w?'w':'',P.dash>0?'D':'',R2(P.dcd),Math.round(P.st),eshots.map(a=>a.kind).join(',')]);if(ring.length>144)ring.shift();
  if(LOG.length>n&&!LOG[n].tch&&LOG[n].of==='leap')res.push({sd,hit:LOG[n],tr:ring.filter((x,i)=>i%4===0)})}}
out.data.res=res;rec('probe',true);

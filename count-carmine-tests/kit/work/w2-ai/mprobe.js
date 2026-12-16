/* probe: tall ground moves (leap, slam, pillars) forced against the grounded hero on Easy */
const res=[];const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*(m.ph>1?.82:1);m.tel=mv.tel;if(mv.pre)mv.pre(m)};
for(const [t,id,ph] of [['warlord','leap',2],['champion','leap',3],['champion','slam',1],['golem','pillars',1]])for(const [hx,bx] of [[300,420],[300,200],[100,250],[700,560],[400,520]]){
 window.__rs=hx+bx;const m=miniIsle(ISLE[t],0);CURM=m;m.ph=ph;if(t==='champion'&&ph>1){m.noG=1;m.guard=0}ground(hx);m.x=bx;m.f=P.x>m.x?1:-1;force(m,id);LOG=[];FT=0;const pol=mkGrounded();const tr=[];
 while(FT<3.5){pol(m);step(DT);FT+=DT;P.hp=P.mh;if(m.s==='idle')m.tm=99;const z=zones.find(z=>!z.done&&!z.air);if(Math.round(FT/DT)%6===0)tr.push([R2(FT),m.s,Math.round(P.x),Math.round(G-P.y),Math.round(m.x),z?Math.round(z.x):'',z?z.r:'',z?R2(z.t):'',K.a?'a':K.d?'d':'',K.f?'f':'',K.c?'c':'',P.dash>0?'D':''])}
 res.push({t,id,hx,bx,hits:LOG.filter(h=>!h.tch).map(h=>[h.mv,h.since,h.y]),tch:LOG.filter(h=>h.tch).length,tr:LOG.length?tr:[]})}
out.data.res=res;rec('probe',true);

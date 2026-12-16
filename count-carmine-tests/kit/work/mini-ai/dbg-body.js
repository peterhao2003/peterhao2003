const m=miniIsle(8,0);CURM=m;const p=PL.filter(p=>!p.dead)[0];ground(p.x+p.w/2);P.y=p.y;P.on=true;m.ph=2;m.x=450;m.f=-1;maSee(m,DT);
const mv=MV.maScythe;m.last='maScythe';m.mv=mv;m.s='wind';m.tm=mv.wt;m.tel=mv.tel;mv.pre(m);LOG=[];const tr=[];let ft=0;
while(ft<2.5){P.hp=P.mh;if(m.s==='idle')m.tm=99;step(DT);ft+=DT;const a=eshots.find(e=>e.kind==='maSweep');if(Math.round(ft*120)%6==0)tr.push([+ft.toFixed(2),a&&Math.round(a.x),a&&a.w>0?1:0,a&&a.sd,Math.round(P.x),Math.round(G-P.y),P.hurt>0?1:0,m.s])}
out.data.tr=tr;out.data.log=LOG;rec('dbg',true);

/* scripted heroes. Each is called before every step with the boss m; it presses and lets go of keys only (a,d move, w jump, c dash, f block, e light attack) */
const LEDGES=()=>PL.filter(p=>!p.dead);
/* the jumper: hops from ledge to ledge without a pause (left, middle, right, middle ...), double jumps on the way up, never blocks, dashes or attacks */
function mkJumper(){let ti=0,seq=[0,2,1,2];const st={};
 return function(m){const L=LEDGES();if(!L.length)return;const p=L[seq[ti%seq.length]%L.length]||L[0],cx=p.x+p.w/2;
  const onIt=P.on&&Math.abs(P.y-p.y)<3&&P.x>p.x&&P.x<p.x+p.w;
  if(onIt&&Math.abs(P.x-cx)<p.w*.35){ti++}
  const tx=cx;rel('a');rel('d');if(Math.abs(tx-P.x)>8)press(tx>P.x?'d':'a');
  if(P.on){tapK('w',.08)}
  else if(P.vy>-60&&P.y>p.y-30&&P.jc<P.maxj&&!HOLD.w){tapK('w',.08)}
  tickK()}}
/* the grounded hero: keeps his feet on the floor, parries (or blocks) blue attacks, dashes or walks out of red ones, hops only over a ground circle,
   a wave or a rolling stone that he cannot walk out of, and strikes with light attacks when the boss is open */
function mkGrounded(){const st={atk:0};
 return function(m){
  const ad=Math.abs(P.x-m.x),toB=m.x>P.x?1:-1,canDash=P.dash<=0&&P.dcd<=0&&P.st>=P.dcost;
  let mv=0,jump=false,dash=0,block=false,busy=false;
  const talls=eshots.filter(a=>a.kind==='maTall');
  /* red ground circles */
  for(const z of zones){if(z.done||z.air||z.bolt||z.tide)continue;const dz=Math.abs(P.x-z.x);
   if(z.r>=300){if(z.t<.14)jump=true;continue}
   if(dz>z.r+14)continue;
   if(m.mv===MV.brand&&m.s==='run'&&m.e<1.02)continue;          /* the brand still follows: step out once it holds still */
   const tall=talls.some(a=>a.z===z);
   let dir=P.x>=z.x?1:-1;if((dir>0&&P.x+z.r>WW-40)||(dir<0&&P.x-z.r<40))dir=-dir;
   const need=dir===(P.x>=z.x?1:-1)?z.r+16-dz:z.r+16+dz;
   const brand=m.mv===MV.brand;
   if(tall||brand||need<P.spd*(z.t-.05)){mv=dir;busy=true;if(z.t<.32&&canDash&&need>P.spd*(z.t-.03))dash=dir}
   else if(z.t<.12)jump=true}
  /* the columns of the newer punishers (hands: parry; tall columns are above) */
  for(const a of eshots){
   if(a.kind==='maHand'&&a.w>0&&Math.abs(P.x-a.x)<a.r+12&&a.w<.14)block=true;
   if(a.kind==='wave'&&Math.abs(a.x-P.x)<70&&(P.x-a.x)*a.vx>0)jump=true;
   if(a.kind==='rock'&&!(a.w>0)&&Math.abs(a.x-P.x)<60&&(P.x-a.x)*a.vx>0)jump=true;
   if(a.kind==='ray'&&!a.fi&&a.w<=.45){const cs=Math.cos(a.an),sn=Math.sin(a.an),dx=P.x-a.x,dy=P.y-26-a.y;if(Math.abs(dy*cs-dx*sn)<60){mv=dx*sn-dy*cs>0?1:-1;if(P.x<80)mv=1;if(P.x>WW-80)mv=-1;busy=true}}
   const blue={bolt:1,knife:1,axe:1,hook:1,skull:1,boulder:1,bone:1,arrow:1,maHook:1};
   if(blue[a.kind]){const d=Math.hypot(a.x-P.x,a.y-(P.y-26)),appr=(P.x-a.x)*(a.vx||0)+((P.y-26)-a.y)*(a.vy||0)>0;if(d<(a.kind==='skull'?110:80)&&(appr||a.kind==='skull'))block=true}}
  /* rain: go to the nearest spot no drop lands near (78) in the next 0.6 s; dash there if it is far */
  {const dr=eshots.filter(a=>a.kind==='drop'&&a.y<G&&(G-10-a.y)/460<.6);if(dr.length){const bad=x=>dr.some(a=>Math.abs(a.x-x)<78);
   if(bad(P.x)){let best=null;for(let d=20;d<=320&&best===null;d+=20)for(const s of [1,-1]){const x=P.x+s*d;if(x>40&&x<WW-40&&!bad(x)){best=x;break}}
    if(best!==null){mv=best>P.x?1:-1;busy=true;if(Math.abs(best-P.x)>70&&canDash)dash=mv}}}}
  /* never walk towards a red circle that is about to burst (the well drags from 1.6 times its size) */
  st.no=0;for(const z of zones){if(z.done||z.air||z.bolt||z.tide||z.r>=300)continue;const dz=Math.abs(P.x-z.x);if(dz<z.r*1.6+20&&dz>=z.r-4)st.no=z.x>P.x?1:-1}
  /* blue blows from the boss himself */
  if(m.s==='wind'&&m.tel==='w'&&m.tm<.13&&ad<m.reach+60)block=true;
  if(m.s==='run'&&(m.mv===MV.combo||m.mv===MV.maFlurry||m.mv===MV.maSky||m.mv===MV.vanish)&&ad<160)block=true;
  if(m.s==='run'&&m.mv===MV.vanish&&m.stg>=1)block=true;
  if(m.s==='run'&&!m.roll&&m.vx&&(m.x-P.x)*-m.vx>0&&(ad-44)/Math.abs(m.vx)<.16&&m.mv!==MV.whirl&&m.mv!==MV.leap&&m.mv!==MV.well&&m.mv!==MV.pillars&&m.mv!==MV.brand)block=true;
  if(m.s==='run'&&m.roll&&ad<120&&(m.x-P.x)*-m.vx>0)jump=true;
  /* the whirl: keep out of his circle */
  if(m.mv===MV.whirl&&(m.s==='wind'||m.s==='run')&&ad<WHR+70){mv=-toB;if(P.x<60||P.x>WW-60)mv=toB;busy=true}
  /* positioning and openings */
  const open=m.s==='rec'||m.s==='stagger'||(m.s==='idle'&&m.tm>.3),ripo=m.mv===MV.riposte&&m.s==='wind';
  if(!busy){const want=open&&!ripo?62:105;if(ad>want+12)mv=toB;else if(ad<want-18)mv=-toB;if(ad<44)mv=-toB}
  if(block){rel('e');if(!K.f)press('f')}else{rel('f');
   if(!busy&&open&&!ripo&&ad<88&&!P.act&&!jump){P.f=toB;st.atk^=1;if(st.atk)press('e');else rel('e')}else rel('e')}
  if(mv&&mv===st.no&&!busy)mv=0;
  rel('a');rel('d');if(mv&&!block)press(mv>0?'d':'a');
  if(jump&&P.on&&!block)tapK('w',.06);
  if(dash){P.f=dash;if(!K.c)press('c')}else rel('c');
  tickK()}}

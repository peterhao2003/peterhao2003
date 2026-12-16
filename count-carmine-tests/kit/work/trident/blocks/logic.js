/* ---------- the trident (weapon 6, since 1.5.0) ----------
   Q throws it: it flies straight through every foe on its line (TRD + 2 per Knife Mastery level each), turns at the end of its reach (TRR) or at the
   island's edge and flies back to the hand, striking each foe again on the way back for TRB of that. It can be thrown again TRQ s after a throw.
   While it is away E, R, G and Q only say so; walking, jumping, dashing and blocking still work. It always comes back: a new island puts it back in hand at once.
   G tapped, Tidal Aegis: a bubble for TRA s that blocks every attack (the red ones too: no damage, no stun, no grab, no share of health) and hurts foes
   that touch it (TRT every TRTI s) and pushes them out. G held, Tidal Burst: the bubble swells for up to TRH s, then bursts in one wave to both sides
   and upwards, TRBD to TRBD*2 damage within TRBR to TRBR+130.
   Its Air Smash sends a tide TRTD along the ground on the side you face, TRTW damage to every foe it meets, sweeping them back (mini bosses and the Count are only hurt).
   In water or heavy weather (wetP, heavyWx) every trident hit deals TRW more: swings, the throw, the bubble, the burst and the tide */
const TRQ=4,TRD=14,TRR=380,TRV=720,TRB=.65,TRA=2,TRAR=58,TRT=5,TRTI=.3,TRH=1.2,TRBD=24,TRBR=110,TRTD=360,TRTV=640,TRTW=14,TRW=.25;
let trS=0,trTw=0;   /* trS: a trident move other than a swing is striking; trTw: how far the trident's head is turned in a thrust (drawing only) */
const trWet=()=>!!(wetP()||heavyWx());
function trMul(k){return(trS||(P.w===6&&(k==='L'||k==='H')&&!(P.dash>0)))&&trWet()?1+TRW:1}
function trHit(o,d,k){trS=1;try{return hurtFoe(o,d,k)}finally{trS=0}}
const trGone=()=>!!(P&&(P.trO||P.trW>0));
const trR=()=>TRAR*(1+1.1*(P.trSw||0));
/* the bubble stops a hit; it flashes and says so at most every 0.25 s */
function trWard(){
 if(!P||!(P.trA>0)||P.hurt>0||cut||mode!=='play'||(B&&B.s==='dying'))return false;
 if(!(P.trBk>0)){P.trBk=.25;P.trFl=.25;sfx('tri_aegis_block',{x:P.x});ring(P.x,P.y-30,trR()+14,'#bff8ee');spark(P.x+P.f*trR()*.7,P.y-30,'#e8fffb',8);pops.push({x:P.x,y:P.y-92,t:'Blocked',l:.7,c:'#8ff0dc'})}
 return true}
/* a foe swept along for l seconds at v (the bubble, the burst, the tide, the undertow): never a mini boss, the Count or a totem */
function trPush(o,v,l){if(!o||o===B||o.mini||o.t==='totem'||o.dead||o.s==='down')return;const L=P.trCar||(P.trCar=[]),c=L.find(q=>q.o===o);if(c){c.v=v;c.l=l}else L.push({o,v,l})}
function trKeys(){trSync();
 if(trGone()){if(D.e>0||D.r>0||D.g>0||D.q>0){tap('e');tap('r');tap('g');tap('q');if(!(P.trPop>0)){P.trPop=.5;pops.push({x:P.x,y:P.y-66,t:'The trident is still flying',l:1.2,c:'#8ff0dc'})}}return}
 if(D.q>0){tap('q');if(!(P.trQ>0)){P.trW=.1;P.trQ=TRQ}}}   /* a short wind-up, then it flies */
function trLoose(){
 const an=aimAng(),x=P.x+P.f*20,y=P.y-34;
 P.trO={x,y,vx:P.f*Math.cos(an)*TRV,vy:Math.sin(an)*TRV,sp:TRV,tr:0,t:0,ret:0,hit:[],rh:[],d:TRD+2*P.sk.kni,hx:[]};P.trF=.24;
 sfx('tri_throw',{x});spark(x,y,'#bff8ee',8);if(fx.length<650)for(let i=0;i<6;i++)fx.push({x,y,vx:P.f*(120+rnd()*200),vy:-60-rnd()*120,l:.4+rnd()*.3,c:'#8ff0dc',s:2+rnd()*2,rd:1})}
function trCatch(q){P.trO=null;if(q)return;sfx('tri_catch',{x:P.x});spark(P.x+P.f*8,P.y-34,'#8ff0dc',10);rings.push({x:P.x+P.f*8,y:P.y-34,l:.2,m:.2,R:26,c:'#bff8ee'})}
const trNear=(q,x,y)=>!(q.t==='wraith'&&q.phz)&&Math.abs(q.x-x)<20+10*((q.sc||1)-1)&&Math.abs(cy(q)-y)<30*(q.sc||1);
function trPierce(q,o){sfx('tri_pierce',{x:q.x});spark(q.x,cy(q),'#e8fffb',6);if(fx.length<650)for(let i=0;i<6;i++)fx.push({x:q.x,y:cy(q),vx:sgn(o.ret?P.x-o.x:o.vx)*(80+rnd()*220),vy:-40-rnd()*160,l:.35+rnd()*.3,c:rnd()<.4?'#e8fffb':'#4fe0c8',s:2+rnd()*2.5,rd:1})}
/* the tide of the Air Smash runs TRTD along the ground on the side you face. On a ledge it runs to the ledge's end, spills over,
   falls to the ground (or the ledge) below and runs on for what is left of its TRTD there */
const trFloor=(x,y)=>{let f=G;for(const q of PL)if(!q.dead&&q.y>=y-2&&q.y<f&&x>q.x-8&&x<q.x+q.w+8)f=q.y;return f};
function trEnd(x,y,d,xe){if(y<G-1){const p=PL.find(q=>!q.dead&&Math.abs(q.y-y)<3&&x>q.x-8&&x<q.x+q.w+8);if(p)return d>0?Math.min(xe,p.x+p.w+6):Math.max(xe,p.x-6)}return xe}
function trTide(x,y){trSync();
 const d=P.f,xe=clamp(x+d*TRTD,Math.max(10,GX0+10),WW-10);
 (P.trTd||(P.trTd=[])).push({x:x+d*20,x0:x,x1:trEnd(x,y,d,xe),xe,y,d,hit:[],f:0,vy:0,fall:0,sh:[]});sfx('tri_tide',{x});
 if(fx.length<620)for(let i=0;i<14;i++)fx.push({x:x+d*(10+rnd()*40),y:y-4,vx:d*(80+rnd()*260),vy:-120-rnd()*260,l:.5+rnd()*.4,c:rnd()<.4?'#e8fffb':'#4fe0c8',s:2.5+rnd()*3,rd:1})}
function trTideStep(t,dt){
 if(t.f>0){t.f-=dt;return t.f>0}   /* a spent wave sinks away */
 if(t.fall){/* spilling over a ledge's end */
  t.x+=t.d*TRTV*.45*dt;t.vy+=2400*dt;t.y+=t.vy*dt;const fl=trFloor(t.x,t.y-t.vy*dt);
  if(t.y>=fl){t.y=fl;t.fall=0;t.x0=t.x;t.x1=trEnd(t.x,t.y,t.d,t.xe);shake=Math.max(shake,5);
   if(fx.length<630)for(let i=0;i<10;i++)fx.push({x:t.x+(rnd()-.5)*30,y:t.y-3,vx:(rnd()-.5)*240+t.d*80,vy:-100-rnd()*220,l:.4+rnd()*.3,c:rnd()<.4?'#e8fffb':'#4fe0c8',s:2+rnd()*2.5,rd:1})}
  return true}
 t.x+=t.d*TRTV*dt;
 if((t.x-t.x1)*t.d>=0){t.x=t.x1;t.sh.push([t.x0,t.x,t.y]);if(t.y<G-1&&Math.abs(t.xe-t.x)>16){t.fall=1;t.vy=-120}else t.f=.35}
 for(const o of foes())if(!t.hit.includes(o)&&Math.abs(o.x-t.x)<30+((o.sc||1)>1?14*(o.sc-1):0)&&Math.abs(fy(o)-t.y)<70){t.hit.push(o);if(trHit(o,TRTW,'Q')){stun(o,.5);trPush(o,t.d*TRTV,.16)}}
 if(rnd()<dt*45&&fx.length<650)fx.push({x:t.x,y:t.y-30-rnd()*12,vx:t.d*(60+rnd()*140),vy:-80-rnd()*140,l:.35+rnd()*.3,c:rnd()<.5?'#e8fffb':'#8ff0dc',s:2+rnd()*2.5,rd:1});
 return true}
/* Tidal Burst: c = how far the bubble swelled, 0 to 1 */
function trBurst(c){
 const R=TRBR+130*c,d=TRBD*(1+c),x=P.x,y=P.y-30;
 P.trA=0;P.trSw=0;P.trBu={x,y:P.y,R,l:.55,m:.55};P.hurt=Math.max(P.hurt,.3);
 shake=Math.max(shake,12+10*c);hst=Math.max(hst,.06);flash=Math.max(flash,.12+.1*c);sfx('tri_aegis_burst',{x,v:.75+.25*c});
 ring(x,y,R,'#4fe0c8');ring(x,y,R*.62,'#e8fffb');if(P.on)blast(x,R*.5,'#4fe0c8',P.y,1);
 if(fx.length<600)for(let i=0;i<26;i++){const a=PI+rnd()*PI,v=200+rnd()*R*2.2;fx.push({x:x+Math.cos(a)*20,y:y+Math.sin(a)*20,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.5+rnd()*.4,c:rnd()<.35?'#e8fffb':'#4fe0c8',s:2.5+rnd()*3,rd:1})}
 for(const o of foes()){const dx=o.x-x,dy=cy(o)-y,ex=(o.sc||1)>1?14*o.sc:0;
  if(Math.abs(dx)<R+ex&&dy<R*.45+20&&-dy<R*.9&&trHit(o,d,'Q')){stun(o,.6);trPush(o,(dx===0?P.f:sgn(dx))*720,.16)}}}
/* G: the bubble forms as the trident is raised; G held past that, the bubble swells until G is let go */
function trSkill(dt){trSync();
 if(!P.hk){if(!P.did&&P.e>=.12){P.did=1;P.trA=TRA;sfx('tri_aegis_up',{x:P.x});ring(P.x,P.y-30,TRAR+20,'#8ff0dc');ring(P.x,P.y-30,TRAR*.6,'#e8fffb');spark(P.x,P.y-30,'#bff8ee',16)}
  if(!P.on&&P.e<.3)P.vy=Math.min(P.vy,120);
  if(P.e>=.3)skEnd(.3)}
 else{P.ht+=dt;const c=Math.min(1,P.ht/TRH);P.trSw=c;P.hf=1-c;P.trA=Math.max(P.trA,.3);if(!P.on)P.vy=Math.min(P.vy,60);
  if(!K.g||P.ht>=TRH){trBurst(c);heldEnd()}}}
/* the bubble's touch: every foe inside it is hurt once every TRTI s and pushed out */
function trAegis(){
 const R=trR(),x=P.x,y=P.y-30;
 for(const o of foes()){const b=touchBox(o),dx=o.x-x,ex=Math.max(0,Math.abs(dx)-b.x),ey=y<b.y0?b.y0-y:y>b.y1?y-b.y1:0;
  if(Math.hypot(ex,ey)>R)continue;
  trPush(o,(dx===0?P.f:sgn(dx))*420,.1);
  if((o.trB||0)>P.trAt)continue;o.trB=P.trAt+TRTI;
  if(trHit(o,TRT,'X')){sfx('tri_aegis_hit',{x:o.x});spark(o.x-sgn(dx)*10,cy(o),'#bff8ee',6)}}}
/* the trident's swings: each move has its own reach; the twirl sweeps both sides, the fork reaches up, the plunge pins */
function trStrike(k){
 const vs=(P.air?SWGA[6]:SWG[6])[k],v=vs[(P.shc&&k==='L'&&P.sv>2?2:P.sv)%vs.length],t=v.t,a=WP[6][k],hy=P.y-26,col=k==='L'?WP[6].lc:WP[6].hc;
 let d=a.d;const r=a.r*(1+.15*bm('reach'));if(t==='fork')d*=1.3;else if(t==='twirl')d*=.85;
 sfx(t==='twirl'?'tri_twirl':t==='fork'?'tri_fork':k==='H'?'tri_heavy':'tri_thrust',{x:P.x});
 foes().forEach(o=>{const dd=(o.x-P.x)*P.f,big=(o.sc||1)>1,ex=big?12*(o.sc-1):0,ey=big?20:0,dy=cy(o)-hy;
  const hit=t==='twirl'?Math.abs(dd)<r*.75+ex&&Math.abs(dy)<(P.air?85:60)+ey
   :t==='fork'?dd>-15&&dd<r*.85+20+ex&&dy<55+ey&&-dy<125+ey
   :t==='pin'&&v.air?Math.abs(dd)<r*.6+ex&&dy>-40-ey&&dy<140+ey
   :dd>-15&&dd<r+20+ex&&dy<(P.air?90:55)+ey&&-dy<55+ey;
  if(!hit||!hurtFoe(o,d,k))return;
  if(t==='pin'){stun(o,1.2);if(o.s==='stagger')pops.push({x:o.x,y:cy(o)-44,t:'Pinned!',l:.8,c:'#8ff0dc'})}
  else if(t==='surge'){stun(o,.45);trPush(o,P.f*620,.15)}
  else if(t==='twirl')trPush(o,(o.x<P.x?-1:1)*300,.08);
  else if(t==='fork')stun(o,.35)});
 /* water flies off the tines */
 if(fx.length<650){const n=k==='H'?10:5;for(let i=0;i<n;i++){const sd=t==='twirl'?(i%2?1:-1):P.f;fx.push({x:P.x+sd*(30+rnd()*r*.6),y:P.y-30+(rnd()-.5)*44-(t==='fork'?30:0),vx:sd*(100+rnd()*200),vy:-60-rnd()*160,l:.3+rnd()*.3,c:rnd()<.4?'#e8fffb':col,s:2+rnd()*2.5,rd:1})}}
 if(t==='pin'&&P.on){const x=clamp(P.x+P.f*74,10,WW-10);shake=Math.max(shake,11);hst=Math.max(hst,.05);ring(x,P.y-4,80,'#4fe0c8');ring(x,P.y-4,46,'#e8fffb');debris(x,P.y,th.dirt[0],10);cracks.push({x,y:P.y,l:2.5});
  if(fx.length<650)for(let i=0;i<12;i++)fx.push({x:x+(rnd()-.5)*30,y:P.y-4,vx:(rnd()-.5)*260,vy:-160-rnd()*260,l:.45+rnd()*.35,c:rnd()<.4?'#e8fffb':'#4fe0c8',s:2.5+rnd()*3,rd:1})}
 if(t==='surge'){shake=Math.max(shake,9);ring(P.x+P.f*60,P.y-30,70,'#4fe0c8')}}
/* everything the trident has under way stops, and it is back in hand: on a new island, and when the hero walks off to the next one */
/* a new island (gs is new) puts everything back first: checked before any trident move starts, so a move begun on an island's first tick is kept */
const trSync=()=>{if(P.trGs!==gs)trHome()};
function trHome(){P.trGs=gs;P.trCar=[];P.trTd=[];P.trBu=null;P.trA=0;P.trSw=0;P.trW=0;if(P.trO)trCatch(1)}
/* every tick: the throw's wind-up and flight, the bubble, the swept foes, the tides */
function trStep(dt){
 trSync();
 for(const k of ['trQ','trBk','trFl','trF','trPop'])if(P[k]>0)P[k]-=dt;
 if(P.trBu&&(P.trBu.l-=dt)<=0)P.trBu=null;
 if(P.trA>0){P.trAt=(P.trAt||0)+dt;trAegis();if(!(P.sk0==='aegis'&&P.hk)&&(P.trA-=dt)<=0){P.trA=0;ring(P.x,P.y-30,TRAR,'#8ff0dc');spark(P.x,P.y-30,'#bff8ee',10)}}
 if(P.trW>0&&(P.trW-=dt)<=0){P.trW=0;trLoose()}
 const o=P.trO;
 if(o){o.t+=dt;
  if(o.t>4)trCatch(1);   /* failsafe: it never stays away */
  else if(!o.ret){o.x+=o.vx*dt;o.y+=o.vy*dt;o.tr+=o.sp*dt;
   for(const q of foes())if(!o.hit.includes(q)&&trNear(q,o.x,o.y)){o.hit.push(q);if(trHit(q,o.d,'K'))trPierce(q,o)}
   if(o.tr>=TRR||o.x<Math.max(12,GX0+12)||o.x>WW-12||o.y>G-4||o.y<(CUR.tall?-1400:-30)){o.ret=1;sfx('tri_return',{x:o.x});rings.push({x:o.x,y:o.y,l:.22,m:.22,R:30,c:'#8ff0dc'});spark(o.x,o.y,'#e8fffb',6)}}
  else{const dx=P.x-o.x,dy=(P.y-34)-o.y,d=Math.hypot(dx,dy)||1,s=Math.min(d,o.sp*1.2*dt);o.x+=dx/d*s;o.y+=dy/d*s;
   for(const q of foes())if(!o.rh.includes(q)&&trNear(q,o.x,o.y)){o.rh.push(q);if(trHit(q,o.d*TRB,'K'))trPierce(q,o)}
   if(Math.hypot(P.x-o.x,P.y-34-o.y)<30)trCatch()}
  if(P.trO)for(let i=tk60(o,dt);i>0;i--){o.hx.push(o.x,o.y);if(o.hx.length>16)o.hx.splice(0,2)}}
 if(P.trCar&&P.trCar.length)P.trCar=P.trCar.filter(c=>{const q=c.o;if(q.dead||q.s==='down'||!enemies.includes(q))return false;q.x=clamp(q.x+c.v*dt,20,WW-20);return(c.l-=dt)>0});
 if(P.trTd&&P.trTd.length)P.trTd=P.trTd.filter(t=>trTideStep(t,dt))}
/* the HUD's weapon bar: a mark by the trident while the tide bonus is on */
function trHudW(cw,x0){const i=cw.indexOf(6);if(i<0||!trWet())return;const x=x0+i*38+17,t='Tide +'+Math.round(TRW*100)+'%';
 g.font='bold 8px '+FB;g.textAlign='center';g.lineWidth=2.5;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(t,x,H-42);g.fillStyle=P.w===6?'#8ff0dc':'#5fa89c';g.fillText(t,x,H-42);g.textAlign='left'}

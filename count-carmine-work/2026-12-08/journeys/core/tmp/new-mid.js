function startJourney(){
 const def=NEXT||routeOpts(wv)[0],k=jKind(def),boss=def.goal==='boss';jLast=k;
 th=boss?TTH:(TH[def.th]||TH.meadow);if(th.castle)th=TTH;   /* the castle's hall look is not used outside: night and the blood moon */
 const J={k,use:JNY[k]?k:'walk',t:0,dur:6,th,def,boss,label:boss?"Count Carmine's castle":(wv+1>NS+1?'Endless isle '+(wv-NS):'Isle '+(wv+1)+' of '+(NS+1)),name:def.name||'',
  segs:[],gy:()=>G,x0:0,x1:W,y0:0,y1:H,cx:0,cy:0,parts:[],seed:(wv*7919+101)|0,S,cv:{},si:-1,seg:null,u:0};
 J.sc=JNY[J.use];
 cut={kind:'journey',j:J,jp:null};
 P.act='';P.sk0='';P.hk=0;P.blk=0;P.dash=0;P.stun=0;P.hurt=0;P.dk=0;P.flip=0;P.lock=null;P.shOut=null;P.wsw=0;P.lt=0;P.jt=9;P.vy=0;
 /* the scene's setup: init, then a dry run of its script (this uses its ground line and custom paths) and the first pose */
 const prep=()=>{J.sc.init(J);
  if(![J.x0,J.x1,J.y0,J.y1].every(isFinite))throw new Error('journey '+J.use+': x0, x1, y0, y1 must be numbers');
  let t=0,px=J.x0+40,py=J.gy(J.x0+40);P.x=px;P.y=py;const L=J.segs;
  for(let i=0;i<L.length;i++){const s=L[i];s.d=Math.max(.001,+s.d||0);s.t0=t;t+=s.d;s.pv=i?L[i-1]:null;   /* look and wait stand where the segment before them ended, unless they give x,y */
   if((s.k==='look'||s.k==='wait')&&s.x===undefined){s.x=px;if(s.y===undefined)s.y=py}
   const e=jSeg(J,s,1);if(e){px=e.x;py=e.y}}
  jSheathPlan(L);
  J.st=t;J.dur=clamp(+J.dur||t||6,1,12);J.S=S;J.t=0;J.si=-1;jHero(J,0);jOk()};
 try{prep()}catch(e){jErr(e);J.use='walk';J.sc=JNY.walk;J.parts=[];J.cv={};J.segs=[];J.gy=()=>G;cut.jp=null;prep()}   /* a scene that fails to set up falls back to the plain walk */
 WW=Math.max(W,J.x1-Math.min(0,J.x0)+400);BGC=null;initAmb();fade=1;
 J.cx=clamp(P.x-W*.38,J.x0,Math.max(J.x0,J.x1-W));J.cy=clamp(Math.min(0,P.y-300),J.y0,Math.max(J.y0,J.y1-H));cam=camP=J.cx}
function jOk(){if(!(isFinite(P.x)&&isFinite(P.y)))throw new Error('journey: the hero position is not a number')}
function jErr(e){try{(window.__jerr=window.__jerr||[]).push(String(e&&e.stack||e));console.error(e)}catch(_){}}
function jEnd(){cut=null;P.ln=0;P.lt=0;P.vy=0;setupStage(wv,NEXT||undefined)}
function upJourney(dt){
 const J=cut.j,g0=g;
 try{
  J.t+=dt;P.wsw=Math.max(0,P.wsw-dt);P.lt=Math.max(0,P.lt-dt);P.jt+=dt;
  jHero(J,dt);jOk();
  if(J.sc.step)J.sc.step(J,dt);
  const ps=J.parts;for(let i=ps.length-1;i>=0;i--){const p=ps[i];p.l-=dt;if(p.l<=0){ps.splice(i,1);continue}p.vy+=(p.gy||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
  if(ps.length>400)ps.splice(0,ps.length-400);
  const tx=clamp(P.x-W*.38,J.x0,Math.max(J.x0,J.x1-W)),ty=clamp(Math.min(0,P.y-300),J.y0,Math.max(J.y0,J.y1-H)),q=Math.min(1,dt*4);J.cx+=(tx-J.cx)*q;J.cy+=(ty-J.cy)*q;
 }catch(e){jErr(e);g=g0;jEnd();return}
 if(J.t>=J.dur||tap('enter'))jEnd()}
/* the hero's place and pose from the segment list (the only thing that moves P during a journey) */
function jSegAt(J){const s=J.segs;let i=0;while(i<s.length-1&&J.t>=s[i].t0+s[i].d)i++;return i}
function jHero(J,dt){
 const was=!!(cut.jp&&cut.jp.stow!==false);
 if(!J.segs.length){P.mv=false;P.on=true;cut.jp=null;return}
 const i=jSegAt(J),s=J.segs[i],u=clamp((J.t-s.t0)/Math.max(.001,s.d),0,1);
 if(i!==J.si){const o=J.segs[J.si];if(o&&o.k==='hop'&&s.k!=='hop'){P.lt=.12;jDust(J,P.x,P.y,7)}if(s.k==='hop'){P.jt=0;jDust(J,P.x,P.y,4)}J.si=i}
 J.seg=s;J.u=u;
 const r=jSeg(J,s,u)||{x:P.x,y:P.y,on:true};
 P.x=r.x;P.y=r.y;P.on=r.on!==false;P.vy=r.vy||0;P.mv=!!r.mv&&P.on;P.f=r.f||1;cut.jp=r.jp||null;
 if(P.mv)P.wt+=dt*Math.abs(r.v||0)*.05;
 if(!P.on&&s.k!=='hop'){P.jt=9;P.vy=0}   /* hanging on a wall: no jump stretch, no head bob */
 const jp=cut.jp;if(jp&&jp.lean!==undefined)P.ln=jp.lean;
 if(was&&!(jp&&jp.stow!==false))P.wsw=.3}   /* the weapon comes back out of its sheath */
function jSeg(J,s,u){
 const k=s.k;
 if(k==='walk'){const x=lerp(s.x0,s.x1,u),v=(s.x1-s.x0)/Math.max(.001,s.d),mv=Math.abs(v)>1;
  return{x,y:J.gy(x),on:true,mv,v,f:v<0?-1:1,jp:jCarry(J,s,x,u,mv)}}
 if(k==='hop'){const y0=s.y0===undefined?J.gy(s.x0):s.y0,y1=s.y1===undefined?J.gy(s.x1):s.y1,h=s.h===undefined?40:s.h,d=Math.max(.001,s.d),x=lerp(s.x0,s.x1,u);
  return{x,y:lerp(y0,y1,u)-4*h*u*(1-u),on:u>=1,vy:((y1-y0)-4*h*(1-2*u))/d,f:s.x1<s.x0?-1:1,jp:jCarry(J,s,x,u,false)}}
 if(k==='climb')return jClimb(s,u);
 if(k==='mantle')return jMantle(s,u);
 if(k==='look'){const x=s.x===undefined?P.x:s.x;return{x,y:s.y===undefined?J.gy(x):s.y,on:true,f:1,jp:jLook(u,s.d)}}
 if(k==='wait'){const x=s.x===undefined?P.x:s.x;return{x,y:s.y===undefined?J.gy(x):s.y,on:true,f:s.f||1,jp:jCarry(J,s,x,u,false)}}
 if(k==='custom'){const p=s.path?s.path(u,J):null,r=p?{x:p.x,y:p.y,on:p.on!==false,vy:p.vy,mv:p.mv,v:p.v,f:p.f}:{x:P.x,y:P.y,on:true};r.jp=s.pose?jFit(s.pose(u,J)):null;return r}
 return null}
/* poses: hands in the hero's own frame (feet at 0,0, facing +x, y up is negative); the engine adds the body's bob to hand y on the ground.
   jFit keeps every hand within the arm's reach (16.4 from its shoulder: front 2.9,-38.6, back -3.9,-38.9), so no pose can draw a stretched arm */
function jFit(jp){
 if(!jp||typeof jp!=='object')return null;
 const f=(h,sx,sy)=>{const dx=h[0]-sx,dy=h[1]-sy,d=Math.hypot(dx,dy);return d>16.4?[sx+dx*16.4/d,sy+dy*16.4/d]:h};
 if(jp.fh)jp.fh=f(jp.fh,2.9,-38.6);if(jp.bh)jp.bh=f(jp.bh,-3.9,-38.9);return jp}
const jL2=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
/* walking with the weapon away: the front hand swings against the stride (the back arm swings as usual) */
function jSwing(mv){if(!mv)return[4,-25.2];const a=.75*Math.sin(P.wt);return[2.9-13.2*Math.sin(a),-38.6+13.2*Math.cos(a)]}
/* what the hands do on a walk, hop or wait: 'bal' arms out, 'stow' weapon away; before a wall the hero sheathes the weapon on the way (from 130 px out,
   put away by 60 px, the hand back at the side by 20 px); before a look or a balance walk, in the last half second */
function jCarry(J,s,x,u,mv){
 if(s.pose==='bal')return jBal(J);
 if(s.pose==='stow')return jFit({fh:jSwing(mv),stow:true});
 let q=0,r=0;
 if(s.shw!==undefined&&s.shw-x>-20){const d=s.shw-x;q=clamp((130-d)/70,0,1);r=clamp((60-d)/40,0,1)}
 else if(s.sht){const tl=(1-u)*s.d;q=clamp((.5-tl)/.3,0,1);r=clamp((.2-tl)/.2,0,1)}
 if(q<=0)return null;
 if(q<1)return{stow:false,dw:q};   /* the game's own draw animation, played backwards */
 const w=STOW[P.w]||STOW[0];return jFit({fh:jL2([w.x,w.y],jSwing(mv),ease(r)),stow:true})}
/* which walks, hops and waits sheathe the weapon: those leading (through more plain walks and hops) to a climb or mantle, and those just before a stowed pose */
function jSheathPlan(L){
 const stw=n=>!!n&&(n.k==='look'||n.k==='climb'||n.k==='mantle'||n.pose==='bal'||n.pose==='stow');
 for(let i=0;i<L.length;i++){const s=L[i];delete s.shw;delete s.sht;if(!(s.k==='walk'||s.k==='hop'||s.k==='wait')||s.pose==='bal'||s.pose==='stow')continue;
  if(s.k!=='wait')for(let j=i+1;j<L.length;j++){const n=L[j];if(n.k==='climb'||n.k==='mantle'){s.shw=n.x+10;break}if(!((n.k==='walk'||n.k==='hop')&&!n.pose))break}
  if(s.shw===undefined&&stw(L[i+1]))s.sht=1}}
function jBal(J){const t=J.t;return jFit({fh:[13.5+1.5*Math.sin(t*3.1),-41.5+3*Math.sin(t*2.3)],bh:[-12.5+1.2*Math.sin(t*2.7),-42-3*Math.sin(t*2.3)],lean:.04*Math.sin(t*2.3),stow:true})}
function jLook(u,d){const r=clamp(u*d/.35,0,1)*clamp((1-u)*d/.3,0,1),e=ease(r);   /* the hand rises to the brow, and comes down at the end */
 return jFit({fh:[lerp(7.5,8.2,e),lerp(-27,-51.2,e)],bh:[lerp(-5.5,-7.2,e),lerp(-26,-24.5,e)],lean:-.04*e,stow:true})}
const JLEG={up:[-.95,1.45],str:[.12,.1]};   /* climbing legs: knee drawn up against the wall, pushing straight */
const jLg=(a,b,e)=>[lerp(a[0],b[0],e),lerp(a[1],b[1],e)];
/* climbing: the hands take turns. The gripping hand stays put on the rock while the body rises about 13 px past it; the other reaches up in an arc
   to the next hold (the front hand as high as the arm allows, the back hand at brow height, in front of the face). One leg pushes straight while the other
   draws its knee up. Before a mantle no hold goes above the lip */
function jClimb(s,u){
 const R=Math.max(1,s.y0-s.y1),n=Math.max(1,Math.round(R/13)),r=R/n,q=u*n,i=Math.min(n-1,Math.floor(q)),h=q-i,e=ease(h),y=s.y0-r*(i+e),fr=i%2===0;
 const hh=ease(clamp((h-.12)/.7,0,1)),arc=3.5*Math.sin(PI*hh),top=fr?[10.3,-53]:[9.4,-48.6],nx=fr?[9.4,-48.6]:[10.3,-53];
 const cap=s.lip===undefined?-1e9:s.lip-1.5-y,cp=p=>[p[0],Math.max(p[1],cap)];
 const g1=cp([top[0],top[1]+r*e]),g2=cp([nx[0]-arc,lerp(nx[1]+r+r*e,nx[1],hh)-2*Math.sin(PI*hh)]),up=jLg(JLEG.up,JLEG.str,e),dn=jLg(JLEG.str,JLEG.up,e);
 const lg=fr?[up[0],up[1],dn[0],dn[1]]:[dn[0],dn[1],up[0],up[1]];
 return{x:s.x,y,on:false,f:1,jp:jFit({fh:fr?g1:g2,bh:fr?g2:g1,lg,lean:0,stow:true,wall:1})}}
/* mantling, keyframes [u, feet x from s.x, feet y below the lip, lean, legs]: hang, pull the chest up to the lip, press up on straight arms (hips at the lip),
   hips up, the front foot goes onto the top, stand up and step forward to x+18. The hands hold the lip, shuffle forward onto the top and press, then push
   off on the front knee and thigh as the hero stands. Every pose keeps the hands within reach and the body out of the rock */
const JMK=[[0,0,50,0,[.18,.35,.3,.5]],[.34,-1,26,.12,[-.95,1.5,.15,.35]],[.52,-3,19,.5,[.3,.3,.45,.5]],[.64,-3,8,.55,[-1.2,2.2,.4,.5]],[.77,4,0,.4,[-1.6,2.3,.35,.7]],[.89,11,-.5,.18,[-.5,.8,.15,.3]],[1,18,0,0,[0,0,0,0]]];
function jMantle(s,u){
 const X=s.x,T1=s.y1,lip=T1-1.5;let j=0;while(j<JMK.length-2&&u>JMK[j+1][0])j++;const a=JMK[j],b=JMK[j+1],e=ease(clamp((u-a[0])/(b[0]-a[0]),0,1));
 const x=X+lerp(a[1],b[1],e),y=lerp(j?T1+a[2]:s.y0,T1+b[2],e),ln=lerp(a[3],b[3],e),lg=a[4].map((v,k)=>lerp(v,b[4][k],e));
 const c=Math.cos(ln),sn=Math.sin(ln),loc=(wx,wy)=>{const dx=wx-x,dy=wy-y;return[dx*c+dy*sn,-dx*sn+dy*c]};
 let fh,bh;
 if(u<=.53){let fw=[X+12,lip],bw=jL2([X+9.4,T1+1.4],[X+9,lip],ease(clamp(u/.2,0,1)));   /* the back hand comes up from its last hold onto the lip */
  if(u>.34){const q=(u-.34)/.1,qf=ease(clamp(q/.75,0,1)),qb=ease(clamp((q-.25)/.75,0,1));fw=[lerp(X+12,X+17,qf),lip-3*Math.sin(PI*qf)];bw=[lerp(X+9,X+13,qb),lip-3*Math.sin(PI*qb)]}
  fh=loc(fw[0],fw[1]);bh=loc(bw[0],bw[1])}
 else if(u<=.62){const q=ease((u-.53)/.09);fh=jL2(loc(X+17,lip),[10.5,-27.5],q);bh=jL2(loc(X+13,lip),[7,-28],q)}
 else if(u<=.86){const q=ease((u-.62)/.24);fh=jL2([10.5,-27.5],[8,-24],q);bh=jL2([7,-28],[4,-25],q)}
 else{const q=ease((u-.86)/.14);fh=jL2([8,-24],[7,-26],q);bh=jL2([4,-25],[-5.5,-26],q)}
 const jp={fh,bh,lg,lean:ln,stow:true,wall:u<.15?1:0},pv=s.pv;
 if(pv&&pv.k==='climb'&&u<.18){   /* blend out of the climb's last pose: its hands stay where they gripped */
  const cl=jClimb(pv,1),cj=cl.jp,q=ease(u/.18),w=p=>loc(cl.x+p[0],cl.y+p[1]);
  jp.fh=jL2(w(cj.fh),fh,q);jp.bh=jL2(w(cj.bh),bh,q);jp.lg=cj.lg.map((v,k)=>lerp(v,lg[k],q));jp.lean=lerp(cj.lean,ln,q)}
 return{x,y,on:u>=1,f:1,jp:jFit(jp)}}

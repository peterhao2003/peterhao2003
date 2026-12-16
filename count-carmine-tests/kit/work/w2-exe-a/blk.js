/* ===== executions of the Warlord and the Golem (EXE.warlord, EXE.golem), with their helpers (xa). During these scenes the boss is hidden from drawE
   (o.inv=1) and drawn by xaBoss: the same sprite, but the wind-up glyph is never drawn, the red outline and ground cracks only on the one big
   wind-up (tel), and the swing direction can be forced (dn). The end picture under the "Defeated" panel may carry drawings of its own:
   ko.xaKD() behind the hero and ko.xaKF() in front. drawP is wrapped for that (no edit to drawWorld): the wrapper acts only under the panel
   (mode 'lose', no scene pose) when the pose left lying carries them. P.scKO lives on P, which init() makes anew, so they clear themselves ===== */
function xaKO(fn){if(!fn)return;g.save();try{fn()}catch(e){scErr=String(e&&e.stack||e)}g.restore()}
const xaDP=drawP;
drawP=function(){const q=!PZ&&mode==='lose'&&P.scKO;if(!q||!(q.xaKD||q.xaKF))return xaDP();xaKO(q.xaKD);xaDP();xaKO(q.xaKF)};
/* the floor of the scene: the lower of the boss's and the hero's (a hero who died in the air or on a platform drops to it at their own x) */
const xaFloor=o=>Math.max(scFloor(o.x,o.y-2),P.on?P.y:scFloor(P.x,P.y));
/* the hero kneeling, u 0..1 from standing (the KNEEL pose of the storyboards) */
const xaKneel=(u,f,o2)=>Object.assign({f,ang:lerp(-.3,1.35,u),lean:.28*u,limp:.25*u,legs:[-1.15*u,1.55*u,.45*u,2.1*u]},o2);
/* red drops; on the red themes 4 white sparks too, so the blow still reads */
function xaBlood(c,x,y,n,vx){scBlood(c,x,y,n,vx);if(CUR.th==='volcano'||CUR.th==='crimson')spark(x,y,'#ffffff',4)}
/* dust puffs on the floor */
function xaDust(c,x,y,n,sp){for(let i=0;i<n;i++)scPart(c,{k:'dust',x:x+(rnd()-.5)*sp,y:y-5,vx:(rnd()-.5)*110,vy:-15-rnd()*25,s:9+rnd()*7,c:'#b8ae9c',l:.8+rnd()*.3})}
/* the boss as drawE draws him, without the glyph. k: tel 1 = outline, halo and ground marks of his wind-up; dn 1/0 = a downward/rising swing;
   sq = squash (1 none); gl = an extra glow r at his core (the golem); tr = afterimages [x,x] of a dash */
function xaBoss(o,k){
 const sc=o.sc||1,ga=g.globalAlpha,wsg=o.s==='wind',tel=wsg&&k.tel,gcol=TELC[o.tel]||TELC.w,gy=o.y+2,a0=o.a;
 g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(o.x,gy,15*sc,4,0,0,TAU);g.fill();
 if(tel&&o.tel==='r'){g.strokeStyle='rgba(255,90,60,'+(.5+.4*Math.sin(T*24)).toFixed(2)+')';g.lineWidth=2.4;g.lineCap='round';g.beginPath();for(let i=0;i<6;i++){const dx=(i-2.5)*16*sc,l=8+hsh(i,Math.floor(T*12))*12;g.moveTo(o.x+dx,gy);g.lineTo(o.x+dx*1.25,gy-l)}g.stroke()}
 if(k.dn!==undefined){const v=o.x/40+o.a;if(((Math.floor(v)&1)===0)!==!!k.dn)o.a+=Math.floor(v)+1-v+1e-3}   /* eSwing and human() pick the cut from floor(x/40+a) */
 try{const sp=eSprite(o),dw=sp.c.width/sp.q,dh=sp.c.height/sp.q,X=Math.round(o.x*S)/S,Y=Math.round(o.y*S)/S;
  if(k.tr)for(let i=0;i<k.tr.length;i++){g.save();g.globalAlpha=ga*(i?.14:.3);g.translate(k.tr[i],Y);g.scale(o.f*sc,sc);g.drawImage(sp.c,-EX,-EY,dw,dh);g.restore()}
  g.save();g.translate(X,Y);
  if(o.s==='roar'){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=MB[o.t].col;g.lineWidth=3;g.globalAlpha=ga*.6;circ(0,-24*sc,(40+((T*90)%40))*sc*.6);g.stroke();circ(0,-24*sc,(40+((T*90+20)%40))*sc*.6);g.stroke();g.restore()}
  g.scale(o.f*sc,sc*(k.sq||1));
  if(o.af>0)g.translate(7*clamp(o.af/.15,0,1),0);else if(wsg)g.translate(-3-Math.sin(T*40)*.8,0);
  if(tel){const pu=.6+.4*Math.sin(T*20);halo(0,-22,46,gcol,.5*pu);g.globalAlpha=ga*(.5+.5*pu);g.drawImage(eOutline(sp,gcol),-EX,-EY,dw,dh);g.globalAlpha=ga}
  g.drawImage(sp.c,-EX,-EY,dw,dh);
  if(k.gl){g.save();g.globalCompositeOperation='lighter';halo(1,-26,k.gl/sc,o.ph>1?'#ff8a3a':'#5ae8e0',.85);g.restore()}   /* the golem's core flares over his body */
  if(o.af>0)eSwing(o);
  for(let i=0;i<(o.stuck||0);i++){g.save();g.translate(-3+i*7,-27);g.rotate(-.9+i*.5);g.fillStyle='#e8f0ff';g.fillRect(0,-1.2,9,2.4);g.fillStyle='#caa24a';g.fillRect(8,-3,2,6);g.fillStyle='#3a2414';g.fillRect(10,-1.5,6,3);g.restore()}
  g.restore()}finally{o.a=a0;g.globalAlpha=ga}}
/* what both scenes do with the boss: hide him from drawE, remember what they change, and put it all back at the end (natural or skipped) */
function xaHold(o){return{inv:o.inv,a:o.a,tel:o.tel,mv:o.mv,y0:o.y,x0:o.x}}
function xaFree(o,h,x,y,f){o.inv=0;o.a=h.a;o.tel=h.tel;o.mv=h.mv;o.x=x;o.px=x;o.y=y;o.f=f;o.s='idle';o.af=0;o.roll=0}
/* the boss crosses to his place in beat 0: a walk, or a dash with afterimages when it is far. u 0..1 */
function xaMove(o,st,x0,x1,y0,yb,u){o.px=o.x;st.mv=1;o.x=lerp(x0,x1,ease(u));o.y=lerp(y0,yb,Math.min(1,u*1.7));if(Math.abs(x1-x0)<2)return;
 if(Math.abs(x1-x0)>70){o.s='run';st.tr=[o.x-(x1-x0)*.12,o.x-(x1-x0)*.24]}else o.s='idle';if(u>=1){o.s='idle';st.tr=null}}

/* ===== EXE.warlord, "The Chain and the Axe": Gorrak hooks the kneeling hero with his chain and drags them face down to his boots; their weapon skids
   out of reach. He heaves the axe over his horns while the hero's hand reaches for it, chops down on their back, tears the hook free and roars.
   4.1 s of scene clock + 0.2 s of hit-stop ===== */
EXE.warlord=c=>{
 const o=c.o,hx=P.x,hy=P.y,yb=xaFloor(o),yh=yb,col='#ff8a3a',sc=o.sc||1,x0=o.x,y0=Math.min(o.y,yb),h=xaHold(o),D=Math.abs(hx-o.x);
 let d=hx>=o.x?1:-1,ox=o.x;
 if(D<160){ox=hx-d*160;if(ox<40||ox>WW-40){d=-d;ox=hx-d*160}}else if(D>460)ox=hx-d*460;   /* he steps back, walks in, or (no room behind) goes round the hero */
 ox=clamp(ox,40,WW-40);
 const f=-d,mt=Math.abs(ox-x0)>70?.35:.25,tf=hy<yh-2?clamp(Math.sqrt(2*(yh-hy)/1800),.08,.3):0;
 const wx0=hx-d*22,wx1=ox+d*100,kx=ox+d*97,cX=ox+d*98,prX=ox+d*58,yl=yb+20;   /* the waist after the yank, after the drag, at the end; the chest; the dropped weapon's grip.
   10 further than the storyboard: his idle axe hangs low in front of him and would cover the head; the blast still hides the contact */
 const st={tel:0,dn:undefined,mv:0,tr:null,hk:0,hkx:0,hky:0,pr:-1,pra:0,pool:0,sm:null,hal:0,em:0,gt:0,reach:0,gl:0},nw=c.w!=='fists',PR={rot:PI/2,limp:1,shut:1,ang:1.4,f},PR2=Object.assign({},PR,{nw:nw?1:0});   /* PRONE; PR2 once the weapon has skidded away */
 const fy=u=>lerp(yh,yb,u);   /* a hero on another floor than his is dragged onto his */
 let wx=wx0;const hero=(x,y,o2)=>{wx=x;return scHero(x,y,o2)};
 const ko=Object.assign({},PR,{f,y:yl-P.y,nb:1,nw:nw?1:0});
 const decals=()=>{
  if(st.sm){g.strokeStyle='rgba(122,16,16,.45)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(st.sm[0],yb-1);g.lineTo(st.sm[1],yb-1);g.stroke()}
  if(st.pool>0){g.fillStyle='rgba(150,14,34,.75)';g.beginPath();g.ellipse(cX,yb+1,3+15*st.pool,1.2+2.8*st.pool,0,0,TAU);g.fill()}
  if(st.pr>=0&&nw){const fd=d>0?PI:0;weapon2(st.pr,yb-3,fd+st.pra,P.w,0,0)}};
 const beats=[
  [0,()=>{o.inv=1;o.af=0;o.s='idle';o.f=d;o.tel='w';SCN.z=1.12;SCN.fx=(hx+ox)/2;SCN.fy=yb-60}],
  [0,.3,()=>{const t=SCN.t,e=ease(Math.min(1,t/.25)),air=t<tf;hero(hx,air?lerp(hy,yh,Math.pow(t/tf,2)):yh,xaKneel(e,f,air?{air:1,limp:.6}:{}))}],
  [0,mt,u=>xaMove(o,st,x0,ox,o.y,yb,u)],
  [Math.max(.2,mt),()=>{o.s='wind';o.tel='w';sfx('exe_war_hook_wind',{x:o.x})}],
  [.2,.4,u=>hero(hx,yh,xaKneel(1,f,{lean:lerp(.28,.15,ease(u))}))],
  [.4,()=>{o.s='idle';o.af=.15;st.dn=0;st.hk=1;sfx('exe_war_hook_throw',{x:o.x})}],
  [.4,.6,u=>{st.hkx=lerp(ox+d*24,hx,u);st.hky=yh-30}],
  [.6,()=>{sfx('exe_war_hook_bite',{x:hx});hst=Math.max(hst,.06);shake=Math.max(shake,8);hurtV=.4;impact(hx,yh-30,col);spark(hx,yh-30,'#ffffff',6);xaBlood(c,hx,yh-30,4,-d*60)}],
  /* yanked off the knees, falling forward about the shins (pivot 8 above the feet) */
  [.6,.75,u=>{const e=eOut(u);scHero(hx,yh-2*e,{f,rot:PI/2*e,piv:8,limp:lerp(.25,1,e),shut:e>.5?1:0,ang:1.4,lean:.15*(1-e),legs:[-1.15*(1-e),1.55*(1-e),.45*(1-e),2.1*(1-e)]});st.hkx=hx-d*18*e;st.hky=yh-30+18*e}],
  [.75,()=>{o.af=.15;st.dn=0;st.sm=[wx0,wx0];sfx('exe_war_drag',{x:hx})}],
  [.75,1.2,u=>{const e=u*u,x=lerp(wx0,wx1,e),y=fy(e)+20;hero(x,y,PR);st.hkx=x-d*3;st.hky=y-32;st.sm[1]=x-d*3;
   SCN.fx=lerp((hx+ox)/2,x,.6);
   if(SCN.t-st.gt>.05){st.gt=SCN.t;xaDust(c,x+d*6,fy(e),1,6);if(nw)spark(x-d*16,fy(e)-3,col,2)}}],
  [1.2,()=>{sfx('exe_war_heave',{x:o.x});o.s='wind';o.tel='r';st.tel=1;SCN.z=1.25;SCN.fx=ox+d*45;SCN.fy=yb-80;shake=Math.max(shake,5);xaDust(c,wx1-d*22,yb,3,10);
   if(nw){st.pr=wx1-d*14}}],
  [1.2,1.28,u=>hero(wx1-d*3*Math.sin(PI*u),yl,PR2)],
  [1.2,1.35,u=>{if(nw){st.pr=lerp(wx1-d*14,prX,eOut(u));st.pra=.6*(1-u)}}],
  /* the reach: the weapon arm stretches past the head towards the weapon, trembling, while light gathers at the axe head */
  [1.3,()=>sfx('exe_war_breath',{x:o.x})],
  [1.3,1.95,u=>{const e=ease(Math.min(1,u*1.4)),tr=Math.sin(SCN.t*TAU*18),hd=nw?[lerp(-2,4,e),lerp(-27,-52,e)+tr]:[lerp(-2,7,e)+tr,lerp(-27,-50,e)];
   st.reach=e;hero(wx1,yl,Object.assign({},PR2,{hand:hd,shut:0}));st.hal=6+16*ease(u);
   if(SCN.t-st.em>.04){st.em=SCN.t;const ax=o.x-d*4*sc,ay=yb-70*sc;scPart(c,{k:'mote',x:ax+(rnd()-.5)*20,y:ay+(rnd()-.5)*14,vx:(rnd()-.5)*30,vy:-40-rnd()*40,s:3,c:col,l:.6})}}],
  [1.95,()=>{o.s='idle';o.af=.15;st.dn=1;st.tel=0;st.hal=0;sfx('exe_war_chop',{x:cX});streak(ox-d*10,yb-140,cX,yb-12,col,9,.3)}],
  [1.95,2.1,u=>{o.af=.15*(1-u)}],
  [2.07,()=>{hst=Math.max(hst,.14);flash=Math.max(flash,.4);shake=Math.max(shake,18);hurtV=.7;SCN.z=1.32;
   blast(cX,64,col,yb,1);cracks.push({x:cX,y:yb,l:3,big:1});impact(cX,yb-14,'#ffffff',1);spark(cX,yb-12,col,16);
   for(let i=0;i<14;i++)scPart(c,{k:'drop',x:cX,y:yb-12,vx:(rnd()-.5)*220,vy:-120-rnd()*200,s:3+rnd()*2.4,c:rnd()<.3?'#ff2846':'#c4142e',l:1.4});
   if(CUR.th==='volcano'||CUR.th==='crimson')spark(cX,yb-12,'#ffffff',4)}],
  [2.07,2.22,u=>hero(wx1,yl-6*Math.sin(PI*u),PR2)],
  [2.07,3.2,u=>{st.pool=ease(u)}],
  [2.2,()=>{SCN.z=1.15}],
  [2.45,()=>{o.s='idle';o.af=0}],
  [2.6,()=>{o.af=.12;st.dn=0;sfx('exe_war_rip',{x:cX});xaBlood(c,cX,yb-14,4,-d*90);st.hk=2}],
  [2.6,2.6+.06,u=>hero(lerp(wx1,kx,u),yl,PR2)],
  [2.6,2.85,u=>{const hx2=o.x+d*18,hy2=o.y-30*sc;st.hkx=lerp(cX,hx2,eOut(u));st.hky=lerp(yb-14,hy2,eOut(u));if(u>=1)st.hk=0}],
  [2.95,()=>{o.s='roar';sfx('exe_war_roar',{x:o.x});shake=Math.max(shake,10);SCN.z=1.12;SCN.fx=ox+d*50;SCN.fy=yb-70;ring(o.x,yb-60,160,col);
   for(let i=0;i<24;i++)spark(o.x+(rnd()-.5)*160,yb,col,1)}],
  [3.55,()=>{o.s='idle'}],
  [4.1,()=>xaFree(o,h,ox,yb,d)]];
 /* the end picture: the smear, the pool and the weapon out of reach stay under the panel */
 ko.xaKD=()=>{st.pool=1;decals()};
 return{d:4.1,beats,ko,kx,
  last(){xaFree(o,h,ox,yb,d);st.sm=[wx0,cX];st.pr=prX;st.pra=0},
  tick(dt){if(!st.mv)o.px=o.x;st.mv=0;o.af=Math.max(0,o.af-dt);if(SCN.t<4.1&&SCN.t>mt)o.y=yb;scTick(c,dt)},
  bk(){decals();
   if(st.hal>0){halo(o.x-d*4*sc,yb-70*sc,st.hal*1.6,col,.9);halo(o.x-d*4*sc,yb-70*sc,st.hal*.6,'#ffffff',.7)}
   xaBoss(o,{tel:st.tel,dn:st.dn,tr:st.tr})},
  fr(){if(st.hk)MSK.hook.dr({own:o,dir:d,x:st.hkx,y:st.hky},col);scParts(c)}}};

/* ===== EXE.golem, "The Cairn": the golem never touches the hero. He stamps, a stone pillar bursts under them and knocks them onto their back; he
   raises his arms and two boulders shake loose at the edges of the view and roll together over the hero; he caps the heap with a thrown boulder,
   the boots twitch once, and he stands still as a statue while his core pulses. 4.2 s of scene clock + 0.17 s of hit-stop ===== */
EXE.golem=c=>{
 const o=c.o,hx=P.x,hy=P.y,yb=xaFloor(o),yh=yb,sc=o.sc||1,core=o.ph>1?'#ff8a3a':'#5ae8e0',x0=o.x,h=xaHold(o),D=Math.abs(hx-o.x);
 let d=hx>=o.x?1:-1,ox=o.x,rl=!!o.roll;
 /* he needs 130 behind him and 48 + 60 beyond the hero; without room he rolls round to the other side, and against a wall the knock is shorter */
 const bok=q=>hx-q*130>=40&&hx-q*130<=WW-40,room=q=>bok(q)&&hx+q*108<=WW-40&&hx+q*108>=40;
 if(!room(d)&&(room(-d)||!bok(d))){d=-d;rl=true}
 if(D<90||D>200||rl){ox=clamp(hx-d*130,40,WW-40);rl=true}
 const f=-d,tf=hy<yh-2?clamp(Math.sqrt(2*(yh-hy)/1800),.08,.3):0,wx=clamp(hx+d*48,40,WW-40),cX=wx+d*14,yl=yh+20,kx=wx;   /* wx the waist where they land; cX the middle of the heap (over chest and head: the boots show) */
 const st={tel:0,mv:0,tr:null,sq:1,gl:0,pil:0,pg:0,zt:-1,rk:null,rs:1.2,bo:null,arm:0,tw:0,gt:0};
 const SU={rot:-PI/2,limp:1,shut:1,ang:1.4,f},SB=Object.assign({},SU,{nw:1});   /* SUPINE, feet towards him; SB buried: the weapon is under the stones too */
 const ko=Object.assign({},SB,{f,y:yl-P.y,nb:1});
 const coreGl=()=>4*3.2*sc;
 /* a rock of the slide, at x with turn r, scale s, in its warning look while w>0 */
 const rock=(x,r,s,w,vx)=>{g.save();g.translate(x,yh-13*s);g.scale(s,s);MSK.rock.dr({x:0,y:0,w,rot:r,vx},core);g.restore()};
 const heap=()=>{for(const q of [-1,1])rock(cX+q*12,q*.7+1.3,1.5,0,-q);drawShot({kind:'boulder',x:cX,y:yh-47,vx:0,vy:0,rot:2.2,c:core,sz:1.5})};
 const beats=[
  [0,()=>{o.inv=1;o.af=0;o.s='idle';o.f=d;o.tel='r';if(rl){o.roll=1;sfx('exe_gol_roll',{x:o.x})}SCN.z=1.1;SCN.fx=(hx+ox)/2;SCN.fy=yh-65}],
  [0,.3,()=>{const t=SCN.t,e=ease(Math.min(1,t/.25)),air=t<tf;scHero(hx,air?lerp(hy,yh,Math.pow(t/tf,2)):yh,xaKneel(e,f,air?{air:1,limp:.6}:{}))}],
  [0,.5,u=>{if(rl){o.px=o.x;st.mv=1;o.x=lerp(x0,ox,ease(u));o.f=ox>=x0?1:-1}o.y=lerp(o.y,yb,Math.min(1,u*3.3))}],
  [.5,()=>{if(rl){o.roll=0;o.f=d;debris(o.x,yb,'#777777',10);shake=Math.max(shake,10);xaDust(c,o.x,yb,4,40)}}],
  /* the stamp: his body dips, the ground answers under the hero */
  [.55,()=>{o.s='rec';o.af=.2;sfx('exe_gol_stamp',{x:o.x});shake=Math.max(shake,10);debris(o.x,yb,'#777777',10);st.zt=SCN.t;halo(o.x,yb-55,60,core,.9)}],
  [.55,.75,u=>{st.sq=1-.08*Math.sin(PI*u);st.gl=coreGl()*(1+.8*Math.sin(PI*u))}],
  [.75,()=>{o.s='idle';st.sq=1;st.gl=0}],
  [.55,.95,u=>scHero(hx,yh,xaKneel(1,f,{lean:.28+.1*Math.sin(PI*Math.min(1,u*4))}))],
  /* the pillar bursts and knocks the hero down in a low arc onto their back */
  [.95,()=>{sfx('exe_gol_pillar',{x:hx});hst=Math.max(hst,.05);shake=Math.max(shake,12);hurtV=.5;st.zt=-1;st.pil=1;st.pg=1;debris(hx,yh,'#777777',14);xaBlood(c,hx,yh-30,5,d*60);spark(hx,yh-20,core,8)}],
  [.95,1.02,u=>{st.pil=1;st.ph=60*eOut(u)}],
  [.95,1.3,u=>{const e=eOut(u);scHero(lerp(hx,wx,e),lerp(yh,yl,ease(u))-34*4*u*(1-u),{f,rot:-PI/2*ease(Math.min(1,u*1.15)),air:1,limp:1,ang:lerp(1.35,1.4,u),shut:u>.5?1:0})}],
  [1.0,1.3,u=>{st.pg=1-u}],
  [1.2,1.6,u=>{st.ph=60*(1-ease(u));if(rnd()<.3)debris(hx,yh,'#777777',1);if(u>=1)st.pil=0}],
  [1.3,()=>{sfx('exe_gol_land',{x:wx});shake=Math.max(shake,8);xaDust(c,wx,yh,5,40)}],
  [1.3,1.42,u=>scHero(wx,yl-4*Math.sin(PI*u),SU)],
  [1.42,1.45,()=>scHero(wx,yl,SU)],
  /* a hand rises weakly at the sky while the golem raises both arms */
  [1.45,2.45,u=>{const e=ease(Math.min(1,u/.4)),tr=Math.sin(SCN.t*TAU*9)*e;scHero(wx,yl,Object.assign({},SU,{back:[lerp(-4,9,e)+tr*.6,lerp(-26,-36,e)+tr],shut:0}))}],
  [1.5,()=>{o.s='wind';o.mv=MV.smash;o.tel='r';st.tel=1;SCN.z=1.15;SCN.fx=hx+d*20;SCN.fy=yh-70;sfx('exe_gol_loose',{x:hx});
   const z=1.15,hw=W/2/z,cx=cam+clamp(SCN.fx-cam,hw,W-hw),L=clamp(cx-hw+26,20,WW-20),R=clamp(cx+hw-26,20,WW-20);
   st.rk=[{x0:d>0?L:R,tx:cX-d*12},{x0:d>0?R:L,tx:cX+d*12}].map(q=>Object.assign(q,{x:q.x0,r:0,w:.3}))}],
  [1.5,1.85,u=>{st.gl=coreGl()*(1+.8*ease(u))}],
  [1.85,()=>{o.s='rec';o.af=.2;st.tel=0;shake=Math.max(shake,12);sfx('exe_gol_rumble',{x:hx});for(const q of st.rk)q.w=0}],
  [1.85,2.05,u=>{st.sq=1-.06*Math.sin(PI*u);st.gl=coreGl()*(1.8-.8*u)}],
  [2.05,()=>{o.s='idle';st.sq=1;st.gl=0}],
  [1.85,2.45,u=>{for(const q of st.rk){q.x=lerp(q.x0,q.tx,u);q.r=Math.abs(q.x-q.x0)/30}st.rs=1.2+.3*u;
   if(SCN.t-st.gt>.05){st.gt=SCN.t;for(const q of st.rk)debris(q.x,yh,'#777777',1)}}],
  /* the peak: the two boulders crash together over the hero */
  [2.45,()=>{sfx('exe_gol_crash',{x:cX});hst=Math.max(hst,.12);flash=Math.max(flash,.3);shake=Math.max(shake,18);hurtV=.7;
   impact(cX,yh-20,core,1);impact(cX,yh-24,'#ffffff',1);debris(cX,yh,'#777777',20);xaDust(c,cX,yh,8,70);
   for(let i=0;i<6;i++)scPart(c,{k:'drop',x:cX+(rnd()-.5)*6,y:yh-30,vx:(rnd()-.5)*90,vy:-200-rnd()*140,s:3+rnd()*2,c:rnd()<.3?'#ff2846':'#c4142e',l:1.4});
   if(CUR.th==='volcano'||CUR.th==='crimson')spark(cX,yh-30,'#ffffff',4);
   for(const q of st.rk)q.x=q.tx;st.rs=1.5}],
  [2.45,3.3,()=>scHero(wx,yl,SB)],
  [2.7,()=>{o.s='wind';o.mv=MV.boulder;o.tel='w';sfx('exe_gol_lift',{x:o.x});st.bo={x:o.x+o.f*39*sc,y:yb-46*sc,r:0}}],
  [3.0,()=>{o.s='rec';o.af=.2}],
  [3.0,3.3,u=>{const bx=o.x+o.f*39*sc,by=yb-46*sc;st.bo.x=lerp(bx,cX,u);st.bo.y=lerp(by,yh-47,u)-70*4*u*(1-u);st.bo.r=u*7}],
  [3.3,()=>{o.s='idle';sfx('exe_gol_cap',{x:cX});shake=Math.max(shake,12);SCN.z=1.1;SCN.fx=(cX+ox)/2;debris(cX,yh-30,'#777777',10);xaDust(c,cX,yh,5,60);st.bo=null;st.heap=1}],
  /* the boots twitch once, then never again */
  [3.3,3.5,u=>{const s=Math.sin(PI*u)*.35;scHero(wx,yl,Object.assign({},SB,{legs:[.1,.3+s,-.08,.4+s*.8]}))}],
  [3.5,()=>{scHero(wx,yl,SB);sfx('exe_gol_hum',{x:o.x})}],
  [3.5,4.2,u=>{const t=u*.7;st.gl=coreGl()*(1+.7*Math.max(0,Math.sin(PI*clamp(t/.3,0,1)))+.5*Math.max(0,Math.sin(PI*clamp((t-.35)/.3,0,1))))}],
  [4.2,()=>{st.gl=0;xaFree(o,h,ox,yb,d)}]];
 ko.xaKF=heap;   /* the cairn stays over the hero under the panel: only the boots show */
 return{d:4.2,beats,ko,kx,
  last(){xaFree(o,h,ox,yb,d)},
  tick(dt){if(!st.mv)o.px=o.x;st.mv=0;o.af=Math.max(0,o.af-dt);if(SCN.t>.5&&SCN.t<4.2)o.y=yb;scTick(c,dt)},
  bk(){
   if(st.zt>=0){const t=clamp(.4-(SCN.t-st.zt),0,.4);g.save();g.translate(0,yh-G);drawZone({x:hx,r:42,c:core,t,m:.4});g.restore()}
   if(st.pil&&st.ph>0){const hp=st.ph;if(st.pg>0)pillar(hx,yh+2,40,120,core,.8*st.pg);
    g.fillStyle=lg(0,yh-hp,0,yh,'#a8aeb6','#5c626a');g.strokeStyle='#14181c';g.lineWidth=1.4;rr(hx-15,yh-hp,30,hp+2,3);g.fill();g.stroke();
    g.strokeStyle='#3a4046';g.lineWidth=1.2;g.beginPath();g.moveTo(hx-6,yh-hp+6);g.lineTo(hx-1,yh-hp*.6);g.lineTo(hx-7,yh-hp*.3);g.moveTo(hx+7,yh-hp*.8);g.lineTo(hx+3,yh-hp*.45);g.stroke();
    g.fillStyle='rgba(20,24,28,.35)';g.fillRect(hx-15,yh-2,30,3)}
   xaBoss(o,{tel:st.tel,sq:st.sq,gl:st.gl})},
  fr(){
   if(st.rk){if(st.heap)heap();else for(const q of st.rk)rock(q.x,q.r,st.rs,q.w,q.tx-q.x0)}
   if(st.bo)drawShot({kind:'boulder',x:st.bo.x,y:st.bo.y,vx:0,vy:0,rot:st.bo.r,c:core,sz:1.5});
   scParts(c)}}};

/* the sounds of these two scenes (recipe format: see the table SFX) */
sfxDef({
 exe_war_hook_wind:{w:'Warlord execution: the chain rattles up as he cocks the hook',L:[{ring:'metal',f:950,n:6,s:.05,ps:[0,2,-1,3,1,4],d:.07,v:.2},{noise:'white',bp:[1500,3500],q:1.5,a:.15,d:.35,c:1,v:.2}]},
 exe_war_hook_throw:{w:'Warlord execution: the chain whips out',L:[{noise:'white',bp:[800,3000],q:1.2,a:.02,d:.22,c:1.5,v:.45},{ring:'metal',f:1300,n:5,s:.035,ps:[0,2,-1,3,1],d:.05,v:.18}]},
 exe_war_hook_bite:{w:'Warlord execution: the hook clanks home, with a grunt',L:[{ring:'metal',f:700,a:.001,d:.35,v:.4},{noise:'pink',bp:400,d:.12,v:.5},{tone:'saw',f:[160,110],lp:900,wob:[10,1],t:.04,d:.25,c:1.5,v:.25}]},
 exe_war_drag:{w:'Warlord execution: the hero dragged over gravel on the chain',L:[{noise:'brown',lp:900,trem:[22,.5],a:.03,d:.45,c:1,v:.6},{noise:'white',bp:2500,q:1,trem:[30,.6],d:.45,c:1,v:.18},{ring:'metal',f:1100,n:7,s:.06,ps:[0,3,-2,4,1,-1,2],d:.05,v:.12}]},
 exe_war_heave:{w:'Warlord execution: a deep grunt as the axe goes up, the haft creaks',L:[{tone:'saw',f:[120,150,100],u:15,lp:900,wob:[8,1],x:.4,a:.05,d:.5,c:1.5,v:.35},{ring:'wood',f:[300,260],a:.08,d:.35,v:.15},{noise:'pink',bp:500,a:.05,d:.4,v:.2}]},
 exe_war_breath:{w:'Warlord execution: a low rumble under near silence while the hero reaches',L:[{noise:'brown',lp:300,a:.25,d:.65,c:1,v:.4},{tone:'sine',f:[55,50],a:.2,d:.65,c:1.2,v:.3}]},
 exe_war_chop:{w:'Warlord execution: the axe whooshes down, a crunch and splitting rock',v:.45,rv:.3,L:[{noise:'white',bp:[400,1800,600],q:1.4,a:.04,d:.16,c:1.5,v:.55},{tone:'sine',f:[100,30],t:.12,d:.6,c:2,v:.72},{noise:'brown',lp:[1500,200],t:.12,d:.6,v:.5,x:.5},{noise:'white',bp:[3000,700],q:.9,t:.13,d:.3,v:.4,x:.3}]},
 exe_war_rip:{w:'Warlord execution: the hook is jerked back on its chain',L:[{noise:'white',bp:[3000,1000],q:1.5,d:.18,v:.4},{ring:'metal',f:1000,n:4,s:.03,ps:[0,-2,1,-3],d:.06,v:.2}]},
 exe_war_roar:{w:'Warlord execution: his war roar over hissing embers',rv:.4,L:[{tone:'saw',f:[100,145,75],u:22,lp:1300,x:.6,wob:[6,1.2],a:.06,d:1.2,c:1.5,v:.45},{noise:'pink',bp:500,a:.06,d:1.1,c:1.5,v:.35},{noise:'white',hp:3000,trem:[14,.5],a:.2,d:1.2,c:1,v:.1}]},
 exe_gol_roll:{w:'Golem execution: he rolls to his place',L:[{noise:'brown',lp:500,trem:[10,.5],a:.05,d:.55,c:1,v:.65},{tone:'sine',f:45,trem:[10,.4],d:.55,c:1,v:.35}]},
 exe_gol_stamp:{w:'Golem execution: a deep stone thud as he stamps',v:.5,L:[{tone:'sine',f:[80,30],d:.45,c:2,v:.7},{noise:'brown',lp:[900,150],d:.4,v:.45,x:.4},{ring:'wood',f:140,d:.2,v:.2}]},
 exe_gol_pillar:{w:'Golem execution: a stone pillar bursts up under the hero',v:.65,L:[{noise:'brown',lp:[300,1800],a:.01,d:.35,c:1.8,v:.4,x:.3},{noise:'pink',bp:[600,2500],d:.25,v:.45},{tone:'sine',f:[50,110],d:.3,v:.45}]},
 exe_gol_land:{w:'Golem execution: the hero lands on their back',L:[{noise:'pink',lp:[900,200],d:.25,c:2,v:.6},{tone:'sine',f:[110,50],d:.22,v:.5}]},
 exe_gol_loose:{w:'Golem execution: rock cracks loose high above',L:[{noise:'white',bp:[2500,900],q:1,d:.3,v:.4,x:.3},{ring:'wood',f:500,n:4,s:.07,ps:[0,3,-2,5],d:.12,v:.22},{noise:'brown',lp:400,a:.1,d:.5,c:1,v:.25}]},
 exe_gol_rumble:{w:'Golem execution: two boulders roll in from both sides',L:[{noise:'brown',lp:[400,1200],trem:[9,.4],a:.5,d:.65,c:4,v:.6},{noise:'brown',lp:[350,1100],trem:[11,.4],a:.5,d:.65,c:4,v:.5},{ring:'wood',f:300,n:6,s:.1,ps:[0,3,-2,5,1,-4],d:.1,v:.2}]},
 exe_gol_crash:{w:'Golem execution: the two boulders smash together over the hero',v:.3,rv:.3,L:[{tone:'sine',f:[70,25],d:.8,c:2,v:.72},{noise:'brown',lp:[1400,120],d:.8,v:.55,x:.5},{noise:'white',bp:[2500,600],q:.9,d:.25,v:.45,x:.3},{ring:'wood',f:200,n:2,s:.03,d:.3,v:.3}]},
 exe_gol_lift:{w:'Golem execution: stone scrapes as he lifts a boulder',L:[{noise:'brown',lp:700,trem:[16,.4],a:.08,d:.4,c:1,v:.5},{noise:'white',bp:1800,q:2,trem:[20,.5],a:.08,d:.35,v:.12}]},
 exe_gol_cap:{w:'Golem execution: the boulder lands on the heap, a heavy thud',v:.45,L:[{tone:'sine',f:[65,28],d:.6,c:2,v:.72},{noise:'brown',lp:[1000,120],d:.6,v:.5,x:.4},{ring:'wood',f:160,d:.25,v:.25}]},
 exe_gol_hum:{w:'Golem execution: his core pulses low and dies away',rv:.5,L:[{tone:'sine',f:[90,70],trem:[2.9,.7],a:.1,d:.75,c:1.2,v:.4},{tone:'saw',f:[45,35],lp:300,u:12,a:.1,d:.75,c:1.2,v:.25}]}});

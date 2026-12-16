
/* ---------- the vampire's blood bar (1.5.0) ----------
   A vampire no longer gets health straight back from a blow. Every blow fills the blood bar P.bd (0 empty to 1 full) and the bar pays it back as health.
   The healing starts when the bar is full, or as soon as health is below bdLow of max health and the bar is not empty; once started (P.bdOn) it goes on
   until health is full or the bar is empty, even when the hero is hit. The Vampiric perk (P.ls) is a different thing and works as before, for every race */
/* the share of the bar that d points of damage fill: a full bar takes 500 points of damage, and with Carmine's rapier in hand blood collects 60% faster.
   Two texts quote these numbers and must change with them: the Vampire race (RC.vampire.d) and the info text of Carmine's rapier (WP) */
function bdGain(d,rapier){return d/500*(rapier?1.6:1)}
/* healing gives bdRate of max health a second and drains the bar at the same pace, so a full bar is worth all of max health. The same two texts quote both numbers */
const bdRate=.15,bdLow=.2;
/* every blow (from dmg) and every tick of bleeding or burning (from dots: it counts half) that hurts a foe feeds the bar, for the health the foe really
   lost (a killing blow counts only what was left). Ward totems give nothing. A hero who is not a vampire leaves at once, before anything random happens,
   so a fight goes exactly as it did before for the other races */
function bdHit(o,d,dot){
 if(!P.vamp||o.t==='totem')return;
 d=Math.min(d,o.hp+d);if(!(d>0))return;   /* o.hp is already lowered by d */
 const b0=P.bd||0;P.bd=Math.min(1,b0+bdGain(dot?d*.5:d,P.w===5));
 if(b0<1&&P.bd>=1){P.bdFl=.7;sfx('blood_full');rings.push({x:P.x,y:P.y-30,l:.45,m:.45,R:70,c:'#ff2d55'});pops.push({x:P.x,y:P.y-72,t:'Blood bar full',l:.8,c:'#ff5d7a'})}
 if(dot)return;   /* bleeding and burning tick every frame: no sound and no drops for them */
 P.bdFl=Math.max(P.bdFl||0,.25);
 if(!(P.bdQ>0)){P.bdQ=.1;sfx('blood_gain',{v:.5,x:o.x})}   /* one soft sound for a blow that lands on many foes at once */
 /* one to three drops fly in a low arc from the foe to where the hero will be when they land: ordinary particles (fx, with its gravity of 600),
    so there is nothing to update or draw here */
 if(fx.length<500){const tx=clamp(P.x+(P.ivx||0)*.3,30,WW-30),ty=P.y-34,sc=o.sc||1;
  for(let i=d>=30?3:d>=12?2:1;i>0;i--){const x=o.x+(rnd()-.5)*18*sc,y=cy(o)+(rnd()-.5)*22*sc,l=.3+rnd()*.14;fx.push({x,y,vx:(tx-x)/l,vy:(ty-y)/l-300*l,l:l*1.12,c:i===2?'#ff4d6d':'#d1103a',s:4.4+rnd()*2.4,rd:1})}}}
/* once a tick, from upP: so never during a cut scene, at the forge, in a menu or after death */
function bdStep(dt){
 if(P.bdQ>0)P.bdQ-=dt;if(P.bdFl>0)P.bdFl-=dt;if(P.bdS>0)P.bdS-=dt;
 if(!P.vamp||mode!=='play'||cut||!(P.hp>0))return;
 const b=P.bd||0;
 if(!P.bdOn&&b>0&&P.hp<P.mh&&(b>=1||P.hp<P.mh*bdLow)){P.bdOn=1;P.bdK=0;
  /* at low health every blow turns to health at once: the start is shown and heard once a second at most */
  if(!(P.bdS>0)){P.bdS=1;sfx('blood_heal_start');rings.push({x:P.x,y:P.y-30,l:.35,m:.35,R:46,c:'#ff2d55'})}}
 if(!P.bdOn)return;
 const need=1-P.hp/P.mh;if(!(need>0)){P.bdOn=0;return}   /* health is full (or max health just fell below it) */
 const u=Math.min(bdRate*dt,b,need),k0=P.bdK||0;
 P.bd=b-u;P.hp=u>=need?P.mh:P.hp+u*P.mh;P.bdK=k0+dt;
 if(Math.floor(P.bdK*2)>Math.floor(k0*2))sfx('blood_heal_tick',{v:.6});   /* a pulse every half second */
 /* a faint red glow on the hero (a body-sized soft light, like the trail of a dash), and motes of blood that rise from the body */
 P.bdF=(P.bdF||0)+dt*30;
 if(P.bdF>=1){P.bdF=Math.min(P.bdF-1,1);if(fx.length<500){fx.push({x:P.x-8,y:P.y-56,vx:0,vy:0,l:.13,c:'#c4142e',s:16,hh:46,nog:1,gl:1,sf:1});
   if(rnd()<.45)fx.push({x:P.x+(rnd()-.5)*26,y:P.y-6-rnd()*44,vx:(rnd()-.5)*14,vy:-34-rnd()*40,l:.4+rnd()*.2,c:'#ff4d6d',s:2+rnd()*1.6,rd:1,gl:1,nog:1})}}
 if(P.bd<=1e-9){P.bd=0;P.bdOn=0;if(P.bdK>.3)sfx('blood_empty')}   /* a sip at low health that is gone at once makes no sound */
 else if(P.hp>=P.mh)P.bdOn=0}
/* the Blood bar on the HUD: a slim dark-red bar in the gap under the Health bar, with no row of its own. It flares when blood comes in and pulses while it heals */
function bdHud(){
 const v=clamp(P.bd||0,0,1),on=P.bdOn?.5+.5*Math.sin(T*13):0,fl=clamp((P.bdFl||0)/.25,0,1),hot=Math.max(on,fl*.8,v>=1?.45:0),x=84,y=27,w=160,h=3;
 g.fillStyle='rgba(8,4,16,.8)';rr(x-1,y-1,w+2,h+2,(h+2)/2);g.fill();
 if(v>0){const fw=Math.max(h,w*v);g.fillStyle=lg(0,y,0,y+h,mix('#c01238','#ff8fa3',hot),mix('#6e0a1e','#e0143c',hot));rr(x,y,fw,h,h/2);g.fill();
  if(hot>.05)halo(x+fw,y+h/2,5+3*hot,'#ff2d55',.9*hot)}
 /* a drop of blood marks the bar */
 g.fillStyle=mix('#b3123c','#ff5d7a',hot);g.beginPath();g.moveTo(77.5,24.6);g.quadraticCurveTo(81.6,29.6,77.5,31.6);g.quadraticCurveTo(73.4,29.6,77.5,24.6);g.fill()}

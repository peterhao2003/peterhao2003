/* the Victory screen shows the player's own hero on the throne (the owner: "make it so that this victory screen matches your current
   character's armor race and more"): the hero drawing of the game itself (drawP) in a seated pose with a crown, every race and every weapon,
   the weapon held upright (a polearm on its butt on a step) and never into the title, the panel naming race, shield and armor */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 const RK=Object.keys(RC);
 const setup=o=>{localStorage.clear();readSave(1);cleanSave();SAVE.races=RK.slice();SAVE.race=o.race||'human';for(const w of [0,1,2,3,4,5,6])SAVE.wf[w]=1;
  SAVE.wl=[o.w,o.w===0?1:0];SAVE.ar={};for(const k of o.ar||[])SAVE.ar[k]=1;SAVE.aw=(o.ar||[]).slice();SAVE.she=o.she||'';SAVE.shs=o.she?{[o.she]:1}:{};
  readRun(1);save();startPlay();cut=null;P.w=o.w;P.en=o.en||{};if(!castleCv){setupStage(NS,routeOpts(NS)[0]);cut=null}mode='win';fade=0};
 const draw1=()=>{g.setTransform(S,0,0,S,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';drawWin()};
 const px=()=>g.getImageData(0,0,cv.width,cv.height).data,k=cv.width/W;
 /* a probe: how often drawP runs during the screen and with what pose, and where the weapon in hand points (its +x axis on screen) */
 const probe=o=>{setup(o);const D0=drawP,W2=weapon2,r={n:0,pz:null,ws:[]};
  drawP=function(){r.n++;r.pz=PZ?Object.assign({},PZ):null;return D0.apply(this,arguments)};
  weapon2=function(x,y,ang,w,off){if(r.n&&w===P.w){const m=g.getTransform(),c=Math.cos(ang),s=Math.sin(ang),o2=w===3?0:off||0,
     at=(L)=>{const p=m.transformPoint(new DOMPoint(x+o2+c*L,y+s*L));return[+(p.x/S).toFixed(1),+(p.y/S).toFixed(1)]},h=at(0),f=at(10);
    r.ws.push({w,ang:+Math.atan2(f[1]-h[1],f[0]-h[0]).toFixed(2),butt:at(w===6?-25-TRGR:w===1?-14:w===2?-13:-11),tip:at(w===6?108.6-TRGR:w===1?107:w===2?64:57)})}return W2.apply(this,arguments)};
  try{draw1()}finally{drawP=D0;weapon2=W2}return r};
 /* 1. the hero drawing itself, seated and crowned */
 const r0=probe({race:'vampire',w:6,ar:['helm','chest','legs','boots'],she:'lng',en:{6:12}});out.data.owner=r0;
 rec('the throne shows the game\'s own hero drawing, once a frame, seated (thighs forward) and crowned',r0.n===1&&!!r0.pz&&r0.pz.crown===1&&!!r0.pz.legs&&r0.pz.legs[0]<-1.2&&r0.pz.legs[2]<-1.2,{n:r0.n,pz:r0.pz});
 rec('after the screen the scene pose is put back (no pose left on the hero)',PZ===null,{PZ});
 /* 2. every race and every weapon: drawn without an error, the weapon in hand upright (the bow held up in front), never laid point down */
 const bad=[],err=[];for(const race of RK)for(const w of [0,1,2,3,4,5,6]){let r;try{r=probe({race,w,ar:race==='goblin'?['chest']:[],she:w<2||w===6?'std':''})}catch(e){err.push([race,w,String(e)]);continue}
  const q=r.ws[0];if(r.n!==1||!q){bad.push([race,w,'hero or weapon not drawn',r.n,r.ws.length]);continue}
  const up=w===3?Math.abs(q.ang)<.35:Math.abs(q.ang+PI/2)<.35;if(!up)bad.push([race,w,'weapon angle',q.ang])}
 out.data.combos=RK.length*7;
 rec('every race ('+RK.length+') with every weapon draws on the throne without an error',!err.length,err.slice(0,4));
 rec('every weapon is held upright (the bow up in front), none laid point down as before',!bad.length,bad.slice(0,6));
 /* 3. the spear stands on its butt on the upper step, the trident on the step below; the trident's head (and glow) stays clear of the title */
 {const none={butt:[0,0],tip:[0,0]},sp=probe({w:1}).ws[0]||none,tr=probe({w:6,en:{6:30}}).ws[0]||none;out.data.spear=sp;out.data.trident=tr;
  rec('the spear\'s butt rests on the upper step and the trident\'s on the lower one (within 4 px)',Math.abs(sp.butt[1]-(G-26))<=4&&Math.abs(tr.butt[1]-(G-14))<=4,{spear:sp.butt,trident:tr.butt,steps:[G-26,G-14]});
  rec('the trident\'s point stays at least 25 px under the title\'s baseline (108)',tr.tip[1]>=133,{tip:tr.tip})}
 /* nothing of the hero (with a trident glowing at its highest stage) reaches into the title */
 {setup({w:6,en:{6:30},race:'vampire',ar:['helm']});const J0=jnHero;draw1();const a=px();jnHero=function(){};try{draw1()}finally{jnHero=J0}const b=px();let n=0;
  for(let y=Math.round(66*k);y<Math.round(114*k);y++)for(let x=Math.round(285*k);x<Math.round(515*k);x++){const i=(y*cv.width+x)*4;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>30)n++}
  rec('nothing of the hero or a stage-5 glow reaches into the VICTORY title',n===0,{n})}
 /* 4. what the hero wears shows: race skin, armor and shield change the picture on the throne */
 {const box=d=>{let s=0;for(let y=Math.round(230*k);y<Math.round(350*k);y+=2)for(let x=Math.round(350*k);x<Math.round(440*k);x+=2){const i=(y*cv.width+x)*4;s=(s*31+d[i]*7+d[i+1]*3+d[i+2])%1000000007}return s};
  const look=o=>{setup(o);draw1();return box(px())};const A=look({w:0,race:'human'}),B1=look({w:0,race:'goblin'}),C=look({w:0,race:'human',ar:['helm','chest','legs','boots']}),E=look({w:0,race:'human',she:'lng'});
  rec('a different race, armor or a shield each change the hero on the throne',A!==B1&&A!==C&&A!==E,{A,B1,C,E})}
 /* 5. a trident still in flight when the Count falls is drawn back in the hand, and the flight is left as it was */
 {setup({w:6});const fo={x:500,y:200,vx:0,vy:0};P.trO=fo;const D0=drawP,W2=weapon2;let inHand=0;drawP=function(){const r=D0.apply(this,arguments);return r};
  weapon2=function(x,y,ang,w){if(w===6)inHand++;return W2.apply(this,arguments)};try{draw1()}finally{drawP=D0;weapon2=W2}
  rec('a trident still flying at the end is drawn in the hand, and the flight is kept',inHand>=1&&P.trO===fo,{inHand,kept:P.trO===fo});P.trO=null}
 /* 5b. the screen comes up a moment after the killing blow, with the hero frozen in whatever he was doing: mid-dash, mid-swing, in a
    double jump's flip, just hurt, walking, guarding. The Count's own fall brings the screen (as in play, which also clears the fight's sparks),
    and the hero on the throne is the same picture as a hero who stood still for as long */
 {const DT1=1/120,keys=()=>{for(const q in D)D[q]=0;for(const q in K)K[q]=0};
  const fight=w=>{setup({w});mode='play';keys();P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;B.s='idle';B.t=99;B.x=650;enemies=[];zones=[];eshots=[];for(let i=0;i<60;i++)step(DT1)};
  const run=s=>{for(let t=0;t<s;t+=DT1){B.s='idle';B.t=99;P.hp=P.mh;step(DT1)}};
  const fall=()=>{keys();B.s='dying';B.t=1e-4;for(let i=0;i<3&&mode!=='win';i++)step(DT1);T=100;for(let i=0;i<30;i++)draw1();
   const d=px(),o=[];for(let y=Math.round(118*k);y<Math.round(372*k);y++)for(let x=Math.round(290*k);x<Math.round(490*k);x++){const i=(y*cv.width+x)*4;o.push(d[i],d[i+1],d[i+2])}return o};
  const ST={dash:[.04,()=>{press('c');run(.04);rel('c')}],'second swing':[.35,()=>{press('e');run(.05);rel('e');run(.25);press('e');run(.05);rel('e')}],
   'double-jump flip':[.26,()=>{press('w');run(.12);rel('w');run(.08);press('w');run(.06);rel('w')}],hurt:[.05,()=>{hurtP(5);run(.05)}],walking:[.4,()=>{K.d=1;run(.4)}],guard:[.25,()=>{K.f=1;run(.25)}]};
  const bad={};let wn=0;for(const w of [1,6])for(const nm in ST){fight(w);run(ST[nm][0]);const a=fall();wn+=mode==='win';fight(w);ST[nm][1]();const b=fall();wn+=mode==='win';
   let n=0;for(let i=0;i<a.length;i+=3)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>40)n++;if(n)bad['w'+w+' '+nm]=n}
  rec('a hero frozen mid-dash, mid-swing, flipping, hurt, walking or guarding sits on the throne exactly like a resting one',!Object.keys(bad).length&&wn===24,{bad,wn})}
 /* 6. the panel names race, weapon with shield, and armor; all its lines fit in its box */
 {setup({w:6,race:'vampire',ar:['helm','chest'],she:'lng'});const F0=CanvasRenderingContext2D.prototype.fillText,tx=[];CanvasRenderingContext2D.prototype.fillText=function(t,x,y){tx.push([String(t),Math.round(y)]);return F0.apply(this,arguments)};
  try{draw1()}finally{CanvasRenderingContext2D.prototype.fillText=F0}
  const row=p=>tx.find(q=>q[0].indexOf(p)===0),rows=tx.filter(q=>q[1]>=100&&q[1]<=340&&/^(Time|Enemies|Damage|Chests|Skill|Race|Weapon|Armor|Perks|Relics)/.test(q[0]));out.data.rows=rows;
  rec('the panel names the race, the weapon with its shield and the armor worn',!!row('Race: '+RC.vampire.n)&&!!row('Weapon: '+WP[6].n+' + '+SH.lng.n)&&!!row('Armor: '+AR.helm.slot+', '+AR.chest.slot),rows.map(q=>q[0]));
  rec('all eleven lines of the panel fit inside its box',rows.length===11&&Math.max(...rows.map(q=>q[1]))<=324,{n:rows.length,last:Math.max(...rows.map(q=>q[1]))})}
 /* 7. the hero is put back as it was */
 {setup({w:6});P.x=321;P.y=210;P.f=-1;const sv=[P.x,P.y,P.f];draw1();rec('the hero\'s own position and facing are left as they were',P.x===sv[0]&&P.y===sv[1]&&P.f===sv[2],{now:[P.x,P.y,P.f]})}
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

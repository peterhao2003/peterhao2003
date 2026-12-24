/* the bow's G: the new arrow rain (block ra). Real keys (keydown / keyup on the page), the whole frame loop; what is measured is what the game's hurtFoe and dmg get, when, and the arrows in RAA.
   The rule: tapped, every enemy in front within 440 px is hurt once for 12; held, five more volleys fall to both sides within 560 px, 11 each for every enemy; the hurt comes exactly when the rain gets
   to him (0.27 s after loosing next to the hero, up to 0.42 s at the far end), which is also when "his" arrows stick in him; the last volley of a held rain ends with one giant arrow.
   The build before (live140) hurt everybody in the moment of loosing and had no arrows: it fails the first check and every check of the timing */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;const FPS=120,r3=v=>Math.round(v*1000)/1000;
 const NEW=typeof raLoose==='function'&&typeof RAV!=='undefined'&&typeof RAA!=='undefined';
 rec('this build has the new arrow rain (raLoose, the volleys RAV and the arrows RAA)',NEW,'none of them: the build before the update');
 const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 let ts=1e6;const frames=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/FPS;frame(ts);t+=1/FPS}};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 /* the game's own time: the sum of the steps the frame loop really took (a blow that lands holds the game still for a moment, hit-stop, and that is no time for the rain) */
 const S0=step;let gt=0;window.step=function(dt){gt+=dt;return S0(dt)};
 const H0=hurtFoe;let hl=[],now=0;window.hurtFoe=function(o,a,k){if(k==='A')hl.push({t:gt,a,o});return H0(o,a,k)};
 const D0=dmg;let dl=[];window.dmg=function(o,a,c,cr){dl.push({t:gt,a,o});return D0(o,a,c,cr)};
 /* a meadow 1600 wide, the hero at 800 looking right, zombies that stand where they are put (dx from him) */
 const DX=[-300,-100,60,250,430,545,600];
 const field=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[3]=1;SAVE.wl=[3,0];SAVE.dsel=1;save();keys();scErr='';startPlay();cut=null;fade=0;
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;fade=0;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.w=3;P.bo={};stats();P.crit=0;P.x=800;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.cds=P.cds.map(()=>0);
  return DX.map((dx,i)=>{const o=mk('zombie',P.x+dx,G,{});o.hp=o.mh=1e6;o.tm=99;o.__dx=dx;enemies.push(o);return o})};
 /* one use of G: held = the key stays down. Returns the hurts with the time since the volley that dealt them was loosed */
 const use=held=>{const L=field();hl=[];dl=[];now=0;const vol=[],stick=new Map(),seen=new Set();let big=0,bigX=null,maxA=0,hpB=L.map(o=>o.hp),early=0;
  frames(.3,()=>{for(const o of L){o.tm=99;o.s='idle';o.x=P.x+o.__dx}P.hp=P.mh});const mul=P.mul;hl=[];dl=[];
  const t0=gt;kev('keydown','g');
  frames(held?6.5:2.2,t=>{t=gt;P.hp=P.mh;P.x=800;for(const o of L){o.tm=99;o.s='idle';o.x=P.x+o.__dx;o.hp=o.mh}if(!held&&t>.06)kev('keyup','g');
   if(NEW){for(const V of RAV)if(!seen.has(V)){seen.add(V);vol.push({t0:t-V.t,h:V.h,R:V.R,x:V.x,f:V.f,last:V.last})}
    for(const a of RAA){if(a.big){if(!a.__c){a.__c=1;big++;bigX=a.x}}else if(a.o&&a.st&&!a.__c){a.__c=1;if(!stick.has(a.o))stick.set(a.o,[]);stick.get(a.o).push(gt)}}maxA=Math.max(maxA,RAA.length)}});
  kev('keyup','g');const left=NEW?RAA.length+RAV.length:0;keys();
  return{t0,L,vol,hl:hl.slice(),dl:dl.slice(),stick,big,bigX,maxA,left,mul}};
 const tap=use(0);
 /* ---- tapped ---- */
 {const h=tap.hl,by=dx=>h.filter(x=>x.o.__dx===dx),inR=[60,250,430],outR=[-300,-100,545,600];
  out.data.tap=h.map(x=>({dx:x.o.__dx,a:x.a,t:r3(x.t)}));out.data.tapVol=tap.vol.map(v=>({t0:r3(v.t0),h:v.h,R:v.R}));
  rec('tapped: every enemy in front within 440 px (60, 250, 430 px away) is hurt exactly once, with 12',inR.every(dx=>by(dx).length===1&&by(dx)[0].a===12),out.data.tap);
  rec('tapped: nobody behind the hero (100 and 300 px) and nobody past its reach (545 and 600 px) is hurt',outR.every(dx=>!by(dx).length),out.data.tap);
  {const g0=tap.vol.length?tap.vol[0].t0:0,first=h.length?Math.min(...h.map(x=>x.t)):-1;out.data.keyToHurt=r3(first-tap.t0);
  rec('tapped: from the key to the first hurt at least 0.45 s of game time pass (0.25 s to loose, then the flight): '+r3(first-tap.t0)+' s. Before the update the hurt came with the loosing',first>0&&first-tap.t0>=.45&&first-tap.t0<=.7,{key:tap.t0,first})}
  rec('tapped: the 12 are what reaches dmg(): three blows of 12, and nothing else of the bow',tap.dl.length===3&&tap.dl.every(x=>Math.abs(x.a-12)<1e-9),tap.dl.map(x=>x.a));
  rec('tapped: one volley, forward only, 440 px far',NEW&&tap.vol.length===1&&!tap.vol[0].h&&tap.vol[0].R===440,out.data.tapVol);
  if(NEW&&tap.vol.length){const v=tap.vol[0],w=dx=>.27+Math.min(1,Math.abs(dx)/v.R)*.15,d=inR.map(dx=>({dx,want:r3(w(dx)),got:by(dx)[0]?r3(by(dx)[0].t-v.t0):null}));out.data.tapWhen=d;
   rec('tapped: the hurt comes when the rain arrives, not when it is loosed: 0.27 s after loosing beside the hero and up to 0.42 s at the far end (each within 0.02 s of 0.27 + 0.15 x distance / reach)',d.every(x=>x.got!==null&&Math.abs(x.got-x.want)<=.02),d);
   rec('tapped: the nearer enemy is hurt before the farther one',d[0].got<d[1].got&&d[1].got<d[2].got,d);
   const s=inR.map(dx=>{const o=tap.L[DX.indexOf(dx)],l=tap.stick.get(o)||[];return{dx,n:l.length,first:l.length?r3(l[0]-v.t0):null,hurt:by(dx)[0]?r3(by(dx)[0].t-v.t0):null}});out.data.tapStick=s;
   rec('tapped: two or three arrows are meant for each of them and stick in him, the first within 0.03 s of the moment he is hurt',s.every(x=>x.n>=2&&x.n<=3&&x.hurt!==null&&Math.abs(x.first-x.hurt)<=.03),s);
   rec('tapped: no arrow is meant for those who are not hurt',outR.every(dx=>!(tap.stick.get(tap.L[DX.indexOf(dx)])||[]).length));
   rec('tapped: no giant arrow',tap.big===0,tap.big);
   rec('tapped: real arrows fall (more than 15 in the air or in the ground at once), and 2 s later none is left and no volley is pending',tap.maxA>15&&tap.left===0,{maxA:tap.maxA,left:tap.left})}
  else rec('tapped: the hurt comes when the rain arrives, not when it is loosed',false,'no volley in this build')}
 /* ---- held ---- */
 const held=use(1);
 {const h=held.hl,v=held.vol;out.data.heldVol=v.map(x=>({t0:r3(x.t0),h:x.h,R:x.R,last:x.last}));out.data.heldN=h.length;
  rec('held: six volleys in all: the tapped one first (forward, 440 px), then five to both sides, 560 px far',NEW&&v.length===6&&!v[0].h&&v.slice(1).every(x=>x.h===1&&x.R===560),out.data.heldVol);
  if(NEW&&v.length===6){
   const per=v.map((V,i)=>h.filter(x=>x.t>=V.t0+.2&&x.t<(v[i+1]?v[i+1].t0+.2:1e9)));
   const ok1=per[0].length===3&&per[0].every(x=>x.a===12);
   const both=[-300,-100,60,250,430,545],okH=per.slice(1).every(l=>l.length===6&&l.every(x=>x.a===11)&&both.every(dx=>l.filter(x=>x.o.__dx===dx).length===1));
   rec('held: its first volley is the tapped one (12 for the three in front)',ok1,per[0].map(x=>[x.o.__dx,x.a]));
   rec('held: each of the five others hurts every enemy within 560 px on both sides exactly once with 11 (those 300 and 100 px behind too), and never the one 600 px away',okH&&!h.some(x=>x.o.__dx===600),per.map(l=>l.map(x=>[x.o.__dx,x.a])));
   const late=[];per.slice(1).forEach((l,i)=>{const V=v[i+1];for(const x of l){const want=.27+Math.min(1,Math.abs(x.o.__dx)/560)*.15,got=x.t-V.t0;if(Math.abs(got-want)>.02)late.push({vol:i+2,dx:x.o.__dx,want:r3(want),got:r3(got)})}});
   rec('held: in every volley each enemy is hurt when the rain gets to him (0.27 s + 0.15 s x distance / reach after its loosing, within 0.02 s)',!late.length,late.slice(0,6));
   rec('held: only the last volley is marked as the end, and exactly one giant arrow falls',v.filter(x=>x.last).length===1&&v[5].last===1&&held.big===1,{last:v.map(x=>x.last),big:held.big});
   rec('held: the giant arrow comes down on the enemy nearest to the hero (60 px in front)',held.bigX!==null&&Math.abs(held.bigX-(800+60))<2,{bigX:held.bigX});
   rec('held: it deals nothing of its own: 3 x 12 and 5 x 6 x 11 are all the blows',held.dl.length===33&&Math.abs(held.dl.reduce((s,x)=>s+x.a,0)-(36+330))<1e-6,{n:held.dl.length,sum:held.dl.reduce((s,x)=>s+x.a,0)});
   rec('held: afterwards no arrow and no volley is left',held.left===0,held.left)}}
 /* ---- an enemy who dies from the rain, or leaves, takes his arrows with him; a new island starts with a clean sky ---- */
 if(NEW){const L=field();frames(.2,()=>{for(const o of L){o.tm=99;o.s='idle';o.x=P.x+o.__dx}});const gb=mk('goblin',P.x+150,G,{});gb.__dx=150;gb.hp=gb.mh=5;enemies.push(gb);L[2]=gb;kev('keydown','g');let died=-1,ghost=0,stuck=0;
  frames(1.2,t=>{P.hp=P.mh;for(const o of L){o.tm=99;if(!o.dead){o.s='idle';o.x=P.x+o.__dx}}if(t>.06)kev('keyup','g');if(died<0&&RAA.some(a=>a.o===gb))stuck=1;if((gb.dead||!enemies.includes(gb))&&died<0)died=t;if(died>=0&&t>died+.05&&RAA.some(a=>a.o===gb))ghost++});
  rec('an enemy killed by the rain (a goblin with 5 health; arrows were meant for him): no arrow stays hanging in the air where he stood',stuck&&died>0&&!ghost,{died,ghost,stuck});
  kev('keydown','g');frames(.05);P.cds=P.cds.map(()=>0);kev('keyup','g');P.sk0='';kev('keydown','g');frames(.3);kev('keyup','g');const n0=RAA.length+RAV.length;setupStage(6);cut=null;
  rec('a new island starts with no arrow in the air and no volley pending (there were '+n0+' things flying)',n0>0&&RAA.length===0&&RAV.length===0,{n0,a:RAA.length,v:RAV.length})}
 rec('no error in the page',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

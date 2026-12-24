/* the Simple screen's icons: each shows a picture of what its key does with the weapon in hand, the seconds left while it recharges, the
   player's key under it where there is a mouse (none on a touch screen), a flash of its outline when it is ready again, and there is room for five; the shield's icon counts from the throw, also while the shield flies, and is
   ready only when X can throw it again */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6;const play=sec=>{for(let t=0;t<sec;t+=1/60){ts+=1000/60;frame(ts)}};
 const fresh=(race,shield)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;for(const i of [0,1,2,3,4,5,6])SAVE.wf[i]=1;
  if(!SAVE.races.includes(race))SAVE.races.push(race);SAVE.race=race;if(shield){SAVE.shs.thr=1;SAVE.she='thr'}save();startPlay();cut=null;SG.fine=true;sgSet('hud','simple');isle()};
 const isle=()=>{setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;fade=0;enemies=[];eshots=[];P.x=400;P.y=G;P.on=true};
 const arm=w=>{P.w=w;stats();P.dg=2};
 /* what one drawing of the corner shows: the icons, the picture each used (a ready one is painted twice, its shadow first), the texts and the flashes (an outline larger than the plate) */
 const look=()=>{const r={ic:[],pic:[],tx:[],rings:0},i0=hdIcon,f=g.fillText,c0=circ,H0={};
  for(const k in HDG){H0[k]=HDG[k];HDG[k]=function(){r.pic[r.ic.length-1]=k;return H0[k].apply(this,arguments)}}
  g.fillText=function(t,x,y){r.tx.push({t:String(t),x,y});return f.apply(this,arguments)};
  circ=function(x,y,q){if(r.ic.length&&q>HDIR+4.5)r.rings++;return c0.apply(this,arguments)};   /* the tokens are round since 2.1.0, and so is the ring */
  hdIcon=function(x,y,v,c,gl){r.ic.push({x,y,v,c,gl});return i0.apply(this,arguments)};
  try{hdBars()}finally{hdIcon=i0;g.fillText=f;circ=c0;for(const k in H0)HDG[k]=H0[k]}return r};
 const nums=r=>r.tx.filter(o=>/^\d+$/.test(o.t)),keys=r=>r.tx.filter(o=>!/^\d+$/.test(o.t)).map(o=>o.t);
 fresh('human');
 /* 1. a picture per weapon */
 const want=w=>['sk'+w,'da',w===3?'airS':w===7?'airT':'air',w===4?'thD':w===6?'thT':w===7?'thA':'th'],badW=[];
 window.__srOn=1;SAVE.wf[7]=1;for(let w=0;w<8;w++){arm(w);const r=look();if(r.pic.join()!==want(w).join())badW.push([w,r.pic])}
 rec('each weapon shows its own skill, air attack and throw',!badW.length,badW);
 arm(4);P.dg=1;let r=look();rec('the daggers icon: one dagger thrown, still ready (one in hand)',r.ic[3].v>0&&r.pic[3]==='thD'&&!nums(r).length,{ic:r.ic[3],n:nums(r)});
 P.dg=0;r=look();rec('the daggers icon: both thrown, waiting (no seconds: they are picked up)',r.ic[3].v===0&&!nums(r).length,{ic:r.ic[3]});
 /* 2. every picture is its own and stays inside its disc */
 {const cv=document.createElement('canvas');cv.width=cv.height=40;const x=cv.getContext('2d'),hs={},badP=[];P.dg=2;
  for(const k of Object.keys(HDG)){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,40,40);x.setTransform(HDGS,0,0,HDGS,20,20);x.fillStyle=x.strokeStyle='#000000';x.lineWidth=1.5;x.lineCap='round';x.lineJoin='round';
   onto(x,()=>HDG[k]());const d=x.getImageData(0,0,40,40).data;let h=0,n=0,far=0;
   for(let i=0;i<1600;i++){const a=d[i*4+3];if(a>40){n++;h=(h*31+i)%1000000007;if(Math.hypot(i%40-19.5,Math.floor(i/40)-19.5)>HDIR-1)far++}}
   hs[k]=h;if(n<20||far)badP.push([k,n,far])}
  const ks=Object.keys(hs);out.data.pictures=ks.length;
  rec('all '+ks.length+' pictures differ from each other',new Set(ks.map(k=>hs[k])).size===ks.length,hs);
  rec('every picture paints something and stays inside its disc',!badP.length,badP)}
 /* 3. seconds while recharging */
 arm(0);P.cds[0]=3.2;P.dcd=.4;P.acd=1.5;P.ktk=2.01;r=look();
 rec('a recharging icon shows the seconds left, rounded up',nums(r).map(o=>o.t).join()==='4,1,2,3'&&nums(r).every((o,i)=>o.x===r.ic[i].x),{n:nums(r),ic:r.ic});
 P.cds[0]=0;P.dcd=0;P.acd=0;P.ktk=0;r=look();rec('a ready icon shows no number',!nums(r).length&&r.ic.every(i=>i.v===1),{n:nums(r)});
 arm(6);P.trQ=TRQ*.5;r=look();rec('the trident: seconds until it can be thrown again',nums(r).length===1&&+nums(r)[0].t===Math.ceil(TRQ*.5)&&r.pic[3]==='thT',{n:nums(r),pic:r.pic});P.trQ=0;
 /* 4. keys under the icons, none on a touch screen */
 arm(0);r=look();rec('with a mouse: the player\'s key under each icon, clear of its plate and inside the corner\'s picture',keys(r).join()===['g','c','r','q'].map(a=>SG.tiny[a]).join()&&r.tx.every((o,i)=>o.x===r.ic[i].x&&o.y-7>=r.ic[i].y+HDIR+3.2&&o.y<HUDP[0][3]-3),{keys:keys(r),tx:r.tx});
 SG.fine=false;r=look();rec('on a touch screen: no keys',!r.tx.length&&r.ic.length===4,{tx:r.tx});SG.fine=true;
 {const c=document.createElement('canvas').getContext('2d');c.font='bold 9px '+FB;const L=new Set(Object.values(SGTINY));
  for(const k of Object.keys(SGLAB).concat(['w','m','F12','Control','Alt','Meta','CapsLock','ContextMenu','Backquote']))L.add(sgLabel(k,1));
  const wide=[...L].map(t=>[t,c.measureText(t).width]).filter(a=>a[1]>30);out.data.keyNames=L.size;
  rec('every short key name fits under its icon unsqueezed ('+L.size+' names)',!wide.length,wide)}
 /* 5. the ring: none on arrival, one when a cooldown comes back, gone after 0.4 s; a weapon swap flashes nothing */
 isle();arm(0);r=look();rec('on arrival no icon flashes',r.rings===0,{rings:r.rings});
 P.acd=.1;look();play(.25);r=look();const rg=r.rings;play(.5);r=look();
 rec('when the air attack is back, a ring flashes once and fades',rg===1&&r.rings===0,{first:rg,later:r.rings});
 P.cds[0]=WP[0].cd;look();P.cds[1]=0;arm(1);r=look();rec('swapping to a weapon whose skill is ready flashes nothing',r.rings===0,{rings:r.rings});
 /* 6. the shield, and the vampire's own pictures */
 fresh('human',1);arm(0);r=look();rec('with the throwing shield: a fifth icon, its own picture and colour, key X',r.pic[4]==='sh'&&r.ic[4].c===HDC.sh&&keys(r)[4]===SG.tiny.x&&r.ic[4].x+HDIR+12<=HUDP[0][2],{pic:r.pic,ic:r.ic[4],keys:keys(r)});
 P.shcd=SHCD*.5;r=look();rec('a thrown shield coming back: seconds on its icon',nums(r).length===1&&nums(r)[0].x===r.ic[4].x,{n:nums(r)});P.shcd=0;
 /* while it flies too (a white arc runs round its icon then); ready only back in hand and cooled, what X accepts: a level-5 shield bouncing
    through five foes stays out longer than the 3 s. T is moved on so a ring from before has faded */
 {let fl=0;const f0=window.hdFly,rdy=()=>typeof shRdy==='function'&&shRdy();if(f0)window.hdFly=function(){fl++;return f0.apply(this,arguments)};
  try{T+=1;look();throwShield();const thrown=!!P.shOut;P.shcd=SHCD*.5;fl=0;r=look();
   rec('in flight: the seconds since the throw on its icon, its slice, and the white arc',thrown&&nums(r).length===1&&+nums(r)[0].t===Math.ceil(SHCD*.5)&&nums(r)[0].x===r.ic[4].x&&Math.abs(r.ic[4].v-.5)<1e-9&&fl===1,{thrown,n:nums(r),v:r.ic[4].v,fl});
   P.shcd=0;T+=1;fl=0;r=look();const nr=!rdy();throwShield();
   rec('still in flight after the 3 s: not ready (X does nothing), no number, no ring, the arc',thrown&&r.ic[4].v<.999&&!nums(r).length&&r.rings===0&&fl===1&&nr&&P.shcd===0,{v:r.ic[4].v,n:nums(r),rings:r.rings,fl,nr,shcd:P.shcd});
   P.shOut=null;fl=0;r=look();
   rec('back in hand after the 3 s: ready, one ring, no arc',r.ic[4].v===1&&r.rings===1&&fl===0&&rdy(),{v:r.ic[4].v,rings:r.rings,fl})}
  finally{if(f0)window.hdFly=f0;P.shOut=null;P.shcd=0}}
 fresh('vampire');arm(5);r=look();rec('a vampire with the rapier: the jump smash and the blood orbs',r.pic.join()==='sk5,da,airJ,thO',{pic:r.pic});
 P.kt=(P.ktM||P.kd)*.5;r=look();rec('the blood orbs recharging: seconds on the throw icon',nums(r).length===1&&nums(r)[0].x===r.ic[3].x,{n:nums(r)});
 /* 7. the game runs with all this on screen */
 P.kt=0;play(1);rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

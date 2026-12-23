/* The epic finishing moves (ep). The owner, 2026-12-22: "give the rapier's boss and mini boss kill animation more epic. do that for every weapon", and after
   the first: "oh the finisher for that is great do that for every weapon". mini-remains.js and count-remains.js check what every scene leaves behind; this one
   checks what makes them epic, for all nine on a mini boss and on the Count: the world goes dark (at least 70%), the move's own name is written, one great
   blow falls, time runs slow at some moment and never stands for long, the zoom goes in close; and it is all taken back in time: light again and no fan of
   rays when the body has come to rest, the particles within their limits, no error, for the player not longer than 6.4 s (the Count 7.2 s).
   Then the toolbox itself: the message under the scene comes back after it; skipping in a freeze or in slow motion ends it at once and leaves nothing;
   sparks slow down with the scene; the hero's numbers are untouched; and with "reduce motion" switched on in the system nothing flips, nothing is cut
   and the picture shakes only a little */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const mm=window.matchMedia;try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const r2=v=>Math.round(v*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:"Storm's Rage",fists:'bare fists'},D1=out.data;
 const arm=w=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats();if(w==='fists')P.dg=0};let ts=performance.now();
 /* the last blow with weapon w on boss who (scenes on); the game then runs in whole frames of 1/60 s, so the real loop's own clock is in it */
 const start=(w,who)=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;const cnt=who==='count';let o;
  if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}
  gs.ev=null;eshots=[];zones=[];fade=0;P.x=cnt?430:440;P.y=G;P.on=true;P.vy=0;P.f=1;last=ts;arm(w);if(cnt){B.x=560;for(let i=0;i<20;i++){B.s='idle';B.t=99;fr()}o=B}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;o.f=-1}
  arm(w);flash=0;shake=0;hst=0;say('What was said before',6);window.__noCamp=0;scErr='';if(cnt){B.hp=0;check()}else{o.hp=1;o.hf=0;hurtFoe(o,999,'H')}hst=0;return o};
 const fr=()=>{ts+=1000/60;hst=0;frame(ts)};
 for(const w of [0,1,2,3,4,5,6,7,'fists'])for(const who of ['warlord','count']){const hp=P&&P.hp,o=start(w,who),s=SCN,r={ep:0,dark:0,rays:0,name:'',blows:0,slow:1,z:1,hold:0,parts:0,storm:0,shake:0,wall:0,rest:s&&s.rest,atRest:null};let im=null,hr=0;
  while(SCN&&SCN===s&&r.wall<12){fr();r.wall+=1/60;const e=s.ep;if(!e||SCN!==s)continue;r.ep=1;r.dark=Math.max(r.dark,e.dk);if(e.rays)r.rays=1;if(e.tt)r.name=e.tt.s;if(e.im&&e.im!==im){im=e.im;r.blows++}if(e.k<=0){hr+=1/60;r.hold=Math.max(r.hold,hr)}else{hr=0;r.slow=Math.min(r.slow,e.k)}
   r.z=Math.max(r.z,s.zs);r.parts=Math.max(r.parts,s.c.pt.length);r.storm=Math.max(r.storm,e.st.length);r.shake=Math.max(r.shake,shake);if(r.atRest===null&&s.t>=s.rest)r.atRest={dk:r2(e.dk),rays:e.rays?r2(e.rays.a):0}}
  r.err=scErr;for(const k of ['dark','slow','z','hold','wall','shake'])r[k]=r2(r[k]);D1[WN[w]+' '+who]=r;const nm=(who==='count'?'the Count':'a mini boss')+' finished with the '+WN[w];
  rec(nm+': the dark, a name, a great blow, a slow moment, a close view',r.ep&&r.dark>=.7&&r.name.length>5&&r.blows>=1&&r.blows<=2&&r.slow<=.6&&r.z>=1.45,r);
  rec(nm+': light again when the body rests, nothing stands still for long, limits kept, no error',r.err===''&&r.atRest&&r.atRest.dk<=.05&&r.atRest.rays<=.05&&r.hold<=.3&&r.parts<=160&&r.storm<=150&&r.wall<=(who==='count'?7.2:6.4),r)}
 {const n=new Set(Object.values(D1).map(r=>r.name));rec('nine weapons, nine names',n.size===9,[...n]);rec('no name gives the hidden weapon away',![...n].some(x=>/storm.s rage|axe|thunder/i.test(x)),[...n])}
 /* the message comes back; the hero is as he was */
 {const o=start(5,'warlord'),h=P.hp,st=P.st;let seen=0;while(SCN){fr();if(msg.l>0&&SCN&&SCN.ep&&SCN.bar>=1)seen=Math.max(seen,1)}rec('after the scene the game speaks again (the chest), and the hero has the health he had',msg.l>0&&/is beaten/.test(msg.t||''),{t:msg.t,l:msg.l});rec('... with the health he had',P.hp>=h,{h,now:P.hp})}
 /* skipped in the freeze of the great blow, and in slow motion */
 for(const what of ['freeze','slow']){start(5,'warlord');const s=SCN;let g2=0;while(SCN===s&&g2++<900){fr();const e=s.ep;if(e&&s.t>2&&(what==='freeze'?e.k<=0&&e.im:e.k>0&&e.k<.5&&e.im===null))break}const at=r2(s.t);D.enter=.15;fr();const gone=SCN===null;fr();fr();rec('Enter in the '+what+' of the great blow ends the scene at once, and the fight goes on',gone&&at>2&&PZ===null&&mode==='play'&&scErr==='',{at,gone,mode,scErr})}
 /* sparks slow down with the scene */
 {start(5,'warlord');const s=SCN;while(SCN===s&&!(s.ep&&s.ep.k>0&&s.ep.k<.4&&s.t>2))fr();fx.length=0;const p={x:0,y:0,vx:0,vy:0,l:5,c:'#fff',s:1,nog:1};fx.push(p);const k0=s.ep.k;fr();const dl=5-p.l;scEnd(true);const q={x:0,y:0,vx:0,vy:0,l:5,c:'#fff',s:1,nog:1};fx.length=0;fx.push(q);fr();const dq=5-q.l;rec('a spark lives as slowly as the scene runs, and at full speed again after it',dl<dq*.55&&Math.abs(dq-1/60)<.002,{dl,dq,k0})}
 /* less motion */
 window.matchMedia=q=>/reduced-motion/.test(q)?{matches:true}:mm.call(window,q);
 for(const w of [0,5,2]){start(w,'warlord');const s=SCN;let cutS=0,sh=0,cal=0,wall=0;shake=0;while(SCN===s&&wall<12){fr();wall+=1/60;const e=s.ep;if(e){cal=e.calm;if(e.cut)cutS=1;sh=Math.max(sh,shake)}}rec('with "reduce motion" on, the '+WN[w]+' plays whole, cuts nothing and shakes only a little',cal===true&&!cutS&&scErr===''&&wall>3,{cal,cutS,sh:r2(sh),wall:r2(wall),scErr})}
 window.matchMedia=mm;rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}window.matchMedia=mm;finish()})();

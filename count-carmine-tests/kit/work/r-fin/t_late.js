window.__rfB=['count'];window.__rfAT=[3.6,3.8,3.95,4.05,4.15,4.3];   /* r-fin: Enter late in the Count's longer scenes */
/* r-fin: Enter pressed at many moments of every finisher (window.__rfW weapons; bosses warlord, golem, Count). After each: the game is exactly as with scenes off
   (digest), and nothing is left behind: no scene, no pose, no error, no hidden boss, the hero on the floor inside the world, both daggers back (fists),
   the trident given back. Also: no 'E' prompt is drawn while a scene runs (a dagger stuck in the boss, the daggers scene). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;const DT=1/120,sc=()=>!!SCN;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const arm=(w,o)=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x+300,y:G-40,vx:900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x-150,y:G-2,vy:0,on:true})}}
  else if(w==='dag1'){SAVE.wf[4]=1;P.w=4;stats();P.dg=1;o.stuck=1}   /* one dagger stuck in the boss */
  else{SAVE.wf[w]=1;P.w=w;stats();if(w===4)P.dg=2}};
 const mini=(t,w)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=430;P.y=G;P.on=true;P.vy=0;P.f=1;arm(w,o);return o};
 const castle=w=>{fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=480;P.y=G;P.on=true;P.f=1;arm(w,B);return B};
 let draws=0;let prN=0;{const ft=g.fillText;g.fillText=function(t){if(SCN&&/^E  /.test(String(t)))prN++;return ft.apply(this,arguments)}}   /* a prompt painted during a scene */
 /* draws the screen once and says whether the original prompt painter ran (it fills a box: count fillText of the text) */
 const shown=txt=>{let n=0;const ft=g.fillText;g.fillText=function(t){if(String(t).indexOf(txt)>=0)n++;return ft.apply(this,arguments)};try{draw()}finally{g.fillText=ft}return n>0};
 const tick=()=>{step(DT);if(sc()&&(++draws%5===0)){T+=DT*5;draw()}};
 const dsum=()=>P.dg+drops.length+knives.filter(k=>k.dag).length+(B?B.stuck||0:0)+enemies.reduce((n,o)=>n+(o.stuck||0)+(o.loot||0),0);
 const dgM=o=>({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,es:eshots.length,zn:zones.length,tm:timers.length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0,hp:P.hp,dg:P.w===4?dsum():0});
 const dgC=()=>({mode,races:SAVE.races.slice(),perks:SAVE.perks.slice(),wf5:SAVE.wf[5]|0,tier:SAVE.tier|0,nr:newRace,np:newPerk,nw:newWeap,nt:newTier,es:eshots.length,zn:zones.length,tm:timers.length,hp:P.hp,dg:P.w===4?dsum():0});
 const WS=window.__rfW||[0,1,2,3,4,5,6,'fists'],AT=window.__rfAT||[.02,.3,.9,1.6,2.3,2.9,3.35];
 for(const w of WS)for(const b of (window.__rfB||['warlord','golem','count'])){
  let off=null;
  for(const at of [-1].concat(AT)){
   const o=b==='count'?castle(w):mini(b,w);o.hp=1;if(at>=0)window.__noCamp=0;scErr='';prN=0;
   hurtFoe(o,999,'H');const st=sc();let t=0,dur=0,skipped=0,te=st?-1:0,minx=1e9,maxx=-1e9;
   while(t<(b==='count'?14:6)){if(sc()){dur+=DT;if(at>=0&&dur>=at&&!skipped){press('enter');skipped=1}if(PZ){const x=P.x+(PZ.x||0);minx=Math.min(minx,x);maxx=Math.max(maxx,x)}}
    tick();t+=DT;if(K.enter)rel('enter');if(te<0&&!sc())te=t;if(b==='count'?mode==='win':(te>=0&&t>te+1.5))break}
   window.__noCamp=1;
   const d=b==='count'?dgC():dgM(o),tag=w+' '+b+(at<0?' off':' enter@'+at);
   if(at<0){off=d;rec(tag+': no scene with scenes off',!st,{});continue}
   rec(tag+': scene started and ended',st&&!sc(),{st,dur});
   const sd=JSON.stringify(d),so=JSON.stringify(off);rec(tag+': same outcome as scenes off',sd===so,{d,off});
   rec(tag+': nothing left (PZ, SCN, error, zoom)',PZ===null&&!SCN&&!scErr,{PZ,err:scErr});
   rec(tag+': hero inside the world, on a floor',P.x>=15&&P.x<=WW-15&&(P.on||mode==='win')&&P.y<=G+1,{x:P.x,y:P.y,on:P.on,WW});
   rec(tag+': hero pose stayed inside the world',minx>=10&&maxx<=WW-10,{minx,maxx});
   if(b!=='count')rec(tag+': the boss is not left hidden',!o.inv,{inv:o.inv});else rec(tag+': skipped: the Count is shown for his dying',B.scGone===(dur<at+.01?1:0)||B.scGone===0,{g:B.scGone,dur});
   if(w==='fists'||w==='dag1')rec(tag+': both daggers back',w==='fists'?P.dg===2:dsum()===2,{dg:P.dg,n:dsum()});
   if(w===6)rec(tag+': no thrown trident left',!P.trO,{});
   rec(tag+': no E prompt during the scene',prN===0,{prN})}}
 /* the prompts still show outside scenes: the chest after a finisher, and a stuck dagger during a scene is not shown */
 {const o=mini('warlord',0);o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');let n=0;while(SCN&&n<1200){step(DT);n++}for(let i=0;i<240;i++)step(DT);window.__noCamp=1;
  const ch=chests[0];if(ch){P.x=ch.x;P.y=ch.y;P.on=true}rec('after a finisher, "E open" shows at the chest',!!ch&&shown('E  open'),{ch:!!ch})}
 {const o=mini('duelist','dag1');P.x=o.x-40;rec('"E pull dagger" shows next to a boss with a dagger in it (no scene)',shown('pull dagger'),{});
  o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');let seen=0,n=0;while(SCN&&n<1200){step(DT);n++;P.x=o.x-40;if(n%10===0&&shown('pull dagger'))seen++}window.__noCamp=1;
  rec('"E pull dagger" never shows during the daggers finisher, even with the hero right next to the boss',seen===0,{seen,n})}
 out.data.draws=draws;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

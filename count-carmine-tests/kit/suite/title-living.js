/* title-living: the living title page (the tl block; the owner, 2026-12-25: "the title of the game can you make it so that it's dramatic and has life in it
   maybe show some mini boss, hydra or smth"). The scene is a function of one clock, so: every visitor has its turn, one at a time, and is gone at both ends of
   its turn (the loop joins); a whole loop paints without an error and changes nothing of the game; the clock stands while a menu or a panel covers the scene
   and when no motion is wanted, and then one kept picture is shown; far lightning comes at most once in four seconds; no dice are rolled; the menu stands
   clear of the visitors; and a picture does not cost much more time than the old title page did. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6;const fr=()=>{ts+=1000/60;frame(ts)},run=sec=>{for(let t=0;t<sec-1e-9;t+=1/60)fr()};
 localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;run(.2);toTitle();run(.3);
 rec('the title page is up and the new scene is switched on',mode==='title'&&typeof tlDraw==='function'&&TLS.on===1,{mode});
 /* the clock runs with the game's */
 {const a=TLS.t;run(.5);rec('the clock of the scene runs: half a second in half a second',Math.abs(TLS.t-a-.5)<.05,{a,b:TLS.t})}
 /* every visitor: its turn, there in the middle, gone at both ends */
 {const bad=[];TLN.forEach((k,i)=>{const m=tlWho(i*TLD+4.2),a=tlWho(i*TLD+.01),b=tlWho(i*TLD+TLD-.01);if(m.k!==k||m.p<.99||a.p!==0||b.p!==0||a.k!==k||b.k!==k)bad.push([k,m.k,m.p,a.p,b.p])});
  rec('eight visitors (six mini bosses, the Hydra, the Count), each there in the middle of its turn and gone at both ends',TLN.length===8&&!bad.length&&TLD>=6&&TLD<=9,{bad,TLD});
  rec('the loop joins: the end of the last turn and the start of the first are the same empty stage',tlWho(TLCY-.001).p===0&&tlWho(TLCY+.001).p===0&&tlWho(TLCY+4.2).k===TLN[0],{})}
 /* a whole loop paints, and the game is as it was */
 {const sig=()=>JSON.stringify([mode,enemies.length,!!B,Math.round(P.x),P.hp,P.w,wv,TS.view,fx.length,pops.length]),s0=sig();let n=0;TLS.err='';
  for(let t=0;t<TLCY;t+=.2){TLS.t=t;TLS.T0=-1;fr();n++}
  rec('a whole loop is painted without an error',!TLS.err&&!(window.__errs||[]).length&&n>=300,{err:TLS.err,errs:window.__errs,n});
  rec('painting the loop changes nothing of the game',sig()===s0,{s0,s1:sig()})}
 /* the same moment painted twice is the same picture: nothing in it, the borrowed painters included, rolls dice or keeps count */
 {const bad=[];TLN.forEach((k,i)=>{const pic=()=>{TLS.t=i*TLD+4.4;TLS.T0=-1;TLS.vT=-9;draw();return cv.toDataURL()},T0=T,a=pic();T=T0;const b=pic();T=T0;if(a!==b||a.length<5000)bad.push(k)});
  rec('every visitor: the same moment painted twice gives the same picture',!bad.length,{bad})}
 /* no dice */
 {const fs=[tlWho,tlBuild,tlSkyPic,tlCloudPic,tlCastlePic,tlSeaPic,tlNearPic,tlBridgePic,tlFlame,tlKnight,tlFoe,tlBolt,tlHydra,tlRings,tlCount,tlCoM,tlCoGl,tlCoSk,tlCoSe,tlBats,tlBat,eyeSlit,tlVis,tlScene,tlDraw,tlRock,tlFree],bad=fs.filter(f=>/rnd\(|Math\.random|getImageData|shadowBlur/.test(String(f))).map(f=>f.name);
  rec('the scene rolls no dice and reads no pixels',!bad.length,{bad})}
 /* lightning: seldom */
 {let last=-99,min=99,c=0;for(let t=0;t<400;t+=.02){const n=Math.floor(t/9),v=t-n*9-(2+hsh(n,5)*5);if(v>=0&&v<.5){if(t-last>1){if(last>-90)min=Math.min(min,t-last);c++}last=t}}
  rec('far lightning: at least four seconds between two bolts',min>=4&&c>20,{min,c})}
 /* covered by the camp menu or a panel: the clock stands, one kept picture */
 {TLS.t=12.2;TLS.T0=-1;run(.1);openMenu();const a=TLS.t;run(.5);const b=TLS.t,k=TLS.snK,sn=TLS.sn;run(.2);
  rec('the camp menu covers it: the clock stands and one kept picture is shown',menuOpen&&b===a&&!!sn&&TLS.snK===k&&TLS.sn===sn,{a,b});
  closeMenu();run(.3);rec('the menu closes: the clock goes on',TLS.t>a+.2&&TLS.t<a+.4,{a,t:TLS.t});
  TS.view='saves';renderTitle();const c=(run(.05),TLS.t);run(.5);rec('the Saves panel covers it: the clock stands',TLS.t===c,{c,t:TLS.t});TS.view='menu';renderTitle();run(.1)}
 /* no motion wanted */
 {TLS.still=1;run(.1);const a=TLS.t,k=TLS.snK,v=TLS.vT;run(.6);
  rec('less motion: one still picture (the Count behind his castle), nothing is painted again',TLS.t===a&&TLS.snK===k&&TLS.vT===v&&k.endsWith('/'+TLST)&&tlWho(TLST).k==='count'&&tlWho(TLST).p===1,{a,t:TLS.t,k});TLS.still=0;run(.1)}
 /* the menu stands clear of the visitors' layer */
 {const r=cv.getBoundingClientRect(),m=$('tmain').getBoundingClientRect(),u=800/r.width,R=(m.right-r.left)*u,Bm=(m.bottom-r.top)*u,Tp=(m.top-r.top)*u;out.data.menu={right:Math.round(R),top:Math.round(Tp),bottom:Math.round(Bm),win:[innerWidth,innerHeight]};
  const cl=Object.values(TLM).every(d=>d.x-R>150);rec('the menu ends left of the stage: every giant stands at least 150 units right of it',R>0&&R<345&&cl,out.data.menu)}
 /* the island behind is still there for whatever needs it */
 rec('the island behind the title is still set up',!!gs&&typeof CUR==='object'&&mode==='title',{});
 /* on a sharp screen the visitors are painted as sharp as the castle round them (they had 2 dots to a unit where the screen has 2.5, so the Count's face looked soft) */
 {const k=[S,cv.width,cv.height],put=(s,w,h)=>{S=s;cv.width=w;cv.height=h;dirty=true;tlBuild()};let q=0,m=0;try{put(2.5,2000,1125);q=TLS.L.c.width/TLW;m=TLS.M.c.width/TLW}finally{put(...k)}
  rec('on a sharp screen the visitors are painted as sharp as the castle round them',q>=2.5&&m>=2.5,{q,m})}
 /* time for one picture, against the old title page (the same window) */
 {const ms=(t0,n)=>{const a=[];for(let i=0;i<n;i++){if(t0!==null){TLS.t=t0+i/60;TLS.T0=-1}ts+=1000/60;T+=1/60;const q=performance.now();draw();a.push(performance.now()-q)}a.sort((x,y)=>x-y);return Math.round(a[Math.floor(n/2)]*100)/100};
  TLS.on=0;ms(null,20);const old=ms(null,90);TLS.on=1;ms(4,20);const mini=ms(4,90),hyd=ms(52.5,90),cnt=ms(60,90),gap=ms(.1,60);
  out.data.ms={old,mini,hydra:hyd,count:cnt,empty:gap,S,cv:[cv.width,cv.height]};
  rec('a picture of the new title costs no more than twice the old one, or under 6 ms',Math.max(mini,hyd,cnt)<=Math.max(6,old*2),out.data.ms)}
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

/* trophies on the victory screen (the owner, 2026-12-25: "I want a tropie system. every single time you beat count on any difficulty you get a trophie, the trophie will place next to the throne on the wine
   screen. you can click on them and it shows every your best time, damage and mode"). One per difficulty in SAVE.tro.
   The Count is beaten by the rules (his last blow), the victory screen comes by itself; clicks are the whole chain a mouse sends (pointerdown, mousedown, pointerup, mouseup, click) on the canvas, keys are
   key events; what a plate says is read from the text the screen really draws. A click on a trophy, or beside one, never leaves the screen; a click anywhere else still does (the old way on).
   The build before (live140) has no trophies: it fails the first check, and there a click where the trophies stand leaves the victory screen */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;const DT=1/120;
 const NEW=typeof troWin==='function'&&typeof troClean==='function'&&typeof troJoin==='function'&&typeof TROX!=='undefined';
 rec('this build has the trophies (troWin, troClean, troJoin)',NEW,'none: the build before the update');
 const TX=NEW?TROX:[536,602,668,734],TY=NEW?TROY-40:G-37;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 let ts=1e6;const frames=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}};
 const hit=k=>{kev('keydown',k);frames(2/60);kev('keyup',k);frames(2/60)};
 const mev=(t,x,y)=>{const r=cv.getBoundingClientRect(),e={button:0,buttons:t==='mousedown'||t==='pointerdown'?1:0,clientX:r.left+x*r.width/800,clientY:r.top+y*r.height/450,bubbles:true,cancelable:true,pointerType:'mouse'};cv.dispatchEvent(/^(click|pointer)/.test(t)?new PointerEvent(t,e):new MouseEvent(t,e))};
 const click=(x,y)=>{mev('pointerdown',x,y);mev('mousedown',x,y);frames(2/60);mev('pointerup',x,y);mev('mouseup',x,y);mev('click',x,y);frames(.5)};
 /* the words the screen draws in one frame */
 const words=()=>{const l=[],f=g.fillText;g.fillText=function(s){l.push(String(s));return f.apply(this,arguments)};try{draw()}finally{g.fillText=f}return l};
 /* a won run on difficulty d with weapon w: the Count gets his last blow by the rules, the screen comes by itself. time, dealt, taken: what the run's counters say at that moment */
 const win=(d,w,o)=>{o=o||{};if(!o.keep){localStorage.clear();readSave(1);cleanSave();readRun(1)}for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.wl=[w,w?0:1];SAVE.dsel=d;if(o.save)o.save();save();keys();scErr='';startPlay();cut=null;fade=0;
  setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;let n=0;while(B&&B.s==='intro'&&n++<900)step(DT);P.w=w;stats();P.hp=P.mh;
  ST.time=o.time||1000;ST.dealt=o.dealt||5000;ST.taken=o.taken||300;const st={t:ST.time,dl:ST.dealt,tk:ST.taken};
  B.hp=1;hurtFoe(B,9999,'H');let t=0;frames(20,()=>{P.hp=P.mh;ST.time=st.t;ST.taken=st.tk;return mode==='win'});frames(.2);return mode==='win'};
 /* ---- 1. the first win ---- */
 const w1=win(1,2,{time:2215.4,dealt:48211.3,taken:1022.2});
 rec('the Count falls on Normal and the victory screen comes',w1&&mode==='win',{mode});
 const t1=SAVE.tro&&SAVE.tro[1];out.data.first=t1;
 rec('the save holds one trophy, for Normal: won once, the time 2215 s, the weapon (axe) and race of that run, the damage dealt and taken as whole numbers',NEW&&t1&&Object.keys(SAVE.tro).join()==='1'&&t1.n===1&&t1.t===2215&&t1.w===2&&t1.rc==='human'&&Math.abs(t1.dl-ST.dealt)<=1&&t1.dl>=48211&&t1.tk===1022,{tro:SAVE.tro,dealt:ST.dealt});
 rec('it is written to the browser\'s storage at once (read back from there)',NEW&&(()=>{const j=JSON.stringify(SAVE.tro);readSave(1);cleanSave();return JSON.stringify(SAVE.tro)===j&&!!SAVE.tro[1]})(),SAVE.tro);
 /* ---- 2. clicks ---- */
 frames(1.5);
 {const L=[];for(let d=0;d<4;d++){click(TX[d],TY);L.push({d,mode,open:NEW&&TRO?TRO.open:null});if(mode!=='win')break}out.data.clicks=L;
  rec('a click on each of the four trophy places (won or still under its cloth) opens its plate and never leaves the victory screen',L.length===4&&L.every(q=>q.mode==='win'&&q.open===q.d),L)}
 if(mode==='win'&&NEW){
  const w=words();out.data.plateNotWon=w.filter(s=>/won|Mode|God/.test(s));
  rec('the plate of a trophy not won yet says so, and names its mode (God)',w.join('').includes('Not won yet')&&w.includes(DIFN[3]),w.slice(-12));
  click(TX[1],TY);const wp=words();out.data.plate=wp.slice(-18);
  rec('the plate of the Normal trophy shows the mode, how often it was won, the best time ('+fmt(2215)+'), the damage dealt and taken, the weapon and the race',TRO.open===1&&['Mode',DIFN[1],'Times won','1','Best time',fmt(2215),'Most damage dealt','Least damage taken','1,022',WP[2].n,RC.human.n].every(s=>wp.includes(String(s)))&&wp.includes(SAVE.tro[1].dl.toLocaleString('en-US'))&&SAVE.tro[1].dl>=48211,wp.slice(-18));
  click(TX[1],TY);rec('a second click on the same trophy shuts its plate; still the victory screen',TRO.open===-1&&mode==='win',{open:TRO.open,mode});
  click((TX[0]+TX[1])/2,TY);click(TX[3]+25,TY-30);click(505,TY);rec('clicks between two trophies, beside the last one and just left of the first: nothing opens, nothing starts',mode==='win'&&TRO.open===-1,{mode,open:TRO.open});
  click(TX[2],TY);click(200,200);rec('with a plate open a click somewhere else on the screen only shuts the plate',mode==='win'&&TRO.open===-1,{mode,open:TRO.open});
  /* ---- 3. keys ---- */
  const K4=[];for(let i=1;i<=4;i++){hit(''+i);K4.push(TRO.open)}rec('the keys 1 to 4 open the four plates',K4.join()==='0,1,2,3'&&mode==='win',K4);
  hit('4');rec('the same key again shuts it',TRO.open===-1&&mode==='win',TRO.open);
  hit('2');hit('Enter');const e1=[TRO.open,mode];hit('2');hit('Tab');const e2=[TRO.open,mode];
  rec('with a plate open Enter and Tab shut the plate and do not leave the screen',e1.join()==='-1,win'&&e2.join()==='-1,win',{e1,e2});
  rec('the screen tells how: "Click a trophy to read its plate"',words().includes('Click a trophy to read its plate'));
  click(200,200);rec('with no plate open a click elsewhere leaves the victory screen as before (to the title)',mode==='title',{mode})}
 else if(mode==='win'){click(200,200)}
 /* ---- 4. more wins: one per difficulty, the better value of each kept ---- */
 if(NEW){
  win(1,3,{keep:1,time:3000,dealt:90000,taken:2000});const a=clone(SAVE.tro[1]);
  rec('a slower second win on Normal: won twice; the best time and the weapon of the fastest run stay (2215 s, axe); the most damage dealt rises, the least damage taken stays',a.n===2&&a.t===2215&&a.w===2&&a.dl>=90000&&a.tk===1022,a);
  win(1,5,{keep:1,time:1500,dealt:100,taken:50});const b=clone(SAVE.tro[1]);
  rec('a faster third win with the rapier: three wins, best time 1500 s with the rapier, least damage taken 50, most damage dealt unchanged',b.n===3&&b.t===1500&&b.w===5&&b.tk===50&&b.dl===a.dl,b);
  win(3,0,{keep:1,time:4000,dealt:7,taken:9});
  rec('a win on God adds a second trophy and leaves the Normal one alone',Object.keys(SAVE.tro).join()==='1,3'&&SAVE.tro[3].n===1&&SAVE.tro[3].t===4000&&JSON.stringify(SAVE.tro[1])===JSON.stringify(b),SAVE.tro);
  rec('on the screen the trophy just won is the one of the difficulty played (God)',TRO&&TRO.k===3&&TRO.first===true,TRO&&{k:TRO.k,first:TRO.first});
  /* a defeat gives none */
  {const n0=JSON.stringify(SAVE.tro);startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;P.hurt=0;P.hp=0;mode='lose';frames(.3);rec('a lost run changes no trophy',JSON.stringify(SAVE.tro)===n0&&mode==='lose',{mode})}
  /* ---- 5. two copies of a save: the better of each value ---- */
  {const A={0:{n:3,t:1911,w:0,rc:'human',dl:31200,tk:410},2:{n:1,t:3010,w:7,rc:'vampire',dl:90500,tk:1500}},Bq={0:{n:5,t:2500,w:3,rc:'sylph',dl:60000,tk:100},1:{n:1,t:2400,w:3,rc:'sylph',dl:40100,tk:900}},j=troJoin(A,Bq);
   rec('troJoin: wins max (5), time min with ITS weapon and race (1911, sword, human), damage dealt max (60000), damage taken min (100); a trophy only one side has is kept',j[0].n===5&&j[0].t===1911&&j[0].w===0&&j[0].rc==='human'&&j[0].dl===60000&&j[0].tk===100&&j[1].t===2400&&j[2].w===7&&Object.keys(j).join()==='0,1,2',j);
   rec('troJoin changes neither of its two sides and gives the same both ways round',A[0].n===3&&Bq[0].n===5&&JSON.stringify(troJoin(Bq,A))===JSON.stringify(j));
   localStorage.clear();readSave(1);cleanSave();SAVE.tro=clone(A);const other=clone(SAVE);other.tro=clone(Bq);other.t=1;mergeSave(other);
   rec('joining two saves (mergeSave) joins their trophies the same way',JSON.stringify(SAVE.tro)===JSON.stringify(j),SAVE.tro)}
  /* ---- 6. old and broken saves ---- */
  {localStorage.clear();readSave(1);delete SAVE.tro;cleanSave();rec('a save from before the update (no tro) becomes one with no trophies',JSON.stringify(SAVE.tro)==='{}',SAVE.tro);
   const J=[null,7,'x',[],[1,2],{0:null,1:5,2:'a',3:[]},{0:{n:0,t:5}},{1:{n:-3}},{9:{n:1,t:1}},{'-1':{n:1}},{0:{n:NaN,t:1}},{0:{n:Infinity,t:Infinity,dl:-5,tk:1e99,w:99,rc:'dragon'}},{2:{n:'3',t:'12'}},{1:{n:2.6,t:-9,w:-1,rc:null,dl:null,tk:undefined}}];
   const R=J.map(x=>{try{return JSON.stringify(troClean(x))}catch(e){return'THROWS '+e}});out.data.clean=R;
   const good=R.every(s=>!/THROWS/.test(s))&&R.every(s=>{const o=JSON.parse(s);return Object.keys(o).every(d=>['0','1','2','3'].includes(d)&&o[d].n>=1&&Number.isInteger(o[d].n)&&o[d].t>=0&&Number.isFinite(o[d].t)&&WP[o[d].w]&&RC[o[d].rc]&&RC[o[d].rc].n&&o[d].dl>=0&&(o[d].tk>=0||o[d].tk===-1)&&Number.isFinite(o[d].dl)&&Number.isFinite(o[d].tk))});
   rec('troClean makes something sound of '+J.length+' broken values: only the difficulties 0 to 3, whole wins of at least 1, finite numbers (least damage taken -1: not known), a weapon and a race that exist; never an error',good,R);
   rec('and what was never won gives no trophy (nothing, a number, wins of 0 or less, difficulty 9)',[0,1,2,3,6,7,8,9,10].every(i=>R[i]==='{}'),R);
   /* a broken tro in a save file, then the victory screen with every plate open */
   const bad={1:{n:4},3:{n:2,t:1e9,w:42,rc:'toString',dl:'x',tk:-1},7:{n:1}};const ok=win(2,6,{save:()=>{SAVE.tro=bad}});let threw='';const got=[];
   try{for(let d=0;d<4;d++){hit(''+(d+1));got.push(words().length)}}catch(e){threw=String(e)}
   rec('a save with a broken tro: the run is won, the screen and all four plates draw without an error, and the new trophy (Hard) is there beside the two kept ones',ok&&!threw&&Object.keys(SAVE.tro).join()==='1,2,3'&&SAVE.tro[2].n===1&&got.length===4&&!(window.__errs||[]).length,{threw,tro:SAVE.tro,errs:(window.__errs||[]).slice(0,2)})}}
 rec('no error in the page',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

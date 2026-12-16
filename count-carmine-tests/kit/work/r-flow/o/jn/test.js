(function(){
/* r-flow test library: drives the REAL frame loop (frame(ts) at 60 fps, as film-lib.js does) WITHOUT window.__noCamp, with scripted and seeded input.
   build.sh concatenates this file and one test body (t/*.js) into one run.sh test. The page is seeded.html (Math.random seeded: __reseed(n)). */
const out={steps:[],data:{},log:[]};let nOK=0;
const rec=(name,ok,info)=>{if(ok){nOK++;if(!window.__quiet)out.steps.push({name,ok:true})}else out.steps.push({name,ok:false,info})};
function finish(){out.data.ok=nOK;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
/* my own decisions: a seeded generator separate from the game's */
let rwS=12345;const R=()=>{rwS=rwS+0x6D2B79F5|0;let t=Math.imul(rwS^rwS>>>15,1|rwS);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const RI=n=>Math.floor(R()*n);
/* every sound the game asks for, with the game clock */
const SL=[];{const s0=sfx;sfx=function(n,o){SL.push([n,FN,mode]);return s0(n,o)}}
let TS0=1e6,FN=0,LBL='',ERRS=[],nanSeen=0;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const fin=v=>typeof v!=='number'||Number.isFinite(v);
function nanWalk(){
 const bad=[];const chk=(o,p)=>{if(!o)return;for(const k in o){const v=o[k];if(typeof v==='number'&&!Number.isFinite(v)&&v!==Infinity)bad.push(p+'.'+k)}};
 chk(P,'P');if(B)chk(B,'B');if(!fin(cam)||!fin(camY))bad.push('cam');enemies.forEach((e,i)=>{if(!fin(e.x)||!fin(e.y)||!fin(e.hp))bad.push('e'+i+':'+e.t)});
 if(gs)chk(gs,'gs');return bad}
/* one real frame; errors thrown by it are logged with the step label */
function F1(){TS0+=1000/60;FN++;try{frame(TS0)}catch(e){ERRS.push(LBL+': '+String(e&&e.stack||e).slice(0,300))}
 if(scErr){ERRS.push(LBL+': scErr '+scErr.slice(0,300));scErr=''}
 if(nanSeen<5){const b=nanWalk();if(b.length){nanSeen++;ERRS.push(LBL+': NaN '+b.slice(0,6).join(','))}}}
/* play sec seconds of real frames; each(t) before every frame, true stops */
function play(sec,each){let t=0;while(t<sec-1e-9){if(each&&each(t)===true)return t;F1();t+=1/60}return t}
/* wait until cond() (checked before each frame), at most sec; returns true if it came, logs a stuck state if not */
function until(cond,sec,what){let t=0;while(t<sec){if(cond())return true;F1();t+=1/60}if(cond())return true;stuck(what);return false}
function stuck(what){rec('STUCK: '+what+' ['+LBL+']',false,state())}
const tapK=k=>{press(k);F1();rel(k)};
function state(){return{mode,wv,goal:CUR&&CUR.goal,cut:cut&&cut.kind,cutT:cut&&cut.t,SCN:SCN&&(SCN.k+':'+SCN.c.t+':'+(+SCN.t).toFixed(2)+'/'+SCN.d),PZ:!!PZ,menuOpen,CAMPA:!!CAMPA,pending,exit,cleared,mtab,BOFF:BOFF&&BOFF.done,px:Math.round(P.x),py:Math.round(P.y),hp:Math.round(P.hp),B:B&&{s:B.s,hp:Math.round(B.hp),gone:B.scGone},FG:!!FG,hst}}
/* the game at rest: no scene, no pose override, no cut, no error */
function rest(where){rec(where+': at rest (no SCN, PZ, cut)',!SCN&&!PZ&&!cut,state())}
/* a new run from the title, as a player does it: New, begin without a password, difficulty d */
function newRun(d){
 if(mode!=='title'){toTitle()}
 localStorage.clear();readSave(1);cleanSave();readRun(1);
 SAVE.wf=SAVE.wf||{};titleAct({t:'new'});if(TS.view==='first')titleAct({t:'first-skip'});titleAct({dgo:d||0});
 return mode==='play'}
/* give weapon w in hand ('fists' = daggers both thrown) */
function arm(w){if(w==='fists'){SAVE.wf[4]=1;P.w=4;P.dg=0}else{SAVE.wf[w]=1;P.w=w;if(w===4)P.dg=2}stats()}
/* let the arrival hop finish */
function arrive(){return until(()=>!cut,6,'arrival hop ends')}
/* the island's foes, gone by script, and the goal met as the game would (clearStage) */
function clearIsle(){if(cleared)return;poofAll();if(CUR.goal!=='mini'&&CUR.goal!=='boss')clearStage()}
/* walk right to the exit until the camp opens for the route */
function toExit(){
 if(CUR.tall&&gs.top){P.x=gs.top.x1-40;P.y=gs.top.y;P.vy=0;P.on=true}
 press('d');const ok=until(()=>pending&&menuOpen,25,'walking to the exit opens the camp');rel('d');F1();return ok}
/* in the camp: wait for the camp animation, take boon b (1..3) if offered, pick route r (0/1); by keys */
function campPick(b,r){
 if(!until(()=>!campBusy(),3,'camp animation ends'))return false;
 if(BOFF&&!BOFF.done){tapK(''+(b||1));F1()}
 tapK(''+((r|0)+1));return until(()=>!menuOpen,1,'route pick closes the camp')}
/* the hop off the island, then the journey (skipped with Enter after skip seconds, or played if skip<0), then the arrival hop */
function travel(skip){
 if(!until(()=>jnOn()||(cut&&cut.kind==='arrive')||(!cut&&window.__noCamp),8,'hop off ends in a journey'))return false;
 if(jnOn()){const s=cut,d=s.dur;rec('journey '+s.jn+' to isle '+wv+' has a sane length',d>=3&&d<=10,{d});
  if(skip>=0){play(Math.min(skip,d-.05));if(jnOn()&&cut===s){tapK('enter')}}
  if(!until(()=>!jnOn(),d+1.5,'journey '+s.jn+' arrives'))return false}
 return arrive()}
/* a digest of the outcome fields that do not depend on random numbers or clocks */
function dig(){return{mode,wv,cur:CUR&&JSON.stringify(Object.assign({},CUR,{shop:CUR.shop?CUR.shop.length:0})),px:Math.round(P.x),py:Math.round(P.y),hp:Math.round(P.hp),mh:Math.round(P.mh),sp:P.sp,bo:JSON.stringify(P.bo),
 cleared,exit,pending,ch:chests.length,chx:chests.map(c=>Math.round(c.x)).join(','),cht:chests.map(c=>typeof c.item).join(','),boff:BOFF?BOFF.ids.length+':'+(BOFF.done?1:0):'-',
 kills:ST.kills,alive:enemies.filter(e=>!e.dead).length,B:B?B.s+':'+Math.round(B.hp):'-',
 run:RUN?RUN.s+':'+RUN.st+':'+RUN.cur.goal+':'+RUN.p.hp+':'+RUN.p.sp+':'+JSON.stringify(RUN.p.bo):'none',
 un:JSON.stringify([SAVE.races,SAVE.perks,SAVE.wf,SAVE.tier|0]),scKO:!!P.scKO,swU:P.swUsed|0,hlU:P.hlUsed|0}}
function diff(a,b){const o={};for(const k in a)if(JSON.stringify(a[k])!==JSON.stringify(b[k]))o[k]=[a[k],b[k]];return o}
/* simulate closing the page and opening it again: what a reload resets, then the save is read back and Continue pressed */
function reload(){const ls={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls[k]=localStorage.getItem(k)}
 SCN=null;PZ=null;cut=null;CAMPA=null;hst=0;menuOpen=false;keys();
 localStorage.clear();for(const k in ls)localStorage.setItem(k,ls[k]);
 readSave(1);readRun(1);init();mode='title';lastMode='title';preview();TS.view='menu';TS.act='';TSIG='';
 const had=!!RUN;if(RUN)titleAct({t:'cont'});return had}
try{
/* EVERY JOURNEY forced in turn from a real hop off, played whole and skipped; then the endless isles after a win (journeys, a mini boss) */
window.__quiet=1;
const jb0=jnBegin;let FORCE='';jnBegin=function(from,k){return jb0(from,FORCE||k)};
out.data.JNL=JNL.slice();
for(const k of JNL)for(const m of ['play','skip']){LBL='jn '+k+' '+m;FORCE=k;
 window.__noCamp=0;newRun(0);arrive();
 /* an island whose next route fits this journey */
 let fs=-1,ri=0;for(let q=0;q<NS&&fs<0;q++){const f=routeOpts(q)[0],o=routeOpts(q+1);for(let j=0;j<o.length;j++)if(!!JN[k].castle===(o[j].goal==='boss')&&JN[k].pick(f,o[j])>0){fs=q;ri=j;break}}
 if(fs<0){rec(LBL+' a route fits',false,{});continue}
 if(fs>0){setupStage(fs);arrive()}
 clearIsle();toExit();const ok=campPick(1,ri);
 if(!until(()=>jnOn(),6,'journey starts'))continue;const s=cut,dest=wv,r0=RUN&&RUN.s;
 rec(LBL+' forced journey plays',s.jn===k,{jn:s.jn});rec(LBL+' arrival checkpoint written at the start',RUN&&RUN.s===wv-1&&RUN.st==='a',{RUN:RUN&&[RUN.s,RUN.st],wv});
 if(m==='skip'){play(R()*s.dur);tapK('enter')}
 until(()=>!jnOn(),s.dur+1,'journey ends');until(()=>!cut,6,'arrival hop ends');rest(LBL);
 rec(LBL+' arrived on the island',wv===dest&&P.x>=60&&P.x<=200&&P.on&&mode==='play',state());
 if(JN[k].castle)rec(LBL+' the Count is there',!!B&&B.hp>0&&!B.scGone,state());
 {const x0=P.x;press('d');play(.3);rel('d');if(!JN[k].castle)rec(LBL+' walk',P.x>x0+5,state())}}
FORCE='';
/* endless: win, E, then six endless isles (a mini boss on the fifth) */
{LBL='endless';window.__noCamp=0;newRun(0);setupStage(NS,routeOpts(NS)[0]);arrive();arm(0);B.s='idle';B.t=9;B.hp=1;hurtFoe(B,999,'H');
 until(()=>mode==='win',9,'win');play(.5);tapK('e');play(.1);
 for(let n=0;n<7;n++){LBL='endless '+wv+' '+CUR.goal;if(!arrive())break;rest(LBL);
  if(CUR.goal==='mini'){const o=enemies.find(e=>e.mini);o.hp=1;o.inv=0;hurtFoe(o,999,'H');rec(LBL+' finisher',!!SCN,state());until(()=>!SCN,6,'fin');until(()=>cleared,2,'cleared')}
  else clearIsle();
  play(.1);if(!toExit())break;if(!campPick(1+RI(3),RI(2)))break;if(!travel(R()<.5?-1:R()*4))break}
 rec('endless reached '+wv,wv>=NS+8,state())}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
out.data.errs=ERRS.slice(0,30);out.data.frames=FN;finish()})();

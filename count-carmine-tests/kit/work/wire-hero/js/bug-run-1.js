/* regression test of bug run-1 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 const def=(s,goal,t,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false},ex||{});
 /* an island with no foes, no event and no chest; the hero stands in the middle at full health */
 const stage=(s,goal,t,ex)=>{fresh(0);keys();setupStage(s,def(s,goal,t,ex));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=()=>{fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};

 /* bug run-1: on a 'run from the crumbling island' (chase) level there is no ground left of the edge (GX0). A chest, iron, wood or a
    dropped dagger the edge passed fell, was put back at the same x by land(), and fell again, for ever; so did the hero if he stepped
    back into the pit after the island was won. Now anything that falls there comes back on solid footing 170 px ahead of the edge */
 stage(7,'chase');PL.forEach(p=>{p.mvx=0;p.cr=0;p.bo=0});   /* plain ledges only, so that 'at rest' means the same in every run */
 const iron0=SAVE.mat.iron|0,wood0=SAVE.mat.wood|0;
 chests.push({x:600,y:G,vy:0,open:0,item:''});const ch=chests[0];          /* where spawnChest puts a chest when no ledge is free */
 mats.push({k:'iron',x:460,y:G,vy:0,on:false,a:0},{k:'wood',x:520,y:G,vy:0,on:false,a:0});
 P.dg=1;dropDagger(700,G-2);const dr=drops[0];
 /* the hero keeps ahead of the edge (he stands at x 1400) until it has passed all four things, then crosses the line */
 const tRun=run(40,()=>{P.x=1400;P.y=G;P.vy=0;P.on=true;P.hp=P.mh;return GX0>=1250}),edge=Math.round(GX0),won0=cleared;
 P.x=WW-140;run(.1,()=>{P.y=G;P.on=true});const won=cleared;
 /* at rest = standing on the ground or on a ledge, right of the edge, and not moving: counted on every tick of the last seconds */
 const still=o=>{let y0=null,bad=0,n=0;return{tick(){n++;if(!(o.on&&o.vy===0&&(y0===null||o.y===y0)&&o.y<=G&&o.x>GX0-5))bad++;y0=o.y},get bad(){return bad},get n(){return n}}};
 /* 8 s on the won island: the hero stands still 140 px from the right end, as a player waiting for his loot would */
 const cs=still(ch),ds=still(dr);run(8,t=>{if(t>=5){cs.tick();ds.tick()}});
 const chest={x:Math.round(ch.x),y:Math.round(ch.y),GX0:Math.round(GX0),falling:cs.bad,of:cs.n,open:ch.open};
 const got={iron:(SAVE.mat.iron|0)-iron0,wood:(SAVE.mat.wood|0)-wood0,left:mats.map(m=>({k:m.k,x:Math.round(m.x),y:Math.round(m.y)})),heroX:Math.round(P.x)};
 const dag={x:Math.round(dr.x),y:Math.round(dr.y),falling:ds.bad,of:ds.n,lying:drops.includes(dr)};
 rec('the chase really ran: the edge passed the chest, the iron, the wood and the dagger, then the hero won the island',tRun<40&&edge>=1250&&!won0&&won&&CUR.goal==='chase',{tRun,edge,won0,won});
 rec('a chest the crumble passed has come to rest after the chase (it keeps falling and coming back forever)',cs.n>300&&cs.bad===0,chest);
 rec('iron that fell into the crumbled part reaches you once the island is won ("what is left slides over to you")',got.iron===1&&got.wood===1&&mats.length===0,got);
 rec('a dagger that fell into the crumbled part has come to rest on solid footing ahead of the edge',dag.lying&&ds.n>300&&ds.bad===0,dag);
 /* the hero goes and stands where the dagger lies, then where the chest stands: both can really be had */
 const at=o=>{P.x=o.x;P.y=o.y;P.vy=0;P.on=true};
 at(dr);run(.1);const dgBack=P.dg;at(ch);press('e');run(.3);rel('e');const opened=ch.open>0;
 rec('the hero can pick that dagger up and open that chest where they came to rest',dgBack===2&&opened&&cs.bad===0&&ds.bad===0,{dgBack,open:ch.open,heroX:Math.round(P.x),heroY:Math.round(P.y)});
 /* after the win the hero steps back past the edge into the pit */
 keys();const hp0=P.hp;P.x=GX0-100;P.y=G+2;P.on=false;P.vy=0;const hs=still(P);run(5,t=>{if(t>=3)hs.tick()});
 const hero={x:Math.round(P.x),y:Math.round(P.y),GX0:Math.round(GX0),falling:hs.bad,of:hs.n,hpLost:Math.round(hp0-P.hp),mode};
 rec('the hero who steps into the pit after the chase is put back on solid ground (he falls and reappears in a loop)',hs.n>200&&hs.bad===0&&mode==='play',hero);
 out.data={tRun,edge,chest,got,dag,dgBack,opened,hero};
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

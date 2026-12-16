/* example for run.sh: how a test drives the game. Copy the header (rec/finish) and the helpers you need. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;   /* __noCamp: no scripted scenes, so the test is not held up by them */
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 /* an empty island: no foes, no event, hero in the middle of the screen at full health */
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* a mini boss island (warlord, archmage, golem, necro, duelist, champion) and the castle; d = difficulty 0..3 */
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=d=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};

 stage(5,'clear');const z=foe('zombie',P.x+60,{tm:99}),hp0=z.hp;press('e');run(.5);rel('e');
 rec('a light attack hurts a zombie in reach',z.hp<hp0,{hp0,hp:z.hp});
 const w=mini('warlord',0);rec('the warlord island has its mini boss',!!w&&w.t==='warlord',{t:w&&w.t});
 const b=castle(0);rec('the castle has Count Carmine',!!b&&b.hp>0,{});
 out.data.note='P.w is the weapon in hand (0 sword,1 spear,2 axe,3 bow,4 daggers,5 rapier); SAVE.wf[k]=1 gives weapon k, SAVE.wl=[a,b] is the loadout, SAVE.race the race; call stats() after changing them';
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

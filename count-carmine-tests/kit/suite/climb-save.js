/* climb: saves and the run checkpoint, the summit afterwards, sounds, mouse aim */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t)=>({s,kind:'normal',goal:'climb',th:t||'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 fresh(0);keys();const save0=JSON.stringify(SAVE);setupStage(6,def(6));cut=null;arrived();quiet();P.x=400;P.y=G;P.on=true;
 press('w');run(4);rel('w');const yUp=P.y;saveRaw();saveRun(true);
 rec('nothing of the climb is written into the save or the checkpoint',!/"ck/.test(JSON.stringify(SAVE))&&!/"ck/.test(JSON.stringify(RUN))&&Object.keys(JSON.parse(save0)).join()===Object.keys(SAVE).join(),{run:JSON.stringify(RUN).slice(0,200)});
 rec('the checkpoint of a climb in progress is the arrival',RUN&&RUN.st==='a'&&RUN.cur.goal==='climb',RUN&&RUN.st);
 /* continue mid-climb: back to the arrival, a fresh rock face */
 const r1=clone(RUN);readRun(1);RUN=r1;const ok1=resumeRun();cut=null;run(.2);
 rec('continuing a run saved on a climb sets the climb up again from the foot',mode==='play'&&CUR.goal==='climb'&&!!gs.ck&&gs.top&&PL.length===7&&P.y===G&&!cleared&&enemies.length>=1,{ok1,mode,y:P.y,n:PL.length});
 /* an old checkpoint (made before this change) of a climb island loads too */
 RUN={v:1,t:1,s:8,st:'a',tier:0,cur:{s:8,kind:'normal',goal:'climb',th:'dusk',name:'Old Tower',haz:'',tall:true,chest:true,forge:false},p:{hp:80,sp:2,w:0,sk:{},bo:{}},ST:{},co:0};resumeRun();cut=null;run(.2);
 rec('a checkpoint of the old tower island loads as the new rock face',mode==='play'&&CUR.goal==='climb'&&!!gs.ck&&PL.length===7&&!!gs.top,{mode,goal:CUR.goal});
 /* the summit, then save and continue */
 quiet();P.x=gs.top.x;P.y=gs.top.y+40;P.on=false;gs.ck.face=1;gs.ck.go=1;press('w');run(3,()=>cleared);rel('w');run(.3);
 const sp=P.sp;saveRun(true);rec('the won climb is saved as cleared',cleared&&RUN.st==='b',RUN.st);
 const r2=clone(RUN);readRun(1);RUN=r2;resumeRun();cut=null;run(.3);
 rec('continued after the summit: the hero stands on the summit ledge, the island stays won, no second reward',cleared&&exit&&P.on&&Math.abs(P.y-gs.top.y)<3&&P.sp===sp&&gs.ck.rk.length===0&&!gs.ck.wx,{y:P.y,top:gs.top.y,sp,sp2:P.sp,rk:gs.ck.rk.length});
 /* after the summit: no jump, no fall damage, and the way back up still works */
 press('w');run(.3);rel('w');rec('W on the summit is not a jump',P.on&&Math.abs(P.y-gs.top.y)<3,{y:P.y});
 P.x=gs.top.x1+30;P.on=false;const yt=gs.top.y;run(.2);run(4,()=>P.on);run(.1);rec('falling off the summit after the win costs no health',P.on&&P.y>yt+120&&P.hp===P.mh&&!(gs.ck.lie>0),{y:P.y,hp:P.hp});
 press('w');run(1);rec('and the rock can be climbed again',gs.ck.face===1&&P.y<G-40,{y:P.y});rel('w');
 /* sounds: every name of this feature is unknown to the sound table and silent */
 const names=['ck_grab','ck_hold','ck_mantle','ck_catch','ck_lunge','ck_swipe','ck_swipe_miss','ck_slip','ck_low','ck_grip_fail','ck_fall_roll','ck_fall_land','ck_restart','ck_reset','ck_rock_loose','ck_rock_warn','ck_rock_fall','ck_rock_hit','ck_rock_swat','ck_rock_break','ck_arrow_swat','ck_wx_warn','ck_gust','ck_rain','ck_ice','ck_summit'];
 let thrown='';const res=names.map(n=>{try{sfx(n);sfx(n,{x:100,v:.5});return snPlay(n,{},true)}catch(e){thrown=String(e);return'threw'}});
 rec('a sound name of this feature that has no recipe is silent and harmless',!thrown&&res.every(r=>r===false),{thrown,res});
 const src=document.documentElement.innerHTML,used=[...new Set((src.match(/sfx\('ck_[a-z_]+'/g)||[]).map(s=>s.slice(5,-1)))].concat(['ck_gust','ck_rain','ck_ice','ck_fall_roll','ck_fall_land']);
 rec('the list of sound names is complete',used.every(n=>names.includes(n))&&names.every(n=>used.includes(n)),{missing:used.filter(n=>!names.includes(n)),extra:names.filter(n=>!used.includes(n))});
 rec('the version has the form x.y.z or x.y.z-stage.n',/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(VERSION),VERSION);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

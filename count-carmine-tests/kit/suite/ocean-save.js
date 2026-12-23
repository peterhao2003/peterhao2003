(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const NB=MINI[OQ_AT]?1:2;   /* route cards without the quest: one in front of a mini boss, two elsewhere; the quest's card is routeOpts(wv)[NB] */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* ---- SAVE.oq through every door of the save system, and the run checkpoint inside the quest ---- */
 const put=o=>{localStorage.clear();localStorage.setItem(sKey(1),JSON.stringify(o))},get=()=>JSON.parse(localStorage.getItem(sKey(1)));
 const old={perks:[],relics:[],eq:[],pe:[],pl:{},shs:{},she:'',races:[],race:'human',tier:0,tsel:0,dsel:2,best:0,t:5,ar:{},aw:[],al:{},tl:1,wf:{6:1},wl:[0,6],mat:{iron:3,wood:4},gk:7,fiN:2};
 rec('a new save has oq 0',SAVE0().oq===0,{});
 put(old);readSave(1);cleanSave();rec('an old save without the field: oq 0, the forged trident and everything else kept',SAVE.oq===0&&SAVE.wf[6]===1&&SAVE.wl.join()==='0,6'&&SAVE.mat.iron===3&&SAVE.gk===7&&SAVE.fiN===2,{s:SAVE});
 put(Object.assign({},old,{oq:5}));readSave(1);cleanSave();rec('readSave keeps oq',SAVE.oq===5,{oq:SAVE.oq});save();rec('and it is written back',get().oq===5,{});
 for(const [v,w] of [['x',0],[99,3],[-1,7],[2.7,2],[null,0],[{},0]]){put(Object.assign({},old,{oq:v}));readSave(1);cleanSave();rec('garbage oq '+JSON.stringify(v)+' is cleaned to '+w,SAVE.oq===w,{oq:SAVE.oq})}
 put(Object.assign({},old,{oq:1}));readSave(1);cleanSave();mergeSave({oq:6,t:1});rec('mergeSave ORs the flags, so progress is never lost',SAVE.oq===7,{oq:SAVE.oq});
 mergeSave({t:1});rec('merging a save without the field keeps them',SAVE.oq===7,{});mergeSave({oq:'zz',t:1});rec('merging garbage keeps them',SAVE.oq===7,{});
 /* save code */
 put(Object.assign({},old,{oq:3}));readSave(1);cleanSave();readRun(1);const code=makeCode();
 put(Object.assign({},old,{oq:4,wf:{}}));readSave(1);cleanSave();readRun(1);rec('a save code carries oq and the trident, merged into this save',loadCode(code)===true&&SAVE.oq===7&&SAVE.wf[6]===1&&get().oq===7,{oq:SAVE.oq});
 /* the trident stays forgeable in this round, and the camp still draws */
 fresh(2);rec('the trident is still forgeable (14 iron, 8 wood)',!!FORGE[6]&&FORGE[6].iron===14&&FORGE[6].wood===8,{});
 openMenu('inv');rec('the camp inventory still renders',!$('tab-inv').hidden&&$('tab-inv').textContent.length>100,{});closeMenu();
 /* ---- the run checkpoint ---- */
 const arrive=(L,d,pre)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));endCut();run(.2)};   /* the real arrival writes the checkpoint */
 const reload=()=>{const j=localStorage.getItem(rKey(1));readSave(1);cleanSave();readRun(1);mode='title';const ok=okRun(RUN);resumeRun();cut=null;return ok&&!!j};
 const names=['crab','serp','hydra'];
 for(const L of [1,2,3]){arrive(L);gs.oqT-=50;P.hp=P.mh*.5;const ok=reload();run(.1);
  rec('a run saved on arrival in level '+L+' continues there: same level, same isle number, full clock, boss alive',ok&&CUR.goal==='oq'&&CUR.kind==='oq'&&CUR.oq===L&&wv===OQ_AT&&CUR.s===OQ_AT-1&&gs.oqB.key===names[L-1]&&!cleared&&gs.oqT>OQ_LIM[L-1]-1&&gs.oqB.tg.every(o=>o.hp===o.mh)&&oqIn()&&CUR.name===TNAMES.oqSea[L-1],{ok,L:CUR.oq,wv,t:gs.oqT});
  rec('level '+L+' continued: the run still knows the quest was tried',P.oqR===1&&RUN.oq===1&&RUN.cur.oq===L,{})}
 rec('the text of the saved run names the place',runWhere(RUN)==='Island '+OQ_AT+' of '+(NS+1)+", The Hydra's Abyss",{t:runWhere(RUN)});
 /* cleared level 1, saved before the dive */
 arrive(1);for(const o of gs.oqB.tg){o.hp=1;hurtFoe(o,5,'X')}run(.1);rec('beating level 1 writes the checkpoint as cleared',RUN.st==='b'&&RUN.cur.oq===1&&cleared,{st:RUN.st});
 reload();run(.1);rec('continued after the crab fell: cleared, no boss',cleared&&CUR.oq===1&&!enemies.length,{});run(3,()=>CUR.oq===2);cut=null;rec('and the dive to level 2 follows by itself',CUR.oq===2&&gs.oqB.key==='serp'&&wv===OQ_AT,{oq:CUR.oq});
 /* after the Hydra */
 arrive(3);for(const o of gs.oqB.tg.slice()){o.hp=1;hurtFoe(o,5,'X')}run(.1);const bf=BOFF&&BOFF.ids.join();reload();run(.3);
 rec('continued after the Hydra: cleared, exit open, the boon offer as it was, no card, isle OQ_AT',cleared&&exit&&CUR.oq===3&&!!BOFF&&BOFF.ids.join()===bf&&wv===OQ_AT&&!routeOpts(wv).some(q=>q.oq)&&SAVE.wf[6]===1&&SAVE.oq===4&&P.oqR===1,{cleared,exit,wv,oq:SAVE.oq,bf,b:BOFF});
 P.x=WW-60;P.y=G;P.on=true;run(.1);rec('and the exit opens the route choice of the next isle',pending&&routeOpts(wv).length===NB,{});closeMenu();
 /* washed ashore */
 arrive(1);gs.oqT=.05;run(.2);rec('washed ashore writes the checkpoint at once',RUN.st==='b'&&RUN.cur.oqOut===1&&RUN.oq===1,{st:RUN.st,c:RUN.cur});
 reload();run(.3);rec('continued after being washed ashore: on the shore, 25% health, no retry',CUR.oqOut===1&&!oqIn()&&cleared&&exit&&wtY()===null&&Math.abs(P.hp-P.mh*.25)<=1&&P.oqR===1&&wv===OQ_AT&&!routeOpts(wv).some(q=>q.oq)&&!gs.oqB&&CUR.th==='oqShore'&&CUR.name==='The Pale Shore',{out:CUR.oqOut,hp:P.hp,mh:P.mh,th:CUR.th});
 /* closing the page in the middle of level 1 cannot be used to try again with the card */
 arrive(1);run(5);reload();run(.1);rec('quitting inside a level continues inside it (no way back to the card)',CUR.oq===1&&oqIn()&&P.oqR===1,{});
 /* before the quest: isle OQ_AT cleared and saved, the card is still there after continuing */
 fresh(2);keys();setupStage(OQ_AT-1,def(OQ_AT-1,'clear'));endCut();enemies=[];run(.2);rec('isle OQ_AT cleared, quest not tried',cleared&&RUN.st==='b'&&RUN.oq===0&&routeOpts(wv).length===NB+1,{st:RUN&&RUN.st});
 reload();run(.2);rec('continued on isle OQ_AT: the card is still offered',wv===OQ_AT&&!P.oqR&&routeOpts(wv).length===NB+1&&routeOpts(wv)[NB].oq===1,{n:routeOpts(wv).length});
 /* the tried flag travels with the run through later islands */
 arrive(1);gs.oqT=.05;run(.2);P.x=WW-60;run(.1);pickRoute(0);run(8,()=>!cut&&CUR.goal!=='oq');endCut&&0;rec('after the shore, the next isle: the run still carries the tried flag',wv===OQ_AT+1&&runSnap('a').oq===1,{wv});
 /* garbage in a stored run */
 {const r=runSnap('a');r.s=OQ_AT-1;r.cur={goal:'oq',th:'oqSea',oq:99,name:'<b>x</b>',haz:'lava',forge:1,chest:1,tall:1};const d=cleanDef(r);rec('cleanDef rebuilds an ocean level from the level number only',okRun(r)&&d.oq===3&&d.kind==='oq'&&d.name==="The Hydra's Abyss"&&d.haz===''&&!d.forge&&!d.chest&&!d.tall&&d.s===OQ_AT-1&&!d.oqOut,{d});
  r.cur.oq='x';r.cur.oqOut='yes';const e=cleanDef(r);rec('a bad level number becomes 1; the shore flag is 1 or absent',e.oq===1&&e.oqOut===1&&e.th==='oqShore',{e})}
 {const r=runSnap('a');r.s=5;r.cur=def(5,'clear');delete r.oq;const d=cleanDef(r);rec('a run without the field and a normal island are untouched',okRun(r)&&d.oq===undefined&&d.kind==='normal'&&d.goal==='clear',{d})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

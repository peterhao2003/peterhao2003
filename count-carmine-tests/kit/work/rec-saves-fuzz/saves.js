/* saves.js: two real-shaped saves of "Count Carmine: The Velvet Duel" are loaded and their runs continued.
   Rebuilt from the old rel5/saves.js (history-saves.txt), which loaded two players' save files; those files are not used here:
   the two saves are synthetic, written with the game's own field names (SAVE0/readSave/cleanSave, runSnap/okRun/resumeRun/cleanDef).
     late  : a rich late-game save, vampire, a run in progress on endless isle 2 (wv 24) with six boons
     early : a small early save, human, isle 4 already cleared with its boon offer not yet picked
   For each save: store it in localStorage (slot 1), readSave, cleanSave, readRun, resumeRun, play 3 s, and record a summary.
   data.<name>.loaded is what the save gives (the same on every run of a version: diff it between two versions);
   data.<name>.after3s is the state after 3 s of play (foes and dice make it vary).
   Run it:  KIT/run.sh KIT/work/rec-saves-fuzz/saves.js <output folder> [page.html, default KIT/base.html]
   No server is needed (no port, no CC_SAVES): everything goes through the page's own localStorage. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120,T0=Date.now()-3600e3;
 /* ---------- the two saves: {save, run} exactly as the game stores them under sKey(1) and rKey(1) ---------- */
 const DOCS={
  late:{save:{perks:['vamp','fast','glass','tank','berserk','storm','second','lucky'],pl:{vamp:3,fast:2,glass:1,tank:2,berserk:4,storm:5,second:2,lucky:3},pe:['vamp','storm'],
    relics:['phantom','chrono','iron','quiver','feather','ember','frost','lens','sheath'],eq:['phantom','chrono','lens'],
    ar:{helm:1,chest:1,legs:1,boots:1},aw:['helm','chest','legs','boots'],al:{helm:3,chest:2,legs:1,boots:3},tl:3,
    shs:{std:5,thr:3,lng:2},she:'thr',races:['sylph','vampire','wolfkin','goblin'],race:'vampire',
    tier:2,tsel:2,dsel:1,best:15,t:T0,wf:{1:1,2:1,3:1,4:1,5:1},wl:[5,2],mat:{iron:71,wood:128},gk:63},
   run:{v:1,t:T0,s:23,st:'a',tier:2,cur:{s:23,kind:'normal',goal:'clear',th:'storm',name:'Thunder Bridge',haz:'lightning',chest:true,forge:false},
    p:{hp:150,sp:240,spf:.5,w:5,sk:{vit:4,end:2,mig:5,swi:2,reg:3,kni:1},bo:{might:1,thrift:1,combo:2,wall:2,reach:2,dcan:1},en:{5:2,2:1}},
    ST:{kills:812,dealt:41230,taken:3120,time:2710,chests:9,sp:1890},co:0,fu:0}},
  early:{save:{perks:['fast','lucky','storm'],pl:{fast:1,lucky:2,storm:1},pe:['fast','lucky'],
    relics:['phantom','feather','ember','iron','chrono'],eq:['phantom','feather'],ar:{},aw:[],al:{},tl:1,
    shs:{std:1},she:'std',races:[],race:'human',tier:0,tsel:0,dsel:0,best:4,t:T0,wf:{},wl:[0],mat:{iron:6,wood:9},gk:12},
   run:{v:1,t:T0,s:3,st:'b',tier:0,cur:{s:3,kind:'normal',goal:'clear',th:'highsky',name:'Windy Spans',haz:'wind',chest:false,forge:false},
    p:{hp:70,sp:18,spf:0,w:0,sk:{vit:1,end:0,mig:1,swi:0,reg:0,kni:0},bo:{haste:1,skin:1},en:{}},
    ST:{kills:41,dealt:1650,taken:210,time:301,chests:1,sp:30},co:0,fu:0,
    bf:{ids:['might','vigor','leech'],done:''},ch:[],mt:[{k:'iron',x:520},{k:'wood',x:610}]}}};
 const fin=v=>typeof v==='number'&&isFinite(v);
 const R2=v=>Math.round(v*100)/100;
 /* everything a save owns, to compare before and after (levels included) */
 const owned=s=>({perks:[...s.perks].sort(),pl:stable(s.pl),relics:[...s.relics].sort(),ar:Object.keys(s.ar).filter(k=>s.ar[k]).sort(),al:stable(s.al),
  shs:stable(s.shs),races:[...s.races].sort(),wf:Object.keys(s.wf).filter(k=>s.wf[k]).sort(),tier:s.tier,best:s.best,gk:s.gk,mat:stable(s.mat),race:s.race});
 const hero=()=>({hp:R2(P.hp),mh:R2(P.mh),st:R2(P.st),ms:R2(P.ms),sp:P.sp,spf:R2(P.spf||0),w:P.w,dg:P.dg,sk:P.sk,bo:JSON.parse(stable(P.bo)),en:P.en,
  pk:P.pk,eq:P.eq,x:Math.round(P.x),y:Math.round(P.y)});
 const heroNums=()=>['x','y','vy','hp','mh','st','ms','sp','spf','dash','dcd','e','spd','dg','stun'].filter(k=>P[k]!==undefined&&!fin(P[k]));
 const foeNums=()=>enemies.filter(o=>!o.dead).flatMap(o=>['x','y','vy','hp','mh'].filter(k=>!fin(o[k])).map(k=>o.t+'.'+k));
 const brief=()=>({save:Object.assign(owned(SAVE),{pe:SAVE.pe,eq:SAVE.eq,aw:SAVE.aw,she:SAVE.she,wl:SAVE.wl,tsel:SAVE.tsel,dsel:SAVE.dsel,tl:SAVE.tl}),
  island:{wv,goal:CUR.goal,kind:CUR.kind,th:CUR.th,name:CUR.name,haz:CUR.haz,cleared,exit,boff:BOFF&&{ids:BOFF.ids,done:BOFF.done}},DIFF,TIER,hero:hero()});

 for(const nm in DOCS){const d=DOCS[nm],own0=owned(Object.assign({},SAVE0(),d.save));
  localStorage.clear();localStorage.setItem(sKey(1),JSON.stringify(d.save));localStorage.setItem(rKey(1),JSON.stringify({rt:d.run.t,run:d.run}));
  readSave(1);cleanSave();readRun(1);
  /* cleanSave drops only what no longer exists: everything this save owns must still be there, with its level */
  const own1=owned(SAVE),lost=Object.keys(own0).filter(k=>JSON.stringify(own0[k])!==JSON.stringify(own1[k]));
  rec(nm+': cleanSave keeps everything the save owns (perks and levels, relics, armour and levels, shields and levels, races, race, weapons, iron and wood, best, tier)',lost.length===0,{lost,before:lost.map(k=>own0[k]),after:lost.map(k=>own1[k])});
  rec(nm+': readRun accepts the run checkpoint',!!RUN&&RUN.s===d.run.s,{RUN:!!RUN});
  let ok=false,err='';try{ok=resumeRun()!==false}catch(e){err=String(e&&e.stack||e)}
  for(let i=0;i<4000&&cut;i++)step(DT);
  const loaded=brief();
  rec(nm+': resumeRun continues the run on the saved island (isle '+(d.run.s+1)+', '+d.run.cur.goal+', '+d.run.cur.th+')',ok&&mode==='play'&&wv===d.run.s+1&&CUR.goal===d.run.cur.goal&&CUR.th===d.run.cur.th&&CUR.haz===d.run.cur.haz,{ok,err,mode,wv,goal:CUR&&CUR.goal,th:CUR&&CUR.th,haz:CUR&&CUR.haz});
  rec(nm+': the hero comes back with the saved weapon, skill points, skills, boons, enhancements and health',
   P.w===d.run.p.w&&P.sp===d.run.p.sp&&stable(P.sk)===stable(d.run.p.sk)&&stable(P.bo)===stable(d.run.p.bo)&&stable(P.en)===stable(d.run.p.en)&&Math.round(P.hp)===Math.min(d.run.p.hp,Math.round(P.mh)),
   {w:P.w,sp:P.sp,sk:P.sk,bo:P.bo,en:P.en,hp:P.hp,mh:P.mh,want:d.run.p});
  if(d.run.st==='b')rec(nm+': the cleared island comes back cleared, its exit open and its boon offer unpicked',cleared&&exit&&enemies.length===0&&!!BOFF&&BOFF.done===''&&stable(BOFF.ids)===stable(d.run.bf.ids),{cleared,exit,foes:enemies.length,BOFF});
  /* play 3 s with no keys held */
  for(const k in K)K[k]=0;for(const k in D)D[k]=0;
  let t=0;while(t<3&&mode==='play'){step(DT);t+=DT}
  const bad=heroNums().concat(foeNums());
  const after3s={mode,t:R2(t),hp:R2(P.hp),st:R2(P.st),x:Math.round(P.x),y:Math.round(P.y),foes:enemies.filter(o=>!o.dead).length,cleared};
  rec(nm+': the run goes on for 3 s with finite hero and foe numbers',mode==='play'&&t>=3-1e-9&&bad.length===0,{after3s,bad});
  /* a save code made now loads back, on an empty game, to the same unlocks (and the same run) */
  const code=makeCode(),own2=owned(SAVE),runS=RUN&&RUN.s,runBo=RUN&&stable(RUN.p.bo);
  toTitle();localStorage.clear();readSave(1);cleanSave();readRun(1);
  const empty=SAVE.perks.length===0&&SAVE.relics.length===0&&!RUN;
  const took=loadCode(code);readSave(1);cleanSave();readRun(1);
  const own3=owned(SAVE),diff=Object.keys(own2).filter(k=>JSON.stringify(own2[k])!==JSON.stringify(own3[k]));
  rec(nm+': a save code made by makeCode() loads back to the same unlocks and run',!!code&&empty&&took===true&&diff.length===0&&!!RUN&&RUN.s===runS&&stable(RUN.p.bo)===runBo,
   {code:code.slice(0,20),empty,took,diff,before:diff.map(k=>own2[k]),after:diff.map(k=>own3[k]),run:RUN&&RUN.s,runS});
  out.data[nm]={loaded,after3s,codeChars:code.length};
 }
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

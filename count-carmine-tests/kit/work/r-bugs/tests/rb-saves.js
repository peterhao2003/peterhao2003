/* the new race, weapon and blood bar in saves: old saves, save codes, merges, the admin pickers, every kind of run checkpoint */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null;keys()};
 const errs0=()=>(window.__errs||[]).length;
 const drawOk=()=>{try{draw();return''}catch(e){return String(e)}};
 const flood=s=>({s,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:true});
 /* A: the admin takes the fish race away: it stays away (goblin: its count is set back to 49 for the same reason) */
 for(const d of [0,3]){fresh(d);ADM=true;SAVE.fiN=3;unlockRace('fish');SAVE.race='fish';stats();
  rec('d'+d+' A0 fish race owned after 3 flooded islands',SAVE.races.includes('fish')&&P.fish,{races:SAVE.races});
  adDrop('rc','fish');adFix();rec('d'+d+' A1 admin removes the fish race',!SAVE.races.includes('fish')&&SAVE.race==='human'&&!P.fish,{races:SAVE.races,race:SAVE.race});
  mergeSave(clone(SAVE));rec('d'+d+' A2 it stays removed after a merge with its own copy (cloud or file sync)',!SAVE.races.includes('fish'),{races:SAVE.races,fiN:SAVE.fiN});
  SAVE.races=SAVE.races.filter(k=>k!=='fish');setupStage(5,flood(5));cut=null;enemies=[];run(.1);
  rec('d'+d+' A3 the next flooded island cleared gives it back (as goblin at the 50th goblin)',SAVE.races.includes('fish'),{races:SAVE.races,fiN:SAVE.fiN});
  ADM=false}
 /* B: a save from before 1.5 (no fiN, no trident, vampire) with a run from before (no bd, bdOn, en) */
 {localStorage.clear();const old={perks:['second'],relics:['iron'],eq:['iron'],pe:['second'],pl:{second:2},shs:{thr:2},she:'thr',races:['vampire'],race:'vampire',tier:1,tsel:1,dsel:1,best:0,t:Date.now()-1e6,ar:{},aw:[],al:{},tl:1,wf:{1:1},wl:[1,0],mat:{iron:3,wood:2},gk:4};
  const orun={v:1,t:Date.now()-1e6,s:5,st:'a',tier:1,cur:{s:5,goal:'clear',kind:'normal',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false},p:{hp:77,sp:4,spf:0,w:6,sk:{vit:1,end:0,mig:2,swi:0,reg:0,kni:1},bo:{might:1}},ST:{kills:3,dealt:100,taken:20,time:50,chests:0,sp:4},co:0};
  localStorage.setItem('cc_save3',JSON.stringify(old));localStorage.setItem('cc_run1',JSON.stringify({rt:Date.now()-1e6,run:orun}));
  const e0=errs0();loadSlot(1);rec('B0 old save loads: fiN 0, no trident, vampire kept',SAVE.fiN===0&&!SAVE.wf[6]&&SAVE.race==='vampire'&&!!RUN,{fiN:SAVE.fiN,wf:SAVE.wf,race:SAVE.race,run:!!RUN});
  resumeRun();cut=null;rec('B1 old run continues: weapon 6 not owned falls back to one carried, blood bar empty',P.w===1&&P.bd===0&&!P.bdOn&&P.hp===77&&P.vamp,{w:P.w,bd:P.bd,bdOn:P.bdOn,hp:P.hp});
  run(3);const de=drawOk();rec('B2 old run plays and draws',!de&&errs0()===e0&&isFinite(P.x),{de,errs:(window.__errs||[]).slice(e0)});
  const code=makeCode();localStorage.clear();loadSlot(1);const ok=loadCode(code);rec('B3 its save code loads on a fresh device',ok&&SAVE.race==='vampire'&&SAVE.fiN===0&&!!RUN,{ok,race:SAVE.race})}
 /* C: the new things through a save code: trident owned and carried, fish race, fiN, the run's trident enhancement and blood bar */
 {fresh(1);SAVE.wf[6]=1;SAVE.wl=[6,0];SAVE.fiN=2;SAVE.races=['fish','vampire'];SAVE.race='vampire';save();startPlay();cut=null;P.w=6;P.en={6:4};stats();P.bd=.42;
  setupStage(3,flood(3));cut=null;arrived();toTitle();const code=makeCode();localStorage.clear();loadSlot(1);loadCode(code);
  rec('C0 code carries trident, races, fiN',SAVE.wf[6]===1&&SAVE.wl.includes(6)&&SAVE.races.includes('fish')&&SAVE.fiN===2,{wf:SAVE.wf,wl:SAVE.wl,races:SAVE.races,fiN:SAVE.fiN});
  rec('C1 code carries the run: trident enhancement and blood bar',!!RUN&&RUN.p.en[6]===4&&Math.abs(RUN.p.bd-.42)<1e-3,{run:RUN&&RUN.p});
  resumeRun();cut=null;rec('C2 it continues on the flooded island with both',CUR.haz==='flood'&&P.en[6]===4&&Math.abs(P.bd-.42)<1e-3&&P.w===6,{haz:CUR.haz,en:P.en,bd:P.bd,w:P.w})}
 /* D: merges keep the new fields */
 {fresh(0);SAVE.fiN=1;SAVE.t=1000;const b={fiN:2,races:['fish'],race:'fish',wf:{6:1},wl:[6,0],t:5000};mergeSave(b);
  rec('D0 merge: fiN is the larger, fish below 3 not unlocked by count, but owned in the newer copy kept',SAVE.fiN===2&&SAVE.wf[6]===1&&SAVE.races.includes('fish')&&SAVE.race==='fish'&&SAVE.wl.includes(6),{fiN:SAVE.fiN,races:SAVE.races,race:SAVE.race,wl:SAVE.wl});
  const b2={fiN:5,t:1};mergeSave(b2);rec('D1 merge: an older copy with fiN 5 unlocks fish',SAVE.fiN===5&&SAVE.races.includes('fish'),{fiN:SAVE.fiN});
  const b3={fiN:'x',races:[3,'fish',null],wf:{6:'yes',9:1},t:1};mergeSave(b3);cleanSave();rec('D2 merge of junk values stays sane',SAVE.fiN===5&&!SAVE.wf[9],{fiN:SAVE.fiN,wf:SAVE.wf})}
 /* E: the blood bar in every checkpoint: arrival ('a'), cleared ('b'), won ('w') */
 for(const d of [0,1,2,3]){
  fresh(d);SAVE.races=['vampire'];SAVE.race='vampire';save();startPlay();cut=null;stats();
  setupStage(4,{s:4,kind:'normal',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false});cut=null;P.bd=.6;P.hp=P.mh*.5;P.bdOn=0;arrived();enemies=[];
  P.bd=.9;toTitle();resumeRun();cut=null;
  rec('d'+d+' E0 continue an island in progress: the blood bar as on arrival',Math.abs(P.bd-.6)<1e-3,{bd:P.bd});
  enemies=[];run(.2);const bdc=P.bd;toTitle();resumeRun();cut=null;
  rec('d'+d+' E1 continue a cleared island: the blood bar as when it was cleared',cleared&&Math.abs(P.bd-bdc)<2e-3,{bd:P.bd,bdc,cleared});
  P.bd=.7;mode='win';runOver(true);const wrun=RUN&&RUN.st;
  toTitle();resumeRun();cut=null;
  rec('d'+d+' E2 continue after beating the Count (endless): the blood bar is kept, as it is when you go on without quitting',wv===NS+2&&Math.abs((P.bd||0)-.7)<1e-3,{bd:P.bd,wv,wrun})}
 /* F: a flooded island checkpoint: continued in progress and cleared, the water's state starts sane */
 for(const race of ['human','fish']){fresh(2);if(race!=='human'){SAVE.races=[race];SAVE.race=race}SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;P.w=6;stats();
  setupStage(6,flood(6));cut=null;arrived();run(.5);toTitle();resumeRun();cut=null;run(.5);
  rec(race+' F0 flooded island continued: water and air are set',CUR.haz==='flood'&&wtCur===CUR&&(race==='fish'?P.wtAir===Infinity:P.wtAir>11),{haz:CUR.haz,air:P.wtAir});
  enemies=[];run(.3);toTitle();resumeRun();cut=null;run(.5);const de=drawOk();
  rec(race+' F1 cleared flooded island continued: plays and draws, air full',cleared&&!de&&(race==='fish'||P.wtAir>=11.9),{cleared,de,air:P.wtAir})}
 /* G: a hand-built run with a flood on a meadow island, and a flood on a chase and a climb goal: continue, play, draw */
 for(const c of [{goal:'clear',th:'meadow'},{goal:'chase',th:'lagoon'},{goal:'climb',th:'lagoon'}]){fresh(1);setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Sunlit Meadow',haz:'',chest:false,forge:false});cut=null;arrived();
  RUN.cur=Object.assign({},RUN.cur,{goal:c.goal,th:c.th,haz:'flood'});writeRun();const e0=errs0();toTitle();readRun(1);resumeRun();cut=null;run(3);const de=drawOk();
  rec('G odd flooded checkpoint '+c.goal+'/'+c.th+': continues, plays and draws without error',mode==='play'&&!de&&errs0()===e0&&isFinite(P.x)&&isFinite(P.y),{mode,de,errs:(window.__errs||[]).slice(e0),haz:CUR.haz,wt:wtY()})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

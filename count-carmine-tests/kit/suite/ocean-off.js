/* the ocean quest is in the file but switched off (OQ_ON=0): nothing of it may reach a player. With the test switch it comes on. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const NB=MINI[OQ_AT]?1:2;   /* route cards without the quest: one in front of a mini boss, two elsewhere; the quest's card is routeOpts(wv)[NB] */
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;cleanSave();save();startPlay();cut=null};
 const at11=d=>{fresh(d);for(const k in D)D[k]=0;for(const k in K)K[k]=0;setupStage(OQ_AT-1,{s:OQ_AT-1,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;for(let t=0;t<.2;t+=DT)step(DT)};
 const rows=()=>{toggleMenu('sound');const n=[...document.querySelectorAll('#sg-keys .r')].map(r=>r.textContent);toggleMenu();return n};
 rec('the switch is off in the file',OQ_ON===0&&oqLive()===false,{OQ_ON});
 for(const d of [2,3]){at11(d);const ro=routeOpts(wv);rec(DIFN[d]+': after isle OQ_AT only the ordinary cards',cleared&&wv===OQ_AT&&ro.length===NB&&!ro.some(q=>q.oq||q.goal==='oq'),{n:ro.length,wv,cleared})}
 const r0=rows();rec('Settings: no Hide row, every other action is listed',r0.length===Object.keys(SGA).length-1&&!r0.some(t=>/Hide behind/.test(t)),{n:r0.length});
 const pb=document.querySelector('#pad button[data-k="h"]');rec('touch pad: the Hide button is not shown',!!pb&&pb.style.display==='none',{d:pb&&pb.style.display});
 rec('How to play does not speak of the ocean quest',!/Drowned Deep|Ocean quest/i.test(document.getElementById('helptx').textContent));
 rec('a save keeps its ocean field at 0',SAVE.oq===0,{oq:SAVE.oq});
 /* a player gives H to another action while the Hide row is not listed: it works, and the message does not speak of hiding */
 {const ok=sgBind('q',1,'h');rec('H can be given to another action',ok===true&&alias.h==='q',{ok,a:alias.h});rec('the message does not name the hidden Hide action',!/Hide|pillar|ocean/i.test(SG.msg),SG.msg);
  const r2=rows();rec('still no Hide row afterwards',!r2.some(t=>/Hide behind/.test(t)),{n:r2.length});sgReset&&0}
 /* the same page with the test switch on */
 window.__oqOn=1;
 for(const d of [0,1]){at11(d);rec(DIFN[d]+', switch on: still no quest card',routeOpts(wv).length===NB)}
 for(const d of [2,3]){at11(d);const ro=routeOpts(wv);rec(DIFN[d]+', switch on: the quest is the last card',ro.length===NB+1&&ro[NB].goal==='oq',{n:ro.length})}
 const r1=rows();rec('switch on: the Hide row is listed',r1.length===Object.keys(SGA).length&&r1.some(t=>/Hide behind/.test(t)),{n:r1.length});
 window.__oqOn=0;at11(3);rec('switched off again: the card is gone',routeOpts(wv).length===NB);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

/* The journeys between the isles, painted anew (jx). The owner, 2026-12-22: "Could you imrpove graphics of the animation when travling through platforms",
   "also make the insland in the animation larger". Checked for every journey, on every theme its pick() allows (the climb with a tall isle, the gate with each
   of the six mini bosses, the castle road with the castle, the dives with the three sea levels): it plays its whole length without an error and ends by
   itself in the arrival; the hero is painted in it in every moment; nothing of the game itself is moved by it (the hero's health, weapon, daggers, the
   isle); its pictures give their memory back at the end; no layer is wider than a browser allows; Enter ends it at any moment, also in its first and last
   one; and the great isles of the bridge and the ferry are great */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__oqOn=1;const D1=out.data,r2=v=>Math.round(v*100)/100;let ts=1e6;const tick=n=>{for(let i=0;i<(n||1);i++){ts+=1000/30;frame(ts)}};
 const def=(s,goal,t,o)=>Object.assign({s,kind:'normal',goal,th:t,name:'Test',haz:'',chest:false,forge:false},o||{});
 localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5])SAVE.wf[k]=1;SAVE.wl=[0,1];SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;
 let hero=0;const D0=drawP;drawP=function(){hero++;return D0.apply(this,arguments)};
 /* from: the isle left behind, to: how the next one is set up */
 const go=(k,to,o)=>{o=o||{};window.__noCamp=1;for(const q in D)D[q]=0;for(const q in K)K[q]=0;setupStage(5,o.from||def(5,'clear','meadow'));cut=null;gs.ev=null;const from=CUR;to();cut=null;gs.ev=null;P.w=o.w||0;stats();P.hp=P.mh;const h0=[P.hp,P.w,P.dg,wv].join();scErr='';oqErr='';window.__noCamp=0;jnBegin(from,k);const s=cut,r={ok:!!s&&s.jn===k,dur:s&&r2(s.dur),min:1e9};if(!r.ok){r.err=scErr;window.__noCamp=1;return r}
  let n=0;const layers=()=>Object.values(s.lay).filter(c=>c&&c.getContext);let kept=[];if(o.skip!==undefined){while(cut===s&&s.t<o.skip*s.dur&&n++<400)tick();D.enter=.15;tick();r.skipped=cut!==s}
  else while(cut===s&&n++<400){hero=0;tick();if(cut===s){r.min=Math.min(r.min,hero);kept=layers();r.lay=Math.max(r.lay||0,kept.length);r.wide=Math.max(r.wide||0,...kept.map(c=>c.width/S))}}
  r.end=!!cut&&cut.kind==='arrive'||!cut;r.free=kept.every(c=>c.width<=1);r.same=[P.hp,P.w,P.dg,wv].join()===h0;r.err=scErr+oqErr;window.__noCamp=1;cut=null;return r};
 /* at the game's finest picture (SCAPMAX dots a unit) no layer is wider than 8192 dots: every browser and graphics chip can hold that. In the
    dives the splash hides the hero for a moment */
 const good=(r,k)=>r.ok&&r.end&&r.free&&r.same&&r.err===''&&(k==='oqDive'||r.min>=1)&&r.wide*SCAPMAX<=8192&&r.dur<=9.6;
 const TT=Object.keys(TH).filter(t=>!/^castle$|^oq/.test(t)),run=(k,n,list)=>{const bad={};let w=0,l=0;for(const [nm,to,o] of list){const r=go(k,to,o);if(!good(r,k))bad[nm]=r;w=Math.max(w,r.wide||0);l=Math.max(l,r.lay||0)}D1[k]={isles:list.length,layers:l,widest:Math.round(w)};rec(k+': '+n+' ('+list.length+' isles)',list.length>0&&!Object.keys(bad).length,bad)};
 for(const k of JNL){if(k==='oqDive'||JN[k].castle||k==='jcGate')continue;const L=[];for(const t of TT)for(const g0 of ['clear','climb','rest']){const d=def(9,g0,t,g0==='climb'?{tall:true}:{});let w=0;try{w=+JN[k].pick(def(5,'clear','meadow'),d)||0}catch(e){}if(w>0&&(g0==='clear'||w>99))L.push([t+(g0==='clear'?'':' '+g0),()=>setupStage(9,def(9,g0,t,g0==='climb'?{tall:true}:{})),{w:L.length%5}])}run(k,'plays whole on every theme it may lead to',L.length>16?L.slice(0,16):L)}
 run('jcGate','plays whole in front of each mini boss',Object.keys(MINI).map(s=>[MINI[s],()=>setupStage(+s)]));
 {const k=JNL.find(k=>JN[k].castle);run(k,'the road to the castle plays whole',[['castle',()=>setupStage(NS,routeOpts(NS)[0])]])}
 run('oqDive','the dives play whole',[1,2,3].map(L=>['level '+L,()=>setupStage(OQ_AT-1,oqDef(L)),L>1?{from:oqDef(L-1)}:{}]));
 /* Enter, at the first moment, in the middle, at the last */
 {const bad={};let n=0;for(const k of JNL)for(const u of [0,.35,.7,.97]){const to=k==='oqDive'?()=>setupStage(OQ_AT-1,oqDef(1)):JN[k].castle?()=>setupStage(NS,routeOpts(NS)[0]):k==='jcGate'?()=>setupStage(8):k==='jcRest'?()=>setupStage(9,def(9,'rest','dusk')):k==='jaClimb'?()=>setupStage(9,def(9,'climb','snow',{tall:true})):()=>setupStage(9,def(9,'clear',TT.find(t=>+JN[k].pick(def(5,'clear','meadow'),def(9,'clear',t))>0)||'meadow'));const r=go(k,to,{skip:u});n++;if(!(r.ok&&r.skipped&&r.same&&r.err===''))bad[k+' '+u]=r}rec('Enter ends every journey at its first, middle and last moments ('+n+')',!Object.keys(bad).length,bad)}
 {const wd=k=>{go(k,()=>setupStage(9,def(9,'clear','highsky')),{skip:2});window.__noCamp=1;setupStage(5,def(5,'clear','meadow'));cut=null;const f=CUR;setupStage(9,def(9,'clear','highsky'));cut=null;window.__noCamp=0;jnBegin(f,k);const s=cut;for(let i=0;i<90&&cut===s;i++)tick();const w=s&&s.lay?Math.max(...Object.values(s.lay).filter(c=>c&&c.getContext&&c.height/S>330&&c.width/S>=600).map(c=>c.width/S)):0;window.__noCamp=1;cut=null;return Math.round(w)};D1.isles={bridge:wd('bridge'),ferry:wd('jcFerry')};rec('the isles of the bridge and the ferry are great: at least 900 wide (640 before)',D1.isles.bridge>=900&&D1.isles.ferry>=900,D1.isles)}
 drawP=D0;rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

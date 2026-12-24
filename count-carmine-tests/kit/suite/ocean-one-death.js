/* one death for a sea beast (the owner, 2026-12-25: "also we don't need 2 death animations for the sea creatures. just make it one which is the one where you do your finisher"): after the hero's
   finishing move the crab, the serpent and the Hydra no longer die once more in a scene of their own. Behind the wave they lie as that scene would have left them, the level is won at once, and they
   crumble. Enter in the finishing move leads to the very same end. The Hydra's trident scene follows as before */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=0;window.__noFast=1;const DT=1/60,keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0},OLD=/^(oqc_death|oqc_bell_(fall|settle)|oqs_death|oqh_death|oqh_head_fall)/;
 const snd=[],sf=sfx;sfx=function(n){if(typeof OQSIL==='undefined'||!OQSIL)snd.push(n);return sf.apply(this,arguments)};const sc=[];   /* every scene that is really shown: seen running at the end of a picture */
 const fresh=(L,w)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=4;SAVE.wl=[w,w?0:1];SAVE.dsel=2;DIFF=2;cleanSave();save();startPlay();cut=null;P.w=w;stats();window.__noCamp=1;setupStage(OQ_AT-1,oqDef(L));window.__noCamp=0;cut=null;gs.ev=null;fade=0;P.hp=P.mh;keys();return gs.oqB};
 let ts=1e6;const go=(sec,fn)=>{for(let t=0;t<sec-1e-9;t+=DT){P.hp=P.mh;hst=0;ts+=1000/60;frame(ts);if(SCN&&!sc.includes(SCN))sc.push(SCN);if(fn&&fn(t)===false)return t}return sec};
 const NM=['','the crab','the serpent','the Hydra'];
 for(const L of [1,2,3])for(const [w,skip] of [[0,0],[5,0],[2,1]]){const b=fresh(L,w);go(2.5,()=>{P.x=clamp(b.tg[0].x-130,60,WW-60)});sc.length=0;snd.length=0;for(let i=0;i<40&&!SCN;i++){const o=b.tg.find(q=>!q.dead);if(o){o.hp=1;P.act='H';hurtFoe(o,1e6,'H')}go(.02)}
  const n0=sc.length,first=SCN;let t=0,tw=-1,te=-1,ns=0;go(1);if(skip){D.enter=.15}
  go(14,()=>{t+=DT;if(te<0&&SCN!==first)te=t;if(tw<0&&cleared)tw=t;if(te>=0&&t>te+.4)return false});
  const id=NM[L]+', '+WP[w].n+(skip?', skipped':''),trj=L===3,extra=sc.filter(s=>s!==first).length,old=snd.filter(q=>OLD.test(q));out.data[id]={scenes:sc.length,te:+te.toFixed(2),won:+tw.toFixed(2),old,stay:b.oqvStay,full:b.oqvFull,st:b.key==='crab'?+(b.st.dth||0).toFixed(2):b.key==='serp'?+(b.st.sink||0).toFixed(2):b.st.hd.filter(h=>h.ld).length};
  rec(id+': one finishing scene, no second death (the Hydra: the trident scene alone comes after it)',n0===1&&!!first&&first.sea===1&&extra===(trj?1:0),out.data[id]);
  rec(id+': the level is won the moment the finishing scene is over',te>0&&tw>=0&&tw-te<.1,out.data[id]);
  rec(id+': no sound of the old death is heard',!old.length,old);
  rec(id+': the beast lies as its own death would have left it, then crumbles',b.oqvStay===1&&b.dead&&(b.key==='crab'?b.st.dth>=.99:b.key==='serp'?b.st.sink>=.99&&b.st.grey>=.99:b.st.hd.every(h=>h.ld>0&&Math.abs(h.y-(G-HBLIE[h.i]))<12))&&(L===3||b.oqvRm!==undefined),out.data[id])}
 /* without a finishing move (a build or a test that has it switched off) the beast still dies its own death */
 {OQF_ON=0;const b=fresh(1,0);go(2.5);sc.length=0;for(let i=0;i<40&&!SCN;i++){const o=b.tg.find(q=>!q.dead);if(o){o.hp=1;hurtFoe(o,1e6,'H')}go(.02)}rec('with the finishing moves switched off the own death is still there',sc.length===1&&!sc[0].sea&&sc[0].d>2,sc.map(s=>s.d));OQF_ON=1;scDrop()}
 sfx=sf;rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs,scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

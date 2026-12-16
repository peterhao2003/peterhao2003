/* the real frame loop (virtual time): throw knives, daggers and orbs at the island's own foes for a while; no page errors,
   the impact pieces all expire, the hero's throw pose ends, and nothing was left in a broken state */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const tapK=async k=>{const ev=t=>dispatchEvent(new KeyboardEvent(t,{key:k}));ev('keydown');await wait(40);ev('keyup')};
(async()=>{try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[4]=1;SAVE.wf[5]=1;SAVE.race='vampire';SAVE.wl=[0,4];startPlay();cut=null;
 let maxL=0,maxFx=0,thrown=0;const seen={K:0,D:0,O:0};
 const watch=setInterval(()=>{maxL=Math.max(maxL,thwL.length);maxFx=Math.max(maxFx,fx.length);const t=thwAge();if(t)seen[t.k]++;P.hp=P.mh},16);
 for(const w of [0,4,5]){P.w=w;stats();for(let i=0;i<6;i++){P.kt=0;P.ktk=0;await tapK('q');thrown++;await wait(380);await tapK(i%2?'e':'d');await wait(200)}}
 await wait(2500);clearInterval(watch);
 rec('throws ran in the live loop without page errors',!(window.__errs||[]).length,window.__errs);
 rec('the throw pose was seen for all three kinds',seen.K>0&&seen.D>0&&seen.O>0,seen);
 rec('impact pieces stay few and all expire',maxL<=48&&thwL.length===0,{maxL,left:thwL.length});
 rec('particles stay under the cap',maxFx<=760,{maxFx});
 rec('no throw pose after the throws',!thwAge()&&!thwH,{age:thwAge(),thwH});
 out.data={thrown,seen,maxL,maxFx,mode,S};
}catch(e){rec('threw',false,String(e.stack||e))}finish()})()})();

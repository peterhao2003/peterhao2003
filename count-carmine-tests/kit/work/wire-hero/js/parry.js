(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;const run=s=>{let t=0;while(t<s){step(DT);t+=DT}};localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(1);cut=null;enemies=[];zones=[];eshots=[];run(.2);
 const o=mk('goblin',P.x+40,G,{});o.f=-1;enemies.push(o);o.tm=99;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};const reset=()=>{keys();P.st=P.ms;P.hurt=0;P.pcd=0;P.blk=0;run(.05);o.x=P.x+40;o.f=-1};
 const tryHit=()=>{P.hurt=0;o.x=P.x+40;o.f=-1;return foeHit(o,5,5,80)};
 reset();press('f');run(.05);rec('a fresh press parries a hit in its window',tryHit()===2,{});rel('f');run(.05);
 rec('after a successful parry there is no wait',!(P.pcd>0),{pcd:P.pcd});
 reset();press('f');run(.05);rel('f');run(.05);press('f');run(.05);const r1=tryHit();rel('f');
 rec('a tap that missed, then another tap 0.1 s later: only a block, no parry',r1===3,{r:r1,pcd:P.pcd});
 reset();press('f');run(.6);const r2=tryHit();rel('f');rec('holding F past the window blocks',r2===3,{r:r2});
 run(.3);press('f');run(.05);const r3=tryHit();rel('f');rec('0.35 s after the window ran out: still no parry',r3===3,{r:r3,pcd:P.pcd});
 reset();press('f');run(.05);rel('f');run(1.05);press('f');run(.05);const r4=tryHit();rel('f');rec('1 s after a missed tap, a parry works again',r4===2,{r:r4,pcd:P.pcd});
 reset();let par=0,hits=0;for(let i=0;i<20;i++){press('f');run(.03);if(i%5===4){hits++;if(tryHit()===2)par++}run(.01);rel('f');run(.06)}rec('mashing F while hits come every 0.5 s: at most the first is parried',par<=1,{par,hits});out.data.mash={par,hits};
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

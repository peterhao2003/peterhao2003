(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;const run=s=>{let t=0;while(t<s){step(DT);t+=DT}};localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 let s=-1,def=null;for(let i=0;i<NS&&!def;i++){for(const d of routeOpts(i))if(d.goal==='climb'){def=d;s=i;break}}
 if(!def){for(let i=1;i<NS;i++){const d=Object.assign({},routeOpts(i)[0],{goal:'climb',tall:1});def=d;s=i;break}}
 setupStage(s,def);cut=null;enemies=[];chests=[];run(.2);clearStage();BOFF=null;
 const top=gs.top,x0=2*top.x-top.x1;P.x=top.x1-20;P.y=top.y;P.on=true;P.vy=0;run(.1);out.data.top={x0,x1:top.x1,y:top.y,tall:!!CUR.tall,pending};
 menuAct({},'stay');run(.5);
 rec('on a climb island, Stay puts the hero back on the summit ledge, away from its end',P.x>=x0&&P.x<=top.x1-60&&Math.abs(P.y-top.y)<3&&!pending,{x:P.x,y:P.y,x0,x1:top.x1,pending});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

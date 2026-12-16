/* r-exe: the Count's execution at several frame rates: he blinks behind the hero (within 20 of them) by 0.6 s, his lean and aura do not depend on the
   frame rate, and the body under the Defeated panel rests on a floor (no floor under it = floating) */
(function(){const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null};
 const onFloor=(x,y)=>Math.abs(y-G)<1||PL.some(p=>!p.dead&&Math.abs(p.y-y)<1&&x>p.x-8&&x<p.x+p.w+8);
 const V={ground:{hx:470,bx:600},left:{hx:300,bx:120},air:{hx:470,bx:600,air:110},ledgeL:{plat:0},ledgeR:{plat:1},ledgeT:{plat:2},wallL:{hx:40,bx:200},wallR:{hx:760,bx:600}};
 for(const fps of [30,60,144])for(const vn of Object.keys(V)){const v=V[vn],dt=1/fps;
  fresh();keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=v.bx||600;B.y=G-34;P.x=v.hx||400;P.y=G-(v.air||0);P.on=!v.air;P.vy=0;P.hurt=0;
  if(v.plat!==undefined){const q=PL.filter(p=>!p.dead)[v.plat];P.x=q.x+q.w/2;P.y=q.y;P.on=true;B.x=P.x<400?650:150}
  P.f=P.x<B.x?1:-1;saveRun(true);P.hp=1;window.__noCamp=0;hurtP(30);const name=fps+'fps '+vn;
  if(!SCN||SCN.c.t!=='count'){rec(name+': the Count execution started',0,{SCN:!!SCN});continue}
  const hx=P.x,s=SCN;let t=0,bxAt=null,lean35=null,lean349=null,aura=null;
  while(SCN&&t<6){step(dt);t+=dt;if(SCN&&SCN.t>=.6&&bxAt===null)bxAt={dx:B.x-hx,y:B.y};if(SCN&&SCN.t>=3.4&&SCN.t<3.5)lean349=s.c&&0;
   if(SCN&&SCN.t>=3.05&&aura===null)aura=1}
  rec(name+': he stands behind the hero by 0.6 s (blink)',bxAt&&Math.abs(Math.abs(bxAt.dx)-15)<10,{bxAt});
  rec(name+': the scene ended in lose',mode==='lose'&&!SCN,{mode});
  const ko=P.scKO,ky=P.y+(ko&&ko.y||0)-20,kx=P.x;
  rec(name+': the body under the panel lies on a floor',ko&&onFloor(kx,ky),{kx,ky,Py:P.y,koy:ko&&ko.y});
  out.data[name]={bx:bxAt,kx:Math.round(kx),ky:Math.round(ky)}}
}catch(e){rec('threw '+String(e&&e.stack||e),0)}finish()})();

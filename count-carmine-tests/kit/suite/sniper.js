(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;const run=(s,f)=>{let t=0;while(t<s){if(f&&f(t))break;step(DT);t+=DT}return t};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(d)=>{localStorage.clear();readSave(1);cleanSave();SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 // 1) spawning over many islands
 fresh(0);let seen=0,bad=[],caps=[];
 for(let rep=0;rep<6;rep++)for(let s=0;s<40;s++){const opts=routeOpts(Math.min(s,NS-1));for(const d0 of opts){if(['boss','mini','rest','climb'].includes(d0.goal))continue;const d=Object.assign({},d0,{s});setupStage(s,d);cut=null;
  const sn=enemies.filter(o=>o.t==='sniper');if(sn.length){seen++;
   /* the ledges that were steady when the snipers were placed: the forge of a flooded island comes after them (hnLedge) and adds its own ledge, stops a moving one above it (its amp stays) and makes a low one it overlaps plain */
   const hf=PL.find(p=>p.hnF),late=p=>p.hnF||p.amp>0||hf&&p.y>=270&&p.x<hf.x+hf.w&&p.x+p.w>hf.x,top=Math.min(...PL.filter(p=>p.sn||!p.mvx&&!p.cr&&!p.bo&&!late(p)).map(p=>p.y));
   if(!sn.every(o=>o.on&&PL.some(p=>p.sn&&p.y===o.y&&Math.abs(p.x+p.w/2-o.x)<1))||(sn.length===1&&sn[0].y!==top))bad.push({s,y:sn[0].y,top,on:sn[0].on,n:sn.length});   /* with two snipers the second may stand on a special ledge that was made plain for it */if(s<6)bad.push({early:s});if(sn.length>(Math.min(s,21)>=15?2:1))caps.push({s,n:sn.length});if(sn.some(o=>o.els))bad.push({elite:s})}}}
 rec('snipers appear from isle 7 on, on the highest steady ledge, never elite',seen>10&&!bad.length,{seen,bad:bad.slice(0,5)});
 rec('at most one sniper per island (two from isle 16)',!caps.length,caps.slice(0,5));
 // 2) behaviour: stays put, aims >= 1.1 s, shoots
 const o0x=()=>{const s0=enemies.find(o=>o.t==='sniper');return s0&&s0.x>WW/2?60:WW-60};
 const arena=()=>{fresh(0);let d=null,s=9;for(const o of routeOpts(s))if(o.goal==='clear'){d=o;break}d=d||Object.assign({},routeOpts(s)[0],{goal:'clear'});setupStage(s,d);cut=null;
  enemies=enemies.filter(o=>o.t==='sniper');if(!enemies.length){const o=mk('sniper',400,G);enemies.push(o);placeSnipers()}
  {const z=mk('zombie',o0x(),G,{tm:99});z.hp=z.mh=1e9;z.s='stagger';z.tm=1e9;enemies.push(z)}gs.ev=null;keys();const o=enemies[0];P.x=clamp(o.x-300,40,WW-40);P.y=G;P.on=true;P.hp=P.mh;P.st=P.ms;cam=clamp(P.x-W/2,0,WW-W);o.tm=.5;return o};
 let o=arena();const x0=o.x,y0=o.y;let ws=-1,shot=-1;run(4,t=>{P.hp=P.mh;P.hurt=0;if(ws<0&&o.s==='wind')ws=t;if(shot<0&&eshots.some(a=>a.kind==='snipe'))shot=t;return false});
 rec('it aims for 1.1 s before it looses',ws>=0&&shot>=0&&shot-ws>=1.09,{ws,shot});
 run(6,()=>{P.hp=P.mh;P.hurt=0});rec('it never leaves its ledge',o.x===x0&&Math.abs(o.y-y0)<1&&o.on,{x0,y0,x:o.x,y:o.y});
 // 3) damage when hit
 const hitTest=(mode)=>{o=arena();eshots=[];P.hp=P.mh;P.hurt=0;P.st=P.ms;let r=null;
  run(6,t=>{if(mode==='block'){K.f=1;press('f');P.blk=1;P.bt=1}
   if(mode==='parry'){const a=eshots.find(a=>a.kind==='snipe');if(a&&Math.hypot(a.x-P.x,a.y-(P.y-26))<a.vx*0+60&&!r){r=1;keys();press('f')}}
   return P.hp<P.mh||knives.some(k=>k.dfl)&&mode!=='parry'||(mode==='block'&&P.st<P.ms-20)});return r};
 o=arena();P.hp=P.mh;P.hurt=0;let hp0=P.hp;run(5,()=>P.hp<hp0);const taken=hp0-P.hp;
 rec('an arrow that lands takes at least a quarter of your health (Easy)',taken>=P.mh*.25-1,{taken,mh:P.mh});
 o=arena();P.hurt=0;P.st=P.ms;keys();press('f');let st0=P.st;run(5,()=>{P.blk=1;P.bt=9;K.f=1;return st0-P.st>=20});
 rec('holding block stops it and costs about 35 stamina',P.hp===P.mh&&st0-P.st>=30,{hp:P.hp,mh:P.mh,st:st0-P.st});
 // 4) parry: press F 0.08 s before it arrives
 o=arena();keys();P.hurt=0;let pressed=0,dfl=0;run(6,()=>{const a=eshots.find(a=>a.kind==='snipe');if(a&&!pressed){const d=Math.hypot(a.x-P.x,a.y-(P.y-26));if(d<SNV*.08){pressed=1;press('f')}}if(knives.some(k=>k.dfl))dfl=1;return o.dead});rel('f');
 rec('a parry just before it lands sends it back and kills the sniper',pressed&&dfl&&o.dead&&P.hp===P.mh,{pressed,dfl,dead:o.dead,hp:P.hp,mh:P.mh});
 // 5) normal difficulty one-shot check
 fresh(1);setupStage(9,Object.assign({},routeOpts(9)[0],{goal:'clear'}));cut=null;enemies=[];const q=mk('sniper',400,G);enemies.push(q);placeSnipers();P.x=clamp(q.x-300,40,WW-40);P.y=G;P.on=true;P.hp=P.mh;P.hurt=0;cam=clamp(P.x-W/2,0,WW-W);q.tm=.2;let h0=P.hp;run(5,()=>P.hp<h0);out.data.normalHit={taken:h0-P.hp,mh:P.mh};
 // 6) ledges event leaves its ledge
 o=arena();const y6=o.y;   /* its height on THIS island: y0 belongs to the first arena, and an island built later can put the top steady ledge elsewhere */
 gs.ev={k:'ledges',t:0,ph:0,on:0,dir:1,w:0,list:null};run(3,()=>{P.hp=P.mh;P.hurt=0});
 rec('the crumbling-ledges event never drops it',o.on&&Math.abs(o.y-y6)<1,{y:o.y,y6,y0,on:o.on});
 // 7) drawing while aiming and with arrows in flight
 o=arena();o.s='wind';o.tm=.2;o.an=.3;eshots.push({kind:'snipe',x:o.x,y:o.y-30,vx:-500,vy:300,d:30,src:o});knives.push({x:300,y:200,vx:900,vy:-200,a:0,d:30,k:'K',ar:1,pierce:1,hit:[],c:'#ffd24a',tr:0});
 let derr=null;try{draw();o.tm=.8;draw()}catch(e){derr=String(e.stack||e)}rec('drawing the aim line, its arrow and a deflected arrow works',!derr,derr);
 // 8) a hero can get up to it
 o=arena();const p=PL.find(p=>p.sn);P.x=p.x+p.w/2-60;P.y=G;P.on=true;keys();let top=false;
 press('w');press(' ');run(.25);rel('w');rel(' ');press('w');press(' ');run(.05);rel('w');rel(' ');press('d');run(1.2,()=>{if(P.on&&Math.abs(P.y-p.y)<2)top=true;return top});keys();
 out.data.reach={top,ply:p.y,y:P.y};
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

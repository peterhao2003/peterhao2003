window.__pwOnly='trident snow';window.__hl=[];{const o=hurtP;window.hurtP=function(d,pc,iv){const h=P.hp;const r=o.apply(this,arguments);if(P.hp<h)window.__hl.push({d,pc,iv,h,after:P.hp,red:P.red,DMUL,st:(new Error().stack||'').split('\n').slice(2,5).join('|')});return r}}
{const o2=step;window.__hp=[];window.step=function(dt){const h=P.hp;o2(dt);if(P.hp<h-30)window.__hp.push({h,a:P.hp,T})}}
/* a random bot plays the trident (and other weapons on flooded islands) on many islands, races and difficulties: no page error, no NaN, no softlock */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120,SEC=window.__pwSec||14;
const KS=['a','d','w','s','e','r','g','q','c'];
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
let seed=7;const rr=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const bad=v=>typeof v==='number'&&!isFinite(v)&&v!==Infinity;
function play(name,cfg){
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=cfg.d;DIFF=cfg.d;SAVE.wf[6]=1;SAVE.wf[1]=1;SAVE.wl=[cfg.w,cfg.w===6?1:6];
 if(cfg.race!=='human'){SAVE.races=[cfg.race];SAVE.race=cfg.race}
 if(cfg.arm){SAVE.ar.chest=1;SAVE.ar.helm=1;SAVE.aw=['chest','helm']}
 save();startPlay();cut=null;keys();
 const s=cfg.s;let def;
 if(cfg.mini){s0=+Object.keys(MINI).find(k=>MINI[k]===cfg.mini);setupStage(s0)}
 else{def={s,kind:'normal',goal:cfg.goal||'clear',th:cfg.fl?'lagoon':cfg.th||'meadow',name:cfg.fl?'Sunken Lagoon':'Test',haz:cfg.fl?'flood':cfg.haz||'',chest:true,forge:false};setupStage(s,def)}
 cut=null;P.w=cfg.w;stats();P.en={6:cfg.en||0};
 let t=0,gone=0,maxGone=0,sk=0,maxSk=0,act=0,maxAct=0,nan=null,minHp=P.hp,moves={},err0=(window.__errs||[]).length,deaths=0;
 const ot=window.trTide,ob=window.trBurst,oa=window.trLoose;window.trTide=function(){moves.tide=(moves.tide||0)+1;return ot.apply(this,arguments)};window.trBurst=function(){moves.burst=(moves.burst||0)+1;return ob.apply(this,arguments)};window.trLoose=function(){moves.throw=(moves.throw||0)+1;return oa.apply(this,arguments)};
 try{while(t<SEC){
  if(rr()<.06){const k=KS[Math.floor(rr()*KS.length)];if(K[k])rel(k);else press(k)}
  if(rr()<.02)for(const k of ['e','r','q','w','c'])rel(k);
  if(cfg.fl&&rr()<.004){press('w')}   /* sometimes swim up and float */
  if(mode!=='play'){deaths++;break}
  if(P.hp<P.mh*.6){P.hp=P.mh}P.swUsed=0;P.hlUsed=0;   /* keep the hero alive so every config plays its full time */
  const hp0=P.hp,y0=P.y;step(DT);t+=DT;minHp=Math.min(minHp,P.hp);if(mode!=='play'&&!out.data['why '+name])out.data['why '+name]={hp0,hp:P.hp,y0,y:P.y,x:P.x,mode,pops:pops.slice(-4).map(q=>q.t),B:!!B,mh:P.mh};
  if(trGone()){gone+=DT;maxGone=Math.max(maxGone,gone)}else gone=0;
  if(P.sk0){sk+=DT;maxSk=Math.max(maxSk,sk)}else sk=0;
  if(P.act){act+=DT;maxAct=Math.max(maxAct,act)}else act=0;
  if(P.trA>0)moves.aegis=(moves.aegis||0)+DT;
  if(!nan){for(const k of ['x','y','vy','hp','st','trA','trSw','wtAir'])if(bad(P[k])){nan='P.'+k+'='+P[k];break}
   if(!nan&&P.trO)for(const k of ['x','y','vx','vy'])if(bad(P.trO[k])){nan='trO.'+k;break}
   if(!nan)for(const o of enemies){if(bad(o.x)||bad(o.y)||bad(o.hp)){nan=o.t+' x/y/hp '+o.x+'/'+o.y+'/'+o.hp;break}}
   if(!nan)for(const q of (P.trTd||[]))if(bad(q.x)||bad(q.y)){nan='tide';break}}
  if(enemies.filter(e=>!e.dead).length===0&&cfg.refill){for(let i=0;i<3;i++)enemies.push(mk(['zombie','skeleton','knight','archer','bat'][Math.floor(rr()*5)],clamp(P.x+(rr()<.5?-1:1)*(150+rr()*200),40,WW-40),G))}
 }}catch(e){rec(name+' threw',false,String(e&&e.stack||e))}
 finally{window.trTide=ot;window.trBurst=ob;window.trLoose=oa;keys()}
 /* draw a frame too */
 let de='';try{draw()}catch(e){de=String(e)}
 const errs=(window.__errs||[]).slice(err0);
 rec(name+': no NaN, no page error, draws',!nan&&!errs.length&&!de,{nan,errs,de});
 rec(name+': nothing stuck (trident away < 4.1 s, skill < 3 s, action < 3 s)',maxGone<4.1&&maxSk<3&&maxAct<3,{maxGone,maxSk,maxAct,act:P.act,sk0:P.sk0});
 out.data[name]={played:Math.round(t*10)/10,deaths,moves,minHp:Math.round(minHp),wt:cfg.fl?Math.round((P.wtAir===Infinity?99:P.wtAir)*10)/10:undefined}}
const C=[
 ['trident flooded clear d0 human',{s:5,fl:1,w:6,d:0,race:'human',refill:1}],
 ['trident flooded survive d3 human armor',{s:6,fl:1,goal:'survive',w:6,d:3,race:'human',arm:1}],
 ['trident flooded totems d2 fish',{s:7,fl:1,goal:'totems',w:6,d:2,race:'fish',refill:1}],
 ['trident flooded goblin d1 sylph',{s:5,fl:1,goal:'goblin',w:6,d:1,race:'sylph'}],
 ['trident flooded clear d1 vampire en5',{s:8,fl:1,w:6,d:1,race:'vampire',en:5,refill:1}],
 ['sword flooded clear d2 goblin',{s:5,fl:1,w:0,d:2,race:'goblin',refill:1}],
 ['sword dry clear d2 goblin',{s:5,w:0,d:2,race:'goblin',refill:1}],
 ['bow flooded clear d1 wolfkin',{s:5,fl:1,w:3,d:1,race:'wolfkin',refill:1}],
 ['trident storm d3 wolfkin',{s:6,th:'storm',haz:'lightning',w:6,d:3,race:'wolfkin',refill:1}],
 ['trident snow ice d2 human',{s:9,th:'snow',haz:'ice',w:6,d:2,race:'human',refill:1}],
 ['trident meadow d0 goblin en3',{s:3,w:6,d:0,race:'goblin',en:3,refill:1}],
 ['trident golem d2',{mini:'golem',w:6,d:2,race:'human'}],
 ['trident necro d3 fish',{mini:'necro',w:6,d:3,race:'fish'}],
 ['trident archmage d1',{mini:'archmage',w:6,d:1,race:'sylph'}],
];
let s0;const only=window.__pwOnly;
for(const [n,c] of C){if(only&&!n.includes(only))continue;try{play(n,c)}catch(e){rec(n+' setup threw',false,String(e&&e.stack||e))}}
/* the castle: the Count with the trident */
try{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null;keys();setupStage(NS,routeOpts(NS)[0]);cut=null;P.w=6;stats();
 let t=0,nan=null,e0=(window.__errs||[]).length;while(t<SEC&&mode==='play'){if(rr()<.06){const k=KS[Math.floor(rr()*KS.length)];if(K[k])rel(k);else press(k)}if(P.hp<P.mh*.6)P.hp=P.mh;P.swUsed=0;P.hlUsed=0;step(DT);t+=DT;if(!nan&&(bad(P.x)||bad(P.hp)||(B&&(bad(B.x)||bad(B.hp)))))nan='nan'}
 rec('trident vs the Count d2: no NaN, no page error, full time',t>=SEC-.01&&!nan&&(window.__errs||[]).length===e0,{nan,errs:(window.__errs||[]).slice(e0)})}catch(e){rec('castle threw',false,String(e&&e.stack||e))}
out.data.hl=window.__hl;out.data.hp=window.__hp;finish()})();

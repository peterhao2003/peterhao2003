/* water: a hero can always get out. On every ledge layout (the six wide ones and the arena), from the sea floor at every x:
   holding W brings the head above the surface in time, and swimming to the nearest low ledge and leaping out lands on it, with air to spare */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/60;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const lays=LAY.map((l,i)=>({n:'layout '+i,ww:1600,l})).concat([{n:'arena',ww:1000,l:ARENA}]);
 let worstUp=0,worstOut=0,fails=[],tries=0,minAir=99;
 for(const L of lays)for(let x=30;x<=L.ww-30;x+=40){
  setupStage(8,{s:8,kind:'normal',goal:L.ww===1000?'survive':'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});cut=null;gs.ev=null;gs.t=1e9;gs.wave=1e9;
  enemies=[mk('zombie',-5000,G,{tm:1e9})];eshots=[];zones=[];WW=L.ww;PL=L.l.map(mkPlat);keys();P.hp=P.mh;P.x=x;P.y=G;P.vy=0;P.on=true;step(DT);P.wtAir=12;tries++;
  /* 1: hold W, the head comes out */
  K.w=1;const tu=run(4,()=>!wetP());worstUp=Math.max(worstUp,tu);K.w=0;
  if(wetP()){fails.push({L:L.n,x,why:'head'});continue}
  /* 2: swim to the nearest dry ledge (holding W keeps the head out), get under its near end, leap with a tap of W and steer onto it */
  const dry=PL.filter(p=>p.y<wtLv&&p.y>=260);   /* the low ledges: the high ones (y 205-230) are reached from them with a normal jump */let best=null,bd=1e9;for(const p of dry){const d=x<p.x?p.x-x:x>p.x+p.w?x-p.x-p.w:0;if(d<bd){bd=d;best=p}}
  const tx=clamp(x,best.x+24,best.x+best.w-24);let leapt=0;
  const t2=run(12,t=>{minAir=Math.min(minAir,P.wtAir);keys();const dx=tx-P.x;
   if(!leapt){K.w=1;if(Math.abs(dx)>6){K[dx>0?'d':'a']=1}else if(!wetP()&&P.y<=wtLv+52){D.w=.15;leapt=1}}
   else{if(Math.abs(dx)>4)K[dx>0?'d':'a']=1;if(wtIn(P)&&P.vy>0&&leapt<4){D.w=.15;leapt++}}
   return P.on&&P.y<wtLv&&onPlat(P,best)});
  keys();worstOut=Math.max(worstOut,t2);
  if(!(P.on&&P.y<wtLv))fails.push({L:L.n,x,why:'ledge',px:Math.round(P.x),py:Math.round(P.y),tx,ly:best.y})}
 out.data={tries,worstUp,worstOut,minAir,fails:fails.slice(0,8),nf:fails.length};
 rec('from the sea floor at every x of every layout, holding W gets the head out within 2 s',fails.every(f=>f.why!=='head')&&worstUp<2,{worstUp});
 rec('and swimming to the nearest low ledge and leaping out always lands on it',fails.length===0,{fails:fails.slice(0,8)});
 rec('without ever running out of air on the way',minAir>0,{minAir});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

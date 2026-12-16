(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const fresh=(d,o)=>{o=o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;SAVE.wf[6]=1;SAVE.wl=[6,0];
  if(o.sh){SAVE.shs[o.sh]=o.shl||1;SAVE.she=o.sh}save();startPlay();cut=null;keys()};
 const flood=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});
 const isle=(s,def,w)=>{setupStage(s,def);cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.w=w===undefined?6:w;stats();P.hp=P.mh;P.st=P.ms};
 const sleeper=()=>{const z=mk('zombie',WW-60,G,{tm:9999});z.s='idle';enemies.push(z);return z};
 /* shield */
 fresh(1,{sh:'thr',shl:2});isle(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false},0);sleeper();
 const tg=mk('zombie',P.x+150,G,{tm:9999});tg.hp=tg.mh=999;enemies.push(tg);P.f=1;press('x');run(DT);rel('x');const tr=[];
 run(1.5,t=>{if(Math.round(t*120)%6===0&&tr.length<40)tr.push([+t.toFixed(2),Math.round(tg.hp),P.shOut?[Math.round(P.shOut.x),Math.round(P.shOut.y),P.shOut.ret,P.shOut.rh.length,P.shOut.hit.length]:null,tg.s,Math.round(tg.x)])});
 out.data.sh=tr;
 /* totem */
 fresh(0);setupStage(7,flood(7,'totems'));cut=null;gs.ev=null;const to=enemies.filter(e=>e.t==='totem');const low=to.find(t=>t.y>=G-1);
 P.x=low.x-60;P.y=G;P.on=true;P.f=1;P.w=6;stats();run(.6);const h=low.hp;out.data.tot0={x:low.x,y:low.y,hp:low.hp,px:P.x,py:P.y,st:P.st,w:P.w,NTOT,warded:warded(low)};press('e');run(.05);rel('e');run(.4);out.data.tot1={hp:low.hp,act:P.act,px:P.x,py:P.y};
 /* gust */
 fresh(2);isle(6,flood(6));sleeper();const p=PL.filter(q=>!q.mvx&&!q.bo).sort((a,b)=>b.y-a.y)[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;
 gs.ev={k:'gust',t:.5,ph:0,on:0,dir:1,w:0,list:null};const g1=[];
 run(16,t=>{if(!K.w&&P.y-48>wtLv+40)press('w');if(K.w&&P.y-48<wtLv)rel('w');if(Math.round(t*120)%30===0)g1.push([+t.toFixed(1),Math.round(P.x),Math.round(P.y),K.w,wetP()?1:0,+(P.wtAir||0).toFixed(1),Math.round(P.hp),gs.ev.on>0?1:0,P.on?1:0])});
 out.data.gust=g1;out.data.plat=[p.x,p.y,p.w];
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
const def=(s,goal,haz)=>({s,kind:'normal',goal,th:haz==='flood'?'lagoon':'meadow',name:'Test',haz,chest:false,forge:true});
const run=(sec)=>{let t=0;while(t<sec){step(1/120);t+=1/120}};
const D0={};
/* every layout, flooded: the ledge is dry, fixed, clear of the ledges above */
for(let s=3;s<9;s++)for(const goal of ['clear','survive','totems','goblin']){
 setupStage(s,def(s,goal,'flood'));cut=null;const L=PL.find(p=>p.hnF),tag=goal+' s'+s+': ';
 if(!L){rec(tag+'has a ledge',false);continue}
 const up=PL.filter(p=>!p.hnF&&p.y<270&&p.x0-(p.mvx?p.amp:0)<gs.fx+104&&p.x0+p.w+(p.mvx?p.amp:0)>gs.fx+30);
 const low=PL.filter(p=>!p.hnF&&p.y>=270&&p.x<L.x+L.w&&p.x+p.w>L.x);
 rec(tag+'ledge dry, fixed, forge on it, clear above',gs.hnFy===L.y&&L.y<wtLv-8&&!L.mvx&&!L.cr&&!L.bo&&gs.fx-L.x>=60&&L.x+L.w-gs.fx>=135&&!up.length&&low.every(p=>!p.mvx&&!p.cr&&!p.bo&&p.y===L.y)&&L.x>=0&&L.x+L.w<=WW-40,{fx:gs.fx,L,up,low,WW});
 D0[tag]=gs.fx}
out.data.fx=D0;
/* not flooded: nothing changes */
setupStage(5,def(5,'clear',''));cut=null;rec('dry island: no ledge, forge on the ground at WW-340',!PL.some(p=>p.hnF)&&gs.hnFy===undefined&&gs.fx===WW-340&&hnFy()===G);
setupStage(5,def(5,'rest',''));cut=null;rec('rest stop: no ledge',!PL.some(p=>p.hnF)&&gs.fx===WW/2+200);
/* never broken: quake, ledges event, breakPlat */
setupStage(5,def(5,'clear','flood'));cut=null;enemies=[];gs.ev=null;const L=PL.find(p=>p.hnF);
P.x=gs.fx-40;P.y=G;P.w=2;quake(1);rec('Quake Slam from below leaves the ledge',!L.dead&&PL.some(p=>p.dead&&!p.hnF)===PL.some(p=>!p.hnF&&Math.abs(p.x+p.w/2-P.x)<240),{L});
PL.forEach(p=>p.dead=0);breakPlat(L,4);rec('breakPlat does nothing to it',!L.dead);
enemies=[mk('zombie',60,G,{tm:99})];cleared=false;gs.ev={k:'ledges',t:.01,ph:0,on:0,dir:1,w:0,list:null};P.x=100;P.y=G;run(.1);rec('crumbling-ledges event: no warning on it, others warned',!(L.warn>0)&&PL.some(p=>p.warn>0),{w:L.warn});run(2);rec('crumbling-ledges event: it stands, others fell',!L.dead&&PL.some(p=>p.dead>0));
gs.ev=null;enemies=[];PL.forEach(p=>{p.dead=0;p.warn=0});
/* the forge is used at its height */
cleared=true;P.x=gs.fx-20;P.y=G;P.on=true;P.vy=0;rec('on the sea floor under it: not at the forge',!hnAtF());
/* dropped over the furnace (fx+26..fx+108): the builder keeps that clear of every ledge above, moving ones too. At fx-20 a moving ledge
   80 above sometimes slid under the hero and carried them (7 in 200) */
P.x=gs.fx+60;P.y=L.y-80;P.vy=0;run(.6);rec('hero lands on the ledge and is dry',P.on&&P.y===L.y&&!wtIn(P)&&hnAtF(),{y:P.y,on:P.on});
SAVE.mat.iron=99;SAVE.mat.wood=99;startForge(1,0);rec('forging starts on the ledge',!!FG&&P.y===L.y,{y:P.y});
fx=[];D.w=.1;step(1/120);let n=1;const my=Math.max(...fx.map(p=>p.y));while(FG&&!(FG.done>0)&&n<60){D.w=.1;step(1/120);n++}
rec('forged with 17 taps on the ledge',n===17&&SAVE.wf[1]===1,{n});
rec('the sparks of a tap start above the ledge',my<L.y,{my,y:L.y});
run(4);rec('forge ends, hero still on the ledge',!FG&&P.on&&P.y===L.y,{y:P.y,on:P.on});
/* checkpoints: one saved on arrival and one saved after clearing, and one with no fields of mine at all */
setupStage(6,def(6,'clear','flood'));cut=null;arrived();const fxA=gs.fx;const snap=JSON.stringify(RUN);
rec('checkpoint holds no hn field',!/hn/.test(snap),{snap:snap.slice(0,300)});
resumeRun();cut=null;rec('arrival checkpoint continues with the ledge',mode==='play'&&PL.filter(p=>p.hnF).length===1&&gs.fx===fxA&&gs.hnFy<wtLv,{fx:gs.fx,fxA});
enemies=[];cleared=true;exit=true;saveRun();resumeRun();rec('cleared checkpoint continues with the ledge',mode==='play'&&cleared&&PL.filter(p=>p.hnF).length===1&&gs.hnFy<wtLv);
run(2);rec('steps on after resume',isFinite(P.x)&&mode==='play');
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

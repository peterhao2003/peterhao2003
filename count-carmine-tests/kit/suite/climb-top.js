/* climb: the rock face ends at the summit ledge (ckRim). Nothing of it is drawn above the rim, a hanging hero's hands stop at the rim,
   and the summit is pulled onto from there, with the hands on the rim when the pull starts */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t)=>({s,kind:'normal',goal:'climb',th:t||'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 const keep=()=>{P.hp=P.mh;P.st=P.ms;quiet()};
 const stage=t=>{fresh(1);keys();setupStage(6,def(6,t));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const c=()=>gs.ck,top=()=>gs.top.y,lim=x=>ckRim(x)+CKHAND;
 const hang=(x,dy)=>{keys();P.x=x;P.y=top()+dy;P.on=false;P.vy=0;Object.assign(c(),{face:1,go:1,air:0,man:0,hold:0,dn:0,lie:0,no:0,kt:0})};

 /* the rim itself */
 stage();const a0=2*gs.top.x-gs.top.x1-6,b0=gs.top.x1+6;let above=0,inSpan=1;
 for(let x=0;x<=WW;x+=5){const r=ckRim(x);if(r<top()-.01)above++;if(x>=a0&&x<=b0&&r!==top())inSpan=0}
 rec('the rim is level with the summit ledge across it and never above it',!above&&inSpan,{above,inSpan});
 rec('beside the ledge it drops away (so it does not read as a shelf), most at the island edges',ckRim(a0-40)>top()+10&&ckRim(30)>ckRim(a0-40)&&ckRim(WW-30)>ckRim(b0+40),{l:ckRim(a0-40)-top(),e:ckRim(30)-top()});

 /* beside the ledge: W held for 5 s stops with the hands on the rim */
 for(const x of [30,160,640,770]){stage();hang(x,110);press('w');let worst=1e9;run(5,()=>{keep();if(c().face)worst=Math.min(worst,P.y-lim(P.x))});rel('w');
  rec('x '+x+': climbing beside the summit ledge stops with the feet CKHAND under the rim, still hanging',c().face===1&&!P.on&&Math.abs(P.y-lim(x))<.6&&worst>=-.01,{y:P.y-top(),lim:lim(x)-top(),worst,face:c().face,on:P.on})}

 /* along the rim toward the ledge: the hero follows the rim, then is pulled onto the summit */
 stage();hang(160,110);press('w');run(3,keep);press('d');let worst=1e9,man=0;run(6,()=>{keep();if(c().face)worst=Math.min(worst,P.y-lim(P.x));if(c().man>0)man=1;return P.on});rel('d');rel('w');run(.6,keep);
 rec('W and D along the rim: the hero follows it and is pulled onto the summit ledge, which wins the island',P.on&&Math.abs(P.y-top())<3&&man&&cleared&&worst>=-.01,{y:P.y-top(),on:P.on,man,cleared,worst});

 /* under the ledge: the pull-up starts when the hands reach the rim */
 stage();hang(gs.top.x,110);press('w');let minY=1e9,pz=null,hop=null,yl=null;const drawn=()=>{const z=ckPose();return P.y+(z&&z.y||0)};run(6,()=>{keep();if(c().face)minY=Math.min(minY,P.y-top());if(c().man>0&&!pz){pz=ckPose();hop=drawn()-yl}yl=drawn();return P.on});rel('w');
 rec('under the summit ledge the hero never hangs higher than CKHAND under it, then pulls up onto it',P.on&&Math.abs(P.y-top())<3&&minY>=CKHAND-.01&&minY<CKHAND+2,{minY,on:P.on,y:P.y-top()});
 rec('the pull onto the summit starts where the hero was drawn hanging (1.5 px at most), with the hands on the rim',!!pz&&Math.abs(hop)<=1.5&&pz.hand[1]-(-pz.y)>-6&&pz.hand[1]+pz.y<6,{hop,pz});
 run(.6,keep);rec('and the island is won',cleared&&exit,{cleared,exit});

 /* hanging at the rim inside the span without W: no pull-up until W */
 stage();hang(gs.top.x,CKHAND+4);run(1,keep);const still=c().face===1&&!P.on;press('w');run(1,()=>{keep();return P.on});rel('w');
 rec('at the rim under the ledge the hero hangs until W is held, then pulls up',still&&P.on&&Math.abs(P.y-top())<3,{still,on:P.on});

 /* a pull-up onto a rest ledge starts where he was drawn, too (the owner, 2026-12-24: "find bugs specially with anuimation": before, the drawn hero dropped 40 px in that one picture) */
 stage();const L=PL[2];hang(L.x+L.w/2,40+(L.y-top()));press('w');let pz2=null,hop2=null,y2=null;run(3,()=>{keep();if(c().man>0&&!pz2){pz2=ckPose();hop2=drawn()-y2}y2=drawn();return P.on});rel('w');
 rec('a pull-up onto a rest ledge starts where the hero was drawn hanging (1.5 px at most) and ends on it',P.on&&Math.abs(P.y-L.y)<1&&!!pz2&&Math.abs(hop2)<=1.5,{on:P.on,hop2,pz2});

 /* catching the rock from the air only where the hands would be on it */
 stage();P.x=160;P.y=lim(160)-12;P.on=false;P.vy=0;Object.assign(c(),{face:0,air:1,no:0,kt:0,hold:0,man:0,lie:0,dn:0});press('w');let cy=null;run(1.5,()=>{keep();if(c().face&&cy===null)cy=P.y;return cy!==null});rel('w');
 rec('an air catch beside the ledge happens only below the rim (hands on the rock)',cy!==null&&cy>lim(160)+4&&cy<lim(160)+40,{cy:cy===null?null:cy-top(),lim:lim(160)-top()});

 /* the picture: nothing of the rock above the rim. Two frames of the same moment, one without the rock face, must match above the rim and differ under it */
 for(const t of ['meadow','night']){stage(t);P.x=gs.top.x;P.y=top();P.on=true;c().face=0;run(1,keep);shake=0;fade=0;cam=0;camY=Math.min(0,P.y-270);draw();   /* step() does not move the camera (the frame loop does): put it where play would. The rim's points are made by the first draw */
  const px=(x,y)=>Array.from(g.getImageData(Math.round(x*S),Math.round(y*S),1,1).data).join();
  const pts=[];for(const x of [60,140,660,740]){const q=c().rim.find(r=>r[0]===Math.round(x/20)*20)||[x,ckRim(x)];for(const dy of [-60,-30,-14,-6])pts.push([x,q[1]+dy,'up']);for(const dy of [12,40])pts.push([x,q[1]+dy,'down'])}
  pts.push([100,top()-40,'up'],[700,top()-40,'up']);   /* the old crest stood here, 53 above the summit */
  const grab=()=>pts.map(p=>px(p[0]-cam,p[1]-camY));
  const M0=drawAmb;drawAmb=function(){};   /* pollen and fireflies drift on with every picture: a mote on one of the points made this test fail now and then */
  draw();const A=grab();draw();const A2=grab();const W0=ckWall;ckWall=function(){};draw();const B=grab();ckWall=W0;drawAmb=M0;draw();
  const same=A.every((v,i)=>v===A2[i]),upBad=pts.filter((p,i)=>p[2]==='up'&&A[i]!==B[i]).map(p=>[p[0],Math.round(p[1]-top())]),dnSame=pts.filter((p,i)=>p[2]==='down'&&A[i]===B[i]).map(p=>[p[0],Math.round(p[1]-top())]);
  const onScr=pts.every(p=>p[1]-camY>2&&p[1]-camY<H-2&&p[0]-cam>2&&p[0]-cam<W-2);out.data[t]={camY,top:top(),upBad,dnSame,onScr};
  rec(t+': every sample point is on the screen',onScr,pts.map(p=>[p[0]-cam,Math.round(p[1]-camY)]));
  rec(t+': two draws of one moment are the same picture (so the comparison means something)',same);
  rec(t+': beside the summit ledge, nothing of the rock is drawn above the rim (also not where the old crest stood, 40 above the summit)',onScr&&same&&upBad.length===0,{upBad});
  rec(t+': under the rim the rock is drawn',onScr&&same&&dnSame.length===0,{dnSame})}
 rec('the rock face is one picture now (no crest picture is kept)',!!ckCv&&ckCv.a&&!('b' in ckCv),ckCv&&Object.keys(ckCv));
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

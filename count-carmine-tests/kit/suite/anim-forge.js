/* the forge's work in the world itself, which goes on when the close view (forge-scenes.js) is off or has failed: FG.bad=1 keeps the close view away */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);startPlay();cut=null;   /* SAVE.oq 4: the quest is won, so the Trident is not locked and the forge lists it */
const SF=[2.9,-38.6],SB=[-3.9,-38.9],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const go=(w,enh,scenes)=>{window.__noCamp=1;for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;if(!enh)delete SAVE.wf[w];SAVE.wl=enh?[w,w===0?1:0]:[0];SAVE.mat.iron=99;SAVE.mat.wood=99;
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;gs.ev=null;enemies=[];cleared=true;P.w=enh?w:0;P.en={};P.x=gs.fx-50;P.y=G;P.on=true;P.vy=0;stats();if(scenes)window.__noCamp=0;startForge(w,enh);if(scenes&&FG){FG.bad=1;P.x=gs.fx-50}};
/* one run of a job: tap every `every` steps; watch reach and jumps of the pose all the way, also after the forge is left */
function job(w,enh,every,leave){go(w,enh,1);const tag=(enh?'enhance ':'make ')+WP[w].n+' every '+every+(leave?' leave':'')+': ';
 let gap=0,gone=0,n=0,mxF=0,mxB=0,jump=0,prev=null,i=0,left=0,barOk=true,pb=0,wsw=0;const i0=SAVE.mat.iron,w0=SAVE.mat.wood;
 while(i<6000){i++;if(FG&&!(FG.done>0)&&i%every===0){if(leave&&FG.p>.4){D.tab=.1;left=1}else{D.w=.1;n++}}
  const fg=FG;step(1/120);T+=1/120;
  if(FG&&!(FG.done>0)){const b=hnP(FG);if(b>FG.p+.07||b<pb-.02)barOk=false;pb=b}
  const z=hnPose();
  if(z){const h=z.hand||hnNat(z);mxF=Math.max(mxF,dist(h,SF));if(z.back)mxB=Math.max(mxB,dist(z.back,SB));
   if(prev&&z.hand&&prev.hand)jump=Math.max(jump,dist(z.hand,prev.hand));if(prev)jump=Math.max(jump,Math.abs(z.lean-prev.lean)*30,Math.abs(hnHip(z.legs)-hnHip(prev.legs)))}
  if(fg&&!FG&&!z)gap=1;prev=z;if(P.wsw>0)wsw=1;
  if(!FG)gone++;if(gone>60)break}
 rec(tag+'arms keep their length (front '+mxF.toFixed(1)+', back '+mxB.toFixed(1)+')',mxF<=16.6&&mxB<=16.6,{mxF,mxB});
 rec(tag+'no jump of the pose (largest step '+jump.toFixed(2)+')',jump<3.2,{jump});
 rec(tag+'no frame without a pose between the forge and the fade',!gap);
 rec(tag+'the bar glides and never runs ahead',barOk);
 rec(tag+'the weapon is taken in hand again at the end',wsw===1);
 if(leave)rec(tag+'leaving early uses nothing up',left&&!FG&&SAVE.mat.iron===i0&&SAVE.mat.wood===w0&&!gs.fu&&!(P.en[w]>0)&&(enh||!SAVE.wf[w]));
 else if(enh)rec(tag+'result as before',P.en[w]===1&&gs.fu===1&&SAVE.mat.iron===i0);
 else rec(tag+'cost and result as before',SAVE.wf[w]===1&&SAVE.mat.iron===i0-FORGE[w].iron&&SAVE.mat.wood===w0-FORGE[w].wood,{i:SAVE.mat.iron,w:SAVE.mat.wood});
 return n}
for(const w of [0,1,2,3,4,5,6])job(w,1,12);
job(3,1,4);job(0,1,30);job(3,1,12,1);job(0,1,12,1);job(4,1,7,1);
for(const w of [1,2,3,4,6])job(w,0,10);
job(1,0,5);job(3,0,24);job(1,0,10,1);job(3,0,10,1);
/* the rule: 17 taps in a row, with scenes on and off, every job */
for(const [w,enh] of [[1,0],[3,0],[0,1],[3,1]])for(const sc of [0,1]){go(w,enh,sc);let n=0;while(FG&&!(FG.done>0)&&n<60){D.w=.1;step(1/120);n++}rec('17 taps finish it ('+(enh?'enhance ':'make ')+WP[w].n+', scenes '+(sc?'on':'off')+')',n===17,{n})}
/* the drain is as before: 0.12 a second, and held at 0.3 once white hot */
go(1,0,1);D.w=.1;step(1/120);const p1=FG.p;for(let i=0;i<60;i++)step(1/120);rec('bar drains 0.12 a second',Math.abs(p1-.06)<1e-9&&Math.abs(FG.p-(.06-.06))<1e-6,{p1,p:FG.p});
/* scenes off: the hero is put on the old spot at once and the full pose is there */
go(1,0,0);rec('scenes off: hero on the old spot',P.x===gs.fx-46&&P.y===G);window.__noCamp=0;
go(3,1,1);rec('scenes on: hero starts where he stood and walks',P.x===gs.fx-50&&!!FG);for(let i=0;i<60;i++)step(1/120);rec('he stands at the bow, 22 from the vise',Math.abs(P.x-(gs.fx-22))<.01,{x:P.x-gs.fx});
/* the tool comes down at once on a tap and lifts again: strike, then anticipation of the next */
go(1,0,1);for(let i=0;i<400&&!FG.hot;i++){D.w=.1;step(1/120)}for(let i=0;i<120;i++)step(1/120);const s0=FG.hnS;D.w=.1;step(1/120);step(1/120);let lo=9;for(let i=0;i<6;i++){step(1/120);lo=Math.min(lo,FG.hnS)}let hi=0;for(let i=0;i<60;i++){step(1/120);hi=Math.max(hi,FG.hnS)}
rec('hammer: raised at rest, down within 0.07 s of the tap, lifted past rest after it',s0>.9&&lo<.2&&hi>1.01,{s0,lo,hi});
/* heat of a row of taps grows and fades */
const h0=FG.hnH;for(let i=0;i<5;i++){D.w=.1;step(1/120);for(let j=0;j<8;j++)step(1/120)}const h1=FG.hnH;rec('a row of taps builds the glow',h1>h0+.3,{h0,h1});
/* a stage change with noScene keeps old tests alive: forge still finishes when FG fields are missing (a forge started before the block ran) */
go(0,1,0);delete FG.hnS;rec('pose without tick is built on demand',!!hnPose());
/* setupStage in the middle of a job leaves no fading pose behind */
go(0,1,1);for(let i=0;i<40;i++)step(1/120);setupStage(6);cut=null;step(1/120);rec('a new island drops the forge pose',!HNO&&!hnPose());
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

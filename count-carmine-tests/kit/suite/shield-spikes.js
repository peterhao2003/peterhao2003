/* the Throwing Shield's spikes (the owner: "the spikes come out when you block attk or throw. when not equipt it retracts"): P.shSp goes to 1
   while you block, swing or use a skill with it on your arm and while it flies, and back to 0 after; only the Throwing Shield has them; the
   shield on your back, its inventory picture and the one set down on the Victory steps never show them; they are in while a scene, a walk or
   the forge holds the game still, and they still move on a climb rock (upP returns early there) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const sp=()=>P.shSp||0,r2=v=>Math.round(v*100)/100;
 const def=(goal,fo)=>({s:5,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',tall:goal==='climb',chest:false,forge:!!fo});
 const setup=(she,goal,fo)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const i of [0,1,2,3,4,5,6])SAVE.wf[i]=1;
  SAVE.shs={thr:1,std:1,lng:1};SAVE.she=she||'thr';save();startPlay();cut=null;
  setupStage(5,def(goal,fo));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];
  if(goal==='climb'){gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1}
  keys();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=0;stats();P.hp=P.mh;P.st=P.ms;P.shcd=0;run(.2)};
 const arm=w=>{P.w=w;stats();P.dg=2};
 const throwIt=()=>{press('x');step(DT);rel('x')};
 /* every drawShield call made while fn runs: its kind and spike amount */
 const probe=fn=>{const L=[],d0=drawShield;drawShield=function(k,x,y,rot,s,glw,spk){L.push({k,glw:!!glw,spk});return d0.apply(this,arguments)};
  try{fn()}finally{drawShield=d0}return L};
 const thrSpk=L=>L.filter(c=>c.k==='thr').map(c=>c.spk);
 /* the most the spikes reach while fn's steps run, and the time to come back in after */
 const peak=sec=>{let m=0;run(sec,()=>{m=Math.max(m,sp())});return m};
 const settle=()=>run(1.5,()=>sp()<=.05);

 /* 1. block */
 setup();
 rec('the spikes are in at rest',sp()===0,{v:sp()});
 press('f');const tUp=run(.4,()=>sp()>=.9);
 rec('holding F to block brings them out within 0.2 s',P.blk&&sp()>=.9&&tUp<=.2,{blk:P.blk,v:r2(sp()),t:r2(tUp)});
 {const L=thrSpk(probe(()=>draw()));rec('and the shield on the arm is drawn with them out',L.some(v=>v>=.9),{L})}
 run(.5);rec('they stay out while F is held',P.blk&&sp()>.98,{v:r2(sp())});
 rel('f');const tIn=settle();
 rec('letting go of F takes them back in within 1 s',!P.blk&&sp()<=.05&&tIn<=1,{v:r2(sp()),t:r2(tIn)});
 /* 2. throw */
 setup();throwIt();rec('X throws the shield',!!P.shOut,{});
 run(.15);{const L=probe(()=>draw()).filter(c=>c.k==='thr'&&c.glw);rec('the flying shield has them out',P.shOut&&L.length&&L.every(c=>c.spk>.5),{L,out:!!P.shOut})}
 {let lo=1;run(3,()=>{if(P.shOut)lo=Math.min(lo,sp());return!P.shOut});rec('they stay out the whole flight',!P.shOut&&lo>.9,{lo:r2(lo)})}
 {const t=settle();rec('and go back in within 1 s of the catch',sp()<=.05&&t<=1,{v:r2(sp()),t:r2(t)})}
 /* 3. attacks and skills with it on the arm, for each weapon that carries it */
 for(const w of [0,1,6]){setup();arm(w);press('e');step(DT);rel('e');const a=P.act,m=peak(.25);
  rec('a swing with '+WP[w].n+' brings them out',a&&m>.8,{act:a,peak:r2(m)});const t=run(2,()=>!P.act&&sp()<=.05);rec('and they go back in after it ('+WP[w].n+')',sp()<=.05,{v:r2(sp()),t:r2(t)})}
 setup();P.cmb=1;P.lat=0;press('e');step(DT);rel('e');
 {const sb=!!P.sb;run(.08);const L=thrSpk(probe(()=>draw()));rec('the shield bash (third light swing) shows them on the pushed shield',sb&&L.some(v=>v>.5),{sb,L})}
 /* 4. only the Throwing Shield has spikes, and only when it is on the arm */
 for(const k of ['std','lng']){setup(k);press('f');run(.4);const v=sp();rel('f');rec('blocking with '+SH[k].n+' leaves the value at 0',P.blk!==undefined&&v===0,{v})}
 setup();arm(2);press('f');run(.4);{const v=sp();rel('f');press('e');step(DT);rel('e');const m=peak(.3);rec('with a two-handed weapon (the shield on the back) blocking and swinging leave them in',v===0&&m===0,{v,m})}
 /* 5. never drawn out on the back, in the inventory picture or on the Victory steps, even when the value is 1 */
 setup();arm(2);P.shSp=1;{const L=thrSpk(probe(()=>draw()));rec('the shield on the back is drawn with them in',L.length>0&&L.every(v=>!(v>0)),{L})}
 setup();P.shSp=1;for(const q in ICN)if(/^shield:/.test(q))delete ICN[q];
 {const L=thrSpk(probe(()=>icon('shield','thr',0)));rec('the inventory picture is drawn with them in',L.length===1&&!(L[0]>0),{L})}
 {const L=thrSpk(probe(()=>winArms()));rec('the shield set down on the Victory steps is drawn with them in',L.length===1&&!(L[0]>0),{L})}
 /* 6. what drawShield draws: the spikes stand out of the rim, grow with the value, and the other shields look the same */
 {const pix=(k,spk)=>{const c=document.createElement('canvas');c.width=c.height=100;const x=c.getContext('2d');onto(x,()=>drawShield(k,50,50,0,1.5,false,spk));return x.getImageData(0,0,100,100).data};
  const outside=d=>{let n=0;for(let y=0;y<100;y++)for(let x=0;x<100;x++)if(d[(y*100+x)*4+3]>40&&Math.hypot(x+.5-50,y+.5-50)>13*1.5+2)n++;return n};
  const o0=outside(pix('thr',0)),o5=outside(pix('thr',.5)),o1=outside(pix('thr',1));
  rec('the Throwing Shield with the spikes in stays inside its rim, out they stand well past it, half out in between',o0<=3&&o1>=60&&o5>o0&&o5<o1,{o0,o5,o1});
  const same=k=>{const a=pix(k,0),b=pix(k,1);for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true};
  rec('the Knight\'s Shield and the Tower Shield look the same with the value at 1',same('std')&&same('lng'),{std:same('std'),lng:same('lng')})}
 /* 7. in while the game is held still */
 setup();P.shSp=1;startCut('leave');step(DT);rec('a walk off the island takes them in',!!cut&&sp()===0,{cut:!!cut,v:sp()});cut=null;
 setup('thr','clear',1);P.shSp=1;SAVE.wf[1]=0;SAVE.mat.iron=99;SAVE.mat.wood=99;startForge(1,0);step(DT);rec('the forge takes them in',!!FG&&sp()===0,{fg:!!FG,v:sp()});FG=null;
 setup();P.shSp=1;window.__noCamp=0;{const ok=scPlay({d:2,beats:[],here:()=>true,over:()=>false,end(){}});step(DT);const sc=!!SCN,v=sp();SCN=null;window.__noCamp=1;rec('a scene takes them in',ok&&sc&&v===0,{ok,sc,v})}
 /* 8. on a climb rock, where upP stops early, they still move. A short climb: the shield thrown just before flies home on the rock
    (flyStep) and is back in about 1 s, so the check runs while it is still out */
 setup('thr','climb');throwIt();press('w');run(.3);rel('w');
 {const on=gs.ck.face===1,o=!!P.shOut;P.shSp=0;const t=run(.4,()=>sp()>=.9);rec('on the climb rock with the shield out they still come out',on&&o&&sp()>=.9&&t<=.2,{on,out:o,v:r2(sp()),t:r2(t)});
  P.shOut=null;const t2=settle();rec('and go back in once it is back',gs.ck.face===1&&sp()<=.05&&t2<=1,{face:gs.ck.face,v:r2(sp()),t:r2(t2)})}
 keys();
}catch(e){rec('no error',false,String(e&&e.stack||e))}
finish()})();

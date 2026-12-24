/* the trident's water line (the owner: "instead of just flying back there will be a line of water holding the back and pulling it back to your
   hands"): none on the way out; from the turn a line of water runs from the hand to the butt (trLine), lashing out at TRLV px/s, past
   the butt only with the three fingers of water that hold it (17 px), gone as the butt reaches the hand, joined to the butt also on a short return off a wall; a splash at the catch; none in a scene
   or on the walk to the next island */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const setup=()=>{localStorage.clear();readSave(1);cleanSave();for(const w of [0,1,2,3,4,5,6])SAVE.wf[w]=1;SAVE.wl=[6,0];readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;
  setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',tall:false,chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];
  keys();P.x=180;P.y=G;P.on=true;P.vy=0;P.f=1;P.w=6;stats();P.hp=P.mh;run(.2)};
 rec('the game has the water line',typeof trLine==='function'&&typeof TRLV==='number',{});
 /* how many times draw() draws the line */
 const lines=()=>{let n=0;const f0=trLine;trLine=function(){n++;return f0.apply(this,arguments)};try{draw()}finally{trLine=f0}return n};
 /* 1. the flight */
 setup();trLoose();run(.1);
 rec('thrown: on the way out there is no line',P.trO&&!P.trO.ret&&lines()===0,{o:!!P.trO});
 run(2,()=>!!(P.trO&&P.trO.ret));
 rec('at the turn its clock starts',P.trO&&P.trO.ret&&P.trO.rt===0,{rt:P.trO&&P.trO.rt});
 run(.1);
 rec('it counts the time since the turn',P.trO&&Math.abs(P.trO.rt-.1)<DT*1.5,{rt:P.trO&&P.trO.rt});
 rec('coming back, the line is drawn',P.trO&&lines()===1,{});
 /* 2. what it paints, drawn alone onto a clear canvas: the hero at 200 facing right, the trident to the right pointing away (its butt
    TRLB nearer the hero) */
 {const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),hy=G-34;
  const paint=(ox,rt)=>{x.clearRect(0,0,W,H);P.x=200;P.y=G;P.f=1;const o={x:ox,y:hy,ret:1,rt};onto(x,()=>trLine(o,0));return x.getImageData(0,0,W,H).data};
  const ink=(d,x0,x1)=>{let n=0;for(let y=Math.round(hy-14);y<=hy+24;y++)for(let X=x0;X<x1;X++)if(d[(y*W+X)*4+3]>40)n++;return n};
  const all=d=>{let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>40)n++;return n};
  {const d=paint(520,1),butt=520-TRLB;
   rec('a line runs from the hand to the butt',ink(d,230,250)>0&&ink(d,300,320)>0&&ink(d,Math.round(butt)-20,Math.round(butt)-6)>0,{a:ink(d,230,250),b:ink(d,300,320),c:ink(d,Math.round(butt)-20,Math.round(butt)-6)});
   rec('and past the butt only with the fingers of water that hold it, 17 px (along the trident)',ink(d,Math.round(butt)+19,520)===0,{n:ink(d,Math.round(butt)+19,520)})}
  {const d=paint(520,(520-TRLB-208)/2/TRLV),mid=208+(520-TRLB-208)/2;
   rec('half way through the lash it reaches half way',ink(d,215,Math.round(mid)-12)>0&&ink(d,Math.round(mid)+14,520)===0,{near:ink(d,215,Math.round(mid)-12),far:ink(d,Math.round(mid)+14,520)})}
  {const d=paint(520,0);rec('at the turn it has not left the hand',ink(d,226,520)===0,{n:ink(d,226,520)})}
  {const d=paint(200+TRLB+6,1);rec('once the butt is at the hand it is gone',all(d)===0,{n:all(d)})}
  {const a=paint(520,1),b=paint(200+TRLB+23,1);rec('it fades as the butt nears the hand',all(b)>0&&all(b)<all(a),{near:all(b),far:all(a)})}
  /* a short return: thrown at the right wall from 170 px away, it turns about 160 px out. In some frame of the return, while the butt is
     still 40 px or more from the hand (out of reach of the hand's glow), the line reaches it (ink just short of the butt) */
  setup();P.x=WW-170;P.f=1;trLoose();run(2,()=>!!(P.trO&&P.trO.ret));
  {const D0=P.trO?Math.hypot(P.trO.x-P.x,P.trO.y-(P.y-34)):0;let joined=0,frames=0;
   while(P.trO&&frames<200){const o=P.trO,an=Math.atan2(o.y-(P.y-34),o.x-P.x),bx=o.x-Math.cos(an)*TRLB,px0=P.x,o2={x:o.x,y:o.y,ret:1,rt:o.rt};
    x.clearRect(0,0,W,H);const cx=200-px0;x.save();x.translate(cx,0);onto(x,()=>trLine(o2,an));x.restore();const d=x.getImageData(0,0,W,H).data,b=Math.round(bx+cx);
    if(b>16&&b<W&&bx-(px0+P.f*8)>=40&&ink(d,b-10,b-3)>0)joined++;frames++;step(DT)}
   rec('on a short return off the right wall the line still reaches the butt',D0>120&&D0<200&&joined>0,{turn:Math.round(D0),joined,frames})}}
 /* 3. the catch */
 setup();trLoose();run(2,()=>!!(P.trO&&P.trO.ret));fx=[];const tc=run(2,()=>!P.trO);
 rec('it is caught as before, about 0.4 s after the turn',!P.trO&&tc>.25&&tc<.7,{t:tc});
 rec('with a splash of water in the hand',fx.length>=15,{fx:fx.length});
 fx=[];trCatch(1);rec('the failsafe return (after 4 s) makes no splash',fx.length===0,{fx:fx.length});
 /* 4. none in a scene or on the walk to the next island */
 setup();trLoose();run(2,()=>!!(P.trO&&P.trO.ret));run(.05);startCut('leave');
 {const n=lines();rec('walking off the island: no line, the trident is home',n===0&&!P.trO,{n,o:!!P.trO})}
 cut=null;
 setup();trLoose();run(2,()=>!!(P.trO&&P.trO.ret));run(.05);window.__noCamp=0;
 {const ok=scPlay({d:2,beats:[],here:()=>true,over:()=>false,end(){}}),n=lines();const sc=!!SCN;SCN=null;window.__noCamp=1;rec('in a scene: no line, the trident is home',ok&&sc&&n===0&&!P.trO,{ok,sc,n,o:!!P.trO})}
 keys();
}catch(e){rec('no error',false,String(e&&e.stack||e))}
finish()})();

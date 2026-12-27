/* bug count-1 (fixed in 1.3.5): wind() leaves B.kind='final' behind after the Eclipse's golden finisher and nothing clears it. drawB used
   fin=B.kind==='final' in every state, so the warning glow of the next Returning Crescents ('blades', "dodge or parry them twice") turned red,
   the "cannot parry" colour, instead of the parryable blue. The fix: fin=B.kind==='final'&&(w||st), only while he winds up or thrusts. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=d=>{fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};
 const BLUE='#46cdff',RED='#ff3830',GOLD='#ffd24a';
 /* one drawB(): the colour of the warning glow around him (the halo of radius 64 at B.x, B.y-2; 76 at B.y-10 while he was tall) and the mark above his head with its colour */
 const look=()=>{const h0=halo,f0=g.fillText;let glow=null,mark=null;
  window.halo=function(x,y,r,c,a){if(r===64&&x===B.x&&y===B.y-2)glow=c;return h0.apply(this,arguments)};
  g.fillText=function(t){if(t==='!'||t==='!!')mark={t,c:String(g.fillStyle).toLowerCase()};return f0.apply(this,arguments)};
  try{drawB()}finally{window.halo=h0;g.fillText=f0}return{glow,mark}};
 /* the Count in his last phase (the Eclipse), idle on the ground, not flashing from a hit */
 const count3=()=>{castle(0);B.ph=3;B.s='idle';B.t=1;B.hf=0;B.guard=0;B.base=G-34;B.y=B.base;B.x=500;P.x=300;P.y=G;P.on=true;return B};
 /* he starts Returning Crescents from idle, the way bossPick does it */
 const blades=()=>{B.s='blades';B.t=.55;B.f=P.x>B.x?1:-1;return look()};
 count3();const k00=B.kind;const plain=blades();
 /* a golden finisher first: wind() with combo 0 in phase 3 is what every teleport and the end of every thrust combo does */
 count3();B.combo=0;wind();const k0=B.kind,finWind=look();const afterFin=blades();
 /* an ordinary thrust first */
 count3();B.combo=2;wind();const k1=B.kind,thrWind=look();const thrust=blades();
 out.data={k00,k0,k1,plain,afterFin,thrust,finWind,thrWind};
 rec('precondition: Returning Crescents is one of his phase 3 moves and it is drawn with a warning glow',BW[3].blades>0&&!!plain.glow&&!!afterFin.glow&&!!thrust.glow,{bw:BW[3].blades,plain,afterFin,thrust});
 rec('precondition: a phase 3 wind-up with combo 0 is the golden finisher (B.kind final), with combo 2 an ordinary thrust',k0==='final'&&k1==='thrust',{k0,k1});
 rec('the Returning Crescents warning glows the same (parryable blue) whatever came before',plain.glow===BLUE&&afterFin.glow===BLUE&&thrust.glow===BLUE,{k0,plain:plain.glow,afterFin:afterFin.glow,thrust:thrust.glow});
 rec('its mark stays the plain white "!" after a finisher too',afterFin.mark&&afterFin.mark.t==='!'&&afterFin.mark.c==='#ffffff'&&plain.mark&&plain.mark.t==='!'&&plain.mark.c==='#ffffff',{plain:plain.mark,afterFin:afterFin.mark});
 rec('control: the golden finisher itself still glows red with a gold "!!" while he winds up',finWind.glow===RED&&finWind.mark&&finWind.mark.t==='!!'&&finWind.mark.c===GOLD,finWind);
 rec('control: an ordinary thrust wind-up glows blue with a white "!"',thrWind.glow===BLUE&&thrWind.mark&&thrWind.mark.t==='!'&&thrWind.mark.c==='#ffffff',thrWind);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

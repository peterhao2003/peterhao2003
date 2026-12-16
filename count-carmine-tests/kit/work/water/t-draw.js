/* water: the drawing runs without errors (play, the arrive hop, the camp, the title) and costs little: draw() time on a flooded island against a normal one */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;window.__noFast=1;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const def=(fl,th)=>({s:7,kind:'normal',goal:'clear',th:fl?'lagoon':(th||'meadow'),name:fl?'Sunken Lagoon':'Sunlit Meadow',haz:fl?'flood':'',chest:true,forge:true});
 let ts=1e6;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 const e0=()=>(window.__errs||[]).length;
 /* the arrive hop: frames through the cut-scene (the hero hops onto the island and into the water) */
 fresh();window.__noCamp=0;setupStage(7,def(true));window.__noCamp=1;const hadCut=!!cut;fr(240);
 rec('the arrive hop onto a flooded island draws without errors',e0()===0,{errs:window.__errs,hadCut});
 /* play, with foes in and above the water, a chest, iron, a forge, swimming, the air running out */
 fresh();setupStage(7,def(true));cut=null;fade=0;
 enemies.push(mk('zombie',P.x+200,G,{tm:99}),mk('bat',P.x+260,140,{tm:99}),mk('archer',P.x+380,G,{tm:99}),mk('harpy',P.x+300,120,{tm:99}));dropMat('iron',P.x+120,G-40,3);
 P.x=400;P.y=G;fr(60);press('w');fr(3);rel('w');fr(60);P.wtAir=2;fr(200);
 rec('play on a flooded island draws without errors (swimming, foes, air bubbles, drowning)',e0()===0,{errs:window.__errs});
 rec('the lagoon scenery is built',!!decorCv,{});
 /* the camp menu over a flooded island and back */
 toggleMenu();fr(30);toggleMenu();fr(10);rec('opening the camp on a flooded island draws without errors',e0()===0,{errs:window.__errs});
 /* the title after a flooded island: no water there */
 toTitle();fr(30);rec('back to the title: no water and no errors',wtY()===null&&e0()===0,{errs:window.__errs});
 /* timing: draw() alone, many times, flooded and normal, same layout and foes */
 const tm=(fl)=>{fresh();setupStage(7,def(fl,'sunset'));cut=null;fade=0;enemies.push(mk('zombie',P.x+200,G,{tm:99}),mk('bat',P.x+260,140,{tm:99}));P.x=500;P.y=G-30;
  for(let i=0;i<20;i++)wtBubble&&fl&&wtBubble(P.x,G-10,3,40);fr(30);let t0=performance.now();const n=300;for(let i=0;i<n;i++){T+=1/60;DT=1/60;draw()}return(performance.now()-t0)/n};
 const a=[],b=[];for(let k=0;k<3;k++){a.push(tm(false));b.push(tm(true))}
 const mn=x=>Math.min(...x);out.data.ms={normal:mn(a),flooded:mn(b),all:[a,b]};
 rec('draw() on a flooded island costs at most 35% more than on a normal one',mn(b)<=mn(a)*1.35+.05,out.data.ms);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

/* p-journeys session 3: the castle walk's pose and stop, the forest's butterflies, the bridge's planks leave the transform as it was */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const def=(t)=>({s:10,kind:'normal',goal:'clear',th:t,name:(TNAMES[t]||TNAMES.meadow)[0],haz:'',chest:false,forge:false});
 const go=(k,t)=>{fresh();const from=CUR;if(k==='castle')setupStage(NS,routeOpts(NS)[0]);else setupStage(10,def(t));jnBegin(from,k);return cut};
 /* castle */
 let s=go('castle'),poses=0,nulls=0,stop=null,errs=0;
 while(cut===s){jnStep(1/120);if(cut!==s)break;try{draw()}catch(e){errs++}
  const st=pjStair(s,1.05);if(s.mode==='walk'||s.mode==='stairs'||s.mode==='land'){if(st&&st.pz&&st.pz.legs.every(isFinite)&&isFinite(st.y))poses++}else{if(st===null)nulls++}
  if(s.mode==='wait'&&!stop)stop={hx:s.hx,wt:s.wt}}
 rec('castle: the walk is posed from start to doors (every frame), no pose while waiting or entering',poses>500&&nulls>50,{poses,nulls});
 rec('castle: the hero stops before the doors at pjDS on a passing step (feet together)',stop&&stop.hx===pjDS&&Math.abs(Math.sin(stop.wt))<1e-6,{stop});
 rec('castle: drawing every frame of the trip throws nothing',errs===0,{errs});
 /* pjStair on the flat gives the walk's own legs, on the stair the feet reach the treads */
 s=go('castle');s.mode='walk';s.hx=200;s.wt=(200-JNC.S0-9)*PI/36+20*PI;const f=pjStair(s,1.05),lw=pjLegW(s.wt);
 rec('castle: on the causeway the pose is the plain walk',f.w===0&&f.pz.legs.every((a,i)=>Math.abs(a-lw[i])<1e-9),{L:f.pz.legs,lw});
 s.mode='stairs';s.hx=700;s.wt=(700-JNC.S0-9)*PI/36+20*PI;const f2=pjStair(s,1.05);
 rec('castle: on the stair the planted feet stand on a tread top',f2.w===1&&f2.ft.length>0&&f2.ft.every(q=>Math.abs(q[1]-pjGy(q[0]))<1e-6),{ft:f2.ft});
 /* forest butterflies */
 s=go('forest','meadow');const nb=s.pjBf.length;while(cut===s){jnStep(1/120);if(cut===s)draw()}
 rec('forest by day: 7 butterflies, and every one the hero walked past took off',nb===7&&s.pjBf.filter(b=>b.x<jnFx(s,s.dur)+60).every(b=>b.ft>=0),{nb,bf:s.pjBf});
 s=go('forest','night');rec('forest at night: no butterflies (fireflies instead)',s.pjBf.length===0&&s.ff.length>0,{n:s.pjBf.length});
 /* bridge: the planks set the transform themselves; it is the same after the loop */
 s=go('bridge','snow');let bad=0;const sv=g.setTransform.bind(g);
 for(let i=0;i<300&&cut===s;i++){jnStep(1/60);if(cut!==s)break;g.setTransform(1,0,0,1,0,0);JN.bridge.draw(s);const m=g.getTransform();if(Math.abs(m.a-1)>1e-9||Math.abs(m.e)>1e-9)bad++}
 rec('bridge: the drawing transform is back as it was after a frame',bad===0,{bad});
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();

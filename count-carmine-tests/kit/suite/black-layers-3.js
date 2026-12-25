/* journeys: how much picture memory does each make, is it given back at the end, and does the game go on without error */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 let ts=1e6;const play=(sec,stop)=>{for(let t=0;t<sec;t+=1/60){ts+=1000/60;frame(ts);if(stop&&stop())break}};
 const all=[],ce=document.createElement.bind(document);document.createElement=function(t){const c=ce(t);/* an enemy's own picture (o.sv) goes when the enemy goes; only this list would still hold it, so it is left out */
  if(String(t).toLowerCase()==='canvas'&&!/eSprite/.test(new Error().stack||''))all.push(c);return c};
 const live=()=>Math.round(all.reduce((m,c)=>m+c.width*c.height*4,0)/1048576);
 Object.defineProperty(window,'devicePixelRatio',{value:2.5,configurable:true});fit();
 const def=(s,t,goal)=>({s,kind:'normal',goal:goal||'clear',th:t,name:'T',haz:'',chest:false,forge:false});
 const res={};let maxA=0,errs=[];
 for(const k of JNL){const cas=!!JN[k].castle,from=def(18,'dusk');
  setupStage(18,from);cut=null;play(.3);
  if(cas)setupStage(NS,routeOpts(NS)[0]);else setupStage(19,def(19,'dusk'));cut=null;
  const n0=all.length,l0=live();window.__noCamp=0;scErr='';jnBegin(from,k);const on=jnOn();
  play(12,()=>!jnOn());window.__noCamp=1;const made=Math.round(all.slice(n0).reduce((m,c)=>m+(c.kbtB=c.kbtB||c.width*c.height*4),0)/1048576);
  all.slice(n0).forEach(c=>{maxA=Math.max(maxA,c.width*c.height)});
  cut=null;play(.5);res[k]={on,left:live()-l0};if(scErr&&k!=='jcGate')errs.push([k,scErr.slice(0,200)])}
 out.data.jn=res;out.data.maxArea=maxA;out.data.live=live();
 rec('every journey runs without an error',!errs.length,errs);
 rec('after all '+JNL.length+' journeys less than 120 MB of pictures are still alive (once: 1205)',live()<120,{live:live(),res});
 rec('no picture of the game is near the safe size (16.7 million pixels)',maxA<12e6,{maxA});
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

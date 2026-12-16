/* a window resize or sharpness drop in the middle of a journey: fit() sets dirty, so draw() runs buildCaches() with the journey's theme and WW
   but the old island's CUR/PL/gs, before drawJourney (outside its try/catch). Leaves from an island and from a tower toward a leafy theme, a rocky (ar) theme
   and the castle; resizes a few frames into the journey (and once on its very first frame); checks no error and a sane arrival */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat((window.__jerr||[]).map(e=>'jerr '+e));const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;window.__noFast=1;
let FTS=1000;function frames(n,fn){for(let i=0;i<n;i++){FTS+=1000/60;frame(FTS);if(fn&&fn(i)===false)return i}return n}
const resize=s=>{S=s;cv.width=Math.round(W*s);cv.height=Math.round(H*s);dirty=true};
try{
 const cases=[];for(const from of ['clear','climb'])for(const to of ['meadow','volcano','castle','grave','snow'])for(const at of [1,25])cases.push({from,to,at});
 for(const c of cases){jTest('',{s:5});cut=null;const s=c.to==='castle'?NS-1:5,def=Object.assign({},routeOpts(s)[0],{goal:c.from,tall:c.from==='climb'});setupStage(s,def);cut=null;enemies=[];clearStage();msg.l=0;
  if(c.from==='climb'){P.x=gs.top.x1-30;P.y=gs.top.y}else{P.x=WW-70;P.y=G}P.on=true;P.vy=0;
  const nx=Object.assign({},routeOpts(s+1)[0]);if(c.to!=='castle'){nx.th=c.to;nx.goal='clear'}NEXT=nx;pending=true;menuOpen=false;const e0=(window.__errs||[]).length+((window.__jerr||[]).length);
  closeMenu();let jf=0,thrown='',sz=[1.5,1];const seen={};
  try{frames(1500,()=>{if(!cut)return false;seen[cut.kind]=1;if(cut.kind==='journey'){jf++;if(jf===c.at)resize(1.5);if(jf===c.at+40)resize(1)}})}catch(e){thrown=String(e.stack||e).slice(0,300)}
  const e1=(window.__errs||[]).length+((window.__jerr||[]).length);
  const ok=!thrown&&e1===e0&&!cut&&mode==='play'&&seen.journey&&P.y===G&&(P.x===70||P.x===80)&&!dirty;
  rec('resize during the journey: '+c.from+' -> '+c.to+' at journey frame '+c.at,ok,{thrown,newErrs:e1-e0,cut:cut&&cut.kind,seen,x:P.x,y:P.y,wv,goal:CUR.goal,dirty,S});
  /* the island reached draws and plays */
  try{frames(30)}catch(e){rec('after arriving ('+c.from+' -> '+c.to+')',false,String(e))}}
}catch(e){rec('threw',false,String(e.stack||e))}
finish()})();

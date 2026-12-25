/* what is written over an enemy never lies on top of something else written there (found 2026-12-25: an elite's name, "Shielded", was printed through the "!" of its warning and through the star
   of a stun, and an elite thief's name through the dagger it holds up). Every text that drawE writes over an elite is caught with its place and size; no two of them may overlap. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];P.x=300;P.y=G;
 const texts=o=>{const L=[],f0=g.fillText,d0=g.drawImage;g.fillText=function(t,x,y){const m=/(\d+(?:\.\d+)?)px/.exec(g.font),h=m?+m[1]:12,w=g.measureText(t).width;L.push({t:String(t),x0:x-w/2,x1:x+w/2,y0:y-h*.72,y1:y+h*.1});return f0.apply(g,arguments)};
  FRD=1;try{drawE(o)}finally{FRD=0;g.fillText=f0}return L};
 const hit=(a,b)=>a.x0<b.x1-1&&b.x0<a.x1-1&&a.y0<b.y1-1&&b.y0<a.y1-1;
 const bad=[];let n=0,seen=0;
 for(const t of Object.keys(EN).filter(k=>GXF[k]&&!EN[k].mini&&k!=='totem'&&k!=='tgob'&&k!=='sniper'))for(const els of [['shield'],['heal','swift'],['boom']])for(const st of ['wind','crouch','throw','stagger','idle'])for(const loot of [0,1]){
  if(loot&&t!=='rogue')continue;const o=mk(t,500,FLY[t]?G-60:G,{s:st,tm:.3,els,on:true});o.hp=o.mh*.5;if(els[0]==='shield')o.esh=o.esm=10;o.loot=loot;enemies=[o];T+=.05;
  const L=texts(o);n++;if(L.length>1)seen++;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(hit(L[i],L[j]))bad.push(t+' '+st+(loot?' thief':'')+': "'+L[i].t+'" on "'+L[j].t+'"')}
 out.data.cases=n;out.data.withTwoTexts=seen;
 rec('over an elite enemy no text lies on another: its name, the "!" of its warning, the star of a stun, "thief!" ('+n+' cases)',n>300&&seen>100&&!bad.length,[...new Set(bad)].slice(0,8));
 rec('no error',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

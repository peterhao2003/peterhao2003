/* how a fallen enemy ends (2026-12-25): nothing see-through and no row of discs. Before, the body faded with globalAlpha, five equal discs stood for dust and round dots rose from it; the owner:
   "remove the bubbles", "less sloppy". Every kind is killed and its remains are painted through their whole time; every picture and shape is painted with full strength, no circle is drawn
   (but the slime's drops), the body is gone at the end, and painting changes nothing. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];PL=[];P.x=300;P.y=G;
 const faint={},discs={},left={},none=[];let pics=0;
 const c2=mkCv(400,260)[1];
 for(const t of Object.keys(EN).filter(k=>GXF[k]&&!EN[k].mini)){enemies=[];ghosts=[];const o=mk(t,500,FLY[t]?G-70:G,{boss:1,rev:1,on:!FLY[t]});o.hp=1;if(t==='wraith')o.phz=0;enemies.push(o);hurtFoe(o,99,'H');const gh=ghosts.find(q=>q.gxd);if(!gh){none.push(t);continue}
  const d=gh.gxd.d,a0=g.arc,i0=g.drawImage,f0=g.fill;let lowA=1,arcs=0;
  g.arc=function(){arcs++;return a0.apply(g,arguments)};g.drawImage=function(){if(g.globalAlpha<lowA)lowA=g.globalAlpha;return i0.apply(g,arguments)};g.fill=function(){if(g.globalAlpha<lowA)lowA=g.globalAlpha;return f0.apply(g,arguments)};
  try{for(let i=1;i<60;i++){gh.dl=d*(1-i/60);T+=d/60;g.save();g.setTransform(1,0,0,1,0,0);gxDead(gh);g.restore();pics++}}finally{g.arc=a0;g.drawImage=i0;g.fill=f0}
  if(lowA<.99)faint[t]=+lowA.toFixed(2);if(arcs&&GXD[t].k!=='splash')discs[t]=arcs;
  /* the last picture: the body is gone (under the floor), only a little is left above it */
  gh.dl=d*.012;c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,400,260);c2.save();c2.translate(200-gh.x,200-gh.gxd.fy);onto(c2,()=>gxDead(gh));c2.restore();const px=c2.getImageData(0,0,400,260).data;let m=0;for(let i=3;i<px.length;i+=4)if(px[i]>80)m++;if(m>160)left[t]=m}
 out.data.pictures=pics;
 rec('every kind of enemy leaves remains of its own',!none.length,none);
 rec('nothing of the remains is painted see-through: no fading body, no faint dust',!Object.keys(faint).length,faint);
 rec('no discs and no dots: dust and splinters are pointed shapes',!Object.keys(discs).length,discs);
 rec('at the end the body is gone',!Object.keys(left).length,left);
 rec('no error',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* scenes: with PZ=null the hero is drawn exactly as in base.html, pixel for pixel. Draws the hero alone in many states (every weapon, idle, running,
   jumping, light and heavy swings at several moments, blocking, stunned, hurt, dashing, a skill, every race, a shield on the back) and hashes the
   pixels; cmp.py compares the hashes (data.H) with base.html's. Also checks that a pose (PZ) does change the picture and leaves nothing behind. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
 localStorage.clear();readSave(1);cleanSave();startPlay();cut=null;
 const hash=()=>{const d=g.getImageData(0,0,cv.width,cv.height).data;let h=2166136261,n=0;for(let i=0;i<d.length;i+=1){if(d[i]){n++;h=Math.imul(h^(d[i]+i),16777619)}}return (h>>>0).toString(16)+'/'+n};
 const shot=()=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);g.translate(400-P.x,300-P.y);P.ln=0;DT=1/60;drawP();g.setTransform(1,0,0,1,0,0);return hash()};
 const base=w=>{P.w=w;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.mv=false;P.wt=0;P.act='';P.e=0;P.sv=0;P.sk0='';P.blk=0;P.bt=0;P.stun=0;P.hurt=0;P.dash=0;P.flip=0;P.lock=null;T=12.345};
 const H={};
 for(const race of ['human','vampire','wolfkin','goblin','sylph']){SAVE.race=race;stats();
  for(let w=0;w<6;w++){SAVE.wf[w]=1;
   const S0=[['idle',()=>{}],['run',()=>{P.mv=true;P.wt=1.3}],['air',()=>{P.on=false;P.vy=-200}],['fall',()=>{P.on=false;P.vy=300}],['left',()=>{P.f=-1}],
    ['block',()=>{P.blk=1;P.bt=.05}],['stun',()=>{P.stun=1}],['hurt',()=>{P.hurt=.5;T=12.0}],['dash',()=>{P.dash=.1;P.dd=1}],['lunge',()=>{P.sk0='lunge'}],['flip',()=>{P.flip=.2;P.on=false}]];
   for(const k of ['L','H'])if(WP[w][k])for(const u of [.1,.35,.6,.9])S0.push([k+u,()=>{P.act=k;P.e=WP[w][k].t*u}]);
   for(const [n,f] of S0){base(w);f();H[race+'/'+w+'/'+n]=shot()}}}
 SAVE.race='human';stats();
 /* a pose changes the picture; PZ=null gives back the same picture */
 if(typeof scPZ==='function'){base(0);const h0=shot();PZ={rot:-PI/2,y:20,limp:1,pal:1,shut:1,nb:1};const h1=shot();PZ=null;const h2=shot();
  rec('a pose (PZ) changes the hero\'s picture',h1!==h0,{h0,h1});rec('PZ=null draws the same picture again',h2===h0,{h0,h2});
  for(const pz of [{hand:[10,-30]},{back:[-6,-44]},{nw:1},{ang:-2},{legs:[-1.2,1.5,.5,2.2]},{sx:1.2,sy:.8},{a:.5},{lean:.5},{f:-1},{x:20,y:-30},{air:1}]){
   PZ=Object.assign({nb:1},pz);const h=shot();PZ=null;rec('PZ field '+Object.keys(pz)[0]+' changes the picture',h!==h0,{})}
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);const blank=hash();base(0);P.hurt=.5;T=12.05;const hb=shot();PZ={nb:1};const hn=shot();PZ=null;rec('nb switches off the hurt blink',hb!==hn&&hb===blank,{hb,hn,blank})}
 out.data.H=H;out.data.n=Object.keys(H).length;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

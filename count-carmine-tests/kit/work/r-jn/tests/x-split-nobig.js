{const CP=CanvasRenderingContext2D.prototype,di=CP.drawImage;let on=0;const d0=JN.cave.draw;JN.cave.draw=function(s){on=1;try{d0(s)}finally{on=0}};CP.drawImage=function(...a){if(on&&this===g&&a[0]&&a[0].width>=60&&a[0].width!==200)return;return di.apply(this,a)}}
/* r-jn: per frame, the script time of draw() and the time to paint it (draw then one pixel read back each frame), play against the cave in order */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const K=window.RJK||'cave',TT=window.RJT||'quarry';
 fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:TT,name:'X',haz:'',chest:false,forge:false});jnBegin(from,K);const s=cut;
 const hp=()=>{P.hp=P.mh;P.hurt=1};
 const play=()=>{cut=null;fade=0;hp();press('d');step(1/120);step(1/120)},jour=()=>{cut=s;jnStep(s.dur/330);if(cut!==s)cut=s};
 for(let i=0;i<20;i++){play();draw()}s.t=0;
 const js=fn=>{let t=0;for(let i=0;i<10;i++){fn();const t0=performance.now();draw();t+=performance.now()-t0}g.getImageData(0,0,1,1);return t/10};
 const ras=fn=>{let t=0,u=0;for(let i=0;i<10;i++){fn();const t0=performance.now();draw();const t1=performance.now();g.getImageData(0,0,1,1);t+=performance.now()-t1}return t/10};
 const R=[];let A=[0,0,0,0];
 for(let i=0;i<16;i++){const t0=s.t,a=js(play),b=js(jour),c=ras(play),d=ras(jour);A[0]+=a;A[1]+=b;A[2]+=c;A[3]+=d;R.push(t0.toFixed(1)+': js '+a.toFixed(3)+'/'+b.toFixed(3)+' paint '+c.toFixed(2)+'/'+d.toFixed(2))}
 rel('d');cut=null;out.data={js_play:+(A[0]/16).toFixed(3),js_jour:+(A[1]/16).toFixed(3),paint_play:+(A[2]/16).toFixed(3),paint_jour:+(A[3]/16).toFixed(3),bk:R};
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();

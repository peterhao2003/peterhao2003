/* r-jn: what each cave moment draws: every drawImage on the screen with its screen area (k px), blend and caller; and a play frame for comparison */
(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 const fresh=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0};
 const CP=CanvasRenderingContext2D.prototype,di=CP.drawImage,scr=g;let log=null;
 CP.drawImage=function(...a){if(log&&this===scr){const m=this.getTransform(),w=a.length>=9?a[7]:a.length>=5?a[3]:a[0].width,h=a.length>=9?a[8]:a.length>=5?a[4]:a[0].height;
   const st=(new Error().stack||'').split('\n')[2].trim().replace(/.*at /,'').replace(/ \(.*/,'');
   log.push([Math.round(Math.abs(w*m.a*h*m.d)/1000),a[0].width+'x'+a[0].height,this.globalCompositeOperation[0]+(this.globalAlpha<1?'a':''),st])}return di.apply(this,a)};
 const res={};
 let s;for(const at of (window.RJA||[1.5,3.0,4.5])){fresh();const from=CUR;setupStage(10,{s:10,kind:'normal',goal:'clear',th:window.RJT||'quarry',name:'X',haz:'',chest:false,forge:false});jnBegin(from,window.RJK||'cave');s=cut;while(s.t<at){cut=s;jnStep(1/60);draw()}cut=s;draw();log=[];draw();const L=log;log=null;
  let tot=0;for(const e of L)tot+=e[0];res['t'+at]={n:L.length,kpx:tot,list:L.filter(e=>e[0]>=8).map(e=>e.join(' ')).join(' | ')}}
 fresh();cut=null;fade=0;press('d');for(let i=0;i<30;i++)step(1/120);draw();log=[];draw();const L=log;log=null;let tot=0;for(const e of L)tot+=e[0];
 res.play={n:L.length,kpx:tot,list:L.filter(e=>e[0]>=8).map(e=>e.join(' ')).join(' | ')};
 CP.drawImage=di;out.data=res;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();

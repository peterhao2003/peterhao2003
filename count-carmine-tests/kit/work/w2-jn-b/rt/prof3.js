(function(){
const out={steps:[],data:{}};
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{sfx=function(){};
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;window.__noCamp=0;
 const from=CUR;setupStage(10,{s:10,kind:'mini',goal:'mini',mini:'golem',th:'quarry',name:'X',haz:'',chest:false,forge:false});jnBegin(from,'cave');const s=cut;
 const tm=()=>{for(let i=0;i<10;i++)draw();let a=0;for(let b=0;b<6;b++){const t0=performance.now();for(let i=0;i<20;i++)draw();g.getImageData(0,0,1,1);a+=performance.now()-t0}return Math.round(a/120*1000)/1000};
 const res={};
 for(const at of [1.5,3,5]){cut=s;s.t=at;jnStep(1/120);cut=s;const r={all:tm()};
  for(const [q,rr] of [[0,4],[1,4],[1,2],[0,2],[0,8]]){window.jbDQ=q;window.jbDR=rr;r['q'+q+'r'+rr]=tm()}window.jbDQ=0;window.jbDR=4;window.jbOff={dark:1};r.nodark=tm();window.jbOff={}
  window.jbOff={zoom:1,bk:1,sil:1,nodes:1,col:1,cf:1,bats:1,hero:1,pt:1,dark:1,exit:1};r.none=tm();window.jbOff={};
  res['t'+at]=r}
 out.data=res;cut=null;
}catch(e){out.steps.push({name:'threw',ok:false,info:String(e&&e.stack||e)})}
finish()})();

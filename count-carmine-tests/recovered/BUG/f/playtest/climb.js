(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const bad=[];let tried=0,okn=0;
 for(let n=0;n<60;n++){
  fresh();keys();setupStage(6,{s:6,kind:'normal',goal:'climb',th:'meadow',name:'T',haz:'',tall:true,chest:true});cut=null;enemies=[];
  const T=PL.slice();
  for(let i=0;i<T.length-1;i++){
   const a=T[i],b=T[i+1];let won=false;
   for(const sx of [.5,.1,.9])for(const j2 of [.25,.35,.45]){
    if(won)break;
    /* reset the tower */
    PL.forEach(p=>{p.dead=0;p.ct=0});
    keys();P.x=a.x+a.w*sx;P.y=a.y;P.vy=0;P.on=true;P.jc=0;P.ivx=0;P.dash=0;P.hurt=0;P.hp=P.mh;enemies=[];eshots=[];zones=[];
    let t=0,jumped=0;press('w');
    while(t<2.5){const tx=b.x+b.w/2,d=tx-P.x;
     if(Math.abs(d)>8){if(d>0){press('d');rel('a')}else{press('a');rel('d')}}else{rel('a');rel('d')}
     if(t>.05&&K.w&&!jumped){rel('w')}
     if(t>=j2&&!jumped){jumped=1;press('w');}
     if(jumped&&t>j2+.05)rel('w');
     step(DT);for(const k in D)if(D[k]>0)D[k]-=DT;t+=DT;
     if(P.on&&Math.abs(P.y-b.y)<2&&t>.2){won=true;break}}
   }
   tried++;if(won)okn++;else bad.push({n,i,a:{x:Math.round(a.x),y:a.y,w:Math.round(a.w),mvx:a.mvx,cr:a.cr,bo:a.bo},b:{x:Math.round(b.x),y:b.y,w:Math.round(b.w),mvx:b.mvx,cr:b.cr,bo:b.bo}})}
 }
 out.data.tried=tried;out.data.ok=okn;
 rec('every gap of the tower can be jumped',bad.length===0,bad.slice(0,12));
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

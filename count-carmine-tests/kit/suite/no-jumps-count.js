/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   The Count glides from pose to pose (cbGlide, table CBD) instead of standing in the next one from one picture to the next. Two minutes of him in his three phases, the
   hero walking to and fro; every picture of him alone is compared with the one before. Apart from what is meant to be sudden: his steps out of thin air and his bats. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 const PW=170,PH=150,c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d',{willReadFrequently:true});
 const paint=()=>{const hf=B.hf,f=FRD,d=B.f;B.hf=0;FRD=1;drawB.gh=1;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,PW,PH);try{onto(x,()=>{x.setTransform(d,0,0,1,85-B.x*d,90-B.y);drawB()})}finally{FRD=f;B.hf=hf;drawB.gh=0}return x.getImageData(0,0,PW,PH).data};
 const diff=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4){const A=a[i+3],C=b[i+3];s+=Math.abs(A-C)/255*.6+Math.abs((a[i]+a[i+1]+a[i+2])*A-(b[i]+b[i+1]+b[i+2])*C)/(765*255)*.4}return s};
 fresh(0,1);setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;draw=()=>{};P.hp=P.mh=1e7;frames(6,()=>B&&B.s!=='intro');B.mh=B.hp=1e6;
 const seen=new Set(),bad=[];let n=0;
 for(const ph of [1,2,3]){let pv=null,D=[],S0=[];B.hp=B.mh*(ph===1?.95:ph===2?.55:.2);draw=()=>{const im=paint();D.push(pv?diff(pv,im):0);S0.push(B.s);seen.add(B.s);pv=im;n++};
  frames(40,t=>{P.hp=P.mh=1e7;P.st=P.ms;P.hurt=0;P.stun=0;hst=0;enemies=[];B.hp=Math.max(B.hp,B.mh*(ph===1?.9:ph===2?.5:.15));const k=Math.floor(t/3)%4;K.d=k===1?1:0;K.a=k===3?1:0});draw=()=>{};
  const sud=s=>/^(tp|swarm|dive1|dive2|trans)/.test(s);
  for(let i=2;i<D.length-1;i++)if(D[i]>260&&D[i]>3*Math.max(D[i-1],D[i+1],30)&&!sud(S0[i-1])&&!sud(S0[i])&&!(S0[i-1]==='cast'&&S0[i]==='recover'))bad.push('part '+ph+' '+S0[i-1]+' > '+S0[i]+' '+Math.round(D[i])+' ('+Math.round(D[i-1])+', '+Math.round(D[i+1])+')')}
 out.data.seen=[...seen];rec('two minutes of the Count, at least 14 of his states',n>7000&&seen.size>=14,{n,seen:[...seen]});
 rec('he never jumps from one pose to the next in one picture',!bad.length,[bad.length].concat(bad.slice(0,14)));
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

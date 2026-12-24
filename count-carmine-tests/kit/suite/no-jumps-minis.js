/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   The six mini bosses move from pose to pose (table MBP, mbPose): before, every wind-up, blow and rest was one still pose and the next one stood there in the next
   picture. Every move of theirs is started once in each part of the fight; every picture is compared with the one before: none may differ from it by far more than its
   neighbours differ (the warlord's thrown axe, which leaves his hands and comes back into them, apart). Drawn alone, each in his own measure. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 const PW=150,PH=130,c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d',{willReadFrequently:true});
 const paint=o=>{const hf=o.hf,f=FRD;o.hf=0;FRD=1;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,PW,PH);try{onto(x,()=>{x.setTransform(1,0,0,1,75,110);eBody(o)})}finally{FRD=f;o.hf=hf}return x.getImageData(0,0,PW,PH).data};
 const diff=(a,b)=>{let s=0;for(let i=0;i<a.length;i+=4){const A=a[i+3],B=b[i+3];s+=Math.abs(A-B)/255*.6+Math.abs((a[i]+a[i+1]+a[i+2])*A-(b[i]+b[i+1]+b[i+2])*B)/(765*255)*.4}return s};
 const N={},bad=[];
 for(const k in MINI){const t=MINI[k];fresh(0,1);setupStage(+k);cut=null;fade=0;const o=enemies.find(e=>e.mini);draw=()=>{};let ph=1;
  const keep=()=>{P.hp=P.mh=1e7;P.hurt=0;P.stun=0;P.st=P.ms;P.y=G;P.vy=0;P.on=true;hst=0;enemies=[o];eshots=eshots.filter(a=>a.own===o);zones=[];o.hp=o.mh*(ph>2?.2:ph>1?.45:1)};frames(4,keep);
  for(ph=1;ph<=MB[t].ph;ph++)for(const [id,from] of MB[t].mv){if(from>ph)continue;o.ph=ph;o.s='idle';o.run=null;o.roll=0;o.af=0;o.inv=0;o.tm=9;o.x=WW/2;o.y=G;o.vy=0;frames(.5,()=>{keep();o.s='idle';o.tm=9;P.x=o.x-120});maStart(o,id);
   let pv=null,pf=0,D=[],S0=[];draw=()=>{const im=paint(o);D.push(pv&&o.f===pf?diff(pv,im):0);S0.push(o.s+(o.af>0?'+blow':''));pv=im;pf=o.f};   /* turning round apart */frames(2.4,keep);draw=()=>{};
   const nm=t+' '+id+(ph>1?' (part '+ph+')':'');N[nm]=Math.round(Math.max(...D));
   for(let i=2;i<D.length-1;i++)if(D[i]>150&&D[i]>3*Math.max(D[i-1],D[i+1],20)&&!(t==='warlord'&&id==='axe'))bad.push(nm+' '+S0[i-1]+' > '+S0[i]+' '+Math.round(D[i])+' ('+Math.round(D[i-1])+', '+Math.round(D[i+1])+')')}}
 out.data.most=N;rec('every move of the six mini bosses was seen in each part of the fight that has it',Object.keys(N).length>=80,Object.keys(N).length);
 rec('none of them jumps from one pose to the next in one picture',!bad.length,[bad.length].concat(bad.slice(0,14)));
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

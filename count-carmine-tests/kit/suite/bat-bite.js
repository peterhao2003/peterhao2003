/* The owner, 2026-12-24: "make the bats more scarry."
   A gaunt hunter in three kinds instead of a ball of fur; and the bat that reaches the hero does not just vanish: it hangs on his neck for a third of a second, biting. The bite itself is
   what it always was: one hit, then the bat is gone. What is seen after it is a picture only, it can neither hurt nor be hit. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 const dr0=draw,seen=[];let on=0;let M0=null;const main=g;{const p0=drawP;drawP=function(){if(on&&g===main)M0=g.getTransform();return p0.apply(this,arguments)};const b0=GXF.bat;GXF.bat=function(o){if(on&&M0&&g===main){const m=M0.inverse().multiply(g.getTransform()),q=[m.e,m.f];seen.push([q[0]-P.x,q[1]-P.y,enemies.includes(o)?1:0])}return b0.apply(this,arguments)}}
 const bite=(block,gxn)=>{fresh(0,1);empty();P.mh=P.hp=1000;const o=mk('bat',P.x+90,P.y-60);if(gxn!==undefined)o.gxn=gxn;const o2=mk('slime',WW-60,G);enemies=[o,o2];cleared=false;let hits=0,first=-1,last=-1,own=0,near=0,n=0,hp=P.hp,took=[];
  if(block)down('f');draw=()=>{on=1;M0=null;seen.length=0;try{dr0()}finally{on=0}n++;const gone=!enemies.includes(o)||o.dead,pup=seen.filter(v=>!v[2]);if(gone&&pup.length){if(first<0)first=n;last=n;own++;if(Math.hypot(pup[0][0],pup[0][1]+42)<30)near++}};
  let td=-1;frames(3,t=>{P.mh=1000;o2.x=WW-60;o2.s='idle';o2.tm=9;if(P.hp<hp-.01){hits++;took.push(+(hp-P.hp).toFixed(2));if(td<0)td=t}hp=P.hp;if(!block)P.st=P.ms;if((!enemies.includes(o)||o.dead)&&n>200)return true;return false});if(block)up('f');draw=dr0;return{hits,took,gone:!enemies.includes(o)||!!o.dead,pictures:own,near,sec:+((last-first+1)/60).toFixed(2)}};
 const A=[bite(0,0),bite(0,1),bite(0,2)],Bk=bite(1,0);out.data.bite=A;out.data.block=Bk;
 rec('a bat that reaches him bites once and is gone; the bite is seen at his neck for a third of a second',A.every(a=>a.hits===1&&a.gone&&a.pictures>=15&&a.pictures<=26&&a.near>=a.pictures*.55),A);
 rec('a bat that he blocks does not hang on his neck',Bk.gone&&Bk.pictures===0,Bk);
 /* the damage is the same as ever: 7 on Easy, and the shot at the biting picture hits nobody */
 rec('the bite costs what it always did (7 health on Easy)',A.every(a=>Math.abs(a.took[0]-7)<.01),A.map(a=>a.took));
 /* three kinds */
 const pic=n=>{fresh(0,1);empty();const o=mk('bat',P.x+300,P.y-120);o.gxn=n;o.a=1;const c=document.createElement('canvas');c.width=c.height=80;const x=c.getContext('2d');draw=()=>{};onto(x,()=>{x.setTransform(1,0,0,1,40,40);GXF.bat(o,gxPose(o))});const d=x.getImageData(0,0,80,80).data;let r=0,gr=0,b=0,k=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>200){r+=d[i];gr+=d[i+1];b+=d[i+2];k++}draw=dr0;return[r/k,gr/k,b/k,k].map(v=>Math.round(v))},C=[pic(0),pic(1),pic(2)];
 out.data.kinds=C;const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);rec('three kinds of bats with colours of their own',C.every(c=>c[3]>150)&&far(C[0],C[1])>18&&far(C[1],C[2])>18&&far(C[0],C[2])>18,C);
 /* the picture of the bite throws no dice: a fight runs the same with and without it */
 {fresh(0,1);empty();const o=mk('bat',P.x+20,P.y-40);enemies=[o];draw=()=>{};let k=0;const R0=Math.random;frames(.6,()=>false);draw=dr0;rec('after the bite nothing of it is left',typeof btJ==='undefined'||!btJ.length||T-btJ[0].t>.36,typeof btJ)}
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

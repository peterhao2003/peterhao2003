/* the storm's charge stacks (the owner, 2026-12-23: "make stomr's rage lighting stike boost stackable. if under 7 seconds striked by lighting oncemore it will be bosted another 15 and
   repeats if struck by mutiple", "first bost the ruglar +15% for each bolt after the first. make the axe's yellow go crazy when bosted mutiple times") */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;const DT=1/60,near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6),keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const isle=(th0,haz)=>{setupStage(9,{s:9,kind:'normal',goal:'clear',th:th0||'storm',name:'Test',haz:haz||'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];chests=[];zones=[]};
 const fresh=w=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq=4;readRun(1);for(const q of [1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[w,w?0:1];SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;isle();P.w=w;P.bo={};stats();P.crit=0;P.mh=P.hp=5000;P.x=700;P.y=G;P.on=true;keys()};
 const run=s=>{for(let t=0;t<s-1e-9;t+=DT){P.hp=P.mh;step(DT);T+=DT}},bolt=()=>srRodHit({x:P.x+60,r:40});
 /* 1. the numbers */
 {fresh(7);const A=[srPlus()],TX=[];for(let n=1;n<=10;n++){bolt();A.push(+srPlus().toFixed(4));if(n<4)TX.push(pops.filter(q=>q.srp).map(q=>q.t).join('+'));run(.5)}
  rec('the first bolt gives 35% more damage, every further one 15% more, without an end: 35, 50, 65 ... 170%',A[0]===0&&A.slice(1).every((v,i)=>near(v,.35+.15*i,1e-3)),A);
  rec('the word over his head says how much it is now, and only the newest one stays',TX.join('|')==='Charged! +35%|+50%|+65%',TX)}
 {fresh(7);bolt();run(6.6);const a=srPlus();bolt();const l=P.srChg;run(6.7);const b=srPlus();bolt();const c=srPlus();run(7.3);const d=srPlus();bolt();const e=srPlus();
  rec('each bolt starts the 7 seconds again; once they are over the next bolt begins at 35% again',near(a,.35)&&near(l,SRC.t)&&near(b,.5)&&near(c,.65)&&d===0&&near(e,.35),{a,l,b,c,d,e})}
 {fresh(7);bolt();bolt();bolt();const a=srPlus();isle('meadow');const n=P.srCn|0,b=srPlus();bolt();rec('a new island ends it, and the count with it',near(a,.65)&&n===0&&b===0&&near(srPlus(),.35),{a,n,b})}
 /* 2. it is real damage, for the axe alone */
 {const hit=(w,n,k,q)=>{fresh(w);const o=mk('zombie',760,G,{});o.hp=o.mh=1e5;enemies=[o];o.rev=1;if(n){P.srChg=5;P.srCn=n}const h=o.hp;SRQ=q||0;try{hurtFoe(o,20,k)}finally{SRQ=0}return h-o.hp};
  const R={},bad=[];for(const [k,q] of [['L',0],['H',0],['Q',1]]){const b=hit(7,0,k,q);R[k]=[1,2,3,6].map(n=>+(hit(7,n,k,q)/b).toFixed(3));if(![1.35,1.5,1.65,2.1].every((v,i)=>near(R[k][i],v,.02)))bad.push(k)}
  R.sword=+(hit(0,4,'L')/hit(0,0,'L')).toFixed(3);rec('light, heavy and skill blows of Storm\'s Rage do exactly that much more; a sword in the hand gets nothing',!bad.length&&near(R.sword,1,.001),{bad,R})}
 /* 3. the axe goes wild */
 {fresh(7);isle('night');PL=[];P.x=700;run(.3);cam=300;const yel=()=>{const x=cv.getContext('2d'),k=cv.width/W,d=x.getImageData((P.x-cam-90)*k,(P.y-170)*k,180*k,180*k).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>215&&d[i+1]>165&&d[i+2]<120)n++;return n/k/k};
  const m=n=>{let s=0;for(let i=0;i<10;i++){P.srChg=n?6:0;P.srCn=n;T+=.137;draw();s+=yel()}P.srChg=0;P.srCn=0;return Math.round(s/10)},A=[0,1,2,4,6].map(m);out.data.yellow=A;
  rec('with every bolt more yellow lightning leaps off the axe',A[1]>=A[0]*.9&&A[2]>A[1]+12&&A[3]>A[2]*1.2&&A[4]>A[3]*1.1,A)}   /* A[0], about 228, is what is yellow without any lightning */
 {fresh(7);const bad=[];for(let n=0;n<9;n++){bolt();for(const k of ['e','r','g']){keys();D[k]=.15;run(.7);draw()}}for(const w of [0,7])for(const sh of [0,1]){P.w=w;P.srChg=5;P.srCn=9;P.blk=sh;draw()}rec('nine bolts, all blows, another weapon in the hand: nothing breaks',!window.__errs.length&&!scErr,[window.__errs,scErr])}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

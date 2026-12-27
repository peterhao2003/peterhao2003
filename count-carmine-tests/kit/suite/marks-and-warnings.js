/* The marks of the strong enemies, of whoever a ward stone protects and the Count's Blood Shield were see-through circles, bubbles ("the bubles are gone gone gone"), and so were the warnings of area attacks
   (2026-12-25). Now: a shielded enemy has as many plates as he has strength left, a lost one flies off and is gone in time; the healer's leaves fly to those he really heals and to nobody else; the Count has
   six thorns exactly while his shield is up, and they burst when it breaks; a warning is exactly as wide as what will hit, at every moment, and uses no soft light; the Count leaves wisps of blood, not
   the dust of the others */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
 let ts=1e6;const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each()===true)break;ts+=1000/60;frame(ts)}};
 const start=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;save();for(const k in K)K[k]=0;for(const k in D)D[k]=0;scErr='';startPlay();cut=null;fade=0;setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];P.x=170;P.y=G;P.on=true};
 const foe=(t,x,els)=>{const e=mk(t,x,G,{tm:1e9});e.hp=e.mh=1e5;if(els)e.els=els;enemies.push(e);return e};
 let N={};const wrap=n=>{const f=window[n]||eval(n);return f};
 const cnt={};const o1=orOne,o2=orLeaf,o3=orKeg,h0=halo,p0=pillar;let plates=0,leaves=0,kegs=0,soft=0;
 orOne=function(){plates++;return o1.apply(this,arguments)};orLeaf=function(){leaves++;return o2.apply(this,arguments)};orKeg=function(){kegs++;return o3.apply(this,arguments)};halo=function(){soft++;return h0.apply(this,arguments)};pillar=function(){soft++;return p0.apply(this,arguments)};
 const one=o=>{plates=leaves=kegs=soft=0;drawE(o);return{plates,leaves,kegs,soft}};
 try{
 /* 1. plates */
 {start();const o=foe('skeleton',400,['shield']);o.esm=100;const bad=[];for(const [e,n] of [[100,4],[76,4],[75,3],[51,3],[50,2],[26,2],[25,1],[1,1]]){o.esh=e;o.orN=n;o.orF=null;const r=one(o);if(r.plates!==n)bad.push([e,n,r])}rec('a shielded enemy has as many plates as he has strength left (four quarters)',!bad.length,bad);
  o.esh=100;one(o);o.esh=20;const a=one(o).plates,f0=(o.orF||[]).length;T+=.3;const b=one(o).plates;T+=.4;const c=one(o).plates;rec('three lost at once fly off (one stays), and are gone in time',f0===3&&a===4&&b===4&&c===1&&o.orF.length===0,{f0,a,b,c});
  o.esh=0;one(o);T+=1;rec('none left: no plate',one(o).plates===0,{})}
 /* 2. the ward stone */
 {start();foe('totem',330);const o=foe('goblin',400);frames(.1,()=>{o.tm=1e9});const w=warded(o),n=one(o).plates;enemies=enemies.filter(e=>e.t!=='totem');frames(.1,()=>{o.tm=1e9});rec('whoever a ward stone protects has three tablets round him, only as long as it stands',w&&n===3&&one(o).plates===0,{w,n,after:one(o)})}
 /* 3. the healer */
 {start();const o=foe('skeleton',400,['heal']),q=foe('goblin',480);frames(.05);const n0=one(o).leaves;q.hp=q.mh*.5;const n1=one(o).leaves;q.x=640;const n2=one(o).leaves;q.x=480;q.dead=true;const n3=one(o).leaves;rec('the healer\'s leaves fly to the hurt one in his reach, and to nobody else',n1===n0+3&&Math.abs(n2-n0)<=1&&Math.abs(n3-n0)<=1,{n0,n1,n2,n3})}
 {start();const o=foe('skeleton',400,['boom']),b=foe('bat',500,['boom']);b.y=G-90;rec('the explosive one carries one keg, the bat too',one(o).kegs===1&&one(b).kegs===1)}
 /* 4. all marks, on every ordinary enemy, throw nothing */
 {const bad=[];for(const k in EN){if(MB[k]||k==='oqt')continue;start();for(const e of Object.keys(ELT)){const o=foe(k,400,[e]);o.esm=o.esh=50;o.px=o.x-20;try{one(o)}catch(x){bad.push([k,e,String(x)])}enemies=[]}}rec('every mark on every enemy is painted without an error',!bad.length,bad.slice(0,5))}
 /* 5. the warnings: as wide as what hits */
 {const z=4,c=document.createElement('canvas');c.width=420*z;c.height=330*z;const x=c.getContext('2d',{willReadFrequently:true}),bad=[],w=[];const T0=T;
  for(const air of [1,0])for(const r of (air?[34,52,70,84]:[34,44,72,110]))for(const p of [.03,.3,.6,.85,.99])for(const cl of ['#ff2846','#46cdff','#ff7a3a']){T=T0+p*3+r;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);const Z={x:0,y:air?0:G,r,t:1-p,m:1,c:cl,d:1};if(air)Z.air=1;
   x.setTransform(z,0,0,z,210*z,(air?165:260-G)*z);soft=0;onto(x,()=>drawZone(Z));const d=x.getImageData(0,0,c.width,c.height).data;let x0=1e9,x1=-1e9,y0=1e9;for(let Y=0;Y<c.height;Y+=2)for(let X=0;X<c.width;X++){if(d[(Y*c.width+X)*4+3]>150){if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y}}
   const l=-(x0/z-210),q=x1/z-210,tp=air?-(y0/z-165):0;w.push(l-r,q-r);if(Math.abs(l-r)>3.2||Math.abs(q-r)>3.2||(air&&Math.abs(tp-r)>3.2)||soft)bad.push([air?'air':'floor',r,p,+l.toFixed(1),+q.toFixed(1),+tp.toFixed(1),soft])}
  T=T0;out.data.off=[Math.min(...w).toFixed(2),Math.max(...w).toFixed(2)];rec('a warning is as wide as what will hit (3 dots at most beside it), in 120 pictures, without soft light',!bad.length,bad.slice(0,12))}
 /* 6. the Count */
 {localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];const hold=g1=>()=>{B.s='idle';B.t=9;P.hp=P.mh;P.x=200;B.x=520;B.ph=2;B.sb=99;B.guard=g1};
  /* his shield: on how many of 72 places round him does its bright red rim show */
  const six=()=>{draw();const k=cv.width/W,z=g.getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<72;i++){const a=i*TAU/72;let hit=0;for(let v=-3;v<=3&&!hit;v++){const X=Math.round((B.x-cam+Math.cos(a)*(46+v))*k),Y=Math.round((B.y-2-camY+Math.sin(a)*(46+v))*k),q=(Y*cv.width+X)*4;if(X>=0&&Y>=0&&Y<cv.height&&z[q]>225&&z[q+1]>35&&z[q+1]<150&&z[q+2]>60&&z[q+2]<175)hit=1}n+=hit}return n};frames(.3,hold(0));const a=six();frames(.6,hold(1));const b=six();const y0=BSK&&BSK.h;P.x=B.x-40;hurtFoe(B,10,'L');draw();const lit=BSK.h>y0,up=B.guard;hurtFoe(B,10,'H');const g1=B.guard;frames(.05);const c=BSK.b1>0?1:0;frames(.95,()=>{B.t=9});const d1=six();rec('the round red shield lies about him exactly while his shield is up; a light blow lights it, a heavy one breaks it, and it is gone in time',a<=8&&b>=62&&lit&&up>0&&!g1&&c===1&&d1<=8,{a,b,lit,up,g1,c,d1});
  DR.L.length=0;B.x=300;B.drX0=280;for(let i=0;i<6;i++){B.x+=14;drRun(B,800,.03)}const bl=DR.L.filter(q=>q.k==='puff');rec('he floats: behind him wisps of blood, not dust',bl.length>0&&bl.every(q=>q.bl===1),bl.length);DR.L.length=0}
 }finally{orOne=o1;orLeaf=o2;orKeg=o3;halo=h0;pillar=p0}
 rec('no error',!scErr&&!oqErr,{scErr,oqErr});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();

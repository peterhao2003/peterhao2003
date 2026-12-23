/* the sword's held G (the owner, 2026-12-24: "i want a new animation for the sword. the move stays the same but instead of constaintly spinning it will be you walking forward and anything
   inside the radious will be cut constantly until the move ends"): the numbers are the old ones (9 damage four times a second for 3 seconds, 108 to each side), he walks by himself the way
   he looks and never turns round himself, the cuts stay inside the circle and reach its edge, arrows and knives in it are cut as well, and in the deep sea he glides at his height */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;const DT=1/60,NEW=typeof THC!=='undefined',keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const isle=(th0,haz,def)=>{setupStage(9,Object.assign({s:9,kind:'normal',goal:'clear',th:th0||'meadow',name:'Test',haz:haz||'',chest:false,forge:false},def||{}));cut=null;gs.ev=null;fade=0;enemies=[];chests=[];zones=[];eshots=[]};
 const fresh=(th0,haz,def)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[1]=1;SAVE.wl=[0,1];SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;isle(th0,haz,def);PL=[];P.w=0;P.bo={};stats();P.crit=0;P.mh=P.hp=5000;P.x=800;P.y=G;P.on=true;P.vx=P.vy=0;P.f=1;P.cds=P.cds.map(()=>0);P.hurt=0;P.gh=0;heldTip=1;goalStep=()=>{};keys()};
 const foe=(x,t)=>{const o=mk(t||'zombie',x,G,{});o.hp=o.mh=1e5;o.rev=1;o.guard=0;o.s='idle';o.tm=99;enemies.push(o);return o};
 const still=()=>{for(const o of enemies){o.s='idle';o.tm=99;o.vx=0;if(o.fx0!==undefined)o.x=P.x+o.fx0}};
 let ts=1e6;const go=(sec,fn)=>{for(let t=0;t<sec-1e-9;t+=DT){P.hp=P.mh;hst=0;if(fn&&fn()===false)return;ts+=1000/60;frame(ts)}};
 const press=()=>{D.g=.15;K.g=1;go(.02)};
 /* 1. the numbers of the tap and of the long version, foes carried along at fixed places */
 {fresh();const at=[-125,-104,-60,40,96,104,125],F=at.map(d=>{const o=foe(P.x+d);o.fx0=d;return o});const h0=F.map(o=>o.hp);press();go(.3,()=>{still()});const tap1=F.map((o,i)=>+(h0[i]-o.hp).toFixed(1));out.data.tap=tap1;
  rec('the first turn hits once, 14, everyone within 100 on both sides and nobody farther off',tap1.join()==='0,0,14,14,14,0,0'||tap1.join()==='0,0,'+[14,14,14].map(v=>+(v*P.mul).toFixed(1)).join()+',0,0',{tap1,mul:P.mul});
  let n=0,t0=0;const h1=F.map(o=>o.hp),hits=F.map(()=>0),last=[...h1];go(4,()=>{still();F.forEach((o,i)=>{if(o.hp<last[i]-1e-6){hits[i]++;last[i]=o.hp}});if(P.hk&&!t0)t0=T;if(t0&&!P.sk0){n=T-t0;return false}});const per=F.map((o,i)=>hits[i]?+((h1[i]-o.hp)/hits[i]/P.mul).toFixed(2):0);out.data.held={hits,per,sec:+n.toFixed(2)};
  rec('held it lasts 3 seconds and cuts four times a second, 9 each time, everyone within 108 on both sides and nobody farther off',Math.abs(n-3)<.05&&hits[0]===0&&hits[6]===0&&[1,2,3,4,5].every(i=>hits[i]>=12&&hits[i]<=13&&Math.abs(per[i]-9)<.02),out.data.held);
  rec('its recharge is the old one, 24 seconds',HCD[0]===24&&Math.abs(P.cdt[0]-24*P.cdm)<.01,[HCD[0],P.cdt[0]])}
 /* 2. he walks */
 {const way=(f,k)=>{fresh();P.f=f;P.x=800;press();go(.6,()=>P.hk?false:undefined);const x0=P.x;if(k)K[k]=1;go(1);const r=[Math.round(P.x-x0),P.f];keys();return r},V=P=>P.spd;fresh();const v=P.spd,A=way(1),B=way(-1),C=way(1,'d'),D0=way(1,'a');out.data.way={v,A,B,C,D0};
  rec('without a key he walks on the way he looks, at a calm pace',A[0]>v*.3&&A[0]<v*.5&&B[0]<-v*.3&&B[0]>-v*.5&&A[1]===1&&B[1]===-1,out.data.way);
  rec('D and A hurry him on or turn him round, as fast as before (3/4 of a run)',Math.abs(C[0]-v*.75)<8&&Math.abs(D0[0]+v*.75)<8&&D0[1]===-1,out.data.way)}
 /* in heavy armour he is slow (a third of his pace): he still walks on, nearly as fast as he can, never faster */
 {fresh();for(const k in AR){SAVE.ar[k]=1;SAVE.aw.push(k)}stats();P.hp=P.mh=5000;P.x=800;const v=P.spd;press();go(.6,()=>P.hk?false:undefined);const x0=P.x;go(1);const a=P.x-x0;K.d=1;go(1);const b=P.x-x0-a;keys();out.data.heavy=[Math.round(v),Math.round(a),Math.round(b)];rec('in heavy armour he still walks on: nearly as fast as he can, never faster',v<150&&a>v*.8&&a<=v+1&&b>=a-1&&b<=v+1,out.data.heavy)}
 /* 3. he never turns round himself: a turning body is drawn squeezed (its painter scales it by the cosine of the turn, down to 0.3 and mirrored) */
 {const sq=()=>{const pr=CanvasRenderingContext2D.prototype,f=pr.scale,L=[];pr.scale=function(x,y){if(Math.abs(y-1)<.06&&Math.abs(x)<1.01&&x!==y)L.push(x);return f.apply(this,arguments)};try{const [,x]=mkCv(W,H);onto(x,()=>{g.save();drawP();g.restore()})}finally{pr.scale=f}return Math.min(1,...L.filter(v=>v!==-1||P.f>0))};
  fresh();press();let tap=1;go(.4,()=>{tap=Math.min(tap,sq())});go(.4,()=>P.hk?false:undefined);let held=1;go(1.5,()=>{held=Math.min(held,sq())});out.data.turn=[+tap.toFixed(2),+held.toFixed(2)];rec('the tap turns him once, and while he walks on his body never turns',tap<.5&&held>.93,out.data.turn)}
 if(NEW){
 /* 4. the cuts: inside the circle, out to its edge, above the floor; the same picture twice */
 {fresh();press();go(.6,()=>P.hk?false:undefined);const seen=new Set(),bad=[];let l=0,r=0,n=0,big=0,most=0;go(2,()=>{for(const q of THC){if(seen.has(q))continue;seen.add(q);if(q.z!=='c')continue;n++;if(q.w>2)big++;for(const p of [q.a,q.b]){const dx=p[0]-P.x,dy=p[1]-P.y;l=Math.min(l,dx);r=Math.max(r,dx);if(Math.abs(dx)>THCR+5||dy>3||dy<-32-67)bad.push([Math.round(dx),Math.round(dy)])}}most=Math.max(most,THC.length)});
  out.data.cuts={n,big,l:Math.round(l),r:Math.round(r),most};rec('every cut lies inside the circle and above the floor, and they reach its edge on both sides',!bad.length&&l<-100&&r>100,{bad:bad.slice(0,8),d:out.data.cuts});rec('there are many (more than 15 a second), and one long one each time it hurts',n>30&&big>=7&&big<=10&&most<60,out.data.cuts);
  const pc=()=>{const [c,x]=mkCv(W,H);onto(x,()=>{g.save();g.translate(-cam,-camY);thcDraw(0);thcDraw(1);g.restore()});const d=x.getImageData(0,0,c.width,c.height).data;let h=0,m=0;for(let i=0;i<d.length;i++){h=(h*31+d[i])>>>0;if(d[i])m++}return[h,m]},a=pc(),b=pc();rec('painted twice, one moment gives one picture',a[0]===b[0]&&a[1]>500,[a,b]);
  keys();go(.7);rec('G let go: he stops at once and the last cut is gone within 0.7 s',!P.sk0&&!P.hk&&!THC.length,[P.sk0,THC.length])}
 /* 5. arrows, knives and bones are cut, magic and what is outside flies on */
 {fresh();press();go(.6,()=>P.hk?false:undefined);const S0=[['arrow',60,-30],['knife',-70,-50],['bone',20,-60],['arrow',160,-30],['orb',50,-40],['arrow',40,-150]].map(([kind,dx,dy])=>({kind,x:P.x+dx,y:P.y+dy,vx:0,vy:0,d:0,l:9,m:9,c:'#ff0000',own:null}));eshots=S0;P.hn=0;THC.length=0;P.gxHr=0;thcTick();const left=S0.map(s=>eshots.includes(s)?1:0);
  rec('an arrow, a knife and a bone inside the circle are cut in two; what is outside it and magic flies on',left.join()==='0,0,0,1,1,1'&&THC.filter(q=>q.z==='h').length===6,{left,h:THC.filter(q=>q.z==='h').length});eshots=[]}
 /* 6. in the deep sea */
 {localStorage.clear();fresh();const df=oqDef(1);setupStage(17,df);cut=null;fade=0;PL=[];if(gs.oqB)gs.oqB=null;enemies=[];P.w=0;P.x=500;P.y=230;P.on=false;P.vy=0;P.cds=P.cds.map(()=>0);keys();const y0=P.y;press();go(3);const y1=P.y,x1=P.x;K.w=1;go(.4);const y2=P.y;out.data.sea={in:oqIn(),y0,y1:Math.round(y1),y2:Math.round(y2),x1:Math.round(x1)};
  rec('in the deep sea he keeps his height and moves on; W lifts him',oqIn()&&Math.abs(y1-y0)<25&&x1>580&&y2<y1-15,out.data.sea)}}
 /* 7. the words */
 {const tx=WP[0].info.replace(/<[^>]+>/g,' ');rec('its text says that he walks, and nothing of a spin',/walk forward/.test(tx)&&!/spin/i.test(tx)&&TUTS.every(q=>!/spin/i.test((q.tx||'')+(q.pt||''))),tx)}
 rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

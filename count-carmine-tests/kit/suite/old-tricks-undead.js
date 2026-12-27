/* the older enemies' own tricks, key "undead" (the owner, 2026-12-27: "some move reowrks for old enimies"): the zombie comes up under you, the skeleton bowls
   its own head, the wraith is three. For each, on Normal, Hard and God: it comes (never on Easy, on the first island or on a mountain), it warns as long as
   promised, it hurts once and not more than 0.8 of the plain blow, the right answer saves you, the guard holds and a parry makes it dizzy, whatever breaks
   it off leaves nothing behind, its painters use no dice, and four of them together never get stuck */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120,r2=x=>Math.round(x*100)/100,N=['Easy','Normal','Hard','God'];
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const hero=x=>{P.bo={};stats();P.mh=P.hp=9000;P.st=P.ms=9000;P.stun=0;P.hurt=0;P.dash=0;P.x=x;P.y=G;P.on=true;P.vy=0;P.ivx=0;P.f=1;P.act=null;P.blk=0;KLV=0;KLJ=0;hst=0};
 let hits=[];const HP0=hurtP;window.hurtP=function(a){if(a>0&&!(P.hurt>0))hits.push([r2(T),r2(a)]);return HP0.apply(this,arguments)};
 const land=(d,x)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
  cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];hero(x||400);hits=[]};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){P.hp=P.mh=9000;P.st=P.ms=9000;if(each&&each(t)===true)return t;step(DT);T+=DT;t+=DT}return -1};
 const DX={zombie:240,skeleton:250,wraith:150},WARN={zombie:[3,[0,.45,.45,.36]],skeleton:[1,[0,.6,.6,.6]],wraith:[3,[0,.5,.5,.5]]},PARTS={zombie:[1,2,3,4,5,6],skeleton:[1,2,3],wraith:[1,2,3]};
 /* one of the kind, 1e5 health, its trick due at once; the plain blow is held back (o.tm is kept up while it is idle) */
 const foe=(t,x)=>{const o=mk(t,x===undefined?400+DX[t]:x,FLY[t]?G-60:G,{});o.hp=o.mh=1e5;o.tm=.05;o.omc=0;o.on=true;o.cd=99;enemies.push(o);return o};
 const mine=()=>eshots.filter(a=>a.kind==='omskl'||a.kind==='omwrt').length;
 const begin=(d,t,x)=>{land(d);const o=foe(t,x);const s=run(4,()=>o.omk>0);return s<0?null:o};
 const over=o=>!o.omk;   /* the trick is over (or was broken off) */
 const face=o=>{P.f=o.x>=P.x?1:-1};
 const jump=()=>{if(P.on)D.w=.1};
 for(const t of ['zombie','skeleton','wraith']){const e=EN[t],max=e.dmg*.8+.02,R={};let bad=[];
  /* 1. it comes; not on Easy, on the first island, on a mountain */
  {const no=(d,f)=>{land(d);const o=foe(t);f();let seen=0;run(6,()=>{if(o.s==='idle')o.tm=Math.max(o.tm,.05),o.cd=99;if(o.omk)seen=1;o.omc=0});return!seen};
   const c=[1,2,3].map(d=>!!begin(d,t)),ez=no(0,()=>{}),w1=no(2,()=>{wv=1}),tall=no(2,()=>{CUR.tall=1});CUR.tall=0;
   rec(t+' 1: the trick comes on Normal, Hard and God; never on Easy, on the first island or on a mountain',c.every(x=>x)&&ez&&w1&&tall,{c,ez,w1,tall})}
  /* 2. the warning; 3. a hero who stands still is hurt once, for at most 0.8 of the plain blow */
  {const W={},Hh={};let ok2=true,ok3=true;for(const d of [1,2,3]){const o=begin(d,t);if(!o){ok2=ok3=false;continue}let w=0;const [k,L]=WARN[t];
    run(14,()=>{if(o.s==='omw'&&o.omk===k)w+=DT;return over(o)&&!mine()});W[N[d]]=r2(w);Hh[N[d]]=hits.slice();
    if(!(w>=L[d]-.012&&w<L[d]+.1&&w>=(d>2?.32:.4)))ok2=false;if(!(hits.length===1&&hits[0][1]<=max))ok3=false}
   rec(t+' 2: the warning before it hurts lasts as long as promised ('+WARN[t][1].slice(1).join('/')+' s)',ok2,W);
   rec(t+' 3: a hero who stands still is hurt once, for at most '+r2(max)+' (0.8 of its plain '+e.dmg+')',ok3,Hh);out.data[t+'_warn']=W;out.data[t+'_hits']=Hh}
  /* 4. the right answer */
  {const A={};let ok=true;for(const d of [1,2,3]){const o=begin(d,t);if(!o){ok=false;continue}let st=0;
    run(14,()=>{if(t==='zombie'){if(o.omk===3&&!st){st=1;P.x+=80}}
     else if(t==='skeleton'){const a=eshots.find(q=>q.kind==='omskl');if(a&&a.st<2&&Math.abs(a.x-P.x)<70&&(P.x-a.x)*a.vx>0)jump()}
     else if(o.omk===3){face(o);K.f=1}
     return over(o)&&!mine()});keys();A[N[d]]=hits.slice();if(hits.length)ok=false}
   rec(t+' 4: the right answer ('+({zombie:'a step aside',skeleton:'a jump over the skull, both ways',wraith:'the guard towards the one with the red eyes'})[t]+') and nobody is hurt',ok,A)}
  /* 4b. the other answer: a blow */
  if(t==='zombie'){const o=begin(2,t);run(3,()=>o.omk===2);run(.3);const a=o.inv;P.x=o.x-30;P.f=1;P.act='H';P.did=1;P.aid++;run(.02);P.act=null;const s=[o.s,o.inv,r2(o.tm)];P.x=o.x-200;run(3);
   rec('zombie 4b: a heavy blow onto the running mound digs it out: dizzy for 1.8 s, and it is no longer hidden',a===1&&s[0]==='stagger'&&!s[1]&&s[2]>=1.7&&!hits.length,{a,s,hits});
   const q=begin(2,t);run(3,()=>q.omk===2);run(.3);P.x=q.x-30;P.f=1;P.act='L';P.did=1;P.aid++;run(.02);P.act=null;rec('zombie 4c: a light blow does not dig it out',q.omk===2&&q.inv===1,[q.s,q.omk,q.inv])}
  if(t==='skeleton'){const o=begin(2,t);run(3,()=>o.omk===2);let a=null;run(3,()=>{a=eshots.find(q=>q.kind==='omskl');return a&&Math.abs(a.x-P.x)<60});P.f=a.x>P.x?1:-1;P.act='L';P.did=1;P.aid++;run(.02);P.act=null;const st=a.st;run(3,()=>o.s==='stagger');
   rec('skeleton 4b: struck, the skull flies home and knocks its own body down: dizzy for 2 s, the head is on again',st===2&&o.s==='stagger'&&o.tm>=1.9&&!o.omhd&&!hits.length,{st,s:o.s,tm:r2(o.tm),hd:o.omhd,hits});
   const b=begin(2,t);run(3,()=>b.omk===2);run(.4);const h0=b.hp;hurtFoe(b,10,'L');rec('skeleton 4c: the body without its head can be struck',b.hp<h0,[h0,b.hp])}
  if(t==='wraith'){const o=begin(2,t);run(3,()=>o.omk===2);const ph=o.phz;run(.3);const q=o.omfk.slice().sort((a,b)=>b.y-a.y)[0];P.x=q.x-30;/* the lower one: a blade does not reach the one overhead */P.f=1;P.act='L';P.did=1;P.aid++;run(.02);P.act=null;const tn=q.torn;run(3,()=>o.omk===3);run(.2);const z=o.phz,h0=o.hp;hurtFoe(o,10,'L');run(.05);
   rec('wraith 4b: a false one that is struck tears at once; the real one is solid when the claws go up, and a blow then stops it (dizzy)',ph===1&&tn===1&&z===0&&o.hp<h0&&o.s==='stagger'&&!o.omfk,{ph,tn,z,s:o.s});
   let far=0;for(let i=0;i<8;i++){const w=begin(2,t);run(3,()=>w.omk===3);run(.3);for(const f of w.omfk)far=Math.max(far,Math.hypot(P.x-f.x,P.y-30-f.y));far=Math.max(far,Math.hypot(P.x-w.x,P.y-30-w.y))}
   rec('wraith 4d: when the claws are up, all three are within the reach of the blow ('+OMWR.reach+')',far<OMWR.reach,r2(far))}
  /* 5. the guard holds, a parry makes it dizzy */
  {const Gd={},Pa={};let ok=true;for(const d of [1,2,3]){let o=begin(d,t);if(!o){ok=false;continue}
    run(14,()=>{if(t==='skeleton'){const a=eshots.find(q=>q.kind==='omskl');if(a&&a.st<2){P.f=a.x>=P.x?1:-1;K.f=Math.abs(a.x-P.x)<150?1:0}else K.f=0}else if(o.omk===3||o.omk===4){face(o);K.f=1}else K.f=0;return over(o)&&!mine()});keys();Gd[N[d]]=hits.length;if(hits.length)ok=false;
    o=begin(d,t);let dz=0;run(14,()=>{if(o.s==='stagger'){dz=Math.max(dz,o.tm);return true}
     if(t==='skeleton'){const a=eshots.find(q=>q.kind==='omskl');if(a&&a.st===0){P.f=a.x>=P.x?1:-1;K.f=Math.abs(a.x-P.x)<46?1:0}}else if(o.omk===3){face(o);K.f=o.tm<.1?1:0}
     return over(o)&&!mine()});keys();Pa[N[d]]=[r2(dz),hits.length];if(!(dz>=1.5)||hits.length)ok=false}
   rec(t+' 5: a guard that faces it holds (nobody hurt), a parry makes its owner dizzy for 1.5 s or more',ok,{guard:Gd,parry:Pa})}
  /* 6. stunned, killed, frozen in every part: everything is put back */
  {const B=[];for(const k of PARTS[t])for(const how of ['stun','kill','frozen']){const o=begin(2,t);if(!o){B.push('no trick');continue}if(how==='frozen')o.ch=3;P.x=o.x+(t==='wraith'?0:-400);if(t!=='zombie')P.x=400;
    if(t==='zombie'&&k>=3){run(9,()=>o.omk>=3);P.x+=90}
    const got=run(12,()=>o.omk===k||over(o));if(o.omk!==k){if(how!=='frozen')B.push(how+' part '+k+': not reached');continue}run(.06);
    if(how==='stun'){stun(o,1);run(.05);if(o.omk||o.inv||o.s!=='stagger')B.push('stun part '+k+': '+[o.omk,o.inv,o.s]);run(2.2);if(o.omhd||o.omfk||o.omsk||mine()||o.inv)B.push('stun part '+k+' left '+[o.omhd,!!o.omfk,!!o.omsk,mine(),o.inv])}
    else if(how==='kill'){kill(o);run(1.2);if(!(o.dead||o.s==='down')||o.omk||mine()||o.inv)B.push('kill part '+k+' left '+[o.dead,o.s,o.omk,mine(),o.inv])}   /* a zombie falls and gets up once: 'down' */
    else{const e=run(16,()=>over(o)&&!mine());if(e<0||o.inv||o.omhd)B.push('frozen part '+k+': '+[o.s,o.omk,o.inv,o.omhd])}}
   rec(t+' 6: stunned, killed or frozen in every part of it: nothing is left behind (no hidden body, no head on the floor, no false picture)',!B.length,B.slice(0,8))}
  /* 7. the painters: no dice, no error */
  {const src=[OMB[t],OMF[t],GXF[t]].concat(t==='zombie'?[omZbMound,omZbHat,omZbFly,gxZomHat]:t==='skeleton'?[MSK.omskl.dr]:[MSK.omwrt.dr]).filter(f=>f).map(f=>f.toString().replace(/\/\*[\s\S]*?\*\//g,'')).join('\n'),dice=(src.match(/\brnd\(|Math\.random|drR\(/g)||[]);
   const m0=Math.random;let n=0,er='';const P0=[];for(const k of PARTS[t]){const o=begin(2,t);if(!o)continue;if(t==='zombie'&&k>=3){run(9,()=>o.omk>=3);P.x+=90}run(12,()=>o.omk===k);run(.08);o.hf=0;
     Math.random=function(){n++;return m0()};   /* counts only direct calls: rnd is bound to the old Math.random, so the text scan above is the proof for rnd */try{for(let i=0;i<60;i++){T+=1/60;o.hf=0;draw()}}catch(x){er=String(x&&x.stack||x).slice(0,300)}Math.random=m0;P0.push(o.omk)}
   rec(t+' 7: its painters hold no dice (no rnd, Math.random or drR in their text), and painting every part 60 times raises no error',!dice.length&&!er&&P0.length===PARTS[t].length,{dice,er,P0,n});out.data[t+'_paint']={parts:P0,directMathRandomCalls:n}}
  /* 8. four at once for 40 s */
  {land(2);const L=[0,1,2,3].map(i=>{const o=foe(t,160+i*190+(i>1?140:0));o.tm=.3+i*.2;o.omc=i*.8;o.cd=0;return o}),stuck=[],seen={};let n=0;
   run(40,()=>{for(const o of L){if(o.dead)continue;const key=o.s+(o.omk||0);if(o.zk!==key){o.zk=key;o.zt=0}else o.zt+=DT;if(o.omk)seen[o.omk]=1;if(o.zt>9&&OMS[o.s]&&!o.zf){o.zf=1;stuck.push(t+' '+key)}if(o.omk&&!o.zb){o.zb=1;n++}if(!o.omk)o.zb=0}if(Math.abs(P.x-400)>300)P.x=400});
   rec(t+' 8: four of them for 40 s: no error, nobody stuck in a state, the trick was seen ('+n+' times)',!stuck.length&&n>=2&&!window.__errs.length,{stuck,n,seen,errs:window.__errs.slice(0,2)});out.data[t+'_four']={tricks:n,hits:hits.length}}
 }
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();

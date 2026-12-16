(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const keep=()=>{const o=mk('zombie',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const W=w=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w];P.w=w;stats();safe()};
 const all=()=>{SAVE.shs={std:1,thr:1,lng:1}};
 const plain=(w)=>{fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];W(w);P.hurt=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1};
 /* ---- shields ---- */
 const want={std:[0,1,2,3,4,5],thr:[0,1],lng:[0,1,2]},bad=[];
 for(const k of ['std','thr','lng'])for(let w=0;w<6;w++){plain(w);all();SAVE.she=k;if(w===4)P.dg=2;const got=shK();if(got!==(want[k].includes(w)?k:''))bad.push({k,w,got})}
 rec('each shield works exactly with its weapons (Knight: all; Throwing: sword, spear; Tower: sword, spear, axe)',!bad.length,bad);
 const fb=[];for(const k of ['std','thr','lng']){plain(4);all();SAVE.she=k;P.dg=0;if(shK()!==k)fb.push(k)}
 rec('with both daggers thrown (bare fists) every shield works, as before',!fb.length,fb);
 plain(2);all();SAVE.she='std';SAVE.shs.std=3;rec('the Knight\'s Shield gives the axe its longer parry window',pwin()>.22+.1,pwin());
 const cyc=(w,k)=>{plain(w);all();SAVE.she=k||'';const seen=new Set();let sb=0;for(let i=0;i<8;i++){P.lat=0;swingStart('L');seen.add(P.cmb);if(P.sb)sb++;P.act=''}return{n:seen.size,sb}};
 const c0=cyc(0,'std'),c2=cyc(2,'std'),c3=cyc(3,'std'),c2n=cyc(2,'');
 rec('the shield bash stays in the sword combo (4 moves)',c0.n===4&&c0.sb>0,c0);
 rec('the axe and the bow keep their own combos with a shield (no bash added)',c2.n===c2n.n&&c2.sb===0&&c3.sb===0,{c2,c3,c2n});
 const walk=(w,k)=>{plain(w);all();SAVE.she=k;enemies=[];const x0=P.x;press('d');for(let i=0;i<120;i++)step(DT);rel('d');return P.x-x0};
 const wa=walk(2,'lng'),wn=walk(2,'');rec('the Tower Shield slows the axe-wielder by 20%',Math.abs(wa/wn-.8)<.03,{withTower:wa,without:wn});
 plain(2);all();SAVE.she='thr';press('x');step(DT);rel('x');rec('the Throwing Shield is not thrown from the axe',!P.shOut,'');
 plain(1);all();SAVE.she='thr';press('x');step(DT);rel('x');rec('it is thrown from the spear',!!P.shOut,'');
 /* ---- held G skills last longer with each forge enhancement ---- */
 const held=(w,en)=>{plain(w);P.en={};P.en[w]=en;P.cds[w]=0;keep();press('g');let t=0,hk=0,hn=0;while(t<12){safe();P.cds[w]=Math.min(P.cds[w],1e9);step(DT);t+=DT;if(P.hk){hk+=DT;hn=Math.max(hn,P.hn)}if(!P.sk0&&t>.5)break}rel('g');return{hk:+hk.toFixed(2),hn}};
 const s0=held(0,0),s5=held(0,5);out.data.whirl={s0,s5};
 rec('Whirlwind: about 3 s held at no enhancement, about 4.5 s at five (+10% each)',Math.abs(s0.hk-3)<.15&&Math.abs(s5.hk-4.5)<.15,{s0,s5});
 const p0=held(1,0),p3=held(1,3);rec('Piercing Charge runs 30% longer at three enhancements (unless it hits a wall)',p3.hk>p0.hk*1.15,{p0,p3});
 const b0=held(3,0),b5=held(3,5);rec('Arrow Storm: more volleys with enhancement (6 -> 9 at five)',b0.hn===5&&b5.hn===8,{b0,b5});
 const a0=held(2,0),a5=held(2,5);rec('Earthshaker: more slams with enhancement',a5.hn>a0.hn,{a0,a5});
 /* ---- touching a foe: a real knockback ---- */
 plain(0);P.x=300;P.tgh=0;const z=mk('zombie',318,G,{tm:99});z.hp=z.mh=1e9;z.ng=0;z.s='idle';enemies=[z];const xs=[];
 for(let i=0;i<72;i++){step(DT);xs.push(P.x);z.x=Math.max(z.x,318);z.s='idle'}
 const d1=300-xs[0],d6=300-xs[5],dEnd=300-xs[71];out.data.kb={d1:+d1.toFixed(1),d6:+d6.toFixed(1),dEnd:+dEnd.toFixed(1)};
 rec('touching a foe knocks you back smoothly (no jump), about 45 px in all, away from it',d1<10&&d6>d1&&dEnd>35&&dEnd<60,out.data.kb);
 plain(0);P.x=300;z.x=318;z.ng=0;enemies=[z];P.hk=1;P.sk0='whirl';const xh=P.x;step(DT);rec('no knockback during a held skill, as before',Math.abs(P.x-xh)<8,{moved:P.x-xh});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

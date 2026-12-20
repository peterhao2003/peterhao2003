/* Storm's Rage, step 4b of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its guard. The owner: no shield,
   and the block makes a small lightning shield in front only. Checked: a foe's blow (its own attack) from the front taken on the guard and
   one from behind getting through, and the perfect block (parry) from the front only; the same with the axe away (fists); the archer's own
   arrows from the front all taken and from behind none, from six starting places across one tick's flight; a fast shot (15 px a tick) from
   behind never taken; the hook and the archmage's fast hook the same; every other weapon still guarding all round; SRG.fr=0 leaving only the
   look (all round again); an area burst all round the hero (the archmage's hand) keeping every weapon's rule; the shield of lightning drawn
   while blocking (the axe in hand or away) and not the plain arc, nothing when not blocking, the sword's plain arc unchanged; no shield
   ever, even with one equipped (it stays slung on the back, as with the Axe); and its text. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.message||e)});return undefined}};
 const flat=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,0];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;flat()};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const reset=(w,o,keep)=>{keys();if(!keep)enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];if(!keep)PL=[];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.ktk=0;P.kt=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;P.pcd=0;P.pok=0;P.ivx=0;Object.assign(P,o||{})};
 /* the axe lying on the floor far behind, as a throw leaves it */
 const lying=x=>({s:'floor',h:1,x:x===undefined?60:x,y:G,a:1.05,sd:1,vx:0,vy:0,on:true,t:0,dd:0,hit:[],o:null,f0:1,dx:0,dy:0,el:0});
 const tk=n=>{for(let i=0;i<(n||1);i++)step(DT)};
 /* the guard raised and held (F down), past the parry window unless par */
 const guard=par=>{K.f=1;P.blk=1;P.bt=par?0:1};
 /* what foeHit gave: 1 hurt, 2 parried, 3 blocked */
 let fhR=null;const fh0=foeHit;foeHit=function(){const r=fh0.apply(this,arguments);fhR=r;return r};
 /* a zombie dx from the hero, facing it, swinging its own blow: what foeHit gave, the hero's hp lost, and whether it staggered */
 const blow=(w,dx,par,o)=>{reset(w,o);const z=mk('zombie',P.x+dx,G,{tm:99});z.hp=z.mh=900;z.rev=1;z.f=dx>0?-1:1;z.s='wind';z.tm=.05;enemies.push(z);guard(par);fhR=null;
  const h0=P.hp;let i=0;while(fhR===null&&i++<60)tk(1);const r={fh:fhR,lost:Math.round(h0-P.hp),stag:z.s==='stagger'};keys();return r};
 /* one shot made by fire(), run until it is gone: 'b' taken on the guard, 'h' a hit, '?' neither */
 const shot=(w,fire,o)=>{reset(w,o);guard(0);const h0=P.hp,s0=P.st;fire();let i=0;do{tk(1)}while((eshots.length||i<2)&&i++<180);const r=P.hp<h0?'h':P.st<s0?'b':'?';keys();return r};
 fresh();

 /* 1-4: a foe's blow, driven by its own attack */
 own('1',()=>{const r=blow(7,40);rec('1. a foe\'s blow from the front is taken on the guard',r.fh===3&&r.lost===0,r)});
 own('2',()=>{const r=blow(7,-40);rec('2. a foe\'s blow from behind gets through the guard',r.fh===1&&r.lost>0,r)});
 own('3',()=>{const a=blow(7,40,1),b=blow(7,-40,1);rec('3. a perfect block parries a blow from the front (the foe staggers), never one from behind',a.fh===2&&a.stag&&a.lost===0&&b.fh===1&&b.lost>0&&!b.stag,{a,b})});
 own('4',()=>{const a=blow(7,40,0,{srX:lying()}),b=blow(7,-40,0,{srX:lying()});rec('4. with the axe away (fists) it is the same: the front taken, the back not',a.fh===3&&a.lost===0&&b.fh===1&&b.lost>0,{a,b})});

 /* 5-7: shots */
 const arrow=(dx,k)=>()=>{const o=mk('archer',P.x+dx+(dx>0?1:-1)*k*1.2,G,{tm:99});o.f=dx>0?-1:1;o.s='wind';o.tm=.01;enemies.push(o)};   /* the archer's own shot (430 a second, 7.2 px a tick): six places across one tick */
 own('5',()=>{const f=[],b=[];for(let k=0;k<6;k++){f.push(shot(7,arrow(220,k)));b.push(shot(7,arrow(-220,k)))}
  rec('5. the archer\'s arrows: from the front every one is taken on the guard, from behind none (six starting places across one tick\'s flight)',f.join('')==='bbbbbb'&&b.join('')==='hhhhhh',{front:f.join(''),back:b.join('')})});
 own('6',()=>{const b=[];for(let k=0;k<6;k++)b.push(shot(7,()=>shoot({x:P.x-200-k*2.5,y:G,f:1,t:'archer',sc:1},'bolt',10,900,0)));
  rec('6. a fast shot from behind (900 a second, 15 px a tick) is never taken, wherever its tick falls',b.join('')==='hhhhhh',{back:b.join('')})});
 const hook=(dx,kind)=>()=>{const d=dx>0?-1:1,hx=P.x+dx,o={dead:false,x:hx-d*24,y:G};eshots.push(kind==='hook'?{kind,x:hx,y:G-30,x0:hx,vx:d*640,vy:0,dir:d,d:12,own:o,c:'#cccccc'}:{kind,x:hx,y:P.y-26,vx:d*MAHV,vy:0,dir:d,tr:0,d:14,own:o,c:'#cccccc'})};
 own('7',()=>{const r={hookF:shot(7,hook(150,'hook')),hookB:shot(7,hook(-150,'hook')),maF:shot(7,hook(200,'maHook')),maB:shot(7,hook(-200,'maHook'))};
  rec('7. a mini boss\'s hook and the archmage\'s fast hook: taken from the front, not from behind',r.hookF==='b'&&r.hookB==='h'&&r.maF==='b'&&r.maB==='h',r)});

 /* 8-10: what must not change */
 own('8',()=>{const a=blow(0,-40),b=shot(0,arrow(-220,0));rec('8. every other weapon still guards all round: the sword takes a blow and an arrow from behind',a.fh===3&&a.lost===0&&b==='b',{a,b})});
 own('9',()=>{const k=SRG.fr;let a,b;try{SRG.fr=0;a=blow(7,-40);b=shot(7,arrow(-220,0))}finally{SRG.fr=k}rec('9. SRG.fr=0 leaves only its look: it then guards all round',a.fh===3&&a.lost===0&&b==='b',{a,b})});
 own('10',()=>{const r=shot(7,()=>{eshots.push({kind:'maHand',x:P.x-30,y:G-30,vx:0,vy:0,r:52,w:.02,m:.02,d:16,c:'#cccccc',own:{dead:false,x:40,y:G}})});
  rec('10. an area burst all round the hero (the archmage\'s hand, its middle behind) keeps every weapon\'s rule: the guard takes it',r==='b',{r})});

 /* 11-12: its look */
 own('11',()=>{reset(7);let gd=0,arc=0,inP=0;const g0=srGuardDraw,d0=drawP,a0=g.arc;let ts=performance.now();last=ts;const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
  srGuardDraw=function(){if(inP)gd++;return g0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
  g.arc=function(x,y,r,s,e){if(inP&&r===31&&s===-1.3)arc++;return a0.apply(this,arguments)};
  const r={};try{fr(2);K.f=1;fr(8);r.hand=[gd,arc];K.f=0;fr(3);gd=arc=0;fr(4);r.down=[gd,arc];P.srX=lying(150);K.f=1;fr(8);r.away=[gd,arc];K.f=0;fr(3);P.srX=null;
   P.w=0;stats();gd=arc=0;K.f=1;fr(8);r.sword=[gd,arc];K.f=0;fr(2)}finally{srGuardDraw=g0;drawP=d0;delete g.arc;keys()}out.data.look=r;
  rec('11. blocking with it draws the small shield of lightning, the axe in hand or away, and not the plain arc; nothing when the guard is down; the sword keeps its plain arc',
   r.hand[0]>0&&r.hand[1]===0&&r.down[0]===0&&r.away[0]>0&&r.away[1]===0&&r.sword[0]===0&&r.sword[1]>0,r)});
 own('12',()=>{SAVE.shs.std=1;SAVE.she='std';let n=0,nb=0,inP=0;   /* n: a shield drawn in front (raised or on the arm), nb: slung on the back (x<0), as for every weapon that cannot use it */
  const s0=drawShield,d0=drawP;let ts=performance.now();last=ts;const fr=k=>{for(let i=0;i<k;i++){ts+=1000/60;frame(ts)}};const r={};
  try{reset(7);r.k7=shK();P.srX=lying();r.k7a=shK();P.srX=null;drawShield=function(k,x){if(inP){if(x>0)n++;else nb++}return s0.apply(this,arguments)};drawP=function(){inP=1;try{return d0.apply(this,arguments)}finally{inP=0}};
   K.f=1;fr(8);r.drawn7=n;r.back7=nb;K.f=0;fr(2);reset(0);r.k0=shK();n=0;nb=0;K.f=1;fr(8);r.drawn0=n;K.f=0;fr(2)}finally{drawShield=s0;drawP=d0;SAVE.she='';keys()}
  rec('12. no shield ever, even with one equipped: it blocks with its lightning and the shield stays slung on its back, as with the Axe (the sword still raises it)',r.k7===''&&r.k7a===''&&r.drawn7===0&&r.back7>0&&r.k0==='std'&&r.drawn0>0,r)});
 own('13',()=>{const t=WP[7].info;rec('13. its text tells of the small shield of lightning that guards the front only, and nothing is left "still being made"',/small shield of lightning/.test(t)&&/front only/.test(t)&&!/still being made/.test(t),{t})});
}catch(e){rec('no error',false,{err:String(e&&e.stack||e)})}finish()})();

/* Projectile Mastery (Knife Mastery until 2026-12-22). The owner: "make it so that the knife mastery has a new name, it shall be called projectile mastery.
   now the ability will now also increase the speed of the projectiles you throw both return and launch. it will also increase the range of the projectile."
   Every thing the hero throws is thrown at level 0, 4 and 10 and measured in flight: its speed out, how far it goes, its speed back. At level 0 all is as it
   was before; each level adds PMV of that (level 10: half as much again). Checked too: a thing in the air keeps the factor it was thrown with; the blow of
   the trident, the daggers and the knives grows as before; arrows are left alone; the new name stands on the card and the old one nowhere. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.message||e)});return undefined}};
 const near=(a,b,t)=>Math.abs(a-b)<=(t===undefined?1e-6:t);
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.shs={thr:1};SAVE.she='thr';save();readRun(1);startPlay();cut=null;SCN=null;
 setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;PL=[];WW=4000;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const reset=(w,lv,o)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];timers=[];knives=[];eshots=[];drops=[];SAVE.race='human';P.w=w;P.sk.kni=lv;P.vamp=0;stats();P.hp=P.mh=5000;P.st=P.ms;P.x=900;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dg=2;P.dgt=0;P.kt=0;P.ktk=0;P.dkt=0;P.shOut=null;P.shcd=0;P.sheath=0;P.trO=null;P.trQ=0;P.trW=0;P.trF=0;P.trGs=gs;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.lock=null;Object.assign(P,o||{})};
 const foe=x=>{const e=mk('zombie',x,G,{tm:99});e.hp=e.mh=9000;e.s='idle';e.rev=1;enemies.push(e);return e};
 const F=lv=>1+.05*lv,LV=[0,4,10];
 /* the way of one flying thing: get() gives its place while it flies; speeds are measured between two ticks */
 const fly=(get,sec)=>{const r=[];let a=null;for(let t=0;t<sec;t+=DT){step(DT);const q=get();if(!q){if(a)break;continue}if(a)r.push({x:q.x,y:q.y,v:Math.hypot(q.x-a.x,q.y-a.y)/DT,ret:q.ret});a={x:q.x,y:q.y}}return r};
 rec('0. each level adds 5%',typeof PMV==='number'&&near(PMV,.05)&&typeof pmK==='function',{});

 own('1. knives',()=>{const o=[];for(const lv of LV){reset(0,lv);throwQ();const n=knives.length,v=Math.hypot(knives[0].vx,knives[0].vy),d=knives[0].d,k0=knives[(n-1)/2|0];let far=0;for(let t=0;t<6&&knives.includes(k0);t+=DT){step(DT);far=k0.tr}o.push({lv,n,v,d,far})}
  out.data.knives=o;rec('1. throwing knives: 560 px/s and 1500 px at level 0, both 5% more per level; number and blow as before',o.every(q=>near(q.v,560*F(q.lv))&&near(q.far,1500*F(q.lv),16)&&q.n===1+Math.ceil(q.lv/2)&&near(q.d,6+2*q.lv)),o)});
 own('2. blood orbs',()=>{const o=[];for(const lv of LV){reset(5,lv);P.vamp=1;const z=foe(900+510*F(lv));throwQ();const k=knives[0],v=Math.hypot(k.vx,k.vy),lk=!!k.lk;let hit=false,t=0;for(;t<4&&!hit;t+=DT){step(DT);hit=z.hp<9000}o.push({lv,v,lk,t:+t.toFixed(2),hit,x:z.x})}
  out.data.orbs=o;rec('2. blood orbs: 430 px/s at level 0, 5% more per level; they hunt foes farther off too, and still find them',o.every(q=>near(q.v,430*F(q.lv))&&q.lk&&q.hit),o)});
 own('3. daggers',()=>{const o=[];for(const lv of LV){reset(4,lv);throwQ();const k=knives[0],v=Math.hypot(k.vx,k.vy),x0=k.x;let far=0;for(let t=0;t<3&&knives.includes(k);t+=DT){step(DT);far=k.x-x0}o.push({lv,v,d:k.d,far})}
  out.data.daggers=o;rec('3. daggers: 640 px/s and 560 px at level 0, both 5% more per level; their blow as before',o.every(q=>near(q.v,640*F(q.lv))&&near(q.far,560*F(q.lv),17)&&near(q.d,16+2*q.lv)),o)});
 own('4. trident',()=>{const o=[];for(const lv of LV){reset(6,lv);trLoose();const x0=P.trO.x,d=P.trO.d,r=fly(()=>P.trO,4),go=r.filter(q=>!q.ret),bk=r.filter(q=>q.ret);o.push({lv,v:go[2].v,far:Math.max(...r.map(q=>q.x))-x0,back:bk[3].v,d,home:!P.trO})}
  out.data.trident=o;rec('4. trident: 720 px/s out, 380 px, 864 px/s back at level 0, all 5% more per level; it comes home',o.every(q=>near(q.v,720*F(q.lv),.01)&&near(q.far,380*F(q.lv),19)&&near(q.back,864*F(q.lv),.01)&&near(q.d,14+2*q.lv)&&q.home),o)});
 own('5. shield',()=>{const o=[];for(const lv of LV){reset(0,lv);const L=shL();throwShield();if(!P.shOut){o.push({lv,none:shK()});continue}const x0=P.shOut.x,d=P.shOut.d,r=fly(()=>P.shOut,4),go=r.filter(q=>!q.ret),bk=r.filter(q=>q.ret);o.push({lv,L,v:go[2].v,far:Math.max(...r.map(q=>q.x))-x0,back:bk[3].v,d,home:!P.shOut})}
  out.data.shield=o;rec('5. shield: 620 px/s out, 300 px and 40 more per shield level, 713 px/s back at level 0, all 5% more per level; it comes home',o.every(q=>near(q.v,620*F(q.lv),.01)&&near(q.far,(300+40*q.L)*F(q.lv),17)&&near(q.back,713*F(q.lv),.01)&&q.d===o[0].d&&q.home),o)});
 own('6. axe',()=>{const o=[];for(const lv of LV){reset(7,lv);srLoose();const x0=P.srX.x;let far=0,v=0,a=x0;for(let t=0;t<2&&P.srX&&P.srX.s==='fly';t+=DT){step(DT);if(P.srX.s==='fly'){v=(P.srX.x-a)/DT;a=P.srX.x;far=a-x0}}
   for(let i=0;i<120&&P.srX&&P.srX.s!=='floor';i++)step(DT);const s1=P.srX&&P.srX.s;D.q=.15;step(DT);keys();let b=0,p=null;for(let t=0;t<2&&P.srX;t+=DT){const q=P.srX;if(q.s==='back'){if(p&&!b)b=Math.hypot(q.x-p.x,q.y-p.y)/DT;p={x:q.x,y:q.y}}step(DT)}
   o.push({lv,v,far,s1,back:b,home:!P.srX})}
  out.data.axe=o;rec("6. Storm's Rage: 700 px/s out, 430 px, 950 px/s back at level 0, all 5% more per level; called back it comes home",o.every(q=>near(q.v,700*F(q.lv),.01)&&near(q.far,430*F(q.lv),20)&&q.s1==='floor'&&near(q.back,950*F(q.lv),.01)&&q.home),o)});
 own('7. pull',()=>{const o=[];for(const lv of LV){reset(7,lv);const z=foe(900+400*F(lv)*.95);srLoose();for(let i=0;i<90&&P.srX&&P.srX.s!=='stuck';i++)step(DT);const s1=P.srX&&P.srX.s,x0=z.x;D.q=.15;step(DT);keys();let v=0,x=z.x;for(let i=0;i<3;i++){step(DT);v=(x-z.x)/DT;x=z.x}for(let i=0;i<90&&P.srX&&P.srX.s==='pull';i++)step(DT);o.push({lv,s1,x0,v,x:z.x,gap:z.x-P.x})}
  out.data.pull=o;rec('7. a foe it is stuck in is dragged 5% faster per level (700 px/s at level 0), so one struck at its longest reach still ends right before the hero',o.every(q=>q.s1==='stuck'&&near(q.v,700*F(q.lv),.01)&&near(q.gap,48,3)),o)});
 own('8. crescents',()=>{const o=[];for(const lv of LV){reset(5,lv);crescents();const k=knives[0],v=k.vx,x0=k.x,n=knives.length;let far=0,b=0;for(let t=0;t<3&&knives.includes(k);t+=DT){step(DT);far=Math.max(far,k.x-x0);if(k.back)b=k.vx}o.push({lv,n,v,far,b})}
  out.data.crescents=o;rec('8. crescents: 520 px/s and 260 px at level 0, both 5% more per level, and as fast on the way back',o.every(q=>near(q.v,520*F(q.lv))&&near(q.b,-520*F(q.lv))&&near(q.far,260*F(q.lv),15)&&q.n===2),o)});
 own('9. kept',()=>{reset(6,0);trLoose();for(let i=0;i<8;i++)step(DT);P.sk.kni=10;const r=fly(()=>P.trO,4),bk=r.filter(q=>q.ret);reset(7,10);srLoose();for(let i=0;i<4;i++)step(DT);P.sk.kni=0;const a=P.srX.x;step(DT);const v=(P.srX.x-a)/DT;
  rec('9. what is in the air keeps the factor it was thrown with',near(bk[3].v,864,.01)&&near(v,1050,.01),{b:bk[3].v,v})});
 own('10. arrows',()=>{const o=[];for(const lv of [0,10]){reset(3,lv);P.act='L';P.e=0;P.did=0;D.e=.15;let v=0;for(let i=0;i<120&&!v;i++){step(DT);const k=knives.find(q=>q.ar);if(k)v=Math.hypot(k.vx,k.vy||0)}keys();o.push({lv,v})}
  out.data.arrows=o;rec('10. arrows are shot, not thrown: they fly as they did',o[0].v>0&&near(o[0].v,o[1].v,1e-6),o)});
 own('11. words',()=>{const k=SK.find(q=>q.k==='kni'),all=document.documentElement.innerHTML,bare=all.replace(/<script[\s\S]*?<\/script>/g,'');mtab='skills';menuOpen=true;P.sk.kni=0;render();const sl=$('sl').textContent;menuOpen=false;
  rec('11. it is called Projectile Mastery on its card and in the text, which says faster, farther, out and back',k.n==='Projectile Mastery'&&/faster and farther/.test(k.d)&&/out and back/.test(k.d)&&/faster, farther/.test(HDS.sk.kni)&&sl.includes('Projectile Mastery')&&!sl.includes('Knife Mastery')&&!bare.includes('Knife Mastery'),{n:k.n,d:k.d,s:HDS.sk.kni})});
}catch(e){rec('no error',false,{err:String(e&&e.stack||e)})}finish()})();

(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 const miniIsle=(s,d)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(s,routeOpts(s)[0]);cut=null;zones=[];eshots=[];P.bo={};stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;return m};
 /* a spy on every hit the hero takes that lands (touches left out): d = scaled damage asked for, pc = share of health, lost = health it took */
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt;const r=H0(d,pc,iv);if(u<=0&&P.hp<h&&!(d===0&&pc))log.push({d:+d.toFixed(2),pc,lost:+(h-P.hp).toFixed(2)});return r};
 /* start a move by hand, the way miniAI does, and play it out; act(m,t) is the hero's answer. The boss picks nothing after it */
 const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*(m.ph>1?.82:1);m.tel=mv.tel;if(mv.pre)mv.pre(m)};
 const play=(s,ph,id,bx,act,sec,hx)=>{const m=miniIsle(s,0);ground(hx||400);if(ph>1){m.ph=ph;if(m.t==='champion')m.noG=1}m.guard=0;m.x=bx;m.f=P.x>m.x?1:-1;force(m,id);log=[];
  run(sec||3,t=>{P.hp=P.mh;P.st=P.ms;if(m.s==='idle'||m.s==='rec'&&m.tm<.05)m.tm=99;if(act)act(m,t)});keys();return{m,hits:log.length,log:log.slice()}};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
 let jumpT=-1;const jump=()=>{press('w');jumpT=.05};const tick=()=>{if(jumpT>0){jumpT-=DT;if(jumpT<=0)rel('w')}};

 /* ===== numbers ===== */
 let m=miniIsle(4,0);m.ph=1;const d1=dm(m,20);m.ph=2;const d2=dm(m,20);
 rec('mini boss damage x1.6: a base of 20 is 32 for the Warlord, 35.2 in his second phase',near(d1,32)&&near(d2,35.2)&&MDM===1.6,{d1,d2,MDM});
 rec('the heaviest mini boss moves take at least 25%, touching one still 15%',MPC===.25&&touchPc(m)===.15,{MPC,t:touchPc(m)});
 const help=document.getElementById('helptx').textContent;
 rec('the help says 25% for a mini boss and still 15% for touching one',help.includes('25% for a mini boss')&&help.includes('15% for a mini boss'),help.slice(help.indexOf('Touching'),help.indexOf('Touching')+400));
 const NEWM={warlord:['axe','hook'],archmage:['ray','well'],golem:['pillars','rocks'],necro:['skulls','cage'],duelist:['feint','riposte'],champion:['whirl','brand']};
 const bad=[];for(const t in MB)for(const mm of MB[t].mv)if(!MV[mm[0]]||typeof MV[mm[0]].go!=='function')bad.push(t+':'+mm[0]);
 const shared=[];for(const t in NEWM)for(const id of NEWM[t]){if(!MB[t].mv.some(x=>x[0]===id))bad.push('missing '+t+':'+id);for(const u in MB)if(u!==t&&MB[u].mv.some(x=>x[0]===id))shared.push(id)}
 rec('every mini boss has two new moves of his own, and every listed move exists',!bad.length&&!shared.length,{bad,shared});
 const airNew=Object.values(NEWM).flat().filter(id=>MV[id].air);
 rec('no new move is an air answer (so no new move answers a jump in less than 0.7 s)',!airNew.length,airNew);
 const tels=Object.values(NEWM).flat().map(id=>id+':'+MV[id].tel);
 rec('each new move has a telegraph colour (w blue, r red, s purple)',Object.values(NEWM).flat().every(id=>TELC[MV[id].tel]),tels);
 out.data.tel=tels.join(' ');

 /* ===== each new move: standing still gets hit, the answer it asks for takes nothing ===== */
 const R={};
 /* Warlord, axe: it flies out and back; jump each time it comes near */
 R.axeStand=play(4,1,'axe',660);
 R.axeJump=play(4,1,'axe',660,(m)=>{tick();const a=eshots.find(e=>e.kind==='axe');if(a&&P.on&&jumpT<=0&&Math.abs(a.x-P.x)<75&&(P.x-a.x)*a.vx>0)jump()},3.5);
 R.axeBlock=play(4,1,'axe',660,(m)=>{const a=eshots.find(e=>e.kind==='axe');P.f=a&&a.x<P.x?-1:1;press('f')},3.5);
 const caught=(()=>{const m=miniIsle(4,0);m.x=660;m.f=-1;force(m,'axe');let la=null,gone=-1,gap=-1,minX=9999;run(3.5,t=>{P.y=G-200;P.on=false;P.vy=0;if(m.s==='idle')m.tm=99;const a=eshots.find(e=>e.kind==='axe');if(a){la=a;minX=Math.min(minX,a.x)}else if(la&&gone<0){gone=t;gap=Math.round(Math.abs(la.x-m.x))}});return{gone,gap,minX:Math.round(minX)}})();
 rec('Warlord axe: hits a hero who stands, a hero who jumps it or blocks it both ways takes nothing, and it comes back to his hand',R.axeStand.hits>=1&&R.axeJump.hits===0&&R.axeBlock.hits===0&&caught.gone>0&&caught.gap<36,{stand:R.axeStand.log,jump:R.axeJump.log,block:R.axeBlock.log,caught});
 /* Warlord, hook */
 R.hookStand=play(4,2,'hook',700);const hx=P.x,hm=R.hookStand.m.x;
 R.hookJump=play(4,2,'hook',700,(m)=>{tick();const a=eshots.find(e=>e.kind==='hook');if(a&&!a.back&&P.on&&jumpT<=0&&Math.abs(a.x-P.x)<90)jump()});
 R.hookParry=play(4,2,'hook',700,(m)=>{const a=eshots.find(e=>e.kind==='hook');if(a&&!a.back&&Math.abs(a.x-P.x)<90)press('f');else if(!a)rel('f')});
 rec('Warlord hook: catches a hero who stands and drags him to 48 in front of the Warlord; jumped or parried it takes nothing',R.hookStand.hits===1&&near(Math.abs(hm-hx),48,12)&&R.hookJump.hits===0&&R.hookParry.hits===0,{stand:R.hookStand.log,gap:hm-hx,jump:R.hookJump.log,parry:R.hookParry.log});
 /* Archmage, ray */
 R.rayStand=play(8,1,'ray',700);
 R.rayStep=play(8,1,'ray',700,(m)=>{const a=eshots.find(e=>e.kind==='ray');if(a&&a.w<=.38&&!a.fi)press('a')});
 R.rayJump=play(8,1,'ray',700,(m)=>{tick();const a=eshots.find(e=>e.kind==='ray');if(a&&a.w<=.3&&a.w>.2&&P.on&&jumpT<=0)jump()});
 const rayWarn=(()=>{const m=miniIsle(8,0);m.x=700;force(m,'ray');let t=0,fired=-1;run(3,tt=>{if(m.s==='idle')m.tm=99;const a=eshots.find(e=>e.kind==='ray');if(a&&a.fi&&fired<0)fired=tt});return fired})();
 rec('Archmage ray: hits a hero who stands, a hero who steps off the line or jumps once it holds still takes nothing; it fires 1.7 s after the wind-up starts',R.rayStand.hits===1&&R.rayStep.hits===0&&R.rayJump.hits===0&&near(rayWarn,1.7,.03),{stand:R.rayStand.log,step:R.rayStep.log,rayWarn,jump:R.rayJump.log});
 /* Archmage, well */
 R.wellStand=play(8,2,'well',750);
 R.wellWalk=play(8,2,'well',750,(m)=>{if(zones.length)press('a')});
 const pull=(()=>{const m=miniIsle(8,0);m.ph=2;m.x=750;force(m,'well');let z=null,x0=0,x1=0;run(1.2,t=>{P.hp=P.mh;if(!z&&zones.length){z=zones[0];P.x=z.x+100;x0=P.x}});x1=P.x;return{dx:+(x0-x1).toFixed(1),zx:z&&z.x}})();
 rec('Archmage well: a hero who stands takes 25% at the least, one who walks out takes nothing, and it pulls a hero 100 away towards its middle at 110 a second',R.wellStand.hits===1&&R.wellStand.log[0].pc===.25&&R.wellWalk.hits===0&&pull.dx>60&&pull.dx<100,{stand:R.wellStand.log,walk:R.wellWalk.log,pull});
 /* Golem, pillars: walk on and none lands */
 R.pilStand=play(12,1,'pillars',150,null,3,300);
 R.pilWalk=play(12,1,'pillars',150,(m)=>press('d'),3,300);
 const pc=(()=>{const m=miniIsle(12,0);m.x=150;ground(300);force(m,'pillars');let n=0;run(3,()=>{if(m.s==='idle')m.tm=99;n=Math.max(n,zones.length)});return n})();
 rec('Golem pillars: four pillars, one after another where you stand; standing still is hit, walking on is not',R.pilStand.hits>=2&&R.pilWalk.hits===0&&pc>=2,{stand:R.pilStand.log,walk:R.pilWalk.log,pc});
 /* Golem, rockslide */
 R.rockStand=play(12,2,'rocks',500,null,3.5,300);
 R.rockJump=play(12,2,'rocks',500,(m)=>{tick();for(const a of eshots)if(a.kind==='rock'&&!(a.w>0)&&P.on&&jumpT<=0&&Math.abs(a.x-P.x)<55&&(P.x-a.x)*a.vx>0)jump()},3.5,300);
 rec('Golem rockslide: a rolling boulder hits a hero who stands, a hero who jumps it takes nothing',R.rockStand.hits===1&&R.rockJump.hits===0,{stand:R.rockStand.log,jump:R.rockJump.log});
 /* Necromancer, skulls */
 R.skStand=play(15,1,'skulls',700,null,4);
 R.skBlock=play(15,1,'skulls',700,(m)=>{P.f=1;press('f')},4);
 R.skRun=play(15,1,'skulls',900,(m)=>{if(eshots.some(e=>e.kind==='skull'))press('a')},4,600);
 rec('Necromancer skulls: they find a hero who stands; blocking them, or outrunning them, takes nothing',R.skStand.hits>=1&&R.skBlock.hits===0&&R.skRun.hits===0,{stand:R.skStand.log,block:R.skBlock.log,run:R.skRun.log});
 /* Necromancer, bone cage */
 R.cgStand=play(15,2,'cage',750);
 R.cgOut=play(15,2,'cage',750,(m,t)=>{if(eshots.some(e=>e.kind==='bwall'))press('a')});
 R.cgJump=play(15,2,'cage',750,(m)=>{tick();const z=zones[0];if(z&&!z.done&&z.t<.2&&P.on&&jumpT<=0)jump()});
 const pen=(()=>{const m=miniIsle(15,0);m.ph=2;m.x=750;force(m,'cage');let mx=0,wx=0;run(2.2,t=>{P.hp=P.mh;P.hurt=1;if(m.s==='idle')m.tm=99;const w=eshots.filter(e=>e.kind==='bwall');if(w.length&&!(w[0].w>0)){press('d');wx=Math.max(...w.map(e=>e.x));mx=Math.max(mx,P.x)}});keys();return{mx:Math.round(mx),wx}})();
 /* the walls stand on the rim of the red circle: a hero outside it when they rise is never pushed in, also at the arena's ends; one penned in who walks into a wall is hit */
 const cg={};for(const d of [-124,-112,112,115,120,124]){let mv=0;const r=play(15,2,'cage',800,(m,t)=>{if(!mv&&zones.length){mv=1;P.x=zones[0].x+d}},3);cg['d'+d]=r.hits}
 let inA=1;const inArena=()=>{if(P.x<30-.01||P.x>WW-30+.01)inA=0};
 cg.left30=play(15,2,'cage',800,inArena,3,30).hits;cg.left80walk=play(15,2,'cage',800,()=>{inArena();press('a')},3,80).hits;
 cg.right30=play(15,2,'cage',200,inArena,3,WW-30).hits;cg.right80walk=play(15,2,'cage',200,()=>{inArena();press('d')},3,WW-80).hits;
 cg.penWalk=play(15,2,'cage',800,()=>{if(eshots.some(e=>e.kind==='bwall'&&!(e.w>0)))press('d')},3,600).hits;
 rec('Necromancer bone cage: outside the red circle when the walls rise (110-124 away, or at either end of the arena, standing or walking) takes nothing and stays in the arena; penned in and walking into a wall, he is hit',
  ['d-124','d-112','d112','d115','d120','d124','left30','left80walk','right30','right80walk'].every(k=>cg[k]===0)&&inA&&cg.penWalk===1,{cg,inA});
 rec('Necromancer skulls: the hint does not tell you to jump over them (they follow a jump)',!/jump/.test(MV.skulls.go.toString()),MV.skulls.go.toString().slice(-120));
 rec('Necromancer bone cage: a hero who stands takes 25% at the least, one who walks out before the walls rise, or jumps as the floor erupts, takes nothing; the walls keep a walking hero in',R.cgStand.hits===1&&R.cgStand.log[0].pc===.25&&R.cgOut.hits===0&&R.cgJump.hits===0&&pen.mx<=pen.wx-16+.01,{stand:R.cgStand.log,out:R.cgOut.log,jump:R.cgJump.log,pen});
 /* Duelist, feint */
 R.ftStand=play(18,1,'feint',520);
 R.ftJump=play(18,1,'feint',520,(m)=>{tick();if(m.s==='run'&&m.mv===MV.lunge&&P.on&&jumpT<=0&&Math.abs(m.x-P.x)<170)jump()});
 const hop=(()=>{const m=miniIsle(18,0);m.x=520;m.f=-1;force(m,'feint');let x1=0;run(1.2,t=>{if(m.mv===MV.lunge&&m.s==='wind'&&!x1)x1=m.x});return Math.round(x1-520)})();
 rec('Duelist feint: he hops back first, then lunges; a hero who stands takes 25% at the least, one who jumps the lunge takes nothing',R.ftStand.hits===1&&R.ftStand.log[0].pc===.25&&R.ftJump.hits===0&&hop>40,{stand:R.ftStand.log,jump:R.ftJump.log,hop});
 /* Duelist, riposte */
 R.rpIdle=play(18,2,'riposte',460);
 R.rpBleed=play(18,2,'riposte',460,(m,t)=>{if(t<.05){m.bl=6;m.bld=5}});const bleedAns=R.rpBleed.m.mv===MV.ripcut;
 let hitAt=-1;R.rpHit=play(18,2,'riposte',460,(m,t)=>{if(t>.3&&t<.32){press('e')}else rel('e');if(m.mv===MV.ripcut&&hitAt<0)hitAt=t});
 let pt=-1;R.rpParry=play(18,2,'riposte',460,(m,t)=>{if(t>.3&&t<.32)press('e');else rel('e');if(m.mv===MV.ripcut&&m.s==='wind'&&pt<0)pt=t;if(pt>=0&&t>pt+MV.ripcut.wt-.1)press('f')});
 /* every weapon, light and heavy blow, near and further: strike him in his stance, then hold block from the first moment you can: his answer takes nothing */
 const rpw=[];for(let w=0;w<WP.length;w++)for(const key of ['e','r'])for(const dx of [40,60,80]){const r=play(18,2,'riposte',400,(m,t)=>{if(t>.3&&t<.3+DT*1.5)press(key);else rel(key);if(m.mv===MV.ripcut)press('f')},2.2,400-dx);if(r.hits)rpw.push(w+key+dx)}
 rec('Duelist riposte: whatever blow set it off, a hero who holds block takes nothing from the answer (0.5 s wind-up)',!rpw.length&&MV.ripcut.wt===.5,rpw);
 /* the answer comes at any frame rate: struck in the stance while the game steps 1/50 or 1/30 of a second */
 const fps=[1/50,1/30].map(dt=>{const m=miniIsle(18,0);m.ph=2;m.x=460;m.f=-1;force(m,'riposte');let t=0,ans=0;while(t<1.5){P.hp=P.mh;if(t>.3&&t<.3+dt*1.5)press('e');else rel('e');step(dt);t+=dt;if(m.mv===MV.ripcut)ans=1;if(m.s==='idle')m.tm=99}keys();return ans});
 rec('Duelist riposte answers a blow also at 50 and 30 frames a second',fps.every(x=>x),fps);
 rec('Duelist riposte: left alone (even bleeding) it does nothing; struck in his stance he answers and hits a hero who stands; parried, nothing',R.rpIdle.hits===0&&R.rpBleed.hits===0&&!bleedAns&&hitAt>0&&R.rpHit.hits===1&&R.rpHit.log[0].pc===.25&&R.rpParry.hits===0,{idle:R.rpIdle.log,hit:R.rpHit.log,hitAt,parry:R.rpParry.log});
 /* Champion, whirl */
 R.whStand=play(21,1,'whirl',480);
 R.whAway=play(21,1,'whirl',480,()=>press('a'));
 /* cornered at the wall: jump over him as the circle bursts and walk on */
 let over=0;R.whCorner=play(21,3,'whirl',110,(m)=>{tick();const z=zones[0];if(!over&&z&&!z.done&&z.t<.22&&P.on&&jumpT<=0){jump();over=1}if(over)press('d')},3,40);
 R.whJumpStay=play(21,3,'whirl',480,(m)=>{tick();if(P.on&&jumpT<=0)jump()},3);
 rec('Champion whirl: cuts a hero who stands in it again and again; walking away takes nothing, and so does jumping over him from a corner',R.whStand.hits>=2&&R.whAway.hits===0&&R.whCorner.hits===0,{stand:R.whStand.log,away:R.whAway.log,corner:R.whCorner.log,jumpInPlace:R.whJumpStay.log});
 /* Champion, blood brand */
 R.brStand=play(21,3,'brand',750);
 R.brStep=play(21,3,'brand',750,(m)=>{if(m.mv===MV.brand&&m.s==='run'&&m.e>1.05)press('a')});
 R.brJump=play(21,3,'brand',750,(m)=>{tick();const z=zones[0];if(z&&!z.done&&z.t<.25&&P.on&&jumpT<=0)jump()});
 rec('Champion brand: hits a hero who stands and one who jumps (it bursts in the air too), takes 25% at the least; stepping out once it holds still takes nothing',R.brStand.hits===1&&R.brStand.log[0].pc===.25&&R.brJump.hits===1&&R.brStep.hits===0,{stand:R.brStand.log,jump:R.brJump.log,step:R.brStep.log});
 out.data.hits=Object.fromEntries(Object.entries(R).map(([k,v])=>[k,v.hits]));

 /* ===== the old moves are 60% deadlier and the heavy ones take 25% ===== */
 m=miniIsle(4,0);P.mh=1000;safe();m.x=P.x+60;m.f=-1;log=[];MV.cleave.go(m);const mc=log[0];
 m=miniIsle(4,0);P.mh=100;safe();P.red=1;m.x=P.x+60;m.f=-1;log=[];MV.combo.go(m);run(.05);const cb=log[0];
 rec('an old heavy move (cleave) takes 25%, an old light one (a combo cut, base 12) 19.2 on Easy',mc&&mc.pc===.25&&cb&&near(cb.d,19.2),{mc,cb});

 /* ===== drawing ===== */
 for(const s of [4,8,12,15,18,21]){m=miniIsle(s,0);const ids=MB[m.t].mv.map(x=>x[0]);m.ph=MB[m.t].ph;for(const id of ids){m.x=650;force(m,id);for(let i=0;i<150;i++){P.hp=P.mh;step(DT);if(m.s==='idle')m.tm=99;if(i%10===0)draw()}}}
 rec('every mini boss move draws without errors',!(window.__errs||[]).length,window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

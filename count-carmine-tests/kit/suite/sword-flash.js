/* the sword's held G shows off (the owner, 2026-12-25: "can you still improve on held G for sword", "the animation", "i want it to be flashy"): phantoms of the knight dash through the enemies in the mist,
   streaks of steel turn round him, and the move ends in one great cross cut, a fifth of a second after it: the last of its thirteen cuts, so the whole does what it did before. Without an enemy nothing of
   it is seen. The hero is free the moment the move ends */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;const DT=1/60,NEW=typeof THP!=='undefined',keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};rec('the build has the phantoms and the great cut',NEW);
 const isle=()=>{setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];chests=[];zones=[];eshots=[]};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[1]=1;SAVE.wl=[0,1];SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;isle();PL=[];P.w=0;P.bo={};stats();P.crit=0;P.mh=P.hp=5000;P.x=800;P.y=G;P.on=true;P.vy=0;P.f=1;P.cds=P.cds.map(()=>0);P.hurt=0;P.gh=0;heldTip=1;goalStep=()=>{};keys()};
 const foe=(d,t)=>{const o=mk(t||'zombie',P.x+d,G,{});o.hp=o.mh=1e5;o.rev=1;o.guard=0;o.s='idle';o.tm=99;o.fx0=d;enemies.push(o);return o};
 const still=()=>{for(const o of enemies){o.s='idle';o.tm=99;o.vx=0;if(o.fx0!==undefined)o.x=P.x+o.fx0}};
 let ts=1e6;const go=(sec,fn)=>{for(let t=0;t<sec-1e-9;t+=DT){P.hp=P.mh;hst=0;still();ts+=1000/60;frame(ts);if(fn&&fn(t)===false)return}};
 const hold=()=>{D.g=.15;K.g=1;go(1,()=>P.hk?false:undefined)};
 const snd=[],sf=sfx;sfx=function(n){snd.push(n);return sf.apply(this,arguments)};
 const inkOf=fn=>{const [c,x]=mkCv(W,H);onto(x,()=>{g.save();g.translate(-cam,-camY);fn();g.restore()});const d=x.getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>60)n++;return n};
 /* 1. the whole move with three enemies */
 {fresh();const F=[70,-60,95].map(d=>foe(d)),far=foe(-300);hold();const h0=F.map(o=>o.hp),f0=far.hp,times=[[],[],[]],last=h0.slice();let t=0,end=-1,ph=0,mx=0,bad=0,hs=0;
  go(3.6,()=>{t+=DT;if(end<0&&!P.sk0)end=t;F.forEach((o,i)=>{if(o.hp<last[i]-1e-6){times[i].push([+t.toFixed(3),+((last[i]-o.hp)/P.mul).toFixed(2)]);last[i]=o.hp}});if(NEW){for(const q of THP)if(!F.includes(q.o))bad++;ph=Math.max(ph,THP.length);if(t<2.5)hs=Math.max(hs,THS.h);mx=Math.max(mx,THF.on?1:0)}});
  const n=times.map(a=>a.length),sum=F.map((o,i)=>+((h0[i]-o.hp)/P.mul).toFixed(1)),lst=times.map(a=>a[a.length-1]),gap=lst.map(a=>+(a[0]-end).toFixed(3));out.data.whole={n,sum,end:+end.toFixed(2),gap,ph,hs:+hs.toFixed(2)};
  rec('held to the end it still cuts thirteen times, 9 each: 117 for everyone in the mist as before, nothing for the one outside',n.every(v=>v===13)&&sum.every(v=>Math.abs(v-117)<.6)&&far.hp===f0,out.data.whole);
  rec('the last cut is the great one: about 0.2 s after the move itself has ended',gap.every(v=>v>.15&&v<.27)&&mx===1,{gap,mx});
  rec('while it goes on, one to eight phantoms are about, and each of them goes for an enemy in the mist',ph>=1&&ph<=8&&!bad,{ph,bad});
  rec('the streaks of steel round him grow to their full size',hs>.85,hs);
  rec('the end has a sound of its own, once',snd.filter(q=>q==='skill_whirl_end').length===1,snd.filter(q=>/whirl/.test(q)).length)}
 if(NEW){
 /* 2. nobody there: no phantom, no streaks, no great cut */
 {snd.length=0;fresh();hold();let ph=0,hs=0,on=0;go(3.6,()=>{ph=Math.max(ph,THP.length);hs=Math.max(hs,THS.h);on=Math.max(on,THF.on)});rec('without an enemy: only the mist',ph===0&&hs<.05&&on===0&&!snd.includes('skill_whirl_end'),{ph,hs,on})}
 /* 3. let go early: with somebody touched just before it still ends in the great cut; after a moment alone it does not */
 {fresh();const o=foe(60);hold();go(1.2);keys();let hit=0,h=o.hp;go(.4,()=>{if(o.hp<h-1e-6){hit++;h=o.hp}});rec('let go after a good second: the great cut comes, once',hit===1,hit);
  fresh();const b=foe(60);hold();go(1);b.fx0=400;go(1);keys();let q=0;h=b.hp;go(.5,()=>{if(b.hp<h-1e-6)q++});rec('the last one touched has long been gone: no great cut',q===0,q)}
 /* 4. the hero is free at once */
 {fresh();foe(60);hold();go(1.2);keys();go(.05);D.e=.15;go(.05);rec('an attack begun right after it starts at once',P.act==='L',P.act)}
 /* 5. seen: the cross is large, and everything is gone a second later; the same moment twice gives the same picture */
 {fresh();foe(60);foe(-70);hold();go(1.5);keys();go(.31);const a=inkOf(()=>thfDraw(1)),b=inkOf(()=>thfDraw(1));go(.9);const c=inkOf(()=>{thfDraw(0);thfDraw(1);thpDraw();thsDraw(0);thsDraw(1)});out.data.ink=[a,b,c];rec('the great cross is seen (more than 3,000 dots), twice the same, and gone within a second',a>3000&&a===b&&c<30,out.data.ink)}
 /* 6. no dice in its painters */
 rec('its painters throw no dice',[thpArt,thpDraw,thsDraw,thfDraw,thfBlade,thfPose].every(f=>!/\brnd\(|Math\.random/.test(f.toString())));
 /* 7. an island left behind takes it along */
 {fresh();foe(60);hold();go(1.2);keys();go(.06);isle();const o=foe(60),h=o.hp;go(.5);rec('a new island in the middle of it: nobody there is cut',o.hp===h&&!THF.on,[h-o.hp,THF.on])}}
 sfx=sf;rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

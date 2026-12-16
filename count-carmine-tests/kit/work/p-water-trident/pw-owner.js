/* the owner's sentences about the trident and the water, one check (or a few) each, on real islands (no stubs of wetP) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const sec=(n,f)=>{try{f()}catch(e){rec(n+' threw',false,String(e&&e.stack||e))}};
window.__noCamp=1;const DT=1/120;
const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,o)=>Object.assign({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},o||{});
const flood={th:'lagoon',name:'Sunken Lagoon',haz:'flood'};
const give=w=>{SAVE.wf[6]=1;SAVE.wf[1]=1;SAVE.wl=[w===undefined?6:w,0];P.w=w===undefined?6:w;stats();P.crit=0;P.hp=P.mh;P.st=P.ms};
const stage=(s,o,w,d)=>{fresh(d);keys();setupStage(s,def(s,o));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=400;P.y=G;P.on=true;P.vy=0;give(w);enemies=[mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];step(DT)};   /* a far dummy keeps the island from clearing */
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,Object.assign({tm:99,hp:9999,mh:9999},ex||{}));enemies.push(e);return e};
const run=(s,each)=>{let t=0;while(t<s){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const calm=()=>{for(const o of enemies){if(o.s!=='stagger')o.s='idle';o.tm=99;o.cd=9}};
const runC=(s,each)=>run(s,t=>{calm();return each&&each(t)});
const tapK=k=>{press(k);step(DT);rel(k)};
const near=(a,b,e)=>Math.abs(a-b)<=e;
/* the first light or heavy blow on a zombie 60 in front; returns the damage */
const blow=(k,setup,w)=>{const z=foe('zombie',P.x+60);P.f=1;if(setup)setup(z);const h=z.hp;tapK(k);runC(k==='e'?.6:1,()=>!P.act);return h-z.hp};

sec('S1',()=>{/* "The new trident will have slightly more damage than a spear" */
 stage(5,{},1);const sL=blow('e');stage(5,{},1);const sH=blow('r');
 stage(5,{},6);const tL=blow('e');stage(5,{},6);const tH=blow('r');
 out.data.S1={sL,tL,sH,tH};
 rec('S1 the trident\'s first light blow hits a little harder than the spear\'s (1x to 1.25x)',tL>sL&&tL/sL<=1.25,{sL,tL});
 rec('S1 its first heavy blow too',tH>sH&&tH/sH<=1.25,{sH,tH});
});
sec('S2',()=>{/* "The g skill will be an aoe shield that does damage on contact" */
 stage(5);const a=foe('zombie',P.x+40),b=foe('zombie',P.x-40),c=foe('zombie',P.x+200);const ha=a.hp,hb=b.hp,hc=c.hp;
 tapK('g');runC(.8);
 rec('S2 G raises a bubble all round: foes touching it in front and behind are hurt',a.hp<ha&&b.hp<hb,{da:ha-a.hp,db:hb-b.hp});
 rec('S2 a foe that does not touch it is not',c.hp===hc,{dc:hc-c.hp});
});
sec('S3',()=>{/* "Without holding it it lasts for 2 seconds and blocks heavy attacks" */
 stage(5);tapK('g');let up=0;run(3,()=>{if(P.trA>0)up+=DT});
 rec('S3 a tap of G: the bubble lasts 2 s',near(up,2,.03),{up});
 /* a mini boss's heavy, unparriable blow while the bubble is up (after the cast's own short untouchable moment) */
 stage(5);const hp=P.hp;tapK('g');run(.5);
 rec('S3 the cast\'s own untouchable moment is over after 0.5 s and the bubble is still up',!(P.hurt>0)&&P.trA>1.3,{hurt:P.hurt,a:P.trA});
 const o=foe('knight',P.x+30,{f:-1});const r=foeHit(o,60,40,200,{unb:1,pc:.5});
 rec('S3 a red (unparriable) heavy blow with a share-of-health floor is blocked: no damage, no stun',r===3&&P.hp===hp&&!(P.stun>0)&&!(P.hurt>0),{r,hp:P.hp,hp0:hp,st:P.stun});
 hurtP(80,.4);rec('S3 a zone or shot (hurtP) is blocked too',P.hp===hp,{hp:P.hp});
 /* a real mini boss fighting a hero who keeps tapping G as soon as it is ready again: it never gets through while the bubble is up */
 for(const t of ['golem','warlord','champion']){fresh(2);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;give();const mb=enemies.find(e=>e.mini);P.x=clamp(mb.x-80,40,WW-40);
  let lost=0,tUp=0;run(12,()=>{if(P.trA>0&&!(P.hurt>0)){const h=P.hp;tUp+=DT;step(DT);if(P.hp<h-1e-9)lost+=h-P.hp;return mode!=='play'}if(!(P.cds[6]>0)&&!P.sk0)tapK('g');return mode!=='play'});
  rec('S3 '+t+' (hard): no damage gets through while the bubble is up',lost===0,{lost,tUp})}
 /* a parry still works while the bubble is up */
 stage(5);tapK('g');run(.5);const kn=foe('knight',P.x+30,{f:-1});press('s');P.blk=1;P.bt=0;const r2=foeHit(kn,20,10,200,{});rel('s');
 rec('S3 a parry still works inside the bubble',r2===2,{r2});
});
sec('S4',()=>{/* "If held it pushes the shield bubble and pushes it out like a giant wave on all sides doing heavy damage" */
 stage(5);const l=foe('zombie',P.x-150),r=foe('zombie',P.x+150),u=foe('bat',P.x+30,{y:G-170});const h=[l.hp,r.hp,u.hp],x0=[l.x,r.x];
 press('g');let sw=0;run(1.3,()=>{calm();sw=Math.max(sw,P.trSw||0)});rel('g');runC(.4);
 const d=[h[0]-l.hp,h[1]-r.hp,h[2]-u.hp];out.data.S4=d;
 rec('S4 held G: the bubble swells first',sw>.8,{sw});
 rec('S4 then bursts on both sides and upwards',d.every(v=>v>0),{d});
 rec('S4 heavy damage: more than twice the trident\'s heavy blow at full swell',d[1]>=2*WP[6].H.d*P.mul,{d,H:WP[6].H.d});
 rec('S4 it pushes foes out',l.x<x0[0]-30&&r.x>x0[1]+30,{dl:l.x-x0[0],dr:r.x-x0[1]});
});
sec('S5',()=>{/* "The knife skill will be replaced with a trident throw that pierces enemies in the chest and upon return it does damage" */
 stage(5);P.x=200;P.f=1;const l=[foe('zombie',300),foe('knight',380,{guard:1}),foe('zombie',460)].filter(Boolean),h=l.map(o=>o.hp);
 tapK('q');rec('S5 Q throws the trident, not a knife',(P.trW>0||P.trO)&&!knives.length,{});
 let outD=null,y=[];runC(2.5,()=>{if(P.trO&&!P.trO.ret)y.push(P.trO.y);if(P.trO&&P.trO.ret&&!outD)outD=l.map((o,i)=>h[i]-o.hp);return !P.trO&&outD});
 const fin=l.map((o,i)=>h[i]-o.hp);
 rec('S5 it pierces every foe on its line',outD&&outD.every(v=>v>0),{outD});
 const ys=y.length?y.reduce((a,b)=>a+b)/y.length:0,ch=l.map(o=>cy(o));out.data.S5={ys,ch,feet:P.y};
 rec('S5 at the foes\' body height (within 12 of their middle)',ch.every(c=>Math.abs(c-ys)<12),{ys,feet:P.y,ch});
 rec('S5 and hurts them again as it comes back',fin.every((v,i)=>v>outD[i]),{fin,outD});
 rec('S5 back in hand',!P.trO&&!trGone(),{});
 rec('S5 the knight\'s raised guard does not stop it, and its guard stays up',outD&&outD[1]>0&&l[1].guard===1,{d:outD&&outD[1],g:l[1].guard});
 /* a mini boss keeps its own rule: the champion's raised guard still stops the thrown trident */
 fresh(0);keys();{const s=+Object.keys(MINI).find(k=>MINI[k]==='champion');setupStage(s);cut=null;give();const mb=enemies.find(e=>e.mini);PL=[];
  P.x=clamp(mb.x-200,40,WW-40);P.f=1;mb.guard=1;mb.s='idle';mb.tm=99;const h=mb.hp;tapK('q');run(1.5,()=>{mb.s='idle';mb.tm=99;mb.cd=9;mb.guard=mb.guard||0;return !P.trO&&!(P.trW>0)});
  rec('S5 the champion\'s raised guard still stops it (mini bosses keep their rules)',mb.hp===h&&mb.guard===1,{d:h-mb.hp,g:mb.guard})}
});
sec('S6',()=>{/* "Trident is 25% stronger in water or in heavy weather" */
 stage(5,{},6);const dry=blow('e');
 stage(5,flood,6);const sea=blow('e');rec('S6 on the sea floor of a flooded island: 25% more',near(sea/dry,1.25,.01),{dry,sea});
 stage(5,flood,6);let fl=0;run(2,()=>{K.w=1;if(wtIn(P)&&!wetP())fl=1});K.w=0;const inw=wtIn(P),head=wetP();
 const fz=foe('zombie',P.x+55,{y:P.y});const surf=blow('e',z=>{z.y=G});out.data.S6={dry,sea,surf,inw,head,py:P.y};
 rec('S6 swimming at the surface with the head out (still in the water): 25% more too',inw&&!head&&near(surf/dry,1.25,.01),{dry,surf,inw,head});
 stage(5,{th:'storm'},6);const rain=th.amb==='rain'?blow('e'):NaN;rec('S6 in the rain: 25% more',near(rain/dry,1.25,.01),{rain,amb:th.amb});
 stage(5,{haz:'lightning'},6);const lt=blow('e');rec('S6 in a thunderstorm: 25% more',near(lt/dry,1.25,.01),{lt});
 stage(5,{haz:'wind'},6);const wd=blow('e');rec('S6 in a gale: 25% more',near(wd/dry,1.25,.01),{wd});
 stage(5,flood,1);const sp=blow('e');stage(5,{},1);const sd=blow('e');rec('S6 the spear gets nothing in the water',near(sp,sd,1e-6),{sp,sd});
});
sec('S8',()=>{/* "an aerial smash launches a tide on the side you're facing, knocking back enemies" */
 for(const f of [1,-1]){stage(5);P.f=f;const a=foe('zombie',P.x+f*250),b=foe('zombie',P.x-f*250);const ha=a.hp,hb=b.hp,xa=a.x;P.y=G-130;P.on=false;P.vy=0;tapK('r');runC(1.4);
  rec('S8 facing '+(f>0?'right':'left')+': the tide hurts the foe on that side and knocks it back, not the one behind',a.hp<ha&&(a.x-xa)*f>30&&b.hp===hb,{da:ha-a.hp,dx:a.x-xa,db:hb-b.hp})}
 /* under water too: the smash from mid water lands and sends its tide */
 stage(5,flood);P.f=1;const w=foe('zombie',P.x+220);const hw=w.hp;P.y=G-60;P.on=false;P.vy=0;tapK('r');let land=0;runC(2,()=>{if(P.on&&!land)land=1});
 rec('S8 under water the Air Smash lands and its tide hurts',land&&w.hp<hw&&!P.act,{land,d:hw-w.hp,act:P.act});
});
sec('S9',()=>{/* "Enhancing it will make it glow gold" */
 fresh();give();const au=[];const ob=window.bladeAura;window.bladeAura=function(x0,x1,hw,col,k){au.push(col);return ob.apply(this,arguments)};
 const res=[];for(let st=0;st<=5;st++){au.length=0;weapon2(100,100,0,6,0,2,st);res.push(au.length?au[0]:'none')}window.bladeAura=ob;
 rec('S9 no glow when not enhanced, gold at every stage after',res[0]==='none'&&res.slice(1).every(c=>c==='#ffd24a'),{res});
});
sec('S10',()=>{/* "wearing armor in water will slow you down by 15%" */
 const walk=(fl,ar)=>{stage(5,fl?flood:{});if(ar){SAVE.ar.chest=1;SAVE.aw=['chest'];stats()}P.x=300;const x0=P.x;press('d');run(1);rel('d');return P.x-x0};
 const w0=walk(1,0),w1=walk(1,1),l0=walk(0,0),l1=walk(0,1);out.data.S10={w0,w1,l0,l1};
 rec('S10 in the water, armor makes the hero 15% slower than its own slowdown on land',near((w1/w0)/(l1/l0),.85,.02),{r:(w1/w0)/(l1/l0)});
});
sec('S11',()=>{/* flooded islands: 12 s of air, then 8% of max health a second */
 stage(5,flood);const hp=P.hp;let first=-1,t=0;run(16,()=>{t+=DT;if(first<0&&P.hp<hp)first=t;P.x=500});
 rec('S11 the first drowning hit comes after 12 s of air and 1 s without',near(first,13,.05),{first});
 rec('S11 about 8% of max health a second',near(hp-P.hp,P.mh*.08*Math.floor(16-12),P.mh*.081),{lost:hp-P.hp,mh:P.mh});
});
finish()})();

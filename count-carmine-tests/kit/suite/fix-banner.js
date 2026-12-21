(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* ---- the banner queue. Tests keep the old rule unless they ask for the queue ---- */
 stage(5,'clear');cleared=true;say('First line',2);say('Second line',2);
 rec('in a test (noScene) the newest banner still wins at once, as before',msg.t==='Second line',{t:msg.t});
 window.__qfQ=1;
 /* tick = what frame() does while the game runs: step, then the banner clock */
 const tick=(s,each)=>{let t=0;while(t<s-1e-9){if(each)each(t);step(DT);qfBanT(DT);t+=DT}};
 const clr=()=>{qfBanClr();hint={}};
 const A='The chest holds skill points',Bx='Tip: keep G held and the skill carries on, for a much longer recharge';
 clr();say(A,4);say(Bx,3.6);
 rec('a second ordinary banner waits while the first has not been up long enough',msg.t===A&&qfQ.length===1,{t:msg.t,n:qfQ.length});
 const needA=Math.min(4,1.2+.045*A.length);out.data.needA=needA;
 tick(needA-.1);rec('just before the reading time (1.2 s + 0.045 s per character) the first is still up',msg.t===A,{t:msg.t,l:msg.l});
 tick(.2);rec('just after it the second one is shown, with its whole time',msg.t===sgTx(Bx)&&Math.abs(msg.l-3.6)<.15&&!qfQ.length,{t:msg.t,l:msg.l});
 /* a long banner cannot be asked to stay longer than its own time */
 const L99='Blood Shield: break it with a heavy attack or a skill. His attacks now hit harder and reach further';
 clr();say(A,2.4);tick(.5);say(L99,4.2);
 rec('a new phase of the boss is shown at once (kind 2) and the line it pushed aside waits',msg.t===L99&&qfQ.length===1&&qfQ[0].t===A,{t:msg.t,q:qfQ.map(o=>o.t)});
 /* the scout's case: the 99 character phase line, then an attack hint 2.63 s later */
 clr();say(L99,4.2);tick(2.63);hintOnce('floor','The whole floor is about to erupt! Be in the air when it does');
 rec('a warning jumps the queue: it is on screen at once',msg.t.indexOf('The whole floor')===0,{t:msg.t});
 rec('the banner it pushed aside is kept, shortened to the rest of its reading time',qfQ.length===1&&qfQ[0].t===L99&&Math.abs(qfQ[0].s-(4.2-2.63))<.05,{q:qfQ.map(o=>[o.t.slice(0,20),o.s])});
 tick(2.7);rec('and it comes back when the warning is over',msg.t===L99&&msg.l>1,{t:msg.t,l:msg.l});
 tick(2);rec('then the banner ends by itself',msg.l<=0&&!qfQ.length,{l:msg.l});
 /* warning after warning */
 clr();hintOnce('ray','A ray is aiming at you! Step off the line when it turns red');tick(1.4);hintOnce('well','A well drags you in! Walk out of it, or jump when it caves in');
 rec('a second warning 1.4 s after the first does not replace it yet (it did before)',msg.t.indexOf('A ray')===0&&qfQ.length===1,{t:msg.t});
 tick(.7);rec('it does after 2 s',msg.t.indexOf('A well')===0,{t:msg.t});
 qfBanClr();hintOnce('ray','x');rec('a hint is shown once per island',msg.t==='',{t:msg.t});
 /* a warning that waited too long is dropped and may come again */
 clr();hintOnce('a1','First warning, long enough to be read slowly by anybody');hintOnce('a2','Second warning');hintOnce('a3','Third warning');hintOnce('a4','Fourth warning');
 rec('four warnings at once: one on screen, three waiting',msg.t.indexOf('First')===0&&qfQ.length===3,{n:qfQ.length});
 tick(4.3);rec('one that waited 4 s is given up, and its hint may be shown another time',msg.t==='Third warning'&&!qfQ.length&&!hint.a4&&hint.a3===1,{t:msg.t,n:qfQ.length,a4:hint.a4});
 /* the mini boss line (suite test bug-minis-1), with a fresh warning on screen at the kill */
 clr();say('Second Wind!',1.8);tick(.2);say('Stone Golem is defeated! A chest drops',3.2);const s1=msg.t;say('Stone Golem is defeated! A chest drops. Walk to the right edge',3.6);
 rec('"is defeated" is shown at once over a warning, and the longer line of the same frame replaces it in place',s1==='Stone Golem is defeated! A chest drops'&&msg.t==='Stone Golem is defeated! A chest drops. Walk to the right edge'&&!qfQ.length,{s1,t:msg.t,n:qfQ.length});
 clr();say(A,2.4);say(Bx,3.6);say('Island cleared and healed. Walk to the right edge',3.6);
 rec('the end of a fight is shown at once and nothing older comes back after it',msg.t.indexOf('Island cleared')===0&&!qfQ.length,{t:msg.t,n:qfQ.length});
 clr();say(A,2.4);tick(.3);say('Sound off',1.2);rec('the answer to a key press (Sound off) does not wait',msg.t==='Sound off'&&qfQ.length===1,{t:msg.t});
 /* lines that are only true for a moment do not come back */
 clr();say('Sound off',1.2);tick(.3);say('Sound on',1.2);let back=0;tick(3,()=>{if(msg.l>0&&msg.t==='Sound off')back=1});
 rec('Sound off, then Sound on 0.3 s later: "Sound off" never comes back',!back&&!qfQ.length,{back});
 clr();say('Sound off',1.2);tick(.2);say('Sound on',1.2);tick(.2);say('Sound off',1.2);
 rec('a third press shows "Sound off" again at once',msg.t==='Sound off'&&!qfQ.length,{t:msg.t,q:qfQ.map(o=>o.t)});
 clr();FG={};say('Heat the steel first: pump the bellows! Tap Space as fast as you can',5);FG=null;tick(1);say('You put your tools down. Nothing was used up',2.6);back=0;tick(6,()=>{if(msg.l>0&&msg.t.indexOf('Heat the steel')===0)back=1});
 rec('forge started and put down 1 s later: the forge prompt does not come back',!back&&!qfQ.length,{back});
 clr();hintOnce('h9','A ray is aiming at you! Step off the line when it turns red');tick(.3);say('Enraged!',2.4);back=0;tick(5,()=>{if(msg.l>0&&msg.t.indexOf('A ray')===0)back=1});
 rec('a warning pushed aside by a new phase does not come back late, but may be shown another time',!back&&msg.l<=0&&!hint.h9,{back,h9:hint.h9});
 clr();say(A,2.4);say(A,2.4);rec('the same line twice is one banner',msg.t===A&&!qfQ.length,{});
 clr();say(A,2.4);for(let i=0;i<9;i++)say('Line number '+i,2);rec('at most 4 banners wait',qfQ.length===4,{n:qfQ.length});
 /* during a scene the queue stands still (scEnd gives the banner its time back) */
 clr();say(A,2.4);say(Bx,3.6);SCN={};let k=0;while(k++<400)qfBanT(DT);const inSc=msg.t;SCN=null;
 rec('while a scene plays the waiting banner does not take over',inSc===A&&qfQ.length===1,{inSc});
 /* ---- a run that starts has no old banner; the Defeated screen draws none ---- */
 clr();say(A,4);say(Bx,3.6);startPlay();cut=null;
 rec('starting a run clears the banner and what waited',!(msg.l>0)&&msg.t===''&&!qfQ.length,{t:msg.t,l:msg.l});
 stage(5,'clear');window.__qfQ=1;say(A,4);draw();const on1=hudOn[4];mode='lose';hudT=-1;draw();const on2=hudOn[4];mode='play';
 rec('the banner is drawn in play and not on the Defeated screen',on1===true&&on2===false,{on1,on2});
 /* ---- long banners wrap onto two lines at 17 px ---- */
 const lay=t=>{clr();say(t,4);let r;onto(hudC[4][1],()=>{r=qfBanLay()});return r};
 const l1=lay(A),l2=lay(L99),l3=lay('Red Chequer! Stand under the bursts in the air and jump the ones on the floor. Then they swap');
 out.data.lay=[l1,l2,l3];
 rec('a short banner is one line at 17 px',l1.a.length===1&&l1.fs===17,l1);
 rec('a 99 character banner is two lines at 17 px, each inside the 700 px box',l2.a.length===2&&l2.fs===17&&l2.w<=700&&l2.a.join(' ')===L99,l2);
 rec('it breaks after a full stop when that fits',/\.$/.test(l2.a[0]),l2);
 rec('another long one too',l3.a.length===2&&l3.fs===17&&l3.w<=700,l3);
 rec('the banner strip of the HUD is tall enough for two lines',HUDP[4][1]+HUDP[4][3]>=152+54+1,HUDP[4]);
 const again=lay(A);const same=msg.qfL;onto(hudC[4][1],()=>{qfBanLay()});rec('the lines are measured once per banner',msg.qfL===same,{});
 /* ---- floating texts ---- */
 const LONG='Needs the Throwing Shield with sword, spear, trident or bare fists';
 stage(5,'clear');P.x=30;cam=0;pops=[{x:30,y:P.y-66,t:LONG,l:1.2,c:'#8fdcff'}];draw();
 let p=pops[0];rec('a long floating text at the left edge is moved wholly inside the screen',p.x-p.qfW>=cam+5&&p.x+p.qfW<=cam+W-5&&p.qfW>100,{x:p.x,hw:p.qfW,cam});
 cam=WW-W;pops=[{x:WW-10,y:P.y-66,t:LONG,l:1.2,c:'#8fdcff'}];draw();p=pops[0];
 rec('and at the right edge',p.x+p.qfW<=cam+W-5&&p.x-p.qfW>=cam+5,{x:p.x,hw:p.qfW,cam});
 cam=0;pops=[{x:400,y:300,t:'Dagger stolen!',l:1.1,c:'#fff'},{x:402,y:300,t:'Guard broken!',l:1,c:'#fff'},{x:400,y:300,t:'Touched',l:.7,c:'#fff'},{x:401,y:300,t:'12',l:.8,c:'#fff'}];draw();
 const ys=pops.map(q=>q.y-clamp(1-q.l/(q.big?1:.8),0,1)*34);out.data.ys=ys;
 rec('three texts alive in the same place are stacked 16 px apart',Math.abs(ys[1]-ys[0])>=15.9&&Math.abs(ys[2]-ys[1])>=15.9&&Math.abs(ys[2]-ys[0])>=15.9,ys);
 rec('a damage number is left where it was',pops[3].y===300&&pops[3].x===401,pops[3]);
 const y1=pops[1].y;draw();rec('a stacked text does not move further on the next frame',pops[1].y===y1,{y1,y:pops[1].y});
 camY=0;pops=[{x:400,y:20,t:'Blocked',l:.7,c:'#fff'}];draw();rec('a text above the top edge is brought down into the screen',pops[0].y-34>=camY+29,pops[0]);
 pops=[{x:400,y:300,t:'12',l:.8,c:'#fff'},{x:400,y:300,t:'14',l:.8,c:'#fff'},{x:400,y:300,t:'Pinned!',l:.8,c:'#fff'}];draw();rec('numbers do not push a text away either',pops[2].y===300,pops[2]);
 /* ---- fonts ---- */
 T=10;const h0=kbHeals,g0=qfFG;clr();say(A,4);onto(hudC[4][1],()=>{qfBanLay()});const q0=msg.qfL;qfFont();
 onto(hudC[4][1],()=>{qfBanLay()});
 rec('when the web fonts have loaded every cached picture is painted again (kbHeal) and my text sizes are measured again',kbHeals===h0+1&&dirty===true&&qfFG===g0+1&&msg.qfL!==q0,{h0,h:kbHeals,dirty});
 rec('nothing in this page called for that repaint by itself',h0===0,{h0});
 /* ---- sound: an unknown name is silent and harmless ---- */
 /* until 2026-12-22 qf_safe was such a name (this check wanted it without a recipe); it has its sound now, so the unknown name is qf_nothing_here */
 let thrown='';let pl=null;try{sfx('qf_safe',{x:100});sfx('qf_nothing_here',{x:100});pl=[snPlay('qf_nothing_here',{x:100},false),snPlay('qf_nothing_here',{x:100},true),snPlay('qf_nothing_here',undefined,true)]}catch(e){thrown=String(e)}
 rec('sfx with a name that has no sound does not throw and plays nothing (snPlay says false), and the safe arrival has its sound',!thrown&&pl&&pl.every(x=>x===false)&&!SFX.qf_nothing_here&&!!SFX.qf_safe&&Array.isArray(SFX.qf_safe.L),{thrown,pl});
 window.__qfQ=0;
}catch(e){rec('threw',false,String(e&&e.stack||e).slice(0,600))}
finish()})();

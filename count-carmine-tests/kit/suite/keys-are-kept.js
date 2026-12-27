/* No control delay (block ky; the owner, 2026-12-27: "fix control delay"). A press of a key is never lost while the hero is busy, a dodge and the guard answer
   at once, and nobody strikes faster by breaking off a blow. The build before (2.4.0) lost a third of the heavy blows, half of the skills and throws and every
   change of the weapon that was asked for in the middle of a swing */
(function(){
window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs.concat(scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
const draw0=draw;draw=()=>{};let ts=1e6;const FR=1/120;
const kev=(t,k,o)=>document.body.dispatchEvent(new KeyboardEvent(t,Object.assign({key:k,bubbles:true,cancelable:true},o||{})));
const dn=(k,o)=>kev('keydown',k,o),up=(k,o)=>kev('keyup',k,o);
const fr=(n,each)=>{for(let i=0;i<n;i++){ts+=1000*FR;frame(ts);if(each&&each(i)===true)return i+1}return n};
const clear=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
hurtP=()=>{};
const start=(w,foe,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;SAVE.shs.thr=1;SAVE.she='thr';SAVE.wl=[w==='fists'?4:w,w===0?1:0];SAVE.dsel=1;save();startPlay();cut=null;fade=0;
 setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},o||{}));cut=null;gs.ev=null;enemies=[];chests=[];zones=[];eshots=[];PL=[];P.w=w==='fists'?4:w;stats();P.dg=w==='fists'?0:2;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.st=P.ms;P.hp=P.mh;P.bqN=5;hst=0;clear();lastMode=mode;
 if(foe){const e=mk('zombie',440,G,{tm:1e9});e.hp=e.mh=1e9;enemies.push(e)}fr(2)};
const NM=['Sword','Spear','Axe','Bow','Daggers','Rapier','Trident','Storm','Fists'],W=[0,1,2,3,4,5,6,7,'fists'],nm=w=>w==='fists'?'Fists':NM[w];
/* what each key does, seen from outside */
const seen={r:()=>P.act==='H'||!!P.sk0,c:()=>P.dash>0,f:()=>!!P.blk,w:()=>P.vy<-400,'2':()=>P.w===P.t2,g:()=>!!P.sk0,q:()=>knives.length>P.t3||P.trW>0||P.srW>0};
/* 1. pressed at any moment of a light swing: it is done, and nobody waits longer than the swing lasts */
{const lost=[],late=[];let n=0;
 for(const w of W)for(const k of ['c','f','w','r','g','q','2']){if(w==='fists'&&(k==='g'||k==='q'||k==='2')||w===3&&k==='f'&&0)continue;const a=WP[w==='fists'?4:w].L;
  for(let at=0;at<a.t-.02;at+=a.t/6){start(w,1);if(w===3){P.act='L';P.e=0;P.did=0;P.aid++;P.sv=0;P.gxkA=KYN.n}else{dn('e');fr(1);up('e')}if(!P.act){lost.push(nm(w)+' no swing '+k+at.toFixed(2)+JSON.stringify([D.e,hst,P.stun,P.sk0,P.dash,P.st,P.blk,P.gxkR,!!P.hnCh,mode,P.wsw,P.dg,enemies.length,!!cut,!!SCN,P.on]));break}
   while(P.act&&P.e<at-1e-6)fr(1);P.t2=hudCw()[1];P.t3=knives.length;P.st=P.ms;const rest=Math.max(0,a.t-P.e);dn(k);if(k!=='f')fr(5,()=>seen[k]());const t0=5;if(k!=='f')up(k);let i=0;const hit=seen[k]()?1:0;if(!hit)i=fr(90,()=>seen[k]());n++;
   if(!seen[k]()){lost.push(nm(w)+' '+k+' at '+at.toFixed(2));clear();continue}const wait=(hit?0:i)*FR;if(k==='c'||k==='f'||k==='w'?wait>.03:wait>rest+.12)late.push(nm(w)+' '+k+' at '+at.toFixed(2)+': '+wait.toFixed(2));clear()}}
 rec('no key is lost in the middle of a light blow ('+n+' presses)',!lost.length,lost.slice(0,12));rec('a dodge, a jump and the guard answer at once, everything else as soon as the blow is over',!late.length,late.slice(0,12))}
/* 2. a heavy blow is a decision: it can be left once it has struck, not before (but with Dash Cancel) */
{const bad=[];for(const w of [0,1,2,4,5,6,7,'fists'])for(const k of ['c','f']){const a=WP[w==='fists'?4:w].H;start(w);P.st=P.ms;P.act='';swingStart('H');while(P.e<a.h-.12)fr(1);dn(k);fr(4);if(seen[k]())bad.push(nm(w)+' '+k+' left before the blow');let n=0;while(!seen[k]()&&n++<60)fr(1);if(!seen[k]()||n*FR>.12)bad.push(nm(w)+' '+k+' '+n);clear()}
 rec('a heavy blow falls first, and the dodge or the guard asked for shortly before comes right after it',!bad.length,bad);
 start(2);P.bo={dcan:1};P.act='';swingStart('H');fr(5);dn('c');fr(2);rec('with Dash Cancel a dodge leaves it at any time',P.dash>0,{});clear()}
/* a skill that has struck lets him go as well; one that has not, and one that is held on, does not */
{const bad=[];for(const [w,n] of [[2,'slam'],[3,'rain'],[4,'step'],[5,'blades'],[7,'srbolt']])for(const k of ['c','f','w']){start(w,1);P.y=G;dn('g');fr(1);up('g');if(P.sk0!==n){bad.push(n+' did not begin '+P.sk0);continue}let i=0;while(P.sk0&&!P.did&&i++<120)fr(1);fr(14);if(!P.sk0){bad.push(n+' over');continue}dn(k);fr(3);if(!seen[k]())bad.push(n+' '+k);clear()}
 rec('a skill that has struck lets him dodge, jump or guard at once',!bad.length,bad);start(2,1);dn('g');fr(1);up('g');fr(10);dn('c');fr(2);const early=P.dash>0;clear();rec('before it has struck it goes on',!early&&P.sk0==='slam',{early,s:P.sk0})}
/* 3. a hit-stop holds the clock of the presses, and a dodge, a jump and the guard end it */
{start(0,1);hst=.2;D.r=0;dn('r');up('r');fr(22);const kept=D.r>0;fr(20);rec('a press outlives a hit-stop of a fifth of a second',kept&&(P.act==='H'),{kept,act:P.act});
 const r={};for(const k of ['c','f','w']){start(0,1);hst=.2;dn(k);fr(3);r[k]=seen[k]();clear()}rec('dodge, guard and jump do not wait for the end of a hit-stop',r.c&&r.f&&r.w,r)}
/* 4. nobody strikes faster by breaking off his blows */
{const cnt=(w,ext)=>{start(w);let n=0;const u=swingStart;swingStart=k=>{n++;return u(k)};for(let i=0;i<120*6;i++){P.st=P.ms;P.dcd=0;P.pcd=0;if(i%4===0){dn('e');up('e')}if(ext&&i%7===3)dn(ext);if(ext&&i%7===5)up(ext);fr(1)}swingStart=u;clear();return n},r={},bad=[];
 for(const w of [0,1,2,4,5,6,7]){const a=cnt(w),b=cnt(w,'f'),c=cnt(w,'c');r[nm(w)]=[a,b,c];if(b>a+1||c>a)bad.push(nm(w))}
 out.data.swings=r;rec('guarding or dodging between two blows gives no more blows',!bad.length,r)}
/* 5. the newest wish counts */
{start(0);dn('e');fr(1);up('e');dn('r');up('r');fr(1);dn('c');up('c');let h=0;fr(70,()=>{if(P.act==='H')h=1});rec('heavy, then dodge: the heavy blow is forgotten',!h,{});
 start(0);dn('c');fr(2);up('c');dn('e');up('e');let l=0;fr(40,()=>{if(P.act==='L')l=1});rec('dodge, then attack: the attack follows the dodge',l,{});
 start(0,1);let q=0;for(let i=0;i<60;i++){dn('e');up('e');if(i===20){dn('r');up('r')}fr(2);if(P.act==='H')q=1}rec('who hammers on E and presses R once gets his heavy blow',q,{})}
/* the same with every weapon and every other key. E is hammered as a person does it: down for .03 to .06 s, every .12 to .28 s, never twice the same */
{let sd=5;const R=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff},lost={};let n=0,m=0;
 for(const w of W)for(const k of ['r','g','q','2']){if(w==='fists'&&k!=='r'||w===6&&k==='q')continue;for(let at=0;at<14;at++){start(w,1);P.t2=hudCw()[1];P.t3=knives.length;let ok=0,ne=0,ue=-1;const t0=30+Math.floor(R()*50);
  for(let i=0;i<t0+84&&!ok;i++){P.st=P.ms;if(P.bqN<5)P.bqN=5;if(i===ne){dn('e');ue=i+4+Math.floor(R()*4);ne=i+14+Math.floor(R()*20)}if(i===ue)up('e');if(i===t0)dn(k);if(i===t0+8)up(k);fr(1);if(i>=t0&&seen[k]())ok=1}n++;if(!ok){m++;const c=nm(w)+' '+k;lost[c]=(lost[c]||0)+1}clear()}}
 rec('who hammers on E gets everything else he asks for once, with every weapon ('+n+' presses)',!m,lost)}
/* 6. the keyboard: two keys for one action, Shift, another layout, a Mac's Cmd, keys that are still held */
{start(0);dn('w',{code:'KeyW'});fr(4);const v1=P.vy<-300,j1=P.jc;fr(20);dn(' ',{code:'Space'});fr(2);rec('W held, then Space: the second jump comes',v1&&P.jc>j1,{j1,jc:P.jc});up(' ',{code:'Space'});rec('one of two keys let go: still held',K.w===1,{});up('w',{code:'KeyW'});rec('both let go: over',!K.w,{});
 start(0);const w0=P.w;dn('Shift',{code:'ShiftLeft'});fr(1);dn('!',{code:'Digit1'});dn('@',{code:'Digit2'});up('2',{code:'Digit2'});fr(60);rec('the weapon keys work with Shift held, and let go when Shift is up again',P.w!==w0&&!K['2'],{w:P.w,k:K['2']});clear();
 start(0);dn('у',{code:'KeyE'});fr(2);rec('a keyboard with other letters: the place of the key counts',P.act==='L',{});clear();
 start(0);dn('d',{code:'KeyD'});dn('Meta',{code:'MetaLeft',metaKey:true});up('Meta',{code:'MetaLeft'});rec('after Cmd nothing hangs',!K.d,{});
 dn('d',{code:'KeyD',repeat:true});rec('a key that is still held goes on',K.d===1,{});up('d',{code:'KeyD'});rec('and ends when it is let go',!K.d,{});clear()}
/* 7. behind the guard: a blow comes at once, and the guard is back after it, without a new chance to parry */
{start(0);dn('f');fr(40);const b=P.blk;dn('e');up('e');fr(2);const a=P.act;fr(60);const c=P.blk,t=P.bt;up('f');fr(130);dn('f');fr(2);rec('attack from behind the guard',b&&a==='L'&&c&&t>=9,{b,a,c,t});rec('F pressed anew parries again',P.blk&&P.bt<.1,{bt:P.bt});clear()}
/* 8. a step past the edge */
{const jump=late=>{start(0);PL=[{x:300,y:260,w:120,dead:0,warn:0,x0:300}];P.x=405;P.y=260;P.on=true;P.vy=0;dn('d');let n=0;while(P.on&&n++<60)fr(1);fr(Math.round(late/FR));dn('w');fr(1);const r=[P.vy,P.jc];clear();return r},a=jump(.05),b=jump(.15);
 rec('a jump pressed a moment after the edge is still the jump from the ground',a[0]<-540&&a[1]===1&&b[1]===2,{a,b})}
/* 9. mouse aim: the wood round the picture belongs to the fight */
{start(0);SG.fine=true;sgSet('ctl','mouse');sgMode();const r=cv.getBoundingClientRect(),ev=(t,el,b,x,y)=>el.dispatchEvent(new MouseEvent(t,{button:b,clientX:x,clientY:y,bubbles:true,cancelable:true}));
 ev('mousemove',cv,0,r.left+r.width*.9,r.top+100);fr(2);const f1=P.f;cv.dispatchEvent(new MouseEvent('mouseleave'));ev('mousemove',document.body,0,r.left-20,r.top+100);fr(2);const f2=P.f;ev('mousedown',document.body,0,r.left-20,r.top+100);fr(2);
 rec('outside the picture he goes on looking at the pointer, and a click strikes',f1===1&&f2===-1&&P.act==='L',{f1,f2,act:P.act,aim:SG.aim});ev('mouseup',document.body,0,r.left-20,r.top+100);rec('the button is let go there too',!K.e,{});fr(60);
 const bt=document.querySelector('button');if(bt){ev('mousedown',bt,0,10,10);fr(2);rec('a click on a button is no blow',P.act==='',{act:P.act});ev('mouseup',bt,0,10,10)}SG.fine=undefined;sgSet('ctl','keys');sgMode();clear()}
/* 10. the picture is painted when the screen asks for it; the loop between two pictures only counts */
{start(0);let n=0;draw=()=>{n++};const f0=window.__noFast;window.__noFast=0;const fast=fastOK();ts+=4;frame(ts,0);const a=n;ts+=4;frame(ts,1);const b=n;window.__noFast=f0;draw=()=>{};rec('steps without a picture between two pictures',!fast||a===0&&b===1,{fast,a,b})}
draw=draw0;frame(ts+16);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

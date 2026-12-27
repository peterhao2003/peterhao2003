(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const fresh=d=>{readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const kd=(k,o)=>{const e=new KeyboardEvent('keydown',Object.assign({key:k,bubbles:true,cancelable:true},o||{}));document.body.dispatchEvent(e);return e};
const ku=k=>document.body.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true}));
const md=(el,b,o)=>{const e=new MouseEvent('mousedown',Object.assign({button:b,bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const mu=(el,b,o)=>{const e=new MouseEvent('mouseup',Object.assign({button:b,bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const pd=(el,b,o)=>{const e=new PointerEvent('pointerdown',Object.assign({button:b||0,pointerType:'mouse',bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const slot=(a,i)=>document.querySelector('[data-sgk="'+a+':'+i+'"]');
const bindUI=(a,i,k)=>{slot(a,i).click();return typeof k==='number'?md(document.body,k):kd(k)};

try{
 localStorage.clear();sgLoad();sgApply();SG.fine=true;sgMode();
 /* the pointer, by real mouse events on the canvas: world point -> client point */
 let LX=0,LY=0;const pt=(wx,wy)=>{const r=cv.getBoundingClientRect();LX=r.left+(wx-cam)*r.width/800;LY=r.top+(wy-camY)*r.height/450;cv.dispatchEvent(new MouseEvent('mousemove',{clientX:LX,clientY:LY,bubbles:true}))};
 const md=(el,b)=>{const e=new MouseEvent('mousedown',{button:b,bubbles:true,cancelable:true,clientX:LX,clientY:LY});el.dispatchEvent(e);return e};
 const leave=()=>cv.dispatchEvent(new MouseEvent('mouseleave',{}));
 const st=(w)=>{stage(5,'clear');SAVE.wf[w]=1;P.w=w;P.dg=2;stats();P.hp=P.mh;P.st=P.ms;P.f=1;cam=clamp(P.x-400,0,Math.max(0,WW-800));camY=0;knives=[];SG.sw=-1e9};
 const dummy=(x,y)=>{const z=mk('zombie',x,G,{tm:99});z.hp=z.mh=1e6;z.s='stagger';z.tm=1e9;z.y=y;enemies.push(z);return z};
 const hold=(z,x,y)=>()=>{z.x=x;z.y=y;z.vy=0;z.s='stagger';z.tm=1e9};
 const mode_=v=>{openMenu('sound');const b=document.querySelector('[data-sgw="c0:'+v+'"]');if(b)b.click();closeMenu();keys();return !!b};
 st(0);
 rec('default is Keys; the canvas has a size',SG.aim===false&&sgAim()===false&&cv.getBoundingClientRect().width>0,{w:cv.getBoundingClientRect().width});
 /* keys mode: the pointer changes nothing */
 P.f=1;pt(P.x-200,P.y-30);run(.1);rec('keys mode: the pointer does not turn the hero',P.f===1&&cv.style.cursor!=='none',{});
 const z0=dummy(P.x-60,G);press('e');run(.3);rel('e');rec('keys mode: he still turns to a foe behind him when he attacks',P.f===-1,{f:P.f});enemies=[];run(.6);
 /* the choice in the tab */
 openMenu('sound');const row=document.querySelector('#sg-ctl .r');rec('Control row sits above the key list, with two choices',!!row&&/Aim with/.test(row.textContent)&&[...row.querySelectorAll('button')].map(b=>b.textContent).join()==='Keys,Mouse'&&!!(document.querySelector('#sg-ctl').compareDocumentPosition($('sg-keys'))&4),{});
 document.querySelector('[data-sgw="c0:1"]').click();rec('choosing Mouse aim takes effect at once and is stored',SG.aim===true&&sgGet('ctl')==='mouse'&&JSON.parse(localStorage.getItem('cc_set1')).prefs.ctl==='mouse'&&document.querySelector('[data-sgw="c0:1"]').className==='on',{});
 rec('not in play while the camp is open',sgAim()===false,{});closeMenu();keys();rec('sgAim() in a fight',sgAim()===true,{});
 /* facing */
 P.f=1;pt(P.x-200,P.y-30);run(.05);const fL=P.f;pt(P.x+200,P.y-100);run(.05);const fR=P.f;rec('pointer on the left / right turns the hero',fL===-1&&fR===1,{fL,fR});
 const a=sgAimAt();rec('sgAimAt gives the pointer in the world',Math.abs(a.x-(P.x+200))<1.5&&Math.abs(a.y-(P.y-100))<1.5,a);
 pt(P.x-8,P.y-30);run(.05);rec('dead zone: no turn within 14 px',P.f===1,{});
 const x0=P.x;pt(P.x+200,P.y-30);press('a');run(.4);rel('a');rec('walking backwards: moves left, faces right',P.x<x0-40&&P.f===1,{x0,x:P.x,f:P.f});
 pt(P.x-5,P.y-30);press('a');run(.1);rel('a');rec('inside the dead zone a walk key does not turn him',P.f===1,{});
 /* dash */
 P.x=400;P.dcd=0;P.st=P.ms;pt(P.x+200,P.y-30);run(.05);let x1=P.x;press('a');press('c');run(.12);rel('c');rel('a');rec('dash with a walk key held goes that way',P.x<x1-40,{x1,x:P.x});run(.8);rec('after the dash he faces the pointer again',P.f===1,{});
 P.dcd=0;P.st=P.ms;pt(P.x-200,P.y-30);run(.05);x1=P.x;press('c');run(.12);rel('c');rec('dash with no walk key goes to the pointer\'s side',P.x<x1-40&&P.f===-1,{x1,x:P.x});run(.8);
 /* no auto-face */
 st(0);const zb=dummy(P.x-60,G);pt(P.x+200,P.y-30);run(.05);md(cv,0);run(.3);mu(window,0);rec('attacks go to the pointer\'s side, not to the nearest foe',P.f===1&&zb.hp===zb.mh,{f:P.f});run(.5);
 /* clicks */
 st(0);pt(P.x+200,P.y-30);run(.05);const zc=dummy(P.x+50,G);md(cv,0);run(.08);const actL=P.act;run(.5);mu(window,0);const hpL=zc.hp;rec('left click = light attack',actL==='L'&&hpL<zc.mh,{actL});run(.6);
 const d2=md(cv,2);run(.1);const actH=P.act;run(.2);mu(window,2);run(1);rec('right click = heavy attack',actH==='H'&&zc.hp<hpL&&d2.defaultPrevented,{actH});
 const cm=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2});cv.dispatchEvent(cm);rec('no context menu on the game',cm.defaultPrevented,{});
 sgBind('c',1,'mouse0');SG.sw=-1e9;run(.6);P.dcd=0;const xd=P.x;md(cv,0);run(.08);rec('left click is the light attack whatever the list says',P.act==='L'&&Math.abs(P.x-xd)<5,{act:P.act});mu(window,0);run(.6);
 press('e');run(.08);rec('the attack key keeps working',P.act==='L',{});rel('e');run(.6);press('r');run(.1);rec('the heavy key keeps working',P.act==='H',{});rel('r');run(1.2);
 md(cv,1);rec('the middle button stays free',!K.e&&!K.r,{});mu(window,1);
 /* labels */
 rec('labels name the clicks',sgKey('e')==='Left click'&&sgKey('r')==='Right click'&&sgH('r')===' (RMB)'&&sgTx('No daggers left: press E by the foe')==='No daggers left: press Left click by the foe',{e:sgKey('e')});
 const chipE=[...$('helptx').querySelectorAll('kbd')].map(e=>e.textContent);const vli=$('helptx').querySelector('kbd[data-sga="v"]').closest('li');
 rec('help: E chip says Left click, the lock-on row is hidden',chipE.includes('Left click')&&chipE.includes('Right click')&&getComputedStyle(vli).display==='none'&&document.querySelector('#pad button[data-k="v"]').style.display==='none'&&$('helptx').textContent.includes('25% from a mini boss'),{chipE});
 openMenu('sound');rec('the binding list shows the automatic clicks and marks lock-on as off',/Left click/.test(document.querySelector('[data-sgk="e:0"]').closest('.r').textContent)&&/off with mouse aim/.test(document.querySelector('[data-sgk="v:0"]').closest('.r').textContent),{});closeMenu();keys();
 /* aiming: a target up and to the right */
 const shot=(w,fire,wait,tx,ty,px,py)=>{st(w);if(w===0){SAVE.shs={thr:1};SAVE.she='thr';P.shcd=0}const z=dummy(P.x+tx,G+ty),h=hold(z,P.x+tx,G+ty);h();pt(P.x+px,G+py);run(.05,h);fire();if(w===3){run(.03,h);mu(window,0)}   /* the bow shoots when the button is let go (held, it draws) */
  run(wait,h);keys();mu(window,0);mu(window,2);return z};
 const TX=190,TY=-150;   /* the zombie's feet; its middle is about 28 higher */
 const mid=z=>cy(z)-G;
 let z=shot(3,()=>md(cv,0),.9,TX,TY,TX,TY-28);rec('bow, light: arrows fly to the pointer up right and hit',z.hp<z.mh,{hp:z.hp});
 z=shot(3,()=>md(cv,0),.9,TX,TY,TX,-28);rec('bow: with the pointer level they miss the same target',z.hp===z.mh,{});
 z=shot(3,()=>md(cv,2),1.5,TX,TY,TX,TY-28);rec('bow, heavy: flies to the pointer and hits',z.hp<z.mh,{hp:z.hp});
 z=shot(3,()=>md(cv,0),.9,-TX,TY,-TX,TY-28);rec('bow: up left as well (the hero turns)',z.hp<z.mh&&P.f===-1,{hp:z.hp,f:P.f});
 st(3);pt(P.x+TX,G+TY-28);run(.05);md(cv,0);run(.03);mu(window,0);let ar=null;run(.6,()=>{if(!ar&&knives.length)ar=knives.slice()});mu(window,0);
 {const k=ar&&ar[0],want=Math.atan2(TY-28+35,TX-18),sp=k?Math.hypot(k.vx,k.vy):0;rec('arrow: same speed as before, no lock, angle to the pointer',!!k&&Math.abs(sp-WP[3].L.sp)<1&&!k.lk&&Math.abs((ar.reduce((s,q)=>s+Math.atan2(q.vy,q.vx),0)/ar.length)-want)<.03,{sp,want,n:ar&&ar.length})}
 z=shot(0,()=>press('q'),.8,TX,TY,TX,TY-28);rec('knife: flies to the pointer and hits',z.hp<z.mh,{hp:z.hp});
 z=shot(0,()=>press('q'),.8,TX,TY,TX,-28);rec('knife: pointer level, it misses that target',z.hp===z.mh,{});
 z=shot(4,()=>press('q'),.8,TX,TY,TX,TY-28);rec('thrown dagger: flies to the pointer and sticks',z.stuck>0||z.hp<z.mh,{hp:z.hp,st:z.stuck});
 z=shot(0,()=>press('x'),.6,TX,TY,TX,TY-28);rec('shield: flies to the pointer and hits',z.hp<z.mh,{hp:z.hp});run(1.5);rec('the shield comes back',!P.shOut,{});
 z=shot(0,()=>press('x'),.25,TX,TY,TX,-28);rec('shield: pointer level, it flies level and misses',z.hp===z.mh&&P.shOut&&Math.abs(P.shOut.y-(P.y-28))<3,{});run(2);
 z=shot(6,()=>press('q'),.9,TX,TY,TX,TY-28);rec('trident: flies to the pointer and hits',z.hp<z.mh,{hp:z.hp});run(2);
 /* straight down is allowed too, nothing goes through his back */
 st(3);pt(P.x-6,G-200);P.f=1;run(.05);md(cv,0);run(.03);mu(window,0);ar=null;run(.3,()=>{if(!ar&&knives.length)ar=knives.slice()});mu(window,0);rec('pointer just behind him inside the dead zone: the arrows leave ahead',!!ar&&ar.reduce((s,q)=>s+q.vx,0)>=0&&ar[0].vy<0,{v:ar&&[ar[0].vx,ar[0].vy]});
 /* lock-on */
 st(3);const zl=dummy(P.x+150,G);P.y=G-160;P.on=false;P.vy=0;leave();
 SG.aim=false;run(.02);const lk0=P.lock;SG.aim=true;run(.02);rec('no lock-on: in the air with the bow nothing is locked (it is in keys mode)',lk0===zl&&P.lock===null,{lk0:!!lk0,lk:!!P.lock});
 press('v');run(.02);rel('v');rec('the lock key does nothing',P.lock===null&&!(D.v>0),{});
 st(3);const zs=dummy(P.x+150,G);P.y=G-160;P.on=false;P.vy=0;pt(P.x-150,G-10);run(.02);md(cv,2);run(.6);mu(window,2);rec('Sky Shot goes to the pointer, not to the foe below',zs.hp===zs.mh,{hp:zs.hp});
 /* block and a tap skill go to the pointer's side */
 st(0);pt(P.x+200,P.y-30);run(.05);press('a');press('f');run(.3);rec('block faces the pointer while he walks away from it',P.blk>0&&P.f===1,{blk:P.blk,f:P.f});
 {eshots=[];const zz=dummy(P.x+60,G);const h0=P.hp;rel('f');run(.2);rel('a');}
 st(1);const zL=dummy(P.x-90,G),zR=dummy(P.x+90,G);pt(P.x+200,P.y-30);run(.05);P.cds[1]=0;press('g');run(.05);rel('g');run(.8);rec('the spear skill (Lunge) goes to the pointer\'s side',zR.hp<zR.mh&&zL.hp===zL.mh,{l:zL.hp,r:zR.hp});run(1);
 /* the journey / arrival walk-in ignore the pointer */
 {const c0=cut;cut={kind:'arrive',t:0};const a1=sgAim();cut={kind:'journey',t:0};const a2=sgAim()||jnOn()!==true;cut=c0;rec('journeys and the arrival walk-in ignore the pointer',a1===false&&a2===false,{a1,a2})}
 /* the switch in the middle of a fight, through the real tab button */
 st(0);mode_(0);const zf=foe('zombie',P.x+300);pt(P.x-200,P.y-30);P.f=1;run(.05);const fk=P.f;openMenu();$('tb-sound').click();const cb=document.querySelector('[data-sgw="c0:1"]');cb&&cb.click();closeMenu();keys();pt(P.x-200,P.y-30);run(.05);
 rec('switching in the middle of a fight (foe alive, Settings reachable) works at once',fk===1&&!!cb&&SG.aim===true&&P.f===-1&&enemies.includes(zf)&&!cleared,{fk,f:P.f});enemies=[];
 /* nothing stuck */
 st(0);pt(P.x-200,P.y-30);run(.05);md(cv,0);rec('button held',K.e===1&&P.f===-1,{});leave();run(.3);rec('pointer leaves with the button held: he goes on, facing kept (since 2.5.0, ky)',K.e===1&&P.f===-1&&SG.pin===false,{f:P.f});mu(window,0);rec('the button is let go wherever that happens',!K.e,{});
 sgCur();rec('cursor back when the pointer is away',cv.style.cursor!=='none',{});
 pt(P.x+100,P.y-30);sgCur();rec('cursor hidden over the game in play',cv.style.cursor==='none',{});
 openMenu('sound');sgCur();rec('cursor back while the camp is open; a click on the camp does not attack',cv.style.cursor!=='none'&&(md($('menu'),0),!K.e),{});mu(window,0);closeMenu();keys();
 SCN={bar:0};rec('scenes ignore the pointer',sgAim()===false,{});SCN=null;
 mode='lose';SG.mt=-1e9;keys();pd(cv,0);md(cv,0);rec('end screen: a click is Enter and no attack',D.enter>0&&!K.e&&sgAim()===false,{});mu(window,0);mode='play';keys();
 /* back to keys, at once */
 pt(P.x+100,P.y-30);mode_(0);P.f=-1;run(.05);sgCur();rec('back to Keys at once: no turning, labels and cursor as before',SG.aim===false&&P.f===-1&&sgKey('e')==='E'&&cv.style.cursor!=='none'&&vli.style.display===''&&document.querySelector('#pad button[data-k="v"]').style.display===''&&sgGet('ctl')==='keys',{f:P.f,k:sgKey('e')});
 md(cv,0);rec('keys mode: left click is whatever is bound (dash here), not the attack',!K.e&&K.c===1,{});mu(window,0);sgReset();
 /* touch only */
 sgSet('ctl','mouse');SG.fine=false;sgMode();openMenu('sound');rec('touch only: the choice is not offered and the game stays as today',SG.aim===false&&!document.querySelector('#sg-ctl .r'),{});closeMenu();
 SG.fine=true;sgMode();rec('with a mouse the stored choice applies at start',SG.aim===true,{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

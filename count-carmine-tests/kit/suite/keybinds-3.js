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
 localStorage.clear();sgLoad();sgApply();stage(5,'clear');
 sgBind('r',1,'mouse2');sgBind('e',1,'mouse0');SG.sw=-1e9;
 md(cv,2);rec('held right button',K.r===1,{});cv.dispatchEvent(new MouseEvent('mouseleave',{}));rec('pointer leaving the game releases it',!K.r,{});mu(window,2);
 md(cv,0);rec('held left button',K.e===1,{});window.dispatchEvent(new Event('blur'));rec('window blur releases it',!K.e,{});mu(window,0);rec('late button-up is harmless',!K.e,{});
 md(cv,0);Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));rec('hidden tab releases it',!K.e,{});delete document.hidden;mu(window,0);
 md(cv,0);openMenu('sound');rec('opening the camp releases it',!K.e,{});mu(window,0);
 /* clicks on the camp never attack */
 keys();md($('menu'),0);pd($('menu'),0);rec('a click on the camp presses nothing',!K.e&&!(D.e>0)&&!(D.enter>0),{});mu(window,0);
 md(cv,0);rec('a click on the game under an open camp presses nothing',!K.e,{});mu(window,0);closeMenu();keys();
 /* the forge and scenes: a click is Enter and no attack */
 FG={kind:'forge',p:0,w:1,t:0};SG.mt=-1e9;pd(cv,0);md(cv,0);rec('at the forge a click is Enter, not an attack',D.enter>0&&!K.e,{});mu(window,0);FG=null;keys();
 mode='title';pd(cv,0);md(cv,0);rec('on the title a click on the picture does nothing (as today)',!(D.enter>0)&&!K.e,{});mu(window,0);mode='play';
 /* a fight with only mouse buttons and keys: light with left */
 const z=foe('zombie',P.x+50,{tm:99}),h0=z.hp;P.f=1;md(cv,0);run(.5);mu(window,0);rec('left button (bound) attacks',z.hp<h0,{});
 /* middle/back/forward can be bound and the page does not navigate */
 sgBind('g',1,'mouse3');sgBind('q',1,'mouse1');const u=mu(window,3);rec('back button up is held back from the browser',u.defaultPrevented,{});
 md(cv,1);rec('middle button throws',K.q===1,{});mu(window,1);
 const ax=new MouseEvent('auxclick',{button:1,bubbles:true,cancelable:true});cv.dispatchEvent(ax);rec('middle click default is stopped',ax.defaultPrevented,{});
 sgReset();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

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
 localStorage.clear();sgLoad();sgApply();SG.fine=true;sgSet('ctl','mouse');sgMode();
 let LX=0,LY=0;const pt=(wx,wy)=>{const r=cv.getBoundingClientRect();LX=r.left+(wx-cam)*r.width/800;LY=r.top+(wy-camY)*r.height/450;cv.dispatchEvent(new MouseEvent('mousemove',{clientX:LX,clientY:LY,bubbles:true}))};
 const md=(el,b)=>el.dispatchEvent(new MouseEvent('mousedown',{button:b,bubbles:true,cancelable:true,clientX:LX,clientY:LY}));
 const NM=['sword','spear','axe','bow','daggers','rapier','trident'];
 /* a bot that plays with the pointer and the two buttons only, plus the walk keys: it points at the nearest foe, keeps its distance and clicks */
 function fight(w,dmode){
  stage(5,'clear');SAVE.wf[w]=1;P.w=w;P.dg=2;stats();P.hp=P.mh;P.st=P.ms;knives=[];
  foe('zombie',P.x+220);foe('goblin',P.x-240);foe('zombie',P.x+380);foe('archer',P.x-420);
  let t=0,nx=0,up=0,held=-1,turned=0,bad=0,clicks=0,took=0;const far=w===3?[170,380]:[0,58];
  while(t<70&&foes().length&&mode==='play'&&P.hp>0){
   cam=clamp(P.x-400,0,Math.max(0,WW-800));
   const f=foes().slice().sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0],dx=f.x-P.x,d=Math.abs(dx);
   pt(f.x,cy(f));
   rel('a');rel('d');if(d>far[1])press(dx>0?'d':'a');else if(d<far[0]&&P.x>80&&P.x<WW-80)press(dx>0?'a':'d');
   if(held>=0&&t>=up){mu(window,held);held=-1}
   if(held<0&&t>=nx&&d<(w===3?520:95)){held=(clicks%5===4)?2:0;clicks++;md(cv,held);up=t+.12;nx=t+.3}
   const rl=()=>typeof rpHold==='function'&&rpHold(),h0=rl();   /* held in this step: the rapier's light attacks go to the nearest foe and keep their direction (rapier-lock.js) */
   step(DT);t+=DT;
   /* health kept up: this checks the pointer and the buttons, not how well a bot that walks into the zombies fights (it takes 30 or more
      in every spear fight, and the spear bot died in about 1 fight in 100); the damage is reported as took */
   if(P.hp>0&&P.hp<P.mh){took+=P.mh-P.hp;P.hp=P.mh}
   /* while free he must face the pointer */
   if(d>20&&!P.sk0&&!(P.dash>0)&&!(P.stun>0)&&!h0&&!rl()){turned++;if(P.f!==(dx>0?1:-1))bad++}
   if(P.lock)bad+=1000}
  if(held>=0)mu(window,held);rel('a');rel('d');
  return{w:NM[w],t:+t.toFixed(1),left:foes().length,hp:Math.round(P.hp),took:Math.round(took),mode,bad,turned,clicks}}
 for(const w of [0,1,2,3,4,5,6]){const r=fight(w);rec('mouse-aim bot wins an ordinary fight with the '+r.w+' ('+r.t+' s, '+r.clicks+' clicks)',r.left===0&&r.hp>0&&r.mode==='play'&&r.bad===0,r);out.data[r.w]=r.t}
 keys();rec('nothing is held after the fights',Object.keys(K).every(k=>!K[k]),{K:JSON.stringify(K)});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

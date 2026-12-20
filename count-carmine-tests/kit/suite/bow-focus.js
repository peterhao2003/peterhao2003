(function(){
/* The owner: "some upgrades for the bow, If you hold and charge m1 it becomes more focused on a target and do 65% more damage than uncharged".
   A full draw hit 65% harder than a tap (the tap went up, the full draw kept its 1.25). Then the owner raised the light shot: "increase 25 in
   total for both and 10% more for charge bow light": a tap is 25% and a full draw 35% above those (7 -> 6.629 and 11.8125), so a full
   draw now hits 1.782 x a tap ("78% harder" in the texts), and the fan of its arrows closes as the draw grows,
   so far away a drawn shot puts every arrow on one foe. The same with keys and with mouse aim; no new lock-on from the ground. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const fresh=(wl,sh)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;SAVE.wl=wl;SAVE.shs={std:1};SAVE.she=sh?'std':'';save();startPlay();cut=null};
const stage=(wl,sh)=>{fresh(wl||[3],sh);keys();setupStage(5,def(5));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];knives=[];pops=[];P.w=carried()[0];stats();P.crit=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;P.lock=null;run(.4);P.st=P.ms;pops=[]};
const dummy=(t,x)=>{const z=mk(t,x,G,{tm:1e9});z.hp=z.mh=1e6;z.s='idle';z.guard=0;enemies.push(z);return z};
const hold=z=>{z.s='stagger';z.tm=1e9;z.guard=0;z.inv=0;z.vy=0;z.y=G};
const near=(a,b,e)=>a!=null&&Math.abs(a-b)<=(e||1e-6);
const r3=x=>x==null?x:Math.round(x*1e4)/1e4;
const mouseOn=()=>{sgSet('ctl','mouse');SG.fine=true;sgMode();cam=0;camY=0};
const mouseOff=()=>{sgSet('ctl','keys');sgMode()};
const at=(wx,wy)=>{const r0=cv.getBoundingClientRect();return {clientX:r0.left+(wx-cam)*r0.width/800,clientY:r0.top+(wy-camY)*r0.height/450}};
/* one light shot (hd = seconds held: 0 a tap, .46 half way, .85 a full draw) at a dummy dx px away; mouse: aim at its middle with mouse aim
   and use the left button; q: the Deep Quiver (3 arrows); heavy: R instead */
function shot(o){
 stage();if(o.q){P.quiver=1;bqFill()}P.x=150;P.f=1;cam=0;camY=0;const z=dummy(o.t||'zombie',P.x+o.dx);hold(z);
 let hits=0,ang=null,lk=null,d=null,dr=0,ke=0,none=true;const H0=hurtFoe;window.hurtFoe=function(f,...a){if(f===z)hits++;return H0.call(this,f,...a)};
 try{
  if(o.heavy){press('r');rel('r')}
  else if(o.mouse){mouseOn();const p=at(z.x,cy(z));cv.dispatchEvent(new MouseEvent('mousemove',Object.assign({bubbles:true},p)));run(.05,()=>hold(z));
   cv.dispatchEvent(new MouseEvent('mousedown',Object.assign({button:0,bubbles:true,cancelable:true},p)))}
  else press('e');
  if(!o.heavy){run(o.hd,()=>hold(z));dr=P.bqDr;ke=K.e;none=knives.length===0;
   if(o.mouse)window.dispatchEvent(new MouseEvent('mouseup',{button:0,bubbles:true,cancelable:true}));else rel('e')}
  run(o.heavy?1.8:1.2,()=>{hold(z);P.hp=P.mh;if(!ang&&knives.length){ang=knives.map(k=>Math.atan2(k.vy,k.vx)).sort((a,b)=>a-b);lk=knives.some(k=>k.lk);d=knives[0].d}});
 }finally{window.hurtFoe=H0;if(o.mouse)mouseOff();keys()}
 return {n:ang?ang.length:0,d:r3(d),dmg:r3(1e6-z.hp),hits,gap:ang&&ang.length>1?r3(ang[1]-ang[0]):null,mid:ang?r3((ang[0]+ang[ang.length-1])/2):null,lk:!!lk,lock:!!P.lock,dr:r3(dr),ke:!!ke,none}}
try{
 /* 1: the damage rule itself */
 stage();const tap=bqD(7,0),full=bqD(7,1);out.data.bqD={tap:r3(tap),full:r3(full)};
 rec('bqD: a tap is 1.25/1.65 x 1.25 and a full draw 1.25 x 1.35 of the light damage (7 -> 6.629 and 11.8125), so a full draw hits 1.782 x a tap',near(tap,7*1.25/1.65*1.25,1e-9)&&near(full,11.8125,1e-9)&&near(full/tap,1.782,1e-9),{tap,full,ratio:full/tap});
 /* 2: real shots with E */
 const t100=shot({dx:100,hd:0}),f100=shot({dx:100,hd:.85});out.data.e100={tap:t100,full:f100};
 rec('E on a dummy 100 px away: a tap\'s arrows are 6.629, a full draw\'s 11.81, both arrows land each time, the full draw does 1.782 x the tap',
  near(t100.d,6.628788,1e-4)&&near(f100.d,11.8125,1e-6)&&t100.hits===2&&f100.hits===2&&near(f100.dmg/t100.dmg,1.782,1e-3),{t100,f100});
 /* 3: the fan closes with the draw; the heavy shot keeps its fan */
 const half=shot({dx:100,hd:.46}),hv=shot({dx:100,heavy:1,q:1});out.data.gaps={tap:t100.gap,half:half.gap,full:f100.gap,heavy:hv.gap};
 rec('the fan: 0.1 between two arrows on a tap, 0.0575 half way, 0.015 at a full draw; the heavy shot keeps 0.1',
  near(t100.gap,.1,.002)&&near(half.gap,.0575,.002)&&near(f100.gap,.015,.002)&&hv.n===2&&near(hv.gap,.1,.002),out.data.gaps);
 /* 4: far away a full draw puts every arrow on the foe, with keys and with mouse aim */
 const far=[];for(const mouse of [0,1])for(const dx of [300,500])for(const q of [0,1]){const r=shot({dx,hd:.85,mouse,q});far.push({mouse,dx,q,n:r.n,hits:r.hits,dmg:r.dmg})}
 out.data.far=far;
 rec('300 and 500 px away a full draw lands every arrow (2, 3 with the Deep Quiver), with keys and with mouse aim',far.every(f=>f.n===(f.q?3:2)&&f.hits===f.n),far);
 /* 5: a tap still fans out */
 const t500=shot({dx:500,hd:0});out.data.tap500=t500;
 rec('a tap still fans out: 500 px away one of its two arrows passes the dummy',t500.n===2&&t500.hits===1,t500);
 /* 6: mouse aim: the left button held is the draw; the shot goes to the pointer as one tight bundle, no lock */
 const m=shot({dx:300,hd:.9,mouse:1});out.data.mouse=m;
 rec('mouse aim: the left button held draws (0.8 s or more, no arrow yet), letting go sends the closed fan (0.015) at the pointer, and nothing locks on',
  m.ke&&m.dr>=.8&&m.none&&m.n===2&&near(m.gap,.015,.002)&&m.hits===2&&!m.lk&&!m.lock,m);
 /* 7: a drawn arrow locked on a foe (keys, in the air) turns toward it twice as hard */
 {stage();const z=dummy('zombie',P.x+300);hold(z);const lkr=[];
  for(const [c,k] of [[1,'L'],[0,'L'],[undefined,'H']]){bqFill();knives=[];P.lock=z;P.bqCh=c||0;strike(k);lkr.push(knives.length?knives[0].lkr:null)}
  P.lock=null;knives=[];const e0=.5,mkA=r=>({x:P.x+20,y:cy(z),vx:Math.cos(e0)*820,vy:Math.sin(e0)*820,a:0,d:0,ar:1,bq:1,k:'K',hit:[],lk:z,lkr:r,c:'#fff',tr:0});
  const a10=mkA(10),a5=mkA(5);knives.push(a10,a5);run(6*DT,()=>hold(z));
  const err=k=>Math.abs(Math.atan2(k.vy,k.vx)-Math.atan2(cy(z)-k.y,z.x-k.x)),e10=err(a10),e5=err(a5);out.data.lkr={lkr,e10:r3(e10),e5:r3(e5)};
  rec('a locked arrow: a full draw\'s turns toward its foe at 10, a tap\'s and the heavy shot\'s at 5, and 10 closes the gap faster',
   lkr[0]===10&&lkr[1]===5&&lkr[2]===5&&e10<e5*.85&&e5<e0,out.data.lkr);knives=[]}
 /* 8: the reticle of mouse aim closes with the draw */
 {stage();const sp=[];const has=typeof sgSpread==='function';
  if(has){P.bqDr=0;sp.push(sgSpread());P.bqDr=BQ.tapT+(BQ.draw-BQ.tapT)/2;sp.push(sgSpread());P.bqDr=1;sp.push(sgSpread());P.w=0;sp.push(sgSpread());P.w=3;P.bqDr=0}
  let xs=[];const draw=dr=>{P.bqDr=dr;xs=[];const c0=SG.cur,x0=SG.px,y0=SG.py,mv=g.moveTo,ln=g.lineTo;SG.cur=true;SG.px=420;SG.py=200;P.x=150;cam=0;camY=0;
   g.moveTo=function(x,y){xs.push(x);return mv.call(this,x,y)};g.lineTo=function(x,y){xs.push(x);return ln.call(this,x,y)};
   try{sgDraw()}finally{delete g.moveTo;delete g.lineTo;SG.cur=c0;SG.px=x0;SG.py=y0;P.bqDr=0}return Math.max(...xs)-420};
  const wide=draw(0),tight=draw(1);out.data.reticle={sp:sp.map(r3),wide:r3(wide),tight:r3(tight)};
  rec('the reticle: its ticks stand 6 px out with the bow in hand, 3 half way, 0 at a full draw, 0 with another weapon, and that is where they are drawn',
   has&&near(sp[0],6,1e-6)&&near(sp[1],3,1e-6)&&near(sp[2],0,1e-6)&&near(sp[3],0,1e-6)&&near(wide,17,1e-6)&&near(tight,11,1e-6),out.data.reticle)}
 /* 9: the texts */
 {const html=(document.getElementById('helptx')||{}).innerHTML||'',sh=hdShort('w',3).join(' ');   /* the help page only: the page as a whole also holds this test */
  rec('texts: the help page and the weapon info say a full draw hits 78% harder, the short line (no numbers there) says hold E for tight shots; "almost twice as hard" is gone',
   /full draw hits 78% harder than a tap, and its arrows fly close together/.test(html)&&!/almost twice as hard/.test(html)&&/78% harder/.test(WP[3].info)&&/hold \S+ for tight shots/.test(sh)&&!/\d/.test(hdShort('w',3)[0]),{help:/78% harder than a tap/.test(html),twice:/almost twice as hard/.test(html),info:WP[3].info,sh})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

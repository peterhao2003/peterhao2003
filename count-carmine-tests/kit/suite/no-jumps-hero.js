/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   Changing the weapon (all pairs of the 8): the hand brings the one weapon to its place on the body and fetches the other from there; before, both stood somewhere else from one picture
   to the next. On a climb the hero who is drawn never jumps when he starts to pull himself onto a ledge or over the rim (he dropped 40 px in one picture at every ledge). */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 /* what is drawn of the hero in one picture: how often each weapon is in a hand and how often on the body, how long the arms are, where the soles stand,
    how high he is drawn (sy) and which way his body looks (dir: it turns in a spin) */
 let R=null;const wpt=(x,y)=>{const m=g.getTransform();return[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]};
 {const w0=weapon2;weapon2=function(x,y,a,w,off,cnt){if(R&&g.globalAlpha>.75){R.n[w]=(R.n[w]||0)+(w===4&&cnt!==1?2:1);if(w===3)R.bow=[x,y,a,off]}return w0.apply(this,arguments)};   /* the pale copies of a fast blow do not count; two daggers in one piece are two */
  if(typeof stowPic==='function'){const p0=stowPic;stowPic=function(w,by,n){if(R&&!(n<0))R.s[w]=(R.s[w]||0)+(w===4&&n===2?2:1);const r0=R;R=null;try{return p0.apply(this,arguments)}finally{R=r0}}}
  const g0=hxGaunt;hxGaunt=function(ex,ey,hx,hy){if(R){const L=Math.hypot(hx-ex,hy-ey)*2;R.arms.push([L,hx,hy])}return g0.apply(this,arguments)};
  const l0=hxLeg;hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(R){const m=g.getTransform();R.sy=Math.hypot(m.c,m.d);R.dir=Math.sign(m.a*m.d-m.b*m.c);const a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>wpt(ax+x*Math.cos(b)-y*Math.sin(b),ay+x*Math.sin(b)+y*Math.cos(b));R.legs.push([q(10.4,5.4),q(-4.4,5.4)])}return l0.apply(this,arguments)}}
 const cc=document.createElement('canvas');cc.width=cc.height=8;const cx=cc.getContext('2d');
 const look=()=>{const nu={};for(const q in P)if(typeof P[q]==='number')nu[q]=P[q];const f=FRD,d=DT;R={n:{},s:{},arms:[],legs:[]};FRD=1;onto(cx,()=>{cx.setTransform(1,0,0,1,0,0);PSMD=1;try{drawP()}finally{PSMD=0}});FRD=f;DT=d;for(const q in nu)P[q]=nu[q];const r=R;R=null;return r};
 /* where each weapon is drawn (its grip and which way it points), in a hand or on the body, and whether the hand holds it */
 let W1=null;{const w1=weapon2;weapon2=function(x,y,a,w,off,cnt){if(W1&&g.globalAlpha>.75&&!W1[w]){const p=wpt(x,y),q=wpt(x+Math.cos(a)*20,y+Math.sin(a)*20);W1[w]=[p[0]-P.x,p[1]-P.y,Math.atan2(q[1]-p[1],q[0]-p[0])]}return w1.apply(this,arguments)}}
 const M={},bad=[];
 for(let w=0;w<8;w++)for(let w2=0;w2<8;w2++){if(w===w2)continue;fresh(w,w2);empty();P.w=w;stats();draw=()=>{};frames(.4);let pv=null,mv=0,tn=0,at='';
  draw=()=>{W1={};look();const q=W1;W1=null;if(pv)for(const k of [w,w2])if(q[k]&&pv[k]){const d=Math.hypot(q[k][0]-pv[k][0],q[k][1]-pv[k][1]);let a=Math.abs(q[k][2]-pv[k][2])%TAU;if(a>PI)a=TAU-a;if(d>mv){mv=d;at=k+' at '+(P.wsw||0).toFixed(2)}tn=Math.max(tn,a)}pv=q};
  frames(.05);hit('2');frames(.6);draw=()=>{};M[w+'>'+w2]=[+mv.toFixed(1),+tn.toFixed(2),P.w,at]}
 out.data.change=M;for(const k in M)if(M[k][2]!==+k[2]||M[k][0]>14||M[k][1]>1)bad.push([k].concat(M[k]));
 rec('changing the weapon, neither of the two leaps from the hand to the body or back in one picture (56 pairs)',Object.keys(M).length===56&&!bad.length,[bad.length].concat(bad.slice(0,12)));
 /* the climb */
 {fresh(0,1);setupStage(9,{s:9,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',tall:true,chest:false,forge:false});cut=null;fade=0;gs.ev=null;enemies=[];eshots=[];stats();P.x=400;draw=()=>{};frames(.3);
  const c=gs.ck,L=gs.top;let last=null,big=[],seen=null,mans=0,lab='';const s0=scPZ;scPZ=z=>{if(R)seen=[P.x+(z.x||0)*P.f,P.y+(z.y||0)];return s0(z)};
  const clean=()=>{enemies=[];eshots=[];P.st=P.ms;c.rk=[];c.wx=null};
  const go=(l,x,y,sec)=>{lab=l;P.x=x;P.y=y;P.on=false;P.vy=0;c.face=1;draw=()=>{};frames(.2,clean);last=null;mans=0;draw=()=>{seen=null;look();const q=seen||[P.x,P.y];if(c.man>0)mans++;if(last){const d=Math.hypot(q[0]-last[0],q[1]-last[1]);if(d>9)big.push(lab+' '+d.toFixed(1))}last=q};down('w');frames(sec,clean);up('w');draw=()=>{};return mans};
  const q=PL.filter(p=>!p.dead&&p.y<G-60&&p.y>c.top).sort((a,b)=>b.y-a.y)[0],a=go('ledge',q.x+q.w/2,q.y+60,2.4),on1=P.on&&Math.abs(P.y-q.y)<2,b=go('rim',L.x,c.top+CKHAND+40,1.8);
  scPZ=s0;rec('pulling himself onto a ledge and over the rim the drawn hero never jumps (9 px in one picture at most)',a>5&&b>5&&on1&&!big.length,{a,b,on1,big:big.slice(0,8)})}
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* The owner: "make it less sloppy", "also try to find bugs and fix them". Two things of the hero that could be measured (found 2026-12-25):
   1. After every skill the hero vanished twice for three pictures, as if struck: P.hurt is also the cover of a skill, and its last fifth of a second
      blinked. Now only a real blow shows (ahBlink), and he no longer vanishes at all: red for a tenth of a second, then a pale flicker (psBlink). Checked: after a skill of each of the 8 weapons, tapped and held, and after a vampire's
      dash he is drawn in every picture; after a real blow, a blow during or straight after a skill, or a fall he flashes and is never gone.
   2. Earthshaker (the axe's skill held): every further slam begins at P.e=.08, and the picture leapt from "axe in the floor" to "axe over the head,
      body in the air" in one picture. Now the wind-up starts where the last blow ended (ahSlam): from one picture to the next the hips move 6 units
      at most and the axe turns less than 1.2 (the shake of the blow left out). The rules are untouched: when the slams land (P.did) is as on the build before. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;const DIDREF=[21,69,116];
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race='human';SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=500;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 /* what one picture shows of the hero: how many hands, where the hips are (relative to where he stands), how the weapon in hand points */
 let R=null,inP=0;
 {const g0=hxGaunt;hxGaunt=function(){if(R&&inP)R.h++;return g0.apply(this,arguments)};
  const l0=hxLeg;hxLeg=function(hx,hy){if(R&&inP&&R.hip===null){const m=g.getTransform();R.hip=(m.b*hx+m.d*hy+m.f-R.m0.f)/R.m0.d-P.y}   /* against the world's own transform: the shake of the blow is not the hero's move */return l0.apply(this,arguments)};
  const w0=weapon2;weapon2=function(x,y,a,w){if(R&&inP&&w===P.w&&R.a===null&&g.globalAlpha>.75){const m=g.getTransform();R.a=Math.atan2(m.b*Math.cos(a)+m.d*Math.sin(a),(m.a*Math.cos(a)+m.c*Math.sin(a))*P.f)}return w0.apply(this,arguments)};
  const d0=drawP;drawP=function(){inP++;if(R&&!R.m0)R.m0=g.getTransform();try{return d0.apply(this,arguments)}finally{inP--}}}
 {const b0=psBlink;psBlink=function(red){if(R){if(red)R.red=1;else R.pale=1}return b0.apply(this,arguments)}}
 const d1=draw;let each=null;draw=function(){R={h:0,hip:null,a:null,m0:null,red:0,pale:0};d1();const r=R;R=null;if(each)each(r)};
 /* 1. no blink after a skill: all 8 weapons, tapped and held; a vampire's dash */
 const gone={},WN=['sword','spear','axe','bow','daggers','rapier','trident','storm'];window.__srOn=1;
 for(let w=0;w<8;w++)for(const held of [0,1]){fresh(w,w?0:1);empty();frames(.4);let n=0,seen=0,was=0;each=r=>{if(P.sk0)was=1;else if(was){seen++;if((!r.h&&!(w===6&&P.trO)&&!(w===7&&P.srX))||r.red||r.pale)n++}};
  if(held){down('g');frames(2.4);up('g')}else hit('g');frames(3);each=null;gone[WN[w]+(held?' held':'')]=[n,seen,was]}
 out.data.gone=gone;
 rec('after a skill, tapped or held, of each of the 8 weapons the hero is drawn in every picture: no blink without a blow',Object.values(gone).every(q=>q[0]===0&&q[1]>30&&q[2]===1),gone);
 {fresh(0,1);SAVE.race='vampire';SAVE.races=['vampire'];save();startPlay();cut=null;P.w=0;stats();empty();frames(.4);let n=0,seen=0,was=0;each=r=>{if(P.dash>0)was=1;else if(was){seen++;if(!r.h||r.red||r.pale)n++}};hit('c');frames(1);each=null;
  rec('after a vampire\'s dash (as bats) he is there in every picture',n===0&&seen>20&&was===1&&P.vamp,{n,seen,was,vamp:P.vamp})}
 {fresh(0,1);empty();frames(.4);let n=0,seen=0,no=0,rd=0;each=r=>{seen++;if(!r.h)no++;if(r.red)rd++;if(r.red||r.pale)n++};hurtP(5);frames(.6);each=null;out.data.struck=[n,seen,no,rd];
  rec('struck by a real blow he turns red, then flickers pale, and is never gone',n>=12&&n<seen&&no===0&&rd>=6&&rd<=9,{n,seen,no,rd})}
 {fresh(0,1);empty();frames(.4);hit('g');frames(2,()=>!P.sk0&&P.hurt<=0);hurtP(5);let n=0,seen=0,no=0,rd=0;each=r=>{seen++;if(!r.h)no++;if(r.red)rd++;if(r.red||r.pale)n++};frames(.6);each=null;
  rec('a blow straight after a skill flashes as well',n>=12&&n<seen&&no===0&&rd>=6,{n,seen,no,rd})}
 {fresh(0,1);empty();frames(.4);hit('g');frames(.2);P.hurt=0;hurtP(5);let n=0,seen=0,no=0,rd=0;each=r=>{if(!r.h)no++;if(r.red)rd++;if(!P.sk0){seen++;if(r.red||r.pale)n++}};frames(1.2);each=null;
  rec('a blow taken during a skill: red at once, and he flickers once the skill is over, as long as its cover lasts',n>=3&&n<seen&&no===0&&rd>=6,{n,seen,no,rd})}
 {fresh(0,1);empty();frames(.4);P.hp-=10;P.hurt=1.4;let n=0,seen=0,no=0,rd=0;each=r=>{seen++;if(!r.h)no++;if(r.red)rd++;if(r.red||r.pale)n++};frames(.6);each=null;
  rec('health lost without a blow (a fall off the island) flashes too',n>=12&&n<seen&&no===0&&rd>=6,{n,seen,no,rd})}
 /* 2. Earthshaker without a leap of the picture */
 {fresh(2,0);empty();frames(.4);let pv=null,hipJ=0,angJ=0,at='',f=0;const did=[],hn=[];let d0=0;
  each=r=>{if(P.sk0==='slam'&&r.hip!==null&&r.a!==null){if(pv){const d=Math.abs(r.hip-pv.hip);let a=Math.abs(r.a-pv.a)%TAU;if(a>PI)a=TAU-a;if(d>hipJ){hipJ=d;at=f+' e'+P.e.toFixed(2)+' hn'+P.hn}if(a>angJ)angJ=a}pv=r}else pv=null;if(P.sk0==='slam'&&P.did&&!d0)did.push(f);d0=P.sk0==='slam'&&P.did;f++};
  down('g');frames(3.2,()=>{if(P.sk0==='slam')hn[P.hn|0]=1});up('g');each=null;out.data.slam={hipJ:+hipJ.toFixed(1),angJ:+angJ.toFixed(2),at,did,hn:hn.length};
  rec('Earthshaker: three slams were seen (the first and two more)',hn.length===3&&did.length===3,{hn:hn.length,did});
  rec('from one picture to the next the hips move 6 units at most and the axe turns less than 1.2 (before: 7.3 and 1.93)',hipJ<=6&&angJ<1.2,{hipJ,angJ,at});
  rec('the slams land when they did on the build before (pictures 21, 69 and 116 after G, give or take one)',did.length===3&&Math.abs(did[1]-did[0]-(DIDREF[1]-DIDREF[0]))<=1&&Math.abs(did[2]-did[1]-(DIDREF[2]-DIDREF[1]))<=1,{did,DIDREF})}
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

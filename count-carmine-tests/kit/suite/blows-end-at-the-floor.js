/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   Nothing of a blow is painted over the earth under the floor he stands on: not the weapon, not its trail, not the pale copies of a fast blow (wfOn, wfEnd, wpLow, wpDeep,
   wpTurn; up to 4800 painted dots before, down to 87 px deep). After an Air Smash the weapon stands in the ground and stops there. The heads of the axe and of the
   trident do not vanish in the earth. The trident arrives when its damage falls (TRBT; before, the floor burst while he still held it over his head).
   The same for the mini bosses' weapons and cuts (eBody, eSwing). */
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
 /* painted dots deeper than 3 px under the floor, and how deep they go */
 const uc=document.createElement('canvas');uc.width=440;uc.height=90;const ux=uc.getContext('2d',{willReadFrequently:true});
 const under=(fn,px,py)=>{ux.setTransform(1,0,0,1,0,0);ux.clearRect(0,0,440,90);onto(ux,()=>{ux.setTransform(1,0,0,1,220-px,-py);fn()});const D=ux.getImageData(0,0,440,90).data;let n=0,lo=0;for(let y=4;y<90;y++)for(let x=0;x<440;x++)if(D[(y*440+x)*4+3]>140){n++;lo=y}return[n,lo]};
 const hero=()=>{const nu={};for(const q in P)if(typeof P[q]==='number')nu[q]=P[q];const f=FRD,d=DT;FRD=1;const r=under(()=>{PSMD=1;try{drawP()}finally{PSMD=0}},P.x,P.y);FRD=f;DT=d;for(const q in nu)P[q]=nu[q];return r};
 /* the weapon in his hand: its point and the middle of its head against the floor */
 const TIP=[58,106,45,0,29,66,97,51],HD=[40,95,45,0,20,45,85,51];let W0=null;{const w1=weapon2;weapon2=function(x,y,a,w,off){if(W0&&w===P.w&&!W0.p&&g.globalAlpha>.75){const at=L=>{const o=(off||0)+L-(w===6?TRGR:0),q=wpt(x+Math.cos(a)*o,y+Math.sin(a)*o);return[q[0]-P.x,q[1]-P.y]};W0.p=[at(TIP[w]),at(HD[w])]}return w1.apply(this,arguments)}}
 const U={},DP={},HIT={};
 for(let w=0;w<8;w++){fresh(w,(w+1)%8);empty();P.w=w;stats();draw=()=>{};frames(.4);
  for(const [k,n,sec] of [['e',3,.42],['r',3,1.15]])for(let i=0;i<n;i++){const id=w+(k==='e'?' light ':' heavy ')+(i+1);let mx=[0,0],deep=0,hitAt=null;P.st=P.ms;P.x=600;
   draw=()=>{const q=hero();if(q[0]>mx[0])mx=q;W0={};look();const p=W0.p;W0=null;if(p&&P.on&&p[1][1]>16)deep++;if(p&&P.did&&P.act&&!hitAt)hitAt=p[0].map(v=>+v.toFixed(0))};hit(k);frames(sec);draw=()=>{};U[id]=mx;DP[id]=deep;HIT[id]=hitAt}
  frames(.5);hit('w');frames(.28);let mx=[0,0];draw=()=>{if(!P.on)return;const q=hero();if(q[0]>mx[0])mx=q};hit('r');frames(1.6);draw=()=>{};U[w+' air smash']=mx}
 out.data.under=U;out.data.deep=DP;out.data.hit=HIT;
 let b=Object.keys(U).filter(k=>/smash/.test(k)?U[k][0]>30||U[k][1]>11:U[k][0]>140||U[k][1]>6);
 rec('light and heavy blows of all 8 weapons: at most 140 dots and 6 px under the floor; Air Smashes: at most 30 dots',Object.keys(U).length===56&&!b.length,b.slice(0,8).map(k=>[k,U[k]]));
 b=Object.keys(DP).filter(k=>/^[267]/.test(k)&&DP[k]>3);rec("the heads of the two axes and of the trident are never buried deeper than 16 px for more than 3 pictures",!b.length,b.map(k=>[k,DP[k]]));
 rec("the trident's slams have arrived when their damage falls: its prongs are in front of him, near the floor, not over his head",['6 heavy 1','6 heavy 3'].every(k=>HIT[k]&&HIT[k][0]>80&&HIT[k][1]>-30),HIT);
 /* the mini bosses */
 const M={};for(const [t,ids] of [['warlord',['cleave','slam','upcut']],['duelist',['combo','upcut']],['champion',['combo','slam','upcut']],['golem',['smash']]]){fresh(0,1);setupStage(+Object.keys(MINI).find(k=>MINI[k]===t));cut=null;fade=0;const o=enemies.find(e=>e.mini);draw=()=>{};
  const keep=()=>{P.hp=P.mh=1e7;P.hurt=0;P.st=P.ms;hst=0;enemies=[o];eshots=[];zones=[];o.hp=o.mh};frames(4,keep);
  for(const id of ids){P.x=clamp(o.x+(o.x>WW/2?-70:70),40,WW-40);P.y=G;P.vy=0;let mx=[0,0],n=0;maStart(o,id);draw=()=>{if(o.on===false)return;n++;const F=srFloor(o.x,o.y-2),f=FRD;FRD=1;const q=under(()=>{ux.translate(o.x,o.y);const k=o.sc||1;ux.scale(k,k);eBody(o);ux.scale(1/k,1/k);ux.translate(-o.x,-o.y);if(o.af>0)eSwing(o)},o.x,F.y);FRD=f;if(q[0]>mx[0])mx=q};
   frames(2.2,keep);draw=()=>{};M[t+' '+id]=[n].concat(mx);frames(.6,keep)}}
 out.data.minis=M;b=Object.keys(M).filter(k=>M[k][0]<20||M[k][1]>20||M[k][2]>5);rec("the mini bosses' weapons and cuts end at the floor, too: at most 20 dots and 5 px",!b.length,M);
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   What the hero carries: in every picture of every move each carried weapon is there exactly once (each of the two daggers too): in a hand, on the back or at the
   belt. Two are rightly away for a moment: the spear that stands in the ground after its Air Smash, the daggers that fly as a fan after theirs; and what is
   thrown. No arm is longer than an arm (26 px with the reach of a lunge, it was up to 33). The bow's wood lies in the hand (its grip is 9.4 in front of the place it is
   drawn from). A goblin who ducks kneels down and is not pressed flat. Under water each hand holds one dagger. */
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
  const l0=hxLeg;hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(R){const m=g.getTransform();R.sy=Math.hypot(m.c,m.d)/(1+HXWO/23);   /* 2.15.0: inside hxLeg the canvas is also stretched by the legs' own length (1+HXWO/23, the bigger legs); what is asked here is how far the BODY is pressed */R.dir=Math.sign(m.a*m.d-m.b*m.c);const a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>wpt(ax+x*Math.cos(b)-y*Math.sin(b),ay+x*Math.sin(b)+y*Math.cos(b));R.legs.push([q(10.4,5.4),q(-4.4,5.4)])}return l0.apply(this,arguments)}}
 const cc=document.createElement('canvas');cc.width=cc.height=8;const cx=cc.getContext('2d');
 const look=()=>{const nu={};for(const q in P)if(typeof P[q]==='number')nu[q]=P[q];const f=FRD,d=DT;R={n:{},s:{},arms:[],legs:[]};FRD=1;onto(cx,()=>{cx.setTransform(1,0,0,1,0,0);PSMD=1;try{drawP()}finally{PSMD=0}});FRD=f;DT=d;for(const q in nu)P[q]=nu[q];const r=R;R=null;return r};
 const BAD={gone:[],twice:[],arm:[]};let NM='',n0=0;
 draw=()=>{const r=look();if(!r.legs.length)return;n0++;const at=NM+' '+(P.sk0||P.act||'-')+' '+(+(P.e||0).toFixed(2));
  for(const w of carried()){if(w===6&&P.trO||w===7&&P.srX||w===1&&P.dzk==='sp'||w===4&&(P.dg<1||P.dzk==='dg'))continue;const n=(r.n[w]||0)+(r.s[w]||0),want=w===4?P.dg:1;if(n<want)BAD.gone.push(w+': '+at);if(n>want)BAD.twice.push(w+': '+at)}
  for(const a of r.arms)if(a[0]>26.2)BAD.arm.push(at+': '+a[0].toFixed(1))};
 for(let w=0;w<8;w++)for(const w2 of [(w+1)%8,(w+3)%8]){fresh(w,w2);empty();P.w=w;stats();NM=w+'+'+w2+' arrive';frames(.4);
  const run=(l,sec,fn)=>{NM=w+'+'+w2+' '+l;P.st=P.ms;P.hp=P.mh;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.x=600;enemies=[];if(fn)fn();frames(sec);keysUp();NM+=' end';frames(.4)};
  run('stand',.3);run('run',.5,()=>down('d'));run('light',.4,()=>hit('e'));run('heavy',1.1,()=>hit('r'));run('guard',.4,()=>down('f'));run('jump',1,()=>hit('w'));run('throw',1.5,()=>hit('q'));run('skill',1.8,()=>hit('g'));
  run('air light',.7,()=>{hit('w');frames(.2);hit('e')});run('air smash',1.8,()=>{hit('w');frames(.28);hit('r')});run('switch',.7,()=>hit('2'));run('switch back',.7,()=>hit('1'))}
 out.data.n=n0;const few=l=>[l.length].concat(l.slice(0,5));
 rec('thousands of pictures were looked at (8 weapons with 2 others each, 12 moves)',n0>5000,n0);
 rec('no carried weapon is missing in any picture',!BAD.gone.length,few(BAD.gone));
 rec('none is drawn twice',!BAD.twice.length,few(BAD.twice));
 rec('no arm is longer than 26 px',!BAD.arm.length,few(BAD.arm));
 /* the bow */
 {fresh(3,0);empty();P.w=3;stats();let l=null;draw=()=>{const r=look();if(!r.bow||!r.arms.length)return;const [x,y,a]=r.bow,h=r.arms[r.arms.length-1],dx=h[1]-x,dy=h[2]-y;l=[+(dx*Math.cos(a)+dy*Math.sin(a)).toFixed(1),+(-dx*Math.sin(a)+dy*Math.cos(a)).toFixed(1)]};
  const D={};frames(.3);D.stand=l;down('d');frames(.4);up('d');D.run=l;frames(.3);hit('r');frames(.6);D.draw=l;
  rec("the bow's grip lies in the hand while he stands, runs and draws it",Object.values(D).every(q=>q&&Math.abs(q[0]-9.4)<.8&&Math.abs(q[1])<.8),D)}
 /* the goblin's duck */
 {fresh(2,2,{race:'goblin'});empty();P.w=2;stats();draw=()=>{};frames(.3);P.dk=.4;let mn=9,hi=0;draw=()=>{const r=look();if(r.sy){mn=Math.min(mn,r.sy);hi=Math.max(hi,r.sy)}};frames(.35);
  rec('a goblin who ducks kneels: he is never pressed under nine tenths of his height',mn>=.9&&hi<1.1,[mn,hi])}
 /* the daggers under water */
 {fresh(4,0);setupStage(OQ_AT-1,oqDef(1));cut=null;fade=0;P.w=4;stats();P.dg=2;P.hp=P.mh=1e6;const N={};let k='';draw=()=>{const r=look();if(r.legs.length&&P.dg===2)(N[k]=N[k]||[]).push((r.n[4]||0)+(r.s[4]||0)*10)};frames(.4);k='swim';down('d');frames(.6);up('d');k='light';hit('e');frames(.3);
  rec('swimming and striking under water he holds a dagger in each hand',oqIn()&&['swim','light'].every(q=>N[q]&&N[q].length>8&&N[q].every(v=>v===2)),Object.keys(N).map(q=>[q,N[q].length,[...new Set(N[q])]]))}
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

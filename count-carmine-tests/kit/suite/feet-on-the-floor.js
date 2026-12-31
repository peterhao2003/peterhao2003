/* The owner, 2026-12-24: "find bugs specially with anuimation or missedplased assersories".
   The hero's feet, with bare legs and in the strongest armour, with each of the 8 weapons: standing, running, stopping, striking, on guard, landing and dashing no sole
   stands in the floor (it was up to 7 px deep while he ran), and no foot jumps from one place to another in one picture.
   At a chest: he kneels with his soles on the floor (they were 10 px deep), and each weapon is there once (there were two of the one in his hand for a tenth of a second).
   2.15.0: the legs are drawn HXLK (1.25) times as wide, so a foot travels that much further in the same step: the limit for a jump of a foot in one picture is 8 px times HXLK. */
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
 /* a sole's lowest point against the floor he stands on; in the air against the ground */
 const low=l=>Math.max(l[0][1],l[1][1])-(P.on?P.y:G),UN=[],JL=[];let NM='',L=[],n0=0,mx=0;
 draw=()=>{const r=look();if(r.legs.length!==2)return;n0++;const m=Math.max(low(r.legs[0]),low(r.legs[1])),at=NM+' '+(P.act||P.sk0||'-')+' '+(+(P.e||0).toFixed(2));mx=Math.max(mx,m);if(m>2.2)UN.push(at+': '+m.toFixed(1));
  L.push({q:r.legs.flat(),d:r.dir});if(L.length<4)return;const d=(j,k)=>Math.hypot(L[j].q[k][0]-L[j-1].q[k][0],L[j].q[k][1]-L[j-1].q[k][1]);
  if(L.every(o=>o.d===L[0].d))for(let k=0;k<4;k++){const v=d(2,k),w=Math.max(d(1,k),d(3,k),.6);if(v>8*HXLK&&v>2.4*w)JL.push(at+' '+['front toe','front heel','back toe','back heel'][k]+': '+v.toFixed(1)+' after '+d(1,k).toFixed(1))}L.shift()};
 /* ar: 0 bare, 4 the plate set at its top stage, 8 (since 2.18.0) the leather set at its top stage */
 for(const ar of typeof ARL!=='undefined'?[0,4,8]:[0,4])for(let w=0;w<8;w++){fresh(w,(w+1)%8);if(ar)for(const k of ar>4?ARL:['helm','chest','legs','boots']){SAVE.ar[k]=1;SAVE.aw.push(k);SAVE.al[k]=3}empty();P.w=w;stats();NM='arrive';L=[];frames(.5);
  const run=(l,sec,fn)=>{NM=w+(ar>4?' in leather ':ar?' in armour ':' ')+l;L=[];P.st=P.ms;P.hp=P.mh;P.x=600;enemies=[];if(fn)fn();frames(sec);keysUp();L=[];frames(.4)};
  run('stand',.4);run('run',.8,()=>down('d'));run('run and stop',.5,()=>{down('d');frames(.4);up('d')});run('light',.5,()=>hit('e'));run('heavy',1.2,()=>hit('r'));run('guard',.5,()=>down('f'));run('jump',1.1,()=>hit('w'));run('dash',.5,()=>hit('c'))}
 out.data.n=n0;out.data.deepest=+mx.toFixed(1);
 rec('thousands of pictures were looked at (8 weapons, 8 moves, with and without armour)',n0>5000,n0);
 rec('no sole stands more than 2.2 px in the floor',!UN.length,[UN.length].concat(UN.slice(0,6)));
 rec('no foot jumps in one picture (the quick turn of a spinning man apart)',!JL.length,[JL.length].concat(JL.slice(0,6)));
 {window.__noCamp=0;const C={},bad=[];for(const [w,w2] of [[2,1],[1,3],[6,0],[3,4],[7,2],[5,6]])for(const f of [1,-1]){fresh(w,w2);empty();P.w=w;stats();P.f=f;P.x=600;chests=[{x:600+f*30,y:G,vy:0,open:0,item:''}];let n=0,un=0,wrong=0;
   draw=()=>{const r=look();if(!P.hnCh)return;n++;for(const k of [w,w2]){const c=(r.n[k]||0)+(r.s[k]||0);if(c!==(k===4?2:1))wrong++}for(const l of r.legs)un=Math.max(un,low(l))};hit('e');frames(2.2);
   const k=w+'+'+w2+(f<0?', left':'');C[k]=[n,wrong,+un.toFixed(1)];if(!(n>50&&!wrong&&un<=2.5))bad.push([k,C[k]])}
  window.__noCamp=1;out.data.chest=C;rec('kneeling at a chest (six pairs of weapons, facing either way) his soles stay on the floor and each weapon is there once',!bad.length,bad)}
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

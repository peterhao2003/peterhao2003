/* The owner, 2026-12-24: "the he;emet animation after forgig n where e you fly is weird please change it", and "find bugs specially with anuimation or missedplased assersories".
   The endings at the forge: when the helmet is made stronger he stays on the ground: he drives his new helmet through the anvil, stars circle round his head, he knocks on the helmet
   and the stars jump into it. The boots' ending flew too and stays on the ground now as well. In all of the armour's and the daggers' endings his soles stand on the floor when his pose
   stands, he holds one dagger in each hand once they are his, and nothing goes wrong inside the scene. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 let Q=null;{const d0=drawP;drawP=function(){const z=PZ;if(!Q||!z)return d0.apply(this,arguments);Q.b=g.getTransform();Q.z=z;Q.s=[];Q.d=[];try{return d0.apply(this,arguments)}finally{Q.n++;if(Q.s.length===2){const a=Math.max(...Q.s)-P.y;Q.up=Math.max(Q.up,-a);if(!z.air&&Math.abs(z.rot||0)<.05&&!z.sit)Q.low=Math.max(Q.low,a)}if(Q.d.length)Q.dg=Q.d;Q.b=null}};
  const l0=hxLeg;hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(Q&&Q.b){const m=g.getTransform(),a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>{const u=ax+x*Math.cos(b)-y*Math.sin(b),v=ay+x*Math.sin(b)+y*Math.cos(b);return(m.b*u+m.d*v+m.f-Q.b.f)/Q.b.d};Q.s.push(Math.max(q(10.4,5.4),q(-4.4,5.4)))}return l0.apply(this,arguments)};
  const w0=weapon2;weapon2=function(x,y,a,w,off,cnt){if(Q&&Q.b&&w===4&&g.globalAlpha>.75){const m=g.getTransform(),k=Q.b.d,q=[(m.a*x+m.c*y+m.e-Q.b.e)/k,(m.b*x+m.d*y+m.f-Q.b.f)/k,cnt===1?1:2];if(!Q.d.some(v=>Math.hypot(v[0]-q[0],v[1]-q[1])<1))Q.d.push(q)}return w0.apply(this,arguments)}}
 const dr0=draw,E={};let bad=[];window.__noCamp=0;
 const job=(nm,w,enh,ar,lv)=>{fresh(w,w===5?0:5);SAVE.mat.iron=99;SAVE.mat.wood=99;SAVE.bp={helm:1,chest:1,legs:1,boots:1};SAVE.ar={};SAVE.aw=[];SAVE.al={};if(!ar&&!enh)SAVE.wf[w]=0;if(ar&&enh){SAVE.ar[ar]=1;SAVE.aw.push(ar);SAVE.al[ar]=lv|0}
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;if(!ar&&!enh){P.w=5;SAVE.wl=[5]}else P.w=w;P.sp=99;stats();P.x=gs.fx-50;P.y=G;P.on=true;scErr='';draw=()=>{};frames(.3);const l0=ar?armLv(ar):0;startForge(w,enh,ar);
  if(!FG){E[nm]='no job';return}let n=0;frames(24,()=>{if(!FG||FG.done>0)return true;if(++n%12===0)D.w=.1});const f=FG;if(!f||!(f.done>0)){E[nm]='not finished';FG=null;return}
  Q={n:0,up:-9,low:-9,dg:[]};draw=dr0;const t0=f.done;frames(8,()=>!FG||FG!==f);draw=()=>{};E[nm]={pictures:Q.n,seconds:+t0.toFixed(1),highest:+Q.up.toFixed(1),low:+Q.low.toFixed(1),daggers:Q.dg.map(v=>v.map(n=>+n.toFixed(1))),lv:ar?[l0,armLv(ar)]:0,err:scErr.slice(0,160)};Q=null;FG=null};
 job('helmet stronger',0,1,'helm',0);job('helmet stronger again',0,1,'helm',2);job('boots stronger',0,1,'boots',0);job('boots stronger again',0,1,'boots',2);job('chestplate stronger',0,1,'chest',0);job('leggings stronger',0,1,'legs',1);
 for(const a of ['helm','chest','legs','boots'])job(a+' made',0,0,a);job('daggers made',4,0);job('daggers stronger',4,1);
 draw=()=>{};window.__noCamp=1;out.data.endings=E;const ok=k=>E[k]&&typeof E[k]==='object';
 rec('all 12 jobs run to their end without an error in the scene',Object.keys(E).length===12&&Object.keys(E).every(k=>ok(k)&&E[k].pictures>60&&!E[k].err),E);
 rec('making the helmet or the boots stronger he never leaves the ground (3 px at most) and wears the stronger piece',['helmet stronger','helmet stronger again','boots stronger','boots stronger again'].every(k=>ok(k)&&E[k].highest<=3&&E[k].lv[1]===E[k].lv[0]+1),E);
 bad=Object.keys(E).filter(k=>ok(k)&&E[k].low>2.5);rec('where he stands his soles are not in the floor (2.5 px at most)',!bad.length,bad.map(k=>[k,E[k]]));
 rec('at the end there is one dagger in each hand',['daggers made','daggers stronger'].every(k=>{const d=ok(k)&&E[k].daggers;return d&&d.length===2&&d.every(v=>v[2]===1)&&Math.hypot(d[0][0]-d[1][0],d[0][1]-d[1][1])>8}),[E['daggers made'],E['daggers stronger']]);
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* The sword's finisher cuts a boss into pieces. In the old game each came to rest on a guessed radius: some stood up to 24 px in the
   floor, some hung up to 45 px above it (found on 2026-12-24 by count-remains, whose picture of the body was once cut off at its lower edge). Now every piece falls
   over onto a flat side of its own outline. Every piece is painted alone here and its lowest pixel compared with the floor. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;window.__noFast=1;
 /* the game by its real loop, 60 pictures a second, with real keys */
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),down=k=>kev('keydown',k),up=k=>kev('keyup',k);
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}},hit=k=>{down(k);frames(1/60);up(k)},keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w,w2,o)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w2];SAVE.race=o&&o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];SAVE.dsel=0;DIFF=0;cleanSave();save();keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();P.hp=P.mh;P.st=P.ms};
 const empty=d=>{setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},d||{}));cut=null;gs.ev=null;fade=0;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=600;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.dg=2;P.srX=null;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0)};
 const cc=document.createElement('canvas');cc.width=700;cc.height=300;const cx=cc.getContext('2d',{willReadFrequently:true}),R={},cut0=scCut;draw=()=>{};
 /* the lowest pixel of one piece, in px under the floor (minus: above it); null when nothing of the boss is on it */
 const lowOf=(c,p)=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,700,300);onto(cx,()=>{cx.setTransform(1,0,0,1,350-c.x,200-c.y);scPcs(c,[p],1);cx.setTransform(1,0,0,1,0,0)});const d=cx.getImageData(0,0,700,300).data;let y=299,n=0;for(let i=d.length-1;i>=0;i-=4)if(d[i]>110)n++;if(n<12)return null;
  for(;y>=0;y--)for(let x=0;x<700;x++)if(d[(y*700+x)*4+3]>110)return y+1-200;return null};
 for(const w of ['count','warlord','archmage','golem','necro','duelist','champion'])for(let k=0;k<3;k++){fresh(0,1);const s=w==='count'?NS:+Object.keys(MINI).find(q=>MINI[q]===w);setupStage(s,routeOpts(s)[0]);cut=null;fade=0;P.hp=P.mh;let n=0;while(w==='count'&&B&&B.s==='intro'&&n++<900)step(1/120);
  const o=w==='count'?B:enemies.find(e=>e.mini);enemies=enemies.filter(e=>e===o);P.mh=P.hp=1e6;P.x=400;P.y=G;P.on=true;P.f=1;o.x=520;o.s='idle';if(w==='count')o.t=99;else{o.tm=9;o.y=G}
  let c=null,pcs=null;scCut=(a,b)=>{c=a;return pcs=cut0(a,b)};window.__noCamp=0;if(w==='count'){for(let i=0;i<40;i++){B.s='idle';B.t=99;step(1/120)}o.hp=0;check()}else{o.hp=1;hurtFoe(o,999,'H')}
  n=0;while(SCN&&n++<3600)step(1/120);scCut=cut0;window.__noCamp=1;SCN=null;PZ=null;
  const L=pcs?pcs.map(p=>lowOf(c,p)).filter(v=>v!==null):[];(R[w]=R[w]||[]).push({n:L.length,deep:L.length?Math.max(...L):99,high:L.length?Math.min(...L):-99})}
 out.data.pieces=R;const all=Object.entries(R);
 rec('the sword cuts all seven bosses into at least five pieces, three times each',all.length===7&&all.every(([k,l])=>l.length===3&&l.every(r=>r.n>=5)),R);
 rec('at the end no piece stands more than 3 px in the floor',all.every(([k,l])=>l.every(r=>r.deep<=3)),R);
 rec('and none hangs more than 5 px above it',all.every(([k,l])=>l.every(r=>r.high>=-5)),R);
 rec('no error',!window.__errs.length&&!scErr&&!oqErr,[window.__errs.slice(0,3),scErr,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

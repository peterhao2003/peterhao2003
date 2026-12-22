/* The trident as it is won. The owner, 2026-12-22: "could you imrpove the graphics of the trident when you first beat the hydra. i mean their's a animation of
   obtaining the trident so can you make it a exact replica of your trident". Checked: the three parts are the very drawing of the weapon in the hero's hand
   (put side by side they give the same picture, but for the splinters at the two breaks); what the Hydra's heads drop, the icon in its bar and the scene that
   joins them use them; in the scene the hero ends with the trident in the hand (drawn as the hand always holds it) while their own weapon hangs at its place;
   from everywhere in the hall, with every weapon, facing either way, swimming high up, the scene plays whole without an error, the hero stands on the sea
   floor inside the hall afterwards with their own weapon in the hand and the same weapons carried; Enter at any moment ends it the same way */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;window.__oqOn=1;const D1=out.data,r2=v=>Math.round(v*100)/100;let ts=performance.now();const tick=()=>{ts+=1000/60;hst=0;frame(ts)};
 /* ---- 1. the pieces and the weapon ---- */
 const Z=6,CW=150*Z,CH=44*Z,pic=fn=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;const t=T,tw=trTw;T=1.7;trTw=0;try{onto(c.getContext('2d'),()=>{g.setTransform(Z,0,0,Z,33*Z,CH/2);fn()})}finally{T=t;trTw=tw}return c.getContext('2d').getImageData(0,0,CW,CH).data};
 {const a=pic(()=>GXB[6]()),b=pic(()=>{for(let p=0;p<3;p++){g.save();g.translate(TRJM[p],0);trjPc(p,0);g.restore()}});let bad=0,far=0,big=0,n=0;
  for(let y=0;y<CH;y++)for(let x=0;x<CW;x++){const i=(y*CW+x)*4,X=x/Z-33;if(a[i+3]>8)n++;const dd=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3]);if(dd>24){bad++;if(Math.min(...TRJB.map(q=>Math.abs(X-q)))>4){far++;if(dd>150)big++}}}
  D1.same={painted:n,differs:bad,singleEdgePixelsElsewhere:far,ofThemBig:big};rec('the three parts put together are the picture of the weapon itself; only the splinters at the two breaks differ',n>9000&&far<60&&big===0&&bad<n*.05   /* far: single pixels on slanted edges, a rounding of the place it is painted at */,D1.same)}
 {const im=[0,1,2].map(p=>[0,1].map(k=>{const c=trjI(p,k),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0,l=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>99){n++;l+=d[i]+d[i+1]+d[i+2]}return{n,l:Math.round(l/Math.max(1,n))}}));D1.icons=im;rec('the bar shows each part, dark until it is taken',im.every(q=>q[0].n>500&&q[1].n>500&&q[0].l>q[1].l*1.6),im)}
 /* ---- 2. the scene ---- */
 const go=(w,q)=>{q=q||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;for(const k of [1,2,3,4,5,7])SAVE.wf[k]=1;SAVE.oq=q.again?7:3;if(q.again)SAVE.wf[6]=1;SAVE.wl=[w,w?0:1];if(q.race){SAVE.races=[q.race];SAVE.race=q.race}save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;setupStage(OQ_AT-1,oqDef(3));cut=null;gs.ev=null;fade=0;const b=gs.oqB;
  P.w=w;stats();P.srX=null;P.srGs=gs;P.hp=P.mh;last=ts;scErr='';oqErr='';const rest=n=>{for(let i=0;i<n;i++){b.st.cd=1e9;P.hp=P.mh;tick()}};P.x=1200;P.y=G;rest(40);
  for(let k=0;k<2;k++){const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');rest(170)}
  if(q.en)P.en[6]=q.en;const o=b.tg.find(z=>!z.dead&&!z.inv);window.__noCamp=0;OQF_ON=0;o.hp=1;hurtFoe(o,999,'H');let t=0;while(t++<600&&!cleared){P.x=q.x||1240;P.y=G-(q.up||0);P.vy=0;P.f=q.f||1;tick()}
  const s=SCN,r={on:!!s&&s.k==='oq',d:s&&s.d,wall:0,held:0,own:0,maxX:0,minX:1e9,tip:1e9};const wl=JSON.stringify(SAVE.wl);let n=0;
  while(SCN===s&&s&&r.wall<9){if(q.skip!==undefined&&s.t>=q.skip)D.enter=.15;tick();r.wall+=1/60;if(PZ&&PZ.w===6){r.held++;const p=fcW(PZ,96);r.maxX=Math.max(r.maxX,p.x);r.minX=Math.min(r.minX,p.x);r.tip=Math.min(r.tip,p.y);r.low=Math.max(r.low||0,p.y)}}
  r.wall=r2(r.wall);for(let i=0;i<20;i++)tick();r.err=scErr+oqErr;r.pz=!PZ&&!SCN;r.w=P.w===w;r.wl=JSON.stringify(SAVE.wl)===wl;r.y=r2(P.y);r.x=r2(P.x);r.on6=!!SAVE.wf[6]&&!!(SAVE.oq&4);r.hp=P.hp===P.mh;OQF_ON=1;window.__noCamp=1;return r};
 const good=r=>r.on&&r.err===''&&r.pz&&r.w&&r.wl&&r.on6&&r.hp&&r.x>=20&&r.x<=WW-20;
 const WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',7:"Storm's Rage"};
 for(const w of [0,1,2,3,4,5,7]){const r=D1['with '+WN[w]]=go(w);rec('with the '+WN[w]+' in the hand: the scene plays whole, the hero holds the trident, and has their own weapon back afterwards',good(r)&&r.held>60&&r.wall>=r.d-.05&&r.wall<r.d+.7&&r.y===G,r)}
 for(const [n,q] of [['at the left wall, facing left',{x:40,f:-1}],['at the right wall',{x:9999}],['swimming high up',{up:170}],['swimming high up, facing left',{up:120,f:-1,x:900}],['the sea race',{race:'fish'}],['a vampire',{race:'vampire'}],['a trident won again, enhanced at a forge',{again:1,en:5}]]){const r=D1[n]=go(0,q);rec(n+': the same, on the sea floor and inside the hall',good(r)&&r.held>60&&r.y===G,r)}
 {const r=D1['with sword'];rec('the whirl does not dip the trident into the sea floor, and all of it stays in the picture',r.low<=G+2&&r.tip>90,{low:r.low,tip:r.tip})}
 for(const k of [0,.5,1.9,2.4,3.2,3.7,4.6,5.3]){const r=D1['Enter at '+k]=go(1,{skip:k,up:k<1?90:0});rec('Enter after '+k+' s ends it at once and leaves everything in order',good(r)&&r.wall<k+.6,r)}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

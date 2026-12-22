/* The hero's finishing moves on the three sea bosses (oqf). The owner, 2026-12-22: "claude also make a kill animation for all weapons for the sea bosses".
   Checked, all nine weapons on the Bell Crab, the Sea Serpent and the Hydra: the last blow begins the weapon's own scene (its name is written, the world goes
   dark, one great blow falls), without an error, not longer than 5.6 s for the player; behind the curtain of bubbles the beast's own defeat follows and the
   level goes on as it always did (won, or the next dive); the beast is drawn again, the Hydra's last head is back on its neck, and nothing of the beast's
   state has changed by being painted; the hero stays inside the level and keeps his health. Enter skips the finishing move and the beast's own scene
   follows; with OQF_ON 0, or with scenes off, everything is as before */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;window.__oqOn=1;const D1=out.data,r2=v=>Math.round(v*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:"Storm's Rage",fists:'bare fists'},KY=['crab','serp','hydra'],NM=['the Bell Crab','the Sea Serpent','the Hydra'];let ts=performance.now();
 const tick=()=>{ts+=1000/60;hst=0;frame(ts)};
 const flat=o=>{const r={};for(const k of Object.keys(o)){const v=o[k];if(typeof v==='number')r[k]=Math.round(v*1e4)/1e4;else if(typeof v==='string'||typeof v==='boolean')r[k]=v}return JSON.stringify(r)};
 /* sea level L with weapon w, the beast at rest, one blow from its end (of the Hydra, two heads are gone); q: x, up, off */
 const go=(L,w,q)=>{q=q||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;const b=gs.oqB;
  P.w=w==='fists'?4:w;stats();P.srX=null;P.srGs=gs;P.x=L===3?1250:(q.x||420);P.y=G;P.on=true;P.f=1;P.hp=P.mh;last=ts;const rest=n=>{for(let i=0;i<n;i++){b.st.cd=1e9;P.hp=P.mh;tick()}};rest(L===2?100:40);
  if(L===3)for(let k=0;k<2;k++){const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');rest(170)}
  P.x=L===3?1290:P.x;P.y=G-(q.up||0);if(w==='fists')P.dg=0;if(q.hide){P.x=gs.oqPil[1].x;D.h=.15;K.h=1;rest(30);K.h=0}const h0=P.hp;window.__hid=P.oqHid|0;scErr='';oqErr='';window.__noCamp=q.off?1:0;OQF_ON=q.on===0?0:1;const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');return{b,h0}};
 const play=(L,w,q)=>{const {b,h0}=go(L,w,q),s=SCN,r={hid0:window.__hid,hid1:P.oqHid|0,sea:!!(s&&s.sea),name:'',dark:0,blow:0,wall:0};let st0=null;
  if(r.sea){r.on=b.oqfOn;while(SCN===s&&r.wall<12){tick();r.wall+=1/60;const e=s.ep;if(e){r.dark=Math.max(r.dark,e.dk);if(e.tt)r.name=e.tt.s;if(e.im)r.blow=1}if(q&&q.skip&&s.t>=q.skip)D.enter=.15}}
  r.wall=r2(r.wall);r.dark=r2(r.dark);r.after=!!(SCN&&SCN.k==='oq'&&!SCN.sea);r.offNow=b.oqfOn||0;if(L===3){const h=b.st.hd[2];r.head=[h.m,h.att,h.gone||0].join()}r.curt=OQFC.t>=0;r.x=r2(P.x);r.ww=WW;r.hp=P.hp>=h0;r.err=scErr+oqErr;
  const on=()=>cleared||gs.oqB!==b||!!cut;let t=0;while((SCN||!on())&&t<14&&mode==='play'){P.hp=P.mh;tick();t+=1/60}for(let i=0;i<30;i++)tick();r.won=on();r.err2=scErr+oqErr;r.mode=mode;r.curt2=OQFC.t>=0;OQF_ON=1;window.__noCamp=1;return r};
 for(let L=1;L<=3;L++)for(const w of [0,1,2,3,4,5,6,7,'fists']){const r=D1[KY[L-1]+' '+WN[w]]=play(L,w);
  rec(NM[L-1]+' finished with the '+WN[w]+': the weapon\'s own scene, then the beast\'s own death, and the way goes on',r.sea&&r.name.length>5&&r.dark>=.7&&r.blow&&r.err===''&&r.err2===''&&r.wall<=5.6&&r.after&&r.curt&&!r.curt2&&!r.offNow&&(L<3||r.head==='2,1,0')&&r.x>=20&&r.x<=r.ww-20&&r.hp&&r.won&&r.mode==='play',r)}
 for(const [L,q,n] of [[1,{x:60},'beside the left wall'],[2,{x:940},'beside the right wall'],[1,{up:150},'swimming high above it'],[3,{up:120},'swimming beside its heads']]){const r=D1['case '+n]=play(L,2,q);rec(NM[L-1]+', the hero '+n+': no error, and the hero stays in the level',r.sea&&r.err===''&&r.err2===''&&r.x>=20&&r.x<=r.ww-20&&r.won,r)}
 /* the beast dies of a burn while the hero hides behind a pillar: they step out of hiding for the finish */
 {const q=play(1,5,{hide:1});D1.hidden=q;rec('the hero hiding when the beast dies: they step out, finish it, and are not hiding afterwards',q.hid0===1&&q.sea&&q.hid1===0&&q.err===''&&q.won,q)}
 /* painting the beast changes nothing of it */
 for(let L=1;L<=3;L++){const {b}=go(L,5,{off:1,on:0}),a=[flat(b.st),L===3?b.st.hd.map(flat).join():'',JSON.stringify(OQH.NK),Array.from(OQS_SX).join(),shake].join('#'),p=oqfPic(b),c=[flat(b.st),L===3?b.st.hd.map(flat).join():'',JSON.stringify(OQH.NK),Array.from(OQS_SX).join(),shake].join('#');
  const d=p.cv.getContext('2d').getImageData(0,0,p.cv.width,p.cv.height).data;let n=0,y0=1e9;for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>60){n++;y0=Math.min(y0,(k/p.cv.width)|0)}rec(NM[L-1]+': its picture is a whole beast, inside its frame, and painting it leaves it as it was',a===c&&n>4000&&y0>1,{same:a===c,n,y0})}
 {const r=play(1,5,{skip:1});rec('Enter in the finishing move: it ends at once and the beast\'s own scene follows',r.sea&&r.wall<2.2&&r.after&&r.won&&r.err===''&&!r.offNow,r)}
 {const r=play(1,5,{on:0});rec('OQF_ON 0: only the beast\'s own scene, as before',!r.sea&&r.after&&r.won,r)}
 {const {b}=go(2,5,{off:1});rec('scenes off: no scene, the beast beaten at once',!SCN&&!!b.dead,{s:!!SCN})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

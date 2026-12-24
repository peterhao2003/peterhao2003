/* The hero's finishing moves on the three sea bosses (oqk). The owner, 2026-12-24: "can you add diffrent fishers for underwater enimes for all weapons?"
   Checked, all nine weapons on the Bell Crab, the Sea Serpent and the Hydra: the last blow begins a scene of the weapon's own, made for the sea (nine names,
   none of them a scene of the land), without an error, not longer than 6.4 s for the player; the beast itself plays in it and nothing else draws it; no small
   bubbles hang over it; at its end a wave covers the whole picture, and behind it the beast's own defeat follows and the level goes on as it always did (won,
   or the next dive); the beast is drawn again, the Hydra's last head is back on its neck; painting the scene changes nothing of the beast's state and throws
   no dice; the hero stays inside the level, keeps health and weapon, and the wind has left the cape. No scene flashes more than three times in a second
   (quickly flashing light can harm people). Enter skips the finishing move and the beast's own scene follows; with OQF_ON 0, or with scenes off, everything
   is as before */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;window.__oqOn=1;const D1=out.data,r2=v=>Math.round(v*100)/100,WN={0:'sword',1:'spear',2:'axe',3:'bow',4:'daggers',5:'rapier',6:'trident',7:"Storm's Rage",fists:'bare fists'},WL=[0,1,2,3,4,5,6,7,'fists'],NM=['the Bell Crab','the Sea Serpent','the Hydra'];let ts=performance.now();
 const tick=()=>{ts+=1000/60;hst=0;frame(ts)};
 const flat=o=>{const r={};for(const k of Object.keys(o)){const v=o[k];if(typeof v==='number')r[k]=Math.round(v*1e4)/1e4;else if(typeof v==='string'||typeof v==='boolean')r[k]=v}return JSON.stringify(r)};
 const state=(b,L)=>[flat(b.st),L===3?b.st.hd.map(flat).join():'',JSON.stringify(OQH.NK),Array.from(OQS_SX).join(),Array.from(OQS_SY).join(),b.dead?1:0].join('#');
 /* who paints the beast, and how often */
 let drawn=0,other=0;{const o0=oqkBeast,v0=oqvBDraw;oqkBeast=function(c){if(c.q.al>0)drawn++;return o0(c)};oqvBDraw=function(b,k){if(!b.oqfOn)other++;return v0(b,k)}}
 /* how much of the picture the wave leaves open: painted alone over a loud ground */
 const open=()=>{const m=cv.getContext('2d'),t=OQKV.t;m.save();m.setTransform(1,0,0,1,0,0);m.globalAlpha=1;m.fillStyle='#ff00ff';m.fillRect(0,0,cv.width,cv.height);m.setTransform(cv.width/W,0,0,cv.height/H,0,0);const d0=DT;DT=0;try{oqkWave()}finally{DT=d0;OQKV.t=t}m.restore();const d=m.getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=0;i<d.length;i+=16)if(d[i]>250&&d[i+1]<5&&d[i+2]>250)n++;return n};
 /* flashing light: the picture in 16 x 9 fields, how bright each is. A turn: a quarter of them or more get brighter (or darker) by a tenth at the same moment,
    seen in a field that is not bright already, and twice as many as turn the other way (or it is only something that moves); two turns are one flash */
 const lc=document.createElement('canvas');lc.width=16;lc.height=9;const lx=lc.getContext('2d',{willReadFrequently:true}),lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
 const eye=()=>{const F=Array.from({length:144},()=>({lo:null,hi:null,dir:0})),E=[];return{see(t){lx.drawImage(cv,0,0,16,9);const d=lx.getImageData(0,0,16,9).data;let up=0,dn=0;F.forEach((f,i)=>{const v=.2126*lin(d[i*4])+.7152*lin(d[i*4+1])+.0722*lin(d[i*4+2]);if(f.lo===null){f.lo=f.hi=v;return}
    if(f.dir>=0){if(v>f.hi)f.hi=v;if(f.hi-v>=.1&&v<.8){dn++;f.dir=-1;f.lo=v}}if(f.dir<=0){if(v<f.lo)f.lo=v;if(v-f.lo>=.1&&f.lo<.8){up++;f.dir=1;f.hi=v}}});E.push([t,up,dn])},
   turns(){const Q=[];for(let k=0;k<E.length;k++){let u=0,d=0;for(let m=Math.max(0,k-2);m<=k;m++){u+=E[m][1];d+=E[m][2]}const c=u>=36&&u>d*2?1:d>=36&&d>u*2?-1:0;if(c&&(!Q.length||Q[Q.length-1][1]!==c))Q.push([Math.round(E[k][0]*100)/100,c])}return Q},
   worst(){const Q=this.turns();let w=0;for(const q of Q)w=Math.max(w,Q.filter(z=>z[0]>=q[0]&&z[0]<q[0]+1).length/2);return w}}};
 /* sea level L with weapon w, the beast at rest, one blow from its end (of the Hydra, two heads are gone); q: x, up, off */
 const go=(L,w,q)=>{q=q||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0;setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;const b=gs.oqB;
  P.w=w==='fists'?4:w;stats();P.srX=null;P.srGs=gs;P.x=L===3?1250:(q.x||420);P.y=G;P.on=true;P.f=1;P.hp=P.mh;last=ts;const rest=n=>{for(let i=0;i<n;i++){b.st.cd=1e9;P.hp=P.mh;tick()}};rest(L===2?100:40);
  if(L===3)for(let k=0;k<2;k++){const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');rest(170)}
  P.x=L===3?1290:P.x;P.y=G-(q.up||0);if(w==='fists')P.dg=0;if(q.hide){P.x=gs.oqPil[1].x;D.h=.15;K.h=1;rest(30);K.h=0}const h0=P.hp;window.__hid=P.oqHid|0;scErr='';oqErr='';window.__noCamp=q.off?1:0;OQF_ON=q.on===0?0:1;const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');return{b,h0}};
 const play=(L,w,q)=>{q=q||{};const {b,h0}=go(L,w,q),s=SCN,w0=P.w,r={hid0:window.__hid,hid1:P.oqHid|0,sea:!!(s&&s.sea),name:'',dark:0,wall:0,out:0,air:0,same:1,free:-1,flash:0};let n=0,nd=0;const E=q.eye?eye():null;
  if(r.sea){r.on=b.oqfOn;while(SCN===s&&r.wall<12){drawn=other=0;tick();n++;r.wall+=1/60;if(SCN===s){if(drawn)nd++;if(other)r.out++}else{r.free=OQKV.t>=0?open():-1;break}const e=s.ep;if(e){r.dark=Math.max(r.dark,e.dk);if(e.tt)r.name=e.tt.s}if(n>2)r.air=Math.max(r.air,wtBub.length);if(E)E.see(r.wall);
    if(q.look&&n%23===5){const a=state(b,L),x0=Math.random;let dice=0;Math.random=()=>{dice++;return x0()};try{s.bk();s.fr()}finally{Math.random=x0}if(a!==state(b,L)||dice)r.same=0}
    if(q.skip&&s.t>=q.skip)D.enter=.15}}
  r.wall=r2(r.wall);r.dark=r2(r.dark);r.seen=r2(nd/Math.max(1,n));if(E)r.flash=E.worst();r.wind=P.gxWd||0;r.w=P.w===w0;r.after=!!(SCN&&SCN.k==='oq'&&!SCN.sea);r.offNow=b.oqfOn||0;if(L===3){const h=b.st.hd[2];r.head=[h.m,h.att,h.gone||0].join()}r.wave=OQKV.t>=0;r.x=r2(P.x);r.y=r2(G-P.y);r.ww=WW;r.hp=P.hp>=h0;r.err=scErr+oqErr;
  const on=()=>cleared||gs.oqB!==b||!!cut;let t=0;while((SCN||!on())&&t<14&&mode==='play'){P.hp=P.mh;tick();t+=1/60}for(let i=0;i<30;i++)tick();r.won=on();r.err2=scErr+oqErr;r.mode=mode;r.wave2=OQKV.t>=0;OQF_ON=1;window.__noCamp=1;return r};
 const well=(r,L)=>r.sea&&r.err===''&&r.err2===''&&r.wall>=3.4&&r.wall<=6.4&&!r.after&&r.wave&&!r.wave2&&!r.offNow&&(L<3||r.head==='2,0,0')&&r.x>=20&&r.x<=r.ww-20&&r.y>=-1&&r.y<=G&&r.hp&&r.w&&r.won&&r.mode==='play',names={};
 for(let L=1;L<=3;L++)for(const w of WL){const r=D1[L+' '+WN[w]]=play(L,w,{look:1,eye:1});(names[w]=names[w]||new Set).add(r.name);
  rec(NM[L-1]+' finished with the '+WN[w]+': a scene of its own, no second death after it (the Hydra: the trident scene), and the way goes on',well(r,L)&&r.name.length>5&&r.dark>=.7,r);
  rec('... the beast itself plays in it, nothing else draws it, no bubbles, no wind left',r.seen>=.6&&!r.out&&!r.air&&!r.wind,{seen:r.seen,out:r.out,air:r.air,wind:r.wind});
  rec('... the wave covers the whole picture when the scene is over',r.free===0,{open:r.free});
  rec('... painting it changes nothing of the beast and throws no dice',r.same===1,r.same);
  rec('... no more than three flashes in a second',r.flash<=3,r.flash)}
 {const all=WL.map(w=>[...names[w]]);D1.names=all.map(a=>a.join('/'));rec('nine weapons, nine scenes: every weapon has one name on all three beasts, and none twice',all.every(a=>a.length===1)&&new Set(all.map(a=>a[0])).size===9,all);
  /* the scenes of the land bear other names */
  const src=[...document.scripts].map(s=>s.textContent).find(t=>t.includes('const OQKS=')),land=src.slice(0,src.indexOf('const OQKS=')),twice=all.map(a=>a[0]).filter(n=>land.includes("'"+n+"'"));rec('none of them is a scene of the land',!twice.length,twice);
  const a=src.indexOf('/* ================= oqk:'),z=src.indexOf('/* ---------- sound controls:',a),k=src.slice(a,z);rec('the painters of the sea scenes have no dice, read no pictures and blur nothing',a>0&&z>a&&!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(k),k.match(/\brnd\(|Math\.random|getImageData|shadowBlur/g))}
 /* odd places: beside a wall, far above the floor */
 [[1,{x:60},'beside the left wall',[2,5]],[2,{x:940},'beside the right wall',[0,3]],[1,{x:940},'beside the right wall',['fists',7]],[1,{up:150},'swimming high above it',[1,6]],[3,{up:120},'swimming beside its heads',[4]]].forEach(([L,q,n,ws])=>{for(const w of ws){const r=D1[L+' '+WN[w]+' '+n]=play(L,w,q);rec(NM[L-1]+', '+WN[w]+', the hero '+n+': no error, and the hero stays in the level',well(r,L)&&r.free===0,r)}});
 /* the beast dies of a burn while the hero hides behind a pillar: they step out of hiding for the finish */
 {const q=play(1,5,{hide:1});D1.hidden=q;rec('the hero hiding when the beast dies: they step out, finish it, and are not hiding afterwards',q.hid0===1&&q.sea&&q.hid1===0&&q.err===''&&q.won,q)}
 {const r=play(1,5,{skip:1});rec('Enter in the finishing move: it ends at once, no second death follows, the level is won',r.sea&&r.wall<2.2&&!r.after&&r.won&&r.err===''&&!r.offNow&&!r.wave&&!r.wind,r)}
 {const r=play(3,1,{skip:2});rec('Enter while the hero and the Hydra are high above the sea: both are back in their place',r.sea&&r.wall<4&&!r.after&&r.won&&r.err===''&&!r.offNow&&r.head==='2,0,0'&&r.y>=-1&&r.y<=G,r)}
 {const r=play(1,5,{on:0});rec('OQF_ON 0: only the beast\'s own scene, as before',!r.sea&&r.after&&r.won,r)}
 {const {b}=go(2,5,{off:1});rec('scenes off: no scene, the beast beaten at once',!SCN&&!!b.dead,{s:!!SCN})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

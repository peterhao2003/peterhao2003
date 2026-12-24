/* The finishing moves of the trident, Storm's Rage and bare fists, drawn (fw). The owner, 2026-12-25: "can you improve the kill animations for all weapons
   further?", "i want it to be dramatic. for all finishers including land and bosses". Checked here, for the three on Gorrak and the Count and on the three
   sea beasts: the scene plays without an error and is not longer for the player than it was (6.4 s; the Count's 6.6 s: bare fists on him took 6.53 s
   before this work); no light flashes more than twice in a second (the eye of ocean-finishers.js); the white rings, the blown sparks and the speed lines
   are gone after the great blow, and the picture is never turned into its negative; the new painters hold no dice */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;window.__oqOn=1;const D1=out.data,r2=v=>Math.round(v*100)/100,WN={6:'trident',7:'storm',fists:'fists'},arm=w=>{P.w=w==='fists'?4:w;stats();P.dg=w==='fists'?0:2;P.fst=w==='fists'};let ts=performance.now();
 const fr=()=>{ts+=1000/60;hst=0;frame(ts)};
 const lc=document.createElement('canvas');lc.width=16;lc.height=9;const lx=lc.getContext('2d',{willReadFrequently:true}),lin=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
 const eye=()=>{const F=Array.from({length:144},()=>({lo:null,hi:null,dir:0})),E=[];return{see(t){lx.drawImage(cv,0,0,16,9);const d=lx.getImageData(0,0,16,9).data;let up=0,dn=0;F.forEach((f,i)=>{const v=.2126*lin(d[i*4])+.7152*lin(d[i*4+1])+.0722*lin(d[i*4+2]);if(f.lo===null){f.lo=f.hi=v;return}
    if(f.dir>=0){if(v>f.hi)f.hi=v;if(f.hi-v>=.1&&v<.8){dn++;f.dir=-1;f.lo=v}}if(f.dir<=0){if(v<f.lo)f.lo=v;if(v-f.lo>=.1&&f.lo<.8){up++;f.dir=1;f.hi=v}}});E.push([t,up,dn])},
   turns(){const Q=[];for(let k=0;k<E.length;k++){let u=0,d=0;for(let m=Math.max(0,k-2);m<=k;m++){u+=E[m][1];d+=E[m][2]}const c=u>=36&&u>d*2?1:d>=36&&d>u*2?-1:0;if(c&&(!Q.length||Q[Q.length-1][1]!==c))Q.push([Math.round(E[k][0]*100)/100,c])}return Q},
   worst(){const Q=this.turns();let w=0;for(const q of Q)w=Math.max(w,Q.filter(z=>z[0]>=q[0]&&z[0]<q[0]+1).length/2);return w}}};
 const base=()=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.oq=7;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const land=(w,who)=>{base();const cnt=who==='count';let o;if(cnt){setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[]}else{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null}
  gs.ev=null;eshots=[];zones=[];fade=0;P.x=cnt?430:440;P.y=G;P.on=true;P.vy=0;P.f=1;last=ts;arm(w);if(cnt){B.x=560;for(let i=0;i<20;i++){B.s='idle';B.t=99;fr()}o=B}else{o=enemies.find(e=>e.mini);enemies=[o];o.x=520;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;o.f=-1}
  flash=0;shake=0;hst=0;window.__noCamp=0;scErr='';arm(w);P.act='H';if(cnt){B.hp=0;check()}else{o.hp=1;o.hf=0;hurtFoe(o,999,'H')}hst=0};
 const sea=(L,w)=>{base();setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;const b=gs.oqB;arm(w);P.srX=null;P.srGs=gs;P.x=L===3?1250:420;P.y=G;P.on=true;P.f=1;P.hp=P.mh;last=ts;const rest=n=>{for(let i=0;i<n;i++){b.st.cd=1e9;P.hp=P.mh;fr()}};rest(L===2?100:40);
  if(L===3)for(let k=0;k<2;k++){const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H');rest(170)}if(L===3)P.x=1290;scErr='';oqErr='';window.__noCamp=0;arm(w);P.act='H';const o=b.tg.find(z=>!z.dead&&!z.inv);o.hp=1;hurtFoe(o,999,'H')};
 /* one scene to its end: seconds for the player, flashes, what lay about after the blow, the negative, the dice thrown */
 const play=(go,E)=>{let r;try{go();const s=SCN;r={scene:!!s,wall:0,flash:0,rings:0,lines:0,storm:0,neg:0,blows:0};let im=null;
   while(SCN&&SCN===s&&r.wall<12){fr();r.wall+=1/60;const e=s.ep;if(!e||SCN!==s)continue;if(E)E.see(r.wall);if(e.im&&e.im!==im){im=e.im;r.blows++}if(e.im){if(e.im.t<.075&&!e.calm)r.neg++;r.rings=Math.max(r.rings,rings.length);r.lines=Math.max(r.lines,e.ln.length);r.storm=Math.max(r.storm,e.st.filter(p=>p.k==='spark'||p.k==='ember'||p.k==='ash').length)}}
   r.wall=r2(r.wall);if(E)r.flash=E.worst();r.err=scErr+oqErr}finally{}window.__noCamp=1;for(let i=0;i<30&&SCN;i++){D.enter=.15;fr()}return r};
 for(const w of [6,7,'fists']){for(const who of ['warlord','count']){const r=D1[WN[w]+' '+who]=play(()=>land(w,who),eye()),nm=(who==='count'?'the Count':'Gorrak')+' finished with the '+WN[w];
   rec(nm+': the scene plays whole, without an error, within its time',r.scene&&r.err===''&&r.wall>=3.4&&r.wall<=(who==='count'?6.6:6.4)&&r.blows>=1,r);
   rec('... no more than two flashes in a second',r.flash<=2,r.flash);
   rec('... after the great blow no white rings, no blown sparks, no speed lines, no negative of the picture',r.rings===0&&r.lines===0&&r.storm===0&&r.neg===0,r)}
  for(let L=1;L<=3;L++){const r=D1[WN[w]+' sea '+L]=play(()=>sea(L,w),eye()),nm='sea beast '+L+' finished with the '+WN[w];
   rec(nm+': the scene plays whole, without an error, within 6.4 s',r.scene&&r.err===''&&r.wall>=3.4&&r.wall<=6.4,r);
   rec('... no more than two flashes in a second',r.flash<=2,r.flash);
   rec('... no speed lines left after a blow, no negative of the picture',r.lines===0&&r.neg===0,r)}}
 {const src=[...document.scripts].map(s=>s.textContent).find(t=>t.includes('function fwLumps')),a=src.indexOf('/* ================= fw:'),z=src.indexOf('/* ===== FIN[6], the trident:',a),k=src.slice(a,z);rec('the fw painters have no dice, read no pictures and blur nothing',a>0&&z>a&&!/\brnd\(|Math\.random|getImageData|shadowBlur|drR\(/.test(k),k.match(/\brnd\(|Math\.random|getImageData|shadowBlur/g))}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

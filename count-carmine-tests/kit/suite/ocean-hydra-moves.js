/* ocean-hydra-moves: the Hydra's new moves of 2026-12-22 (the owner: "give the hydra more dramatic move effects, moves", "make the hitbox match the
   dramatic effects"): the frenzy, the tail out of the sea floor, the whirlpool, the geysers, the rage of the last head. Each one can be answered by the
   slowest hero who has just begun the longest heavy swing; what is seen is what hurts: a wave, a beam, a roar hurts where its picture is at that moment,
   and only once; and the effects only draw. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__oqOn=1;window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const ocean=(d,pre)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(3));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;gs.oqB.st.cd=1e9;gs.oqB.st.in=1;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const over=w=>!!w.done&&!(w.last>0),all=l=>l.every(over);
 /* head i awake, the heads before it gone; the slowest hero there is (97 px a second) with the slowest weapon at x, y */
 const at=(i,x,y,slow)=>{const b=ocean(2,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[2]});for(let k=0;k<i;k++){b.tg[k].hp=1;hurtFoe(b.tg[k],5,'X')}gs.oqDr=[];b.st.cd=1e9;for(const h of b.st.hd)h.rr=h.wk=0;
  P.w=2;stats();if(slow)P.spd=97.1/wtSpd();P.x=x;P.y=y===undefined?G:y;P.vy=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;return b};
 const swingH=()=>{press('r');run(.05);rel('r')};
 /* ---- 1. all of them are in the fight ---- */
 {const inPat=new Set([].concat(...OQH.PAT,OQH.RAGE)),A=Object.keys(OQH.A);
  rec('every attack of the table is used, and each has its two sounds ('+A.join(', ')+')',A.length===13&&[...inPat].every(k=>A.includes(k))&&A.filter(k=>!inPat.has(k)).sort().join()==='sweep,tail,whirl'&&A.every(k=>SFX['oqh_'+OQH.A[k].f+'_wind']&&SFX['oqh_'+OQH.A[k].f+'_hit'])&&!!SFX.oqh_rage,{A,p:[...inPat]});
  rec('no attack repeats at once, also from the end of a loop to its beginning',[...OQH.PAT,OQH.RAGE].every(p=>p.every((k,i)=>k!==p[(i+1)%p.length])),{p:OQH.PAT,r:OQH.RAGE})}
 /* ---- 2. the frenzy ---- */
 {let b=at(0,1384,G,1);oqhGo(b,b.st.hd[0],'frenzy');let l=gs.oqW.slice();swingH();const a0=P.act;press('f');run(6,()=>all(l));rel('f');keys();
  rec('frenzy: three blue bites; begun together with the longest heavy swing, a held block still takes all three',a0==='H'&&l.length===3&&l.every(w=>w.k==='w'&&(w.res===3||w.res===2))&&P.hp===P.mh&&P.st>0,{a0,res:l.map(w=>w.res),st:P.st});
  b=at(0,1384);oqhGo(b,b.st.hd[0],'frenzy');l=gs.oqW.slice();run(6,()=>{if(!l[0].done&&l[0].t<.1&&!K.f)press('f');return !!l[0].done});rel('f');const hp=P.hp;run(2.5,()=>{P.hurt=0});
  rec('frenzy: a parry of the first bite dazes the head, and the other two do not come',l[0].res===2&&b.st.hd[0].daze>0||l[0].res===2&&l[1].res===0&&l[2].res===0&&P.hp===hp,{res:l.map(w=>w.res),daze:b.st.hd[0].daze})}
 /* ---- 3. the tail ---- */
 {let b=at(0,1200,G,1);oqhGo(b,b.st.hd[0],'tail');let w=gs.oqW[0],x0=0;swingH();const a0=P.act;run(5,()=>{if(over(w))return true;if(!P.act)K.a=1});keys();
  rec('tail: out of a heavy swing the slowest hero swims aside in time',a0==='H'&&w.res===0&&P.hp===P.mh,{a0,res:w.res,x:P.x,wx:w.x+w.w/2});
  b=at(0,1200);oqhGo(b,b.st.hd[0],'tail');w=gs.oqW[0];run(.4,()=>{P.x=1100});x0=w.x+w.w/2;run(1,()=>{P.x=1000});const x1=w.x+w.w/2;
  rec('tail: the bulge runs after the hero for '+OQH.A.tail.fol+' s, then its place stands',Math.abs(x0-1100)<2&&Math.abs(x1-1000)<2&&(run(.8,()=>{P.x=1300}),w.x+w.w/2===x1),{x0,x1,x2:w.x+w.w/2});
  b=at(0,1200);oqhGo(b,b.st.hd[0],'tail');w=gs.oqW[0];run(5,()=>{P.x=1200;P.y=G;P.vy=0;return over(w)});rec('tail: a hero who stays is hit',w.res===1,{res:w.res});
  b=at(0,1200);oqhGo(b,b.st.hd[0],'tail');w=gs.oqW[0];run(5,()=>{P.x=1200;P.y=G-OQH.A.tail.h-8;P.vy=0;return over(w)});rec('tail: high above its blade nothing is hit',w.res===0,{res:w.res})}
 /* ---- 4. the whirlpool ---- */
 {let b=at(1,1000,G-60,1);oqhGo(b,b.st.hd[1],'whirl');let w=gs.oqW[0];swingH();const a0=P.act,d0=Math.hypot(w.x-P.x,w.y-P.y+26);run(6,()=>{if(over(w))return true;if(!P.act)K[w.x>P.x?'a':'d']=1});keys();
  rec('whirlpool: out of a heavy swing the slowest hero swims away from it against its pull',a0==='H'&&w.res===0&&P.hp===P.mh&&d0<OQH.A.whirl.R,{a0,res:w.res,d0,d1:Math.hypot(w.x-P.x,w.y-P.y+26)});
  b=at(1,1000,G-60);oqhGo(b,b.st.hd[1],'whirl');w=gs.oqW[0];const s0=Math.abs(w.x-P.x);run(2.5,()=>{P.vy=0});const s1=Math.abs(w.x-P.x);rec('it draws in a hero who does nothing ('+s0.toFixed(0)+' to '+s1.toFixed(0)+' px in 2.5 s)',s1<s0-60,{s0,s1});
  b=at(1,OQH.PIL[3]);oqhGo(b,b.st.hd[1],'whirl');w=gs.oqW[0];press('h');run(.1);rel('h');const h0=!!P.oqHid,x0=P.x;run(2);rec('a hero who holds on to a pillar is not drawn in',h0&&Math.abs(P.x-x0)<.5,{h0,x0,x:P.x});
  b=at(1,1000);oqhGo(b,b.st.hd[1],'whirl');w=gs.oqW[0];let far=0;for(const q of [w.x+w.r+14,w.x-w.r-14]){b=at(1,1000);oqhGo(b,b.st.hd[1],'whirl');const v=gs.oqW[0];run(6,()=>{P.x=q;P.y=v.y+26;P.vy=0;return over(v)});if(v.res)far++}
  rec('it bursts exactly as large as it looks: just outside its rim nobody is hurt',far===0,{far});
  b=at(1,1000);oqhGo(b,b.st.hd[1],'whirl');w=gs.oqW[0];run(6,()=>{P.x=w.x+w.r-6;P.y=w.y+26;P.vy=0;return over(w)});rec('and just inside it one is hurt',w.res===1,{res:w.res})}
 /* ---- 5. the geysers ---- */
 {let b=at(2,1100,G,1);oqhGo(b,b.st.hd[2],'geyser');const l=gs.oqW.slice(),r0=l.filter(w=>w.row===0),r1=l.filter(w=>w.row===1);swingH();const a0=P.act;
  const safe=(r,x)=>r.every(w=>x+10<=w.x-3||x-10>=w.x+w.w+3);
  run(6,()=>{if(all(l))return true;if(P.act)return;const r=r0.some(w=>!over(w))?r0:r1;K.a=K.d=0;if(safe(r,P.x))return;let best=null;for(let x=20;x<OQH.XR;x+=4)if(safe(r,x)&&(best===null||Math.abs(x-P.x)<Math.abs(best-P.x)))best=x;K[best>P.x?'d':'a']=1});keys();
  rec('geysers: out of a heavy swing the slowest hero swims into the gap, and into the next one for the second row',a0==='H'&&r0.length>=5&&r1.length>=5&&l.every(w=>w.res===0)&&P.hp===P.mh,{a0,n:[r0.length,r1.length],hit:l.filter(w=>w.res).length});
  rec('the second row stands in the gaps of the first',r1.every(w=>r0.every(v=>Math.abs(v.x-w.x)>=OQH.A.geyser.w)),{});
  b=at(2,1100);oqhGo(b,b.st.hd[2],'geyser');const m=gs.oqW.slice();run(6,()=>{P.x=1100;P.y=G;P.vy=0;return all(m)});rec('a hero who stays where they are is hit by the first row and not by the second',m.filter(w=>w.res===1).length===1&&m.find(w=>w.res===1).row===0,{r:m.filter(w=>w.res).map(w=>w.row)})}
 /* ---- 6. what is seen is what hurts: the wave, the beam and the roar travel ---- */
 {const when=(i,k,x,y)=>{const b=at(i,x,y);oqhGo(b,b.st.hd[i],k);const w=gs.oqW[0];let t=null,t0=null;run(7,()=>{P.x=x;P.y=y;P.vy=0;if(w.done&&t0===null)t0=b.t;if(w.res&&t===null)t=b.t-t0;return over(w)});return{t,res:w.res}};
  const n=when(0,'sweep',1440,G),f=when(0,'sweep',1000,G);rec('the wave hits a hero near the beast at once and a hero far away later ('+(f.t||0).toFixed(2)+' s)',n.res===1&&f.res===1&&n.t<.06&&f.t>.15,{n,f});
  const b2=at(0,1000,G);oqhGo(b2,b2.st.hd[0],'sweep');{const w=gs.oqW[0];run(4,()=>!!w.done);const up=!w.res;run(1,()=>{P.x=1000;P.y=G-150;P.vy=0;return over(w)});rec('a hero who is above it when it comes by is not hit, although it has gone off before',up&&w.res===0,{up,res:w.res})}
  const n1=when(2,'hide',1440,G-40),f1=when(2,'hide',60,G-40);rec('the roar runs out from its mouth: far away it comes later',n1.res===1&&f1.res===1&&f1.t>n1.t+.1,{n1,f1});
  const b3=at(0,1400,G);oqhGo(b3,b3.st.hd[0],'sweep');{const w=gs.oqW[0];let hits=0,hp=P.hp;run(4,()=>{P.x=1400;P.y=G;P.vy=0;if(P.hp<hp){hits++;hp=P.hp}P.hurt=0;return over(w)});rec('a hit that lasts hurts once only, also when nothing protects the hero after it',hits===1,{hits})}}
 /* ---- 7. the rage of the last head ---- */
 {const b=at(2,1300);const h=b.st.hd[2],o=h.o;P.hurt=0;b.st.cd=.5;o.hp=o.mh*(OQH.RAGEAT+.05);run(.2,()=>{P.hp=P.mh});const calm=!b.st.rage;run(9,()=>{P.hp=P.mh;P.hurt=1;return !h.a});b.st.cd=1e9;o.hp=o.mh*(OQH.RAGEAT-.02);run(.1,()=>{P.hp=P.mh});const on=b.st.rage===1&&h.rr>0,n0=h.n;
  const seen=[];b.st.cd=OQH.RR+.4;run(40,()=>{P.hp=P.mh;P.hurt=1;if(h.a&&seen[seen.length-1]!==h.a.f&&(!seen.o||seen.o!==h.a)){seen.o=h.a;seen.push(h.a.f)}return seen.length>=4});
  rec('below '+Math.round(OQH.RAGEAT*100)+'% of its health the last head roars once and then fights in its rage ('+seen.join(', ')+')',calm&&on&&n0===0&&seen.join()===OQH.RAGE.slice(0,4).join(),{calm,on,n0,seen})}
 /* ---- 8. every attack is drawn from start to end without an error, and the pictures use no chance (rnd) ---- */
 {const src=[oqhFxDraw,hyBlast,hyArm,hyBurst,hyBeam,hyWave,hyTail,hyJet,hyWhirl,hyRoar,hyCloud,oqhHead,oqhNeck,oqhStump,hbTailDraw,hbRage].map(String).join('\n');rec('the painters of the beast and its effects never call rnd(): they cannot change a fight',!/\brnd\(|Math\.random/.test(src),{});
  const bad=[];for(const k of Object.keys(OQH.A)){const b=at(k==='bash'||k==='geyser'||k==='hide'?2:k==='volley'||k==='beam'||k==='whirl'?1:0,1200,G-40);const h=b.st.hd.find(q=>q.m===1);oqhGo(b,h,k);let n=0;run(7,()=>{P.hp=P.mh;if(n++%5===0){fade=0;try{draw()}catch(e){bad.push(k+': '+e)}}return !h.a&&!b.fx.length});if(oqErr){bad.push(k+': '+oqErr);oqErr=''}}
  rec('all eleven attacks are drawn from the first mark to the last grain of sand without an error',!bad.length,bad.slice(0,4))}
 rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

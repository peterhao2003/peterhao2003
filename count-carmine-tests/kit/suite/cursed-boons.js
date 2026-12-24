/* cursed boons (the owner, 2026-12-25): eight boons that give much and take something for the whole run: Blood Pact, Heavy Heart, Reckless Wind, Borrowed Time, Heart of Stone, Furious Hands, Cursed Purse,
   Blood Thirst. One of each at most; offered from the third island on as the last of the three cards, never by rollBoons and so never by the merchant.
   Every gain and every price is measured twice where that is possible: in what stats() makes of the hero, and in a real blow, walk, swing, kill or island (the hero with the boon against the same hero without it).
   The card is taken with a real click on its button. The build before (live140) has none of them and fails the first check */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noCamp=1;const DT=1/120,r3=v=>Math.round(v*1000)/1000;
 const CU=['cblood','cheart','cwind','chour','cstone','cfury','cpurse','cthirst'];
 const NEW=CU.every(k=>BOONS[k]&&BOONS[k].cu)&&typeof offerBoons==='function';
 rec('this build has the eight cursed boons (BOONS entries with cu) and offerBoons',NEW,CU.filter(k=>!BOONS[k]));
 if(NEW){
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(race)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;if(race&&race!=='human'){SAVE.races=[race];SAVE.race=race}save();startPlay();cut=null;fade=0;keys()};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal)=>{setupStage(s,def(s,goal));cut=null;fade=0;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;P.stun=0;P.lust=0;P.cbn=0;stats();P.hp=P.mh;P.st=P.ms};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const foe=(t,x)=>{const o=mk(t,x,G,{});o.tm=99;o.ng=0;o.hp=o.mh=1e6;enemies.push(o);return o};
 const hold=(k)=>{P.bo={};if(k)P.bo[k]=1;stats();P.hp=P.mh;P.st=P.ms};
 /* ---- the real measures: each sets its own scene, k = the cursed boon held (or none) ---- */
 const M={
  blow:k=>{fresh();stage(7);hold(k);P.crit=0;const o=foe('skeleton',460);o.guard=0;const h=o.hp;hurtFoe(o,10,'L');return h-o.hp},
  hit:k=>{fresh();stage(7);hold(k);const h=P.hp;hurtP(20);return h-P.hp},
  walk:k=>{fresh();stage(7);hold(k);P.x=300;press('d');run(.3);const x=P.x;run(1,()=>{P.st=P.ms});rel('d');return P.x-x},
  regen:k=>{fresh();stage(7);hold(k);const o=foe('skeleton',780);/* with an enemy on the island: on a quiet one stamina is simply full */P.st=0;run(.6,()=>{o.tm=99;o.s='idle'});const a=P.st;run(.5,()=>{o.tm=99;o.s='idle'});return P.st-a},
  cd:k=>{fresh();stage(7);P.w=0;hold(k);P.cds=P.cds.map(()=>0);press('g');run(.02);rel('g');return P.cdt[0]},
  swing:k=>{fresh();stage(7);P.w=0;hold(k);press('e');step(DT);rel('e');let t=DT;const t1=run(3,()=>!P.act);return t1},
  guard:k=>{fresh();stage(7);P.w=0;hold(k);const o=foe('skeleton',440);P.f=1;K.f=1;P.blk=1;P.bt=5;P.st=P.ms;o.f=-1;const s=P.st,h=P.hp,r=foeHit(o,10,20,80);/* a blow of 10 that costs the guard 20 stamina, blocked (3), not parried */return r===3&&P.hp===h?s-P.st:-1},
  sp:k=>{fresh();stage(7);hold(k);P.sp=0;P.spf=0;for(let i=0;i<10;i++){const o=foe('skeleton',600);o.hp=1;kill(o)}return P.sp+P.spf},
  killHeal:k=>{fresh();stage(7);hold(k);P.hp=10;const o=foe('skeleton',600);kill(o);return (P.hp-10)/P.mh},
  clearHeal:k=>{fresh();stage(7);hold(k);P.hp=10;clearStage();return P.hp/P.mh},
  restHeal:k=>{fresh();stage(7,'rest');hold(k);P.hp=10;clearStage();return P.hp/P.mh},
  mh:k=>{fresh();stage(7);hold(k);return P.mh},ms:k=>{fresh();stage(7);hold(k);return P.ms},mul:k=>{fresh();stage(7);hold(k);return P.mul},spd:k=>{fresh();stage(7);hold(k);return P.spd},
  sr:k=>{fresh();stage(7);hold(k);return P.sr},red:k=>{fresh();stage(7);hold(k);return P.red},aspd:k=>{fresh();stage(7);hold(k);return P.aspd},spb:k=>{fresh();stage(7);hold(k);return P.spb},cdm:k=>{fresh();stage(7);hold(k);return P.cdm},sm:k=>{fresh();stage(7);hold(k);return sm()}};
 /* what each must give (g) and cost (p): [measure, how: 'x' a factor, '+' an addition, value, tolerance] */
 const W={
  cblood:{g:[['mul','x',1.45,.001],['blow','x',1.45,.001]],p:[['mh','x',.7,.006]],txt:['+45% damage','30% less max health']},
  cheart:{g:[['mh','+',70,.5]],p:[['ms','x',.6,.006]],txt:['+70 max health','heal 70 now','40% less stamina']},
  cwind:{g:[['spd','x',1.3,.001],['walk','x',1.3,.03]],p:[['ms','x',.65,.006],['sr','x',.75,.001],['regen','x',.75,.03]],txt:['+30% speed','35% less stamina','slow to return']},
  chour:{g:[['cdm','x',.5,.001],['cd','x',.5,.001]],p:[['mh','x',.75,.006]],txt:['half the time','25% less max health']},
  cstone:{g:[['red','x',.6,.001],['hit','x',.6,.001]],p:[['spd','x',.75,.001],['walk','x',.75,.03]],txt:['40% less damage','25% slower']},
  cfury:{g:[['aspd','x',1.35,.001],['swing','x',1/1.35,.05]],p:[['sm','x',2,.001],['guard','x',2,.001]],txt:['35% faster','costs double']},
  cpurse:{g:[['spb','+',1,.001],['sp','x',2,.001]],p:[['red','x',1.3,.001],['hit','x',1.3,.001]],txt:['Twice the skill points','30% more damage']},
  cthirst:{g:[['killHeal','+',.08,.001]],p:[['clearHeal','to',.1,.02]],txt:['heals 8%','healing after an island']}};
 const base={};const B0=m=>base[m]===undefined?(base[m]=M[m]()):base[m];
 const res={};
 for(const k of CU){const w=W[k],b=BOONS[k];res[k]={};
  for(const side of ['g','p'])for(const [m,how,val,tol] of w[side]){const v0=B0(m),v1=M[m](k),got=how==='x'?v1/v0:how==='+'?v1-v0:v1;res[k][m]={without:r3(v0),with:r3(v1)};
   rec(b.n+(side==='g'?' gives: ':' costs: ')+m+(how==='x'?' x '+r3(val):how==='+'?' + '+r3(val):' stays at '+r3(val))+' (without it '+r3(v0)+', with it '+r3(v1)+')',Number.isFinite(v1)&&(how!=='x'||v0>0)&&Math.abs(got-val)<=tol,{v0,v1,got,want:val})}
  const d=bdesc(k).replace(/<[^>]+>/g,' ');rec(b.n+': its card says so: '+w.txt.join(' / '),w.txt.every(s=>d.toLowerCase().includes(s.toLowerCase()))&&/Price:/.test(d),d);
  rec(b.n+': one at most (max 1), and a second one is refused',b.max===1&&(()=>{fresh();stage(7);const a=takeBoon(k),c=takeBoon(k);return a===true&&c===false&&bo(k)===1})())}
 out.data.res=res;
 /* things said in the texts that need a scene of their own */
 {fresh();stage(7);P.hp=10;takeBoon('cheart');rec('Heavy Heart heals 70 when it is taken (10 health becomes 80)',Math.abs(P.hp-80)<.01,{hp:P.hp})}
 {const a=M.clearHeal(),b=M.restHeal('cthirst');rec('without Blood Thirst a cleared island heals fully; with it the merchant\'s rest island still does',a===1&&b===1,{a,b})}
 {fresh();stage(7);hold('cthirst');P.hp=P.mh-1;const o=foe('skeleton',600);kill(o);rec('Blood Thirst never heals past the full bar',P.hp===P.mh,{hp:P.hp,mh:P.mh})}
 {fresh();stage(7);P.hp=P.mh;takeBoon('cblood');rec('Blood Pact taken at full health: the health goes down with the bar (never more health than the bar holds)',P.hp<=P.mh&&P.mh<100,{hp:P.hp,mh:P.mh})}
 /* ---- all eight at once, as every race: a hero that still works ---- */
 {const bad=[];for(const rc of Object.keys(RC)){fresh(rc);stage(7);for(const k of CU)takeBoon(k);const v={rc,mh:P.mh,ms:P.ms,hp:P.hp,spd:P.spd,mul:P.mul,red:P.red,aspd:P.aspd,cdm:P.cdm};
   if(!(Object.values(v).every(x=>typeof x==='string'||Number.isFinite(x)&&x>0)&&P.hp<=P.mh&&P.mh>=20&&P.ms>=15&&CU.every(k=>bo(k)===1)&&SAVE.race===rc))bad.push(v);out.data['all_'+rc]=v}
  rec('all eight cursed boons at once, as each of the '+Object.keys(RC).length+' races: every value stays a positive number, at least 20 health and 15 stamina',!bad.length,bad)}
 /* ---- who offers them ---- */
 {fresh();stage(7);P.bo={};let n=0;for(let i=0;i<1500;i++)if(rollBoons(3).some(k=>BOONS[k].cu))n++;rec('rollBoons never rolls a cursed boon (1500 rolls of three)',n===0,n);
  let m=0;for(let s=0;s<60;s++)for(let i=0;i<20;i++)if(mkShop(s).some(it=>it.k==='boon'&&BOONS[it.id].cu))m++;rec('the merchant never sells one (1200 shops on islands 1 to 60)',m===0,m);
  const share=wvN=>{wv=wvN;let c=0,pos=0,two=0,three=0;const N=600;for(let i=0;i<N;i++){const l=offerBoons();if(l.length===3)three++;const q=l.filter(k=>BOONS[k].cu);if(q.length){c++;if(l[2]===q[0])pos++;if(q.length>1||new Set(l).size!==l.length)two++}}return{c:c/N,pos,n:c,two,three:three/N}};
  const s1=share(1),s2=share(2),s3=share(3),s9=share(9);out.data.share={s1,s2,s3,s9};
  rec('the first two islands never offer a cursed boon (600 offers each)',s1.n===0&&s2.n===0,{s1,s2});
  rec('from the third island on about 45% of the offers hold one (third island '+Math.round(s3.c*100)+'%, ninth '+Math.round(s9.c*100)+'%; asked 37% to 53%), always exactly one, always the last of three cards',s3.c>.37&&s3.c<.53&&s9.c>.37&&s9.c<.53&&s3.pos===s3.n&&s9.pos===s9.n&&!s3.two&&!s9.two&&s3.three===1,{s3,s9});
  wv=5;P.bo={};for(const k of CU)if(k!=='cstone')P.bo[k]=1;stats();let other=0,got=0;for(let i=0;i<400;i++){const q=offerBoons().filter(k=>BOONS[k].cu);if(q.length){if(q[0]==='cstone')got++;else other++}}
  rec('a cursed boon the hero has is never offered again: with seven of them only the eighth comes ('+got+' times in 400 offers), and with all eight none',other===0&&got>100&&(()=>{P.bo.cstone=1;for(let i=0;i<300;i++)if(offerBoons().some(k=>BOONS[k].cu))return false;return true})(),{other,got})}
 /* ---- taken with a real click on the card, on a cleared third island ---- */
 {fresh();let tries=0,id='';while(tries++<200){stage(2);P.bo={};stats();clearStage();if(BOFF&&BOFF.ids.some(k=>BOONS[k].cu)){id=BOFF.ids.find(k=>BOONS[k].cu);break}}
  pending=true;openMenu('next');const card=[...document.querySelectorAll('#bnl .card')].find(c=>c.querySelector('[data-boon="'+id+'"]')),btn=card&&card.querySelector('button[data-boon]');
  const txt=card?card.textContent:'';rec('a cleared third island offers one after '+tries+' clears; its card is marked (class cu), says "Cursed boon", its gain and "Price:"',!!id&&!!card&&/\bcu\b/.test(card.className)&&/Cursed boon/.test(txt)&&txt.includes(BOONS[id].g)&&/Price:/.test(txt),{id,tries,cls:card&&card.className,txt:txt.slice(0,200)});
  const mh0=P.mh;if(btn)btn.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
  const b2=document.querySelector('#bnl button[data-boon="'+id+'"]');
  rec('a click on its button takes it: the hero has it, the offer is used up, the button now says "Taken" and the other cards are shut',bo(id)===1&&BOFF.done===id&&!!b2&&/Taken/.test(b2.textContent)&&[...document.querySelectorAll('#bnl button[data-boon]')].every(b=>b.disabled),{id,bo:bo(id),done:BOFF&&BOFF.done});
  const inv=$('tab-next')?1:0;saveRun();const r=clone(RUN);readRun(1);RUN=r;resumeRun();cut=null;
  rec('saved and loaded, the cursed boon is still his and still counts (stats as before)',bo(id)===1&&BOFF&&BOFF.done===id&&(()=>{const a=[P.mh,P.ms,P.mul,P.spd,P.red,P.aspd,P.cdm,P.spb];P.bo={};stats();const b=[P.mh,P.ms,P.mul,P.spd,P.red,P.aspd,P.cdm,P.spb];return id==='cthirst'||a.join()!==b.join()})(),{id});
  closeMenu()}
 }
 rec('no error in the page',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

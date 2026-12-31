/* the table of short lines: every item covered, every line short, every number equal to the game's own value */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;
 const fresh=(pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);if(pre)pre();cleanSave();save();startPlay();cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;enemies=[]};
 const nums=t=>(String(t).replace(/<[^>]*>/g,'').match(/\d+(?:\.\d+)?/g)||[]).map(Number);
 const plain=t=>String(t).replace(/<[^>]*>/g,'');
 const near=(a,b)=>Math.abs(a-b)<1e-6;
 fresh(()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1}});const MAX=72,long=[],miss=[],all=[];
 const chk=(kind,id,full)=>{const L=hdShort(kind,id);if(!L.length){miss.push(kind+':'+id);return}L.forEach(l=>{all.push(plain(l).length+' '+plain(l));if(plain(l).length>MAX)long.push(kind+':'+id+' '+plain(l).length)})};
 /* coverage */
 WP.forEach((w,i)=>chk('w',i));
 Object.keys(RC).forEach(k=>{if(plain(RC[k].d).length>70)chk('rc',k)});
 fresh(()=>{for(const k in SH)SAVE.shs[k]=1;for(const k in AR)SAVE.ar[k]=1});
 Object.keys(SH).forEach(k=>chk('sh',k));Object.keys(AR).forEach(k=>chk('ar',k));
 Object.keys(PK).forEach(k=>{if(PK[k].d.length>70)chk('pk',k)});Object.keys(RL).forEach(k=>{if(RL[k].d.length>70)chk('rl',k)});
 Object.keys(BOONS).forEach(k=>{if(BOONS[k].d.length>70)chk('bh',k);BOONS[k].x.forEach((x,j)=>{if(x.length>70&&!(HDS.bx[k]&&HDS.bx[k][j]))miss.push('bx:'+k+j)})});
 SK.forEach(s=>{if(s.d.length>70)chk('sk',s.k)});
 rec('every weapon, long race, shield, armor piece, long perk, relic, boon and skill has a short line',miss.length===0,{miss});
 rec('no short line is longer than '+MAX+' characters',long.length===0,{long});
 const lens=[];WP.forEach((w,i)=>hdShort('w',i).forEach(l=>lens.push(plain(l).length)));for(const k of ['rc','pk','rl','bn','sk'])for(const id in HDS[k])hdShort(k==='bn'?'bh':k,id).slice(0,1).forEach(l=>lens.push(plain(l).length));
 for(const id in SH)hdShort('sh',id).forEach(l=>lens.push(plain(l).length));for(const id in AR)hdShort('ar',id).forEach(l=>lens.push(plain(l).length));
 out.data.longest=Math.max(...lens);out.data.average=Math.round(lens.reduce((a,b)=>a+b,0)/lens.length);out.data.lines=lens.length;out.data.over66=all.filter(t=>parseInt(t)>66);
 /* a third line, the forge's price, only for a weapon not yet owned that the forge makes (not the rapier, dropped by the Count, or Storm's Rage; not the Trident while it is locked: it is won in the ocean quest, not forged) */
  rec('the quest is live: the Trident is locked on this save, and its card has two lines',trLock()&&hdShort('w',6).length===2,{n:hdShort('w',6).length});
 rec('a weapon has two lines: what it is, and its skill keys with the game\'s own names',WP.every((w,i)=>{const L=hdShort('w',i);return L.length===(forged(i)||!FORGE[i]||(i===6&&trLock())?2:3)&&plain(L[1])==='G '+w.ab+' · hold G '+HNM[i]}),{});
 rec('the bow\'s line holds no number',nums(hdShort('w',3).slice(0,2).join(' ')).length===0,{t:hdShort('w',3)});
 /* numbers against the game */
 rec('trident: the water bonus is TRW',JSON.stringify(nums(hdShort('w',6)[0]))===JSON.stringify([TRW*100]),{n:nums(hdShort('w',6)[0])});
 const base={mh:P.mh,spd:P.spd,aspd:P.aspd,maxj:P.maxj};
 const race=r=>{fresh(()=>{SAVE.races=[r];SAVE.race=r});return nums(HDS.rc[r])};
 let n=race('wolfkin');rec('wolfkin: 15% faster, 15% less health',JSON.stringify(n)===JSON.stringify([15,15])&&near(P.spd/base.spd,1.15)&&near(P.aspd/base.aspd,1.15)&&Math.abs(P.mh/base.mh-.85)<.006&&P.wolf===true,{n,spd:P.spd/base.spd,mh:P.mh/base.mh});
 {const z=mk('zombie',P.x+50,G,{tm:99});enemies=[z];z.hp=z.mh=1e6;P.hp=P.mh;hurtFoe(z,100,'L');const a=1e6-z.hp;z.hp=1e6;P.hp=P.mh*.4;hurtFoe(z,100,'L');const b=1e6-z.hp;rec('wolfkin: +10% below half health, measured on a hit',near(b/a,1.1),{a,b});enemies=[]}
 n=race('goblin');rec('goblin: 20% faster attacks, 1 blow in 5 misses',JSON.stringify(n)===JSON.stringify([20,1,5])&&near(P.aspd/base.aspd,1.2),{n});
 n=race('sylph');rec('sylph: one more air jump, +25% in the air, 20% less health',JSON.stringify(n)===JSON.stringify([20])&&P.maxj===base.maxj+1&&P.airD===.25&&P.glide===1&&Math.abs(P.mh/base.mh-.8)<.006,{n,mj:P.maxj});
 n=race('fish');rec('fish: 20% damage and 30% speed, the numbers of the full text and of the water code',JSON.stringify(n)===JSON.stringify([20,30])&&P.fish===true&&RC.fish.d.includes('20% more damage')&&RC.fish.d.includes('30% faster')&&/P\.fish&&wtIn\(P\)\)a\*=1\.2/.test(String(hurtFoe))&&/P\.fish\?1\.3/.test(String(wtSpd)),{n});
 /* perks at level 1, 3 and 5 */
 let okp=true,inf=[];for(const L of [1,3,5]){fresh(()=>{SAVE.perks=['vamp','berserk'];SAVE.pl={vamp:L,berserk:L,second:L,lucky:L,storm:L}});P.pk=['vamp','berserk'];P.pls=SAVE.pl;stats();
  const a=nums(hdShort('pk','vamp')[0])[0],b=nums(hdShort('pk','berserk')[0])[0];if(!near(a,P.ls*100)||!near(b,P.bz*100)){okp=false;inf.push({L,a,ls:P.ls,b,bz:P.bz})}
  P.pk=['second','lucky'];stats();const c=nums(hdShort('pk','second')[0])[0],d=nums(hdShort('pk','lucky')[0])[0];if(!near(c,P.sw*100)||!near(d,P.crit*100)){okp=false;inf.push({L,c,sw:P.sw,d,crit:P.crit})}}
 rec('perks: Vampiric, Berserker, Second Wind and Fortune show the value of their level',okp,inf);
 /* the Vampiric perk, measured on a hit of 100 at each level (the owner, 2026-12-21: "from 45% to 30% at max") */
 {const H=[];for(let L=1;L<=5;L++){fresh(()=>{SAVE.perks=['vamp'];SAVE.pl={vamp:L}});P.pk=['vamp'];P.pls=SAVE.pl;stats();const z=mk('zombie',P.x+50,G,{tm:99});enemies=[z];z.hp=z.mh=1e6;P.crit=0;P.mh=1e6;P.hp=1000;hurtFoe(z,100,'L');H.push(+((P.hp-1000)/(1e6-z.hp)*100).toFixed(2));enemies=[]}
  rec('the Vampiric perk heals 18, 21, 24, 27 and 30% of the damage dealt at levels 1 to 5',JSON.stringify(H)==='[18,21,24,27,30]',H)}
 rec('at level 1 these are the numbers of the full texts',(()=>{fresh();return['vamp','berserk','second','lucky','storm'].every(k=>nums(hdShort('pk',k)[0]).every(x=>nums(PK[k].d).includes(x)))})(),{});
 rec('Stormcaller: every 4th hit, as in the hit code',nums(HDS.pk.storm)[0]===4&&/P\.stm&&\+\+P\.hc>=4/.test(String(hurtFoe)),{});
 /* shields at level 1, 3, 5 */
 let oks=true;inf=[];for(const L of [1,3,5]){for(const k of ['std','lng','thr']){fresh(()=>{SAVE.shs[k]=L;SAVE.she=k});stats();const t=hdShort('sh',k)[0],v=nums(t);
   if(k==='thr'){P.shOut=null;P.shcd=0;throwShield();const o=P.shOut;if(!o||v[0]!==o.d||v[1]!==o.b||v[2]!==SHCD||P.shcd!==SHCD){oks=false;inf.push({k,L,v,d:o&&o.d,b:o&&o.b})}P.shOut=null}
   else if(!near(v[0],+pwin().toFixed(2))||(k==='lng'&&v[1]!==20)){oks=false;inf.push({k,L,v,pw:pwin()})}}}
 rec('shields: parry window, throw damage, bounces and the wait are the game\'s own at every level',oks,inf);
 rec('tower shield: 20% slower is the walk code\'s .8',[...document.scripts].map(s=>s.textContent).join('').includes("shK()==='lng'?.8:1"),{});
 rec('a shield not owned gets a line without level numbers (or its full text)',(()=>{fresh();return hdShort('sh','std').length===0&&hdShort('sh','lng').length===0&&nums(hdShort('sh','thr')[0]).length===0})(),{});
 /* armor: for a human and a vampire, at level 0 and 2 */
 let oka=true;inf=[];for(const r of ['human','vampire'])for(const lv of [0,2])for(const k in AR){fresh(()=>{SAVE.races=[r];SAVE.race=r;SAVE.ar[k]=1;SAVE.aw=[k];SAVE.al={[k]:lv}});stats();const t=hdShort('ar',k)[0],v=nums(t),pr=v[v.length-1];
   /* 2.18.0: a leather piece stops nothing; the last number of its line is its own rule (LTH): the Grudge's cap, the jerkin's and the boots' health, the leggings' speed */
   if(AR[k].lth){if(P.apr!==0||!near(pr,{lhelm:LTH.cap,lchest:LTH.chest,llegs:LTH.legs,lboots:LTH.boots}[k]*100)){oka=false;inf.push({r,lv,k,v,apr:P.apr})}continue}
   if(!near(pr,+(P.apr*100).toFixed(1))||!nums(armorDesc(k)).includes(pr)){oka=false;inf.push({r,lv,k,v,apr:P.apr})}}
 rec('armor: the protection shown is what the game takes off, for a vampire too (leather since 2.18.0: none, and its own number is the rule\'s)',oka,inf);
 rec('leggings give a third relic slot',(()=>{fresh(()=>{SAVE.ar.legs=1;SAVE.aw=['legs']});return relCap()===3})(),{});
 /* relics */
 fresh(()=>{SAVE.relics=['iron']});const mh0=P.mh;P.eq=['iron'];stats();n=nums(HDS.rl.iron);
 rec('Iron Heart: +40 health and a quarter less',JSON.stringify(n)===JSON.stringify([40,25])&&P.mh===mh0+40&&near(P.pcr,.75),{n,mh:P.mh,mh0,pcr:P.pcr});
 n=nums(HDS.rl.sheath);rec('Homing Sheath: 3.5 s and 30%, as in the code',JSON.stringify(n)===JSON.stringify([3.5,30])&&near(trSh(),1)&&(()=>{P.sheath=true;const a=near(trSh(),1.3);P.sheath=false;return a})()&&/P\.sheath&&P\.dgt>3\.5/.test(document.scripts[document.scripts.length-2].textContent+[...document.scripts].map(s=>s.textContent).join('')),{n});
 /* boons */
 fresh();const src=[...document.scripts].map(s=>s.textContent).join('\n');
 rec('Razor Dash 9, Momentum 4% up to 40%, Parry Pull 0.7 s: the code\'s numbers',JSON.stringify(nums(HDS.bn.trail))==='[9]'&&src.includes("9*bm('trail')")&&JSON.stringify(nums(HDS.bn.combo))==='[4,40]'&&src.includes("bm('combo')*Math.min(.4,.04*(P.cbn||0))")&&JSON.stringify(nums(HDS.bn.yank))==='[0.7]'&&src.includes("stun(b,.7*bm('yank'))"),{});
 rec('boon lines that replace a long "next copy" text keep its numbers',Object.keys(HDS.bx).every(k=>HDS.bx[k].every((t,j)=>nums(t).every(x=>nums(BOONS[k].x[j]).includes(x)))),{});
 rec('every short line of a static table uses only numbers of its full text',['rc','rl','bn','sk'].every(kd=>Object.keys(HDS[kd]).every(id=>{const full=kd==='rc'?RC[id].d:kd==='rl'?RL[id].d:kd==='bn'?BOONS[id].d:SK.find(s=>s.k===id).d;const hv=HDS[kd][id];return nums(typeof hv==='function'?hv(id):hv).every(x=>nums(full).includes(x)||(id==='iron'&&x===25))})),{});
 rec('Deep Quiver and Splitting Shots: the quiver size and the caps are BQ\'s own',JSON.stringify(nums(hdShort('rl','quiver')[0]))===JSON.stringify([BQ.maxQ])&&JSON.stringify(nums(BOONS.split.d))===JSON.stringify([BQ.capL,BQ.capH])&&(()=>{P.quiver=true;const a=bqMax()===BQ.maxQ&&bqRe()<BQ.re;P.quiver=false;return a})(),{q:hdShort('rl','quiver'),s:hdShort('bh','split')});
 /* nothing unknown breaks */
 rec('an unknown item gives no short line and the full text',hdShort('pk','nope').length===0&&hdShort('zz','a').length===0&&hdShort('bn','nope').length===0&&hdSm('abc')==='<small>abc</small>',{});
 rec('a card made without hdD shows its full text',(()=>{hdD('w',0,'x');hdSm('x');return hdSm('plain text')==='<small>plain text</small>'})(),{});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

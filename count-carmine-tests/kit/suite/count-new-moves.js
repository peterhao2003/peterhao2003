/* 2.10.0: his blade is gold (parry only): the two checks that a held guard stops the Flèche and the duel now expect the opposite; that a parry stops them is checked in gold-parry-only.
   Gold also follows a jump: the three checks that a jump clears the Flèche now expect that it is caught (gold-follows-jump has the rest). */
(function(){
/* Count Carmine: his damage (+60%), the heavy share (30/35/40%, touching stays 20/25/30%), and the three new moves:
   a hero who ignores the warning takes exactly the stated hit, a hero who does what the hint says takes nothing, and everything draws */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=(d,ph,mh)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();if(mh)P.mh=mh;P.hp=Math.max(P.mh,1000);   /* a frail hero (40 health) is kept alive with 1000 */
 P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.pcd=0;
  P.x=300;P.y=G;P.on=true;P.vy=0;P.jc=0;P.f=1;B.s='idle';B.t=99;B.ph=ph||1;B.guard=0;B.x=700;B.y=G-34;B.base=G-34};
 const H0=hurtP;let log=[],t=0;window.hurtP=function(d,pc,iv){const h0=P.hp,ok=P.hurt<=0&&!cut&&mode==='play';const r=H0(d,pc,iv);if(ok)log.push({d:+d.toFixed(3),pc,loss:+(h0-P.hp).toFixed(3),t:+t.toFixed(3)});return r};
 /* runs the game until done() or sec seconds; each() steers the hero before every step */
 const run=(sec,each,done)=>{t=0;while(t<sec){if(each)each();P.st=P.ms;step(DT);t+=DT;if(done&&done())break}};
 const PH=[1,2,3],SH=[0,.3,.35,.4],BP=[0,1,1.2,1.4];

 /* ===== numbers ===== */
 const nums=PH.map(ph=>{castle(0,ph);return{bd:+bd(10).toFixed(3),bpc:bpc(),touch:touchPc(B)}});out.data.numbers=nums;
 rec('every hit of his is 60% heavier: a base of 10 deals 16, 19.2, 22.4 in his three phases',BDM===1.6&&nums.map(n=>n.bd).join()==='16,19.2,22.4',nums);
 rec('his heavy moves take at least 30%, 35%, 40% of your health; touching him still 20%, 25%, 30%',nums.map(n=>n.bpc).join()==='0.3,0.35,0.4'&&nums.map(n=>n.touch).join()==='0.2,0.25,0.3',nums);
 const zp={};for(const ph of PH){castle(0,ph);for(const mv of ['floor','tide','smash']){zones=[];bossStart(mv,P.x-B.x);if(mv==='smash'){B.t=0;upB(DT)}const z=zones[zones.length-1];zp[mv+ph]=z?z.pc:'none'}}
 rec('the floor, the bat tide and the jump smash carry the new share',['floor','tide','smash'].every(m=>PH.every(ph=>zp[m+ph]===SH[ph])),zp);
 /* the floor eruption end to end: a share for a tough hero, the plain damage (22 x 1.6 x phase) for a frail one */
 const fl=[];for(const ph of PH)for(const mh of [1000,40]){castle(0,ph,mh);log=[];bossStart('floor',P.x-B.x);run(1.4,null,()=>log.length);fl.push({ph,mh,loss:log[0]&&log[0].loss})}
 out.data.floor=fl;
 rec('the floor: 300/350/400 of 1000 health; 35.2/42.24/49.28 for a hero with 40',fl.every(f=>near(f.loss,f.mh===1000?SH[f.ph]*1000:22*BP[f.ph]*1.6,.02)),fl);
 const ht=document.getElementById('helptx').textContent;
 rec('the help says the Count\'s heaviest attacks take 30 to 40% and touching him 20 to 30%',ht.includes('30 to 40% from Count Carmine')&&ht.includes('Count Carmine 20 to 30%'),ht.slice(ht.indexOf('Touching'),ht.indexOf('Touching')+300));

 /* ===== Blood Brand ===== */
 const brands=()=>eshots.filter(a=>a.kind==='brand');
 const br1={};for(const ph of PH){
  castle(0,ph,1000);log=[];bossStart('brand',P.x-B.x);const n=brands().length;run(4,null,()=>!brands().length);
  const big=log.filter(h=>h.pc===SH[ph]);br1[ph]={n,hits:log.length,first:log[0],left:brands().length,bs:B.s};
  castle(0,ph,40);log=[];bossStart('brand',P.x-B.x);run(4,null,()=>!brands().length);br1[ph].frail=log[0]&&log[0].loss}
 out.data.brandIgnore=br1;
 rec('Blood Brand: one, two, three marks; standing still you are hit, first after 1.65 s, for 30/35/40% (or 32/38.4/44.8 for a frail hero)',
  PH.every(ph=>br1[ph].n===ph&&br1[ph].first&&near(br1[ph].first.loss,SH[ph]*1000,.02)&&near(br1[ph].first.t,1.65,.03)&&near(br1[ph].frail,20*BP[ph]*1.6,.02)&&br1[ph].left===0),br1);
 const br2={};for(const ph of PH){
  castle(0,ph,1000);log=[];bossStart('brand',P.x-B.x);let walked=0;
  run(4,()=>{K.a=K.d=0;for(const a of brands())if(a.fol<=0&&Math.abs(P.x-a.x)<a.r+24){const sd=Math.sign(P.x-a.x)||-1;if(sd>0)K.d=1;else K.a=1;walked++;break}},()=>!brands().length);
  br2[ph]={hits:log.length,walked:+(walked*DT).toFixed(2),x:Math.round(P.x)}}
 out.data.brandFollow=br2;
 rec('Blood Brand: stepping out once a mark holds still, you are never hit',PH.every(ph=>br2[ph].hits===0&&br2[ph].walked>0),br2);
 castle(0,1);P.x=300;bossStart('brand',0);const b0=brands()[0];for(let i=0;i<60;i++){P.x+=2;step(DT)}const fol=b0.x;run(.5);const fixd=b0.x;P.x=500;step(DT);
 rec('Blood Brand: the mark follows you, then stays where it stopped',fol>300&&near(b0.x,fixd,.001),{fol,fixd,now:b0.x});

 /* ===== Flèche ===== */
 const fl1={};for(const ph of [2,3]){
  castle(0,ph,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);const wall=B.x;let lunges=0,prev='';
  run(5,()=>{if(B.s==='fl2'&&prev!=='fl2')lunges++;prev=B.s},()=>B.s==='recover');
  fl1[ph]={wall,lunges,hits:log.length,first:log[0],x:Math.round(B.x)}}
 out.data.flecheIgnore=fl1;
 rec('Flèche: he blinks to the far end (740) and lunges once behind the Blood Shield, twice in the Eclipse; stood still you are hit for 35%/40%, not before 1 s',
  [2,3].every(ph=>fl1[ph].wall===740&&fl1[ph].lunges===ph-1&&fl1[ph].first&&near(fl1[ph].first.loss,SH[ph]*1000,.02)&&fl1[ph].first.t>=1),fl1);
 const fp={};for(const ph of [2,3]){
  castle(0,ph,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);let pressed=0,stag=0;
  run(5,()=>{P.f=B.x>P.x?1:-1;if(!pressed&&B.s==='fl2'&&Math.abs(B.x-P.x)<110){press('f');pressed=1}if(B.s==='stagger')stag=1},()=>stag||B.s==='recover');rel('f');
  fp[ph]={hits:log.length,stag,bs:B.s}}
 out.data.flecheParry=fp;
 rec('Flèche: a parry as he arrives dazes him and you take nothing',[2,3].every(ph=>fp[ph].hits===0&&fp[ph].stag),fp);
 castle(0,2,1000);B.guard=1;B.x=500;bossStart('fleche',P.x-B.x);let pr2=0;run(5,()=>{P.f=B.x>P.x?1:-1;if(!pr2&&B.s==='fl2'&&Math.abs(B.x-P.x)<110){press('f');pr2=1}},()=>B.s==='stagger'||B.s==='recover');rel('f');
 rec('Flèche: behind the Blood Shield the parry breaks the shield, as a parried thrust does',B.s==='stagger'&&B.guard===0&&B.sb===6,{s:B.s,guard:B.guard,sb:B.sb});
 castle(0,2,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);let jp=0,jt=0;run(5,()=>{if(!jp&&B.s==='fl2'&&Math.abs(B.x-P.x)<230){press('w');jp=1}if(jp&&(jt+=DT)>.35)rel('w')},()=>B.s==='recover');
 const fj={hits:log.length,jp,log};
 castle(0,3,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);run(6,()=>{P.f=B.x>P.x?1:-1;K.f=1},()=>B.s==='recover');K.f=0;
 const fb={hits:log.length,hp:P.hp};out.data.flecheDodge={fj,fb};
 rec('Flèche: jumping over him as he comes no longer saves you (2.10.0: gold follows a jump; until then you took nothing); a guard only held up through both lunges in the Eclipse does not stop him either',fj.hits===1&&fj.jp&&fb.hits>=1,{fj,fb});
 /* 2.10.0: the line goes where the hero WILL be when the Count arrives (caAim asks caPred, which lets him fall). Until then this check held him still in mid-air and expected the line up there. */
 castle(0,2,1000);P.x=300;B.x=500;bossStart('fleche',P.x-B.x);P.y=G-160;P.on=false;P.vy=0;let ay=0;run(.05,()=>{});ay=B.ay;
 castle(0,2,1000);P.x=300;B.x=500;bossStart('fleche',P.x-B.x);let st2=0,ln=0;   /* two real jumps, the first 0.75 s before he goes, the second at its top: he will still be up when the Count arrives */
 run(1.6,()=>{if(st2===0&&B.s==='fl1'&&B.t<=.75){press('w');st2=1}else if(st2===1&&!P.on&&P.vy>=-80){rel('w');press('w');st2=2}if(B.s==='fl1')ln=G-34-B.ay},()=>B.s!=='fl1'&&st2>0);rel('w');
 rec('Flèche: the line goes where the hero will be when he arrives: to the floor under one who is falling, up into the air to one who jumps twice just before he goes',near(ay,G-34,1)&&st2===2&&ln>100,{ay,st2,ln});
 castle(0,2,1000);P.x=300;B.x=500;bossStart('fleche',P.x-B.x);run(1,null,()=>B.s==='fl2');log=[];run(2,null,()=>B.s==='recover');run(.6);const tch=log.filter(h=>h.d===0).length;
 rec('Flèche: passing through you he hits once and never touches you on top',log.length<=1&&tch===0,{log,tch});

 /* ===== Circle of Blood ===== */
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);const cg={l:B.cg.l,r:B.cg.r};P.x=575;
 run(1.2,null,()=>log.length);const dw={cg,first:log[0],x:Math.round(P.x)};
 out.data.duelWall=dw;
 rec('Circle of Blood: walls 180 to either side of you rise after 0.8 s; standing on one costs 40% and throws you back inside',
  cg.l===220&&cg.r===580&&dw.first&&near(dw.first.loss,400,.02)&&near(dw.first.t,.8,.02)&&dw.x===544,dw);
 /* the walk starts 30 px from the wall once it stands: from the middle it took 0.7 s, and an Eclipse thrust at its shortest wind-up landed first 1 time in 50 */
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);let walk=0;run(4,()=>{K.a=K.d=0;if(B.cg&&B.cg.w<=0&&!log.length){if(!walk)P.x=B.cg.r-30;K.d=1;walk=1}},()=>log.length);
 const dw2={first:log[0],x:Math.round(P.x)};
 rec('Circle of Blood: walking into a wall later also costs 40%',dw2.first&&near(dw2.first.loss,400,.02)&&near(dw2.first.d,20*1.4*1.6,.01),dw2);
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);let saw={};
 run(6,()=>{P.f=B.x>P.x?1:-1;K.f=1;saw[B.s]=1;if(B.kind==='final')saw.final=1},()=>!B.cg);K.f=0;
 const dd={hits:log.length,saw:Object.keys(saw),bx:Math.round(B.x)};out.data.duelBlock=dd;
 rec('Circle of Blood: he steps in and duels you with a flurry and the golden finisher; his blade is gold since 2.10.0: staying inside and only holding the guard up you are hit',dd.hits>=1&&saw.wind&&saw.strike&&saw.final,dd);
 castle(0,3,1000);P.x=60;bossStart('duel',P.x-B.x);const edge={l:B.cg.l,r:B.cg.r};
 rec('Circle of Blood: no wall at the edge of the hall',edge.l===-99&&edge.r===240,edge);

 /* ===== after the review ===== */
 const XS=[40,120,250,399,401,550,680,760],freeze=()=>{if(B.s==='recover'||B.s==='idle'){B.s='stagger';B.t=99}};
 /* the Flèche with the game clock running (step() leaves T alone; frame() moves it): he bobs, and every lunge must still reach a hero standing on the floor */
 const fc={};let fcBad=0;for(const ph of [2,3])for(const x of XS)for(const T0 of [0,.3,.8,1.3,1.8,2.2]){castle(0,ph,1000);P.x=x;B.x=x<400?700:100;T=T0;log=[];bossStart('fleche',P.x-B.x);let n=0,prev='';
  run(5,()=>{T+=DT;P.hp=P.mh;if(B.s==='fl2'&&prev!=='fl2')n++;prev=B.s;freeze()});const k=ph+'@'+x+'/'+T0;if(log.length!==ph-1||n!==ph-1){fcBad++;fc[k]={hits:log.length,lunges:n}}}
 out.data.flecheClock=fc;
 rec('Flèche, game clock running: a hero standing still is hit by every lunge (1 behind the Blood Shield, 2 in the Eclipse), 8 places x 6 clock values',fcBad===0,fc);
 /* the Eclipse: after the first lunge he blinks back to the far end for a second full 1 s salute */
 const f3={};for(const x of XS){castle(0,3,1000);P.x=x;B.x=x<400?700:100;bossStart('fleche',P.x-B.x);let st=null;
  run(5,()=>{P.hp=P.mh;if(B.s==='fl1'&&B.fn===1&&!st)st={x:Math.round(B.x),t:+B.t.toFixed(2),far:Math.abs(B.x-P.x)};freeze()});f3[x]=st}
 out.data.fleche2=f3;
 rec('Flèche, Eclipse: the second salute starts at the far end (60 or 740) and lasts 1 s',XS.every(x=>f3[x]&&(f3[x].x===60||f3[x].x===740)&&f3[x].t===1&&f3[x].far>=300),f3);
 /* until 2.10.0 jumping over him cleared both lunges in the Eclipse, from everywhere in the hall. Gold follows a jump now (the owner, 2026-12-28:
    "also make it so that parries atck is hard to dodge by jumping"): the same jump, begun 240 px before him, is caught by every lunge, from both sides */
 const fj3={};for(const ph of [2,3])for(const x of XS){castle(0,ph,1000);P.x=x;B.x=x<400?700:100;log=[];bossStart('fleche',P.x-B.x);let pr=0,jmp=0;
  run(5,()=>{keys();P.hp=P.mh;const app=B.s==='fl2'&&(P.x-B.x)*B.vx>0;if(app&&Math.abs(P.x-B.x)<240&&P.on&&!pr){pr=1;jmp++;press('w')}if(B.s!=='fl2')pr=0;freeze()});
  fj3[ph+'@'+x]=log.length+' hit, '+jmp+' jumps'}
 out.data.flecheJump=fj3;
 rec('Flèche: one jump as he comes is caught by every lunge (it cleared every lunge until 2.10.0), phases 2 and 3, 8 places on both sides of him',Object.keys(fj3).length===16&&Object.keys(fj3).every(k=>fj3[k]===(k[0]==='3'?'2 hit, 2 jumps':'1 hit, 1 jumps')),fj3);
 /* his own bats carry his +60% (7 x 1.6 x 1.2 = 13.44 behind the Blood Shield); other bats keep 7 */
 castle(0,2,1000);bossStart('bats',P.x-B.x);log=[];run(6,()=>{B.hp=B.mh;P.hp=P.mh},()=>log.length);const bb=log[0];
 castle(0,2,1000);B.s='stagger';B.t=99;B.x=700;enemies.push(mk('bat',P.x+60,P.y-26,{d:0}));log=[];run(4,()=>{P.hp=P.mh},()=>log.length);const ob=log[0];
 out.data.bats={his:bb,other:ob};
 rec('his bats hit for 7 x 1.6 x 1.2 = 13.44 behind the Blood Shield; other bats still 7',bb&&near(bb.d,13.44)&&ob&&near(ob.d,7),{bb,ob});
 /* Circle of Blood: a wall never stands within 70 of the hall's edge, so the hero always has room beside it out of its reach */
 const ce={};let ceBad=0;for(let x=30;x<=WW-30;x+=4){castle(0,3,1000);P.x=x;bossStart('duel',P.x-B.x);const c=B.cg;
  for(const w of [c.l,c.r])if(w>0&&w<WW&&(w<70||w>WW-70)){ceBad++;ce[x]=c}}
 castle(0,3,1000);P.x=222;bossStart('duel',P.x-B.x);log=[];run(3.4,()=>{P.hp=P.mh;if(t>=.8&&t<.81)P.x=32});ce.pocket={l:B.cg?B.cg.l:'gone',hits:log.filter(h=>h.pc===.4&&near(h.d,44.8)).length};
 out.data.circleEdge=ce;
 rec('Circle of Blood: no wall within 70 of the hall\'s edge; the old trap against the left wall (hero at 222, then at 32) is gone',ceBad===0&&ce.pocket.l===-99&&ce.pocket.hits===0,ce);
 /* Blood Brand: a hero who steps out of each mark once it holds still, always the same way (towards the open side of the hall), is never hit, from 8 places, also the slowest hero */
 const bm={};for(const ph of PH)for(const spd of [0,270*.3])for(const x of XS){castle(0,ph,1000);P.x=x;B.x=x<400?700:100;if(spd)P.spd=spd;log=[];bossStart('brand',P.x-B.x);
  run(4,()=>{keys();P.hp=P.mh;for(const a of brands())if(a.fol<=0&&Math.abs(P.x-a.x)<a.r+4){if(x<WW/2)K.d=1;else K.a=1;break}freeze()},()=>!brands().length);
  bm[ph+(spd?'slow':'')+'@'+x]=log.length}
 /* ... also cornered by the wall with him standing beside you: he does not hurt to touch until the marks are done, so you walk through him */
 for(const ph of PH)for(const spd of [0,270*.3])for(const [x,bx] of [[30,110],[30,135],[60,150],[100,190],[770,690],[770,665],[740,650]]){castle(0,ph,1000);P.x=x;B.x=bx;if(spd)P.spd=spd;log=[];bossStart('brand',P.x-B.x);
  run(4,()=>{keys();P.hp=P.mh;for(const a of brands())if(a.fol<=0&&Math.abs(P.x-a.x)<a.r+4){if(x<WW/2)K.d=1;else K.a=1;break}if(B.s==='idle'){B.s='stagger';B.t=99}},()=>!brands().length);
  bm['cornered '+ph+(spd?'slow':'')+'@'+x+' him '+bx]=log.length}
 out.data.brandMiddle=bm;
 rec('Blood Brand: stepping out the same way each time, towards the open side, once a mark holds still is never hit (3 phases, 8 places, normal and slowest hero, also cornered by the wall with him beside you)',Object.values(bm).every(v=>v===0),bm);
 /* the hint and the help both say a jump does not help against it */
 const ht2=document.getElementById('helptx').textContent;
 rec('the help says a jump does not help against the purple mark',ht2.includes('A purple mark follows you, stops, and then bursts up to the ceiling. Step out of it: jumping does not help.'),'');

 /* ===== the old moves get their 60% too: the plain thrust ===== */
 castle(0,1,1000);B.x=P.x+110;B.combo=0;log=[];wind();run(.8,null,()=>log.length);const th=log[0];
 rec('a plain thrust in the Duel: 17 x 1.6 = 27.2',th&&near(th.loss,27.2,.02),th);

 /* ===== drawing every new move in every phase ===== */
 const e0=(window.__errs||[]).length;
 for(const ph of PH)for(const mv of ['brand','fleche','duel']){if(!BW[ph][mv])continue;castle(0,ph,1000);B.t=0;bossStart(mv,P.x-B.x);for(let i=0;i<480;i++){P.hp=P.mh;step(DT);if(i%5===0)draw()}}
 rec('the new moves draw without errors',(window.__errs||[]).length===e0,window.__errs);
 window.hurtP=H0;
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

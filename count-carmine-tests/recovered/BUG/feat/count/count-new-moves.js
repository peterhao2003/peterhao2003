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
 const castle=(d,ph,mh)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();if(mh)P.mh=mh;P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.pcd=0;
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
 rec('the help says the Count\'s heaviest attacks take 30 to 40% and touching him 20 to 30%',ht.includes('30 to 40% for Count Carmine')&&ht.includes('20 to 30% for Count Carmine'),ht.slice(ht.indexOf('Touching'),ht.indexOf('Touching')+300));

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
 castle(0,2,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);let jp=0;run(5,()=>{if(!jp&&B.s==='fl1'&&B.t<=.45){press('w');jp=1}else if(jp)rel('w')},()=>B.s==='recover');
 const fj={hits:log.length,jp};
 castle(0,3,1000);B.x=500;log=[];bossStart('fleche',P.x-B.x);run(6,()=>{P.f=B.x>P.x?1:-1;K.f=1},()=>B.s==='recover');K.f=0;
 const fb={hits:log.length,hp:P.hp};out.data.flecheDodge={fj,fb};
 rec('Flèche: jumping once the line holds still, or blocking both lunges in the Eclipse, you take nothing',fj.hits===0&&fj.jp&&fb.hits===0,{fj,fb});
 castle(0,2,1000);P.x=300;B.x=500;bossStart('fleche',P.x-B.x);P.y=G-160;P.on=false;P.vy=0;let ay=0;run(.4,()=>{P.y=G-160;P.vy=0;P.on=false});ay=B.ay;
 rec('Flèche: the line follows a hero up in the air too',near(ay,G-194,1),{ay});
 castle(0,2,1000);P.x=300;B.x=500;bossStart('fleche',P.x-B.x);run(1,null,()=>B.s==='fl2');let tch=0;log=[];run(1,()=>{P.x=clamp(P.x,30,WW-30);if(log.length&&!log[0].pc)tch++},()=>B.s==='recover');
 rec('Flèche: passing through you he hits once and never touches you on top',log.length<=1&&tch===0,{log,tch});

 /* ===== Circle of Blood ===== */
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);const cg={l:B.cg.l,r:B.cg.r};P.x=575;
 run(1.2,null,()=>log.length);const dw={cg,first:log[0],x:Math.round(P.x)};
 out.data.duelWall=dw;
 rec('Circle of Blood: walls 180 to either side of you rise after 0.8 s; standing on one costs 40% and throws you back inside',
  cg.l===220&&cg.r===580&&dw.first&&near(dw.first.loss,400,.02)&&near(dw.first.t,.8,.02)&&dw.x===544,dw);
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);let walk=0;run(4,()=>{K.a=K.d=0;if(B.cg&&B.cg.w<=0&&!log.length){K.d=1;walk=1}},()=>log.length);
 const dw2={first:log[0],x:Math.round(P.x)};
 rec('Circle of Blood: walking into a wall later also costs 40%',dw2.first&&near(dw2.first.loss,400,.02)&&near(dw2.first.d,20*1.4*1.6,.01),dw2);
 castle(0,3,1000);P.x=400;log=[];bossStart('duel',P.x-B.x);let saw={};
 run(6,()=>{P.f=B.x>P.x?1:-1;K.f=1;saw[B.s]=1;if(B.kind==='final')saw.final=1},()=>!B.cg);K.f=0;
 const dd={hits:log.length,saw:Object.keys(saw),bx:Math.round(B.x)};out.data.duelBlock=dd;
 rec('Circle of Blood: he steps in and duels you with a flurry and the golden finisher; staying inside and blocking you take nothing',dd.hits===0&&saw.wind&&saw.strike&&saw.final,dd);
 castle(0,3,1000);P.x=60;bossStart('duel',P.x-B.x);const edge={l:B.cg.l,r:B.cg.r};
 rec('Circle of Blood: no wall at the edge of the hall',edge.l===-99&&edge.r===240,edge);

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

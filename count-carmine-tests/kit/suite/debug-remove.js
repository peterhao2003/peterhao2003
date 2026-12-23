/* the Debug tab takes away what it gives (the owner, 2026-12-24: "for the debug menu add the ability to remove items"): a red Remove button at everything that is owned, "Remove all" for each
   picker and "Remove everything" (both ask once more), and less skill points, iron and wood. What every hero has stays: the Sword, the human race */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;const DT=1/60,KP={wp:'0',rc:'human'},TY=Object.keys(ADT);
 const run=()=>{cut=null;setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;enemies=[];gs.ev=null;fade=0};
 const fresh=()=>{closeMenu();localStorage.clear();readSave(1);cleanSave();readRun(1);DIFF=0;save();startPlay();run();ADM=true;adAsk='';openMenu('admin');showMenu()};
 const bt=a=>[...$('adl').querySelectorAll('button')].find(b=>b.dataset.adm===a),hit=a=>{const b=bt(a);if(!b||b.disabled)return false;b.click();return true},say0=()=>$('ad-msg').textContent;
 /* 1. one by one, in use too */
 {fresh();const bad=[],n={};for(const t of TY){const D0=ADT[t];n[t]=0;for(const k of D0.ids()){const id=t+':'+k;if(D0.keep&&D0.keep(k)){if(bt('own:'+id))bad.push(id+' can be removed');if(!D0.own(k))bad.push(id+' is not owned');continue}
   if(D0.own(k)){hit('own:'+id);if(D0.own(k))bad.push(id+' was there and stayed')}
   const b0=bt('own:'+id);if(!b0||b0.textContent!=='Add'||b0.classList.contains('rd'))bad.push(id+' has no Add button');hit('own:'+id);if(!D0.own(k)){bad.push(id+' was not added: '+say0());continue}
   if(D0.u&&!D0.use(k)){for(const q of D0.ids())if(q!==k&&D0.own(q)&&D0.use(q)&&D0.cap()>1&&bt('use:'+id).disabled)hit('use:'+t+':'+q);hit('use:'+id);if(!D0.use(k))bad.push(id+' could not be put to use: '+say0())}
   const b=bt('own:'+id);if(b.textContent!=='Remove'||!b.classList.contains('rd'))bad.push(id+' has no red Remove button');b.click();if(D0.own(k)||D0.u&&D0.use(k))bad.push(id+' is still there: '+say0());n[t]++}}
  out.data.n=n;rec('every weapon, shield, armour piece, blueprint, perk, relic and race can be added and removed again, also while it is in use; the Sword and the human race stay',!bad.length&&carried().join()==='0'&&P.w===0&&SAVE.race==='human',bad.slice(0,12))}
 /* 2. all of one kind: it asks once more */
 {const bad=[];for(const t of TY){fresh();const D0=ADT[t],o=()=>D0.ids().filter(k=>D0.own(k)&&!(D0.keep&&D0.keep(k))).length;hit('add:'+t);const a=o(),all=D0.ids().filter(k=>!(D0.keep&&D0.keep(k))).length;hit('rem:'+t);const b=o(),w=bt('rem:'+t).textContent;hit('rem:'+t);const c=o();if(a!==all||b!==all||!/Sure/.test(w)||c!==0||bt('rem:'+t)&&!bt('rem:'+t).disabled)bad.push([t,all,a,b,w,c,say0()])}
  fresh();hit('add:rl');hit('rem:rl');hit('mat:iron');const w=bt('rem:rl').textContent;hit('rem:rl');const left=SAVE.relics.length;rec('Add all and Remove all for each kind; Remove all asks once more, and forgets the question when something else is pressed',!bad.length&&w==='Remove all'&&left>0,{bad,w,left})}
 /* 3. what is counted */
 {fresh();const r=[];hit('sp:250');r.push(P.sp);hit('sp:-50');r.push(P.sp);hit('sp:-10');r.push(P.sp);hit('sp:none');r.push(P.sp,bt('sp:-10').disabled,CKA&&CKA.p?CKA.p.sp|0:0);SAVE.mat.iron=70;SAVE.mat.wood=20;renderAdm();hit('mat:iron:-1');hit('mat:wood:-1');r.push(SAVE.mat.iron,SAVE.mat.wood);hit('mat:iron:none');hit('mat:wood');r.push(SAVE.mat.iron,SAVE.mat.wood,bt('mat:iron:-1').disabled);
  rec('skill points, iron and wood go down as well as up, never below nothing',r[1]===r[0]-50&&r[2]===r[0]-60&&r[3]===0&&r[4]===true&&r[5]===0&&r.slice(6).join()==='20,0,0,50,true',r)}
 {fresh();hit('add:bo');hit('add:sk');const a=Object.keys(BOONS).every(k=>bo(k)===BOONS[k].max)&&SK.every(s=>P.sk[s.k]===10),mh=P.mh;hit('rem:bo');hit('rem:bo');hit('rem:sk');hit('rem:sk');const b=Object.keys(BOONS).every(k=>!bo(k))&&SK.every(s=>!P.sk[s.k]);rec('all boons and skills of the run too; health follows',a&&b&&P.mh<mh&&P.hp<=P.mh,{a,b,mh,now:[P.hp,P.mh]})}
 /* 4. the trident: given here it can be used, taken away its quest is open again */
 {fresh();hit('own:wp:6');const a=[forged(6),!!((SAVE.oq|0)&4)];hit('own:wp:6');const b=[forged(6),!!((SAVE.oq|0)&4)];rec('the Trident given here is not locked; removed, its quest can be won again',a.join()==='true,true'&&b.join()==='false,false',{a,b})}
 /* 5. everything; and it stays gone */
 {fresh();hit('add:all');const a=TY.every(t=>ADT[t].ids().every(k=>ADT[t].own(k)));hit('sp:250');hit('mat:iron');hit('use:wp:2');const wl=carried().join();hit('rem:all');const mid=TY.every(t=>ADT[t].ids().every(k=>ADT[t].own(k)));hit('rem:all');
  const own=TY.flatMap(t=>ADT[t].ids().filter(k=>ADT[t].own(k)).map(k=>t+':'+k)).join(),c=[P.sp,SAVE.mat.iron,SAVE.mat.wood,Object.keys(P.bo).length,carried().join(),P.w,P.pk.length,P.eq.length,SAVE.she];save();closeMenu();readSave(1);cleanSave();const later=TY.flatMap(t=>ADT[t].ids().filter(k=>ADT[t].own(k)).map(k=>t+':'+k)).join();
  rec('Remove everything (after a second press) leaves the Sword and the human, nothing else, also after loading the save again',a&&mid&&own==='wp:0,rc:human'&&c.join('|')==='0|0|0|0|0|0|0|0|'&&later===own,{a,mid,own,c,later,wl});for(let i=0;i<20;i++){step(DT);draw()}}
 /* 5b. with the sections folded as a player sees them: the one that is open stays open, and the page does not jump */
 {fresh();hit('add:all');closeMenu();openMenu('admin');showMenu();const hd=()=>[...$('adl').querySelectorAll('h3')].find(h=>/Kept forever/.test(h.textContent)),fold=()=>{const h=hd();return h&&h.querySelector('.cfb')},open=()=>{const b=bt('own:rl:'+Object.keys(RL)[0]);return!!b&&b.offsetParent!==null};
  const had=!!fold();let a=open();if(had&&!a){fold().click();a=open()}const m=$('menu');m.scrollTop=700;const y0=m.scrollTop,k=Object.keys(RL)[0];hit('own:rl:'+k);const y1=m.scrollTop,b=open();out.data.fold={had,a,b,y0,y1};rec('5b. after a press the open section is still open and the page has not jumped',a&&b&&!SAVE.relics.includes(k)&&Math.abs(y1-y0)<60,out.data.fold)}
 /* 6. the guards */
 {fresh();hit('add:wp');SAVE.wl=[1,0];P.w=1;stats();closeMenu();D.r=.15;for(let i=0;i<6;i++)step(DT);const act=P.act;openMenu('admin');showMenu();hit('rem:wp');hit('rem:wp');const a=say0(),o=forged(1);hit('own:wp:1');rec('in the middle of a blow the weapon in the hand cannot be taken away',act==='H'&&o&&forged(1)&&/Finish the attack/.test(a),{act,a,o})}
 {fresh();hit('add:rl');ADM=false;admAct('rem:rl');admAct('rem:rl');admAct('own:rl:'+SAVE.relics[0]);const n=SAVE.relics.length;ADM=false;renderAdm();rec('locked, it does nothing and shows nothing',n===Object.keys(RL).length&&!$('adl').children.length,n)}
 rec('no error',!window.__errs.length&&!scErr,[window.__errs,scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* p-admin review: checks the builder's tests do not cover (fish race, trident, things in flight, title fuzz, race switches,
   quit and continue on the first island and in the castle, a line after every change, scroll kept, layout) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const J=v=>JSON.stringify(v);
const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();if(cut)endCut();ADM=true;admM=''};
const fight=s=>{fresh();setupStage(s===undefined?5:s);if(cut)endCut();cleared=false};
const run=t=>{for(let i=0;i<t*120;i++)step(1/120)};
const calm=()=>{const o=[];for(const k in SAVE)if(k!=='t')o.push(k+'='+J(SAVE[k]));return o.join('|')};
function valid(){const s=SAVE,bad=[];
 const j=calm();cleanSave();if(calm()!==j)bad.push('cleanSave changed it');
 if(!s.pe.every(k=>s.perks.includes(k))||s.pe.length>2)bad.push('pe');if(!s.eq.every(k=>s.relics.includes(k))||s.eq.length>relCap())bad.push('eq');
 if(!s.aw.every(k=>s.ar[k]))bad.push('aw');if(s.she&&!(s.shs[s.she]>0))bad.push('she');if(s.race!=='human'&&!s.races.includes(s.race))bad.push('race');
 if(!carried().every(forged))bad.push('wl');return bad}
const btns=()=>{renderAdm();return Array.from($('adl').querySelectorAll('[data-adm]')).map(b=>b.dataset.adm)};
try{
 window.__noCamp=1;
 /* 1. the fish race: mergeSave hands it back at 3 floods survived, so removing it sets that count to 2 (like the goblin race at 49) */
 fight(5);SAVE.fiN=3;mergeSave({});const f0=SAVE.races.includes('fish');admAct('use:rc:fish');const f1=SAVE.race==='fish';admAct('own:rc:fish');const m=admM;out.data.fishLine=m;mergeSave({});cleanSave();
 rec('fish race removed stays removed after a merge; its count drops to 2; back to Human',f0&&f1&&!SAVE.races.includes('fish')&&SAVE.race==='human'&&SAVE.fiN===2&&m==='Osteichthyes removed: you are Human again.',{f0,f1,races:SAVE.races,fiN:SAVE.fiN,m});
 SAVE.fiN=1;admAct('own:rc:fish');admAct('own:rc:fish');rec('a lower flood count is kept as it is',SAVE.fiN===1,{fiN:SAVE.fiN});
 admAct('own:rc:fish');rec('the fish race is listed and can be owned again',SAVE.races.includes('fish')&&btns().includes('use:rc:fish'),SAVE.races);

 /* 2. the trident (weapon 6): listed, owned, carried, in hand, kept by cleanSave and a save code, removed from the hand */
 fight(5);const b6=btns();admAct('own:wp:6');admAct('use:wp:6');P.w=6;stats();cleanSave();
 const code=makeCode();localStorage.clear();readSave(1);cleanSave();const lc=loadCode(code);
 rec('the trident is listed by itself and survives cleanSave and a save code',b6.includes('own:wp:6')&&b6.includes('use:wp:6')&&lc&&forged(6),{lc,wf:SAVE.wf});
 fight(5);admAct('own:wp:6');admAct('use:wp:6');P.w=6;stats();trLoose();const fl=!!P.trO;admAct('own:wp:6');const gone=!forged(6)&&P.w===0;run(3);
 rec('the trident removed while it flies: the hand goes to the sword and the throw ends cleanly',fl&&gone&&!P.trO&&P.w===0&&valid().length===0,{fl,gone,trO:!!P.trO,w:P.w});
 /* the throwing shield removed while it flies */
 fight(5);admAct('own:sh:thr');P.w=0;stats();P.shcd=0;throwShield();const so=!!P.shOut;admAct('own:sh:thr');run(4);
 rec('the throwing shield removed while it flies: it comes back and nothing breaks',so&&!P.shOut&&SAVE.she===''&&!SAVE.shs.thr,{so,shOut:!!P.shOut,she:SAVE.she});

 /* 3. a random run of buttons on the title screen keeps the save valid, and the run started after it matches the save */
 fresh();toTitle();ADM=true;let bad=null;const acts=btns().filter(a=>!a.startsWith('tp:')&&a!=='lock');let seed=11;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let i=0;i<900&&!bad;i++){const a=acts[Math.floor(rn()*acts.length)];admAct(a);const v=valid();if(v.length)bad={a,v,i}}
 startPlay();if(cut)endCut();
 rec('900 random buttons on the title screen: the save stays valid and the next run starts in step with it',!bad&&J(P.pk)===J(SAVE.pe)&&J(P.eq)===J(SAVE.eq)&&carried().includes(P.w),{bad,pk:P.pk,pe:SAVE.pe});

 /* 4. race switches in the middle of a fight, then quit and continue */
 fight(5);const e0=(window.__errs||[]).length;admAct('rc:all');const rs=[];
 for(const k of Object.keys(RC)){admAct('use:rc:'+k);if(k==='vampire'){P.bd=400;P.bdOn=1}run(1);rs.push(SAVE.race===k&&P.hp>0)}
 admAct('use:rc:vampire');P.bd=300;admAct('own:rc:vampire');const hp1=P.hp;run(1);
 const r0=SAVE.race;toTitle();readRun(1);resumeRun();if(cut)endCut();
 rec('every race chosen mid fight works for a second of play; removing the vampire mid heal stops it; quit and continue keeps the race',rs.every(x=>x)&&r0==='human'&&SAVE.race==='human'&&!P.vamp&&(window.__errs||[]).length===e0,{rs,r0,race:SAVE.race,errs:(window.__errs||[]).slice(e0)});

 /* 5. Give all boons and Max stats survive quit and continue on the first island and in the castle */
 for(const s of [0,NS]){fight(s);admAct('boons');admAct('stats');const want=J([P.bo,P.sk]);const ok1=Object.keys(BOONS).every(k=>bo(k)===3)&&SK.every(q=>P.sk[q.k]===10);toTitle();readRun(1);resumeRun();if(cut)endCut();
  rec('island '+s+': Give all boons and Max stats, then quit and continue: still there',ok1&&J([P.bo,P.sk])===want&&mode==='play',{s,want,got:J([P.bo,P.sk]),ck:!!CKA})}

 /* 6. every button that changes something shows a line */
 fight(5);const ac=btns().filter(a=>!a.startsWith('tp:')&&a!=='lock');const quiet=[];
 for(const a of ac){const s0=calm()+J([P.bo,P.sk,P.sp]);admAct(a);if(calm()+J([P.bo,P.sk,P.sp])!==s0&&!admM)quiet.push(a);if(!admM)quiet.push('no line: '+a)}
 rec('every admin button shows a line (a change or why not)',quiet.length===0,quiet.slice(0,10));

 fight(5);admAct('own:sh:lng');const l1=admM;admAct('own:sh:std');const l2=admM;
 rec('owning a first shield says it is carried too; a second one is only owned',l1==="Tower Shield is owned now and carried."&&l2==="Knight's Shield is owned now."&&SAVE.she==='lng',{l1,l2});
 /* 7. the panel: a click keeps the scroll place; nothing is wider than the panel */
 fight(5);enemies=[];clearStage();BOFF=null;openMenu('admin');const mn=$('menu'),h=[...document.querySelectorAll('#adl .adh')].find(e=>/Relics/.test(e.textContent));
 mn.scrollTop=h.offsetTop-40;const st0=mn.scrollTop;const bt=$('adl').querySelector('[data-adm="own:rl:ember"]');bt.click();const st1=mn.scrollTop;
 rec('a click deep in the list keeps the scroll place',st0>200&&Math.abs(st1-st0)<4&&SAVE.relics.includes('ember'),{st0,st1});
 const wide=[...document.querySelectorAll('#tab-admin *')].filter(e=>e.getBoundingClientRect().right>mn.getBoundingClientRect().right+1).map(e=>e.tagName+'.'+e.className);
 rec('nothing in the admin tab sticks out of the panel',wide.length===0&&mn.scrollWidth<=mn.clientWidth+1,{wide:wide.slice(0,5),sw:mn.scrollWidth,cw:mn.clientWidth});
 /* a button reached with the keyboard is not left under the sticky result line */
 const hb=[...$('adl').querySelectorAll('[data-adm^="own:pk:"]')][3];mn.scrollTop=0;mn.scrollTop=hb.getBoundingClientRect().top-mn.getBoundingClientRect().top-4;hb.focus();
 const mb=$('ad-msg').getBoundingClientRect().bottom,bt2=hb.getBoundingClientRect().top;
 rec('a focused button is scrolled clear of the sticky line',bt2>=mb-1,{bt2,mb});
 const hd=[...document.querySelectorAll('#adl .adh')].map(e=>e.textContent);
 rec('picker headings say what the steppers count',hd.some(x=>/^Shields.*level 1 to 5$/.test(x))&&hd.some(x=>/^Armor.*level 0 to 3$/.test(x))&&hd.some(x=>/^Perks.*level 1 to 5$/.test(x)),hd);
 /* the sticky result line is as wide as the list under it, so nothing scrolled under it shows beside it */
 const mw=$('ad-msg').getBoundingClientRect().width,lw=$('adl').getBoundingClientRect().width;
 rec('the sticky result line spans the whole list',mw>=lw-1,{mw,lw});
 /* every level stepper of a picker carries the word Level; boons and skills do not */
 const lvS=[...$('adl').querySelectorAll('.ads')].filter(e=>/lv:(sh|ar|pk):/.test(e.querySelector('button').dataset.adm)),runS=[...$('adl').querySelectorAll('.ads')].filter(e=>/lv:(bo|sk):/.test(e.querySelector('button').dataset.adm));
 rec('picker steppers say Level, boon and skill steppers do not',lvS.length===Object.keys(SH).length+Object.keys(AR).length+Object.keys(PK).length&&lvS.every(e=>/^Level/.test(e.parentElement.textContent))&&runS.every(e=>!/Level/.test(e.parentElement.textContent)),{n:lvS.length});
 closeMenu();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

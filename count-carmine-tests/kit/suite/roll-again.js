/* "Roll again": once on every island the three boons offered may be changed for three others (rollAgain, BOFF.rr). With a real click on its button and with the key R in the camp's "next" tab.
   None of the three before comes again; the second try is refused; the next island gives a new one; saved and loaded, a used roll stays used (r.bf.rr) and the new cards stay.
   The build before (live140) has no rollAgain: it fails the first check, and the checks that the button and the key exist */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;const DT=1/120;
 const NEW=typeof rollAgain==='function';
 rec('this build has "Roll again" (rollAgain)',NEW,'no rollAgain: the build before the update');
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 let ts=1e6;const frames=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}};
 const hit=k=>{kev('keydown',k);frames(2/60);kev('keyup',k);frames(2/60)};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;fade=0;keys()};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 /* a cleared island s with its offer, the camp open on the "next" tab as after walking to the right edge */
 const cleared1=s=>{setupStage(s,def(s));cut=null;fade=0;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;stats();P.hp=P.mh;clearStage();pending=true;openMenu('next');return BOFF?BOFF.ids.slice():[]};
 const cards=()=>[...document.querySelectorAll('#bnl button[data-boon]')].map(b=>b.dataset.boon);
 const rbtn=()=>document.querySelector('#bnl button[data-rl]');
 const click=b=>b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));
 /* ---- a click ---- */
 fresh();const a0=cleared1(4);
 rec('a cleared island offers three boons, and under them a button "Roll again" with its key and the words "Once on every island"',a0.length===3&&cards().join()===a0.join()&&!!rbtn()&&/Roll again/.test(rbtn().textContent)&&/Once on every island/.test($('bnl').textContent),{a0,cards:cards(),txt:$('bnl').textContent.slice(-120)});
 if(rbtn())click(rbtn());const a1=BOFF?BOFF.ids.slice():[];out.data.click={a0,a1};
 rec('a click on it: three other boons, none of the three before, and the cards on the screen are the new ones',a1.length===3&&!a1.some(k=>a0.includes(k))&&new Set(a1).size===3&&cards().join()===a1.join(),{a0,a1,cards:cards()});
 rec('it is used up: the button is gone, the camp says "You have rolled again on this island", BOFF.rr is set',!rbtn()&&/You have rolled again on this island/.test($('bnl').textContent)&&BOFF&&BOFF.rr===1&&!BOFF.done,{rr:BOFF&&BOFF.rr});
 {const again=NEW?rollAgain():null,a2=BOFF.ids.slice();kev('keydown','r');frames(3/60);kev('keyup','r');frames(2/60);
  rec('a second roll on the same island is refused, by the function and by the key R: the cards stay',again===false&&a2.join()===a1.join()&&BOFF.ids.join()===a1.join(),{again,a2,now:BOFF.ids})}
 /* ---- saved and loaded with the offer open ---- */
 {closeMenu();saveRun();const r=clone(RUN);out.data.saved=r&&r.bf;
  rec('the checkpoint keeps the new cards and that the roll is used (bf.rr = 1), no boon taken yet',!!r&&r.st==='b'&&r.bf&&r.bf.rr===1&&r.bf.ids.join()===a1.join()&&r.bf.done==='',r&&r.bf);
  localStorage.setItem('__probe','1');readRun(1);RUN=r;resumeRun();cut=null;fade=0;pending=true;openMenu('next');
  rec('loaded again: the same three cards, still no second roll (no button, R does nothing, rollAgain says no)',BOFF&&BOFF.ids.join()===a1.join()&&BOFF.rr===1&&!rbtn()&&(()=>{hit('r');return BOFF.ids.join()===a1.join()&&(NEW?rollAgain():null)===false})(),{ids:BOFF&&BOFF.ids,rr:BOFF&&BOFF.rr});
  /* and the pick still works after a roll: key 2 takes the second card */
  const want=BOFF.ids[1];hit('2');rec('after the roll the key 2 takes the second of the new cards',BOFF.done===want&&bo(want)===1,{want,done:BOFF.done});
  rec('once a boon is taken there is nothing to roll',!rbtn()&&(NEW?rollAgain():null)===false&&BOFF.ids.join()===a1.join());closeMenu()}
 /* ---- the key R, on the next island: a new roll there ---- */
 {const b0=cleared1(5);rec('the next island has its own roll: the button is back and BOFF.rr is 0',!!rbtn()&&BOFF&&!BOFF.rr&&b0.length===3,{rr:BOFF&&BOFF.rr});
  hit('r');const b1=BOFF.ids.slice();out.data.key={b0,b1};
  rec('the key R in the camp rolls: three others, none of those before, shown on the cards; the button is gone',b1.length===3&&!b1.some(k=>b0.includes(k))&&cards().join()===b1.join()&&BOFF.rr===1&&!rbtn(),{b0,b1,cards:cards()});
  hit('r');hit('r');rec('R again does nothing',BOFF.ids.join()===b1.join());closeMenu()}
 /* ---- R outside the "next" tab, or with the camp shut, never rolls ---- */
 {const c0=cleared1(6);closeMenu();pending=false;hit('r');const c1=BOFF.ids.slice();openMenu('skills');hit('r');const c2=BOFF.ids.slice();closeMenu();
  rec('R with the camp shut, or on another tab of the camp, rolls nothing',c1.join()===c0.join()&&c2.join()===c0.join()&&!BOFF.rr,{c0,c1,c2,rr:BOFF.rr})}
 /* ---- what a roll offers obeys the rules of an offer: no boon the hero has in full, no cursed one twice, 200 rolls ---- */
 if(NEW){let bad=0,same=0,short=0,cu2=0;for(let i=0;i<200;i++){const s=2+i%9;setupStage(s,def(s));cut=null;P.bo={};if(i%3===0)P.bo.might=3;if(i%4===0)P.bo.cblood=1;stats();clearStage();const x=BOFF.ids.slice(),ok=rollAgain(),y=BOFF.ids.slice();
   if(!ok)bad++;if(y.some(k=>x.includes(k)))same++;if(y.length!==3||new Set(y).size!==3)short++;if(y.filter(k=>BOONS[k].cu).length>1||y.some(k=>bo(k)>=BOONS[k].max))cu2++}
  rec('200 rolls on islands 3 to 11: always three different boons, never one of those before, never one the hero has in full, never two cursed ones',!bad&&!same&&!short&&!cu2,{bad,same,short,cu2})}
 /* ---- an old checkpoint without rr: the roll is still to be had ---- */
 {const s0=cleared1(7);closeMenu();saveRun();const r=clone(RUN);delete r.bf.rr;readRun(1);RUN=r;resumeRun();cut=null;pending=true;openMenu('next');
  rec('a checkpoint from before the update (no rr in it) loads with the roll still to be had',BOFF&&BOFF.ids.join()===s0.join()&&!BOFF.rr&&(!NEW||!!rbtn()),{rr:BOFF&&BOFF.rr});closeMenu()}
 rec('no error in the page',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

/* The tutorial at a real first visit (step 2): an untouched page (the kit's fresh profile: nothing stored), real clicks and key presses only.
   Save 1: Begin, "Begin without a password", Easy: the tutorial; Enter skips it to the first island, on Easy. Then save 2 (empty), opened from
   Saves, after looking around first (every camp tab, a race picked, which saves the save; How to play; Saves): Begin, "Begin without a password",
   Back, Begin again (straight to the difficulty), Normal: the tutorial again; Enter: the first island, on Normal. Leaving the run for the main
   menu in between is the game's own toTitle(), and the frames are run as in every test (frame(ts)) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;let ts=performance.now()+1000;last=ts;   /* the game's own frame loop, driven here as in every test: frame(ts) runs keys, steps, drawing and the menu */
const wait=ms=>{for(let t=0;t<ms-1e-9;t+=1000/60){ts+=1000/60;frame(ts)}return new Promise(r=>setTimeout(r,0))};
const tb=sel=>$('title').querySelector(sel);
const click=async(el,what,ms)=>{if(!el)throw new Error('no button: '+what);el.click();await wait(ms||150)};
const key=async(k,ms)=>{window.dispatchEvent(new KeyboardEvent('keydown',{key:k}));await wait(80);window.dispatchEvent(new KeyboardEvent('keyup',{key:k}));await wait(ms||300)};
const beginTxt=()=>((tb('button[data-t="new"]')||{}).textContent||'');
(async()=>{try{
 await wait(600);
 rec('1 an untouched first visit: nothing stored yet, and the main menu offers Begin',mode==='title'&&localStorage.length===0&&/^Begin/.test(beginTxt())&&SAVE.t===0&&!RUN,{mode,keys:localStorage.length,begin:beginTxt(),t:SAVE.t});
 await click(tb('button[data-t="new"]'),'Begin');const v1=TS.view;await click(tb('button[data-t="first-skip"]'),'Begin without a password');const v2=TS.view;
 await click(tb('button[data-dgo="0"]'),'Easy',400);
 rec('2 save 1: Begin, "Begin without a password", Easy: the tutorial, set to go on to the run',v1==='first'&&v2==='diff'&&!!TUT&&TUT.then===1&&mode==='play'&&CUR.goal==='tut',{v1,v2,tut:!!TUT,mode,goal:CUR&&CUR.goal});
 await key('Enter',700);
 rec('3 Enter skips it: the first island of the run, on Easy',!TUT&&mode==='play'&&CUR.goal!=='tut'&&wv===1&&DIFF===0,{tut:!!TUT,mode,goal:CUR&&CUR.goal,wv,DIFF});
 toTitle();await wait(300);
 await click(tb('button[data-t="saves"]'),'Saves');await click(tb('button[data-so="2"]'),'open save 2',300);
 rec('4 save 2, opened from Saves: empty, and the main menu offers Begin',SLOT===2&&SAVE.t===0&&!RUN&&/^Begin/.test(beginTxt()),{SLOT,t:SAVE.t,run:!!RUN,begin:beginTxt()});
 await click(tb('button[data-t="camp"]'),'Camp',250);const m0=menuOpen;
 for(const t of ['inv','skills','race','run','save','sound','race'])await click($('menu').querySelector('#tabs button[data-tab="'+t+'"]'),'tab '+t,120);
 await click($('menu').querySelector('button[data-race="human"]'),'race human',150);const t5=SAVE.t;
 await click($('go'),'Close',250);
 await click(tb('button[data-t="how"]'),'How to play');await click(tb('button[data-t="back"]'),'Back');
 await click(tb('button[data-t="saves"]'),'Saves');await click(tb('button[data-t="back"]'),'Back');
 rec('5 looking around first: every camp tab, a race picked (which saves the save), How to play, Saves',m0&&t5>0&&!menuOpen&&mode==='title'&&TS.view==='menu'&&SLOT===2,{m0,t5,menu:menuOpen,mode,view:TS.view,SLOT});
 await click(tb('button[data-t="new"]'),'Begin');const v6=TS.view;await click(tb('button[data-t="first-skip"]'),'Begin without a password');
 await click(tb('button[data-t="back"]'),'Back');await click(tb('button[data-t="new"]'),'Begin again');const v6b=TS.view;
 await click(tb('button[data-dgo="1"]'),'Normal',400);
 rec('6 then Begin, "Begin without a password", Back, Begin again (straight to the difficulty), Normal: the tutorial',v6==='first'&&v6b==='diff'&&!!TUT&&TUT.then===1&&CUR.goal==='tut',{v6,v6b,tut:!!TUT,goal:CUR&&CUR.goal});
 await key('Enter',700);
 rec('7 Enter skips it: the first island of the run, on Normal',!TUT&&mode==='play'&&CUR.goal!=='tut'&&wv===1&&DIFF===1,{tut:!!TUT,mode,goal:CUR&&CUR.goal,wv,DIFF});
 rec('no error',!window.__errs||!window.__errs.length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}finish()})();
})();

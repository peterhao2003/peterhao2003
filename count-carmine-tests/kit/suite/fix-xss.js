(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* A save prepared by somebody else must never put markup of its own into the page. Built from the scout's xss-test.js and xss2.js:
    every text field of a save and of a saved run carries markup with a handler; then every camp tab and title view is opened */
 let N=0;
 const X=()=>'<img src=x id=xss'+(++N)+' onerror=window.__x=(window.__x||0)+1>"\'><b id=xsb'+N+'>';
 const hit=()=>{const q=document.querySelectorAll('[id^=xss],[id^=xsb]');return q.length?Array.from(q).slice(0,5).map(e=>e.id+' in #'+((e.closest('[id]:not([id^=xs])')||{}).id)):null};
 const tabs=['next','shop','forge','inv','skills','race','run','save','sound','admin'];
 const sweep=tag=>{const bad=[];const thrown=[];for(const t of tabs){try{mtab=t;if(!menuOpen)openMenu(t);else render()}catch(e){thrown.push(t+': '+String(e).slice(0,120))}const h=hit();if(h)bad.push(t+' -> '+h.join(', '))}
   try{closeMenu()}catch(e){}
   for(const v of ['menu','saves','first','diff','how']){try{TS.view=v;renderTitle()}catch(e){thrown.push('title '+v+': '+String(e).slice(0,120))}const h=hit();if(h)bad.push('title '+v+' -> '+h.join(', '))}
   TS.view='menu';
   rec(tag+': no injected element in any camp tab or title view',!bad.length,bad);if(thrown.length)out.data[tag+' threw']=thrown};
 const pk0=Object.keys(PK).find(k=>k!=='thorns'&&k!=='vamp');   /* thorns is an old perk whose level cleanSave drops */
 const mkSave=()=>({perks:[X(),'vamp',pk0],relics:[X()],eq:[X()],pe:[X()],pl:{vamp:X(),[pk0]:X(),[X()]:3},shs:{std:X(),[X()]:2,thr:5},she:X(),races:[X(),'vampire'],race:X(),tier:X(),tsel:X(),dsel:X(),best:X(),t:Date.now()+1e6,ar:{[X()]:1,helm:X()},aw:[X(),'helm'],al:{helm:X()},tl:X(),wf:{1:X(),[X()]:1},wl:[X(),X()],mat:{iron:X(),wood:X()},gk:X(),fiN:X(),sl:X(),shield:X(),perk:X()});
 const mkRun=(goal,st)=>({v:1,t:X(),s:3,st:st,tier:X(),cur:{s:X(),kind:X(),goal:goal,th:'meadow',name:X(),haz:X(),tall:X(),chest:X(),forge:1,mini:X(),shop:[{k:'boon',id:Object.keys(BOONS)[0],cost:X(),sold:X()},{k:'gear',id:Object.keys(PK)[0],cost:X()},{k:'armor',id:'helm',cost:X()},{k:X(),id:X(),cost:X()}]},p:{hp:X(),sp:X(),spf:X(),bd:X(),bdOn:X(),w:X(),sk:Object.fromEntries(Object.keys(P.sk).map(k=>[k,X()]).concat([[X(),X()]])),bo:{[Object.keys(BOONS)[1]]:X(),[X()]:2},en:{0:X(),1:X()}},ST:Object.fromEntries(Object.keys(ST).map(k=>[k,X()])),co:X(),fu:X(),bf:{ids:[X(),Object.keys(BOONS)[2],Object.keys(BOONS)[3]],done:X()},ch:[{x:300,y:100,item:X()}],mt:[{k:X(),x:100},{k:'iron',x:120}]});
 const code=d=>'CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(d))));
 const plOk=()=>Object.keys(SAVE.pl).every(k=>typeof SAVE.pl[k]==='number'&&SAVE.pl[k]>=1&&SAVE.pl[k]<=5);
 /* 1: the save FILE path (takeFile is what the game calls for a save file that was changed outside the game). This is the hole that was open */
 localStorage.clear();loadSlot(1);
 takeFile({save:mkSave(),run:null,rt:0});
 rec('save file: every perk level is a number from 1 to 5 after loading',plOk(),SAVE.pl);
 rec('save file: the owned perk with a hostile level is still owned',SAVE.perks.includes(pk0)&&SAVE.pl[pk0]===1,{perks:SAVE.perks,pl:SAVE.pl});
 try{startPlay();cut=null}catch(e){out.data.start1=String(e).slice(0,200)}
 sweep('save file, in a run');
 mode='title';try{closeMenu()}catch(e){}
 /* 2: the Inventory writes the level as a number even if a bad value reaches it past cleanSave */
 startPlay();cut=null;SAVE.pl[pk0]=X();P.pls=SAVE.pl;try{openMenu('inv')}catch(e){}
 rec('second lock: a bad level put straight into the live save is not written as markup either',!hit(),hit());try{closeMenu()}catch(e){}
 SAVE.pl[pk0]=1;mode='title';
 /* 3: save code, title mode */
 localStorage.clear();readSave(1);cleanSave();readRun(1);
 let ok=loadCode(code({v:1,save:mkSave(),run:mkRun('rest','a'),rt:X()}));rec('hostile code 1 accepted by loadCode (so the path is exercised)',ok,{});
 rec('save code: perk levels are numbers',plOk(),SAVE.pl);
 sweep('code, title mode');
 /* 4: resume the hostile run on a rest stop (shop tab) */
 try{resumeRun();cut=null}catch(e){out.data.resume1=String(e).slice(0,200)}
 sweep('code, resumed on a rest stop');
 /* 5: a cleared island with a boon offer (next tab) */
 mode='title';ok=loadCode(code({v:1,save:mkSave(),run:mkRun('clear','b'),rt:0}));rec('hostile code 2 accepted',ok,{});
 try{resumeRun();cut=null;pending=true}catch(e){out.data.resume2=String(e).slice(0,200)}
 sweep('code, resumed on a cleared island with boon offer');
 /* 6: raw browser storage */
 pending=false;mode='title';try{closeMenu()}catch(e){}
 localStorage.setItem('cc_save3',JSON.stringify(mkSave()));localStorage.setItem('cc_run1',JSON.stringify({rt:X(),run:mkRun('rest','a')}));
 localStorage.setItem('cc_slots',JSON.stringify({cur:1,s:{1:{n:X(),t:X(),sum:X(),ol:X()},2:{n:X(),sum:X(),t:1},3:{n:X(),sum:X(),ph:X(),salt:X()}}}));
 try{const m=JSON.parse(localStorage.getItem('cc_slots'));for(let n=1;n<=4;n++)if(m.s[n])SLOTS.s[n]=m.s[n];loadSlot(1)}catch(e){out.data.load5=String(e).slice(0,200)}
 sweep('raw storage, title mode');
 try{resumeRun();cut=null}catch(e){out.data.resume5=String(e).slice(0,200)}
 sweep('raw storage, resumed');
 /* 7: an honest save keeps its levels */
 mode='title';try{closeMenu()}catch(e){}localStorage.clear();loadSlot(1);takeFile({save:{perks:[pk0,'vamp'],pl:{[pk0]:4,vamp:5},t:Date.now()},run:null,rt:0});
 rec('an honest save keeps its perk levels (4 and 5)',SAVE.pl[pk0]===4&&SAVE.pl.vamp===5,SAVE.pl);
 out.data.payloads=N;
 /* the handlers of injected pictures run a moment later: wait for them */
 setTimeout(()=>{rec('no injected handler ran',!window.__x,{ran:window.__x});rec('nothing went wrong in the page',!(window.__errs||[]).length,window.__errs);finish()},800);return;
}catch(e){rec('threw',false,String(e&&e.stack||e).slice(0,600))}
finish()})();

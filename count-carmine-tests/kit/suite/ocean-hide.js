(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* ---- pillars, the hide key, and what an attack does to a hero who hides, blocks, parries or stands in it ---- */
 const sea=pre=>{const b=ocean(1,2,pre,1);run(.3);return b},pil=()=>gs.oqPil[1];
 const wave=(k,o)=>oqWarn(k,Object.assign({x:0,y:0,w:WW,h:G+10,pc:.2,d:1},o||{}),.1);
 const go=w=>{run(w.m+.05);return w.res};
 let b=sea();
 rec('three pillars stand in the level, no ledges',gs.oqPil.length===3&&PL.length===0&&gs.oqPil.every(p=>p.x>100&&p.x<WW-100),{p:gs.oqPil});
 {let far=0;for(let x=30;x<=WW-30;x+=5)far=Math.max(far,Math.min(...gs.oqPil.map(p=>Math.max(0,Math.abs(p.x-x)-OQ_HIDR+4))));const slow=272*.6*.85*.7;out.data.reach={far,slow,need:far/slow};
  rec('fair: the slowest hero (armour, heavy load) ends the longest heavy swing and still reaches a pillar from anywhere inside the warning of a hide attack',Math.max(...WP.map(w=>w.H.t))/.85+far/slow<OQ_HMIN,{far,slow,h:WP.map(w=>w.H.t)})}
 P.x=pil().x+30;keys();press('h');run(.02);rel('h');
 rec('H next to a pillar hides the hero',P.oqHid===1&&oqHid()&&P.oqPx===pil().x,{h:P.oqHid});
 run(.4);rec('the hero slides behind the pillar',Math.abs(P.x-pil().x)<1,{x:P.x});
 {const h=P.hp,w=wave('r');rec('a red attack is unblockable and flagged hide by default',w.unb&&w.hide&&w.m===OQ_HMIN,{m:w.m});const r=go(w);rec('hidden: an attack flagged hide misses',r===4&&P.hp===h,{r,hp:P.hp,h})}
 {const h=P.hp,w=wave('w');rec('a blue attack can be blocked and does not care about hiding',!w.unb&&!w.hide&&w.m===OQ_WMIN,{m:w.m});const r=go(w);rec('hidden: an attack not flagged hide still hits',r===1&&P.hp<h,{r})}
 /* cannot attack while hidden: sword E, R, G, shield X; bow E held; trident Q */
 const tryAll=()=>{let bad='';for(const k of ['e','r','g','q','x']){keys();P.st=P.ms;P.cds[P.w]=0;P.shcd=0;P.hurt=0;press(k);run(.5,()=>{if(P.act||P.sk0||P.shOut||knives.length||P.bqDr>0||(P.trT&&P.trT.length))bad+=k});rel(k)}return bad};
 P.hp=P.mh;rec('hidden with the sword: E, R, G, Q and X do nothing',tryAll()===''&&P.oqHid===1,{bad:tryAll()});
 b=sea(()=>{SAVE.wf[3]=1;SAVE.wl=[3]});P.w=3;stats();P.x=pil().x;press('h');run(.02);rel('h');rec('hidden with the bow: no draw, no arrow, no skill',P.oqHid===1&&tryAll()===''&&P.oqHid===1,{});
 b=sea(()=>{SAVE.wf[6]=1;SAVE.wl=[6];SAVE.shs.thr=2;SAVE.she='thr'});P.w=6;stats();P.x=pil().x;press('h');run(.02);rel('h');
 {const tr0=JSON.stringify([P.trOut,P.trS,P.act,P.sk0]);const bad=tryAll();rec('hidden with the trident and the throwing shield: no stab, no throw, no shield',P.oqHid===1&&bad===''&&!P.shOut&&JSON.stringify([P.trOut,P.trS,P.act,P.sk0])===tr0,{bad,tr0})}
 keys();press('h');run(.02);rel('h');rec('H again leaves at once',P.oqHid===0,{});
 press('e');run(.1);rel('e');rec('and the hero can attack again',!!P.act,{act:P.act});run(1);
 for(const k of ['a','d','w','s','c']){P.x=pil().x;P.act='';P.dash=0;P.dcd=0;keys();press('h');run(.02);rel('h');const was=P.oqHid;press(k);step(DT);rel(k);rec('hidden, then '+k.toUpperCase()+': out in the same step',was===1&&P.oqHid===0,{was,h:P.oqHid});run(.5)}
 keys();P.x=pil().x+OQ_HIDR+30;P.dash=0;press('h');run(.02);rel('h');rec('H away from a pillar does nothing',P.oqHid===0,{x:P.x});
 /* not hidden: red hurts through a block, blue is blocked or parried, outside the shape nothing happens */
 b=sea();P.x=400;{const h=P.hp,r=go(wave('r'));rec('not hidden: the red wave hurts, at least its share of max health',r===1&&h-P.hp>=P.mh*.2-.01,{r,d:h-P.hp})}
 P.hurt=0;P.hp=P.mh;keys();press('f');run(.6);{const h=P.hp,st=P.st,r=go(wave('w'));rec('a held block stops a blue attack and costs stamina',r===3&&P.hp===h&&P.st<st,{r})}
 P.hurt=0;{const h=P.hp,r=go(wave('r'));rec('a block does not stop a red attack',r===1&&P.hp<h,{r})}rel('f');run(1.5);
 P.hurt=0;P.hp=P.mh;P.pcd=0;{const w=wave('w');run(w.m-.1);press('f');run(.2);rel('f');rec('a parry in time stops a blue attack without damage',w.res===2&&P.hp===P.mh,{r:w.res})}
 P.hurt=0;P.x=200;P.y=G;{const h=P.hp,w=oqWarn('w',{x:600,y:G-100,r:50,pc:.2},.5);rec('outside the shape nothing happens',go(w)===0&&P.hp===h,{})}
 P.hurt=0;P.x=600;P.y=G-70;P.vy=0;{const h=P.hp,w=oqWarn('w',{x:600,y:G-100,r:50,pc:.2},.5);run(.01);P.y=G-70;rec('a circle is tested in x and y: a swimming hero inside it is hit',go(w)===1&&P.hp<h,{})}
 P.hurt=0;P.x=600;P.y=G;{const h=P.hp,w=oqWarn('w',{x:600,y:G-200,r:50,pc:.2},.5);rec('and a hero under it on the sea floor is not',go(w)===0&&P.hp===h,{})}
 {let got=null;const w=oqWarn('s',{x:0,y:0,w:10,h:10,on:(q,r)=>{got=[q===w,r]}},.5);rec('purple: unblockable; the on() callback hears the result',w.unb&&w.hide&&(run(OQ_HMIN+.1),got&&got[0]&&got[1]===0),{got})}
 run(.5);rec('spent warnings are removed',gs.oqW.length===0,{n:gs.oqW.length});
 /* the first 0.7 s after arriving are safe, as everywhere */
 b=sea();qfArrive();{const h=P.hp;oqWarn('w',{x:0,y:0,w:WW,h:G+10,pc:.2},.45);run(.5);rec('an attack inside the 0.7 s of safety on arrival does not hurt',P.hp===h,{})}
 /* outside the ocean the key does nothing */
 stage(5,'clear',2,'lagoon',null,'flood');run(.3);press('h');run(.05);rel('h');rec('lagoon: H does nothing, oqHid() is false',!P.oqHid&&!oqHid()&&document.querySelector('#pad button[data-k="h"]').style.display==='none',{});
 /* touch pad and bindings */
 b=sea();{const pb=document.querySelector('#pad button[data-k="h"]');rec('the touch pad has a Hide button, shown in the ocean',!!pb&&pb.textContent==='Hide'&&pb.style.display==='',{});
  keys();pb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerType:'touch'}));rec('it presses the hide action',K.h===1,{});pb.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));rec('and releases it',!K.h,{})}
 rec('the bindings list has a row for hiding, default H, not a needed action',!!SGA.h&&SGA.h.def.join()==='h'&&!SGA.h.req&&/Hide/.test(SGA.h.n),{});
 openMenu('sound');rec('the Settings tab lists it',document.querySelectorAll('#sg-keys .r').length===Object.keys(SGA).length&&/Hide behind a pillar/.test($('sg-keys').textContent),{});closeMenu();
 {keys();window.dispatchEvent(new KeyboardEvent('keydown',{key:'h',bubbles:true}));const d=K.h;window.dispatchEvent(new KeyboardEvent('keyup',{key:'h',bubbles:true}));rec('a real H key press reaches the action letter h',d===1&&!K.h,{d})}
 /* a player who had already given physical H to another action keeps that; hiding then has no key until they choose one */
 {const k=sgDef();k.e=['e','h'];localStorage.setItem('cc_set1',JSON.stringify({v:1,keys:Object.assign({},k,{h:undefined}),prefs:{}}));sgLoad();sgApply();
  rec('stored bindings that already use H keep it; hide waits for a key',alias.h==='e'&&!SG.b.h.some(x=>x),{a:alias.h,b:SG.b.h});
  SG.b.h=['j',''];sgApply();P.x=pil().x;keys();window.dispatchEvent(new KeyboardEvent('keydown',{key:'j',bubbles:true}));run(.02);window.dispatchEvent(new KeyboardEvent('keyup',{key:'j',bubbles:true}));
  rec('hide rebound to J: J hides, and texts name J',P.oqHid===1&&sgKey('h')==='J',{h:P.oqHid,k:sgKey('h')});
  localStorage.removeItem('cc_set1');sgLoad();sgApply()}
 /* the way a player really does it: swim to the pillar with the move key still held, or press H during a swing or a bow draw */
 b=sea();P.x=pil().x-60;keys();press('d');run(.25);press('h');run(.05);rel('h');rec('H with the move key still held: hidden, and stays hidden while it is held',P.oqHid===1,{h:P.oqHid,x:P.x});
 run(.5);rec('still hidden, behind the pillar, not swimming away',P.oqHid===1&&Math.abs(P.x-pil().x)<1,{x:P.x,px:pil().x});
 rel('d');run(.1);press('d');step(DT);rec('letting go and pressing the move key again leaves',P.oqHid===0,{});rel('d');
 b=sea();P.x=pil().x+10;keys();press('r');run(.1);rel('r');const inSw=P.act==='H';press('h');run(.05);rel('h');const notYet=P.oqHid;run(1);
 rec('H during a heavy swing: the hero hides as soon as the swing ends',inSw&&!notYet&&P.oqHid===1,{inSw,notYet,h:P.oqHid});
 b=sea();P.x=pil().x+10;keys();P.dcd=0;press('c');run(.03);rel('c');const inDash=P.dash>0;press('h');run(.05);rel('h');run(.6);rec('H during a swim boost next to a pillar: hidden when it ends, if still in reach',inDash&&(P.oqHid===1||Math.abs(P.x-pil().x)>=OQ_HIDR),{inDash,h:P.oqHid,x:P.x});
 b=sea(()=>{SAVE.wf[3]=1;SAVE.wl=[3]});P.w=3;stats();P.x=pil().x+10;keys();run(.3);press('e');run(.4);const dr=P.bqDr>0,n0=P.bqN,st0=P.st;press('h');run(.05);rel('h');run(.4);rel('e');run(.5);
 /* a held draw exists only with the reworked bow; the old bow shoots on the press */
 if(typeof bqD==='function')rec('H while the bow is drawn: hidden, the draw is dropped, no arrow leaves and none is spent',dr&&P.oqHid===1&&!knives.length&&P.bqN>=n0&&!(P.bqDr>0),{dr,h:P.oqHid,n:P.bqN,n0,k:knives.length});
 /* no key for hiding: the texts say so */
 {SG.b.h=['',''];sgApply();rec('with no key bound the banner text asks for one',/choose one in Settings/.test(oqHK()),{t:oqHK()});localStorage.removeItem('cc_set1');sgLoad();sgApply();rec('back to H',oqHK()==='H',{})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

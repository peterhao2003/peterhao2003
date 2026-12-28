(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 if(typeof OQ_PW!=='undefined'){OQ_PW.hp=[1,1];OQ_PW.d=[1,1]}if(typeof DIFU!=='undefined')DIFU.fill(1);   /* DIFU: and without the raise of 2.9.1 for every enemy, 10 to 30 % by difficulty (enemy-health-up.js and ocean-strength.js check that one) */   /* at the strength these checks were written for: the bosses' health and damage are 5 and 3.5 times that since 2026-12-22 (God 6 and 4.5; ocean-strength.js) */
 window.__noCamp=1;window.__oqOn=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* A whole boss made only with the hooks of the oq block. It replaces the placeholder crab (same key). */
 oqBoss('crab',{nm:'Example Snapper',lim:240,pil:[220,520,820],
  setup(b){                                   /* once, when the level is built. b.st is yours; keep your targets on b */
   b.st.cd=2;b.st.ph=1;b.st.n=0;
   b.body=oqTgt(b,{x:WW-240,y:G-50,r:34,hp:1200});     /* hp is the HARD number; God gets 1.25 times that by itself */
   b.claw=oqTgt(b,{x:WW-300,y:G-90,r:18,hp:600});b.claw.inv=1},   /* inv=1: cannot be hit or locked onto yet */
  ai(b,dt){const st=b.st,o=b.body;            /* every step while the boss lives (not in scenes, not while the camp is open) */
   if(!o.dead){o.oqx=WW-240+Math.sin(b.t*.8)*120;o.oqy=G-50}                 /* move a target: write oqx and oqy, never x and y */
   if(!b.claw.dead){b.claw.oqx=o.oqx-60;b.claw.oqy=G-90+Math.sin(b.t*3)*8}
   if(st.ph===1&&o.hp<o.mh*.5){st.ph=2;b.claw.inv=0;say('The claw comes out!',2);sfx('oq_ex_phase')}
   st.cd-=dt;if(st.cd>0)return;st.cd=st.ph===2?3:4;st.n++;
   if(st.n%3===0)oqWarn('r',{x:0,y:G-120,w:WW,h:130,d:20,pc:.3},2);          /* red sweep over the sea floor: hide, or swim above it */
   else oqWarn('w',{x:o.oqx-70,y:G-40,r:60,d:14,pc:.12,on:(w,res)=>{if(res===2)st.cd+=1.5}},.8)},   /* blue snap; a parry makes the boss wait */
  draw(b,k){if(k!=='bk')return;               /* 'bk' behind foes and hero, 'fr' in front of everything. Still called during your defeat scene */
   const o=b.body,s=b.sink||0;g.globalAlpha=1-s*.6;
   g.fillStyle=o.hf>0?'#ffffff':'#d8603a';g.strokeStyle='#04121e';g.lineWidth=2;g.beginPath();g.ellipse(o.oqx,o.oqy+s*40,46,30,0,0,TAU);g.fill();g.stroke();
   if(!b.claw.dead){const c=b.claw;g.fillStyle=c.inv?'#7a3a2a':c.hf>0?'#ffffff':'#ff8a5a';circ(c.oqx,c.oqy,c.oqr);g.fill();g.stroke()}},
  bar(b,x,y,w,h){g.fillStyle='#120a22';g.fillRect(x+w/3-1,y-1,2,h+2)},        /* a mark on the health bar */
  down(b,o){if(o===b.claw)say('The claw breaks!',2)}});                       /* one target fell; the skeleton ends the fight when all are down */
 oqScene('crab',b=>({d:1.6,beats:[[0,()=>sfx('oq_ex_death')],[0,1.5,u=>{b.sink=u}]]}));   /* the defeat scene: a scene object for scPlay */
 oqPose(0,'L',sp=>{sp.lean+=.2;return sp});                                   /* the sword's light swing leans further under water */
 /* ---- the worked example of HOOKS.md (ex-boss.js, pasted above this line by rx.sh) is a real boss: every hook is called as the page says ---- */
 const kill=o=>{o.hp=1;o.inv=0;hurtFoe(o,5,'X')};
 let b=ocean(1,2);
 rec('oqBoss replaced the placeholder; setup ran; pil and lim are read',b.nm==='Example Snapper'&&b.def===OQB.crab&&b.tg.length===2&&gs.oqPil.map(p=>p.x).join()==='220,520,820'&&gs.oqT0===240,{nm:b.nm});
 rec('oqTgt: Hard health as given, in enemies[], flagged oq',b.body.mh===1200&&b.claw.mh===600&&enemies.includes(b.body)&&b.body.oq===b&&b.body.t==='oqt',{});
 rec('inv=1: the claw is no target yet',!foes().includes(b.claw)&&foes().includes(b.body)&&hurtFoe(b.claw,5,'L')===false,{});
 P.x=100;P.y=G-250;P.vy=0;const x0=b.body.x;let kinds='',maxw=0;run(11,()=>{P.y=G-250;P.vy=0;for(const w of gs.oqW)if(!w.seen){w.seen=1;kinds+=w.k}maxw=Math.max(maxw,gs.oqW.length)});
 rec('ai runs every step: the target follows oqx/oqy',b.body.x!==x0&&b.body.x===b.body.oqx&&b.t>10.9,{x:b.body.x,t:b.t});
 rec('oqWarn: two blue snaps, then the red sweep',kinds.startsWith('wwr'),{kinds});
 rec('a hero swimming above the sweep is not hit',P.hp===P.mh,{hp:P.hp});
 b.body.hp=b.body.mh*.45;run(.1);rec('phase 2: the claw can be hit',b.claw.inv===0&&foes().includes(b.claw)&&/claw comes out/.test(msg.t),{});
 kill(b.claw);run(.05);rec('def.down hears of a fallen target; the fight goes on',/claw breaks/.test(msg.t)&&!b.dead&&!cleared,{m:msg.t});
 window.__noCamp=0;kill(b.body);rec('last target down: the registered defeat scene plays',b.dead===1&&!!SCN&&SCN.k==='oq'&&!cleared,{scn:!!SCN});
 run(.8);rec('the scene drives the boss\'s own drawing state',b.sink>.3&&b.sink<1&&!!SCN,{s:b.sink});
 {const t=gs.oqT;run(1.2);rec('the scene ends by itself, the clock stood still, then oqWin: level cleared',!SCN&&cleared&&(SAVE.oq&1)===1&&Math.abs(gs.oqT-t)<.1,{scn:!!SCN,cleared})}
 window.__noCamp=1;
 b=ocean(1,3);rec('God: 1.25 times the health, from the same numbers',b.body.mh===1500&&b.claw.mh===750,{});
 window.__noCamp=0;kill(b.claw);kill(b.body);run(.2);press('enter');run(.1);rel('enter');rec('Enter skips the defeat scene; the outcome is the same',!SCN&&cleared,{});window.__noCamp=1;
 b=ocean(1,2);kill(b.claw);kill(b.body);run(.05);rec('with scenes off (tests) the win comes at once',cleared&&!SCN,{});
 /* oqPose */
 b=ocean(1,2,null,1);b.st.cd=1e9;P.w=0;P.act='L';P.e=.1;P.sv=0;const sea=swingPose().lean;stage(5,'clear',2);P.w=0;P.act='L';P.e=.1;P.sv=0;const land=swingPose().lean;
 rec('oqPose: the registered pose is used in the ocean only',Math.abs(sea-land-.2)<1e-9,{sea,land});
 /* a boss whose code throws does not stop the game */
 oqBoss('serp',Object.assign({},OQB.serp,{ai(){throw new Error('boom')}}));b=ocean(2,2);run(.5);
 rec('an error inside a boss is caught and kept in oqErr; the game goes on',/boom/.test(oqErr)&&mode==='play'&&gs.oqT<270,{oqErr});oqErr='';
 /* which swings pass through oqPose: every weapon, light and heavy, drawn in the middle of the swing */
 {const seen={},acts={};for(let w=0;w<=6;w++)for(const k of ['L','H'])oqPose(w,k,sp=>{seen[w+k]=1;return sp});
  for(let w=0;w<=6;w++){ocean(1,2,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w]},1);P.w=w;stats();
   for(const k of ['e','r']){keys();P.st=P.ms;P.act='';P.sk0='';P.acd=0;P.x=300;P.y=G;press(k);run(w===3&&k==='e'?.9:.06);rel(k);let n=0;run(1.3,()=>{if(P.act){acts[w+P.act]=1;if(n++%4===0)draw()}})}}
  out.data.poseSeen=Object.keys(seen).sort().join(' ');out.data.poseActs=Object.keys(acts).sort().join(' ');
  rec('oqPose is reached by the light and heavy swing of sword, spear, axe, daggers and rapier',['0L','0H','1L','1H','2L','2H','4L','4H','5L','5H'].every(q=>seen[q]),{seen:out.data.poseSeen,acts:out.data.poseActs})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

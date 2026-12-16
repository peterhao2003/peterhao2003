/* WHOLE RUNS: title -> isle 1 ... mini boss islands ... the castle -> win, through the real frame loop.
   Each seed is played twice: A with every scene on, B with window.__noCamp (scenes off) and the same routes, boons, choices and blows.
   After every step the digests (outcome fields free of random numbers and clocks) of A and B must be equal. */
window.__quiet=1;
const WPN=[0,1,2,3,4,5,6,'fists'],SEEDS=(window.__seeds||[11,22]);
function onePass(on,seed,plan,A){
 rwS=seed;window.__reseed(seed*7);window.__noCamp=on?0:1;const tag=(on?'A':'B')+seed,dg=[];
 LBL=tag+' start';if(!newRun(plan.d)){rec(tag+' new run starts',false,state());return dg}
 for(let n=0;n<40;n++){
  const i=wv;LBL=tag+' isle '+i+' '+CUR.goal;
  if(!arrive())break;
  if(!on&&A){const a=A.routes[i];if(a)ROUTE[i]=clone(a)}
  dg.push(['arrive '+i,dig()]);rest(LBL+' arrived');
  /* input works: a short walk moves the hero */
  {const x0=P.x;press('d');play(.25);rel('d');play(.05);if(CUR.goal!=='boss')rec(LBL+' walking moves the hero',P.x>x0+5,{x0,x:P.x,st:state()})}
  if(CUR.goal==='mini'||CUR.goal==='boss'){
   const w=plan.w[i];arm(w);
   const o=CUR.goal==='boss'?B:enemies.find(e=>e.mini);
   if(o===B){B.s='idle';B.t=9;B.x=560;B.y=G-34;B.guard=0}else{o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0}
   P.x=440;P.y=G;P.on=true;P.vy=0;P.f=1;eshots=[];zones=[];enemies.forEach(e=>{if(e!==o)e.dead=1});
   o.hp=1;hurtFoe(o,999,'H');
   if(on){rec(LBL+' the finisher starts (weapon '+w+')',!!SCN&&SCN.k==='fin',state());
    const d=SCN?SCN.d:0,sk=plan.fs[i];
    if(SCN){if(sk<0)until(()=>!SCN,d+1,'finisher ends by itself');else{play(sk*d);tapK('tab');rec(LBL+' Tab during a finisher opens no camp',!menuOpen,state());play(.25);if(SCN)tapK('enter');until(()=>!SCN,1,'finisher skipped by Enter')}}}
   if(o===B){if(!until(()=>mode==='win',8,'the Count dies and the win comes'))break;dg.push(['win',dig()]);rec(LBL+' win: Count not hidden for ever',true);return dg}
   until(()=>cleared,2,'mini boss island cleared after the finisher');rec(LBL+' hero on solid ground inside the island after the finisher',P.x>=10&&P.x<=WW-10&&P.on&&Math.abs(P.vy)<1,state())}
  else{clearIsle();play(.1)}
  if(!on&&A&&BOFF){const a=A.boff[i];if(a&&a.length===BOFF.ids.length)BOFF.ids=a.slice()}
  if(on&&BOFF)plan.boff[i]=BOFF.ids.slice();
  dg.push(['cleared '+i,dig()]);rest(LBL+' cleared');
  /* the camp, now and then, before the exit */
  if(plan.camp[i]){tapK('tab');until(()=>!campBusy(),2,'camp animation');rec(LBL+' the camp opens',menuOpen,state());tapK('tab');play(.1);rec(LBL+' the camp closes',!menuOpen,state())}
  if(!toExit())break;
  if(on)plan.routes[i]=clone(routeOpts(i));
  if(!campPick(1+(plan.b[i]%(BOFF?BOFF.ids.length:1)),plan.r[i]%routeOpts(i).length))break;
  dg.push(['picked '+i,dig()]);
  if(!travel(plan.js[i]))break}
 return dg}
for(const seed of SEEDS){
 rwS=seed;const plan={d:RI(2),w:{},fs:{},js:{},b:{},r:{},camp:{},boff:{},routes:{}};
 for(let i=1;i<=24;i++){plan.w[i]=WPN[RI(WPN.length)];plan.fs[i]=R()<.45?-1:R();plan.js[i]=R()<.3?-1:R()*7;plan.b[i]=RI(3);plan.r[i]=RI(2);plan.camp[i]=R()<.15}
 const a=onePass(true,seed,plan,null),b=onePass(false,seed,plan,plan);
 out.data['steps'+seed]=a.length+'/'+b.length;
 rec('seed '+seed+': both runs take the same steps',a.length===b.length&&a.every((x,i)=>b[i]&&b[i][0]===x[0]),{a:a.map(x=>x[0]).join('|'),b:b.map(x=>x[0]).join('|')});
 let nd=0;for(let i=0;i<Math.min(a.length,b.length);i++){const df=diff(a[i][1],b[i][1]);if(df.px&&(Math.abs(df.px[0]-df.px[1])<=2||a[i][0]==='win'))delete df.px;if(!/mini|boss/.test(a[i][1].cur)){delete df.chx}else if(/^(cleared|picked|arrive)/.test(a[i][0])&&/"goal":"mini"/.test(a[i][1].cur))delete df.px;if(Object.keys(df).length&&nd++<8)rec('seed '+seed+' '+a[i][0]+': scenes on = scenes off',false,df);else if(!Object.keys(df).length)rec('eq',true)}
 out.data['last'+seed]=a.length?a[a.length-1][0]:'';
}
out.data.sndDefeat=SL.filter(x=>x[0]==='defeat').length;

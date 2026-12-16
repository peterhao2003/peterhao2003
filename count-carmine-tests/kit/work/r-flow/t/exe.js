/* EXECUTIONS and LAST STANDS in the real flow: every boss kills the hero (by its own attacks, and by a scripted blow), the execution
   plays or is skipped, then the Defeated panel, Enter, a new run. With Second Wind and the Warded Helm the hero gets up instead.
   Twin: the same blow with scenes off must give the same outcome (mode, run lost, unlocks). */
window.__quiet=1;
const BOSSES=['warlord','archmage','golem','necro','duelist','champion','count'];
/* go to boss t's island through setupStage, with the arrival hop played in real frames */
function bossIsle(t,on){window.__noCamp=on?0:1;newRun(0);
 if(t==='count')setupStage(NS,routeOpts(NS)[0]);else{const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s)}
 arrive();return t==='count'?B:enemies.find(e=>e.mini)}
let seq=0;
for(const t of BOSSES)for(const how of ['blow-play','blow-skip','ai-play','ai-skip']){
 const tw={},wpn=[0,1,2,3,4,5,6,'fists'][RI(8)];
 for(const on of [true,false]){
  if(!on&&how.startsWith('ai'))continue;
  LBL=t+' '+how+(on?' on':' off');seq++;
  const o=bossIsle(t,on);arm(wpn);const d0=SL.filter(x=>x[0]==='defeat').length;
  if(how.startsWith('blow')){if(o===B){B.s='idle';B.t=9}P.hurt=0;P.hp=1;hurtP(999)}
  else{P.hp=Math.min(P.hp,1+P.mh*.05);if(!until(()=>SCN||mode==='lose',40,'boss '+t+' kills an idle hero'))continue}
  if(on){rec(LBL+' the execution starts',!!SCN&&SCN.k==='exe',state());
   if(SCN){const d=SCN.d;rec(LBL+' a sane length',d>=2&&d<=6,{d});
    rec(LBL+' the run is already lost (closing now cannot bring it back)',RUN===null,{RUN:!!RUN});
    if(how.endsWith('skip')){play(R()*d*.9);tapK('enter')}
    until(()=>!SCN,d+1,'execution ends')}}
  if(!until(()=>mode==='lose',2,'Defeated panel comes'))continue;
  play(.5);
  rec(LBL+' after: hero hp 0, no SCN/PZ/cut',P.hp===0&&!SCN&&!PZ&&!cut,state());
  if(/!SCN/.test(String(runOver)))rec(LBL+' the defeat sound plays once',SL.filter(x=>x[0]==='defeat').length-d0===1,{n:SL.filter(x=>x[0]==='defeat').length-d0,at:SL.filter(x=>x[0]==='defeat').slice(-2)});
  if(o&&o!==B&&t!=='duelist')rec(LBL+' the boss is drawn again (not left hidden)',!o.inv||o.dead,{inv:o.inv});   /* Sable vanishes at the end of his scene on purpose */
  if(o===B)rec(LBL+' the Count is drawn again',!B.scGone,{g:B.scGone});
  tw[on]=dig();
  /* Enter: try again -> difficulty -> a new run, clean */
  tapK('enter');play(.1);rec(LBL+' Enter leaves the panel for the title',mode==='title',state());
  if(TS.view==='diff'){tapK('1');play(.2)}
  rec(LBL+' a new run starts clean',mode==='play'&&!P.scKO&&!SCN&&!PZ&&!B&&P.hp===P.mh,state());
  arrive();{const x0=P.x;press('d');play(.3);rel('d');rec(LBL+' input works in the new run',P.x>x0+5,state())}
 }
 if(tw[true]&&tw[false]){const df=diff(tw[true],tw[false]);delete df.px;delete df.scKO;if(df.B&&/^scx:/.test(df.B[0]))delete df.B;rec(t+' '+how+': execution outcome = scenes off',!Object.keys(df).length,df)}
}
/* last stands: Second Wind, then the Warded Helm, then the execution, on one island */
for(const t of ['golem','count']){LBL=t+' last stands';
 const o=bossIsle(t,true);arm(0);P.sw=.4;P.helm=2;if(o===B){B.s='idle';B.t=9}
 P.hurt=0;P.hp=1;hurtP(999);rec(LBL+' Second Wind: no execution, hero up',!SCN&&P.hp>1&&P.swUsed===1&&mode==='play',state());
 play(2.2);P.hurt=0;P.hp=1;hurtP(999);rec(LBL+' Warded Helm: no execution, hero up',!SCN&&P.hp===1&&P.hlUsed===1&&mode==='play',state());
 play(.3);const x0=P.x;press('a');play(.3);rel('a');rec(LBL+' input alive after the helm',Math.abs(P.x-x0)>3||P.x<20,state());
 play(2.2);P.hurt=0;P.hp=1;hurtP(999);rec(LBL+' third death: the execution',!!SCN&&SCN.k==='exe',state());
 until(()=>mode==='lose',8,'lose after the third death');rest(LBL+' end')}

(function(){
/* Simulates the castle fight in each of the Count's three phases on Easy against a hero who plays like a person (walks in and out, jumps,
   blocks now and then) and never dies (health refilled every step). Counts every move he starts, per phase, and checks that each move
   that exists in that phase comes up. His health is held full so the phase never changes. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120,SEC=+(window.__SEC||2000);
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const castle=(d,ph)=>{fresh();keys();DIFF=d||0;SAVE.dsel=DIFF;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];P.bo={};stats();P.hp=P.mh;P.st=P.ms;P.stun=0;P.hurt=0;P.tgh=0;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;B.s='idle';B.t=1;B.ph=ph||1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34};
 /* every move that can come up in each phase: his weights, plus his answers to a hero in mid-jump (the Rising Crescent and Sky Blink) */
 const EXP={1:[...Object.keys(BW[1]),'rise','sky'],2:[...Object.keys(BW[2]),'rise','sky'],3:[...Object.keys(BW[3]),'rise','sky']};
 out.data.expected=EXP;
 const NEW={brand:[1,2,3],fleche:[2,3],duel:[3]};
 rec('the new moves are in his weights: Blood Brand in all three phases, the Flèche from phase 2, the Circle of Blood only in phase 3',
  Object.entries(NEW).every(([m,ps])=>[1,2,3].every(ph=>!!BW[ph][m]===ps.includes(ph))),{BW1:Object.keys(BW[1]),BW2:Object.keys(BW[2]),BW3:Object.keys(BW[3])});
 const BS=bossStart;let cnt={};
 window.bossStart=function(a,dx){cnt[a]=(cnt[a]||0)+1;return BS(a,dx)};
 const res={},lost={},hits={},lunge={};
 for(const ph of [1,2,3]){
  castle(0,ph);cnt={};const lg={done:0,short:0,parried:0};let lx=0,lmax=0,t=0,prev=B.s,next=0,act='stand',hold=0,lose=0,nh=0;const H0=window.hurtP;window.hurtP=function(d,pc,iv){if(P.hurt<=0&&!cut)nh++;return H0(d,pc,iv)};
  while(t<SEC){
   /* the player: every 0.3 to 1 s a new choice, like a person would make it */
   if(t>=next){next=t+.3+Math.random()*.7;const r=Math.random(),ad=Math.abs(B.x-P.x);
    act=r<.4?(ad>110?'in':'stand'):r<.6?'out':r<.8?'stand':'block';
    if(Math.random()<.4){press('w');hold=2}}
   K.a=K.d=0;K.f=0;
   const dir=B.x>P.x?1:-1;
   if(act==='in')(dir>0?K.d=1:K.a=1);else if(act==='out')(dir>0?K.a=1:K.d=1);else if(act==='block'){P.f=dir;K.f=1}
   if(hold>0&&--hold===0)rel('w');
   if(!P.on&&Math.random()<.004)press('w');   /* now and then a double jump */
   P.hp=P.mh;P.st=P.ms;B.hp=B.mh;
   step(DT);T+=DT;t+=DT;   /* T moves as frame() moves it, so he bobs as in real play */
   if(mode!=='play'){lose++;mode='play'}
   if(prev==='idle'&&B.s==='wind')cnt.thrust=(cnt.thrust||0)+1;   /* a thrust from his own choice (not the flurry or a blink) */
   /* every Flèche lunge he starts must cross the hall, unless the hero parries it */
   /* (the distance is taken while he lunges: in the Eclipse he blinks back to the far end on the frame the first lunge ends) */
   if(B.s==='fl2'){if(prev!=='fl2'){lx=B.x0;lmax=0}lmax=Math.max(lmax,Math.abs(B.x-lx))}
   if(prev==='fl2'&&B.s!=='fl2'){if(B.s==='stagger')lg.parried++;else if(lmax>=150)lg.done++;else lg.short++}
   prev=B.s}
  window.hurtP=H0;lunge[ph]=lg;
  res[ph]=cnt;lost[ph]=lose;hits[ph]=nh}
 window.bossStart=BS;
 out.data.counts=res;out.data.hitsTaken=hits;out.data.lunges=lunge;
 for(const ph of [1,2,3]){const miss=EXP[ph].filter(m=>!res[ph][m]);const extra=Object.keys(res[ph]).filter(m=>!EXP[ph].includes(m));
  rec('phase '+ph+': every one of his '+EXP[ph].length+' moves came up in '+SEC+' s ('+EXP[ph].map(m=>m+' '+(res[ph][m]|0)).join(', ')+')',!miss.length,{miss,counts:res[ph]});
  rec('phase '+ph+': no move from outside the phase',!extra.length,{extra});
  rec('phase '+ph+': the new moves came up at least 5 times each',NEW&&Object.keys(NEW).filter(m=>NEW[m].includes(ph)).every(m=>(res[ph][m]|0)>=5),res[ph]);
  rec('phase '+ph+': the game stayed in play',lost[ph]===0,{lost:lost[ph]});
  if(ph>1)rec('phase '+ph+': every Flèche lunge crossed at least 150 of the hall or was parried ('+lunge[ph].done+' crossed, '+lunge[ph].parried+' parried, '+lunge[ph].short+' stopped short)',lunge[ph].done>0&&lunge[ph].short===0,lunge[ph])}
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

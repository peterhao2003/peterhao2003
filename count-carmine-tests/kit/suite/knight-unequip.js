/* the reported softlock: "u can get softlocked If u unequip sword And fight the armor knight". The knight raises its guard, and only a
   heavy hit, a skill or a quake breaks it (light hits alone never hurt a guarded foe, by design, with a hint); the way out of a raised guard
   (the stamina trap: bqGuardPay, bqGuardHint) keeps a heavy hit possible. This plays the steps literally:
   1. mid-run, the sword and one other weapon carried, the sword in hand: the camp's weapon card (data-wc) takes the sword off, the menu is
      closed, a knight comes, E and R are mashed: the hero holds the other weapon and the knight dies (each of the 6 other weapons);
   2. daggers alone, both thrown and kept away (bare fists, the skill refused): the guard breaks and the knight dies;
   3. each weapon alone, stamina drained first by 5 s of E on a guarded knight, then E and R: the guard breaks within 10 s.
   bow-guard.js mashes E and R from full stamina against the knight, the soldier and the champion. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/120;const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mash=(o,sec,keep)=>{let tk=0,brk=0,g0=o.guard>0;const t=run(sec,()=>{P.hp=P.mh;P.stun=0;if(keep)keep();if(o.dead||o.hp<=0)return true;
   if(g0&&!(o.guard>0))brk++;g0=o.guard>0;const d=o.x-P.x;for(const k of ['a','d'])K[k]=0;if(Math.abs(d)>(P.w===3?220:75))K[d>0?'d':'a']=1;else if(!P.act)P.f=d>0?1:-1;
   tk+=DT;if(tk>=.1){tk=0;K.e=0;K.r=0;press('e');press('r')}});keys();return{kill:!!(o.dead||o.hp<=0),t:+t.toFixed(1),hp:Math.round(o.hp),brk}};
 /* 1. the literal steps: sword and bow carried, the sword in hand, mid-run; the camp's weapon card takes the sword off; close; fight a knight */
 for(const other of [1,2,3,4,5,6]){localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;for(const q of [1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[0,other];readRun(1);save();startPlay();cut=null;keys();
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];PL=[];P.w=0;stats();P.x=300;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;
  press('d');run(.5);keys();openMenu('inv');const b=document.querySelector('[data-wc="0"]');const had=!!b;if(b)b.click();const wl=JSON.stringify(SAVE.wl),pw=P.w;closeMenu();
  const o=mk('knight',P.x+150,G,{});enemies.push(o);const r=mash(o,40);
  rec('sword taken off with the camp\'s weapon card while carrying '+WP[other].n+': the hero holds it, and a knight dies to E and R mashed',had&&wl===JSON.stringify([other])&&pw===other&&carried().includes(P.w)&&r.kill,{had,wl,pw,r});out.data['card'+other]=r}
 /* 2. bare fists: daggers alone, both thrown (kept thrown: no pickups), against a knight */
 {localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;for(const q of [1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[4];readRun(1);save();startPlay();cut=null;keys();
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];PL=[];P.w=4;stats();P.x=300;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;
  for(let n=0;n<4&&!fists();n++){P.kt=0;press('q');run(.3)}const f0=fists();
  let nf=0,nfr=0;const keep=()=>{drops=[];if(P.dg>0)P.dg=0;nfr++;if(fists())nf++};   /* the daggers stay away: the fight is fought with fists (counted) */
  const o=mk('knight',P.x+150,G,{});enemies.push(o);const r=mash(o,40,keep);
  P.cds[4]=0;press('g');step(DT);rel('g');const gRefused=!P.sk0;
  rec('bare fists (no dagger in hand, every frame of the fight; the skill refused): a knight\'s guard breaks and the knight dies to E and R mashed',nf===nfr&&nfr>0&&r.kill&&r.brk>=1&&gRefused,{f0,nf,nfr,gRefused,r})}
 /* 3. stamina drained first: E alone mashed for 5 s against a guarded knight, then E and R together */
 for(let w=0;w<7;w++){localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;for(const q of [1,2,3,4,5,6])SAVE.wf[q]=1;SAVE.wl=[w];readRun(1);save();startPlay();cut=null;keys();
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];PL=[];P.w=w;stats();P.x=300;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;
  const o=mk('knight',P.x+150,G,{});enemies.push(o);let tk=0;
  run(5,()=>{P.hp=P.mh;P.stun=0;const d=o.x-P.x;for(const k of ['a','d'])K[k]=0;if(Math.abs(d)>(w===3?220:75))K[d>0?'d':'a']=1;else if(!P.act)P.f=d>0?1:-1;tk+=DT;if(tk>=.1){tk=0;K.e=0;press('e')}});keys();
  const st5=Math.round(P.st),hp5=Math.round(o.hp);const r=mash(o,10);
  rec(WP[w].n+' alone: after 5 s of E on a guarded knight, E and R together break the guard within 10 s',r.brk>=1||r.kill,{st5,hp5,r});out.data['drain'+w]=Object.assign({st5,hp5},r)}
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

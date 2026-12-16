(function(){
/* plays a whole run (islands 0..NS, mini bosses and the castle) with a simple bot, the game's own boon offers and routes.
   CFG (prepended by the runner): {w, race, d, L (boon copies to start with), maxT (seconds per island), base (1 = base game)} */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const C=window.CFG;
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 localStorage.clear();readSave(1);cleanSave();
 SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[C.w];SAVE.races=['vampire','wolfkin','sylph','goblin'];SAVE.race=C.race;SAVE.dsel=C.d;DIFF=C.d;save();
 startPlay();cut=null;keys();
 for(const k in BOONS){const v=Math.min(C.L,BOONS[k].max);if(v)P.bo[k]=v}stats();P.hp=P.mh;P.st=P.ms;
 const bad=[],stuck=[],isl=[];let heals=0,deaths=0,errs0=0,leftover=[],noOffer=[],offerFull=[];
 const fin=(v)=>typeof v!=='number'||Number.isFinite(v);
 function scan(tag){
  for(const k of ['hp','mh','st','ms','x','y','vy','mul','spd','red','cdm','aspd','e','dash','lust','cbn'])if(!fin(P[k]))bad.push(tag+' P.'+k+'='+P[k]);
  for(const o of enemies)for(const k of ['hp','x','y','vy','tm','bn'])if(!fin(o[k]))bad.push(tag+' '+o.t+'.'+k+'='+o[k]);
  if(B)for(const k of ['hp','x','y'])if(!fin(B[k]))bad.push(tag+' B.'+k+'='+B[k]);
  for(const s of knives)for(const k of ['x','y','d'])if(!fin(s[k]))bad.push(tag+' knife.'+k+'='+s[k]);
  for(const s of pw)for(const k of ['x','d'])if(!fin(s[k]))bad.push(tag+' wave.'+k+'='+s[k]);
  if(bad.length>20)bad.length=20}
 let bt=0,actT=0,skT=0;
 function bot(){
  bt+=DT;const f=Math.round(bt*120);
  const fs=foes();let t=null,bd=1e9;for(const o of fs){const dd=Math.abs(o.x-P.x)+Math.abs(cy(o)-(P.y-26))*.5;if(dd<bd){bd=dd;t=o}}
  rel('a');rel('d');rel('f');
  if(!t){if(!cleared&&CUR.goal==='climb'){press('w');if(f%20===0)rel('w')}press('d');return}
  const dx=t.x-P.x,want=P.w===3?260:55;
  if(Math.abs(dx)>want)press(dx>0?'d':'a');else P.f=dx>0?1:-1;
  if(cy(t)<P.y-110&&f%40===0)press('w');if(f%40===3)rel('w');if(cy(t)<P.y-110&&f%40===12&&!P.on)press('w');if(f%40===15)rel('w');
  const ph=f%240;
  if(ph%30===0)press('e');if(ph%30===2)rel('e');
  if(ph===60)press('r');if(ph===62)rel('r');
  if(ph===90)press('c');if(ph===92)rel('c');           /* a dash during the heavy: Dash Cancel */
  if(ph===130)press('q');if(ph===132)rel('q');
  if(ph===160)press('g');if(ph===163)rel('g');
  if(ph>=190&&ph<215&&Math.abs(dx)<180)press('f');       /* block / parry */
 }
 function play(maxT){
  let t=0;const k0=ST.kills;
  while(t<maxT&&mode==='play'&&!cleared){
   if(P.hp<P.mh*.35){P.hp=P.mh;heals++}
   bot();
   try{step(DT)}catch(e){bad.push('step threw '+e.message);break}
   t+=DT;
   if(mode==='lose'){deaths++;break}
   actT=P.act?actT+DT:0;skT=P.sk0?skT+DT:0;
   if(actT>3)stuck.push('act '+P.act+' '+actT.toFixed(1));if(skT>25)stuck.push('sk0 '+P.sk0);
   if(Math.round(t*120)%12===0){scan('s'+wv);try{draw()}catch(e){bad.push('draw threw '+e.message)}}
   if(stuck.length>10)break}
  keys();return{t:+t.toFixed(1),kills:ST.kills-k0}}
 const order=Object.keys(BOONS);
 for(let s=0;s<=NS;s++){
  if(wv!==s+1)break;
  const goal=CUR.goal;
  /* nothing from the last island may carry over */
  if(s>0){const lo={pw:pw.length,lust:P.lust,cbn:P.cbn,knives:knives.length,burning:enemies.filter(o=>o.bn>0).length,stunned:enemies.filter(o=>o.s==='stagger').length};if(lo.pw||lo.lust>0||lo.cbn||lo.burning||lo.stunned)leftover.push(Object.assign({s},lo))}
  const maxT=goal==='boss'?C.maxT*3:goal==='mini'?C.maxT*2:C.maxT;
  const r=play(maxT);let forced=0;
  if(mode==='lose')break;
  if(!cleared&&goal!=='boss'){forced=1;enemies.forEach(o=>{o.hp=0});try{for(let i=0;i<60&&!cleared;i++)step(DT)}catch(e){bad.push('kill threw '+e.message)}if(!cleared){try{clearStage()}catch(e){bad.push('clear threw '+e.message)}}}
  if(goal==='boss'){isl.push({s,goal,t:r.t,kills:r.kills,bossHp:B?Math.round(B.hp):null,mode});break}
  for(let i=0;i<240&&pw.length;i++)step(DT);   /* let the last shockwaves run out */
  isl.push({s,goal,t:r.t,kills:r.kills,forced});
  /* the offer: no full boon, and it is shown */
  if(BOFF){for(const id of BOFF.ids)if(bo(id)>=BOONS[id].max)offerFull.push(s+':'+id+'x'+bo(id))}
  else{const free=order.filter(k=>bo(k)<BOONS[k].max);if(goal!=='rest'&&free.length)noOffer.push(s)}
  /* walk to the exit, the route menu opens */
  P.x=WW-70;P.y=G;P.on=true;
  for(let i=0;i<240&&!menuOpen;i++){press('d');step(DT)}keys();
  if(!menuOpen){openMenu('next');pending=true}
  try{render()}catch(e){bad.push('render threw '+e.message)}
  if(BOFF&&!BOFF.done){const pick=BOFF.ids.slice().sort((a,b)=>bo(a)-bo(b))[0];menuAct({boon:pick},'');try{render()}catch(e){bad.push('render threw '+e.message)}}
  menuAct({route:'0'},'');
  if(menuOpen){bad.push('route menu stayed open at isle '+s+' BOFF='+JSON.stringify(BOFF));closeMenu()}
  let n=0;while((cut||wv===s+1)&&n<6000){step(DT);n++}
  if(cut)bad.push('cut never ended after isle '+s);
  keys();P.hp=P.mh;
 }
 const ended=isl.length?isl[isl.length-1]:null;
 out.data.cfg=C;out.data.isles=isl.map(i=>i.s+i.goal[0]+(i.forced?'*':'')+':'+i.t).join(' ');out.data.last=ended;
 out.data.boons=Object.assign({},P.bo);out.data.heals=heals;out.data.deaths=deaths;out.data.dealt=Math.round(ST.dealt);
 rec('no NaN or thrown error in the whole run',!bad.length,bad);
 rec('no attack or skill stuck',!stuck.length,stuck.slice(0,10));
 rec('nothing carries over to the next island',!leftover.length,leftover.slice(0,10));
 rec('an offer never holds a full boon',!offerFull.length,offerFull);
 rec('an offer is made whenever a boon is not full',!noOffer.length,noOffer);
 rec('the run reaches the castle',ended&&ended.goal==='boss',ended);
 rec('no boon above 3 copies',Object.values(P.bo).every(v=>v<=3)||C.base,P.bo);
 rec('no page errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('test threw',false,String(e&&e.stack||e))}
finally{finish()}
})();

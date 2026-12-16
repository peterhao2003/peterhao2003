/* the trident's bubble (tapped Aegis, and the held Burst while it swells) against the mini bosses' pulls: the Warlord's hook (both kinds)
   and the Necromancer's grasp. Expect: no damage, no pull, the hero stays where he was */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/120;
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[6]=1;SAVE.wl=[6,0];save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;P.w=6;stats();const o=enemies.find(e=>e.mini);o.tm=99;o.s='idle';return o};
 const cases=[['warlord','hook',0],['warlord','maHook',0],['warlord','maHook',1],['necro','maGrasp',0],['necro','maGrasp',1]];
 for(const d of [0,1,2,3])for(const [t,mv,air] of cases)for(const hold of [-1,0,1]){
  const o=mini(t,d);enemies.filter(e=>e!==o).forEach(e=>e.dead=1);o.x=520;o.f=-1;P.x=300;P.f=1;P.y=G;P.on=true;run(.2);
  if(hold===1){press('g');run(.25)}else if(hold===0){press('g');run(.05);rel('g');run(.1)}else run(.15)
  if(air){P.y=G-110;P.on=false;P.vy=0}
  const hp=P.hp,x0=P.x,trA=P.trA,sw=P.trSw||0;let err='';
  o.s='idle';o.tm=mv==='maGrasp'?.5:99;try{if(MV[mv].pre)MV[mv].pre(o);MV[mv].go(o)}catch(e){err=String(e)}
  let minHp=hp,maxDx=0;run(mv==='maGrasp'?1.6:.9,()=>{if(air){P.vy=0;P.y=Math.min(P.y,G-110)}minHp=Math.min(minHp,P.hp);maxDx=Math.max(maxDx,Math.abs(P.x-x0));o.s='idle';o.tm=99});
  if(hold===1)rel('g');
  if(hold<0){rec('d'+d+' '+t+' '+mv+(air?' air':'')+' control without bubble: it lands',minHp<hp||maxDx>=40,{hp,minHp,maxDx,err});continue}
  const nm='d'+d+' '+t+' '+mv+(air?' (hero in the air)':'')+(hold?' vs held burst':' vs tapped bubble');
  rec(nm+': the bubble was up',trA>0,{trA,sw,err});
  rec(nm+': no damage, no pull',!err&&minHp>=hp-1e-9&&maxDx<40,{hp,minHp,maxDx,x:P.x,x0,err,sh:eshots.map(a=>a.kind)});
 }
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

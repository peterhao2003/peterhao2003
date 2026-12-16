/* the same fight (seeded Math.random, see same.sh) for every race; same.sh compares the numbers between base.html and page.html.
   Only the vampire may differ. Each fight: three foes that attack, the hero swings for 12 s with his sword, then with daggers (bleeding) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fight=(race,perk,w)=>{localStorage.clear();readSave(1);cleanSave();SAVE.dsel=1;DIFF=1;SAVE.wf[4]=1;SAVE.wf[5]=1;SAVE.race=race;
  if(perk){SAVE.pe=['vamp'];SAVE.perks=['vamp'];SAVE.pl={vamp:1}}save();startPlay();cut=null;keys();
  setupStage(6,{s:6,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;zones=[];eshots=[];chests=[];
  P.x=400;P.y=G;P.on=true;P.w=w;stats();P.hp=P.mh;P.st=P.ms;
  enemies=[mk('zombie',470,G),mk('goblin',330,G),mk('skeleton',520,G),mk('brute',900,G)];enemies.forEach(e=>{e.hp=e.mh=e.hp*6});
  const hp=[];let t=0;while(t<12){const c=Math.floor(t*4)%6;if(c===0)press(w===4&&P.dg>0?'q':'e');if(c===2)rel('e'),rel('q');if(c===3)press('r');if(c===5)rel('r');
   const n=enemies.find(e=>!e.dead);if(n)P.f=n.x>P.x?1:-1;step(DT);t+=DT;if(Math.abs(t*2-Math.round(t*2))<DT/2)hp.push(Math.round(P.hp*1000)/1000)}
  keys();return{hp:Math.round(P.hp*1000)/1000,dealt:Math.round(ST.dealt*1000)/1000,taken:Math.round(ST.taken*1000)/1000,kills:ST.kills,mode,trace:hp.join(',')}};
 /* every fight that must not change runs before the first vampire fight: the vampire's blood drops use the random numbers, so later fights would differ */
 for(const race of ['human','wolfkin','goblin','sylph'])for(const w of [0,4]){out.data[race+'/'+w]=fight(race,false,w)}
 out.data['human+vamp perk/0']=fight('human',true,0);
 for(const w of [0,4]){out.data['vampire/'+w]=fight('vampire',false,w)}out.data['vampire+vamp perk/5']=fight('vampire',true,5);
 /* one line per fight (run.sh cuts the data line short) */
 for(const k in out.data)rec('R '+JSON.stringify([k,out.data[k]]),true);out.data={};
 rec('fights ran',true,{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

/* pr: the fish race through the real race choice (SAVE.race='fish' + stats, as the camp does): the water rules on a flooded island,
   the armour rule, the dash, no NaN, and the unlock after 3 flooded islands cleared by fighting (route defs made by the game's own routeOpts) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,fl)=>({s,kind:'normal',goal:'clear',th:fl?'lagoon':'meadow',name:'T',haz:fl?'flood':'',chest:false,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=e;
 const hero=(race,arm,w,d)=>{SAVE.races=['vampire','wolfkin','goblin','sylph','fish'];SAVE.race=race;SAVE.ar={helm:1,chest:1,legs:1,boots:1};SAVE.aw=arm||[];SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w||0,1];};
 const stage=(race,fl,arm,w,d,x)=>{fresh(d);hero(race,arm,w,d);keys();setupStage(5,def(5,fl));cut=null;gs.ev=null;enemies=[mk('zombie',-5000,G,{tm:1e9,s:'stagger'})];zones=[];eshots=[];chests=[];
  P.w=w||0;stats();P.x=x||300;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;step(DT)};
 const walk=(race,fl,arm)=>{stage(race,fl,arm);const x0=P.x;press('d');run(1);rel('d');return P.x-x0};
 const dash=(race,fl)=>{stage(race,fl);P.f=1;P.st=P.ms;const x0=P.x;press('c');run(.06);rel('c');run(.4);return P.x-x0};
 /* swimming up (hold W from the sea floor) and down (hold S from the surface): the fastest vertical speed */
 const vert=race=>{stage(race,true);let up=0,dn=0;run(1.2,()=>{K.w=1;up=Math.max(up,-P.vy)});K.w=0;P.y=wtLv+30;P.vy=0;P.on=false;run(.8,()=>{K.s=1;dn=Math.max(dn,P.vy);return P.on});K.s=0;return{up,dn}};
 /* the flag comes from the race choice */
 stage('fish',true);rec('choosing the race sets P.fish (and not for a human)',P.fish===true&&(stage('human',true),P.fish===false),{});
 /* speed */
 const lf=walk('fish',false),wf=walk('fish',true),lh=walk('human',false),wh=walk('human',true);
 rec('fish: 30% faster under water than on land',near(wf/lf,1.3,.02),{lf,wf});
 rec('fish on land as fast as a human on land',near(lf,lh,.5),{lf,lh});
 rec('a human is still 25% slower in the water',near(wh/lh,.75,.02),{lh,wh});
 for(const a of [['helm'],['chest'],['legs'],['boots'],['helm','chest','legs','boots']]){const l=walk('fish',false,a),w=walk('fish',true,a);
  rec('fish with '+a.join('+')+': the armour rule still applies (1.3 x 0.85)',near(w/l,1.3*.85,.02),{l,w,r:w/l})}
 /* damage, every difficulty, three weapons, a real attack */
 for(const d of [0,1,2,3])for(const w of [0,2,4]){
  const hit=(race,fl)=>{stage(race,fl,[],w,d);P.crit=0;P.bz=0;const z=mk('zombie',P.x+40,G,{tm:99,s:'stagger'});z.hp=z.mh=1e6;enemies.push(z);press('e');run(.05);rel('e');run(.8);return 1e6-z.hp};
  const dl=hit('fish',false),dw=hit('fish',true),dh=hit('human',true);
  if(!(near(dw/dl,1.2,.02)&&near(dh/dl,1,.02)&&dl>0)){rec('fish +20% damage in water, diff '+d+' weapon '+w,false,{dl,dw,dh});break}
  if(d===3&&w===4)rec('fish deals 20% more damage in the water with a real attack (4 difficulties x sword, axe, daggers), humans do not',true)}
 /* air */
 stage('fish',true,[],0,2);P.y=G;run(40,()=>{K.s=1});K.s=0;
 rec('fish: 40 s at the bottom of an uncleared island, head under, no air lost, no harm, still playing',wetP()&&P.wtAir===Infinity&&P.hp===P.mh&&mode==='play',{wet:wetP(),air:P.wtAir,hp:P.hp,mh:P.mh});
 stage('human',true,[],0,2);P.y=G;run(20,()=>{K.s=1});K.s=0;rec('a human in the same place loses health after 12 s',P.hp<P.mh,{hp:P.hp});
 /* the dash: compare to land */
 const dl=dash('fish',false),dw=dash('fish',true),dhl=dash('human',false),dhw=dash('human',true);out.data.dash={dl,dw,dhl,dhw};
 rec('fish: the dash in water goes 30% farther than on land',near(dw/dl,1.3,.04),{dl,dw});
 rec('human: the dash in water is still 25% shorter',near(dhw/dhl,.75,.04),{dhl,dhw});
 const vf=vert('fish'),vh=vert('human');out.data.vert={vf,vh};
 rec('fish: diving (hold S) is faster than a human (top speed x1.3; the 70 px of water are crossed before it is reached, so at least x1.15 here); swimming up (hold W) is the same',vf.dn/vh.dn>=1.15&&Math.abs(vf.up/vh.up-1)<.03,{vf,vh});
 /* no NaN in a fight under water as a fish, with a full set */
 stage('fish',true,['helm','chest','legs','boots'],2,1);for(let i=0;i<4;i++)enemies.push(mk(['zombie','knight','archer','bat'][i],P.x+80+i*60,G,{}));
 let bad=null;run(15,t=>{K.d=Math.sin(t*2)>0?1:0;K.a=1-K.d;if(Math.floor(t*4)%3===0)press('e');else rel('e');if(Math.floor(t*3)%5===0)press('w');else rel('w');
  for(const k of ['x','y','vy','hp','st'])if(!isFinite(P[k])){bad=k;return true}if(mode!=='play'){P.hp=P.mh;mode='play'}});keys();
 rec('a 15 s fight under water as a fish in full armour: no NaN',!bad,{bad});
 /* the unlock in play: three flooded islands taken from the game's own route choices and cleared by killing every foe */
 fresh(0);SAVE.races=[];SAVE.race='human';SAVE.fiN=0;save();stats();let n=0,tries=0;const said=[];const say0=say;say=(t,l)=>{said.push(t);return say0(t,l)};
 for(let s=3;s<14&&n<3;s++){let o=null;for(let k=0;k<60;k++){delete ROUTE[s];const r=routeOpts(s);o=r.find(q=>q.haz==='flood');tries++;if(o)break}
  if(!o)continue;setupStage(s,o);cut=null;
  run(240,()=>{for(const e of enemies)if(!e.dead&&e.hp>0&&!e.mini){if(e.t==='totem'){e.hp=0;kill(e)}else hurtFoe(e,e.hp+1,'L')}P.hp=P.mh;return cleared});
  if(cleared)n++;if(n<3&&SAVE.races.includes('fish')){rec('unlocked too early',false,{n});break}}
 say=say0;out.data.tries=tries;
 rec('three flooded islands cleared in play unlock the fish race, with the line about the Race tab',n===3&&SAVE.fiN===3&&SAVE.races.includes('fish')&&said.some(t=>/Osteichthyes/.test(t)),{n,fiN:SAVE.fiN,races:SAVE.races,said:said.slice(-3)});
 /* how often a run offers a flooded island (isles 4..NS) */
 let fl=0,all=0;for(let k=0;k<40;k++){for(let s=3;s<NS;s++){delete ROUTE[s];const r=routeOpts(s);all++;if(r.some(q=>q.haz==='flood'))fl++}}out.data.floodShare=fl/all;
 rec('flooded islands are offered often enough to reach 3 (at least 3 routes in 20 offer one; measured share in data)',fl/all>=.15,{share:fl/all});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

/* the fish race (Osteichthyes): card, flag, unlock by flooded islands, saves, camp, admin, drawing */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const isle=(s,haz,goal)=>{keys();setupStage(s,{s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:haz||'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh};

 /* 1. the card */
 const c=RC.fish;
 rec('RC has the fish race, shown as Osteichthyes',c&&c.n==='Osteichthyes',c);
 rec('its card states the three water rules with the owner\'s numbers',c&&/[Uu]nder water/.test(c.d)&&/20% more damage/.test(c.d)&&/air never runs out/.test(c.d)&&/30% faster than on land/.test(c.d),c&&c.d);
 rec('its lock text says how to unlock it',c&&c.lock==='clear 3 flooded islands',c&&c.lock);
 rec('the other races are unchanged and fish comes last',Object.keys(RC).join()==='human,vampire,wolfkin,goblin,sylph,fish',Object.keys(RC));

 /* 2. the flag the water rules read */
 fresh(0);const fl={};
 for(const r of Object.keys(RC)){if(r!=='human')SAVE.races.push(r);SAVE.race=r;stats();fl[r]=P.fish}
 rec('P.fish is true for the fish race only',fl.fish===true&&Object.keys(fl).every(r=>r==='fish'||fl[r]===false),fl);
 SAVE.race='fish';stats();const hp=P.mh,sp=P.spd,mul=P.mul,as=P.aspd,mj=P.maxj;SAVE.race='human';stats();
 rec('the flag is cleared again when another race is chosen',P.fish===false,{f:P.fish});
 rec('on land the fish race changes no number (water rules belong to the water feature)',hp===P.mh&&sp===P.spd&&mul===P.mul&&as===P.aspd&&mj===P.maxj,{hp,sp,mul,as,mj,h:[P.mh,P.spd,P.mul,P.aspd,P.maxj]});
 SAVE.race='human';stats();cleared=false;openMenu('race');menuAct({race:'fish'},'');closeMenu();const mid=SAVE.race;
 cleared=true;openMenu('race');menuAct({race:'fish'},'');closeMenu();rec('choosing it on the Race tab (island cleared, like every race) sets the flag',mid==='human'&&SAVE.race==='fish'&&P.fish===true,{mid,race:SAVE.race,f:P.fish});cleared=false;

 /* 5. unlocking: three cleared flooded islands */
 fresh(0);
 rec('a new save starts with no flooded islands counted',(SAVE.fiN|0)===0&&!SAVE.races.includes('fish'),{fiN:SAVE.fiN});
 isle(3,'');clearStage();rec('a cleared island without a flood does not count',(SAVE.fiN|0)===0,{fiN:SAVE.fiN});
 isle(3,'flood','rest');clearStage();rec('a rest stop does not count',(SAVE.fiN|0)===0,{fiN:SAVE.fiN});
 isle(3,'flood');const np=pops.length;clearStage();
 rec('a cleared flooded island counts once',SAVE.fiN===1&&!SAVE.races.includes('fish'),{fiN:SAVE.fiN});
 rec('the hero is told how far along the unlock is',pops.slice(np).some(p=>p.t==='1 of 3 flooded islands'),pops.slice(np).map(p=>p.t));
 clearStage();rec('clearing the same island twice does not count twice',SAVE.fiN===1,{fiN:SAVE.fiN});
 rec('the count is saved for good at once',JSON.parse(localStorage.getItem(sKey(SLOT))).fiN===1,localStorage.getItem(sKey(SLOT)));
 /* the second one by really fighting: kill the last foe and let the island clear itself */
 isle(4,'flood');const z=mk('zombie',P.x+60,G,{});enemies.push(z);gs.left=0;z.hp=1;
 let t0=0;run(8,()=>{if(cleared)return true;if(!z.dead){z.hp=0;kill(z)}});
 rec('a flooded island cleared in play counts (second)',cleared&&SAVE.fiN===2&&!SAVE.races.includes('fish'),{cleared,fiN:SAVE.fiN,goal:CUR.goal,en:enemies.length});
 openMenu('race');const lockTx=$('rcl').textContent;closeMenu();
 rec('the locked card shows the progress (2 so far)',/clear 3 flooded islands to unlock it \(2 so far\)\./.test(lockTx),lockTx.slice(lockTx.indexOf('Osteichthyes'),lockTx.indexOf('Osteichthyes')+320));
 isle(5,'flood');newRace='';clearStage();
 rec('the third flooded island unlocks the race',SAVE.fiN===3&&SAVE.races.includes('fish')&&newRace==='fish',{fiN:SAVE.fiN,races:SAVE.races,newRace});
 rec('the unlock is announced like the other races',/New race unlocked: Osteichthyes/.test(msg.t),msg.t);
 isle(6,'flood');clearStage();rec('later flooded islands keep counting without a second unlock',SAVE.fiN===4&&SAVE.races.filter(k=>k==='fish').length===1,{fiN:SAVE.fiN,races:SAVE.races});
 openMenu('race');const ownTx=$('rcl').innerHTML;closeMenu();
 rec('once owned, the card has a Choose button and no lock text',/data-race="fish"/.test(ownTx)&&!/flooded islands to unlock/.test(ownTx),ownTx.slice(0,200));

 /* a cleared flooded island that is saved and resumed (reload) is not counted again */
 fresh(0);isle(3,'flood');clearStage();const n1=SAVE.fiN;saveRun(true);readSave(SLOT);cleanSave();readRun(SLOT);resumeRun();cut=null;run(1);
 rec('resuming a cleared flooded island does not count it again',n1===1&&SAVE.fiN===1&&cleared,{n1,fiN:SAVE.fiN,cleared,haz:CUR.haz,RUN:!!RUN});
 /* 6. saves */
 localStorage.clear();localStorage.setItem(sKey(1),JSON.stringify({perks:[],relics:[],races:['wolfkin'],race:'wolfkin',gk:7}));readSave(1);cleanSave();
 rec('an old save (no fiN) loads unchanged, fiN defaults to 0',SAVE.race==='wolfkin'&&SAVE.races.join()==='wolfkin'&&SAVE.gk===7&&SAVE.fiN===0,{race:SAVE.race,races:SAVE.races,fiN:SAVE.fiN});
 localStorage.setItem(sKey(1),JSON.stringify({races:['fish','sylph'],race:'fish',fiN:3}));readSave(1);cleanSave();
 rec('a save with the fish race chosen loads with it',SAVE.race==='fish'&&SAVE.races.includes('fish')&&SAVE.fiN===3,{race:SAVE.race,races:SAVE.races,fiN:SAVE.fiN});
 const junk={};for(const [k,v] of [['neg',-5],['huge',1e9],['str','7'],['nan',NaN],['float',2.7],['obj',{a:1}]]){localStorage.setItem(sKey(1),JSON.stringify({fiN:v}));readSave(1);cleanSave();junk[k]=SAVE.fiN}
 rec('a broken fiN is made safe (0..999, whole)',junk.neg===0&&junk.huge===999&&junk.str===0&&junk.nan===0&&junk.float===2&&junk.obj===0,junk);
 localStorage.setItem(sKey(1),JSON.stringify({races:['goblin'],race:'fish'}));readSave(1);cleanSave();
 rec('race fish without owning it falls back to human',SAVE.race==='human'&&!SAVE.races.includes('fish'),{race:SAVE.race,races:SAVE.races});
 localStorage.setItem(sKey(1),JSON.stringify({races:['fish','bogus'],race:'fish'}));readSave(1);cleanSave();
 rec('cleanSave keeps fish and drops unknown races',SAVE.races.join()==='fish'&&SAVE.race==='fish',{races:SAVE.races});
 /* mergeSave: union of races, the larger count, and a count of 3 or more brings the race */
 fresh(0);SAVE.races=['wolfkin'];SAVE.fiN=1;mergeSave({races:['fish'],fiN:2,race:'fish',t:Date.now()+5000});
 rec('mergeSave keeps the union of races and the larger count',SAVE.races.includes('wolfkin')&&SAVE.races.includes('fish')&&SAVE.fiN===2&&SAVE.race==='fish',{races:SAVE.races,fiN:SAVE.fiN,race:SAVE.race});
 SAVE.fiN=2;mergeSave({fiN:1});rec('mergeSave never lowers the count',SAVE.fiN===2,{fiN:SAVE.fiN});
 fresh(0);mergeSave({fiN:5});rec('a merged count of 3 or more brings the race',SAVE.fiN===5&&SAVE.races.includes('fish'),{fiN:SAVE.fiN,races:SAVE.races});
 fresh(0);mergeSave({fiN:'x',races:'fish'});rec('mergeSave shrugs off junk',(SAVE.fiN|0)===0&&!SAVE.races.includes('fish'),{fiN:SAVE.fiN,races:SAVE.races});
 /* a save code round trip */
 fresh(0);SAVE.races=['fish','goblin'];SAVE.race='fish';SAVE.fiN=2;save();const code=makeCode();
 localStorage.clear();readSave(1);cleanSave();const before=[SAVE.race,SAVE.fiN|0,SAVE.races.slice()];
 const okc=loadCode(code);
 rec('a save code round trip keeps the fish race, the choice and the count',okc&&before[0]==='human'&&SAVE.races.includes('fish')&&SAVE.race==='fish'&&SAVE.fiN===2,{okc,before,race:SAVE.race,races:SAVE.races,fiN:SAVE.fiN});
 readSave(1);cleanSave();rec('...and it is written to storage',SAVE.race==='fish'&&SAVE.fiN===2,{race:SAVE.race,fiN:SAVE.fiN});

 /* admin: unlock all races covers fish */
 fresh(0);ADM=true;admAct('rc:all');rec('the admin\'s "Unlock all races" includes fish',SAVE.races.includes('fish'),SAVE.races);
 fresh(0);admAct('rc:fish');rec('the admin can unlock fish alone',SAVE.races.join()==='fish',SAVE.races);
 ADM=false;

 /* 4. the pictures: Race tab card and the Equipped-now strip */
 const pf=icon('race','fish'),ph=icon('race','human');
 rec('the fish race has its own camp picture',typeof pf==='string'&&pf.length>2000&&pf!==ph,{len:pf&&pf.length});
 fresh(0);SAVE.races=['fish'];SAVE.race='fish';stats();openMenu('inv');const eq=$('eqp').innerHTML;closeMenu();
 rec('the Equipped-now strip shows the race and its picture',eq.includes('Osteichthyes')&&eq.includes(pf),eq.slice(-400));

 /* 3. drawing: every pose, outfit and weapon draws without error; fins spread under water */
 fresh(0);SAVE.races=['fish'];SAVE.race='fish';SAVE.wf={1:1,2:1,3:1,4:1};SAVE.ar={helm:1,chest:1,legs:1,boots:1};stats();isle(3,'');
 let thr='';const outfits=[[],['helm'],['chest'],['legs'],['boots'],['helm','chest','legs','boots']];
 for(const a of outfits)for(const w of [0,1,2,3,4]){SAVE.aw=a.slice();SAVE.wl=[w];P.w=w;stats();
  for(const pose of ['stand','run','air','dash','blk']){P.on=pose!=='air';P.mv=pose==='run';P.vy=pose==='air'?-300:0;P.dash=pose==='dash'?.1:0;P.blk=pose==='blk'?1:0;try{drawP()}catch(e){thr=a.join('+')+' w'+w+' '+pose+': '+e}}}
 P.dash=0;P.blk=0;P.on=true;P.mv=false;
 rec('the fish hero draws in every outfit, weapon and pose',!thr,thr);
 press('e');run(.1);let thr2='';try{drawP()}catch(e){thr2=String(e)}rel('e');run(.6);rec('...and in an attack',!thr2,thr2);
 drawP();const land=fiSp;const wp=wetP;window.wetP=()=>true;let wet=0;try{drawP();wet=fiSp}finally{window.wetP=wp}drawP();
 rec('under water the fins spread a little, and fold back on land',land===1&&wet>1&&wet<=1.15&&fiSp===1,{land,wet,after:fiSp});
 /* the hero can still play a few seconds as a fish */
 isle(3,'');const zz=mk('zombie',P.x+60,G,{tm:99});enemies.push(zz);const h0=zz.hp;press('e');run(.5);rel('e');run(2);
 rec('a fish hero fights like any other (a light attack lands)',zz.hp<h0,{h0,hp:zz.hp});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

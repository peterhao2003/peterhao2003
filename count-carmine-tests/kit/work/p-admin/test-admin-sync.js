/* removals from the Admin tab survive a sync with the save file or the store inside Claude (a sync merges, and a merge only adds).
   The synced copy is played here by a fake store with the same get/set as the real ones; the game's own cloudSync runs against it */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const store={doc:null,gets:0,sets:0};
const fake={async get(){store.gets++;await wait(60);const d=store.doc?JSON.parse(JSON.stringify(store.doc)):null;return{exists:!!d,data:()=>d}},
 async set(d){store.sets++;await wait(60);store.doc=JSON.parse(JSON.stringify(d))}};
const R=()=>store.doc&&store.doc.save||{};
(async()=>{try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();if(cut)endCut();setupStage(5);endCut();ADM=true;
 CL.ref=fake;CL.file='';CL.busy=false;CL.hold=false;
 admAct('own:pk:fast');admAct('own:rl:ember');admAct('own:rl:frost');admAct('own:pk:glass');for(let i=0;i<4;i++)admAct('lv:pk:glass:1');admAct('own:rc:goblin');admAct('use:pk:fast');
 await wait(3000);
 rec('the fake store got the gifts through the normal sync',R().perks&&R().perks.includes('fast')&&R().relics.includes('ember')&&R().pl.glass===5,R());
 /* control: a removal made the old way (no admSync) comes straight back at the next sync. This is the problem being solved */
 SAVE.relics=SAVE.relics.filter(k=>k!=='frost');adFix();save();await wait(3000);
 const back=SAVE.relics.includes('frost');out.data.control=back;
 rec('control: without the admin road, a removed relic comes back from the synced copy',back,{relics:SAVE.relics});
 /* the admin road */
 admAct('own:pk:fast');const off=!SAVE.perks.includes('fast')&&!P.pk.includes('fast');await wait(3000);
 rec('a perk removed in the panel stays removed locally and in the synced copy',off&&!SAVE.perks.includes('fast')&&!R().perks.includes('fast')&&!R().pe.includes('fast'),{local:SAVE.perks,remote:R().perks});
 cloudSync();await wait(1500);rec('and after one more ordinary sync',!SAVE.perks.includes('fast')&&!R().perks.includes('fast'),{local:SAVE.perks,remote:R().perks});
 /* a sync already under way when the removal is made */
 cloudSync();await wait(10);const busy=CL.busy;admAct('own:rl:ember');await wait(3500);
 rec('a removal made while a sync is under way still sticks',busy&&!SAVE.relics.includes('ember')&&!R().relics.includes('ember'),{busy,local:SAVE.relics,remote:R().relics});
 /* a lower level */
 admAct('lv:pk:glass:-1');admAct('lv:pk:glass:-1');admAct('lv:pk:glass:-1');await wait(3000);
 rec('a level lowered from 5 to 2 stays 2 here and there',SAVE.pl.glass===2&&R().pl.glass===2,{local:SAVE.pl,remote:R().pl});
 admAct('lv:pk:glass:1');await wait(3000);
 rec('raised again to 3, it is 3 (an old cap does not hold it down)',SAVE.pl.glass===3&&R().pl.glass===3,{local:SAVE.pl,remote:R().pl});
 /* progress from another device that reaches the store first is kept */
 store.doc.save.relics.push('lens');store.doc.save.t=1;admAct('own:pk:glass');await wait(3000);
 rec('another device\'s new relic is merged in, the removed perk stays out',SAVE.relics.includes('lens')&&R().relics.includes('lens')&&!SAVE.perks.includes('glass')&&!R().perks.includes('glass'),{local:[SAVE.relics,SAVE.perks],remote:[R().relics,R().perks]});
 /* removed and given back at once: it is owned */
 admAct('own:rl:frost');admAct('own:rl:frost');await wait(3000);
 rec('removed then given back: owned here and there',SAVE.relics.includes('frost')&&R().relics.includes('frost'),{local:SAVE.relics,remote:R().relics});
 /* the goblin race with 60 goblins defeated in the synced copy */
 store.doc.save.gk=60;cloudSync();await wait(1500);const g1=SAVE.races.includes('goblin')&&SAVE.gk===60;admAct('own:rc:goblin');await wait(3000);cloudSync();await wait(1500);
 rec('the goblin race removed stays removed, the count is set to 49 in both',g1&&!SAVE.races.includes('goblin')&&!R().races.includes('goblin')&&SAVE.gk===49&&R().gk===49,{g1,gk:SAVE.gk,rgk:R().gk,races:SAVE.races});
 /* pa: the fish race with 3 floods survived in the synced copy (mergeSave hands it back at 3) */
 store.doc.save.fiN=3;cloudSync();await wait(1500);const f1=SAVE.races.includes('fish')&&SAVE.fiN===3;admAct('own:rc:fish');await wait(3000);cloudSync();await wait(1500);
 rec('pa: the fish race removed stays removed, its flood count is set to 2 in both',f1&&!SAVE.races.includes('fish')&&!R().races.includes('fish')&&SAVE.fiN===2&&R().fiN===2,{f1,fiN:SAVE.fiN,rfiN:R().fiN,races:SAVE.races});
 rec('nothing is left waiting, and the sync is not stuck',Object.keys(adRm).length===0&&!CL.busy&&CL.state==='ok',{adRm,busy:CL.busy,state:CL.state});
 /* the store goes away: the removal still holds here, and the retries end */
 const dead={get(){return Promise.reject({code:'net'})},set(){return Promise.reject({code:'net'})}};CL.ref=dead;admAct('own:rl:frost');await wait(20000);
 rec('with the store unreachable the removal holds here and the retries stop',!SAVE.relics.includes('frost')&&!CL.busy&&!adSyT,{busy:CL.busy,adSyT,adTry});
 out.data.store={gets:store.gets,sets:store.sets};
}catch(e){rec('threw',false,String(e&&e.stack||e))}
CL.ref=null;finish()})();
})();

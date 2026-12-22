(function(){
/* the ocean quest again (the owner, 2026-12-22: "make it so that you can repeat the trident quest after first completing to skip straight to the last
   miniboss"): once the Hydra has been beaten, the route choice of the quest shows one more card that goes straight to the Hydra */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const NB=MINI[OQ_AT]?1:2;   /* route cards without the quest */
 OQ_PW.hp=[1,1];OQ_PW.d=[1,1];window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 const at=(d,pre)=>{fresh(d,pre);keys();setupStage(OQ_AT-1,def(OQ_AT-1));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;run(.2)};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const won=()=>{SAVE.oq=7;SAVE.wf[6]=1},open=()=>{P.x=WW-60;P.y=G;P.on=true;run(.1);if(BOFF&&!BOFF.done)pickBoon(BOFF.ids[0]);render()},cards=()=>document.querySelectorAll('#rtl .card');
 const key=k=>{keys();D[k]=1;frame(performance.now()+16);keys()},killAll=()=>{for(const o of gs.oqB.tg.slice()){o.hp=1;o.inv=0;hurtFoe(o,5,'X')}};
 /* who is offered it */
 for(const q of [0,1,2,3]){at(2,()=>{SAVE.oq=q});rec('the Hydra not beaten yet (quest flags '+q+'): the quest\'s card only',routeOpts(wv).length===NB+1&&!routeOpts(wv).some(o=>o.oqSk),{n:routeOpts(wv).length})}
 for(const d of [2,3])for(const q of [4,7]){at(d,()=>{SAVE.oq=q;SAVE.wf[6]=1});const ro=routeOpts(wv);rec(DIFN[d]+', the Hydra beaten before (flags '+q+'): the quest from its first level, and beside it straight to the Hydra',ro.length===NB+2&&ro[NB].oq===1&&!ro[NB].oqSk&&ro[NB+1].oq===3&&ro[NB+1].oqSk===1&&ro[NB+1].name===TNAMES.oqSea[2]&&ro[NB+1].s===OQ_AT-1&&ROUTE[OQ_AT].length===NB,{n:ro.length})}
 for(const d of [0,1]){at(d,won);rec(DIFN[d]+': neither card, as the quest itself is not offered there',routeOpts(wv).length===NB,{n:routeOpts(wv).length})}
 at(2,won);rec('no other isle offers it',[OQ_AT-2,OQ_AT-1,OQ_AT+1,OQ_AT+2].every(s=>!routeOpts(s).some(q=>q.oq)),{});
 /* its words and its picture */
 {const [a,b]=routeOpts(wv).slice(NB),x=isleDesc(b);rec('its words: straight to the Hydra, its own clock only, the skill points, the shore, one try',/straight to the Hydra/.test(isleTag(b))&&x.includes(oqClk(OQ_LIM[2]))&&!x.includes(oqClk(OQ_LIM[0]))&&!x.includes(oqClk(OQ_LIM[1]))&&x.includes(OQ_SPOWN+' skill points')&&x.includes(Math.round(OQ_ASHORE*100)+'% health')&&/One try in a run/.test(x)&&/death in the sea ends the run/.test(x),{t:isleTag(b),x});
  rec('the quest\'s own card still tells of all three',/three sea beasts/.test(isleDesc(a))&&/skill points instead/.test(isleDesc(a))&&/Side quest/.test(isleTag(a))&&!/straight/.test(isleTag(a)),{});
  const i1=icon('isle',isleKey(a)),i2=icon('isle',isleKey(b));rec('a picture of its own',/^data:image\/png/.test(i1)&&/^data:image\/png/.test(i2)&&i1!==i2&&icon('isle','clear')!==i2,{})}
 {at(2,()=>{SAVE.races=['fish'];SAVE.race='fish';won()});rec('the sea race is told that it has no time limit',/no time limit/.test(isleDesc(routeOpts(wv)[NB+1])),{})}
 {oqHelp(document.getElementById('helptx'));const s=document.querySelector('#helptx [data-oqh="s"]');rec('How to play tells of it',!!s&&/another card beside the quest's leaves out the crab and the sea serpent and takes you straight to the Hydra/.test(s.textContent),{t:s&&s.textContent.slice(0,900)})}
 /* taken by its key */
 at(2,won);open();rec('the crossing shows all its cards, and the last one says key '+(NB+2),pending&&menuOpen&&cards().length===NB+2&&cards()[NB+1].textContent.includes('key '+(NB+2))&&/Hydra's Abyss/.test(cards()[NB+1].textContent),{n:cards().length,t:cards()[NB+1]&&cards()[NB+1].textContent});
 const s0=CUR.s;key(''+(NB+2));rec('key '+(NB+2)+' takes it',!menuOpen&&!pending&&NEXT&&NEXT.oq===3&&NEXT.oqSk===1,{menuOpen,pending,n:NEXT});
 run(9,()=>!cut&&CUR.goal==='oq');let b=gs.oqB;
 rec('it leads into the Hydra\'s hall: level 3, its whole clock, three heads, the same isle number',CUR.goal==='oq'&&CUR.oq===3&&b&&b.key==='hydra'&&b.tg.length===3&&gs.oqT<=OQ_LIM[2]&&gs.oqT>OQ_LIM[2]-3&&wv===OQ_AT&&CUR.s===s0&&oqIn(),{oq:CUR.oq,t:gs.oqT,wv,s:CUR.s});
 rec('it was the one try: neither card is offered any more',P.oqR===1&&!routeOpts(OQ_AT).some(q=>q.oq),{});
 /* a run left in the hall goes on in the hall */
 saveRun();{const r=JSON.parse(JSON.stringify(RUN));RUN=r;resumeRun();cut=null;b=gs.oqB;rec('a continued run goes on in the hall',CUR.goal==='oq'&&CUR.oq===3&&b&&b.key==='hydra'&&P.oqR===1&&CUR.s===s0,{oq:CUR.oq})}
 {const sp=P.sp;killAll();run(.1);rec('beaten: '+OQ_SPOWN+' skill points more, the way on is open, the flags as they were',cleared&&exit&&P.sp>=sp+OQ_SPOWN&&SAVE.oq===7&&SAVE.wf[6]===1&&gs.oqParts===7,{sp,now:P.sp,oq:SAVE.oq})}
 open();rec('then the land\'s cards only',pending&&cards().length===NB&&routeOpts(wv).length===NB,{n:cards().length});
 /* a card that is not there */
 {const n0=NEXT;key('4');rec('the key of a card that is not there does nothing',menuOpen&&pending&&NEXT===n0,{menuOpen,pending});if(NB<3){key(''+(NB+1));rec('nor does key '+(NB+1)+' with '+NB+' cards',menuOpen&&pending&&NEXT===n0,{})}key('1');rec('key 1 still crosses',!menuOpen&&!pending,{})}
 /* boons first: the number keys take a boon, and a fourth key takes none */
 at(2,won);P.x=WW-60;P.y=G;P.on=true;run(.1);if(BOFF&&!BOFF.done){key('4');rec('before a boon is taken key 4 does nothing',menuOpen&&pending&&!BOFF.done,{});key('2');rec('and key 2 takes the second boon',BOFF.done===BOFF.ids[1],{d:BOFF.done})}
 /* washed ashore from there */
 at(2,won);open();pickRoute(NB+1);run(9,()=>!cut&&CUR.goal==='oq');gs.oqT=.02;run(.2);rec('out of time: ashore, the run goes on without the cards',CUR.oqOut===1&&cleared&&exit&&!routeOpts(wv).some(q=>q.oq),{o:CUR.oqOut});
 /* the dive from the land into the hall is drawn without a fault */
 at(2,won);{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');let e='';const s={t:0,u:0,dur:4,k:'oqDive',lay:{},from:CUR,to:oqSkip()};s.oqvL=3;s.oqvIn=true;for(const t of [.2,1.3,1.9,2.6,3.6]){s.t=t;s.u=t/4;onto(x,()=>{try{oqvDiveIn(s)}catch(q){e=String(q&&q.stack||q)}})}rec('the dive into the hall is drawn without a fault',e==='',{e})}
 rec('no scene or level threw an error',!oqErr&&!scErr,{oqErr,scErr});
}catch(e){rec('the test ran to its end',false,String(e&&e.stack||e))}
finish()})();

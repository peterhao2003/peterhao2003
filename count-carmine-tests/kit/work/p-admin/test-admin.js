/* the reworked Admin tab: lock, quick actions, pickers, consistency, saves, checkpoint, table-driven lists, sounds */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const S=[];sfx=function(n){S.push(n)};   /* record every sound the panel asks for */
const last=()=>S[S.length-1];
const J=v=>JSON.stringify(v);
const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();if(cut)endCut();ADM=true;admM=''};
/* the island in the middle of a fight (foes left), with its checkpoint taken on arrival */
const fight=s=>{fresh();setupStage(s||5);endCut();cleared=false};
const calm=()=>{const o=[];for(const k in SAVE)if(k!=='t')o.push(k+'='+J(SAVE[k]));return o.join('|')};
/* every rule that makes a save valid, and the hero in step with it */
function valid(){const s=SAVE,bad=[];
 const j=calm();cleanSave();if(calm()!==j)bad.push('cleanSave changed it: '+j+' -> '+calm());
 if(!s.pe.every(k=>s.perks.includes(k))||s.pe.length>2)bad.push('pe');if(!s.eq.every(k=>s.relics.includes(k))||s.eq.length>relCap())bad.push('eq');
 if(!s.aw.every(k=>s.ar[k]))bad.push('aw');if(s.she&&!(s.shs[s.she]>0))bad.push('she');if(s.race!=='human'&&!s.races.includes(s.race))bad.push('race');
 if(!carried().every(forged))bad.push('wl');if(J(P.pk)!==J(s.pe))bad.push('P.pk '+J(P.pk)+' vs '+J(s.pe));if(J(P.eq)!==J(s.eq))bad.push('P.eq');
 if(!carried().includes(P.w))bad.push('P.w '+P.w);if(P.pls!==s.pl)bad.push('pls');
 for(const k in s.pl)if(!(s.pl[k]>=1&&s.pl[k]<=5))bad.push('pl '+k);for(const k in s.al)if(!(s.al[k]>=0&&s.al[k]<=ARUP)||!s.ar[k])bad.push('al '+k);
 return bad}
/* every admin button the panel draws, in a run and on the title screen */
const btns=()=>{renderAdm();return Array.from($('adl').querySelectorAll('[data-adm]')).map(b=>b.dataset.adm)};
try{
 window.__noCamp=1;
 /* ---------- 1. locked: nothing works ---------- */
 fight(5);ADM=true;const inRun=btns();toTitle();ADM=true;const onTitle=btns();
 const old=['pk:fast','rl:iron','ar:helm','sh:thr','wp:2','rc:wolfkin','rc:all','all','max','sp:10','sp:50','sp:250','mat:iron','mat:wood','boons','stats','tp:3','tp:'+NS,'lock'];
 const all=Array.from(new Set(inRun.concat(onTitle,old)));out.data.buttons=all.length;
 rec('the unlocked panel draws the new buttons',['boons','stats','all','max','rc:all','own:pk:fast','use:rl:iron','lv:bo:might:1','lv:sk:vit:1','lv:sh:thr:1','lv:ar:helm:1','own:wp:1','use:wp:0','own:rc:goblin','use:rc:human','tp:0'].every(a=>inRun.includes(a)),{inRun});
 let leaks=[];
 for(const md of ['play','title']){
  if(md==='play')fight(5);else{fresh();toTitle()}
  ADM=false;admM='';const snap=()=>J([calm(),P.bo,P.sk,P.sp,P.pk,P.eq,P.w,CKA,RUN,mode,CUR.s,menuOpen,Object.keys(localStorage).sort().map(k=>k+localStorage.getItem(k).replace(/"t":\d+/g,''))]);
  const s0=snap();
  for(const a of all){S.length=0;const r=admAct(a);if(snap()!==s0||ADM||r!==false||last()!=='ui_deny'||admM!=='')leaks.push(md+' '+a+' '+r+' '+last())}
  renderAdm();if($('adl').innerHTML!==''||$('ad-lock').hidden)leaks.push(md+' panel drawn while locked')}
 rec('locked: every admin action, old and new ('+all.length+'), is refused, changes nothing and plays ui_deny',leaks.length===0,leaks.slice(0,8));
 /* a wrong password stays locked (the real one is never used here) */
 fresh();ADM=false;for(const w of ['',Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)]){$('ad-pw').value=w;S.length=0;admAct('unlock')}
 rec('the unlock check is the same one as before (same fingerprint test, same salt)',admAct.toString().includes("ADM=pwHash(v,'cc-admin')===ADMH")&&admAct.toString().indexOf('if(!ADM)')<admAct.toString().indexOf('adDo('),'');
 rec('a wrong password is refused and the box is emptied',!ADM&&$('ad-pw').value===''&&last()==='ui_deny'&&admM==='That password is not right.',{ADM,admM});

 /* ---------- 2. quick actions ---------- */
 fight(5);S.length=0;admAct('boons');
 rec('Give all boons: every boon at its most copies (3), with ui_click',Object.keys(BOONS).every(k=>bo(k)===BOONS[k].max&&BOONS[k].max===3)&&last()==='ui_click'&&/fully stacked/.test(admM),{bo:P.bo,admM});
 const mh0=P.mh;admAct('stats');
 rec('Max stats: all six skills at level 10, the cap, and the stats follow at once',SK.length===6&&SK.every(s=>P.sk[s.k]===10)&&P.mh===mh0+150&&P.hp===P.mh,{sk:P.sk,mh0,mh:P.mh,hp:P.hp});
 S.length=0;admAct('boons');rec('Give all boons again: says so, still a click',/already/.test(admM)&&last()==='ui_click',{admM});
 admAct('lv:sk:vit:1');rec('a skill cannot go past 10 (refused with ui_deny)',P.sk.vit===10&&last()==='ui_deny',{admM});
 const sp0=P.sp;admAct('sp:50');rec('+50 skill points (and into the checkpoint)',P.sp===sp0+50&&CKA.p.sp>=50,{sp:P.sp,ck:CKA.p.sp});
 admAct('mat:iron');admAct('mat:wood');rec('+50 iron and wood',SAVE.mat.iron===50&&SAVE.mat.wood===50,SAVE.mat);
 admAct('all');rec('Unlock everything owns every weapon this save knows, shield, armor, perk, relic',[1,2,3,4,5,6].every(forged)&&Object.keys(SH).every(k=>SAVE.shs[k]>0)&&Object.keys(AR).every(k=>SAVE.ar[k])&&SAVE.perks.length===Object.keys(PK).length&&SAVE.relics.length===Object.keys(RL).length,{wf:SAVE.wf});
 admAct('max');rec('Max all upgrades: perks and shields 5, armor 3',SAVE.perks.every(k=>SAVE.pl[k]===5)&&Object.keys(SH).every(k=>SAVE.shs[k]===5)&&Object.keys(AR).every(k=>armLv(k)===ARUP),{pl:SAVE.pl,al:SAVE.al});
 admAct('rc:all');rec('Unlock all races',Object.keys(RC).every(k=>k==='human'||SAVE.races.includes(k)),SAVE.races);
 rec('the save is still valid after the quick actions',valid().length===0,valid());
 fresh();toTitle();ADM=true;S.length=0;const b0=J(P.bo);admAct('boons');admAct('stats');admAct('lv:bo:might:1');admAct('lv:sk:vit:1');admAct('sp:10');
 rec('on the title screen boons, skills and skill points are refused with a note',J(P.bo)===b0&&P.sk.vit===0&&P.sp===0&&S.every(n=>n==='ui_deny')&&/belong to a run/.test(admM),{admM,S});
 renderAdm();const dis=['boons','stats','sp:10','lv:bo:might:1','lv:sk:vit:1'].map(a=>{const b=$('adl').querySelector('[data-adm="'+a+'"]');return!!b&&b.disabled});
 rec('on the title screen those buttons are greyed out, under a note',dis.every(x=>x)&&!!$('adl').querySelector('.adoff')&&/Greyed out/.test($('adl').innerHTML),dis);
 fresh();toTitle();ADM=true;admAct('tp:3');rec('teleport from the title screen starts a run on that island',mode==='play'&&CUR.s===3&&last()==='ui_click',{mode,s:CUR.s});

 /* ---------- 3. pickers: add, remove, level ---------- */
 fight(5);const T={wp:'2',sh:'lng',ar:'chest',pk:'glass',rl:'ember',rc:'sylph'},own=[];
 for(const t in T){admAct('own:'+t+':'+T[t]);own.push(ADT[t].own(T[t]));admAct('own:'+t+':'+T[t]);own.push(!ADT[t].own(T[t]))}
 rec('each picker owns and un-owns (weapons, shields, armor, perks, relics, races)',own.every(x=>x),own);
 admAct('own:wp:0');const sw=forged(0)&&last()==='ui_deny';admAct('own:rc:human');rec('the sword and the human race cannot be removed',sw&&last()==='ui_deny'&&/every hero/.test(admM),{admM});
 admAct('own:pk:tank');const lv=[SAVE.pl.tank];admAct('lv:pk:tank:1');admAct('lv:pk:tank:1');lv.push(SAVE.pl.tank);for(let i=0;i<5;i++)admAct('lv:pk:tank:1');lv.push(SAVE.pl.tank,last());for(let i=0;i<6;i++)admAct('lv:pk:tank:-1');lv.push(SAVE.pl.tank,last());
 rec('perk level steps 1..5 and stops at both ends with ui_deny',J(lv)===J([1,3,5,'ui_deny',1,'ui_deny']),lv);
 admAct('own:sh:std');const sl=[SAVE.shs.std];for(let i=0;i<6;i++)admAct('lv:sh:std:1');sl.push(SAVE.shs.std);for(let i=0;i<6;i++)admAct('lv:sh:std:-1');sl.push(SAVE.shs.std);
 admAct('own:ar:helm');const al=[armLv('helm')];for(let i=0;i<5;i++)admAct('lv:ar:helm:1');al.push(armLv('helm'));admAct('lv:ar:helm:-1');al.push(armLv('helm'));for(let i=0;i<5;i++)admAct('lv:ar:helm:-1');al.push(armLv('helm'));
 rec('shield level 1..5, armor level 0..3',J(sl)===J([1,5,1])&&J(al)===J([0,3,2,0]),{sl,al});
 admAct('lv:ar:boots:1');rec('a level of something not owned is refused',!SAVE.ar.boots&&last()==='ui_deny'&&/not owned/.test(admM),{admM});
 const bl=[];admAct('lv:bo:haste:1');bl.push(bo('haste'));admAct('lv:bo:haste:1');admAct('lv:bo:haste:1');admAct('lv:bo:haste:1');bl.push(bo('haste'),last());admAct('lv:bo:haste:-1');bl.push(bo('haste'));for(let i=0;i<3;i++)admAct('lv:bo:haste:-1');bl.push(bo('haste'),'haste' in P.bo);
 rec('boon copies 0..3, removable down to none',J(bl)===J([1,3,'ui_deny',2,0,false]),bl);
 const sp1=P.spd;admAct('lv:bo:haste:1');rec('a boon takes effect at once (Tailwind: +12% speed)',Math.abs(P.spd/sp1-1.12)<1e-9,{sp1,sp:P.spd});
 const hp0=P.hp,m0=P.mh;admAct('lv:bo:vigor:1');rec('Hearty Meal through the panel heals what it adds, like taking it',P.mh===m0+25&&P.hp===Math.min(P.mh,hp0+25),{hp0,hp:P.hp,m0,mh:P.mh});

 /* ---------- 4. in use, and what is un-owned is taken off ---------- */
 fight(5);const eq=[];
 admAct('own:pk:fast');admAct('own:pk:glass');admAct('own:pk:tank');admAct('use:pk:fast');admAct('use:pk:glass');admAct('use:pk:tank');eq.push(J(P.pk),last());
 admAct('own:pk:fast');eq.push(J(P.pk),J(SAVE.pe),SAVE.perks.includes('fast'));
 rec('two perks in use at most; un-owning one in use takes it off',J(eq)===J(['["fast","glass"]','ui_deny','["glass"]','["glass"]',false]),eq);
 admAct('own:ar:legs');admAct('use:ar:legs');['iron','ember','frost'].forEach(k=>{admAct('own:rl:'+k);admAct('use:rl:'+k)});const r3=P.eq.length;admAct('use:pk:glass');const mhI=P.mh;   /* Glass Cannon off first: it halves health */
 admAct('use:ar:legs');rec('leggings give a third relic slot; taking them off drops the third relic',r3===3&&P.eq.length===2&&J(SAVE.eq)===J(P.eq),{r3,eq:P.eq});
 admAct('own:rl:iron');rec('un-owning Iron Heart in use takes it off and its +40 health goes at once',!P.eq.includes('iron')&&P.mh===mhI-40,{eq:P.eq,mhI,mh:P.mh});
 admAct('own:sh:thr');admAct('own:sh:lng');const c1=SAVE.she;admAct('use:sh:lng');const c2=SAVE.she;admAct('own:sh:lng');
 rec('one shield carried; switching works; un-owning the carried one leaves none carried',c1==='thr'&&c2==='lng'&&SAVE.she==='',{c1,c2,she:SAVE.she});
 admAct('own:ar:chest');admAct('use:ar:chest');const w1=SAVE.aw.includes('chest');admAct('own:ar:chest');rec('un-owning worn armor takes it off',w1&&!SAVE.aw.includes('chest')&&!('chest' in SAVE.al),SAVE.aw);
 admAct('own:wp:2');admAct('use:wp:2');P.w=2;stats();const wl1=J(carried());admAct('own:wp:3');admAct('use:wp:3');const full=last();admAct('use:wp:0');admAct('use:wp:2');const one=last();
 rec('two weapons carried at most, never fewer than one',wl1==='[0,2]'&&full==='ui_deny'&&J(carried())==='[2]'&&one==='ui_deny',{wl1,c:carried()});
 P.act='E';admAct('own:wp:2');const busy=forged(2)&&last()==='ui_deny';P.act='';admAct('own:wp:2');
 rec('the weapon in hand: not taken mid attack; un-owned, the hand switches to what is left',busy&&!forged(2)&&J(carried())==='[0]'&&P.w===0,{busy,c:carried(),w:P.w});
 admAct('own:rc:vampire');admAct('use:rc:vampire');const v1=SAVE.race==='vampire'&&P.vamp;admAct('own:rc:vampire');
 rec('choosing a race works at once; un-owning the current race goes back to Human',v1&&SAVE.race==='human'&&!P.vamp,{race:SAVE.race});
 SAVE.gk=80;admAct('own:rc:goblin');admAct('use:rc:goblin');admAct('own:rc:goblin');mergeSave({});
 rec('removing the Goblin race sets the goblin count to 49, so it does not come straight back',SAVE.gk===49&&!SAVE.races.includes('goblin')&&SAVE.race==='human',{gk:SAVE.gk,races:SAVE.races});
 rec('the save is valid after all that',valid().length===0,valid());

 /* ---------- 5. a long random run of buttons keeps the save valid; save, reload and a save code agree ---------- */
 fight(5);let bad=null,n=0;const acts=btns().filter(a=>!a.startsWith('tp:')&&a!=='lock');
 let seed=7;const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let i=0;i<1500&&!bad;i++){const a=acts[Math.floor(rn()*acts.length)];admAct(a);n++;const v=valid();if(v.length)bad={a,v,i}}
 rec('1500 random admin buttons: the save stays valid and the hero in step with it',!bad,bad);
 const before=calm();saveRaw();readSave(1);cleanSave();rec('saved and read back, the save is the same',calm()===before,{before,after:calm()});
 const code=makeCode(),keep={perks:SAVE.perks.slice().sort(),relics:SAVE.relics.slice().sort(),ar:Object.keys(SAVE.ar).sort(),shs:SAVE.shs,pl:SAVE.pl,al:SAVE.al,races:SAVE.races.slice().sort(),wf:SAVE.wf};
 localStorage.clear();readSave(1);cleanSave();const ok=loadCode(code);
 const got={perks:SAVE.perks.slice().sort(),relics:SAVE.relics.slice().sort(),ar:Object.keys(SAVE.ar).sort(),shs:SAVE.shs,pl:SAVE.pl,al:SAVE.al,races:SAVE.races.slice().sort(),wf:SAVE.wf};
 rec('a save code made after removals loads back the same unlocks and levels',ok&&stable(keep)===stable(got),{keep,got});

 /* ---------- 6. boons and skills survive quit and continue ---------- */
 fight(5);admAct('boons');admAct('lv:bo:might:-1');admAct('stats');admAct('lv:sk:kni:-1');admAct('lv:sk:kni:-1');
 const want=J([P.bo,P.sk]);toTitle();const gone=J(P.bo)==='{}';resumeRun();
 rec('in a fight: boons and skills from the panel are in the checkpoint, back after quit and continue',gone&&J([P.bo,P.sk])===want&&mode==='play'&&!cleared,{want,got:J([P.bo,P.sk])});
 fight(5);enemies=[];clearStage();BOFF=null;admAct('lv:bo:skin:1');admAct('lv:sk:reg:1');const want2=J([P.bo,P.sk]);toTitle();resumeRun();
 rec('on a cleared island too',J([P.bo,P.sk])===want2,{want2,got:J([P.bo,P.sk])});
 fight(5);enemies=[];clearStage();const offer=BOFF&&BOFF.ids.slice();admAct('lv:bo:'+offer[0]+':1');admAct('lv:bo:'+offer[0]+':1');admAct('lv:bo:'+offer[0]+':1');const left=BOFF&&BOFF.ids;admAct('boons');
 rec('a waiting boon offer drops boons made full here, and goes when all are full (so the way on never waits on a full boon)',offer.length===3&&left&&left.length===2&&!left.includes(offer[0])&&BOFF===null,{offer,left,BOFF});

 /* ---------- 7. the pickers come from the tables ---------- */
 fight(5);BOONS.zztest={n:'Test Boon',d:'A made-up boon.',x:['a','b'],max:3,c:'#88ccff'};WP.push(Object.assign({},WP[0],{n:'Test Blade'}));const wi=WP.length-1;
 const bs=btns();rec('a made-up boon and weapon are listed by themselves',bs.includes('lv:bo:zztest:1')&&bs.includes('own:wp:'+wi)&&bs.includes('use:wp:'+wi)&&$('adl').innerHTML.includes('Test Boon')&&$('adl').innerHTML.includes('Test Blade'),{wi});
 admAct('lv:bo:zztest:1');admAct('lv:bo:zztest:1');const zb=bo('zztest');toTitle();resumeRun();
 rec('the made-up boon works and survives quit and continue',zb===2&&bo('zztest')===2,{zb,now:bo('zztest')});
 ADM=true;admAct('own:wp:'+wi);rec('a weapon the save code does not know yet is refused, not half given',!forged(wi)&&last()==='ui_deny'&&/could not be kept/.test(admM),{admM});
 /* the trident's merge teaches cleanForge the new weapon; with that the same button just works */
 const cf=cleanForge;cleanForge=function(){const wf={};for(let k=1;k<WP.length;k++)if(SAVE.wf&&SAVE.wf[k])wf[k]=1;SAVE.wf=wf;SAVE.wl=carried();const m=SAVE.mat||{};SAVE.mat={iron:clamp(m.iron|0,0,9999),wood:clamp(m.wood|0,0,9999)};SAVE.gk=clamp(SAVE.gk|0,0,999999)};
 admAct('own:wp:'+wi);const t1=forged(wi);admAct('use:wp:'+wi);const t2=carried().includes(wi);admAct('own:wp:'+wi);
 rec('once the save knows it, the made-up weapon is owned, carried and removed',t1&&t2&&!forged(wi)&&!carried().includes(wi),{t1,t2});
 cleanForge=cf;delete BOONS.zztest;WP.pop();

 /* ---------- 8. the real buttons: focus stays, the line shows, sounds ---------- */
 fight(5);enemies=[];clearStage();BOFF=null;openMenu('admin');let b=$('adl').querySelector('[data-adm="lv:bo:might:1"]');b.focus();S.length=0;b.click();
 const fa=document.activeElement;rec('a click works through the camp, keeps keyboard focus on that button and shows the line',bo('might')===1&&fa&&fa.dataset&&fa.dataset.adm==='lv:bo:might:1'&&$('ad-msg').textContent==='Whetstone: 1 copy of 3.'&&S.includes('ui_click')&&!S.includes('ui_deny'),{fa:fa&&fa.outerHTML,msg:$('ad-msg').textContent,S:S.slice()});
 b=$('adl').querySelector('[data-adm="own:pk:vamp"]');b.click();b=$('adl').querySelector('[data-adm="own:pk:vamp"]');
 rec('owned shows green and pressed',b.classList.contains('on')&&b.getAttribute('aria-pressed')==='true'&&b.closest('.adc')&&!b.closest('.adc').classList.contains('adx'),b.outerHTML);
 const tip=a=>{const e=$('adl').querySelector('[data-adm="'+a+'"]');return e&&e.closest('.adc').title};
 rec('each chip shows its full description on hover',tip('lv:bo:might:1')===BOONS.might.d&&tip('own:rl:iron')===RL.iron.d&&tip('own:wp:1')===WP[1].info&&tip('lv:sk:vit:1')===SK[0].d&&tip('own:ar:helm')===armorDesc('helm'),[tip('lv:bo:might:1'),tip('own:ar:helm')]);
 admAct('lv:ar:helm:1');renderAdm();rec('a refusal shows in its own colour',$('ad-msg').classList.contains('adno'),$('ad-msg').className);
 closeMenu();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

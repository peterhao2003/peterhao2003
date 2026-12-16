/* ---------- admin pickers (1.5.0) ----------
   Each picker is built from the game's own table (WP, SH, AR, PK, RL, RC, and BOONS and SK for the run), so a weapon, race or boon added later is listed by itself.
   own: owned by this save; keep: cannot be removed; use: in use (carried, worn, chosen); cap: how many can be in use; uh: the words for "in use";
   lv: the lowest and highest level, gl reads a level and sl sets it */
const ADT={
 wp:{d:k=>WP[k].info,h:'Weapons',ids:()=>WP.map((_,i)=>String(i)),n:k=>WP[k].n,ic:k=>icon('weapon',+k),tag:k=>k==='0'?'Every hero has it':'Weapon',own:k=>forged(+k),keep:k=>k==='0',use:k=>carried().includes(+k),cap:()=>2,u:['Carry','Carried'],uh:'carried'},
 sh:{d:k=>SH[k].d,h:'Shields',ids:()=>Object.keys(SH),n:k=>SH[k].n,ic:k=>icon('shield',k,0),tag:()=>'Shield, level 1 to 5',own:k=>SAVE.shs[k]>0,use:k=>SAVE.she===k,cap:()=>1,u:['Carry','Carried'],uh:'carried',lv:[1,5],gl:k=>SAVE.shs[k]|0,sl:(k,n)=>{SAVE.shs[k]=n}},
 ar:{d:k=>armorDesc(k),h:'Armor',ids:()=>Object.keys(AR),n:k=>AR[k].n,ic:k=>icon('armor',k),tag:k=>AR[k].slot+', level 0 to '+ARUP,own:k=>!!SAVE.ar[k],use:k=>SAVE.aw.includes(k),cap:()=>Object.keys(AR).length,u:['Wear','Worn'],uh:'worn',lv:[0,ARUP],gl:k=>armLv(k),sl:(k,n)=>{SAVE.al[k]=n}},
 pk:{d:k=>PK[k].d,h:'Perks',ids:()=>Object.keys(PK),n:k=>PK[k].n,ic:k=>icon('perk',k),tag:()=>'Perk, level 1 to 5',own:k=>SAVE.perks.includes(k),use:k=>P.pk.includes(k),cap:()=>2,u:['Use','In use'],uh:'in use',lv:[1,5],gl:k=>clamp(SAVE.pl[k]|0,1,5),sl:(k,n)=>{SAVE.pl[k]=n}},
 rl:{d:k=>RL[k].d,h:'Relics',ids:()=>Object.keys(RL),n:k=>RL[k].n,ic:k=>icon('relic',k),tag:()=>'Relic',own:k=>SAVE.relics.includes(k),use:k=>P.eq.includes(k),cap:()=>relCap(),u:['Use','In use'],uh:'in use'},
 rc:{d:k=>RC[k].d,h:'Races',ids:()=>Object.keys(RC),n:k=>RC[k].n,ic:k=>icon('race',k),tag:k=>k==='human'?'Every hero has it':'Race',own:k=>k==='human'||SAVE.races.includes(k),keep:k=>k==='human',use:k=>SAVE.race===k,cap:()=>1,u:['Choose','Current'],uh:''}};
/* buttons: o.on green (owned, in use), o.pr a toggle that is pressed, o.dis greyed out, o.lab what a screen reader says */
const adBt=(a,t,o)=>{o=o||{};return'<button data-adm="'+a+'"'+(o.on?' class="on"':'')+(o.pr!==undefined?' aria-pressed="'+(o.pr?'true':'false')+'"':'')+(o.lab?' aria-label="'+o.lab+'"':'')+(o.dis?' disabled':'')+'>'+t+'</button>'},
 adEsc=t=>String(t||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'),
 /* a chip: picture, name, a short state line and its buttons; the full description shows on hover (tip) */
 adChip=(ic,name,tag,btns,cls,tip)=>'<div class="adc '+(cls||'')+'"'+(tip?' title="'+adEsc(tip)+'"':'')+'>'+(ic===null?'':img(ic))+'<div class="tx"><b>'+name+'</b>'+(tag?'<small>'+tag+'</small>':'')+'<div class="bt">'+btns+'</div></div></div>',
 adStep=(a,nm,n,lo,hi,dis,what)=>'<span class="ads">'+adBt(a+':-1','&minus;',{dis:dis||n<=lo,lab:'Lower '+what+nm})+'<b>'+n+'/'+hi+'</b>'+adBt(a+':1','+',{dis:dis||n>=hi,lab:'Raise '+what+nm})+'</span>';
/* after any change to what the save owns: cleanSave keeps it valid, then what is in use but no longer owned is taken off, and the stats follow at once */
function adFix(){
 cleanSave();
 P.pk=P.pk.filter((k,i,a)=>SAVE.perks.includes(k)&&a.indexOf(k)===i).slice(0,2);SAVE.pe=P.pk.slice();
 P.eq=P.eq.filter((k,i,a)=>SAVE.relics.includes(k)&&a.indexOf(k)===i).slice(0,relCap());SAVE.eq=P.eq.slice();P.pls=SAVE.pl;
 if(!carried().includes(P.w)){P.w=carried()[0];P.wsw=.3}
 stats()}
/* owning: set directly, the same as a find (a first shield is put on, as a chest does) */
function adGive(t,k){
 const had=Object.keys(SH).some(q=>SAVE.shs[q]>0);
 if(t==='wp')SAVE.wf[k]=1;else if(t==='sh')SAVE.shs[k]=Math.max(1,SAVE.shs[k]|0);else if(t==='ar')SAVE.ar[k]=1;
 else if(t==='pk'){if(!SAVE.perks.includes(k))SAVE.perks.push(k);if(!SAVE.pl[k])SAVE.pl[k]=1}
 else if(t==='rl'){if(!SAVE.relics.includes(k))SAVE.relics.push(k)}else if(t==='rc'&&!SAVE.races.includes(k))SAVE.races.push(k);
 if(t==='sh'&&!had&&!SAVE.she)SAVE.she=k}
/* removing (lv undefined) or lowering a level to lv. mergeSave only ever adds, so this is the direct road; adFix runs after it.
   The goblin race comes back by itself at 50 goblins defeated, so removing it also sets that count back to 49 */
function adDrop(t,k,lv){
 const D=ADT[t];
 if(lv!==undefined){if(D.lv&&D.own(k)&&D.gl(k)>lv)D.sl(k,lv);return}
 if(t==='wp'){delete SAVE.wf[k];SAVE.wl=carried().filter(w=>w!==+k)}
 else if(t==='sh'){delete SAVE.shs[k];if(SAVE.she===k)SAVE.she=''}
 else if(t==='ar'){delete SAVE.ar[k];delete SAVE.al[k];SAVE.aw=SAVE.aw.filter(q=>q!==k)}
 else if(t==='pk'){SAVE.perks=SAVE.perks.filter(q=>q!==k);delete SAVE.pl[k];P.pk=P.pk.filter(q=>q!==k)}
 else if(t==='rl'){SAVE.relics=SAVE.relics.filter(q=>q!==k);P.eq=P.eq.filter(q=>q!==k)}
 else if(t==='rc'){SAVE.races=SAVE.races.filter(q=>q!==k);if(SAVE.race===k)SAVE.race='human';if(k==='goblin')SAVE.gk=Math.min(SAVE.gk|0,49)}}
/* a boon (t 'bo') or a skill ('sk') of this run set to n. abs: the checkpoint gets n itself, else the same change as the run.
   Health and stamina that the change adds come filled. Returns whether anything changed */
function adRunSet(t,k,n,abs){
 const b=t==='bo',m=b?BOONS[k].max:10,n0=b?bo(k):P.sk[k]|0,mh=P.mh,ms=P.ms;n=clamp(n,0,m);if(n===n0)return false;
 if(!b)P.sk[k]=n;else if(n)P.bo[k]=n;else delete P.bo[k];
 stats();P.hp=Math.min(P.mh,P.hp+Math.max(0,P.mh-mh));P.st=Math.min(P.ms,P.st+Math.max(0,P.ms-ms));
 /* the checkpoint of this island, like the skill point gift: so it is still there after quit and continue */
 const c=CKA&&CKA.p;if(c){const o=b?(c.bo||(c.bo={})):(c.sk||(c.sk={})),v=clamp(abs?n:(o[k]|0)+n-n0,0,m);if(b&&!v)delete o[k];else o[k]=v}
 /* a boon offer waiting to be taken drops the boons that are now full (taking a full one does nothing, and the way on waits for a boon) */
 if(b&&BOFF&&!BOFF.done){BOFF.ids=BOFF.ids.filter(q=>bo(q)<BOONS[q].max);if(!BOFF.ids.length)BOFF=null}
 return true}
/* one admin button other than unlock, lock and teleport. Returns the line to show; one that starts with ! is a refusal */
function adDo(c,k){
 if(!ADM)return'!';   /* admAct checks the lock first; this is a second guard */
 const play=mode==='play',run='!Boons, skills and skill points belong to a run: start or continue one first.';
 if(c==='sp'){const n=+k;if(!ADMSP.includes(n))return'';if(!play)return run;
  /* the points are also written into the checkpoint of this island, so they are still there after "quit and continue" in the middle of a fight */
  P.sp=clamp(P.sp+n,0,99999);if(CKA&&CKA.p)CKA.p.sp=clamp((CKA.p.sp|0)+n,0,99999);saveRun();return'Added '+n+' skill points.'}
 if(c==='mat'){if(k!=='iron'&&k!=='wood')return'';SAVE.mat[k]=clamp((SAVE.mat[k]|0)+50,0,9999);save();return'Added 50 '+k+'.'}
 if(c==='boons'||c==='stats'){if(!play)return run;let n=0;
  if(c==='boons')for(const q in BOONS)n+=adRunSet('bo',q,BOONS[q].max,1);else for(const s of SK)n+=adRunSet('sk',s.k,10,1);
  saveRun();return c==='boons'?(n?'Every boon is fully stacked now.':'Every boon was already fully stacked.'):(n?'All '+SK.length+' skills are at level 10, the most there is.':'All '+SK.length+' skills were already at level 10.')}
 if(c==='lv'||c==='own'||c==='use'){
  const p=k.split(':'),t=p[0],q=p[1]||'',d=p[2]==='1'?1:p[2]==='-1'?-1:0;
  if(p.length!==(c==='lv'?3:2)||(c==='lv'&&!d))return'';
  if(t==='bo'||t==='sk'){const b=t==='bo';if(c!=='lv'||!(b?admHas(BOONS,q):SK.some(s=>s.k===q)))return'';if(!play)return run;
   const nm=b?BOONS[q].n:SK.find(s=>s.k===q).n,n0=b?bo(q):P.sk[q]|0,m=b?BOONS[q].max:10;
   if(!adRunSet(t,q,n0+d))return'!'+nm+(d>0?' is already at '+m+', the most there is.':' is already at 0.');
   saveRun();const n=n0+d;return b?nm+': '+(n?n+(n===1?' copy':' copies')+' of '+m+'.':'no copies.'):nm+': level '+n+' of 10.'}
  const D=ADT[t];if(!D||!D.ids().includes(q))return'';
  const nm=D.n(q),o=D.own(q),u=o&&D.use(q);
  if(t==='wp'&&+q===P.w&&(P.act||P.sk0)&&(c==='own'&&o||c==='use'&&u))return'!Finish the attack in progress first.';
  if(c==='lv'){if(!D.lv)return'';if(!o)return'!'+nm+' is not owned: own it first.';
   const n0=D.gl(q),n=clamp(n0+d,D.lv[0],D.lv[1]);if(n===n0)return'!'+nm+' is already at level '+n0+(d>0?', the highest.':', the lowest.');
   if(d<0)adMark(t+':'+q);D.sl(q,n);adFix();adNorm();save();if(d<0)adSync();return nm+': level '+n+' of '+D.lv[1]+'.'}
  if(c==='own'){
   if(o){if(D.keep&&D.keep(q))return'!'+nm+' cannot be removed: every hero has it.';
    adMark(t+':'+q);adDrop(t,q);adFix();adNorm();save();adSync();return nm+' removed'+(u?' and taken off.':'.')}
   adGive(t,q);adFix();adNorm();save();return D.own(q)?nm+' is owned now.':'!'+nm+' could not be kept: this save does not know it yet.'}
  if(!o)return'!'+nm+' is not owned: own it first.';
  if(t==='wp'){const l=carried(),i=l.indexOf(+q);if(i>=0){if(l.length<2)return'!You always carry at least one weapon.';l.splice(i,1)}else if(l.length>=2)return'!You carry two weapons already: put one away first.';else l.push(+q);SAVE.wl=l}
  else if(t==='sh')SAVE.she=u?'':q;
  else if(t==='ar'){if(u)SAVE.aw=SAVE.aw.filter(x=>x!==q);else SAVE.aw.push(q)}
  else if(t==='pk'||t==='rl'){const l=t==='pk'?P.pk:P.eq;if(u)l.splice(l.indexOf(q),1);else if(l.length>=D.cap())return'!'+D.cap()+(t==='pk'?' perks':' relics')+' are in use already: take one off first.';else l.push(q)}
  else if(t==='rc'){if(u)return'!'+nm+' is already your race.';SAVE.race=q}
  adFix();save();
  return t==='rc'?nm+' is your race now.':nm+(u?(t==='wp'?' put away.':' taken off.'):t==='wp'||t==='sh'?' carried.':t==='ar'?' worn.':' in use.')}
 /* the old give buttons and "Unlock everything": unlocks go through mergeSave, the same road a save code takes, which only ever adds and leaves the loadout alone */
 let b=null,msg='';
 if(c==='all'){b={perks:Object.keys(PK),relics:Object.keys(RL),ar:{},shs:{},wf:{}};Object.keys(AR).forEach(q=>{b.ar[q]=1});Object.keys(SH).forEach(q=>{b.shs[q]=1});WP.forEach((_,w)=>{if(w)b.wf[w]=1});msg='Every weapon, shield, armor piece, perk and relic is owned now.'}
 else if(c==='max'){b={pl:{},shs:{},al:{}};SAVE.perks.forEach(q=>{b.pl[q]=5});Object.keys(SH).forEach(q=>{if(SAVE.shs[q]>0)b.shs[q]=5});Object.keys(AR).forEach(q=>{if(SAVE.ar[q])b.al[q]=ARUP});msg='Every owned perk and shield is at level 5, every owned armor piece at level '+ARUP+'.'}
 else if(c==='pk'&&admHas(PK,k))b={perks:[k]};
 else if(c==='rl'&&admHas(RL,k))b={relics:[k]};
 else if(c==='ar'&&admHas(AR,k))b={ar:{[k]:1}};
 else if(c==='sh'&&admHas(SH,k))b={shs:{[k]:1}};
 else if(c==='wp'&&/^[1-9]\d?$/.test(k)&&+k<WP.length)b={wf:{[k]:1}};
 else if(c==='rc'&&(k==='all'||(k!=='human'&&admHas(RC,k)))){b={races:k==='all'?Object.keys(RC):[k]};if(k==='all')msg='Every race is unlocked.'}
 if(!b)return'';
 /* like a shield found in a chest, a first shield is put on at once: loading the save would do the same */
 const had=Object.keys(SH).some(q=>SAVE.shs[q]);mergeSave(b);
 if(b.wf)for(const w in b.wf)SAVE.wf[w]=1;   /* weapons the merge does not list yet; cleanSave keeps only the ones this save knows */
 if(!had&&!SAVE.she)SAVE.she=Object.keys(SH).find(q=>SAVE.shs[q])||'';adFix();adNorm();save();
 return msg||'Given.'}
/* a removal must reach the synced copy (the save file, or the store inside Claude) before a sync reads that copy back: a sync merges, and a merge
   only ever adds, so it would hand a removed item straight back. adRm holds what was taken away ('t:k' -> the level kept, or -1: not owned).
   adSync is the usual sync with one step more: after the merge the removals are made again, then the result is written back */
let adRm={},adRmS=0,adSyT=0,adTry=0,adWt=0,adNo=false;
/* a removal to carry to the synced copy; what was waiting for another save is dropped */
function adMark(q){if(adRmS!==SLOT){adRm={};adRmS=SLOT}adRm[q]=1}
function adNorm(){for(const q in adRm){const p=q.split(':'),D=ADT[p[0]];if(!D||!D.ids().includes(p[1]))delete adRm[q];else if(!D.own(p[1]))adRm[q]=-1;else if(D.lv)adRm[q]=D.gl(p[1]);else delete adRm[q]}}
function adRe(){for(const q in adRm){const p=q.split(':');if(ADT[p[0]])adDrop(p[0],p[1],adRm[q]<0?undefined:adRm[q])}}
async function adSync(){
 clearTimeout(adSyT);adSyT=0;
 if(!Object.keys(adRm).length)return;
 if(adRmS!==SLOT){adRm={};return}   /* another save was opened since */
 if(!CL.ref&&!SLEEP&&CL.state==='wait'&&++adWt<60){adSyT=setTimeout(adSync,1000);return}   /* the sync is still starting up: its first merge would bring the item back, so go after it */
 if(!CL.ref||SLEEP){adRm={};adWt=0;return}   /* nothing is synced, so nothing can bring it back */
 if(CL.busy||CL.hold){adSyT=setTimeout(adSync,400);return}   /* a sync is under way: go after it */   /* a sync is under way: go after it */
 const ref=CL.ref,slot=SLOT,same=()=>ref===CL.ref&&slot===SLOT&&!SLEEP;CL.busy=true;
 try{
  const snap=await withTO(ref.get(),12000),remote=snap&&snap.exists?clone(snap.data()):null;
  if(!same())adRm={};
  else{if(remote)mergeDoc(remote);adRe();adFix();saveRaw();const sent=Object.assign({},adRm),doc=localDoc();
   await withTO(ref.set(doc),12000);
   if(same()){for(const q in sent)if(adRm[q]===sent[q])delete adRm[q];adTry=0;CL.merged=slot;CL.state='ok';CL.last=Date.now();if(CL.file)fSeen(slot,doc)}}
 }catch(e){if(++adTry<5)adSyT=setTimeout(adSync,3000);else{adTry=0;adRm={}}}
 CL.busy=false;if(CL.again){CL.again=false;cloudPush()}
 if(menuOpen)render()}

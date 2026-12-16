function renderAdm(){
 $('ad-lock').hidden=ADM;$('ad-msg').textContent=admM;$('ad-msg').classList.toggle('adno',adNo&&!!admM);   /* a refusal shows in pink */
 if(!ADM){$('adl').innerHTML='';return}
 /* the list is drawn again after every button: keyboard focus goes back to the button that was pressed */
 const ae=document.activeElement,fo=ae&&ae.dataset&&ae.dataset.adm?ae.dataset.adm:'';
 const play=mode==='play',ro=!play,mat='Forge materials: '+(SAVE.mat.iron|0)+' iron, '+(SAVE.mat.wood|0)+' wood.';
 let h='<h3>Quick actions</h3><p class="info">'+(play?'You have '+P.sp+' skill points. Boons, skills and skill points belong to this run, and what this panel gives is also written into this island\'s checkpoint, so it is still there after quit and continue.':'Boons, skills and skill points belong to a run: start or continue one, then open the camp again.')+'</p>';
 h+='<div class="bt">'+adBt('boons','Give all boons',{dis:ro})+adBt('stats','Max stats',{dis:ro})+ADMSP.map(n=>adBt('sp:'+n,'+'+n+' skill points',{dis:ro})).join('')+'</div>';
 h+='<p class="info">'+mat+'</p><div class="bt">'+adBt('all','Unlock everything')+adBt('max','Max all upgrades')+adBt('rc:all','Unlock all races')+adBt('mat:iron','+50 iron')+adBt('mat:wood','+50 wood')+'</div>';
 /* this run: boons and skills */
 const bl=Object.keys(BOONS),nb=bl.filter(k=>bo(k)>0).length,nf=bl.filter(k=>bo(k)>=BOONS[k].max).length;
 h+='<h3>This run <span class="nt">Boons and skills, until the run ends</span></h3>'+(ro?'<p class="info">Greyed out: there is no run on the title screen. Start or continue a run to change them.</p>':'')+'<div'+(ro?' class="adoff"':'')+'>';
 h+='<p class="adh"><b>Boons</b> <span class="nt">'+nb+' of '+bl.length+' held, '+nf+' fully stacked</span></p><div class="adg">'+bl.map(k=>{const b=BOONS[k],n=bo(k);
  return adChip(icon('boon',k),b.n,n>=b.max?'Fully stacked':n?'x'+n+' of '+b.max:'Not held',adStep('lv:bo:'+k,b.n,n,0,b.max,ro,'copies of '),n?'adu':'adx',b.d)}).join('')+'</div>';
 h+='<p class="adh"><b>Skills</b> <span class="nt">level 0 to 10</span></p><div class="adg">'+SK.map(s=>{const l=play?P.sk[s.k]|0:0;
  return adChip(null,s.n,s.d,adStep('lv:sk:'+s.k,s.n,l,0,10,ro,'the level of '),l?'adu':'adx',s.d)}).join('')+'</div></div>';
 /* kept forever: one picker per table */
 h+='<h3>Kept forever <span class="nt">Owned by this save</span></h3><p class="info">Green means owned or in use. Press a green button again to undo it: removing an item also takes it off. '+(play&&!campFull()?'These changes work in the middle of a fight too.':'')+'</p>';
 for(const t of ['wp','sh','ar','pk','rl','rc']){const D=ADT[t],ids=D.ids(),own=ids.filter(k=>D.own(k)),use=own.filter(k=>D.use(k)),cap=D.cap();
  h+='<p class="adh"><b>'+D.h+'</b> <span class="nt">'+own.length+' of '+ids.length+' owned'+(D.uh?', '+use.length+' of '+cap+' '+D.uh:', current: '+ids.filter(k=>D.use(k)).map(D.n).join(''))+'</span></p><div class="adg">'+ids.map(k=>{
   const o=D.own(k),u=o&&D.use(k),full=!u&&cap>1&&use.length>=cap,nm=D.n(k);
   const b=adBt('own:'+t+':'+k,o?'&#10003; Owned':'Own',{on:o,pr:o,dis:o&&!!D.keep&&D.keep(k),lab:(o?'Remove ':'Own ')+nm})
    +adBt('use:'+t+':'+k,u?D.u[1]:D.u[0],{on:u,pr:u,dis:!o||(u&&t==='rc')||full,lab:D.u[0]+' '+nm})
    +(D.lv?adStep('lv:'+t+':'+k,nm,o?D.gl(k):D.lv[0],D.lv[0],D.lv[1],!o,'the level of '):'');
   return adChip(D.ic(k),nm,D.tag(k),b,u?'adu':o?'':'adx',D.d(k))}).join('')+'</div>'}
 h+='<h3>Teleport</h3><p class="info">'+(play?'Jumps':'Continues your saved run, or starts a new one, and jumps')+' straight to an island, with full health. The island you leave is not finished for you.</p><div class="bt">'+STN.map((n,s)=>admB('tp:'+s,(s+1)+' &middot; '+n+(MINI[s]?' (mini boss)':''),play&&CUR.s===s)).join('')+admB('tp:'+NS,'Castle &middot; Count Carmine',play&&CUR.s===NS)+'</div>';
 h+='<h3>Lock</h3><div class="bt">'+admB('lock','Lock the admin panel')+'</div>';
 $('adl').innerHTML=h;
 if(fo){let b=null;try{b=$('adl').querySelector('[data-adm="'+fo+'"]')}catch(e){}if(b&&!b.disabled&&b.focus)b.focus()}}

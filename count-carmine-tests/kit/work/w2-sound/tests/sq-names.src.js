/* sq: every sound name the game calls has a recipe (the literal names found in the file, and the names built at run time), every new recipe is
   listed in the Sound tab under a family of its own (not "More sounds"), and an Admin button plays exactly one menu sound */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const NM=__NAMES__;const tick=()=>new Promise(r=>setTimeout(r,30));
(async()=>{try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
 /* (a) the literal names: sfx('x') and the helpers that pass a name on (sw2One, sw3s, sw4S, sw6one, jnAt, jnStepSfx) and the name tables */
 const lack=NM.called.filter(n=>!SFX[n]);
 rec('every literal sound name in the game has a recipe ('+NM.called.length+' names)',!lack.length,lack);
 /* (b) names built at run time */
 const rt=new Set();
 for(const id in MV){const n=id in SW4M?SW4M[id]:'m_'+id;if(n)rt.add(n)}                    /* a mini boss move goes off: sw4Go */
 for(const v of Object.values(SW4M))if(v)rt.add(v);
 for(const v of Object.values(SW4T))rt.add(v);                                              /* tel_ + colour */
 const cids=new Set(['rise','tp']);for(const t of [BW,CAP])for(const o of t)if(o)for(const k in o)if(k!=='thrust')cids.add(k);
 for(const a of cids)rt.add(SW4C[a]||'c_'+a);                                               /* the Count starts a move: sw4CStart */
 for(const s of SW2S)if(s){rt.add('swing_'+s);rt.add('swing_'+s+'_heavy')}
 for(const t of [SW3B,SW3D,SW6SH])for(const v of Object.values(t))rt.add(Array.isArray(v)?v[0]:v);
 const lack2=[...rt].filter(n=>!SFX[n]);out.data.runtime=rt.size;
 rec('every sound name built at run time has a recipe ('+rt.size+': m_ + move, c_ + Count move, tel_ + colour, swings, foe tables)',!lack2.length,lack2);
 const mvNoName=Object.keys(MV).filter(id=>!(id in SW4M)&&!SFX['m_'+id]);
 rec('no mini boss move plays a silent m_ name',!mvNoName.length,mvNoName);
 /* (c) the new recipes are well formed and grouped */
 const nw=NM.new.filter(n=>!SFX[n]||!SFX[n].w||!SFX[n].g||snGroup(n)==='More sounds');
 rec('each of the '+NM.new.length+' new recipes has a description and a family',!nw.length,nw);
 /* (d) the Sound tab lists them */
 setupStage(5);cut=null;enemies=[];clearStage();openMenu('sound');await tick();
 const rows=NM.new.filter(n=>{const e=document.querySelector('#sn-l .snr[data-n="'+n+'"]');return!(e&&e.querySelector('button[data-snp]')&&e.textContent.includes(SFX[n].w))});
 const fams=[...document.querySelectorAll('#sn-l .sng h3')].map(h=>h.firstChild.textContent.trim());out.data.families=fams;
 rec('the Sound tab lists every new recipe with its play button and description',!rows.length&&mtab==='sound',{rows:rows.slice(0,10),mtab});
 rec('the Sound tab shows the new families',['Blood bar','Scenes','Journeys','Trident','Water'].every(f=>fams.includes(f)),fams);
 /* (e) Admin: one menu sound per click (the camp's listener used to add ui_click before admAct's own ui_click / ui_deny) */
 const heard=[];const sf0=window.sfx;window.sfx=n=>{heard.push(n)};
 ADM=true;openMenu('admin');await tick();heard.length=0;
 const lk=document.querySelector('#menu button[data-adm="lock"]');if(lk)lk.click();await tick();
 rec('an accepted Admin button (Lock) plays one ui_click',!!lk&&heard.length===1&&heard[0]==='ui_click'&&ADM===false,{heard:heard.slice(),has:!!lk,ADM});
 heard.length=0;const ul=document.querySelector('#menu button[data-adm="unlock"]');if($('ad-pw'))$('ad-pw').value='';if(ul)ul.click();await tick();
 rec('a refused Admin button (Unlock with no password) plays one ui_deny and no ui_click',!!ul&&heard.length===1&&heard[0]==='ui_deny'&&ADM===false,{heard:heard.slice(),has:!!ul});
 heard.length=0;const tb=document.querySelector('#menu button[data-tab="inv"]');if(tb)tb.click();await tick();
 rec('other camp buttons still sound (a tab change plays ui_tab)',heard.includes('ui_tab'),{heard:heard.slice()});
 window.sfx=sf0;closeMenu();
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})()})();

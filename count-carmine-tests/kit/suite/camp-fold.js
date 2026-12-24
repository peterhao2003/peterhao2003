/* the camp's folding sections: every section heading has an arrow right after its name ("Show more" / "Show less"); each tab opens with its
   first section showing and the others folded, but the forge, which shows both, Enhance a weapon first (the owner: "can you make it so the
   enchance menu is auto showed"), and an old letter of it in the preference cannot fold it; the forge's weapon cards have short lines; the boon offer and the way ahead are never folded (keys 1 to 3 act on them); what the player
   opens or folds is kept on this device, survives the camp drawing its tab again, a tab switch and a reload; a folded section stays in the
   page; a heading with nothing under it has no arrow; a camp locked by foes still folds; the E key leaves folded descriptions alone */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;
 let ts=1e6;const frames=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 const fresh=(all)=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;for(const i of [0,1,2,3,4,5,6])SAVE.wf[i]=1;SAVE.wl=[0,6];const shk=Object.keys(SH);SAVE.shs={};
  (all?shk:shk.slice(0,2)).forEach((k,i)=>{SAVE.shs[k]=i?1:2});SAVE.she=shk[0];SAVE.perks=Object.keys(PK).slice(0,all?99:3);SAVE.relics=Object.keys(RL).slice(0,all?99:3);
  for(const k of Object.keys(AR).slice(0,all?99:2))SAVE.ar[k]=1;save();startPlay();cut=null;setupStage(5);cut=null;enemies=[];clearStage();if(typeof CFO!=='undefined')CFO=null};
 const secs=tab=>[...$('tab-'+tab).querySelectorAll('h3')].filter(h=>!h.closest('.sng'));
 /* a tab measured as soon as it is drawn (the next drawing may put new headings in place of these) */
 const snap=tab=>secs(tab).map(h=>({k:cfKey(h),n:h.querySelectorAll('.cfb').length,hid:!!h.closest('[hidden]:not([role=tabpanel])'),sh:shown(h)}));
 const shown=h=>{const b=typeof cfBody==='function'?cfBody(h):[];return b.length?getComputedStyle(b[0]).display!=='none':null};
 const head=k=>[...document.querySelectorAll('#menu h3')].find(h=>typeof cfKey==='function'&&cfKey(h)===k);
 const arrow=k=>{const h=head(k);return h&&h.querySelector('.cfb')};
 const visible=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement)if(getComputedStyle(e).display==='none')return false;return true};
 rec('the fold code is in the game',typeof cfPass==='function'&&typeof CFT==='object',{});
 /* 1. every heading of every tab is known, has one arrow after two drawings, and the first section of each tab shows */
 fresh();const tabs=[];
 BOFF={ids:['might','trail','vigor'],done:0};pending=true;openMenu('next');render();tabs.push(['next',snap('next')]);
 for(const t of ['inv','skills','race','run','save','sound']){openMenu(t);render();tabs.push([t,snap(t)])}
 CUR.forge=1;cleared=true;openMenu('forge');render();tabs.push(['forge',snap('forge')]);
 CUR.shop=[{k:'boon',id:'might',cost:1,sold:0},{k:'armor',id:Object.keys(AR)[2],cost:1,sold:0}];CUR.goal='rest';mtab='shop';openMenu('shop');render();tabs.push(['shop',snap('shop')]);
 openMenu('admin');render();tabs.push(['admin',snap('admin')]);ADM=true;render();render();tabs.push(['admin unlocked',snap('admin')]);ADM=false;render();
 const unknown=[],arrows=[],starts=[],OPEN=['forge:Armor','forge:Make a weapon'];   /* these show although they are not their tab's first section */
 for(const [t,L] of tabs){let first=true;for(const h of L){const k=h.k,fixed=k==='bnh'||k==='rth'||!!TMF1[k];   /* a part of the book that is one section only has nothing to fold: its name stands on top of the page */
   if(!fixed&&!CFT[k])unknown.push(k);if(h.n!==(fixed?0:1))arrows.push([k,h.n]);
   if(h.hid)continue;   /* a box the game keeps hidden (the online save; the lock once unlocked) */
   const want=fixed||first||OPEN.includes(k);if(h.sh!==want)starts.push([t,k,h.sh]);first=false}}
 out.data.tabs=tabs.map(([t,L])=>t+': '+L.map(h=>h.k).join(', '));
 rec('every section heading of every tab is in CFT (or is the boon offer or the way ahead)',!unknown.length,unknown);
 rec('one arrow per heading after the camp drew it twice; none on the boon offer and the way ahead',!arrows.length,arrows);
 rec('each tab opens with its first section showing and the others folded (the forge shows all three); the boon offer and the way ahead show',!starts.length,starts);
 /* 1b. the forge: Enhance a weapon on top and showing, with a button in view for each weapon carried; The forge under it, showing too */
 {const L=tabs.find(t=>t[0]==='forge')[1];
  rec('the forge tab: Enhance a weapon first, then Armor, then Make a weapon, all three showing',L.length===3&&L[0].k==='forge:Enhance a weapon'&&L[1].k==='forge:Armor'&&L[2].k==='forge:Make a weapon'&&L.every(h=>h.sh===true),L.map(h=>h.k+' '+h.sh));
  CUR.forge=1;cleared=true;gs.fu=0;openMenu('forge');render();const eb=[...$('fgel').querySelectorAll('[data-enh]')];
  rec('every weapon carried has its Enhance button in view, and it can be pressed',eb.length===carried().length&&eb.length>0&&eb.every(visible)&&eb.every(b=>!b.disabled),{n:eb.length,c:carried(),vis:eb.map(visible),dis:eb.map(b=>b.disabled)});
  sgSet('cfold','d');CFO=null;render();
  rec('an old letter d in the preference (Enhance opened by hand while it started folded) does not fold it now',shown(head('forge:Enhance a weapon'))===true,{cf:sgGet('cfold','')});
  arrow('forge:Enhance a weapon').click();const f1=shown(head('forge:Enhance a weapon')),c1=sgGet('cfold','');CFO=null;render();const f2=shown(head('forge:Enhance a weapon'));
  rec('folded by hand it is kept under its own letter I (the old d is dropped) and stays folded after a reload',f1===false&&c1==='I'&&f2===false,{f1,c1,f2});
  arrow('forge:Enhance a weapon').click();rec('opened again, the preference is empty',shown(head('forge:Enhance a weapon'))===true&&sgGet('cfold','x')==='',{cf:sgGet('cfold','x')});
  if(hdOn()){SAVE.wf[2]=0;render();let c=$('fgl').querySelector('[data-forge="2"]');while(c&&!(c.querySelector&&c.querySelector('details.hdd')))c=c.parentElement;
   const hs=c&&c.querySelector('.hds'),hf=c&&c.querySelector('.hdf');
   rec('a forge card shows the weapon\'s short line with Details, keeps the full text, and names the cost only above the name',!!hs&&!!hf&&!/To make it you need/.test(hs.textContent)&&hf.textContent.includes((e=>{e.innerHTML=WP[2].info;return e.textContent})(document.createElement('div')).slice(0,40))&&/Needs /.test(c.textContent),{hs:hs&&hs.textContent,c:c&&c.textContent.slice(0,160)});
   SAVE.wf[2]=1;render()}}
 /* 2. the arrow's words come from CSS: the heading's own text is as it was */
 openMenu('inv');const wh=head('inv:Weapons');
 rec('the heading text has no words of the arrow, and the arrow says Show more while folded',!/Show/.test(wh.textContent)&&/^Weapons/.test(wh.textContent)&&getComputedStyle(arrow('inv:Weapons'),'::after').content.includes('Show more')&&arrow('inv:Weapons').getAttribute('aria-expanded')==='false',{t:wh.textContent,c:getComputedStyle(arrow('inv:Weapons'),'::after').content});
 /* 3. keys 1 to 3 act on cards one can see */
 openMenu('next');const b0=bo('might');press('1');frames(2);rel('1');
 rec('key 1 takes the first boon of the offer, on cards that show',bo('might')===b0+1&&BOFF.done==='might'&&visible($('bnl').querySelector('[data-boon="might"]')),{b0,b:bo('might'),done:BOFF.done});
 pending=false;BOFF=null;
 /* 4. a click opens and folds; the arrow keeps the focus */
 openMenu('inv');let a=arrow('inv:Weapons');a.focus();a.click();
 rec('a click on Show more opens the section, and the arrow keeps the keyboard focus',shown(head('inv:Weapons'))===true&&arrow('inv:Weapons').getAttribute('aria-expanded')==='true'&&document.activeElement===arrow('inv:Weapons'),{f:document.activeElement&&document.activeElement.className});
 /* 5. it stays open when the camp draws the tab again after a card's button, and after a tab switch */
 const use=$('invl').querySelector('[data-w="6"]');use.click();
 rec('a card button draws the tab again: the section stays open',P.w===6&&shown(head('inv:Weapons'))===true,{w:P.w});
 openMenu('skills');openMenu('inv');rec('after a tab switch it is still open',shown(head('inv:Weapons'))===true,{});
 /* 6. kept on this device, across a reload */
 const st=JSON.parse(localStorage.getItem('cc_set1')||'{}');
 rec('kept in one device preference, cfold, with the Weapons letter',sgGet('cfold','')==='f'&&st.prefs&&st.prefs.cfold==='f',{cf:sgGet('cfold',''),st:st.prefs});
 CFO=null;render();rec('after a reload (state read again from the preference) it is still open',shown(head('inv:Weapons'))===true&&shown(head('inv:Relics'))===false,{});
 arrow('inv:Weapons').click();rec('a second click folds it again, and the preference is empty once all is as it started',shown(head('inv:Weapons'))===false&&sgGet('cfold','x')==='',{cf:sgGet('cfold','x')});
 /* 7. a folded section stays in the page: its text is there and its buttons work */
 const rk=Object.keys(RL)[0],rb=$('invl').querySelector('[data-r="'+rk+'"]');
 rec('a folded section stays in the page: its text is there',shown(head('inv:Relics'))===false&&$('invl').textContent.includes(RL[rk].n)&&!!rb,{});
 rb.click();rec('a button in a folded section still works',P.eq.includes(rk),{eq:P.eq});
 /* 8. the E key opens the descriptions one can see and leaves folded ones alone */
 if(hdOn()){arrow('inv:Weapons').click();press('e');frames(1);rel('e');
  const op=d=>d.open,wd=[...head('inv:Weapons').nextElementSibling.parentNode.querySelectorAll('details.hdd')];
  const vis=wd.filter(d=>!d.closest('.cfz')),hid=wd.filter(d=>d.closest('.cfz'));
  rec('E opens every description one can see and leaves those of folded sections closed',vis.length>0&&vis.every(op)&&hid.length>0&&!hid.some(op),{vis:vis.length,hid:hid.length,vo:vis.filter(op).length,ho:hid.filter(op).length});
  press('e');frames(1);rel('e');arrow('inv:Weapons').click()}
 /* 8b. a message line in a folded section shows its message: Save now (in Your run, open) answers in Save code's line (folded) */
 openMenu('save');$('tab-save').querySelector('[data-sv="now"]').click();const svm=$('sv-msg');
 rec('Save now: its message shows although Save code is folded',shown(head('save:Save code'))===false&&svm.textContent.trim().length>0&&visible(svm),{t:svm.textContent,cls:svm.className});
 /* 8c. typing in the sound search keeps the Sound list's arrow, and it still folds */
 openMenu('sound');arrow('sn-lh').click();const q=$('sn-q');q.value='sword';q.dispatchEvent(new Event('input',{bubbles:true}));
 const sa=arrow('sn-lh');rec('after typing in the sound search the Sound list still has its arrow, open',!!sa&&shown(head('sn-lh'))===true,{});
 sa.click();rec('and it still folds',shown(head('sn-lh'))===false,{});q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));
 /* 9. a heading with nothing under it has no arrow */
 fresh(true);openMenu('inv');const av=head('avh');
 rec('with everything found, "Still to find" has nothing under it and no arrow',/found everything/.test(av.textContent)&&!av.querySelector('.cfb'),{t:av.textContent});
 /* 10. a camp locked by foes (the island not cleared) still folds and opens */
 fresh();setupStage(6);cut=null;openMenu('inv');const lockOK=!campFull();a=arrow('inv:Shields');
 const dis=[...$('tab-inv').querySelectorAll('button:not(.cfb)')].every(b=>b.disabled);a.click();
 rec('with foes left the inventory buttons are locked, but an arrow still opens its section',lockOK&&dis&&!a.disabled&&shown(head('inv:Shields'))===true,{lockOK,dis,a:a.disabled});
 closeMenu();frames(30);
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

/* the game as it ships today (no online store set): the feature is invisible and changes nothing */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;localStorage.clear();loadSlot(1);
 rec('no store address: online saves are off',WSURL===''&&!wsOn());
 SLOTS.s[1]={n:'Left Over',t:1,ol:1};
 rec('a left-over online mark counts for nothing',!wsLinked(1));
 rec('rename and password work as before',renameSlot(1,'','Plain Name')&&slotName(1)==='Plain Name'&&setPw(1,'','abc')&&pwOk(1,'abc')&&setPw(1,'abc','')&&!slotLocked(1));
 SAVE.best=4;save();
 TS.view='saves';TS.act='';renderTitle();const h=$('title').innerHTML;
 rec('Saves: no online button, tag or sentence',!/online/i.test(h),{});
 titleAct({sd:'1'});renderTitle();rec('the delete form is the old one',$('title').innerHTML.includes('Delete this save for good?'));titleAct({sgo:'0'});TS.view='menu';
 openMenu();mtab='save';render();
 rec('camp, Save tab: the online section is hidden',$('ws-box').hidden===true);
 $('sl-new').value='pw1';menuAct({sv:'pwset'},'');rec('Set password there works as before',slotLocked(1)&&pwOk(1,'pw1'));
 $('sl-old').value='pw1';menuAct({sv:'pwoff'},'');rec('Remove password too',!slotLocked(1));
 menuAct({ws:'put'},'');rec('a stray click on a hidden online button does nothing',!slotLocked(1)&&WS.ui===0);
 closeMenu();
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

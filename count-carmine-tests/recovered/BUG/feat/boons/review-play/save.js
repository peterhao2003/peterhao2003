(function(){
/* runs saved with odd boon counts (old saves with 4 copies, or damaged ones), continued through the game's own JSON, then played */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=(w)=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1};SAVE.wl=[w||0];SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;keys()};
 const BAD={might:4,vigor:7,haste:-1,split:'3',hop:2.5,lust:null,dcan:3,bogus:2,quick:4};
 const WANT={might:3,vigor:3,split:3,hop:2,dcan:3,quick:3};
 /* rewrites the saved run in localStorage, then loads and continues it as the title menu does */
 const reload=(edit)=>{const j=JSON.parse(localStorage.getItem(rKey(1)));edit(j.run);localStorage.setItem(rKey(1),JSON.stringify(j));readRun(1);if(!RUN)return 'no run';mode='title';resumeRun();cut=null;keys();return mode};
 const fin=v=>typeof v!=='number'||Number.isFinite(v);
 const scan=()=>{const b=[];for(const k of ['hp','mh','st','ms','x','y','mul','spd','red','cdm','aspd','maxj'])if(!fin(P[k]))b.push('P.'+k+'='+P[k]);enemies.forEach(o=>{for(const k of ['hp','x','y'])if(!fin(o[k]))b.push(o.t+'.'+k)});knives.forEach(k=>{if(!fin(k.d))b.push('knife.d')});pw.forEach(w=>{if(!fin(w.d))b.push('wave.d')});return b};
 /* a short fight with a simple bot, drawing now and then */
 const fight=(sec)=>{let t=0,bad=[];while(t<sec&&mode==='play'){const f=Math.round(t*120);const fs=foes();rel('a');rel('d');
   if(fs.length){const o=fs[0],dx=o.x-P.x;if(Math.abs(dx)>60)press(dx>0?'d':'a');else P.f=dx>0?1:-1}
   if(f%30===0)press('e');if(f%30===2)rel('e');if(f%120===50)press('r');if(f%120===52)rel('r');if(f%120===80)press('c');if(f%120===82)rel('c');if(f%240===100)press('w');if(f%240===103)rel('w');if(f%240===120)press('q');if(f%240===122)rel('q');
   if(P.hp<P.mh*.4)P.hp=P.mh;
   try{step(DT)}catch(e){bad.push('step: '+e.message);break}t+=DT;if(f%12===0){bad=bad.concat(scan());try{draw()}catch(e){bad.push('draw: '+e.message)}}if(bad.length>10)break}
  keys();return bad};
 const menus=()=>{const r=[];for(const tab of ['next','inv','run','shop']){try{openMenu(tab);render();r.push(tab+':'+($('menu').textContent.length))}catch(e){r.push(tab+' threw '+e.message)}closeMenu()}return r};
 const boState=()=>JSON.stringify(P.bo);
 const okBo=()=>Object.keys(WANT).every(k=>P.bo[k]===WANT[k])&&Object.keys(P.bo).every(k=>BOONS[k]&&P.bo[k]>=1&&P.bo[k]<=3);

 /* ===== 1. saved on arrival at an island (mid fight), with odd boon counts and health above the new max ===== */
 for(const w of [0,3,4]){
  fresh(w);setupStage(5,routeOpts(5)[0]);cut=null;arrived();
  const m=reload(r=>{r.p.bo=Object.assign({},BAD);r.p.hp=9999});
  const b=fight(10),mn=menus();
  out.data['arrive w'+w]={mode:m,bo:boState(),hp:P.hp,mh:P.mh,menus:mn};
  rec('arrived, weapon '+w+': odd counts clamp (4/7 to 3, 2.5 to 2, -1/null dropped, unknown dropped), health within max, 10 s of fighting without NaN',okBo()&&P.hp<=P.mh&&!b.length&&mn.every(x=>!/threw/.test(x)),{bo:boState(),hp:P.hp,mh:P.mh,b,mn})}

 /* ===== 2. saved on a cleared island with its boon offer open ===== */
 const cleared=(ids,done,bo)=>{fresh(0);setupStage(3,routeOpts(3)[0]);cut=null;arrived();enemies=[];clearStage();BOFF={ids,done};P.bo=Object.assign({},bo);saveRun();
  const m=reload(r=>{r.p.bo=Object.assign({},bo,{might:4})});return m};
 let m=cleared(['might','vigor','haste'],'',{vigor:3});
 const o1=BOFF&&BOFF.ids.join();
 /* walk to the exit, take a boon from the offer with the menu, pick a route and travel on */
 P.x=WW-70;for(let i=0;i<240&&!menuOpen;i++){press('d');step(DT)}keys();const opened=menuOpen;render();const html=$('bnl').innerHTML;
 menuAct({boon:'haste'},'');const took=bo('haste');menuAct({route:'0'},'');let n=0;while((cut||wv===4)&&n<6000){step(DT);n++}
 out.data.offer={o1,opened,took,wv,bo:boState()};
 rec('a saved offer of might (now x4), vigor (x3) and haste keeps only haste; it can be taken and the run goes on to the next island',o1==='haste'&&opened&&took===1&&wv===5&&P.bo.might===3,{o1,opened,took,wv,bo:boState()});
 rec('the offer card shows the copies held and the next copy',/you hold x0 of 3/.test(html)||/x0 of 3/.test(html),html.slice(0,400));
 const b2=fight(8);rec('the next island plays 8 s without NaN',!b2.length,b2);

 m=cleared(['might','vigor'],'',{vigor:3});
 const o2=BOFF;P.x=WW-70;for(let i=0;i<240&&!menuOpen;i++){press('d');step(DT)}keys();const op2=menuOpen;menuAct({route:'0'},'');n=0;while((cut||wv===4)&&n<6000){step(DT);n++}
 rec('a saved offer of only full boons is dropped and the route can still be picked',o2===null&&op2&&wv===5,{o2,op2,wv});

 m=cleared(['might','vigor','haste'],'might',{vigor:3});
 const o3=BOFF&&JSON.stringify(BOFF);P.x=WW-70;for(let i=0;i<240&&!menuOpen;i++){press('d');step(DT)}keys();menuAct({route:'0'},'');n=0;while((cut||wv===4)&&n<6000){step(DT);n++}
 rec('a saved offer where might (now x4) was already taken keeps it as taken; the route can be picked',/"done":"might"/.test(o3||'')&&wv===5&&P.bo.might===3,{o3,wv,bo:boState()});

 /* ===== 3. a rest stop whose saved shop sells a boon that is now full ===== */
 fresh(0);const rs={s:6,kind:'rest',goal:'rest',th:'meadow',name:'Sunlit Meadow',haz:''};setupStage(6,rs);cut=null;
 CUR.shop=(CUR.shop||[]).slice(0,3);CUR.shop.unshift({k:'boon',id:'might',cost:5,sold:0});CUR.shop=CUR.shop.slice(0,4);arrived();
 m=reload(r=>{r.p.bo={might:4,haste:2};r.p.sp=50;r.cur.shop[0]={k:'boon',id:'might',cost:5,sold:0}});
 const shopOk=CUR.shop&&CUR.shop[0]&&CUR.shop[0].id==='might';
 pending=false;openMenu('shop');render();const sh=$('menu').innerHTML;const sp0=P.sp;menuAct({buy:'0'},'');const sp1=P.sp,mt=bo('might');closeMenu();
 const btn=(sh.match(/data-buy="0"[^>]*>[^<]*/)||[''])[0];
 out.data.shop={mode:m,shopOk,btn,sp0,sp1,mt};
 rec('rest stop: the saved shop boon (might, now x4) shows "At top level", is disabled, and a click costs nothing',shopOk&&/disabled/.test(btn)&&/At top level/.test(btn)&&sp0===sp1&&mt===3,{shopOk,btn,sp0,sp1,mt});
 const b3=fight(5);rec('the rest stop plays 5 s',!b3.length,b3);

 /* ===== 4. a won run continued into endless mode ===== */
 fresh(0);P.bo={might:3};runOver(true);
 m=reload(r=>{r.p.bo=Object.assign({},BAD)});
 const b4=fight(12);
 out.data.endless={mode:m,wv,bo:boState()};
 rec('endless: the old counts clamp and 12 s of endless play run without NaN',okBo()&&!b4.length&&wv>NS,{wv,bo:boState(),b4});

 rec('no page errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('test threw',false,String(e&&e.stack||e))}
finally{finish()}
})();

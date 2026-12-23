/* cards: the short line, the Details control, the key, and Full detail as before */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;
 const fresh=(pre)=>{const st=localStorage.getItem('cc_set1');localStorage.clear();if(st)localStorage.setItem('cc_set1',st);readSave(1);cleanSave();readRun(1);if(pre)pre();cleanSave();save();startPlay();cut=null};
 const camp=(pre,foes)=>{fresh(pre);setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=foes?[mk('zombie',P.x+300,G,{tm:99})]:[];if(!foes)clearStage();for(const k in HDO)delete HDO[k]};
 const rich=()=>{SAVE.wf={1:1,3:1,6:1};SAVE.wl=[0,3];SAVE.shs.thr=2;SAVE.shs.std=1;SAVE.she='thr';SAVE.perks=['vamp','lucky','fast'];SAVE.relics=['iron','sheath','phantom'];SAVE.ar.helm=1;SAVE.ar.chest=1;SAVE.aw=['helm']};
 const cardOf=(root,name)=>[...$(root).querySelectorAll('.card')].find(c=>c.querySelector('b').textContent===name);
 const det=c=>c&&c.querySelector('details.hdd');
 /* a text as the page gives it back (html), or its letters only */
 const html=(h,tx)=>{const e=document.createElement('div');e.innerHTML=h;return tx?e.textContent:e.innerHTML};
 /* Full detail first: the page as it always was */
 sgSet('hud','full');camp(rich);openMenu('inv');
 const fullHTML=$('invl').innerHTML+$('avl').innerHTML;
 rec('full detail: no Details control anywhere, the full text in its <small>',!$('menu').querySelector('details.hdd')&&fullHTML.includes(html('<small>'+uiCw(WP[0].info)+'</small>'))&&fullHTML.includes(html('<small>'+uiCw(SH.thr.d+' '+shInfo('thr',2))+'</small>')),{});
 mtab='race';render();const raceFull=$('rcl').innerHTML;rec('full detail: race cards as before',raceFull.includes(html('<small>'+uiCw(RC.human.d)+'</small>'))&&raceFull.includes(html(uiCw(RC.vampire.d+'<br><b>To unlock it, beat Count Carmine.</b>'))),{});
 closeMenu();
 /* Simple */
 sgSet('hud','simple');camp(rich);openMenu('inv');
 let c=cardOf('invl','Sword'),d=det(c);
 rec('simple: the sword card shows two short lines and a Details control',!!d&&!d.open&&d.querySelector('.hds').textContent==='An all-round blade. It gets better with a shield.G Whirl Slash · hold G Whirlwind'&&d.querySelector('.hdb').textContent.includes('Details'),{h:c&&c.innerHTML.slice(0,500)});
 rec('the full text is still in the card, closed',d.querySelector('.hdf').innerHTML===html(uiCw(WP[0].info))&&d.querySelector('.hdf').textContent===html(WP[0].info,1),{});
 rec('the buttons of the card are still there',[...c.querySelectorAll('button')].map(b=>b.textContent).join()==='In hand,Unequip',{});
 d.querySelector('summary').click();
 rec('a click opens the full text in place and is remembered',d.open===true&&HDO['w:0']===1,{open:d.open,HDO});
 render();d=det(cardOf('invl','Sword'));rec('it stays open when the camp draws again',d.open===true&&!det(cardOf('invl','Spear')).open,{});
 d.querySelector('.hdb').click();rec('a click on the control closes it again',d.open===false&&!HDO['w:0'],{open:d.open});
 /* the key. The camp folds its sections (cfPass) and E works on the descriptions shown, so every section of the tab is opened first */
 if(typeof cfPass==='function')for(const b of [...$('tab-inv').querySelectorAll('.cfb[aria-expanded="false"]')])b.click();
 const all=()=>[...$('tab-inv').querySelectorAll('details.hdd')];
 D.e=1;hdKey();rec('the E action opens every description of the tab',all().length>8&&all().every(x=>x.open)&&D.e===0,{n:all().length});
 render();rec('all still open after a redraw',all().every(x=>x.open),{});
 D.e=1;hdKey();rec('E again closes them all',all().every(x=>!x.open)&&Object.keys(HDO).length===0,{HDO});
 det(cardOf('invl','Sword')).querySelector('summary').click();D.e=1;hdKey();rec('with some open, E opens the rest',all().every(x=>x.open),{});D.e=1;hdKey();
 closeMenu();D.e=1;hdKey();rec('the key does nothing when the camp is closed (E stays the attack)',D.e===1,{});D.e=0;openMenu('inv');
 /* the frame loop reads the key */
 window.requestAnimationFrame=()=>0;press('e');frame(1e6);frame(1e6+16);rel('e');rec('pressing the key in the real loop opens them',all().every(x=>x.open),{});press('e');frame(1e6+32);rel('e');
 /* items */
 rec('an item with a short full text has no control',!det(cardOf('invl','Super Fast'))&&cardOf('invl','Super Fast').querySelector('small').textContent===PK.fast.d&&!det(cardOf('invl','Phantom Cloak')),{});
 rec('shield, armor, perk and relic cards have their short line',det(cardOf('invl','Throwing Shield')).querySelector('.hds').textContent==='X throws it: 20 damage, bounces 2 times, ready after 3 s.'&&/^Saves you from one deadly blow/.test(det(cardOf('invl','Warded Helm')).querySelector('.hds').textContent)&&/^You heal 18%/.test(det(cardOf('invl','Vampiric')).querySelector('.hds').textContent)&&/^\+40 max health/.test(det(cardOf('invl','Iron Heart')).querySelector('.hds').textContent),{});
 rec('a weapon not made yet says what it needs, in the short view too',det(cardOf('invl','Axe')).querySelector('.hds').textContent.endsWith('To make it you need 15 iron and 5 wood.')&&!det(cardOf('invl','Carmine\'s Rapier')).querySelector('.hds').textContent.includes('To make it'),{});
 rec('Still to find: cards have short lines too',!!det(cardOf('avl','Tower Shield'))===false&&!!det(cardOf('avl','Berserker'))&&!!det(cardOf('avl','Quake Boots')),{});
 mtab='race';render();
 rec('race cards: short line, and the lock stays visible',det(cardOf('rcl','Wolfkin')).querySelector('.hds').textContent==='15% faster, stronger when hurt, but 15% less health.To unlock it, reach endless island 5.'&&!det(cardOf('rcl','Human'))&&$('rcl').innerHTML.includes(html(uiCw(RC.vampire.d))),{});
 mtab='skills';render();const sk=$('sl').querySelectorAll('details.hdd');rec('Skills: only Projectile Mastery is shortened',sk.length===1&&sk[0].querySelector('.hds').textContent===HDS.sk.kni&&$('sl').textContent.includes(SK[5].d),{n:sk.length});
 closeMenu();
 /* the island is not cleared: buttons are locked, Details still work */
 camp(rich,1);openMenu('inv');c=cardOf('invl','Sword');d=det(c);d.querySelector('summary').click();
 rec('with foes left the card buttons are locked but Details opens',campFull()===false&&[...c.querySelectorAll('button')].every(b=>b.disabled)&&d.open,{});closeMenu();
 /* boon offers and route cards */
 camp();P.bo={might:1,trail:0};BOFF={ids:['might','trail','vigor'],done:0};pending=true;openMenu('next');
 const o1=det(cardOf('bnl','Whetstone')),o2=det(cardOf('bnl','Razor Dash')),o3=det(cardOf('bnl','Hearty Meal'));
 rec('boon offers: what the next copy adds, or the short line',!!o1&&o1.querySelector('.hds').textContent==='Now you get: +22.5% in all.'&&o2.querySelector('.hds').textContent==='Dash through enemies to cut them for 9 damage.'&&o3.querySelector('.hds').textContent===BOONS.vigor.d,{a:o1&&o1.textContent});
 rec('the offer keeps the full text and its Take button',$('bnl').innerHTML.includes(html(uiCw(bdesc('might'))))&&/Take 1/.test(cardOf('bnl','Whetstone').textContent),{});
 const rc=[...$('rtl').querySelectorAll('.card')];rec('route cards: a short line where the full one is long, the full text kept',rc.length>0&&rc.every((x,i)=>{const dd=routeOpts(wv)[i],f=isleDesc(dd);return x.textContent.includes(html(f,1))&&(det(x)?det(x).querySelector('.hds').textContent===hdIsleTx(dd):true)}),{h:rc[0]&&rc[0].innerHTML.slice(0,400)});
 rec('the boon list below has short lines',!!det(cardOf('bll','Momentum'))&&det(cardOf('bll','Momentum')).querySelector('.hds').textContent===HDS.bn.combo,{});
 pending=false;BOFF=null;closeMenu();
 /* an island description */
 const dd={s:7,kind:'elite',goal:'totems',name:'X',haz:'lightning',forge:true,chest:true};
 rec('island line: goal and tags',hdIsleTx(dd)==='Break the totems, then beat all enemies. Bigger reward. Forge. Watch out: lightning.'&&hdIsleTx({kind:'boss'})===''&&hdIsleTx({kind:'rest'})==='No fight: full heal, a merchant and a forge.',{t:hdIsleTx(dd)});
 /* the shop */
 camp();CUR.shop=[{k:'boon',id:'yank',cost:1,sold:0},{k:'armor',id:'boots',cost:1,sold:0},{k:'gear',id:'sh:lng',cost:1,sold:0},{k:'gear',id:'second',cost:1,sold:0}];CUR.goal='rest';mtab='shop';openMenu('shop');
 rec('the merchant\'s cards are shortened too, full text kept',$('shl').querySelectorAll('details.hdd').length>=3&&$('shl').innerHTML.includes(html(uiCw(bdesc('yank'))))&&$('shl').textContent.includes('With this blueprint you can make them at any forge from 7 iron.'),{n:$('shl').querySelectorAll('details.hdd').length});closeMenu();
 /* the player's own keys */
 camp(rich);sgBind('g',0,'k');sgBind('q',0,'mouse2');openMenu('inv');
 const t1=det(cardOf('invl','Sword')).querySelector('.hds').textContent,t2=det(cardOf('invl','Daggers')).querySelector('.hds').textContent;
 rec('short lines show the player\'s keys',t1.includes('K Whirl Slash')&&t1.includes('hold K Whirlwind')&&!/\bG\b/.test(t1)&&t2.includes('Right click throws a dagger'),{t1,t2});
 sgBind('e',0,'u');render();rec('the tooltip of the control names the player\'s key',det(cardOf('invl','Sword')).querySelector('.hdb').title.startsWith('U opens'),{});
 sgReset();closeMenu();
 /* every key in a short line is the player's: five actions on unusual keys, then no short line may still name the old letter as a key */
 camp(()=>{rich();SAVE.shs.thr=2;SAVE.she='thr'});sgBind('e',0,'u');sgBind('r',0,'y');sgBind('q',0,'p');sgBind('x',0,'l');sgBind('g',0,'k');openMenu('inv');
 {const bad=[];[...$('tab-inv').querySelectorAll('.hds')].forEach(x=>{const t=x.textContent;if(/\b(?:[Tt]ap|[Hh]old|[Pp]ress) [ERQXG]\b|\([ERQXG]\)|\b[ERQX] (?:throws|fires|shoots|goes)|(?:^|[.\n])[ERQXG] [A-Z]/.test(t))bad.push(t)});const allTx=[...$('tab-inv').querySelectorAll('.hds')].map(x=>x.textContent).join(' ');
  rec('with E, R, Q, X and G all on other keys no short line of the Inventory names an old key',bad.length===0&&allTx.includes('Hold U for a strong shot')&&allTx.includes('Y goes through')&&allTx.includes('P throws')&&allTx.includes('L throws it')&&allTx.includes('hold K Whirlwind'),{bad,allTx:allTx.slice(0,900)})}
 sgReset();closeMenu();
 /* a click of the mouse in the camp is not the attack key: with mouse aim on, a click on a card's control opens that one only */
 camp(rich);sgSet('ctl','mouse');openMenu('inv');{const d1=det(cardOf('invl','Sword'));const ev=t=>new MouseEvent(t,{bubbles:true,cancelable:true,button:0});const sm=d1.querySelector('summary');sm.dispatchEvent(ev('mousedown'));sm.dispatchEvent(ev('mouseup'));sm.click();hdKey();
  const op=[...$('tab-inv').querySelectorAll('details.hdd')].filter(x=>x.open).length;rec('mouse aim: a click on one Details opens one description, not all',op===1,{op,ctl:sgGet('ctl')})}
 sgSet('ctl','keys');sgReset();closeMenu();
 /* switching the setting while the camp is open draws the cards again */
 camp(rich);openMenu('inv');SGROWS.find(r=>r.label==='Screen').set('full');rec('switching to Full detail redraws the open camp',!$('invl').querySelector('details.hdd'),{});SGROWS.find(r=>r.label==='Screen').set('simple');rec('and back',!!$('invl').querySelector('details.hdd'),{});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

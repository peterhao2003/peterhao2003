(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;/* hud builder: the game now has rows of its own in the Game section; this test checks the mechanism on an empty list */SGROWS.length=0;
const fresh=d=>{readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const kd=(k,o)=>{const e=new KeyboardEvent('keydown',Object.assign({key:k,bubbles:true,cancelable:true},o||{}));document.body.dispatchEvent(e);return e};
const ku=k=>document.body.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true}));
const md=(el,b,o)=>{const e=new MouseEvent('mousedown',Object.assign({button:b,bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const mu=(el,b,o)=>{const e=new MouseEvent('mouseup',Object.assign({button:b,bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const pd=(el,b,o)=>{const e=new PointerEvent('pointerdown',Object.assign({button:b||0,pointerType:'mouse',bubbles:true,cancelable:true},o||{}));el.dispatchEvent(e);return e};
const slot=(a,i)=>document.querySelector('[data-sgk="'+a+':'+i+'"]');
const bindUI=(a,i,k)=>{slot(a,i).click();return typeof k==='number'?md(document.body,k):kd(k)};

try{
 localStorage.clear();sgLoad();sgApply();
 stage(5,'clear');
 /* defaults at the listener layer */
 const chk=(key,act)=>{keys();kd(key);const ok=K[act]===1;ku(key);return ok&&!K[act]};
 rec('default keys reach their actions',chk('e','e')&&chk('E','e')&&chk('ArrowLeft','a')&&chk('ArrowRight','d')&&chk('ArrowUp','w')&&chk(' ','w')&&chk('ArrowDown','s')&&chk('Shift','c')&&chk('Escape','tab')&&chk('Tab','tab')&&chk('Enter','enter')&&chk('1','1')&&chk('3','3')&&chk('v','v'),{});
 rec('nothing stored before a change',localStorage.getItem('cc_set1')===null,{});
 rec('default labels',sgKey('e')==='E'&&sgKey('w')==='W'&&sgKey('w',' ')==='Space'&&sgKey('tab')==='Tab'&&sgH('q')===' (Q)'&&sgSkip()==='Enter skips',{e:sgKey('e'),h:sgH('q')});
 const T0='Press E to open (Tab), hold G, tap F, Tap Space';rec('default texts are untouched',sgTx(T0)===T0,{});
 keys();
 /* the tab */
 openMenu('sound');
 rec('tab is called Settings and holds sound + controls',$('tb-sound').textContent==='Settings'&&!$('tab-sound').hidden&&!!$('sn-on')&&!!$('sn-v')&&$('sn-l').children.length>3&&document.querySelectorAll('#sg-keys .r').length===Object.keys(SGA).length-(SGA.h&&!oqLive()?1:0),{n:document.querySelectorAll('#sg-keys .r').length,t:$('tb-sound').textContent});
 rec('Game section hidden while SGROWS is empty',$('sg-game').hidden===true,{});
 const on0=SN.on;$('sn-on').click();rec('Sound on/off button still works',SN.on===!on0,{});$('sn-on').click();
 /* bind a key */
 slot('e',1).click();rec('click on a slot waits for a key',SG.cap&&SG.cap.a==='e'&&SG.cap.i===1&&/Press a key/.test(slot('e',1).textContent),{});
 kd('j');rec('J bound to attack (second key)',SG.b.e[0]==='e'&&SG.b.e[1]==='j'&&!SG.cap&&alias.j==='e',{b:SG.b.e});
 rec('stored in cc_set1',JSON.parse(localStorage.getItem('cc_set1')).keys.e[1]==='j',{});
 rec('camp stayed open',menuOpen&&mtab==='sound',{});
 /* Esc cancels and does not close the camp */
 slot('r',0).click();keys();const ee=kd('Escape');rec('Esc cancels the capture, camp stays, nothing bound',!SG.cap&&SG.b.r[0]==='r'&&menuOpen&&!(D.tab>0)&&ee.defaultPrevented,{cap:SG.cap,D:D.tab});
 /* capture hears Tab and O without their effect */
 const s0=SN.on;bindUI('g',1,'o');rec('O captured for skill, taken from Sound, no sound toggle',SG.b.g[1]==='o'&&SG.b.o[0]===''&&SN.on===s0&&/taken from/.test(SG.msg),{m:SG.msg,b:SG.b});
 /* steal */
 bindUI('f',1,'r');rec('R taken from heavy attack and said so',SG.b.f[1]==='r'&&!SG.b.r.includes('r')&&/taken from "Heavy attack"/.test($('sg-msg').textContent)&&/no key now/.test(SG.msg),{m:SG.msg});
 /* needed actions */
 bindUI('q',1,'Enter');rec('the only key of Confirm cannot be taken',SG.b.enter[0]==='enter'&&SG.b.q[1]===''&&/game needs one/.test(SG.msg),{m:SG.msg,b:SG.b.q});
 rec('a needed action keeps one key',sgClear('enter',0)===false&&SG.b.enter[0]==='enter',{});
 bindUI('q',1,'a');rec('one of two move keys may be taken',SG.b.q[1]==='a'&&SG.b.a.join()===',arrowleft',{b:SG.b.a});
 rec('then the last move key is refused',sgClear('a',1)===false&&(bindUI('x',1,'ArrowLeft'),SG.b.a[1]==='arrowleft'&&SG.b.x[1]===''),{b:SG.b});
 bindUI('x',1,'Control');rec('Ctrl cannot be bound, capture goes on',SG.b.x[1]===''&&!!SG.cap&&/cannot be used/.test(SG.msg),{m:SG.msg});kd('Escape');
 /* clear */
 slot('v',0).click();document.querySelector('[data-sgx="clear"]').click();rec('Clear empties a slot',SG.b.v[0]===''&&alias.v==='sg_none',{b:SG.b.v,a:alias.v});
 /* a mouse button */
 const m0=bindUI('r',0,2);rec('right button bound to heavy attack',SG.b.r[0]==='mouse2'&&SG.nm===1&&m0.defaultPrevented,{b:SG.b.r});
 bindUI('c',1,3);rec('back button bound to dash',SG.b.c[1]==='mouse3',{b:SG.b.c});
 rec('labels',sgKey('r')==='Right click'&&sgLabel('mouse0')==='Left click'&&sgLabel('mouse1')==='Middle click'&&sgLabel('mouse3')==='Mouse back'&&sgLabel('mouse4')==='Mouse forward'&&sgH('r')===' (RMB)',{k:sgKey('r'),h:sgH('r')});
 closeMenu();keys();
 /* in play */
 kd('j');rec('J attacks',K.e===1,{});ku('j');
 kd('r');rec('R now blocks, not heavy',K.f===1&&!K.r,{});ku('r');rec('released',!K.f,{});
 kd('v');rec('an unbound V does nothing',!K.v,{K:JSON.stringify(K)});ku('v');
 kd('a');rec('A throws now, does not walk',K.q===1&&!K.a,{});ku('a');
 const z=foe('zombie',P.x+60,{tm:99}),hp0=z.hp;P.f=1;
 SG.sw=-1e9;const d2=md(cv,2);rec('right button on the game presses heavy',K.r===1&&d2.defaultPrevented,{K:K.r});run(.9);mu(window,2);rec('button up releases',!K.r,{});run(.6);
 rec('the heavy attack hit the zombie',z.hp<hp0,{hp0,hp:z.hp});
 const cm=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2});cv.dispatchEvent(cm);rec('no context menu on the game while a mouse button is bound',cm.defaultPrevented,{});
 md(cv,0);rec('an unbound left button presses nothing',!K.e&&!K.r,{});mu(window,0);
 /* click = Enter outside play */
 keys();mode='lose';SG.mt=-1e9;pd(cv,0);rec('a click on the end screen is Enter',D.enter>0,{});
 keys();SG.mt=sgNow();pd(cv,2);rec('a bound button used a moment ago does not skip',!(D.enter>0),{});
 keys();SG.mt=-1e9;pd(cv,2);rec('later it does',D.enter>0,{});
 md(cv,2);rec('bound button outside play presses no action',!K.r,{});mu(window,2);mode='play';keys();
 /* window blur releases */
 kd('j');window.dispatchEvent(new Event('blur'));rec('blur releases keys',!K.e,{});
 /* persistence */
 const b1=JSON.stringify(SG.b);sgLoad();sgApply();rec('bindings survive a reload',JSON.stringify(SG.b)===b1,{});
 /* texts */
 say('Press E, hold G (Tab)',2);rec('banner shows own keys',msg.t==='Press E, hold G (Tab)'.replace('E','E')&&true,{t:msg.t});
 sgBind('e',0,'k');say('No daggers left: press E by the foe',2);rec('say() translates',msg.t==='No daggers left: press K by the foe',{t:msg.t});
 /* reset */
 openMenu('sound');const rb=()=>document.querySelector('[data-sgr]');rb().click();rec('reset asks first',SG.ask===1&&SG.b.e[0]==='k'&&/again/.test(rb().textContent),{});
 rb().click();rec('reset restores defaults',JSON.stringify(SG.b)===JSON.stringify(sgDef())&&SG.dflt&&alias.e==='e'&&alias[' ']==='w'&&alias.escape==='tab'&&alias.j===undefined&&rb().disabled,{b:SG.b});
 const cm2=new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2});SG.sw=-1e9;cv.dispatchEvent(cm2);rec('context menu is back with no mouse button bound',!cm2.defaultPrevented,{});
 closeMenu();
 /* O key */
 const s1=SN.on;kd('o');rec('O switches sound',SN.on===!s1,{});kd('o');
 sgBind('o',0,'p');kd('o');rec('after rebinding, O does not',SN.on===s1,{});kd('p');rec('P does',SN.on===!s1,{});kd('p');sgReset();
 /* garbage in storage */
 let bad=0;const G0=['garbage','[]','null','5','{"keys":5}','{"keys":{"e":[5,null,"e"],"zz":["q"],"a":["a","a"]}}','{"keys":{"e":["__proto__"],"tab":["constructor"]}}','{"keys":{"enter":["",""],"e":["mouse9"]}}','{"keys":{"a":["e"],"e":["a"]},"prefs":{"x":{"y":1},"ok":true,"__proto__":3}}','{"v":99,"keys":[],"prefs":[]}'];
 for(const s of G0){try{localStorage.setItem('cc_set1',s);sgLoad();sgApply();for(const a in SGA)if(SGA[a].req&&!SG.b[a].some(k=>k))bad++;const seen={};for(const a in SG.b)for(const k of SG.b[a])if(k){if(seen[k]||!sgValid(k))bad++;seen[k]=1}}catch(e){bad+=100;out.data.gerr=String(e)}}
 rec('garbage in cc_set1 is harmless',bad===0,{bad});
 localStorage.setItem('cc_set1',G0[8]);sgLoad();sgApply();
 rec('a swapped pair is kept (A attacks, E walks)',SG.b.a[0]==='e'&&SG.b.e[0]==='a'&&sgGet('ok',0)===true&&sgGet('x',7)===7,{b:SG.b,p:SG.pref});
 localStorage.removeItem('cc_set1');sgLoad();sgApply();
 /* preferences and rows */
 rec('sgGet/sgSet',sgGet('nope','fb')==='fb'&&sgSet('ctl','mouse')===true&&sgGet('ctl','keys')==='mouse'&&sgSet('bad name',1)===false&&sgSet('o',{})===false&&JSON.parse(localStorage.getItem('cc_set1')).prefs.ctl==='mouse',{});
 sgLoad();rec('preferences survive a reload',sgGet('ctl','keys')==='mouse',{});sgApply();
 let sw=false,ch='a';SGROWS.push({label:'Test switch',kind:'switch',get:()=>sw,set:v=>{sw=v}},{label:'Test choice',kind:'choice',opts:[['a','Alpha'],['b','Beta']],get:()=>ch,set:v=>{ch=v}});
 openMenu('sound');rec('Game section shows pushed rows',!$('sg-game').hidden&&document.querySelectorAll('#sg-game .r').length===2,{});
 document.querySelector('[data-sgw="g0:s"]').click();document.querySelector('[data-sgw="g1:1"]').click();
 rec('rows switch and choose',sw===true&&ch==='b'&&document.querySelector('[data-sgw="g1:1"]').className==='on'&&document.querySelector('[data-sgw="g0:s"]').textContent==='On',{sw,ch});
 SGROWS.length=0;closeMenu();
 /* typing in a box is not play */
 const inp=document.createElement('input');document.body.appendChild(inp);keys();inp.dispatchEvent(new KeyboardEvent('keydown',{key:'e',bubbles:true}));rec('keys typed in a box do not play',!K.e,{});inp.remove();
 /* touch pad */
 const pb=document.querySelector('#pad button[data-k="e"]');keys();pb.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerType:'touch'}));rec('touch pad still presses',K.e===1,{});pb.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));rec('and releases',!K.e,{});
 rec('unknown sound name is silent and harmless',(()=>{try{sfx('sg_bind');sfx('sg_nothing_at_all');return true}catch(e){return false}})(),{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

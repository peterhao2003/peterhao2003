/* the ocean quest's words for the player. Quest off: How to play, the Trident's card and the key list are letter for letter what they were
   (lengths and hashes recorded on the build before these words; since the switch-on the off state is reached with OQ_ON=0). Quest on: the section "The ocean quest" is there, it follows OQ_AT and
   OQ_DIFF, nothing on the page says the Trident is forged, and the hide key is listed.
   2.10.0: the help's line about warnings names gold now ("Gold can only be parried"), so the fingerprint of the help text is a new one. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__oqOn=0;
 const $=id=>document.getElementById(id);
 const hs=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return t.length+':'+h};
 /* recorded on the build before this change, quest off */
 /* all recorded anew on 2026-12-23: every text got simpler words; help and title once more: a line about blueprints and armor, and on 2026-12-25 one about weapon combos; the three cards with the look of the travel book;
     help and title on 2026-12-28 (2.9.1): the health of Normal, Hard and God reads 2.5, 6.5 and 12 times (it read 2.4, 6 and 10), nothing else differs from 5697:4289880536;
     help and title on 2026-12-29 (2.10.0): the line about warnings names gold: "Gold can only be parried: a block does not stop it, and it follows you into the air.";
     help, title and chips on 2026-12-30 (2.12.0): one line more, "In the camp the number keys open its tabs: 1 the first, 2 the second, and so on. On Next island they choose a card." (115 letters, two key chips), nothing else differs from 5795:1980724637;
     help and title on 2026-12-30 (2.13.0): one line more, "Bosses resist big hits: against a boss your bonuses stop counting once a skill takes about 8% of its health, a weapon combo about 12%." (134 letters, no key chip), nothing else differs from 5910:2681927626;
     help and title on 2026-12-31 (2.18.0): "(15% slower still in any armor)" became "... in plate armor" (2 letters more) and one line more,
     "Leather armor needs no blueprint: merchants sell the leather. It makes you fast and strong, but it costs health and stops no damage."
     (132 letters, no key chip), nothing else differs from 6044:4253275659 */
 const BASE={help:'6178:2874583586',title:'6178:2874583586',chips:'A D W S C E R F Q X G V 1 2 I Tab Enter O 1 2',info:'1387:255652399',invCard:'1211:1695884501',invOwn:'1138:1348701313',forgeCard:'1139:3676329091',rows:'371:1866526554',short:'166:2116672493'};
 const fresh=d=>{localStorage.clear();sgLoad();sgApply();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;cleanSave();save();startPlay();cut=null;for(const k in HDO)delete HDO[k]};
 const help=()=>$('helptx').textContent,chips=r=>[...r.querySelectorAll('kbd')].map(e=>e.textContent).join(' ');
 const title=()=>{const m=mode,v=TS.view;mode='title';TS.view='how';renderTitle();const el=$('title').querySelector('.how'),r={t:el.textContent,c:chips(el),n:el.querySelectorAll('[data-oqh="s"]').length};TS.view=v;mode=m;return r};
 const cardOf=(root,name)=>[...$(root).querySelectorAll('.card')].find(c=>c.querySelector('b').textContent===name);
 const invCard=()=>{openMenu('inv');const c=cardOf('tab-inv','Trident'),t=c?c.textContent:'';closeMenu();return t};
 const forgeCard=()=>{const m=mtab;mtab='forge';renderForge();const c=cardOf('fgl','Trident'),t=c?c.textContent:'';mtab=m;return t};
 const rows=()=>{toggleMenu('sound');const n=[...document.querySelectorAll('#sg-keys .r')].map(r=>r.textContent);toggleMenu();return n};
 const snap=()=>{const o={};fresh(2);sgShow();o.help=hs(help());o.title=hs(title().t);o.chips=chips($('helptx'));o.info=hs(WP[6].info);
  SAVE.wf[6]=0;o.invCard=hs(invCard());o.short=hs(hdShort('w',6).join('|'));SAVE.wf[6]=1;o.invOwn=hs(invCard());o.forgeCard=hs(forgeCard());o.rows=hs(rows().join('|'));return o};

 /* ---------- the page as shipped: the quest is on, with no test switch ---------- */
 {const sw=OQ_ON===1&&oqLive()===true;fresh(2);sgShow();const r=$('helptx');
  rec('as shipped: the switch is on, How to play has the section, the H chip and the won-not-forged sentence',sw&&r.querySelectorAll('[data-oqh="s"]').length===1&&chips(r.querySelector('ul.keys'))==='A D W S C E R F Q X G V H 1 2 I Tab Enter O'&&help().includes(oqTrTx())&&!/trident needs/.test(help()),{sw,c:chips(r.querySelector('ul.keys'))});
  rec('as shipped: the title screen\'s copy has the section too',title().n===1,{});}
 /* from here on the file's own switch is 0, so that window.__oqOn decides as it did while the quest was off: the texts of the off state must
    still be letter for letter the old ones (BASE), and switching on and off again must leave no trace */
 OQ_ON=0;
 /* ---------- quest off: every word as before ---------- */
 const s0=snap();out.data.base={snap:JSON.stringify(s0)};
 for(const k in BASE)rec('quest off: '+k+' is letter for letter the old one',s0[k]===BASE[k],{now:s0[k],was:BASE[k]});
 rec('quest off: nothing of the quest in How to play, here or on the title screen',!$('helptx').querySelector('[data-oqh]')&&!/ocean quest|Drowned Deep|pillar/i.test(help())&&!/ocean quest|pillar/i.test(title().t)&&help().includes('The trident needs 14 iron and 8 wood. Q throws it'),{});
 SAVE.wf[6]=0;{const c=invCard();rec('quest off: the Trident that is not forged still says what forging takes',/Not made yet/.test(c)&&/To make it you need 14 iron and 8 wood\./.test(c)&&hdShort('w',6).some(t=>/To make it you need 14 iron and 8 wood/.test(t)),{c:c.slice(0,80)})}
 SAVE.wf[6]=1;{const c=forgeCard();rec('quest off: a Trident made is "Yours" at the forge',/Yours/.test(c)&&!/won in/.test(c)&&/Already yours/.test(c),{c:c.slice(-60)})}

 /* ---------- quest on ---------- */
 window.__oqOn=1;fresh(2);sgShow();
 const sec=()=>$('helptx').querySelector('[data-oqh="s"]'),st=()=>sec()?sec().textContent:'';
 rec('on: the section "The ocean quest" is there, once',$('helptx').querySelectorAll('[data-oqh="s"]').length===1&&sec().querySelector('h4').textContent==='The ocean quest',{});
 rec('on: it stands after the Water section',!!sec()&&sec().previousElementSibling&&sec().previousElementSibling.querySelector('h4').textContent==='Water',{});
 rec('on: it names all three bosses',/Old Clapper, the Bell Crab/.test(st())&&/the Sea Serpent/.test(st())&&/the Hydra/.test(st())&&[...sec().querySelectorAll('li')].length===9,{n:sec()&&sec().querySelectorAll('li').length});
 {const d=document.createElement('div');d.innerHTML=oqHelpHTML();const fix=el=>el.textContent;rec('on: the section is the one the builder makes from today\'s constants',fix(d)===st()&&oqHelpHTML()===oqHelpHTML(OQ_AT,OQ_DIFF),{})}
 const dn=DIFN.slice(OQ_DIFF),first=[...sec().querySelectorAll('li')][0].textContent;
 rec('on: the isle is OQ_AT and the difficulties are those from OQ_DIFF up',first.includes('after island '+OQ_AT+' ')&&dn.every(n=>first.includes(n))&&DIFN.slice(0,OQ_DIFF).every(n=>!st().includes(n))&&first.startsWith('On '+oqDifs()+', after island'),{first});
 rec('on: the cards are not counted by hand',first.includes(' you can also pick ')&&!/third card|second card/.test(st()),{first});
 rec('on: the clocks are OQ_LIM and the share of health is OQ_ASHORE',OQ_LIM.every(t=>st().includes(oqClk(t)))&&st().includes('washed ashore with '+Math.round(OQ_ASHORE*100)+'% of your health')&&st().includes(Math.round((1-OQ_SPD)*100)+'% slower than you run')&&st().includes(Math.round((1-OQ_SWING)*100)+'% slower.'),{});
 rec('on: the clock, the pillar and the three colours are explained',/Every level has a clock/.test(st())&&/hides you: red attacks miss you, but you cannot attack/.test(st())&&/Blue: block or parry\. Purple: swim out of the marked shape\. Red: hide behind a pillar\./.test(st()),{});
 /* the owner may move the isle and the difficulty: OQ_AT and OQ_DIFF are constants, so the builder takes them as arguments */
 {const tx=(a,d)=>{const e=document.createElement('div');e.innerHTML=oqHelpHTML(a,d);return e.textContent};
  const a=tx(OQ_AT+2,OQ_DIFF-1),b=tx(5,0),c=tx(7,DIFN.length-1);
  rec('another isle and one difficulty more: both follow',a.includes('after island '+(OQ_AT+2)+' ')&&!a.includes('island '+OQ_AT+' ')&&a.includes('On '+DIFN.slice(OQ_DIFF-1,-1).join(', ')+' and '+DIFN[DIFN.length-1]+', after island'),{a:a.slice(0,120)});
  rec('every difficulty: no difficulty is named',b.includes('The ocean questAfter island 5 ')&&!DIFN.some(n=>b.includes(n)),{b:b.slice(0,120)});
  rec('the last difficulty only: it alone is named',c.includes('On '+DIFN[DIFN.length-1]+', after island 7 ')&&!DIFN.slice(0,-1).some(n=>c.includes(n)),{c:c.slice(0,120)});
  rec('the difficulty words: and / or, none for all',oqDifs(2)===DIFN[2]+' and '+DIFN[3]&&oqDifs(1,'or')===DIFN[1]+', '+DIFN[2]+' or '+DIFN[3]&&oqDifs(0)===''&&oqDifs(3)===DIFN[3]&&oqOnD()===' on '+oqDifs(OQ_DIFF,'or')&&oqOnD('or',0)==='',{});
  rec('the route card\'s tag and the trident sentence follow too',oqTag({})==='Side quest · '+oqDifs()+' only'&&oqTrTx(0)==='You cannot make the trident: you win it in the ocean quest. It stays locked until you beat the Hydra there once, even if you made one earlier.'&&oqTrTx(3).includes('ocean quest on '+DIFN[3]+'.'),{t:oqTag({})})}
 /* nothing says the Trident is forged */
 {const h=help();rec('on: How to play no longer says the trident takes iron and wood',!/trident needs|14 iron|8 wood/.test(h)&&h.includes(oqTrTx()+' Q throws it through every enemy in line')&&h.includes('You start with the sword. Make most of the others at a forge from iron')&&!h.includes('sword. Make the others'),{});
  rec('on: the rest of How to play is untouched',h.length>s0.help.split(':')[0]*1&&h.includes('Every weapon has its own smash in the air')&&h.includes('25% from a mini boss')&&h.includes('Tap W for one stroke, hold W to swim up'),{})}
 const noF=t=>!/[Mm]ake it|Not made yet|14 iron/.test(t);
 SAVE.wf[6]=0;SAVE.oq=0;{const c=invCard();rec('on: the Trident never forged: the card says where it is won, nothing of forging',/Win it in the ocean quest on Hard or God/.test(c)===(OQ_DIFF===2)&&c.includes('Win it in the ocean quest'+oqOnD())&&noF(c)&&noF(hdShort('w',6).join('|'))&&hdShort('w',6).length===2,{c:c.slice(0,90),s:hdShort('w',6)})}
 SAVE.wf[6]=1;SAVE.oq=3;{const c=invCard();rec('on: the Trident forged earlier: locked until the quest is won, nothing of forging',trLock()&&c.includes('Locked until you win the ocean quest'+oqOnD())&&noF(c)&&noF(hdShort('w',6).join('|')),{c:c.slice(0,90)});
  rec('on, locked: the forge does not list it, and the other weapons still say what forging takes',forgeCard()===''&&!canForge(6)&&hdShort('w',2).some(t=>/To make it you need/.test(t)),{f:forgeCard().slice(0,60)})}
 SAVE.wf[6]=1;SAVE.oq=7;{const c=forgeCard(),v=invCard();rec('on, quest won: the forge calls it won, not forged',!trLock()&&/Yours · won in the ocean quest/.test(c)&&/Already yours/.test(c)&&noF(c)&&noF(v)&&/Equipped · key \d|Not equipped/.test(v),{c:c.slice(-70),v:v.slice(0,60)});
  SAVE.wf[2]=1;const m=mtab;mtab='forge';renderForge();const ax=cardOf('fgl','Axe').textContent;mtab=m;rec('on: an axe made is "Yours" at the forge',/Yours/.test(ax)&&!/won in/.test(ax)&&/Already yours/.test(ax),{})}
 rec('on: the Trident\'s own text never spoke of forging',!/forg|iron|wood/i.test(WP[6].info)&&hs(WP[6].info)===BASE.info,{});
 /* the hide key */
 SAVE.oq=0;SAVE.wf[6]=0;
 {const c=chips($('helptx').querySelector('ul.keys')),li=$('helptx').querySelector('li[data-oqh="k"]');
  rec('on: H is listed with the keys, after the lock-on key',c==='A D W S C E R F Q X G V H 1 2 I Tab Enter O'&&!!li&&li.textContent==='Hhide behind a pillar (ocean quest)'&&li.previousElementSibling.querySelector('kbd').textContent==='V',{c});
  rec('on: the Settings list has the Hide row, and the key can be changed there',rows().some(t=>/Hide behind a pillar/.test(t))&&SGA.h.def.join()==='h'&&!SGA.h.req,{});
  const ok=sgBind('h',0,'p');const c2=chips($('helptx').querySelector('ul.keys')),t2=st();
  rec('H given another key: the chip and the section show the player\'s key, the names stay',ok===true&&alias.p==='h'&&c2==='A D W S C E R F Q X G V P 1 2 I Tab Enter O'&&/P beside a pillar hides you/.test(t2)&&/Press P again, a move key or the dash to come out\./.test(t2)&&/the Hydra/.test(t2)&&t2.includes('On '+oqDifs()+', after island')&&!/\bH beside/.test(t2),{c2,t:t2.slice(900,1100)});
  const tt=title();rec('the title screen\'s copy has the section once and the player\'s key',tt.n===1&&/ V P 1 /.test(' '+tt.c+' ')&&/P beside a pillar/.test(tt.t)&&!/trident needs/.test(tt.t),{c:tt.c});
  sgClear('h',0);out.data.base.nokey=chips($('helptx').querySelector('ul.keys'));rec('Hide without a key: the chip says so',/ V no key 1 /.test(' '+chips($('helptx').querySelector('ul.keys'))+' '),{c:chips($('helptx').querySelector('ul.keys'))});
  sgReset();rec('keys reset: H again',chips($('helptx').querySelector('ul.keys'))==='A D W S C E R F Q X G V H 1 2 I Tab Enter O'&&/H beside a pillar/.test(st()),{})}
 /* every action on an odd key: only the key names change, every other word of the section stays */
 {const plain=()=>{const c=sec().cloneNode(true);c.querySelectorAll('b,kbd').forEach(e=>{if(e.getAttribute('data-sga'))e.textContent='#'});return c.textContent};const p0=plain();
  const odd=['j','k','l','p','u','y','t','n','b','z',';',',','.','7','8','9','0','-','=','[',']'];Object.keys(SGA).forEach((a,i)=>{SG.b[a]=SG.b[a].map((_,j)=>j?'':odd[i])});sgApply();
  const p1=plain(),h1=st();sgReset();rec('every key changed: the section keeps every word but the key names',p0===p1&&p0.includes('# beside a pillar')&&p0.includes('Hold # to swim up, tap it to go up faster')&&h1.includes(sgLabel(odd[Object.keys(SGA).indexOf('h')])+' beside a pillar')&&/Old Clapper, the Bell Crab/.test(h1),{p1:p1.slice(0,80)})}
 /* mouse aim hides the lock-on row; the hide row stays */
 {sgSet('ctl','mouse');sgMode();const li=$('helptx').querySelector('li[data-oqh="k"]'),v=$('helptx').querySelector('li[data-oq0="k"]');const d=[li&&getComputedStyle(li).display,v&&getComputedStyle(v).display,SG.aim];sgSet('ctl','keys');sgMode();sgReset();
  rec('mouse aim: the lock-on row hides (where the mouse is fine), the hide row stays',d[0]!=='none'&&(!d[2]||d[1]==='none'),{d})}
 /* a key name that is not a key (a settings entry changed by hand): shown as plain letters, it never becomes part of the page */
 {const evil='"><img src=x onerror="window.__x=1"><b>z',r=$('helptx'),cnt=()=>r.querySelectorAll('img,script,iframe,svg,object,embed,a').length,n0=cnt(),b0=SG.b.h.slice();
  SG.b.h=SG.b.h.map((_,j)=>j?'':evil);sgApply();sgShow();
  const kb=r.querySelector('li[data-oqh="k"] kbd'),tx=kb?kb.textContent:'',inner=[...r.querySelectorAll('[data-oqh] b,[data-oqh] kbd')].filter(e=>e.children.length).length,n1=cnt(),want=sgKey('h');
  SG.b.h=b0;sgApply();sgShow();
  rec('a key name that is not a key is shown as plain letters: no new element, nothing runs',n1===n0&&inner===0&&window.__x===undefined&&tx===want&&r.querySelectorAll('[data-oqh="s"]').length===1&&cnt()===n0,{n0,n1,inner,tx:tx.slice(0,50),want:String(want).slice(0,50),x:window.__x})}
 /* twice on: nothing doubles */
 sgShow();sgShow();rec('shown again: still one section, one chip, one trident sentence',$('helptx').querySelectorAll('[data-oqh="s"]').length===1&&$('helptx').querySelectorAll('[data-oqh="k"]').length===1&&help().split('You cannot make the trident').length===2,{});

 /* ---------- off again: the old page, letter for letter ---------- */
 window.__oqOn=0;const s1=snap();
 rec('switched off again: every text is the old one again',Object.keys(BASE).every(k=>s1[k]===BASE[k])&&!$('helptx').querySelector('[data-oqh]'),{s1});
 /* and with the player's own keys the round trip leaves no trace either */
 {fresh(2);sgBind('q',0,'p');const a=help();window.__oqOn=1;sgShow();const b=help();window.__oqOn=0;sgShow();const c=help();sgReset();sgShow();
  rec('own keys, on and off again: the same text as before',a===c&&b!==a&&/P throws it through every enemy/.test(a)&&/P throws it through every enemy/.test(b)&&hs(help())===BASE.help,{a:a.length,c:c.length})}
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

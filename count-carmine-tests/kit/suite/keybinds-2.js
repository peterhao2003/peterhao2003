(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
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
 const H0=$('helptx').textContent;
 rec('help keeps its sentences with default keys',H0.includes('25% from a mini boss')&&H0.includes('Tap W for one stroke, hold W to swim up, hold S to dive.')&&H0.includes('under Settings')&&!H0.includes('Sound tab'),{});
 const chips0=[...$('helptx').querySelectorAll('kbd')].map(e=>e.textContent).join(' ');
 /* 2.12.0: a new line in How to play ("In the camp the number keys open its tabs: 1 the first, 2 the second ...") names the keys of the first two tabs: two chips more, at the end */
 rec('default chips are today\'s',chips0==='A D W S C E R F Q X G V H 1 2 I Tab Enter O 1 2',{chips0});
 stage(5,'clear');
 const hudTx=()=>{const L=[],f=g.fillText;g.fillText=function(t){L.push(String(t));return f.apply(this,arguments)};try{/* hud builder: this test reads the words of the full HUD */SG.pref.hud='full';hud(0)}finally{g.fillText=f}return L};
 const h0=hudTx();rec('default HUD labels',h0.includes('Knife (Q)')&&h0.includes('Dash (C)')&&h0.includes('Air smash (R)')&&h0.some(t=>/ \(G\)$/.test(t)),{h0});
 rec('default goal line and skip label',/Tab: camp$/.test(goalLine())&&sgSkip()==='Enter skips'&&SNTX().includes('Press O to switch them'),{g:goalLine()});
 /* every literal of the game file that names a key */
 const src=[...document.scripts].map(s=>s.textContent).join('\n');
 const pat=/(?:[Pp]ress|[Hh]old|[Tt]ap|with|keep)\s+([A-Z]|Tab|Enter|Space)\b(?![a-z'])|\(([A-Z]|Tab|Enter|Space)\)|(?:^|[ .])([QERGV]) (?:throws|fires|a piercing|changes)/;
 const lits=[];src.replace(/'((?:[^'\\\n]|\\.){3,400})'/g,(m,s)=>{if(pat.test(s)&&s.includes(' ')&&!/[=;{}]|\\b|\?:/.test(s))lits.push(s.replace(/\\'/g,"'"))});
 out.data.nlit=lits.length;
 rec('default: every such literal is shown untouched',lits.every(s=>sgTx(s)===s),{});
 /* now every action on an odd key */
 const odd=['j','k','l','p','u','y','t','h','b','z',';',',','.','7','8','9','0','-','=','[',']'],acts=Object.keys(SGA);
 acts.forEach((a,i)=>{SG.b[a]=SG.b[a].map((_,j)=>j?'':odd[i])});sgApply();sgStore();
 rec('all bound',acts.every((a,i)=>alias[odd[i]]===a)&&!SG.dflt,{});
 const left=lits.filter(s=>sgTx(s)===s||pat.test(sgTx(s).replace(/\((?:J|K|L|P|U|Y|T|H|B|Z)\)/g,'()').replace(/(?:[Pp]ress|[Hh]old|[Tt]ap|with|keep) (?:J|K|L|P|U|Y|T|H|B|Z)\b/g,'')));
 rec('every literal that names a key shows the new key',left.length===0,{left:left.slice(0,12)});
 out.data.sample=lits.slice(0,400).map(s=>sgTx(s).slice(0,90)).filter((s,i)=>i%6===0).slice(0,12);
 const chips=[...$('helptx').querySelectorAll('kbd')].map(e=>e.textContent).join(' ');
 const want=['a','d','w','s','c','e','r','f','q','x','g','v','h','1','2','i','tab','enter','o','1','2'].map(a=>sgKey(a)).join(' ');   /* the last two: the line about the camp's number keys (2.12.0) */
 rec('help chips show the new keys',chips===want,{chips,want});
 const H1=$('helptx').textContent;
 rec('help sentences show the new keys and stay whole',H1.includes('25% from a mini boss')&&H1.includes('Tap '+sgKey('w')+' for one stroke, hold '+sgKey('w')+' to swim up, hold '+sgKey('s')+' to dive.')&&H1.includes('Break the guard with a heavy attack ('+sgKey('r')+'), a skill ('+sgKey('g')+'), a shield bash or a parry ('+sgKey('f')+')')&&H1.includes(sgKey('e')+' strikes from the rock'),{h:H1.slice(H1.indexOf('An enemy with its guard'),H1.indexOf('An enemy with its guard')+420)});
 const h1=hudTx();rec('HUD labels show the new keys',h1.includes('Knife ('+SG.tiny.q+')')&&h1.includes('Dash ('+SG.tiny.c+')')&&h1.includes('Air smash ('+SG.tiny.r+')')&&!h1.some(t=>/\((Q|C|R|G|X)\)/.test(t)),{h1});
 rec('goal line, skip label, sound text',goalLine().endsWith(sgKey('tab')+': camp')&&sgSkip()===sgKey('enter')+' skips'&&SNTX().includes('Press '+sgKey('o')+' to switch them'),{g:goalLine(),s:sgSkip()});
 rec('snb tooltip',$('snb').title==='Sound on or off ('+sgKey('o')+')',{t:$('snb').title});
 say('You are healed. Talk to the merchant with E',2);rec('banner: with E',msg.t.endsWith('with '+sgKey('e')),{t:msg.t});
 say(forgeHint({kind:'forge',hot:1}),1);rec('forge hint: Space is the jump key',msg.t==='Hammer it! Tap '+sgKey('w'),{t:msg.t});
 /* the title screen's copy of How to play */
 mode='title';TS.view='how';renderTitle();const tk=[...$('title').querySelectorAll('.how kbd')].map(e=>e.textContent).join(' ');
 rec('title panel chips show the new keys',tk===want,{tk});
 /* camp cards (weapon texts) */
 const c1=card('','','',WP[3].info,'');rec('weapon text in a card',c1.includes('Tap <kbd>'+sgKey('e')+'</kbd>: up to')&&c1.includes('<kbd>'+sgKey('r')+'</kbd> shoots up to'),{c1:c1.slice(0,300)});
 rec('weapon table itself is untouched',WP[3].info.includes('Tap <kbd>E</kbd>: up to 3 arrows')&&WP[3].info.includes('<kbd>R</kbd> shoots up to 2 slow arrows'),{});
 /* long names */
 sgBind('enter',0,'mouse4');rec('long key name is shortened on the skip label',sgSkip()==='MB5 skips',{s:sgSkip()});
 sgBind('e',0,'<');rec('a key like < is named in words',sgKey('e')==='Less-than'&&SG.tiny.e==='<',{k:sgKey('e')});
 /* back to defaults: all texts as before */
 sgReset();const chipsR=[...$('helptx').querySelectorAll('kbd')].map(e=>e.textContent).join(' ');
 rec('after reset the help is as it was',chipsR===chips0&&$('helptx').textContent===H0,{chipsR});
 rec('after reset the HUD is as it was',hudTx().join('|')===h0.join('|'),{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

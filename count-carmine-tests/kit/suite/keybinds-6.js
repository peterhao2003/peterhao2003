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

/* part A stores a setup and reloads the page; part B (the reloaded page, storage untouched) checks that the game started with it */
if(!sessionStorage.getItem('sg_t3')){
 try{localStorage.clear();localStorage.setItem('cc_set1',JSON.stringify({v:1,keys:{e:['j','<'],r:['<img src=x onerror=alert(1)>','&'],f:['"',"'"],q:['k',''],x:['arrowleft<b>','x'],g:['two words','g']},prefs:{ctl:'mouse','<b>':1}}));sessionStorage.setItem('sg_t3','1');location.reload();return}catch(e){rec('reload threw',false,String(e))}}
else try{
 sessionStorage.removeItem('sg_t3');
 const fine=typeof matchMedia==='function'&&(matchMedia('(pointer:fine)').matches||matchMedia('(any-pointer:fine)').matches);out.data.fine=fine;
 rec('page loaded with stored settings and no error',window.__errs.length===0&&typeof step==='function'&&mode==='title',{errs:window.__errs,mode});
 rec('this browser has a fine pointer, so the stored Mouse aim is on from the start',fine&&SG.aim===true,{fine,aim:SG.aim});
 rec('stored keys are in force',SG.b.e.join()==='j,<'&&SG.b.q[0]==='k'&&alias.j==='e'&&alias.e==='sg_none',{b:SG.b.e});
 rec('a stored name like <img ...> is dropped, so are odd names',SG.b.r[0]===''&&SG.b.r[1]==='&'&&SG.b.x.join()===',x'&&SG.b.g.join()===',g'&&sgGet('<b>',0)===0,{r:SG.b.r.slice(),x:SG.b.x.slice(),g:SG.b.g.slice()});
 rec('the keys < & " \' are bound',alias['<']==='e'&&alias['&']==='r'&&alias['"']==='f'&&alias["'"]==='f',{});
 fresh(0);keys();setupStage(5,def(5));cut=null;gs.ev=null;enemies=[];run(2);rec('the game plays',isFinite(P.x)&&mode==='play'&&sgAim()===true&&window.__errs.length===0,{errs:window.__errs});
 /* labels in HTML */
 sgSet('ctl','keys');sgMode();rec('labels of such keys are words',sgKey('e')==='J'&&sgLabel('<')==='Less-than'&&sgLabel('&')==='Ampersand'&&sgLabel('"')==='Quote'&&sgLabel("'")==='Apostrophe'&&sgLabel('>')==='Greater-than',{});
 sgBind('e',0,'<');sgBind('r',0,'>');
 openMenu('sound');const box=$('sg-box');rec('Settings tab shows them and holds no injected element',!box.querySelector('img,script,b')&&/Less-than/.test(box.textContent)&&/Ampersand/.test(box.textContent)&&/Quote/.test(box.textContent)&&/Apostrophe/.test(box.textContent)&&!/onerror/.test(box.innerHTML),{});
 const c=document.createElement('div');c.innerHTML=card('','','',WP[3].info+' Press E next to the foe.','');rec('a card with such keys holds no stray markup',!c.querySelector('img,script')&&c.querySelectorAll('*').length===document.createRange().createContextualFragment(card('','','','x','')).querySelectorAll('*').length&&/Tap Less-than to loose up to 3 arrows.*; Greater-than fires up to 2 slow piercing arrows/.test(c.textContent),{t:c.textContent.slice(0,200)});
 closeMenu();
 const chips=[...$('helptx').querySelectorAll('kbd')].map(e=>e.textContent);rec('How to play chips show them as text',chips.includes('Less-than')&&!$('helptx').querySelector('img,script'),{chips});
 const hud=(()=>{const L=[],f=g.fillText;g.fillText=function(t){L.push(String(t));return f.apply(this,arguments)};try{/* hud builder: this test reads the words of the full HUD */SG.pref.hud='full';window.hud(0)}finally{g.fillText=f}return L})();rec('HUD names the key itself',hud.some(t=>/\(>\)$/.test(t)),{hud});
 /* a list item of How to play that has no key chip is left alone (the integrator's sentence) */
 const ul=document.createElement('ul');ul.innerHTML="<li>You can change every key in the camp's Settings tab, also to a mouse button. The keys shown here are always your own.</li>";$('helptx').querySelector('.hw').appendChild(ul);const s0=ul.innerHTML;
 sgBind('q',0,'p');sgBind('g',0,'u');sgSet('ctl','mouse');sgMode();const s1=ul.innerHTML,d1=getComputedStyle(ul.firstChild).display;sgSet('ctl','keys');sgMode();sgReset();
 rec('a help item without a key chip is left alone',s1===s0&&ul.innerHTML===s0&&d1!=='none',{s1});
 localStorage.removeItem('cc_set1');
}catch(e){rec('threw',false,String(e&&e.stack||e))}
if(!sessionStorage.getItem('sg_t3'))finish()})();

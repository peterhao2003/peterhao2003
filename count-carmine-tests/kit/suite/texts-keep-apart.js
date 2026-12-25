/* What is written over the fight keeps apart (found 2026-12-25 by a robot that plays random islands and photographs random moments: in a crowd of elites the names
   "Shielded", "Explosive + Swift" ... were printed through each other and through a neighbour's "!", a name at the screen's edge was cut, "Touched" or a skill's name
   was born on a damage number, on a name or on the air drops of a diver, and the wind's sign "GUST" lay under the tip ribbon).
   Measured letter box by letter box, on the real picture (draw()):
   1 crowds of 2 to 5 elites, 8 to 70 apart, standing (and two or three of them warning at once, 14 or more apart: each "!" needs a tower of three rows, five of them
     in one spot have no room), in the middle and at both edges of the screen: no name on a name or on a "!", none cut by the edge
   2 floating texts as the game makes them (a number then a word, a word then a skill's name, a word at an elite's name, at a diver's air drops): through their whole life no word on a number, word, name or drop row
   3 the wind's sign is not under the tip ribbon, in Simple and in Full detail
   4 nothing hops: a name slides to its row; its height changes by less than 7 units from one picture to the next (a row is 13) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.requestAnimationFrame=()=>0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;
 const start=(d,race)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;if(race){SAVE.race=race;SAVE.races=[race]}save();startPlay();cut=null;fade=0;TIPS={}};
 const isle=def=>{setupStage(9,Object.assign({s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},def||{}));cut=null;fade=0;gs.ev=null;enemies=[];chests=[];zones=[];eshots=[];pops.length=0;msg.l=0;P.x=400;P.y=G;P.on=true;P.vy=0;cam=0;camY=0};
 /* every text the picture writes on the screen itself (not into a cached layer), in screen units */
 const CP=CanvasRenderingContext2D.prototype,ft0=CP.fillText;let TX=[],on=0;
 CP.fillText=function(t,x,y,mw){if(on&&this.canvas===cv&&String(t).trim()&&this.globalAlpha>.2){const m=this.measureText(t),M=this.getTransform(),X=[],Y=[];
   for(const a of [-m.actualBoundingBoxLeft,m.actualBoundingBoxRight])for(const b of [-m.actualBoundingBoxAscent,m.actualBoundingBoxDescent]){X.push((M.a*(x+a)+M.c*(y+b)+M.e)/S);Y.push((M.b*(x+a)+M.d*(y+b)+M.f)/S)}
   TX.push({t:String(t),f:this.font,a:Math.min(...X),b:Math.max(...X),c:Math.min(...Y),d:Math.max(...Y)})}return ft0.apply(this,arguments)};
 const pic=()=>{TX=[];on=1;T+=1/60;DT=DTS=1/60;shake=0;flash=0;FRD=1;try{draw()}finally{FRD=0}on=0;return TX};   /* no shaking: places are compared from picture to picture */
 const over=(p,q,m)=>Math.min(p.b,q.b)-Math.max(p.a,q.a)>(m||1)&&Math.min(p.d,q.d)-Math.max(p.c,q.c)>(m||1);
 const isName=p=>/11\.5px/.test(p.f),isSign=p=>p.t==='!';
 start(2);rec('his handwriting has loaded, or every width would be wrong',document.fonts.check('16px '+PNF),PNF);
 /* 1 + 4: crowds */
 {const EL=[['shield'],['boom','swift'],['heal'],['split','shield'],['swift']],KS=['soldier','archer','knight','rogue','yeti'].filter(k=>EN[k]&&GXF[k]),bad={},hop=[];let n=0,pairs=0;
  for(const cx of [400,40,770])for(const gap of [8,22,40,70])for(const cnt of [2,3,4,5])for(const st of ['idle','wind']){if(st==='wind'&&(cnt>3||gap<14))continue;isle();pic();pic();   /* two empty pictures: the last crowd's signs are forgotten */
   for(let i=0;i<cnt;i++){const o=mk(KS[i%KS.length],clamp(cx+(i-(cnt-1)/2)*gap,6,WW-6),G,{s:st,tm:.5,els:EL[(i+cnt)%EL.length],on:true});o.hp=o.mh;if(o.els.includes('shield'))o.esh=o.esm=10;enemies.push(o)}
   let L=[],prev=null;for(let k=0;k<30;k++){L=pic();const ys=L.filter(isName).map(p=>p.c);if(prev&&ys.length===prev.length)for(let i=0;i<ys.length;i++)if(Math.abs(ys[i]-prev[i])>7)hop.push([cx,gap,cnt,st,k,+(ys[i]-prev[i]).toFixed(1)]);prev=ys}
   n++;const N=L.filter(p=>isName(p)||isSign(p));
   for(let i=0;i<N.length;i++){const p=N[i];if(isName(p)&&(p.a<0||p.b>W)&&p.b>12&&p.a<W-12){const k='CUT BY THE EDGE: '+p.t;bad[k]=bad[k]||[cx,gap,cnt,st,+p.a.toFixed(0),+p.b.toFixed(0)]}
    for(let j=i+1;j<N.length;j++){const q=N[j];pairs++;if(isSign(p)&&isSign(q))continue;if(over(p,q)){const k=p.t+' | '+q.t;bad[k]=bad[k]||[cx,gap,cnt,st]}}}}
  out.data.crowds=n;out.data.pairs=pairs;const K2=Object.keys(bad);
  rec('in a crowd of elites no name lies on another name or on a "!", none is cut by the screen\'s edge ('+n+' crowds)',n>=60&&pairs>300&&!K2.length,K2.slice(0,12).map(k=>[k,bad[k]]));
  rec('no name hops: it slides to its row, less than 7 units from one picture to the next (a row is 13)',!hop.length,hop.slice(0,6))}
 /* 2 floating texts through their whole life */
 {const bad={};let seen=0;const life=(nm,make,dive)=>{isle(dive?{haz:'flood',th:'lagoon'}:{});if(dive){P.y=G;for(let i=0;i<30;i++)step(1/120);enemies=[];pops.length=0;msg.l=0}make();
   for(let k=0;k<70&&pops.length;k++){if(k===6&&make.b)make.b();if(k===12&&make.c)make.c();const L=pic(),PO=L.filter(p=>/(25|18\.5)px/.test(p.f)),NA=L.filter(p=>isName(p)||isSign(p));seen+=PO.length;
    for(let i=0;i<PO.length;i++){const p=PO[i],w=/[a-z]/i.test(p.t);for(let j=i+1;j<PO.length;j++){const q=PO[j];if((w||/[a-z]/i.test(q.t))&&over(p,q,1.5)){const kk=nm+': '+p.t+' | '+q.t;bad[kk]=bad[kk]||k}}
     for(const q of NA)if(over(p,q,1.5)){const kk=nm+': '+p.t+' | '+q.t;bad[kk]=bad[kk]||k}
     if(dive&&w){const r={a:P.x-cam-26,b:P.x-cam+30,c:P.y-camY-89,d:P.y-camY-79};if(over(p,r,1.5)){const kk=nm+': '+p.t+' | the air drops';bad[kk]=bad[kk]||k}}}
    for(const p of pops)p.l-=1/60;pops=pops.filter(p=>p.l>0)}};
  const num=(x,y,v)=>pops.push({x,y,t:''+v,l:.8,c:'#ffffff'}),word=(x,y,t,big)=>pops.push(big?{x,y,t,l:1.1,c:'#c58bff',big:1}:{x,y,t,l:.8,c:'#ff8a8a'});
  {const f=()=>{num(430,G-60,14)};f.b=()=>word(432,G-64,'Touched');f.c=()=>num(428,G-62,31);life('a number, then a word, then a number',f)}
  {const f=()=>{word(P.x,P.y-92,'Touched')};f.b=()=>word(P.x,P.y-84,'Shadow Dance!',1);f.c=()=>word(P.x,P.y-72,'+1 SP');life('a word, a skill, a reward',f)}
  {const f=()=>{word(P.x,P.y-84,'Cold Shower!',1);word(P.x,P.y-84,'Shadow Dance!',1)};life('two skills at once',f)}
  {const f=()=>{const o=mk('soldier',440,G,{s:'wind',tm:9,els:['shield','split'],on:true});o.esh=o.esm=10;enemies.push(o);pic();word(440,cy(o)-30,'Shield broken');word(P.x+30,P.y-92,'Touched')};f.b=()=>num(440,cy(enemies[0])-34,22);life('at an elite that warns',f)}
  {const f=()=>{P.wtAir=wtAirMax()*.5;word(P.x,P.y-84,'Piercing Charge!',1)};f.b=()=>word(P.x,P.y-92,'Ducked!');life('a diver',f,1)}
  out.data.popTexts=seen;const K2=Object.keys(bad);rec('a floating word never lies on a number, a word, a name, a "!" or the air drops, from its first picture to its last',seen>300&&!K2.length,K2.slice(0,12).map(k=>[k,'picture '+bad[k]]))}
 /* 3 the wind's sign and the tip ribbon */
 {const r=[];for(const d of ['simple','full']){sgSet('hud',d);isle({haz:'wind',th:'highsky'});hz.g=2;hz.dir=1;say('Strong wind! It pushes you when you jump',4);const L=pic(),s=L.find(p=>/GUST/.test(p.t)),Y=hdOn()?112:152;
   if(!s)r.push(d+': no sign');else if(s.d>Y-1&&s.c<Y+32)r.push(d+': the sign reaches from '+s.c.toFixed(1)+' to '+s.d.toFixed(1)+', the ribbon lies from '+Y+' to '+(Y+32))}
  sgSet('hud','simple');rec('the wind\'s sign "GUST" does not lie under the tip ribbon (Simple and Full detail)',!r.length,r)}
 CP.fillText=ft0;rec('no error',!window.__errs.length&&!scErr,[window.__errs.slice(0,3),scErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();

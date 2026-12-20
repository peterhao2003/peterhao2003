/* more safety checks: a plain dirty=true from elsewhere, no false alarm anywhere (hazards, tower, forge, journeys, title, win), and no
   picture that was given back (made 1x1) is ever drawn again */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 let ts=1e6;const play=(sec,stop)=>{for(let t=0;t<sec;t+=1/60){ts+=1000/60;frame(ts);if(stop&&stop())break}};
 const all=[],ce=document.createElement.bind(document);document.createElement=function(t){const c=ce(t);if(String(t).toLowerCase()==='canvas')all.push(c);return c};
 const live=()=>Math.round(all.reduce((m,c)=>m+c.width*c.height*4,0)/1048576);
 /* a picture that was once drawn large and is drawn again after it was shrunk to 1x1 = a freed picture still in use */
 const di=CanvasRenderingContext2D.prototype.drawImage,ghost=[];let where='';
 CanvasRenderingContext2D.prototype.drawImage=function(c){if(c&&c.tagName==='CANVAS'){if(c.width>1||c.height>1)c.kbtBig=1;else if(c.kbtBig&&this.canvas===cv&&ghost.length<8)ghost.push(where+' '+(c.lw||'?')+'x'+(c.lh||'?'))}return di.apply(this,arguments)};
 const zero=[];const mk0=mkCv;mkCv=function(w,h,o){if(!(w*S>0&&h*S>0))zero.push([where,w,h]);return mk0(w,h,o)};
 Object.defineProperty(window,'devicePixelRatio',{value:2.5,configurable:true});fit();
 const def=(s,t,goal,haz,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'dusk',name:'T',haz:haz||'',chest:false,forge:false},ex||{});
 const isle=(s,t,goal,haz,ex)=>{setupStage(s,def(s,t,goal,haz,ex));cut=null;enemies=[];fade=0;P.x=300;P.y=G;P.on=true};
 const px=(x,y)=>{const d=g.getImageData(Math.round(x*S),Math.round(y*S),1,1).data;return d[0]+d[1]+d[2]};
 const see=()=>[px(300,12),px(400,350),px(400,G+40)];
 const heals=()=>typeof kbHeals==='number'?kbHeals:0;

 /* 1. someone else asks for a repaint with dirty=true, 30 times */
 where='dirty';isle(19);gs.ev=null;amb=[];   /* no fireflies (the dusk island's 30 glowing motes drift over the whole screen): one crossing a sampled pixel changed it about 1 time in 600 */
 play(2);const a0=see(),h0=heals(),S0=S,l0=live(),st=[P.x,P.hp,PL.length,wv];let same=true;
 for(let i=0;i<30;i++){dirty=true;play(.2+(i%3)*.5);if(JSON.stringify(see())!==JSON.stringify(a0))same=false}
 rec('30 times dirty=true: same picture, no alarm, same scale, same state',same&&heals()===h0&&S===S0&&JSON.stringify(st)===JSON.stringify([P.x,P.hp,PL.length,wv]),{same,h:heals()-h0,S});
 rec('30 times dirty=true: the memory of pictures in use does not grow',live()-l0<15,{l0,l:live()});

 /* 2. no false alarm */
 const hb=heals(),Sb=S;
 for(const hz of ['flood','dark','ice','lightning','wind'])for(const t of ['dusk','lagoon','storm','snow'].filter(k=>TH[k])){where='haz '+hz+' '+t;isle(9,t,'clear',hz);play(3.2)}
 where='climb';setupStage(7,def(7,'dusk','climb','',{tall:true}));cut=null;play(3.2);
 where='forge';isle(9,'dusk','clear','',{forge:true});play(1.2);try{if(typeof forgeOpen==='function')forgeOpen()}catch(e){}play(2.2);FG=null;
 for(const k of Object.keys(MINI)){where='mini '+k;setupStage(+k);cut=null;play(1.2)}
 const jr={};
 for(let rep=0;rep<2;rep++)for(const k of JNL){where='journey '+k;const cas=!!JN[k].castle,from=def(18,'dusk');
  setupStage(18,from);cut=null;play(.3);
  if(cas)setupStage(NS,routeOpts(NS)[0]);else if(k==='jcGate')setupStage(+Object.keys(MINI)[0]);else setupStage(19,def(19,'dusk'));cut=null;
  window.__noCamp=0;scErr='';jnBegin(from,k);jr[k]=jnOn()?(scErr?'ERR '+scErr.slice(0,90):'ok'):'did not start '+scErr.slice(0,90);
  play(12,()=>!jnOn());if(scErr)jr[k]='ERR '+scErr.slice(0,120);window.__noCamp=1;cut=null;where='after '+k;play(2.4)}
 out.data.journeys=jr;
 rec('all '+JNL.length+' journeys start and run twice without an error',Object.values(jr).every(v=>v==='ok'),jr);
 where='win';isle(5);play(.5);const m0=mode;mode='win';play(2.5);mode=m0;
 where='title';mode='title';preview();play(2.5);
 rec('no repaint alarm and no change of scale in any of this (hazards, tower, forge, minis, journeys, win, title)',heals()===hb&&S===Sb,{n:heals()-hb,S,Sb});
 rec('no picture that was given back is drawn again',!ghost.length,ghost);
 out.data.zeroSizeMkCv=zero.slice(0,6);out.data.zeroN=zero.length;out.data.live=live();
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

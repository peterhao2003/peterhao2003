/* the black play field: cached layers that are lost or cannot be made must be painted again; old layers must give their memory back */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.race='sylph';SAVE.wf[3]=1;SAVE.wl=[3,0];save();startPlay();cut=null;
 let ts=1e6;const play=sec=>{for(let t=0;t<sec;t+=1/60){ts+=1000/60;frame(ts)}};
 const isle=(s,t,goal)=>{setupStage(s,{s,kind:'normal',goal:goal||'clear',th:t||'dusk',name:'Violet Reach',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];fade=0;P.x=300;P.y=G;P.on=true};
 const px=(x,y)=>{const d=g.getImageData(Math.round(x*S),Math.round(y*S),1,1).data;return d[0]+d[1]+d[2]};
 /* the mean of a 7 x 7 block of screen pixels: for the ledge, whose texture has grains a pixel wide */
 const pxm=(x,y)=>{const d=g.getImageData(Math.round(x*S)-3,Math.round(y*S)-3,7,7).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]+d[i+1]+d[i+2];return Math.round(s/49)};
 /* what the screen shows: sky, far hills, ground, the middle of the first ledge in view */
 const see=()=>{const p=PL.find(q=>q.x+q.w/2>cam+20&&q.x+q.w/2<cam+W-20&&!q.dead);return{sky:px(300,12),hill:px(400,350),ground:px(400,G+40),ledge:p?pxm(p.x+p.w/2-cam,p.y+16):99}};
 const lit=o=>o.sky>30&&o.hill>30&&o.ground>30&&o.ledge>30;
 /* the same picture: sky, hills and ground to the value; the ledge within a margin, because a ledge bobs by parts of a pixel. One pixel of
    it fell on a neighbouring grain of its texture now and then (the check failed in about one run of six, and once more by 70 against 60 in a
    full suite run on 2026-12-22), so the ledge is read as the mean of a block of pixels (pxm) */
 const same=(a,b)=>a.sky===b.sky&&a.hill===b.hill&&a.ground===b.ground&&Math.abs(a.ledge-b.ledge)<=60;
 const layers=()=>[groundCv,decorCv,grassCv,BGC&&BGC.far.cv,BGC&&BGC.h0&&BGC.h0.cv,BGC&&BGC.h1&&BGC.h1.cv,BGC&&BGC.cloud].concat(PL.map(p=>p.cv),PL.map(p=>p.gv)).filter(c=>c);
 const heals=()=>typeof kbHeals==='number'?kbHeals:0;

 /* 1. the browser throws the contents of the layers away */
 isle(19);play(1.5);const a0=see(),S0=S,h0=heals();rec('island 20 in dusk is painted to begin with',lit(a0),a0);
 const rs=[P.x,P.hp,P.st,enemies.length,PL.length,wv];
 layers().forEach(c=>{c.width=c.width});play(.05);const a1=see();
 rec('(the test really blanks the layers: the screen is black right after)',!lit(a1)&&a1.sky<30&&a1.ground<30,a1);
 play(3.5);const a2=see();
 rec('layers that lost their contents are painted again within 3.5 s',lit(a2),a2);
 rec('the picture is the same as before the loss',same(a2,a0),{a0,a2});
 rec('the scale and the game state are untouched by the repaint',S===S0&&JSON.stringify(rs)===JSON.stringify([P.x,P.hp,P.st,enemies.length,PL.length,wv]),{S,S0});
 /* 1b. only the sky is lost (an opaque layer) */
 BGC.far.cv.width=BGC.far.cv.width;play(12);const a3=see();rec('a lost sky alone is found by the round of single looks and painted again within 12 s',lit(a3),a3);
 /* 1c. the page comes back from another tab with lost layers */
 layers().forEach(c=>{c.width=c.width});T+=5;document.dispatchEvent(new Event('visibilitychange'));play(.2);const a4=see();rec('coming back to the page repaints lost layers at once',lit(a4),a4);

 /* 2. no false alarm: every theme, several islands and goals, 2.5 s each: nothing is ever repainted without need */
 const hb=heals();let bad=[];
 for(const t of Object.keys(TH))for(const [s,goal] of [[4,'clear'],[19,'survive'],[11,'rest']]){isle(s,t,goal);play(2.5);const o=see();if(o.ground<=30&&!TH[t].castle)bad.push([t,s,o])}
 setupStage(NS,routeOpts(NS)[0]);cut=null;play(2.5);
 rec('no repaint without need on any theme or in the castle',heals()===hb&&!bad.length,{n:heals()-hb,bad});

 /* 3. memory: 20 islands at a sharp scale. Pictures that were made and never given back (size never set small) */
 const all=[],ce=document.createElement.bind(document);document.createElement=function(t){const c=ce(t);if(String(t).toLowerCase()==='canvas')all.push(c);return c};
 const live=()=>Math.round(all.reduce((m,c)=>m+c.width*c.height*4,0)/1048576);
 Object.defineProperty(window,'devicePixelRatio',{value:2.5,configurable:true});fit();out.data.S=S;let peak=0;
 for(let s=0;s<20;s++){isle(s,Object.keys(TH)[s%8]);for(let i=0;i<6;i++){P.x=100+i*280;play(.25)}peak=Math.max(peak,live())}
 out.data.liveMB=live();out.data.peakMB=peak;out.data.canvases=all.length;
 rec('20 islands at scale '+S+': the layer pictures still alive stay under 120 MB (one island is about 35)',peak<120,{peak});

 /* 4. a browser with a canvas memory limit of 384 MB (WebKit style: over it a new picture stays blank and nothing can be drawn into it) */
 const gc=HTMLCanvasElement.prototype.getContext;let denied=0,LIMIT=384;
 HTMLCanvasElement.prototype.getContext=function(){if(this===cv||this.kbtOk||!all.includes(this))return gc.apply(this,arguments);
  if(live()>LIMIT){denied++;if(!this.kbtDud){this.kbtDud=ce('canvas');this.kbtDud.width=this.kbtDud.height=1}return gc.apply(this.kbtDud,arguments)}this.kbtOk=1;return gc.apply(this,arguments)};
 let firstBlack=0;for(let s=0;s<20;s++){isle(s,'dusk');play(2.2);if(!firstBlack&&!lit(see()))firstBlack=s+1}
 const a5=see();out.data.limit={denied,firstBlack,live:live(),S};
 rec('with a 384 MB canvas limit island 20 is still painted (base: black from about island 12)',lit(a5)&&!firstBlack,{a5,firstBlack,denied});
 /* 4b. garbage from elsewhere fills the limit: the game must fall back to a smaller scale and paint */
 const junk=[];for(let i=0;i<19;i++){const c=document.createElement('canvas');c.width=4000;c.height=1250;junk.push(c)}   /* 380 MB held by "someone else" */
 const S1=S,d1=denied,h1=heals();isle(19,'dusk');play(9);const a6=see();out.data.fallback={S1,S,live:live(),denied:denied-d1,heals:heals()-h1};
 rec('when the limit is nearly full the layers are made less sharp and painted (scale '+S1+' to '+S+')',lit(a6)&&S<S1,{a6,S,S1});
 junk.forEach(c=>{c.width=c.height=0});HTMLCanvasElement.prototype.getContext=gc;

 /* 5. the browser gives no context at all for a picture: no error, and painted when it can */
 let nul=3;HTMLCanvasElement.prototype.getContext=function(){if(this!==cv&&nul>0&&this.width>64){nul--;return null}return gc.apply(this,arguments)};
 let thr='';try{isle(19,'dusk');play(.2)}catch(e){thr=String(e)}
 play(6);const a7=see();HTMLCanvasElement.prototype.getContext=gc;
 rec('pictures without a context do not stop the game and are painted again',!thr&&lit(a7),{thr,a7});
 /* 6. the painter throws once: it is tried again */
 const bg=buildGround;let n=0;buildGround=function(){if(n++<1)throw new Error('kbt');return bg()};let thr2='';
 try{isle(19,'dusk');play(1)}catch(e){thr2=String(e)}buildGround=bg;const a8=see();
 rec('a layer painting that fails once is tried again',lit(a8),{thr2,a8});
 out.data.heals=heals();
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

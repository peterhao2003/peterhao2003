/* the signpost of the forest walk: every island name shows in full on its board (the picture is as wide as the two boards), every board
   of every signpost is the same length with the same letters (the owner: "make it so that these have a set size and text size as well"),
   the post stays at its place beside the path (JXF.SIGN), and the other boxes that name an island or a foe (the walk's card, the skip pill, the HUD's boss and island boxes) fit
   their texts. The test page has no web fonts, so it measures with Georgia; the game measures with whatever font it really draws with */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 const names=Array.from(new Set([].concat(Array.from(NAMES),TNAMES.lagoon||[],TNAMES.oqSea||[],typeof STN!=='undefined'?STN:[]))),N=names.length;
 const def=(s,t,name)=>({s,kind:'normal',goal:'clear',th:t,name,haz:'',chest:false,forge:false});
 /* every text painted while a walk starts: where it lands in its picture, in that picture's pixels, and whether it was squeezed */
 const CTX=CanvasRenderingContext2D.prototype,ft0=CTX.fillText;let log=null;
 CTX.fillText=function(t,x,y,mw){if(log){const m=this.getTransform(),w=this.measureText(String(t)).width,al=this.textAlign,dw=(mw===undefined?w:Math.min(w,mw))*m.a,px=m.a*x+m.e;
   log.push({t:String(t),cv:this.canvas,x0:al==='center'?px-dw/2:al==='right'||al==='end'?px-dw:px,dw,sq:mw===undefined||w<=mw?1:mw/w,f:this.font,mw})}return ft0.apply(this,arguments)};
 const c0=jxCam;let cm=null,posts=0;jxCam=function(z,cx,cy,sx,sy,a){if(!cm&&sx===W/2)cm=[z,cx];return c0(z,cx,cy,sx,sy,a)};
 const b0=blit;let bl=null;blit=function(c,x,y){if(bl&&cut&&c===cut.sign)bl.push(x);return b0.apply(this,arguments)};
 const bad={walk:[],edge:[],cut:[],sq:[],miss:[],post:[]},seen1=new Set(),seen2=new Set(),fonts=new Set(),lens=new Set(),wide2=new Set(),wide1=new Set(),tall=new Set();let walks=0,widest=0;
 const one=(n1,n2)=>{const from=def(18,'dusk',n2);setupStage(18,from);cut=null;setupStage(19,def(19,'dusk',n1));cut=null;
  log=[];window.__noCamp=0;jnBegin(from,'forest');window.__noCamp=1;const L=log;log=null;
  if(!jnOn()||cut.jn!=='forest'||!cut.sign){bad.walk.push([n1,n2]);cut=null;return}
  walks++;const c=cut.sign,px=c.width,py=c.height,d=c.getContext('2d').getImageData(0,0,px,py).data;let e=0;
  /* nothing of the boards may touch the left or right edge of the picture: there they would be cut */
  for(let y=0;y<py;y++)for(const x of [0,1,px-2,px-1])if(d[(y*px+x)*4+3]>0)e++;
  if(e)bad.edge.push([n1,n2,e]);widest=Math.max(widest,c.lw);
  const tx=L.filter(o=>o.cv===c),want=n2&&n2!==n1?[n1,n2]:[n1];for(const o of tx){fonts.add(o.f);lens.add(o.mw)}(want.length>1?wide2:wide1).add(c.lw);tall.add(c.height/(c.width/c.lw));
  for(const w of want){const o=tx.find(q=>q.t===w);if(!o){bad.miss.push([n1,n2,w]);continue}(w===n1?seen1:seen2).add(w);
   if(o.x0<0||o.x0+o.dw>px)bad.cut.push([w,Math.round(o.x0),Math.round(o.x0+o.dw),px]);if(o.sq<1)bad.sq.push([w,+o.sq.toFixed(3)])}
  if(tx.length!==want.length)bad.miss.push([n1,n2,tx.map(o=>o.t)]);
  /* the post stays at its place while the camera walks along and leans in: the first camera a picture sets says where that place is on the screen.
     Only every eighth walk, 32 moments from its start to its end */
  if(walks%8===1)for(let u=.02;u<.98;u+=.03){cut.t=u*cut.dur;bl=[];cm=null;draw();const x=bl[0];bl=null;if(x===undefined||!cm)continue;const at=x+cut.signX,ok=(JXF.SIGN-cm[1])*cm[0]+W/2;posts++;if(!(Math.abs(at-ok)<=1))bad.post.push([n1,u,x,cut.signX,ok])}
  cut=null};
 for(let i=0;i<N;i++)one(names[i],names[(i+7)%N]);
 one(names[0],names[0]);one(names[1],'');
 out.data.sign={walks,names:N,widest};
 rec('the forest walk starts with each island name ('+N+' names, each on both boards)',walks===N+2&&!bad.walk.length,{walks,bad:bad.walk});
 rec('every name is painted on its board, the way back only when it differs',!bad.miss.length&&seen1.size===N&&seen2.size===N,{miss:bad.miss.slice(0,6),s1:seen1.size,s2:seen2.size});
 rec('no board reaches the edge of its picture (nothing of it is cut)',!bad.edge.length,bad.edge.slice(0,8));
 rec('every name lies inside the picture',!bad.cut.length,bad.cut.slice(0,8));
 rec('no name is squeezed: every board is long enough for the longest name',!bad.sq.length,bad.sq.slice(0,8));
 rec('every board of every signpost has the same letters and the same length, and every signpost is the same size, on a tall post (130 or more; the owner: "make the big middle log taller")',fonts.size===1&&lens.size===1&&wide2.size===1&&wide1.size===1&&tall.size===1&&[...tall][0]>=130,{fonts:[...fonts],lens:[...lens],wide2:[...wide2],wide1:[...wide1],tall:[...tall]});
 out.data.posts=posts;rec('the post stays at its place as the camera moves',!bad.post.length&&posts>=3*Math.ceil(walks/8),{posts,bad:bad.post.slice(0,6)});
 /* the walk's card: the longest island line (an Endless isle), every goal, every mini boss and the longest hazard stay inside the card,
    clear of the two gold diamonds at its ends */
 {const long=names.reduce((a,b)=>b.length>a.length?b:a),hz=Object.keys(HZN).reduce((a,b)=>HZN[b].length>HZN[a].length?b:a),cards=[],badC=[],w0=wv;
  for(const goal of Object.keys(GOALS))if(goal!=='mini')cards.push({goal,kind:'elite',haz:hz});for(const m of MINIS)cards.push({goal:'mini',mini:m,kind:'mini',haz:''});
  for(const [i,c] of cards.entries()){CUR=Object.assign(def(19,'dusk',long),c);wv=i%2?NS+1+999:NS;const L=jnCardTxt(),s={t:2,dur:6,card:L,lay:{}};
   log=[];jnCard(s);const T2=log;log=null;const cv=s.lay.card;if(!cv){badC.push([c.goal,'no card']);continue}
   for(const o of T2.filter(q=>q.cv===cv)){const m=22*cv.width/cv.lw;if(o.x0<m||o.x0+o.dw>cv.width-m||o.sq<1)badC.push([o.t,Math.round(o.x0),Math.round(o.dw),cv.width])}}
  wv=w0;rec('the walk card fits its longest lines ('+cards.length+' cards, "'+long+'", Endless isle numbers)',!badC.length,badC.slice(0,6))}
 /* the skip pill (80 wide) holds "<key> skips" for every key it can name */
 {const c=document.createElement('canvas').getContext('2d');c.font='11px '+FB;const d0=SG.dflt,l0=SG.lab.enter,t0=SG.tiny.enter,badS=[];
  SG.dflt=false;for(const k of Object.keys(SGLAB).concat('a','m','w')){SG.lab.enter=sgLabel(k);SG.tiny.enter=sgLabel(k,1);const t=sgSkip(),w=c.measureText(t).width;if(w>74)badS.push([t,Math.round(w)])}
  SG.dflt=d0;SG.lab.enter=l0;SG.tiny.enter=t0;rec('the skip pill holds every key name',!badS.length,badS)}
 /* the HUD's top right: a boss's name never runs into the phase words, an island line is squeezed by at most 15% */
 {const c=document.createElement('canvas').getContext('2d'),wd=(f,t)=>{c.font=f;return c.measureText(t).width},badB=[];
  const foes=MINIS.map(m=>[EN[m].nm,'Phase 3 of 3']).concat([[EN.count&&EN.count.nm||'Count Carmine, the Velvet Vampire','Blood Shield']]);
  for(const [nm,r] of foes){const end=W-438+wd('700 14px '+FD,nm),st=W-18-wd('bold 11px '+FB,r);if(end>st-8)badB.push([nm,Math.round(end),Math.round(st)])}
  rec('every boss name keeps clear of the phase words',!badB.length,badB);
  const badI=[];for(const n of names)for(const t of ['Isle '+(NS+1)+' of '+(NS+1)+'  ·  '+n,'Endless isle 999  ·  '+n]){const w=wd('700 14px '+FD,t);if(284/w<.85)badI.push([t,+(284/w).toFixed(3)])}
  rec('every island line fits the island box (squeezed by at most 15%)',!badI.length,badI.slice(0,4))}
 CTX.fillText=ft0;blit=b0;jxCam=c0;
 rec('no error',!(window.__errs||[]).length,(window.__errs||[]).slice(0,3));
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();

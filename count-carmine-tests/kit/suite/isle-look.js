/* the isles in the look of the journeys (the owner: "i like how good the animations look so could you apply the graphics to the combat island", "make
   the grass less sloppy", "make it so that grass levels don't have to be grass, it can be moss or more"). The block iz paints every isle: the ground,
   the ledges and the backdrop, each once into a picture of its own. Checked on every theme, a flooded isle, a climb, a rest isle, the six arenas, the
   castle, the shore and the title: painted without an error and always the same (no Math.random), the floor and every ledge closed on top, nothing cut
   off, what stands on the isle keeps clear of the fire baskets, the wagon and the forge, every large picture is one kbLayers knows (so a lost one is
   painted again), the marks of the special ledges, the edge that breaks away and the shadows on the floor */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;cleanSave();save();startPlay();cut=null};
 const def=(s,t,o)=>Object.assign({s,kind:'normal',goal:'clear',th:t,name:'Test',haz:'',tall:false,chest:false,forge:false},o||{});
 const start=d=>{fresh();setupStage(d.s,d);cut=null;enemies=[];zones=[];eshots=[];gs.ev=null;fade=0;msg.l=0;P.x=300;P.y=G;P.on=true;P.vy=0;cam=0;camY=0};
 const paint=()=>{dirty=true;kbBuild()};
 const data=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 const hc=c=>{if(!c||!c.getContext)return '-';const d=data(c);let h=2166136261>>>0;for(let i=0;i<d.length;i+=3){h^=d[i];h=Math.imul(h,16777619)>>>0}return c.width+'x'+c.height+':'+h.toString(36)};
 const prints=()=>{const o={ground:hc(groundCv),castle:hc(castleCv)};PL.forEach((p,i)=>o['ledge '+i]=hc(p.cv));if(BGC)for(const k in BGC)o['bg '+k]=hc(BGC[k]&&BGC[k].cv||BGC[k]);if(ckIsle()&&ckCv){o.face=hc(ckCv.a);o.rim=hc(ckCv.rm)}return o};
 const diffs=(a,b)=>Object.keys(a).concat(Object.keys(b)).filter((k,i,l)=>l.indexOf(k)===i&&a[k]!==b[k]);
 /* the share of columns x0..x1 of a picture (its own units) with something solid in the rows y0..y1 */
 const closed=(c,x0,x1,y0,y1)=>{const k=c.width/(c.lw||c.width),X0=Math.round(x0*k),w=Math.round((x1-x0)*k),Y0=Math.round(y0*k),h=Math.max(1,Math.round((y1-y0)*k)),d=c.getContext('2d').getImageData(X0,Y0,w,h).data;let n=0;
  for(let x=0;x<w;x++){for(let y=0;y<h;y++)if(d[(y*w+x)*4+3]>200){n++;break}}return+(n/w).toFixed(3)};
 const topRow=c=>{const d=c.getContext('2d').getImageData(0,0,c.width,2).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>8)n++;return n};
 /* what stands on the isle: every painter of izThings notes its place */
 let put=[];const t0=izThings;izThings=function(M,r){const o=t0(M,r);for(const k in o){const f=o[k];o[k]=(x,y,a,q)=>{put.push([k,x]);return f(x,y,a,q)}}return o};
 for(const [k,n] of [['jxBrack','a fern'],['jxTuss','a tuft']]){const f=window[k];window[k]=function(x,y){if(y<0)put.push([n,x]);return f.apply(this,arguments)}}   /* the moss sets its ferns and tufts itself */
 /* the large pictures a frame draws straight onto the screen for the isle itself (drawBg and drawWorld: not the HUD, not the water's own sheet) */
 const big=()=>{const s=new Set(),P0=CanvasRenderingContext2D.prototype,d0=P0.drawImage,b0=drawBg,w0=drawWorld,v0=wtBack;let on=0;const inn=f=>function(){on++;try{return f.apply(this,arguments)}finally{on--}};drawBg=inn(b0);drawWorld=inn(w0);wtBack=function(){const o=on;on=0;try{return v0.apply(this,arguments)}finally{on=o}};
  P0.drawImage=function(c){if(on&&this.canvas===cv&&c&&c.getContext&&c.width/S>=280&&c.height/S>=60)s.add(c);return d0.apply(this,arguments)};try{draw()}finally{P0.drawImage=d0;drawBg=b0;drawWorld=w0;wtBack=v0}return[...s]};
 const mini=m=>+Object.keys(MINI).find(k=>MINI[k]===m);
 const CASES=FREE_TH.map((t,i)=>[t,def(3+i,t)]).concat([['a flooded isle',def(7,'lagoon',{haz:'flood'})],['a flooded meadow',def(3,'meadow',{haz:'flood'})],['a climb',def(8,'storm',{goal:'climb',tall:true,chest:true})],['a rest isle',def(10,'dusk',{goal:'rest',forge:true})],['an isle with a forge',def(6,'autumn',{forge:true})]],
  MINIS.map(m=>[MTH[m]+' ('+m+')',{s:mini(m),kind:'mini',goal:'mini',mini:m,th:MTH[m],name:MNM[m],haz:''}]),[['the castle',routeOpts(NS)[0]],['the shore',{s:9,kind:'oq',goal:'oq',th:'oqShore',name:'Shore',haz:'',tall:false,chest:false,forge:false,oq:1,oqOut:1}]]);
 const ms={},know=[];
 for(const [n,d] of CASES){let err='';put=[];start(d);const e0=(window.__errs||[]).length;let a,b;
  try{const T0=performance.now();paint();draw();ms[n]=Math.round(performance.now()-T0);a=prints();const th0=put.slice();paint();b=prints();put=th0}catch(e){err=String(e&&e.stack||e).slice(0,300)}
  const L=PL.filter(p=>!p.dead),up=groundCv?groundCv.oy||14:0;
  rec(n+': painted without an error, ground, backdrop and every ledge',!err&&!scErr&&(window.__errs||[]).length===e0&&!!groundCv&&(th.castle?!!castleCv:!!(BGC&&BGC.far))&&L.every(p=>p.cv),{err,scErr,e:(window.__errs||[]).slice(e0,e0+2)});if(err)continue;
  const df=diffs(a,b);rec(n+': painted again it is the same picture (nothing by chance)',!df.length,{df});
  rec(n+': the floor is closed from one end to the other',closed(groundCv,26,WW+22,up+3,up+13)>.995,{share:closed(groundCv,26,WW+22,up+3,up+13)});
  const cl=L.map(p=>closed(p.cv,16,p.w+12,14,22));rec(n+': every ledge is closed on top ('+L.length+')',cl.every(q=>q>.97),{cl});
  rec(n+': nothing that stands on the isle is cut off at the top',topRow(groundCv)===0,{n:topRow(groundCv)});
  const near=put.filter(([k,x])=>!izFree(x));rec(n+': what stands there keeps clear of the fire baskets, the wagon and the forge ('+put.length+' things)',!near.length,{near:near.slice(0,4)});
  const drawn=big(),lay=kbLayers(),miss=drawn.filter(c=>!lay.includes(c)).map(c=>Math.round(c.width/S)+'x'+Math.round(c.height/S));know.push([n,miss])}
 out.data.ms=ms;out.data.unknown=know.filter(q=>q[1].length);
 rec('every large picture a frame draws is one of kbLayers (a lost one is found and painted again)',know.every(q=>!q[1].length),out.data.unknown);
 rec('no isle takes longer than 1.5 s to paint, even in the slow test browser',Object.values(ms).every(v=>v<1500),ms);
 /* rules of the arenas: no loose rocks in the quarry (the Golem throws them), no graves in the marsh (the Necromancer raises from his own) */
 for(const [m,no] of [['golem',['rock','rocks']],['necro',['grave']]]){put=[];const d=CASES.find(q=>q[1].mini===m)[1];start(d);paint();const bad=put.filter(q=>no.includes(q[0]));rec(MNM[m]+': nothing stands there that could be taken for one of the boss\'s own ('+no+')',!bad.length,bad)}
 /* two isles of one theme are not the same picture */
 /* a thing's light and shade stay inside its shape: seen from above, no thing has a flat box round it (a broken column had one before the release) */
 {const box=[];for(const t of ['moon','meadow','grave']){start(def(5,t));paint();const M=IZM,O=izThings(M,jnR(3));for(const k in O){if(k==='heap'&&!M.T.lf)continue;const q=mkCv(160,120);onto(q[1],()=>{g.translate(80,110);O[k](0,0,.1,1)});const c=q[0],d=data(c),w=c.width,al=(x,y)=>d[(y*w+x)*4+3];
   let x0=w,x1=0,y0=c.height;for(let y=0;y<c.height;y+=1)for(let x=0;x<w;x+=1)if(al(x,y)>40){if(y<y0)y0=y;if(x<x0)x0=x;if(x>x1)x1=x}if(x1<=x0)continue;let run=0,n=0;const y=y0+3;for(let x=x0;x<=x1;x++){run=al(x,y)>40?run+1:0;n=Math.max(n,run)}const flat=n/(x1-x0);if(flat>.55&&k==='col')box.push([t,k,+flat.toFixed(2)])}}
  rec('a broken column ends in a jagged break: nothing is painted between its teeth',!box.length,box)}
 {start(def(3,'meadow'));paint();const a=hc(groundCv);start(def(5,'meadow'));wv=5;paint();rec('two meadows are not the same picture',a!==hc(groundCv))}
 /* the marks of the special ledges */
 {start(def(5,'meadow'));paint();const p=PL.find(q=>q.x<600),n={};const keep=[izShard,izSpring,izCrack];izShard=function(){n.move=(n.move||0)+1;return keep[0].apply(this,arguments)};izSpring=function(){n.bounce=(n.bounce||0)+1;return keep[1].apply(this,arguments)};izCrack=function(){n.fall=(n.fall||0)+1;return keep[2].apply(this,arguments)};
  const see=(o)=>{for(const q of PL){q.mvx=0;q.bo=0;q.cr=0}Object.assign(p,o);for(const k in n)delete n[k];draw();return JSON.stringify(n)};const r=[see({}),see({mvx:30}),see({bo:1}),see({cr:1})];[izShard,izSpring,izCrack]=keep;
  rec('blue crystals mark a moving ledge, mushroom caps a bouncing one, cracks one that falls, and a plain ledge has no mark',r.join()==='{},{"move":2},{"bounce":1},{"fall":1}',r)}
 /* the edge that breaks away: nothing of the ground left of it, the ground as before well right of it */
 {start(def(5,'meadow'));paint();const k=cv.width/W,X=cv.getContext('2d'),shot=()=>{DT=0;fade=0;shake=0;amb.length=0;P.x=650;P.y=G;cam=0;draw();return(x,y)=>{const d=X.getImageData(Math.round(x*k),Math.round(y*k),1,1).data;return[d[0],d[1],d[2]]}},far=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]);
  const Q=[];for(let x=100;x<230;x+=10)for(let y=G+6;y<G+40;y+=9)Q.push([x,y]);const R=[];for(let x=520;x<620;x+=10)for(let y=G+6;y<G+40;y+=9)R.push([x,y]);
  const f0=shot(),wL=Q.map(q=>f0(...q)),wR=R.map(q=>f0(...q));const kg=groundCv;groundCv=mkCv(8,8)[0];groundCv.oy=14;const f1=shot(),nL=Q.map(q=>f1(...q));groundCv=kg;GX0=300;const f2=shot(),eL=Q.map(q=>f2(...q)),eR=R.map(q=>f2(...q));const te=izTearX(0);let mv=0;for(let x=300;x<420;x+=1){GX0=x;const v=izTearX(0);if(v<x||v>x+28)mv++}GX0=0;
  const l=eL.filter((c,i)=>far(c,nL[i])>30).length,r=eR.filter((c,i)=>far(c,wR[i])>30).length;out.data.edge={l,r,n:Q.length,te};
  rec('left of the breaking edge no ground is left, right of it the ground stands as before',wL.some((c,i)=>far(c,nL[i])>60)&&l===0&&r<=2,{l,r});
  rec('the torn earth never reaches left of the edge and at most 28 px right of it',mv===0,{mv})}
 /* the shadow of a jumper lies on the floor below, smaller the higher the jump; none over a pit */
 {start(def(5,'meadow'));const e0=g.ellipse;let l=[];g.ellipse=function(x,y,w){l.push([Math.round(x),Math.round(y),+w.toFixed(1)]);return e0.apply(this,arguments)};const at=(x,y)=>{l=[];izShade(x,y,15,.25);return l[0]||null};PL=[{x:500,y:G-90,w:120,h:20}];
  const r=[at(300,G),at(300,G-130),at(560,G-200),at(560,G-40),at(-60,G-20)];GX0=250;r.push(at(200,G-20));GX0=0;delete g.ellipse;
  rec('the shadow lies on the floor or the ledge under the jumper, is smaller the higher the jump, and there is none over a pit',r[0][1]===G+2&&r[0][2]===15&&r[1][1]===G+2&&r[1][2]<9&&r[2][1]===G-88&&r[3][1]===G+2&&r[4]===null&&r[5]===null,r)}
 /* the title */
 {fresh();toTitle();let e='';put=[];try{paint();draw()}catch(x){e=String(x)}rec('the title is painted without an error, without a hearth or a wagon',!e&&!izRest()&&!!groundCv&&groundCv.oy===120   /* 74 until live131: the lamps are taller now */,{e,oy:groundCv&&groundCv.oy})}
 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

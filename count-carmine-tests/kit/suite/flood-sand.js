/* an island with water on it has sand and sea grass in place of grass (the owner asked: "if the level has water, it will not have normal grass but
   sand and seagrass"): sand on the sea floor and on the ledges, clumps of sea grass and corals on the floor behind the fighters, a few tufts of beach
   grass on the dry ledges. Since the isles were painted anew (block iz) the lagoon is a beach also without water; a land theme that floods gets the
   sand too, and has its moss again without water. The ocean keeps its own floor. Reads the painted layers, which have no water flicker */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{zlShade=()=>null;   /* the scenery's shade (block zl, since live131) is left off here: this test reads the painters' own colours; the shade has isle-sizes-light.js */

 window.__noCamp=1;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;cleanSave();save();startPlay();cut=null};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 /* a flooded option as wtRoute makes it */
 const flood=(s,goal)=>Object.assign(def(s,goal,'lagoon','flood'),{name:TNAMES.lagoon[0]});
 const sandy=()=>izWet()&&izMood().T.cv==='sand';
 /* paint the island's layers and every ledge's own picture */
 const paint=()=>{dirty=true;kbBuild();cam=0};
 const isle=d=>{fresh();setupStage(d.s,d);cut=null;gs.ev=null;enemies=[];paint()};
 /* pixels of a cached picture, in its own units (the picture is S times larger) */
 const pix=(c,x,y,w,h)=>{const k=c.width/(c.lw||c.width);return c.getContext('2d').getImageData(Math.round(x*k),Math.round(y*k),Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))).data};
 const kind=(r,g,b,a)=>a<200?0:(r>g&&g>b&&r-b>40)?'sand':(g>r+12&&g>=b-10)?'green':'other';
 const share=d=>{const n={sand:0,green:0,all:0};for(let i=0;i<d.length;i+=4){const k=kind(d[i],d[i+1],d[i+2],d[i+3]);if(!k)continue;n.all++;if(k!=='other')n[k]++}
  return{sand:+(n.sand/Math.max(1,n.all)).toFixed(3),green:+(n.green/Math.max(1,n.all)).toFixed(3),n:n.all}};
 /* the ground's path and upper edge (groundCv is painted 24 left of the island, its floor line lies oy down) and the top of a ledge (14 and 14) */
 const capG=()=>share(pix(groundCv,40,groundCv.oy+1,WW-40,14));
 const capL=p=>share(pix(p.cv,20,14,Math.max(8,p.w-12),5));
 /* what stands on the isle: how many of each kind */
 let put={};const t0=izThings;izThings=function(M,r){const o=t0(M,r);for(const k in o){const f=o[k];o[k]=function(){put[k]=(put[k]||0)+1;return f.apply(this,arguments)}}return o};let ribs=0;const r0=izRib;izRib=function(){ribs++;return r0.apply(this,arguments)};
 const grow=()=>{put={};ribs=0;paint();return{ribs,sgr:put.sgr||0,reef:put.reef||0,tuss:put.tuss||0,fern:put.fern||0,lamp:put.lamp||0}};

 /* 1. the four goals a lagoon can have, built as wtRoute builds them */
 for(const g0 of wtGoals){isle(flood(7,g0));const L=PL.filter(p=>!p.dead&&p.cv),cg=capG(),cl=L.map(capL),gr=grow();
  out.data[g0]={cg,cl:cl.slice(0,2),gr};
  rec(g0+': the island has water and the sand look is on',wtY()===wtLv&&sandy()===true,{wtY:wtY(),sandy:sandy()});
  rec(g0+': the sea floor is sand, no grass on the path',cg.sand>.6&&cg.green<.06,cg);
  rec(g0+': every ledge top is sand, hardly any grass ('+L.length+' ledges)',L.length>0&&cl.every(q=>q.sand>.55&&q.green<.36),cl);
  rec(g0+': sea grass and corals grow on the floor, nothing of the land and no lamp under water',gr.ribs>=30&&gr.sgr>=6&&gr.reef>=3&&!gr.fern&&!gr.lamp,gr)}
 isle(def(7,'clear','meadow','flood'));
 {const cg=capG(),gr=grow();rec('a land theme that floods (the Admin tab can make one) gets the sand look too',wtY()===wtLv&&sandy()===true&&cg.sand>.6&&cg.green<.06&&gr.ribs>=30&&!gr.fern,{cg,gr})}

 /* 2. what grows on the floor shows through the water in a frame, behind the fighters: the screen over the floor changes where it is drawn */
 {isle(flood(7,'clear'));P.x=400;P.y=G;cam=0;const k=cv.width/W,x=cv.getContext('2d'),y0=Math.round((G-34)*k),hh=Math.round(24*k),grab=()=>{amb.length=0;draw();return x.getImageData(0,y0,cv.width,hh).data};DT=0;fade=0;flash=0;const a=grab(),keep=groundCv;const p=mkCv(8,8)[0];p.oy=14;groundCv=p;const b=grab();groundCv=keep;const a2=grab();let n=0,m=0;
  for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-a2[i])+Math.abs(a[i+1]-a2[i+1])+Math.abs(a[i+2]-a2[i+2])>=8)continue;m++;if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>=40)n++}
  const v={seen:+(n/Math.max(1,m)).toFixed(4),m};out.data.vis=v;rec('in a frame the sea grass and the corals stand out over the floor',v.seen>=.12&&v.seen<.9,v)}

 /* 3. islands without water: a land theme has its moss again, the lagoon and the shore after the ocean are a beach with dune grass (no sea grass) */
 isle(def(7,'clear','meadow'));{const cg=capG(),gr=grow(),L=PL.filter(p=>!p.dead&&p.cv),cl=L.map(capL);out.data.land={cg,gr,cl:cl.slice(0,2)};rec('the meadow without water: moss, no sand, no sea grass',wtY()===null&&!izWet()&&cg.sand<.12&&cg.green>.5&&!gr.sgr&&!gr.ribs&&cl.every(q=>q.green>.5&&q.sand<.1),{cg,gr,cl})}
 for(const [nm,d] of [['the lagoon without water',def(7,'clear','lagoon','')],['a lagoon whose flood goal has no water (a chase)',def(7,'chase','lagoon','flood')],['the shore after the ocean',{s:9,kind:'oq',goal:'oq',th:'oqShore',name:'Shore',haz:'',tall:false,chest:false,forge:false,oq:1,oqOut:1}]]){
  isle(d);const gr=grow(),cg=capG();out.data[nm]={cg,gr};rec(nm+': no water, a beach, no sea grass',wtY()===null&&!izWet()&&cg.sand>.6&&!gr.sgr&&!gr.reef,{cg,gr})}

 /* 6. flooded, land, flooded in one run: the layers are painted again each time */
 fresh();const seq=[];for(const d of [flood(7,'clear'),def(8,'clear','meadow'),flood(9,'survive')]){setupStage(d.s,d);cut=null;enemies=[];paint();const c=capG();seq.push(c.sand>.6?'sand':c.sand<.12?'moss':'?')}
 rec('flooded, land, flooded: sand, moss, sand',seq.join()==='sand,moss,sand',{seq});

 /* 7. quitting to the title from a flooded island, then continuing the run */
 fresh();setupStage(7,flood(7,'totems'));cut=null;arrived();paint();toTitle();dirty=true;kbBuild();const tS=sandy(),tC=capG();
 resumeRun();cut=null;enemies=[];paint();const rS=sandy(),rC=capG(),rL=PL.filter(p=>!p.dead&&p.cv).map(capL);
 rec('the title after a flooded island has no sand',tS!==true&&tC.sand<.12,{tS,tC});
 rec('a continued run on a flooded island has its sand again',mode==='play'&&CUR.haz==='flood'&&rS===true&&rC.sand>.6&&rC.green<.06&&rL.length>0&&rL.every(q=>q.sand>.55),{rS,rC,rL:rL.slice(0,2)});

 /* 8. the ocean paints its own floor: the sand look stays off there */
 window.__oqOn=1;fresh();setupStage(OQ_AT-1,oqDef(1));cut=null;paint();
 rec('the ocean keeps its own sea floor',oqIn()&&oqvSea()&&sandy()!==true&&!oqErr,{oqIn:oqIn(),sea:oqvSea(),sandy:sandy(),oqErr});
 window.__oqOn=0;

 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

/* an island with water on it has sand and sea grass in place of grass (the owner asked: "if the level has water, it will not have normal grass but
   sand and seagrass"): sand on the sea floor and on the ledges, sea grass in clumps on the floor (drawn in front of the deep water layer, so it shows),
   sparse pale beach grass on the dry ledges, the palms on sandy islets. Islands without water (land themes, the lagoon without water, the shore after
   the ocean, the title) keep their grass, and the ocean keeps its own floor. Reads the cached layers, which have no water flicker */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;cleanSave();save();startPlay();cut=null};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 /* a flooded option as wtRoute makes it */
 const flood=(s,goal)=>Object.assign(def(s,goal,'lagoon','flood'),{name:TNAMES.lagoon[0]});
 const sandy=()=>typeof wtSand==='function'?!!wtSand():'no wtSand';
 /* paint the island's layers and every ledge's own two pictures, as drawPlat makes them */
 const paint=()=>{dirty=true;kbBuild();for(const p of PL){cam=clamp(p.x-200,0,Math.max(0,WW-W));drawPlat(p,false)}cam=0};
 const isle=d=>{fresh();setupStage(d.s,d);cut=null;gs.ev=null;enemies=[];paint()};
 /* pixels of a cached picture, in its own units (the picture is S times larger) */
 const pix=(c,x,y,w,h)=>{const k=c.width/(c.lw||c.width);return c.getContext('2d').getImageData(Math.round(x*k),Math.round(y*k),Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))).data};
 const kind=(r,g,b,a)=>a<200?0:(r>g&&g>b&&r-b>40)?'sand':(g>r+12&&g>=b-10)?'green':'other';
 const share=d=>{const n={sand:0,green:0,all:0};for(let i=0;i<d.length;i+=4){const k=kind(d[i],d[i+1],d[i+2],d[i+3]);if(!k)continue;n.all++;if(k!=='other')n[k]++}
  return{sand:+(n.sand/Math.max(1,n.all)).toFixed(3),green:+(n.green/Math.max(1,n.all)).toFixed(3),n:n.all}};
 /* the cap's rows: the ground (groundCv is painted 24 left of the island and 14 above the floor) and a ledge (rockCv: 12 and 12) */
 const capG=()=>share(pix(groundCv,40,13,WW-40,8));
 const capL=p=>share(pix(p.cv,16,11,Math.max(8,p.w-8),8));
 /* a strip that sways: the share of its columns with anything in them, the tallest blade, the share of pale yellow-green (beach grass) */
 const strip=c=>{const k=c.width/c.lw,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height;let cols=0,top=h,pale=0,op=0;
  for(let x=0;x<w;x++){let any=0;for(let y=0;y<h;y++){const i=(y*w+x)*4;if(d[i+3]>60){any=1;op++;if(y<top)top=y;if(d[i+1]-d[i+2]>60&&d[i]>100)pale++}}cols+=any}
  return{cov:+(cols/w).toFixed(3),h:+((GH-2)-top/k).toFixed(1),pale:+(pale/Math.max(1,op)).toFixed(3)}};

 /* 1. the four goals a lagoon can have, built as wtRoute builds them */
 for(const g0 of wtGoals){isle(flood(7,g0));const L=PL.filter(p=>!p.dead&&p.cv),cg=capG(),cl=L.map(capL),sg=strip(grassCv),lg=L.map(p=>strip(p.gv));
  out.data[g0]={cg,cl:cl.slice(0,2),sg,lg:lg.slice(0,2)};
  rec(g0+': the island has water and the sand look is on',wtY()===wtLv&&sandy()===true,{wtY:wtY(),sandy:sandy()});
  rec(g0+': the sea floor is sand, no grass',cg.sand>.7&&cg.green<.02,cg);
  rec(g0+': every ledge top is sand, no grass ('+L.length+' ledges)',L.length>0&&cl.every(q=>q.sand>.7&&q.green<.02),cl);
  rec(g0+': sea grass on the floor: clumps with sand between them, taller than grass',sg.cov>.25&&sg.cov<.6&&sg.h>=17,sg);
  rec(g0+': beach grass on the ledges: sparse and pale',lg.length>0&&lg.every(q=>q.cov>.05&&q.cov<.6&&q.pale>.6),lg)}
 isle(def(7,'clear','meadow','flood'));
 {const cg=capG(),sg=strip(grassCv);rec('a land theme that floods (the Admin tab can make one) gets the sand look too',wtY()===wtLv&&sandy()===true&&cg.sand>.7&&cg.green<.02&&sg.cov<.6,{cg,sg})}

 /* 2. the lagoon's palms stand on sandy islets when the island has water, on grass when it has none */
 const palm=()=>{const p=mkCv(200,236);onto(p[1],()=>{g.translate(0,222);wtPalm(100,1,RNG(5),wtLv-G)});const c=p[0];
  const a=pix(c,80,131,12,3),b=pix(c,108,131,12,3),d=new Uint8ClampedArray(a.length+b.length);d.set(a);d.set(b,a.length);return share(d)};
 isle(flood(7,'clear'));const pw=palm();
 isle(def(7,'clear','lagoon',''));const pd=palm();
 out.data.palm={wet:pw,dry:pd};
 rec('a palm on a flooded island stands on sand',pw.sand>.7&&pw.green<.05,pw);
 rec('a palm on a lagoon without water keeps its grass',pd.green>.7,pd);

 /* 3. the order: on a flooded island the deep water layer first, then the sea grass; on land just the grass */
 const order=()=>{const o=[],dg=drawGrass,wb=wtBack;drawGrass=function(c){if(c===grassCv)o.push('grass');return dg.apply(this,arguments)};
  wtBack=function(){o.push('back');return wb.apply(this,arguments)};try{draw()}finally{drawGrass=dg;wtBack=wb}return o.join(',')};
 isle(flood(7,'clear'));P.x=400;P.y=G;const o1=order();
 isle(def(7,'clear','meadow'));P.x=400;P.y=G;const o2=order();
 rec('flooded: the deep water layer is drawn first, the sea grass in front of it',o1==='back,grass',{o1});
 rec('land: the grass alone, no water layer',o2==='grass',{o2});

 /* 4. in a real frame the sea grass shows: the screen along the floor changes where it is drawn (time held still, no new bubbles;
    a pixel that changes between two draws with the grass is left out) */
 const vis=()=>{const k=cv.width/W,y0=Math.round((G-24-camY)*k),hh=Math.round(24*k),x=cv.getContext('2d'),keep=grassCv,grab=()=>{draw();return x.getImageData(0,y0,cv.width,hh).data};
  DT=0;fade=0;flash=0;const a=grab();grassCv=null;const b=grab();grassCv=keep;const a2=grab();let n=0,m=0;
  for(let i=0;i<a.length;i+=4){const st=Math.abs(a[i]-a2[i])+Math.abs(a[i+1]-a2[i+1])+Math.abs(a[i+2]-a2[i+2]);if(st>=8)continue;m++;
   if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>=90)n++}return{seen:+(n/Math.max(1,m)).toFixed(4),m}};
 isle(flood(7,'clear'));P.x=400;P.y=G;cam=0;const v=vis();out.data.vis=v;
 rec('in a frame the sea grass stands out along the floor',v.seen>=.05,v);

 /* 5. islands without water keep their grass */
 for(const [nm,d] of [['meadow',def(7,'clear','meadow')],['the lagoon without water',def(7,'clear','lagoon','')],['a lagoon whose flood goal has no water (a chase)',def(7,'chase','lagoon','flood')]]){
  isle(d);const cg=capG(),sg=strip(grassCv),L=PL.filter(p=>!p.dead&&p.cv),cl=L.map(capL);out.data[nm]={cg,sg,cl:cl.slice(0,2)};
  rec(nm+': no water, the grass as before',wtY()===null&&sandy()!==true&&cg.green>.5&&cg.sand<.05&&sg.cov>.65&&cl.every(q=>q.green>.5),{cg,sg,cl})}
 isle({s:9,kind:'oq',goal:'oq',th:'oqShore',name:'Shore',haz:'',tall:false,chest:false,forge:false,oq:1,oqOut:1});
 {const cg=capG();rec('the shore after the ocean has no water: grass',wtY()===null&&sandy()!==true&&cg.green>.5,{cg})}

 /* 6. flooded, land, flooded in one run: the layers are painted again each time */
 fresh();const seq=[];for(const d of [flood(7,'clear'),def(8,'clear','meadow'),flood(9,'survive')]){setupStage(d.s,d);cut=null;enemies=[];paint();const c=capG();seq.push(c.sand>.7?'sand':c.green>.5?'grass':'?')}
 rec('flooded, land, flooded: sand, grass, sand',seq.join()==='sand,grass,sand',{seq});

 /* 7. quitting to the title from a flooded island, then continuing the run */
 fresh();setupStage(7,flood(7,'totems'));cut=null;arrived();paint();toTitle();dirty=true;kbBuild();const tS=sandy(),tC=capG();
 resumeRun();cut=null;enemies=[];paint();const rS=sandy(),rC=capG(),rL=PL.filter(p=>!p.dead&&p.cv).map(capL);
 rec('the title after a flooded island has no sand',tS!==true&&tC.sand<.05,{tS,tC});
 rec('a continued run on a flooded island has its sand again',mode==='play'&&CUR.haz==='flood'&&rS===true&&rC.sand>.7&&rC.green<.02&&rL.length>0&&rL.every(q=>q.sand>.7),{rS,rC,rL:rL.slice(0,2)});

 /* 8. the ocean paints its own floor: the sand look stays off there */
 window.__oqOn=1;fresh();setupStage(OQ_AT-1,oqDef(1));cut=null;paint();
 rec('the ocean keeps its own sea floor',oqIn()&&oqvSea()&&sandy()!==true&&!oqErr,{oqIn:oqIn(),sea:oqvSea(),sandy:sandy(),oqErr});
 window.__oqOn=0;

 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

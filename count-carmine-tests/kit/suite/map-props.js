/* more details on every map (the owner: "add more details to all maps"). Each of the 8 normal themes gets a landmark behind its trees (a
   windmill, a ruined arch, a barn, a cottage, a broken watchtower, a log cabin, a cottage with lit windows) and small props in the gaps
   between the trees (mdBack and mdProps, painted into the scenery strip). Checked for each theme, and on the title: the landmark and the props
   are there, nothing else changes (the ground, the grass, the sky strips, the ledges), nothing is cut off at the top of the strip, the same
   island always gets the same things, and a flooded island keeps its sea look and a climb its rock face (no details on either) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;
 const has=typeof mdBack==='function'&&typeof mdProps==='function'&&typeof mdLmk==='function';
 rec('the map details are in the game (mdBack, mdProps, mdLmk)',has);
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;cleanSave();save();startPlay();cut=null};
 const def=(s,t,haz)=>({s,kind:'normal',goal:'clear',th:t,name:'Test',haz:haz||'',tall:false,chest:false,forge:false});
 const hc=c=>{if(!c||!c.getContext)return '-';const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=2166136261>>>0;for(let i=0;i<d.length;i++){h^=d[i];h=Math.imul(h,16777619)>>>0}return c.width+'x'+c.height+':'+h.toString(36)};
 const px=c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data;
 /* paint the island again (as a heal would) and read the scenery strip; the other layers by their fingerprints */
 const build=()=>{dirty=true;kbBuild();buildBg();PL.forEach(p=>drawPlat(p,false));
  const o={ground:hc(groundCv),grass:hc(grassCv),pl:PL.map(p=>hc(p.cv)+'/'+hc(p.gv)).join(' ')};for(const k of Object.keys(BGC).sort()){const v=BGC[k];o['bg.'+k]=hc(v&&v.cv||v)}
  return{d:px(decorCv),w:decorCv.width,h:decorCv.height,k:decorCv.width/decorCv.lw,o}};
 const nd=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i+3]-b[i+3])>8||Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24)n++;return n};
 /* changed pixels inside world columns x0..x1 (rows of the whole strip) */
 const ndX=(A,B,x0,x1)=>{let n=0;const k=A.k,c0=Math.max(0,Math.floor(x0*k)),c1=Math.min(A.w,Math.ceil(x1*k));for(let y=0;y<A.h;y++)for(let x=c0;x<c1;x++){const i=(y*A.w+x)*4,a=A.d,b=B.d;
  if(Math.abs(a[i+3]-b[i+3])>8||Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24)n++}return n};
 const top=A=>{let n=0;for(let i=0;i<A.w*2*4;i+=4)if(A.d[i+3]>8)n++;return n};
 const same=(a,b)=>{if(a.length!==b.length)return false;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return false;return true};
 const sameO=(a,b)=>Object.keys(a).every(k=>a[k]===b[k])&&Object.keys(b).every(k=>a[k]===b[k]);
 const ALL=()=>{const sv={b:mdBack,p:mdProps};
  const D1=build();mdBack=()=>{};const D2=build();mdBack=sv.b;mdProps=()=>{};const D3=build();mdBack=()=>{};const D0=build();mdBack=sv.b;mdProps=sv.p;const D1b=build();
  const lm=mdLmk();return{D0,D1,D2,D3,D1b,lm}};
 if(has){
  for(const t of FREE_TH){fresh();setupStage(4,def(4,t));cut=null;
   const {D0,D1,D2,D3,D1b,lm}=ALL(),land=nd(D1.d,D2.d),landAt=ndX(D1,D2,lm.x-lm.w-60,lm.x+lm.w+60),props=nd(D1.d,D3.d),all=nd(D1.d,D0.d);
   out.data[t]={k:mdTh(),land,landAt,props,all,top:top(D1),lx:Math.round(lm.x)};
   rec(t+': a landmark stands behind the trees, where mdLmk puts it',mdTh()===t&&land>=700&&landAt>=land*.95,out.data[t]);
   rec(t+': props stand in the gaps between the trees, all along the island',props>=2500&&ndX(D1,D3,0,WW/2)>=600&&ndX(D1,D3,WW/2,WW)>=600,out.data[t]);
   rec(t+': only the scenery strip changes: ground, grass, sky strips and ledges are the same without the details',sameO(D1.o,D0.o),{with:D1.o,without:D0.o});
   rec(t+': nothing is cut off at the top of the strip',top(D1)===0,{top:top(D1)});
   rec(t+': painted again, the same island gets exactly the same details (no rnd)',same(D1.d,D1b.d))}
  /* the title (th is TTH, a copy of dusk; CUR is the reset meadow) */
  fresh();toTitle();{const {D0,D1,D2,D3}=ALL(),land=nd(D1.d,D2.d),props=nd(D1.d,D3.d);out.data.title={k:mdTh(),land,props,cur:CUR.th};
   rec('the title has the dusk details too (its theme is a copy of dusk)',mdTh()==='dusk'&&land>=700&&props>=1500&&sameO(D1.o,D0.o),out.data.title)}
  /* a flooded island: its sea look (sand, sea grass), no props on the drowned ground */
  fresh();setupStage(4,def(4,'meadow','flood'));cut=null;{const {D0,D1}=ALL();out.data.flood={on:mdOn(),all:nd(D1.d,D0.d)};
   rec('a flooded island gets no props (it keeps its sea look)',!mdOn()&&nd(D1.d,D0.d)===0,out.data.flood)}
  /* islands without the strip's details: the lagoon (its own scenery), the castle, an arena */
  for(const t of ['lagoon','castle','volcano']){fresh();setupStage(4,def(4,t));cut=null;rec(t+': no map details there (its own scenery)',!mdOn(),{t,k:mdTh()})}
  /* a climb: its rock face covers the strip, so it gets none either (the strip stays as it was) */
  fresh();setupStage(8,Object.assign(def(8,'meadow'),{goal:'climb',tall:true,chest:true}));cut=null;{const {D0,D1}=ALL();out.data.climb={on:mdOn(),all:nd(D1.d,D0.d)};
   rec('a climb island gets no map details (its rock face covers the strip)',!mdOn()&&nd(D1.d,D0.d)===0,out.data.climb)}
 }
 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

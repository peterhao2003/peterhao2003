/* more details on every map (the owner: "add more details to all maps"). Each of the 8 normal themes gets a landmark behind its trees (a
   windmill, a ruined arch, a barn, a cottage, a broken watchtower, a log cabin, a cottage with lit windows) and small props in the gaps
   between the trees (mdBack and mdProps, painted into the scenery strip). Checked for each theme, and on the title: the landmark and the props
   are there, nothing else changes (the ground, the grass, the sky strips, the ledges), nothing is cut off at the top of the strip, no prop
   stands taller than MDH (so none seems to stand on a low ledge), the same island always gets the same things, and a flooded island keeps its sea look and a climb its rock face (no details on either).
   The six mini-boss arenas get their own (arDecor: a landmark under the high ledge and props along the floor), checked on each real arena below */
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
 /* how high the props reach, in px above the ground line (strip row 222): glows left out (a halo is light, not a thing) and bare trees painted
    aside (they are trees, like the old ones behind the ledges; their random draws still happen, so it is the real island) */
 const SC=document.createElement('canvas').getContext('2d');
 const reach=()=>{const sv={h:halo,d:mdDead,p:mdProps};let A,B;halo=()=>{};mdDead=function(){const a=arguments;onto(SC,()=>sv.d.apply(null,a))};
  try{A=build();mdProps=()=>{};B=build()}finally{halo=sv.h;mdDead=sv.d;mdProps=sv.p}
  let y0=-1;for(let y=0;y<A.h&&y0<0;y++)for(let x=0;x<A.w;x++){const i=(y*A.w+x)*4,a=A.d,b=B.d;
   if(Math.abs(a[i+3]-b[i+3])>8||Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24){y0=y;break}}
  return y0<0?0:+(222-y0/A.k).toFixed(1)};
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
   rec(t+': painted again, the same island gets exactly the same details (no rnd)',same(D1.d,D1b.d));
   const hi=reach();out.data[t].reach=hi;
   rec(t+': no prop stands taller than MDH (72 px), under the lowest ledges (80 px up), so none seems to stand on a ledge',typeof MDH==='number'&&MDH<=72&&hi<=MDH+1.5,{reach:hi,MDH:typeof MDH==='number'?MDH:'missing'})}
  /* the title (th is TTH, a copy of dusk; CUR is the reset meadow) */
  fresh();toTitle();{const {D0,D1,D2,D3}=ALL(),land=nd(D1.d,D2.d),props=nd(D1.d,D3.d);out.data.title={k:mdTh(),land,props,cur:CUR.th};
   rec('the title has the dusk details too (its theme is a copy of dusk)',mdTh()==='dusk'&&land>=700&&props>=1500&&sameO(D1.o,D0.o),out.data.title)}
  /* a flooded island: its sea look (sand, sea grass), no props on the drowned ground */
  fresh();setupStage(4,def(4,'meadow','flood'));cut=null;{const {D0,D1}=ALL();out.data.flood={on:mdOn(),all:nd(D1.d,D0.d)};
   rec('a flooded island gets no props (it keeps its sea look)',!mdOn()&&nd(D1.d,D0.d)===0,out.data.flood)}
  /* islands without the strip's details: the lagoon (its own scenery), the castle; an arena gets its own instead (checked below) */
  for(const t of ['lagoon','castle','volcano']){fresh();setupStage(4,def(4,t));cut=null;rec(t+(t==='volcano'?': not the normal islands\' details (an arena gets its own, checked below)':': no map details there (its own scenery)'),!mdOn(),{t,k:mdTh()})}
  /* a climb: its rock face covers the strip, so it gets none either (the strip stays as it was) */
  fresh();setupStage(8,Object.assign(def(8,'meadow'),{goal:'climb',tall:true,chest:true}));cut=null;{const {D0,D1}=ALL();out.data.climb={on:mdOn(),all:nd(D1.d,D0.d)};
   rec('a climb island gets no map details (its rock face covers the strip)',!mdOn()&&nd(D1.d,D0.d)===0,out.data.climb)}
 }
 /* the mini-boss arenas (arDecor), each on its real island: a landmark under the high ledge and props along the floor; only the strip changes;
    nothing near the braziers; no prop taller than MDH; the landmark clear of the ledges' rock (a ledge's rock hangs at most 51 px under its
    top, rockCv), but the willow, a tree, may pass behind a ledge and stays 10 px under its top; the same arena always gets the same; and in
    the real game loop the strip is painted once and kept (no heal) */
 const hasA=typeof arDecor==='function'&&typeof arOn==='function'&&typeof arLmk==='function'&&typeof ARP==='object';
 rec('the arena details are in the game (arDecor, arOn, arLmk, ARP)',hasA);
 const fp=()=>{dirty=true;kbBuild();buildBg();PL.forEach(p=>drawPlat(p,false));
  const o={ground:hc(groundCv),grass:hc(grassCv),pl:PL.map(p=>hc(p.cv)+'/'+hc(p.gv)).join(' ')};for(const k of Object.keys(BGC).sort()){const v=BGC[k];o['bg.'+k]=hc(v&&v.cv||v)}return o};
 /* the highest changed row of A against B, in px above the ground line (strip row 222), and the world columns the changes span */
 const hiCh=(A,B)=>{let y0=-1,x0=1e9,x1=-1;for(let y=0;y<A.h;y++)for(let x=0;x<A.w;x++){const i=(y*A.w+x)*4,a=A.d,b=B.d;
   if(Math.abs(a[i+3]-b[i+3])>8||Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24){if(y0<0)y0=y;x0=Math.min(x0,x);x1=Math.max(x1,x)}}
  return{h:y0<0?0:+(222-y0/A.k).toFixed(1),x0:x0/A.k,x1:(x1+1)/A.k}};
 const opaqueX=(A,x0,x1)=>{let n=0;const k=A.k,c0=Math.max(0,Math.floor(x0*k)),c1=Math.min(A.w,Math.ceil(x1*k));for(let y=0;y<A.h;y++)for(let x=c0;x<c1;x++)if(A.d[(y*A.w+x)*4+3]>8)n++;return n};
 const TREE={grave:1};
 if(hasA){requestAnimationFrame=()=>0;
  for(const mini of MINIS){const st=+Object.keys(MINI).find(k=>MINI[k]===mini),t=MTH[mini];
   fresh();setupStage(st,{s:st,kind:'mini',goal:'mini',mini,th:t,name:MNM[mini],haz:''});cut=null;
   const sv={b:arBack,p:arProps,o:arOn};let A1,A2,A3,A1b,o0,off,lm,on,at;
   try{A1=build();on=arOn();at=arTh();lm=arLmk();arBack=()=>{};A2=build();arBack=sv.b;arProps=()=>{};A3=build();arProps=sv.p;A1b=build();
    arOn=()=>false;o0=fp();off=!decorCv}finally{arBack=sv.b;arProps=sv.p;arOn=sv.o}
   const lmC=nd(A1.d,A2.d),lmAt=lm?ndX(A1,A2,lm.x-lm.w-30,lm.x+lm.w+30):0,pr=nd(A1.d,A3.d),L=hiCh(A1,A2),Pr=hiCh(A1,A3),hiL=PL.reduce((a,p)=>!a||p.y<a.y?p:a,null);
   const room=Math.min(1e9,...PL.filter(p=>p.x<L.x1&&p.x+p.w>L.x0).map(p=>G-p.y-(TREE[t]?10:51))),br=opaqueX(A1,0,96)+opaqueX(A1,WW-96,WW);
   const D={mini,on,at,lmC,lmAt,pr,lmTop:L.h,lmX:[Math.round(L.x0),Math.round(L.x1)],room,propTop:Pr.h,br,s:lm?+lm.s.toFixed(2):null};out.data['arena '+t]=D;
   rec(t+' ('+MNM[mini]+'): the arena gets its details, and with them off it has no strip, as before',on&&at===t&&!!A1&&off,D);
   rec(t+': a landmark stands under the high ledge, where arLmk puts it',!!lm&&!!hiL&&lmC>=700&&lmAt>=lmC*.95&&Math.abs(lm.x-(hiL.x+hiL.w/2))<=31,D);
   rec(t+": the landmark's top is clear of the ledges' rock"+(TREE[t]?' (a tree: 10 px under their top)':''),L.h>0&&(TREE[t]?L.h<=room+.5:L.h<room),{top:L.h,room});
   rec(t+': props stand along the floor, on both halves',pr>=1500&&ndX(A1,A3,0,WW/2)>=300&&ndX(A1,A3,WW/2,WW)>=300,D);
   rec(t+': no prop stands taller than MDH (72 px), under the low ledges (85 px up)',Pr.h>0&&Pr.h<=MDH+1.5,{propTop:Pr.h});
   rec(t+': nothing stands within 50 px of a brazier',br===0,{br});
   rec(t+': only the scenery strip changes: ground, sky strips and ledges are the same without the details',sameO(A1.o,o0),{with:A1.o,without:o0});
   rec(t+': nothing is cut off at the top of the strip',top(A1)===0,{top:top(A1)});
   rec(t+': painted again, the same arena gets exactly the same details (no rnd)',same(A1.d,A1b.d));
   /* the real game loop, 3 s with the boss and its attacks taken away: the strip is painted once and kept */
   enemies=[];zones=[];eshots=[];dirty=true;kbBuild();const dc=decorCv,h0=kbHeals;let ts=1e6;
   for(let k=0;k<180;k++){ts+=1000/60;frame(ts);enemies=[];zones=[];eshots=[]}
   rec(t+': in the game loop the strip is kept: the same picture, no heal',!!dc&&decorCv===dc&&kbHeals===h0,{same:decorCv===dc,heals:kbHeals-h0})}}
 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

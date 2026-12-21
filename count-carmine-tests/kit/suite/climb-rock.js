/* the climb's mountain look. The owner: "for platforms on the moutain where is the dirt comming from so remove it and use full rocks or other
   things" and "make it so that the top of the moutain isn't just rock and weird platforms. i want the platforms to change based on weather".
   The rest ledges are slabs of the face's own stone (no dirt, no grass carpet) with the island's weather on them; the climb's squalls (rain, ice,
   a gust) show on them and fade after; the summit is the top of the face with turf or snow, a cairn under the beacon and a pennant, and behind it
   a sea of clouds. The mountain still ends at the rim: beside the summit only a thin band of weather hugs it. Other islands keep their ledges */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const STEP=1/120;   /* not DT: the game's own DT is set below */
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t,goal)=>({s,kind:'normal',goal:goal||'climb',th:t,name:'Test',haz:HAZ[t]||'',tall:(goal||'climb')==='climb',chest:true,forge:false});
 const calm=()=>({k:'',ph:'calm',t:1e9,dir:1,n:0});
 const quiet=()=>{enemies=[];eshots=[];zones=[];bolts=[];hz.t=1e9;if(gs.ck){gs.ck.rk=[];gs.ck.rt=1e9;if(!gs.ck.wx||gs.ck.wx.t<1e8)gs.ck.wx=calm();gs.ck.tip=1}};
 const run=(sec,each)=>{let t=0;while(t<sec){quiet();P.hp=P.mh;if(each&&each(t)===true)break;step(STEP);t+=STEP}return t};
 /* paint the island's layers and every ledge's own two pictures, as drawPlat makes them (the island is 800 wide: no ledge is left out) */
 const paint=()=>{dirty=true;kbBuild();PL.forEach(p=>drawPlat(p,false))};
 const isle=(t,goal)=>{fresh();keys();setupStage(8,def(8,t,goal));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;cam=0;camY=0;paint()};
 const pix=(c,x,y,w,h)=>{const k=c.width/(c.lw||c.width);return c.getContext('2d').getImageData(Math.round(x*k),Math.round(y*k),Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))).data};
 const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const med=a=>{if(!a.length)return 999;const b=a.slice().sort((x,y)=>x-y);return b[Math.floor(b.length/2)]};
 const r1=v=>Math.round(v*10)/10;
 /* the face's stone: its base and the wet base, lightened up to white and darkened */
 const fam=()=>{const b0=mix(th.dirt[1],th.mt[1],.42),l=[];for(const b of [b0,mix(b0,'#141c2c',.25)]){for(let t=0;t<=1.0001;t+=.02)l.push(hex(mix(b,'#ffffff',t)));for(let t=0;t<=.7;t+=.02)l.push(hex(mix(b,'#000000',t)))}return l};
 const rest=()=>PL.filter(p=>!(gs.top&&p.y===gs.top.y));
 /* a ledge picture, rows y0..y1 and columns u0..u1 (ledge units: y from its top, u as a share of its width): opaque pixels only */
 const area=(p,y0,y1,u0,u1)=>{const c=p.cv,x=12+p.w*u0,d=pix(c,x,12+y0,p.w*(u1-u0),y1-y0),l=[];for(let i=0;i<d.length;i+=4)l.push([d[i],d[i+1],d[i+2],d[i+3]]);return l};
 /* 1. the material: under the lip the old ledge was the dirt gradient (rockCv: th.dirt[0] to th.dirt[1] over 60 px); now the face's stone */
 const material=p=>{const F=fam(),dA=hex(th.dirt[0]),dB=hex(th.dirt[1]),df=[],dd=[];
  for(let y=16;y<22;y++){const ref=[0,1,2].map(i=>dA[i]+(dB[i]-dA[i])*(y+.5)/60);for(const q of area(p,y,y+1,.3,.7))if(q[3]>200){df.push(Math.min(...F.map(f=>dist(q,f))));dd.push(dist(q,ref))}}
  return{fam:r1(med(df)),dirt:r1(med(dd)),n:df.length}};
 /* 2. the top band (rows -3..1): the share of its columns with the moss's colours (the old grass cap covered every column with them) and with white (snow) */
 const band=p=>{const c=p.cv,k=c.width/c.lw,W0=Math.round(p.w*k),x0=Math.round(14*k),y0=Math.round(9*k),h=Math.round(4*k),d=c.getContext('2d').getImageData(x0,y0,Math.max(1,W0-Math.round(4*k)),h).data,w=Math.max(1,W0-Math.round(4*k));
  const ms=[mix(th.gr[0],'#000000',.1),th.gr[1],mix(th.gr[0],'#000000',.3),mix(th.gr[0],'#000000',.08)].map(hex);let gC=0,wC=0;
  for(let x=0;x<w;x++){let gg=0,ww=0;for(let y=0;y<h;y++){const i=(y*w+x)*4,q=[d[i],d[i+1],d[i+2]];if(d[i+3]<200)continue;if(ms.some(g=>dist(q,g)<22))gg=1;if(q[0]>225&&q[1]>225&&q[2]>225)ww=1}gC+=gg;wC+=ww}
  return{moss:+(gC/w).toFixed(3),white:+(wC/w).toFixed(3)}};
 /* signature colours in a ledge picture: how many pixels lie near one of them */
 const count=(p,cols,tol,y0,y1)=>{const C=cols.map(hex);let n=0;for(const q of area(p,y0,y1,0,1))if(q[3]>120&&C.some(c=>dist(q,c)<tol))n++;return n};
 /* 3. the shadow the slab casts on the face: see-through dark pixels under it */
 const shade=p=>{let n=0;for(const q of area(p,30,44,.25,.75))if(q[3]>25&&q[3]<170&&q[0]+q[1]+q[2]<200)n++;return n};

 for(const t of FREE_TH){isle(t);const L=rest(),k=typeof ckWxK==='function'?ckWxK():'?',M=L.map(material),B=L.map(band),SH=L.map(shade);
  const sig=k==='leaf'?L.map(p=>count(p,[th.leaf[0],th.leaf[1]],30,-5,4)):k==='glow'?L.map(p=>count(p,['#9fffe0'],45,-9,2)):k==='snow'?L.map(p=>count(p,['#e1f2ff','#ffffff'],30,14,22)):null;
  out.data[t]={k,M:M.slice(0,2),B:B.slice(0,3),SH:SH.slice(0,3),sig};
  rec(t+': '+L.length+' rest ledges, each the face\'s stone and not the old dirt under its lip',L.length===6&&M.every(m=>m.n>20&&m.fam+4<m.dirt),M);
  rec(t+': a shadow cast on the face under every ledge (a slab jutting from the rock, not a floating chunk)',SH.every(n=>n>=30),SH);
  if(k==='snow'){
   rec(t+': a snow cap over every ledge top',B.every(b=>b.white>.85),B);
   rec(t+': icicles hang under every ledge\'s lip',sig.every(n=>n>=3),sig)}
  else{
   /* the island's six tops together: the moss falls at random, and one top alone is nearly full by chance now and then (the old grass cap covered them all) */
   const mm=B.reduce((a,b)=>a+b.moss,0)/B.length;
   rec(t+': no grass carpet: the weather\'s moss covers part of the tops, the bare stone shows between',mm<.85&&B.some(b=>b.moss>.1),{B,mean:+mm.toFixed(3)});
   if(k==='leaf')rec(t+': fallen leaves on the ledges',sig.reduce((a,b)=>a+b,0)>=12,sig);
   if(k==='glow')rec(t+': glowing mushrooms on the ledges',sig.reduce((a,b)=>a+b,0)>=6,sig)}
  rec(t+': the island\'s weather picks the ledges\' look ('+k+')',k===({snow:'snow',rain:'wet',leaves:'leaf',fireflies:'glow',pollen:'moss'})[th.amb],{k,amb:th.amb})}

 /* 4. the squalls: eased in step while they blow, faded after */
 isle('meadow');const c=()=>gs.ck;
 c().wx={k:'rain',ph:'on',t:1e9,dir:1,n:0};run(2);const wet1=c().wet;c().wx=calm();run(10);const wet2=c().wet;
 c().wx={k:'ice',ph:'on',t:1e9,dir:1,n:0};run(2.5);const ice1=c().ice;c().wx=calm();run(14);const ice2=c().ice;
 c().wx={k:'gust',ph:'on',t:1e9,dir:-1,n:0};run(.8);const gu1=c().gu,gd1=c().gd;c().wx=calm();run(1.5);const gu2=c().gu;
 out.data.ease={wet1,wet2,ice1,ice2,gu1,gd1,gu2};
 rec('rain wets the ledges within 2 s, and they dry within 10 s after it',wet1>=.95&&wet2<=.01,{wet1,wet2});
 rec('an icy squall frosts them within 2.5 s, and the frost is gone 14 s after it',ice1>=.95&&ice2<=.01,{ice1,ice2});
 rec('a gust is felt within 0.8 s, with its direction, and is gone 1.5 s after it',gu1>=.95&&gd1===-1&&gu2<=.01,{gu1,gd1,gu2});

 /* in a frame (time held still): each mark changes the screen around the rest ledges and nowhere else; two draws of one moment are the same */
 const L2=PL[2],k2=cv.width/W,gl=cv.getContext('2d');
 const frame=()=>{DT=0;fade=0;flash=0;shake=0;hurtV=0;P.x=L2.x+L2.w/2;P.y=L2.y;P.on=true;P.vy=0;cam=0;camY=Math.min(0,P.y-270);draw();return gl.getImageData(0,0,cv.width,cv.height).data};
 const set=(w,i,u,d)=>{Object.assign(c(),{wet:w,ice:i,gu:u,gd:d||1})};
 const diff=(a,b,box)=>{let inn=0,outn=0;const w=cv.width;for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])<24)continue;
  const px=(i/4)%w/k2+cam,py=Math.floor(i/4/w)/k2+camY;if(rest().some(p=>box(p,px,py)))inn++;else outn++}return{inn,outn}};
 set(0,0,0);const F0=frame(),F0b=frame();
 let same=true;for(let i=0;i<F0.length;i++)if(F0[i]!==F0b[i]){same=false;break}
 rec('two draws of one moment are the same picture',same);
 set(1,0,0);const Fw=frame();const dw=diff(F0,Fw,(p,x,y)=>x>p.x-4&&x<p.x+p.w+4&&y>p.y-5&&y<p.y+(p.cv.lip||15)+54);
 set(0,1,0);const Fi=frame();const di=diff(F0,Fi,(p,x,y)=>x>p.x-4&&x<p.x+p.w+4&&y>p.y-5&&y<p.y+(p.cv.lip||15)+16);
 set(0,0,1,-1);const Fg=frame();const dg=diff(F0,Fg,(p,x,y)=>x>p.x-122&&x<p.x+p.w+122&&y>p.y-40&&y<p.y+6);
 set(1,0,0);const Fw2=frame();let same2=true;for(let i=0;i<Fw.length;i++)if(Fw[i]!==Fw2[i]){same2=false;break}
 set(0,0,0);out.data.frames={dw,di,dg};
 rec('wet ledges: darker, shining, dripping (the screen changes around the ledges and only there)',dw.inn>=120&&dw.outn===0,dw);
 rec('frosted ledges: frost and icicles (around the ledges only)',di.inn>=120&&di.outn===0,di);
 rec('a gust bends the tufts and blows bits off the tops (around the ledges only)',dg.inn>=60&&dg.outn===0,dg);
 rec('a wet frame drawn twice is the same picture (the drops follow the moment)',same2);

 /* 5. the summit (its pictures taken with the drifting particles cleared: initAmb places them at random, and a pollen mote or a snowflake
    over the pennant's pixel once turned its red light) */
 const sum=()=>PL[PL.length-1];
 const atTop=()=>{DT=0;fade=0;flash=0;shake=0;hurtV=0;amb.length=0;const t=gs.top;P.x=t.x1-30;P.y=t.y;P.on=true;P.vy=0;cam=0;camY=Math.min(0,P.y-270);qfBanClr();draw();return gl.getImageData(0,0,cv.width,cv.height).data};
 const at=(F,x,y)=>{const i=(Math.round((y-camY)*k2)*cv.width+Math.round((x-cam)*k2))*4;return[F[i],F[i+1],F[i+2]]};
 for(const t of ['meadow','snow','storm','night']){isle(t);CUR.haz='';const p=sum(),top=p.y,keep=p.cv,F1=atTop();p.cv=mkCv(1,1)[0];const F2=atTop();p.cv=keep;atTop();
  let under=0,tot=0;for(let x=gs.top.x-100;x<=gs.top.x+100;x+=5)for(let y=top+20;y<=top+60;y+=4){tot++;if(dist(at(F1,x,y),at(F2,x,y))>6)under++}
  const bx=gs.top.x+40,cairn=[-6,-10,-14,-18,-22,-26,-30,-34].filter(dy=>dist(at(F1,bx,top+dy),at(F2,bx,top+dy))>20).length,flag=at(F1,gs.top.x-90+9,top-58);
  /* beside the summit: what the summit's picture holds there stays within CKCAP of the rim */
  let far=0,near=0;const pc=p.cv,kk=pc.width/pc.lw,ok=typeof ckRimY==='function'&&pc.dx!==undefined;
  if(ok){const d=pc.getContext('2d').getImageData(0,0,pc.width,pc.height).data;
   for(let X=0;X<pc.width;X+=2){const x=X/kk+pc.dx;if(x>p.x-20&&x<p.x+p.w+20)continue;const ry=ckRimY(clamp(x,0,WW));
    for(let Y=0;Y<pc.height;Y++){if(d[(Y*pc.width+X)*4+3]<=25)continue;const y=Y/kk+pc.dy;if(Math.abs(y-ry)>CKCAP+1)far++;else near++}}}
  /* on the summit: turf (snow on a snowy island) along its top, rows 3 above to 1 under it, the cairn left out */
  let tN=0,tC=0;const kw=typeof ckWxK==='function'?ckWxK():'?';
  if(pc.dx!==undefined){const gr=th.gr.map(hex),h=Math.round(4*kk),d=pc.getContext('2d').getImageData(0,Math.round((top-3-pc.dy)*kk),pc.width,h).data;
   for(let x=p.x+20;x<p.x+p.w-20;x+=2){if(Math.abs(x-bx)<16)continue;const X=Math.round((x-pc.dx)*kk);tC++;let hit=0;
    for(let Y=0;Y<h;Y++){const i=(Y*pc.width+X)*4,q=[d[i],d[i+1],d[i+2]];if(d[i+3]<200)continue;if(kw==='snow'?q[0]>225&&q[1]>225&&q[2]>225:gr.some(g=>dist(q,g)<50))hit=1}tN+=hit}}
  const turf=tC?+(tN/tC).toFixed(3):0;
  out.data['top '+t]={under,tot,cairn,flag,far,near,turf};
  rec(t+': under the summit\'s turf the face goes on (no floating chunk under the summit)',under===0,{under,tot});
  rec(t+': beside the summit only a thin band of weather hugs the rim (within CKCAP), nothing stands there',ok&&far===0&&near>40,{ok,far,near});
  rec(t+': the beacon\'s fire basket stands on a cairn (most of its middle column, 6 to 34 above the summit, is drawn by the summit picture)',cairn>=5,{cairn});
  rec(t+': a pennant flies on the summit',flag[0]>150&&flag[1]<90&&flag[2]<110,{flag});
  rec(t+': the summit has turf on it (snow on a snowy island), as the summit of the climbing walk has',turf>.7,{turf,tC})}

 /* 6. the sky behind the summit: a sea of clouds (and no hills, which would stand in front of it) */
 const sea=()=>{const f=BGC.far,c0=hex(mix(th.cl,th.sky[0],.3)),c1=hex(mix(th.cl,th.sky[2],.25));let n=0,m=0;for(let u=10;u<f.cv.lw-10;u+=13){const d=pix(f.cv,u,264,1,1);m++;if(dist([d[0],d[1],d[2]],c0)<30||dist([d[0],d[1],d[2]],c1)<30)n++}return+(n/m).toFixed(3)};
 const row=()=>{const f=BGC.far,l=[];for(let u=10;u<f.cv.lw-10;u+=13)for(const y of [246,256,266]){const d=pix(f.cv,u,y,1,1);l.push(d[0],d[1],d[2])}return l};
 isle('meadow');draw();const s1=sea(),h1=!!BGC.h0,R1=row();
 isle('meadow','clear');draw();const h2=!!BGC.h0,R2=row();let md=0;for(let i=0;i<R1.length;i++)md+=Math.abs(R1[i]-R2[i]);md=r1(md/R1.length);
 out.data.sky={s1,h1,h2,md};
 rec('behind the summit: a sea of clouds along the horizon, no hills',s1>.8&&!h1,{s1,h1});
 rec('an island that is not a climb has no sea of clouds and keeps its hills',h2&&md>12,{h2,md});

 /* 7. other islands keep their ledges: the old picture (dirt under a grass cap), drawn where it always was */
 isle('meadow','clear');{const p=PL.find(q=>!q.dead&&q.cv),m=material(p),b=band(p);out.data.land={m,b};
  rec('an island that is not a climb: its ledges as before (dirt under a full grass cap)',p.cv.lip===undefined&&p.cv.dx===undefined&&m.dirt<m.fam&&b.moss>.9,{m,b})}

 /* 8. quitting to the title from a climb, then continuing the run: the title has no mountain, the continued climb has it again */
 fresh();setupStage(8,def(8,'snow'));cut=null;arrived();paint();toTitle();dirty=true;kbBuild();let tErr='';try{draw()}catch(e){tErr=String(e)}
 const tIsle=typeof ckIsle==='function'?ckIsle():'?';
 resumeRun();cut=null;quiet();paint();const rl=rest(),rm=rl.map(material);
 rec('the title after a climb shows no mountain and draws without an error',tIsle===false&&!tErr,{tIsle,tErr});
 rec('a continued climb has its stone ledges again',mode==='play'&&CUR.goal==='climb'&&rl.length===6&&rl.every(p=>p.cv&&p.cv.lip>0)&&rm.every(m=>m.fam+4<m.dirt),{goal:CUR.goal,rm:rm.slice(0,2)});

 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

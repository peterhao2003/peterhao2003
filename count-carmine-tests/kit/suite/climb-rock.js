/* the climb's mountain look. The owner: "for platforms on the moutain where is the dirt comming from so remove it and use full rocks or other
   things" and "make it so that the top of the moutain isn't just rock and weird platforms. i want the platforms to change based on weather".
   Since the isles were painted anew (block iz): the rest ledges are full rock with the isle's cover on top (moss, leaves, snow, wet turf) and cast a
   shadow on the face; the climb's squalls (rain, ice, a gust) show on them and fade after; the summit is the top of the face itself: only the cover
   lies on it and no rock hangs under it, with a cairn under the beacon and a pennant, and behind it peaks over a sea of clouds. The mountain still
   ends at the rim: beside the summit only a thin band of cushions or snow hugs it */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{zlShade=()=>null;   /* the scenery's shade (block zl, since live131) is left off here: this test reads the painters' own colours; the shade has isle-sizes-light.js */

 window.__noCamp=1;const STEP=1/120;   /* not DT: the game's own DT is set below */
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t,goal)=>({s,kind:'normal',goal:goal||'climb',th:t,name:'Test',haz:HAZ[t]||'',tall:(goal||'climb')==='climb',chest:true,forge:false});
 const calm=()=>({k:'',ph:'calm',t:1e9,dir:1,n:0});
 const quiet=()=>{enemies=[];eshots=[];zones=[];bolts=[];hz.t=1e9;if(gs.ck){gs.ck.rk=[];gs.ck.rt=1e9;if(!gs.ck.wx||gs.ck.wx.t<1e8)gs.ck.wx=calm();gs.ck.tip=1}};
 const run=(sec,each)=>{let t=0;while(t<sec){quiet();P.hp=P.mh;if(each&&each(t)===true)break;step(STEP);t+=STEP}return t};
 /* paint the island's layers, the face, the rim and every ledge */
 const paint=()=>{dirty=true;kbBuild()};
 const isle=(t,goal)=>{fresh();keys();setupStage(8,def(8,t,goal));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;cam=0;camY=0;paint()};
 const pix=(c,x,y,w,h)=>{const k=c.width/(c.lw||c.width);return c.getContext('2d').getImageData(Math.round(x*k),Math.round(y*k),Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))).data};
 const hex=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const med=a=>{if(!a.length)return 999;const b=a.slice().sort((x,y)=>x-y);return b[Math.floor(b.length/2)]};
 const r1=v=>Math.round(v*10)/10;
 const rest=()=>PL.filter(p=>!(gs.top&&p.y===gs.top.y));
 /* a ledge picture (its top side lies 14 right and 14 down), rows y0..y1 from its top, columns u0..u1 as a share of its width: opaque pixels only */
 const area=(p,y0,y1,u0,u1)=>{const d=pix(p.cv,14+p.w*u0,14+y0,p.w*(u1-u0),y1-y0),l=[];for(let i=0;i<d.length;i+=4)l.push([d[i],d[i+1],d[i+2],d[i+3]]);return l};
 /* 1. the material under the cover: stone (the mood's three tones of stone and its ink, mixed) or the old brown earth */
 const material=p=>{const M=izMood(),C=M.ST,F=[];for(let t=0;t<=1.001;t+=.05)F.push(hex(mix(C.sh,M.K.ik,t)),hex(mix(C.sh,C.body,t)),hex(mix(C.body,C.lit,t)));const A=[hex(th.dirt[0]),hex(th.dirt[1])],df=[],dd=[];
  for(const q of area(p,16,30,.3,.7))if(q[3]>200){df.push(Math.min(...F.map(f=>dist(q,f))));dd.push(Math.min(...[0,.25,.5,.75,1].map(t=>dist(q,[0,1,2].map(i=>A[0][i]+(A[1][i]-A[0][i])*t)))))}
  return{fam:r1(med(df)),dirt:r1(med(dd)),n:df.length}};
 /* 2. the cover: the share of the columns of its upper edge that are solid, and of those with white (snow) */
 const band=p=>{const w=Math.max(8,Math.round((p.w-4)*p.cv.width/p.cv.lw)),k=p.cv.width/p.cv.lw,h=Math.round(10*k),d=p.cv.getContext('2d').getImageData(Math.round(16*k),Math.round(8*k),w,h).data;let sC=0,wC=0;
  for(let x=0;x<w;x++){let ss=0,ww=0;for(let y=0;y<h;y++){const i=(y*w+x)*4;if(d[i+3]<200)continue;ss=1;if(d[i]>225&&d[i+1]>225&&d[i+2]>225)ww=1}sC+=ss;wC+=ww}return{solid:+(sC/w).toFixed(3),white:+(wC/w).toFixed(3)}};

 const k2=cv.width/W,gl=cv.getContext('2d');
 const still=()=>{DT=0;fade=0;flash=0;shake=0;hurtV=0;amb.length=0;P.on=true;P.vy=0;cam=0};
 for(const t of FREE_TH){isle(t);CUR.haz='';const L=rest(),k=ckWxK(),M=L.map(material),B=L.map(band);
  /* 3. the shadow on the face: a frame with it against one without */
  const p=L[2],shot=()=>{still();P.x=p.x>400?120:680;P.y=p.y;camY=Math.min(0,p.y-230);draw();return gl.getImageData(0,0,cv.width,cv.height).data},F1=shot(),sh=ckCv.sh;ckCv.sh=mkCv(4,4)[0];const F2=shot();ckCv.sh=sh;let dark=0,light=0,out2=0;
  for(let i=0;i<F1.length;i+=4){const d=F1[i]+F1[i+1]+F1[i+2]-F2[i]-F2[i+1]-F2[i+2];if(Math.abs(d)<9)continue;const x=(i/4)%cv.width/k2,y=Math.floor(i/4/cv.width)/k2+camY;if(L.some(q=>x>q.x-32&&x<q.x+q.w+6&&y>q.y&&y<q.y+90)){if(d<0)dark++;else light++}else out2++}
  const ns=Math.round(dark/k2/k2);out.data[t]={k,M:M.slice(0,2),B:B.slice(0,3),ns,light,out2};
  rec(t+': '+L.length+' rest ledges, each full rock under its cover, not the old earth',L.length===6&&M.every(m=>m.n>20&&m.fam<=14&&(m.fam<=m.dirt+2)),M);
  rec(t+': every ledge casts a shadow on the face (it only darkens, and only under and left of the ledges)',ns>=600&&light===0&&out2===0,{ns,light,out2});
  rec(t+': the cover lies over the whole top of every ledge',B.every(b=>b.solid>.97),B);
  if(k==='snow')rec(t+': a snow cap over every ledge top',B.every(b=>b.white>.85),B);
  rec(t+': the island\'s weather picks how the squalls show ('+k+')',k===({snow:'snow',rain:'wet',leaves:'leaf',fireflies:'glow',pollen:'moss'})[th.amb],{k,amb:th.amb})}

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
 const L2=PL[2];
 const frame=()=>{amb.length=0;DT=0;fade=0;flash=0;shake=0;hurtV=0;P.x=L2.x+L2.w/2;P.y=L2.y;P.on=true;P.vy=0;cam=0;camY=Math.min(0,P.y-270);draw();return gl.getImageData(0,0,cv.width,cv.height).data};
 const set=(w,i,u,d)=>{Object.assign(c(),{wet:w,ice:i,gu:u,gd:d||1})};
 const diff=(a,b,box)=>{let inn=0,outn=0;const w=cv.width;for(let i=0;i<a.length;i+=4){if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])<24)continue;
  const px=(i/4)%w/k2+cam,py=Math.floor(i/4/w)/k2+camY;if(rest().some(p=>box(p,px,py)))inn++;else outn++}return{inn,outn}};
 set(0,0,0);const F0=frame(),F0b=frame();
 let same=true;for(let i=0;i<F0.length;i++)if(F0[i]!==F0b[i]){same=false;break}
 rec('two draws of one moment are the same picture',same);
 set(1,0,0);const Fw=frame();const dw=diff(F0,Fw,(p,x,y)=>x>p.x-4&&x<p.x+p.w+6&&y>p.y-8&&y<p.y+66);
 set(0,1,0);const Fi=frame();const di=diff(F0,Fi,(p,x,y)=>x>p.x-4&&x<p.x+p.w+4&&y>p.y-9&&y<p.y+30);
 set(0,0,1,-1);const Fg=frame();const dg=diff(F0,Fg,(p,x,y)=>x>p.x-122&&x<p.x+p.w+122&&y>p.y-40&&y<p.y+6);
 set(1,0,0);const Fw2=frame();let same2=true;for(let i=0;i<Fw.length;i++)if(Fw[i]!==Fw2[i]){same2=false;break}
 set(0,0,0);out.data.frames={dw,di,dg};
 rec('wet ledges: shining, dripping (the screen changes around the ledges and only there)',dw.inn>=120&&dw.outn===0,dw);
 rec('frosted ledges: frost and icicles (around the ledges only)',di.inn>=120&&di.outn===0,di);
 rec('a gust blows bits off the tops (around the ledges only)',dg.inn>=60&&dg.outn===0,dg);
 rec('a wet frame drawn twice is the same picture (the drops follow the moment)',same2);

 /* 5. the summit (its pictures taken with the drifting particles cleared: initAmb places them at random, and a pollen mote or a snowflake
    over the pennant's pixel once turned its red light) */
 const sum=()=>PL[PL.length-1];
 const atTop=()=>{still();const t=gs.top;P.x=t.x1-30;P.y=t.y;camY=Math.min(0,P.y-270);qfBanClr();draw();return gl.getImageData(0,0,cv.width,cv.height).data};
 const at=(F,x,y)=>{const i=(Math.round((y-camY)*k2)*cv.width+Math.round((x-cam)*k2))*4;return[F[i],F[i+1],F[i+2]]};
 for(const t of ['meadow','snow','storm','night']){isle(t);CUR.haz='';const p=sum(),top=p.y,keep=p.cv,rm=ckCv.rm,F1=atTop();p.cv=mkCv(1,1)[0];const F2=atTop();p.cv=keep;ckCv.rm=mkCv(1,1)[0];const F3=atTop();ckCv.rm=rm;atTop();
  let under=0,tot=0;for(let x=gs.top.x-100;x<=gs.top.x+100;x+=5)for(let y=top+20;y<=top+60;y+=4){tot++;if(dist(at(F1,x,y),at(F2,x,y))>6)under++}
  const bx=gs.top.x+40,cairn=[-6,-10,-14,-18,-22,-26,-30].filter(dy=>dist(at(F1,bx,top+dy),at(F3,bx,top+dy))>20).length,flag=at(F1,gs.top.x-90+9,top-58);
  /* beside the summit: what the rim's picture holds there stays within CKCAP of the rim (snow and cushions may hang a little lower) */
  let far=0,near=0;{const kk=rm.width/rm.lw,d=rm.getContext('2d').getImageData(0,0,rm.width,rm.height).data;
   for(let X=0;X<rm.width;X+=2){const x=X/kk+rm.dx;if(x>p.x-20&&x<p.x+p.w+20)continue;const ry=ckRimY(clamp(x,0,WW));
    for(let Y=0;Y<rm.height;Y++){if(d[(Y*rm.width+X)*4+3]<=25)continue;const y=Y/kk+rm.dy;if(ry-y>CKCAP+5||y-ry>20)far++;else near++}}}
  /* the cover on the summit: solid along its whole upper edge */
  const bd=band(p);out.data['top '+t]={under,tot,cairn,flag,far,near,bd};
  rec(t+': under the summit\'s cover the face goes on: no rock hangs there, at most a vine or an icicle ('+under+' of '+tot+' points)',under<=tot*.06,{under,tot});
  rec(t+': beside the summit only a thin band hugs the rim, nothing stands there',far===0&&near>40,{far,near});
  rec(t+': the beacon stands on a cairn',cairn>=5,{cairn});
  rec(t+': a pennant flies on the summit',flag[0]>130&&flag[1]<90&&flag[2]<110,{flag});
  rec(t+': the summit has its cover (snow on a snowy island)',bd.solid>.97&&(t!=='snow'||bd.white>.85),bd)}

 /* 6. behind the summit: the wide view from a mountain, not the isle's own wood or hills */
 const row=()=>{const f=BGC.far,l=[];for(let u=10;u<f.cv.lw-10;u+=13)for(const y of [150,200,246,266]){const d=pix(f.cv,u,y,1,1);l.push(d[0],d[1],d[2])}return l};
 {const seen=[];for(const t of ['meadow','night','autumn']){isle(t);const a=IZB.peak,A0=row();isle(t,'clear');const B0=row();let md=0;for(let i=0;i<A0.length;i++)md+=Math.abs(A0[i]-B0[i]);seen.push([t,r1(md/A0.length)])}out.data.sky=seen;
  rec('behind the summit lies the view from a mountain, not the wood of the isle',seen.every(q=>q[1]>12),seen)}

 /* 7. an island that is not a climb: no face, no rim, no shadows on a face */
 isle('meadow','clear');{const p=PL.find(q=>!q.dead&&q.cv),m=material(p);out.data.land={m};let n=0;const c0=izTop;izTop=function(){n++;return c0.apply(this,arguments)};draw();izTop=c0;rec('an island that is not a climb has no mountain: ledges of rock, no rim drawn',!ckIsle()&&n===0&&m.fam<=14,{m,n})}

 /* 8. quitting to the title from a climb, then continuing the run: the title has no mountain, the continued climb has it again */
 fresh();setupStage(8,def(8,'snow'));cut=null;arrived();paint();toTitle();dirty=true;kbBuild();let tErr='';try{draw()}catch(e){tErr=String(e)}
 const tIsle=typeof ckIsle==='function'?ckIsle():'?';
 resumeRun();cut=null;quiet();paint();const rl=rest(),rm=rl.map(material);
 rec('the title after a climb shows no mountain and draws without an error',tIsle===false&&!tErr,{tIsle,tErr});
 rec('a continued climb has its stone ledges again',mode==='play'&&CUR.goal==='climb'&&rl.length===6&&rl.every(p=>p.cv)&&!!ckCv&&!!ckCv.rm&&rm.every(m=>m.fam<=14),{goal:CUR.goal,rm:rm.slice(0,2)});

 rec('no errors',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();

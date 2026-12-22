/* The looks of the ordinary foes and of the weapons (gx; the owner, 2026-12-22: "improve graphics from all weapons every enemies"). Drawing only, so this
   measures pictures. Foes: each of the 19 kinds has a body of its own (before, thirteen of them were one body in other colours: their silhouettes covered
   each other), three variants or more, stands on the floor, is not cut off by its picture's edge in any pose, is washed pale when struck (its lines stay), and its wind-up can
   be seen coming: the picture moves away from the one at rest, further and further. Nothing in the block draws from the game's dice. A dead foe falls in a way of
   its own and is gone in time. Weapons: the owner's words: the axe's cracks more obvious, runes on the bow's wood instead of pure green, the last stage of the
   sword and the bow a little softer, daggers with a guard and a straight blade. BASE: the same measures on the build before (main of 2026-12-22, PR 125) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;goalStep=()=>{};
 setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;zones=[];eshots=[];enemies=[];if(PL)PL.length=0;
 S=2;SCAP=2;cv.width=W*2;cv.height=H*2;g.setTransform(2,0,0,2,0,0);
 const r1=x=>Math.round(x*10)/10,r3=x=>Math.round(x*1000)/1000,GX=typeof GXF!=='undefined',NEWP=typeof gxDie==='function';
 const LAND=['slime','goblin','zombie','wolf','rogue','archer','sniper','skeleton','spitter','bomber','shaman','knight','soldier','brute','tgob','totem'],FLYR=['bat','harpy','wraith'],ALL=LAND.concat(FLYR),
  MEN=['goblin','zombie','rogue','archer','sniper','skeleton','spitter','bomber','shaman','knight','soldier','brute','tgob'],
  WT={archer:.8,spitter:.8,shaman:1,harpy:.5,wraith:.55,wolf:.35,sniper:1.1},wt=t=>EN[t].wt||WT[t]||.5;
 P.x=5000;P.y=G;DT=1/60;
 /* a foe as it is in play after its pose has settled. how: idle walk wind(u) hit(u) stun down air guard struck */
 const pose=(t,n,how,u)=>{const o=mk(t,400,G),fl=!!FLY[t];o.a=0;o.f=1;o.tm=99;o.on=true;o.px=o.x;o.hf=0;o.af=0;o.guard=0;o.phz=0;o.esc=9;o.s='idle';if(n!==undefined)o.gxn=n;if(fl)o.y=G-40;
  const tick=(sec,fn)=>{for(let i=0,k=Math.max(1,Math.round(sec*30));i<k;i++){T+=1/30;if(fn)fn(1/30);if(fl)o.a+=(t==='bat'?14:t==='harpy'?10:4)/30;eSprite(o)}},wind=v=>{o.s=t==='wolf'?'crouch':'wind';o.tm=wt(t);o.an=0;tick(wt(t)*v,d=>{o.tm=Math.max(0,o.tm-d)})};
  T=70;tick(.7);
  if(how==='walk')tick(u||.5,d=>{const v=EN[t].spd||80;o.x+=v*d;o.px=o.x-v/60});if(how==='wind')wind(u);if(how==='hit'){wind(1);o.s='idle';o.tm=1;for(let i=0;i<Math.max(1,Math.round(9*u));i++){T+=1/60;o.af=Math.max(.001,.15*(1-(i+1)/9));eSprite(o)}}
  if(how==='stun'){o.s='stagger';tick(.6)}if(how==='down'){o.s='down';o.tm=2;tick(.6)}if(how==='air'){o.on=false;o.vy=-250;o.y=G-24;tick(.2)}if(how==='guard'){o.guard=20;tick(.4)}if(how==='struck'){o.hf=.1;tick(.03)}
  return o};
 const px=o=>{const sp=eSprite(o);return{d:sp.x.getImageData(0,0,sp.c.width,sp.c.height).data,w:sp.c.width,h:sp.c.height,q:sp.q}};
 const box=p=>{let top=1e9,bot=-1e9,x0=1e9,x1=-1e9,n=0,edge=0,white=0;for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const k=(y*p.w+x)*4;if(p.d[k+3]<=140)continue;n++;const uy=(y+.5)/p.q-EY,ux=(x+.5)/p.q-EX;if(uy<top)top=uy;if(uy>bot)bot=uy;if(ux<x0)x0=ux;if(ux>x1)x1=ux;if(x<1||y<1||x>p.w-2||y>p.h-2)edge++;if(p.d[k]>225&&p.d[k+1]>225&&p.d[k+2]>225)white++}return{top:r1(top),bot:r1(bot),x0:r1(x0),x1:r1(x1),n,edge,white:r3(white/Math.max(1,n))}};
 /* how bright a picture is on the whole (0..255), and how many tones it has (16 steps a colour): a struck foe is washed pale, its lines stay (akWash) */
 const pale=p=>{let n=0,s=0;const c=new Set();for(let k=0;k<p.d.length;k+=4)if(p.d[k+3]>140){n++;s+=.3*p.d[k]+.59*p.d[k+1]+.11*p.d[k+2];c.add((p.d[k]>>4)*256+(p.d[k+1]>>4)*16+(p.d[k+2]>>4))}return[Math.round(s/Math.max(1,n)),c.size]};
 /* a silhouette as 0/1 on a grid of 2 units; how much two of them share (1: the same shape) */
 const sil=p=>{const G2=[];for(let gy=0;gy<62;gy++)for(let gx=0;gx<72;gx++){const x=Math.min(p.w-1,Math.round((gx*2+1)*p.q)),y=Math.min(p.h-1,Math.round((gy*2+1)*p.q));G2.push(p.d[(y*p.w+x)*4+3]>140?1:0)}return G2},
  share=(a,b)=>{let i=0,u=0;for(let k=0;k<a.length;k++){if(a[k]&&b[k])i++;if(a[k]||b[k])u++}return u?i/u:1};
 const diff=(a,b)=>{let s=0,n=0;for(let k=0;k<a.d.length;k+=4){if(a.d[k+3]<60&&b.d[k+3]<60)continue;n++;s+=Math.abs(a.d[k]*a.d[k+3]-b.d[k]*b.d[k+3])/65025+Math.abs(a.d[k+1]*a.d[k+3]-b.d[k+1]*b.d[k+3])/65025+Math.abs(a.d[k+2]*a.d[k+3]-b.d[k+2]*b.d[k+3])/65025}return n?s/n/3:0};

 /* 1. the foes */
 const thrown=[],go=(t,n,h,u)=>{try{return px(pose(t,n,h,u))}catch(e){thrown.push(t+' '+h+': '+String(e&&e.stack||e).slice(0,160));return null}};
 {const I={},B={};for(const t of ALL){I[t]=go(t,GX?0:undefined,'idle');B[t]=I[t]&&box(I[t])}out.data.idle=B;
  rec('1. every one of the 19 ordinary foes has a body of its own in the table of looks',GX&&ALL.every(t=>typeof GXF[t]==='function'),GX?ALL.filter(t=>!GXF[t]):'no table');
  const M={};for(const t of MEN)M[t]=I[t]&&sil(I[t]);const L=[];for(let i=0;i<MEN.length;i++)for(let j=i+1;j<MEN.length;j++)L.push([MEN[i]+' and '+MEN[j],r3(share(M[MEN[i]],M[MEN[j]]))]);L.sort((a,b)=>b[1]-a[1]);out.data.share=L.slice(0,6);
  rec('2. the thirteen that were one body in other colours have thirteen silhouettes: no two share more than 0.8 of their shape (before: 0.9 and more)',L[0][1]<.8,L.slice(0,6));
  const b=LAND.filter(t=>!(B[t].bot>=-1.5&&B[t].bot<=4.5)).map(t=>[t,B[t].bot]);rec('3. standing, all sixteen that walk have their feet on the floor (within 1.5 above and 4.5 below it)',!b.length,b);
  const h=MEN.filter(t=>!(B[t].top<=-38&&B[t].top>=-80)).map(t=>[t,B[t].top]);rec('4. the human-sized ones stay human-sized: their tops lie 38 to 80 above the floor',!h.length,h)}
 {const bad=[],vr=[],ht=[],tel=[];for(const t of ALL){const st=[['idle'],['walk',.3],['walk',.5],['walk',.62]];if(t!=='slime'&&t!=='bat'&&t!=='tgob'&&t!=='totem')st.push(['wind',.4],['wind',1],['stun']);if(MEN.includes(t)&&!['archer','sniper','spitter','bomber','shaman','tgob'].includes(t))st.push(['hit',.2],['hit',.6],['hit',1]);if(t==='zombie')st.push(['down']);if(t==='knight'||t==='soldier')st.push(['guard']);if(!FLY[t]&&t!=='totem'&&t!=='sniper')st.push(['air']);
   for(const n of GX?[0,1,2,3,4,5]:[undefined])for(const s of st){const p=go(t,n,s[0],s[1]);if(p){const b=box(p);if(b.edge>3)bad.push([t,n,s.join(' '),b.edge])}}
   if(GX){const a=[0,1,2].map(n=>go(t,n,'idle')).filter(Boolean);if(a.length===3){const d=[diff(a[0],a[1]),diff(a[1],a[2]),diff(a[0],a[2])];if(Math.min(...d)<.012)vr.push([t,d.map(r3)])}}
   const w=go(t,GX?0:undefined,'struck'),w0=go(t,GX?0:undefined,'idle');if(w&&w0){const a=pale(w0),b=pale(w);if(!(b[0]>=170&&b[0]>=a[0]+35&&b[1]>=6))ht.push([t,a,b])}
   if(st.some(s=>s[0]==='wind')){const i=go(t,GX?0:undefined,'idle'),a=go(t,GX?0:undefined,'wind',.35),c=go(t,GX?0:undefined,'wind',1);if(i&&a&&c){const d1=diff(i,a),d2=diff(i,c);if(!(d2>=.1&&d2>=d1*.8))tel.push([t,r3(d1),r3(d2)])}}}
  rec('5. nothing of them is cut off by the edge of their picture, in any pose of any of six variants',!bad.length,bad.slice(0,8));
  rec('6. three variants or more of each kind: their pictures differ',GX&&!vr.length,vr);
  rec('7. a struck foe is washed pale: its picture 35 brighter or more and 170 of 255 or more, and 6 tones or more are left of its drawing',!ht.length,ht);
  rec('8. a wind-up can be seen coming: the picture at its end differs from the one at rest by a tenth or more, and not clearly less than early in it',!tel.length,tel);
  rec('9. all of that draws without an error',!thrown.length,thrown.slice(0,5))}
 /* nothing in the block of the looks draws from the game's dice: a fight goes the same way whether it is drawn or not */
 {const src=Array.from(document.scripts).map(s=>s.textContent).sort((a,b)=>b.length-a.length)[0],i=src.indexOf('/* ---------- gx: the looks of the ordinary foes'),j=src.indexOf('function eBody(o){',i),blk=i>0&&j>i?src.slice(i,j).replace(/\/\*[\s\S]*?\*\//g,''):'';
  rec('10. no dice in the looks: neither rnd() nor Math.random, no picture read back, no shadow blur',blk.length>40000&&!/\brnd\(|Math\.random|getImageData|shadowBlur/.test(blk),{len:blk.length,hit:(blk.match(/\brnd\(|Math\.random|getImageData|shadowBlur/g)||[]).slice(0,4)})}
 /* 2. how they fall */
 {const L={},bad=[];if(NEWP)for(const t of ALL){ghosts=[];enemies=[];const o=mk(t,400,FLY[t]?G-60:G);o.on=true;o.rev=1;o.hp=0;enemies.push(o);P.x=340;P.y=G;const sp0=EN[t].sp;kill(o);const q=ghosts.find(e=>e.gxd);L[t]=q?[q.gxd.D.k,r1(q.dl)]:null;let err='';try{for(let i=0;i<40&&ghosts.length;i++){ghosts.forEach(e=>gxDead(e));ghosts.forEach(e=>e.dl-=.05);ghosts=ghosts.filter(e=>e.dl>0)}}catch(e){err=String(e)}if(!q||err||ghosts.length||q.gxd.d>1.6)bad.push([t,L[t],err])}
  out.data.fall=L;const k=new Set(Object.values(L).filter(Boolean).map(a=>a[0]));rec('11. each of the 19 falls in a way of its own kind (five ways are in use) and is gone within 1.6 s',NEWP&&!bad.length&&k.size>=5,{bad,ways:[...k]});ghosts=[];enemies=[]}
 /* 3. the weapons: measured on a dark ground, 6 px a unit, along their own axis */
 const pic=(w,en,o)=>{const z=6,c=document.createElement('canvas');c.width=130*z;c.height=80*z;const x=c.getContext('2d'),g0=g,s0=S;g=x;S=z;g.setTransform(z,0,0,z,24*z,40*z);g.fillStyle='#20242e';g.fillRect(-24,-40,130,80);let d;try{const m=o&&o.T||[1.1,1.6,2.3,2.9];d=null;for(const t of m){T=t;g.fillStyle='#20242e';g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillRect(-24,-40,130,80);weapon2(0,0,0,w,0,2,en);const p=x.getImageData(0,0,c.width,c.height).data;if(!d)d=new Float32Array(p.length);for(let i=0;i<p.length;i++)d[i]+=p[i]/m.length}}finally{g=g0;S=s0}return{d,w:c.width,h:c.height,z}};
 const each=(p,x0,y0,x1,y1,f)=>{let n=0,a=0;for(let y=Math.round((y0+40)*p.z);y<(y1+40)*p.z;y++)for(let x=Math.round((x0+24)*p.z);x<(x1+24)*p.z;x++){const k=(y*p.w+x)*4;a++;if(f(p.d[k],p.d[k+1],p.d[k+2]))n++}return n/a};
 const hot=(r,gg,b)=>r>200&&gg>70&&b<150&&r-b>95,STG=[0,1,2,3,4,5],enOf=st=>{for(let e=0;e<=15;e++)if(enhSt(e)===st)return e;return 0};
 {/* the axe: molten cracks between the head's block and the edge, in both blades */
  const A=STG.map(st=>r3(each(pic(2,enOf(st)),36,7,56,20,hot)));out.data.axe=A;   /* before: .076 .082 .119 .12 .127 .125 */
  rec('12. "make axe\'s cracks more abvious": from stage 1 on hot cracks fill a visible share of the blade, more at every stage, and at stage 5 a third or more',A[1]>=.08&&A.slice(1).every((v,i)=>i===0||v>A[i]*1.02)&&A[5]>=.33,A);
  /* the bow: the limb's wood stays, green signs light up on it */
  const limb=(p,f)=>{let n=0,a=0;for(const s of [-1,1])for(let i=0;i<=60;i++){const q=auBow(s<0?.06+.32*i/60:.62+.32*i/60,0);for(let j=-4;j<=4;j++){const X=Math.round((q[0]+j*.62+24)*p.z),Y=Math.round((q[1]+40)*p.z),k=(Y*p.w+X)*4;a++;if(f(p.d[k],p.d[k+1],p.d[k+2]))n++}}return n/a},
   wood=(r,gg,b)=>r>=gg&&gg>=b*.95&&r-b>14,green=(r,gg,b)=>gg>r+28&&gg>b+40;
  const Wd=STG.map(st=>r3(limb(pic(3,enOf(st)),wood))),Gr=STG.map(st=>r3(limb(pic(3,enOf(st)),green)));out.data.bow={wood:Wd,green:Gr};
  rec('13. "the bow has runes on the wood part instead of pure green": at every stage half or more of the limbs still shows wood, and the lit green grows with each stage without ever covering the limb (before: wood 1 1 .86 .40 .23 .07)',Wd.every(v=>v>=.5)&&Gr[0]<.02&&Gr.slice(1).every((v,i)=>v>=Gr[i])&&Gr[5]>=.06&&Gr[5]<=.45,out.data.bow);
  /* the last stage of the sword and the bow */
  const lit=(w,st)=>{const a=pic(w,enOf(st)),b=pic(w,0);let s=0;for(let k=0;k<a.d.length;k+=4)s+=Math.max(0,a.d[k]-b.d[k])+Math.max(0,a.d[k+1]-b.d[k+1])+Math.max(0,a.d[k+2]-b.d[k+2]);return Math.round(s/1e4)};
  const S5={sword:[lit(0,4),lit(0,5)],bow:[lit(3,4),lit(3,5)]};out.data.last=S5;
  const B5={sword:[745,1018],bow:[802,1172]};   /* before, stages 4 and 5 */
  rec('14. "tone down sword and bows max enchance aura by a little bit": the last stage adds 5 to 50 of a hundred less light than before and still more than the stage before it (the bow loses more: its limbs no longer glow)',Object.keys(S5).every(k=>S5[k][1]<=B5[k][1]*.95&&S5[k][1]>=B5[k][1]*.5&&S5[k][1]>S5[k][0]),{now:S5,before:B5});
  /* the daggers after the owner's picture: straight, the same above and below its middle, a guard wider than the blade, a leather grip, a round steel pommel */
  const D=pic(4,0),col=(x,y)=>{const k=(Math.round((y+40)*D.z)*D.w+Math.round((x+24)*D.z))*4;return[D.d[k],D.d[k+1],D.d[k+2]].map(Math.round)},ink=(x,y)=>{const c=col(x,y);return Math.abs(c[0]-32)+Math.abs(c[1]-36)+Math.abs(c[2]-46)>26},half=(x,cy)=>{let u=0,d=0;for(let i=1;i<60;i++){if(u===i-1&&ink(x,cy-i*.1))u=i;if(d===i-1&&ink(x,cy+i*.1))d=i}return[u/10,d/10]};
  const h1=half(12,-5),h2=half(20,-5),gd=half(1.4,-5),lth=col(-5,-6),pom=col(-10.9,-6.8);out.data.dagger={h1,h2,gd,lth,pom};
  rec('15. "use this design for daggers": a straight blade, the same above and below its middle, a guard more than half again as wide as the blade, brown leather, a steel pommel',Math.abs(h1[0]-h1[1])<=.5&&Math.abs(h2[0]-h2[1])<=.5&&gd[0]>h1[0]*1.5&&lth[0]>lth[2]*1.3&&Math.abs(pom[0]-pom[2])<45&&pom[0]>90,out.data.dagger)}
}catch(e){rec('threw',false,String(e&&e.stack||e).slice(0,500))}
finish()})();

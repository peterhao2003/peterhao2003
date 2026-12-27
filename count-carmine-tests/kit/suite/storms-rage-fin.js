(function(){
/* Storm's Rage, steps 5a and 5b of its build (the owner's secret thunder axe, weapon 7, switched on for this test): its finisher on a mini boss. The owner:
   "jump with lightning, strike the middle of the chest, pull the axe out, kick". Checked: every mini boss killed with it plays FIN[7] to its end with no
   error, and its body is handed over lying on its back on the floor, away from the hero, inside the island; a bolt strikes the raised axe early on;
   the blade meets the middle of its chest at the blow, and stays there while the hero lands holding it, then it is out; the body lies still from before
   the scene's rest (body() then as at the end); near either wall it falls to the open side; the hero ends standing on the floor where the scene put
   them; on a ledge it lies on the ledge (to the side with room); killed in mid-leap, the blade meets its chest on the floor; killed from far off, the
   kill's own tick draws the hero where they stood with the camera between them; a ledge too narrow plays out with no error. And on the Count (the
   owner: "chop off his head", no blood): his own scene plays to its end, the blade's middle passes through his neck at the blow, no blood drops but
   bats, and at rest his body lies on its back with nothing standing up out of it (his rapier gone from his hand) and his head apart from it, away
   from the hero; the picture of him without his blade has none of it. The crumble itself is mini-remains.js's and count-remains.js's (weapon 7 is
   in their lists; count-remains also plays him near and pinned to either wall, and skipped). And killed with the fists while the axe is away (the owner,
   2026-12-21: "a bug where the storm's rage disapears if you kill a mini boss or boss with your fists"): the finisher is the axe's and shows it
   in the hand on every frame, and no punch goes on after it; and the scene where a boss beats a hero who was punching shows it as if it had never been away.
   And the hole it leaves (the owner, 2026-12-21: "when mini boss is finished by storm's rage there will be a axe hole in their chests"; then, of the
   axe-shaped hole cut clean through: "looks unrealistic", and "just make it a hole in the bosses chests"): a wound painted on the body from the moment
   the axe comes out, nothing see-through and the outline untouched, higher than wide, in the middle of the chest, still there in the body that lies
   and crumbles, for every mini boss, from both sides, killed in mid-leap and with the scene skipped early; none before the pull and none on the Count.
   It is measured by difference: the same kill is played a second time with srHole handing back the plain picture, and the two are compared. */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120,BL=46;   /* BL: the grip to the blade's middle */
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const r2=x=>Math.round(x*100)/100,TPS=['warlord','archmage','golem','necro','duelist','champion'];
const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e)});return undefined}};
/* which finisher a kill plays: the first FIN[k] called after __finK is cleared */
for(const k of Object.keys(FIN)){const f0=FIN[k];if(typeof f0==='function')FIN[k]=c=>{if(window.__finK==null)window.__finK=k;return f0(c)}}
function opq(cv){const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width;let n=0,x0=1e9,y0=1e9,x1=-1,y1=-1;
 for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>48){n++;const x=k%w,y=(k-x)/w;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 return {n,x0,y0,x1,y1}}
/* every pixel of picture cv: 1 the body, 2 see-through and joined to the outside, 0 see-through but with the body all round it (a hole). fl(i): paints a
   patch of see-through pixels 2 and tells how many they are, their box and their middle */
function mask(cv){const w=cv.width,h=cv.height,d=cv.getContext('2d').getImageData(0,0,w,h).data,m=new Uint8Array(w*h),st=[];for(let i=0;i<w*h;i++)m[i]=d[i*4+3]>48?1:0;
 const fl=i0=>{let n=0,x0=1e9,x1=-1,y0=1e9,y1=-1,sx=0,sy=0;const go=i=>{if(!m[i]){m[i]=2;st.push(i)}};go(i0);
  while(st.length){const i=st.pop(),x=i%w,y=(i-x)/w;n++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(x>0)go(i-1);if(x<w-1)go(i+1);if(y>0)go(i-w);if(y<h-1)go(i+w)}
  return {n,x:sx/n,y:sy/n,w:x1-x0+1,h:y1-y0+1}};
 for(let x=0;x<w;x++)for(const y of [0,h-1])if(!m[y*w+x])fl(y*w+x);for(let y=0;y<h;y++)for(const x of [0,w-1])if(!m[y*w+x])fl(y*w+x);
 return {m,w,h,fl}}
/* scene s's body() painted at scale k (1) in a world box round its boss: the world box of its opaque pixels */
function bodyPaint(s,k=1){const c=s.c,x0=Math.round(c.x-420),y0=Math.round(Math.min(c.top,c.y-c.h)-170),cv=document.createElement('canvas');cv.width=840*k;cv.height=(Math.round(c.y+110)-y0)*k;
 const x=cv.getContext('2d'),o0=g,s0=SCN;g=x;SCN=s;try{x.setTransform(k,0,0,k,-x0*k,-y0*k);s.body()}finally{g=o0;SCN=s0}return {cv,x0,y0}}
function bodyBox(s){const {cv,x0,y0}=bodyPaint(s),b=opq(cv);return {n:b.n,x0:x0+b.x0,x1:x0+b.x1,y0:y0+b.y0,y1:y0+b.y1}}
/* mini boss tp on its own island at ox, the hero at hx with Storm's Rage */
function setup(tp,ox,hx){localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;SAVE.wf[7]=1;save();startPlay();cut=null;keys();
 const s=+Object.keys(MINI).find(k=>MINI[k]===tp);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
 o.x=ox;o.y=G;o.s='idle';o.tm=9;o.a=2;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=hx<ox?1:-1;P.w=7;stats();P.srX=null;P.srGs=gs;
 T=0;return o}   /* the clock fixed, and the foe's own offset o.a (mk gives every foe a random one: the golem's breath, arm swing and the three shards that
   circle it): its picture at the kill keeps one idle pose. The golem's lying height moves with both: 82% to 92% of standing with the clock free;
   with T=0 but o.a free 84% to 90%, past the 88% line for one o.a in four (3.75 to 4.75, and 5.75), so check 1 failed about one run in four.
   o.a=2 puts it in the middle of that range (86%) */
const headAt=()=>{if(!PZ)return null;const h=faHand(PZ);return [h.x+h.dx*BL,h.y+h.dy*BL]};
/* the killing blow with scenes on, the scene run to its end; w(t,s) every tick while it runs; then its remains (world box) */
/* how high the pixels of the body in picture cv sit above its row y, in rows (a see-through patch inside the body would count as body) */
function low(cv,y){const {m,w}=mask(cv),H=[];for(let k=0;k<m.length;k++)if(m[k]!==2)H.push(y-(k-k%w)/w);H.sort((a,b)=>a-b);
 const at=f=>H.length?H[Math.min(H.length-1,Math.floor(H.length*f))]:0;return {md:at(.5),p9:at(.9),mn:H.length?Math.round(H.reduce((a,b)=>a+b,0)/H.length):0}}
function fin(o,w){scErr='';window.__finK=null;o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const s=SCN,c=s&&s.c,r={st:!!(s&&s.k==='fin'),k:window.__finK,d:s?s.d:0,rest:s?s.rest:null,ox:o.x,floor:c?c.y:G,h:c?c.h:0};
 if(s&&s.body){const p=bodyPaint(s);r.low0=low(p.cv,r.floor-p.y0)}   /* body() as the scene starts: the boss standing */
 let t=0;while(SCN&&t<9){step(DT);t+=DT;if(SCN&&w)w(SCN.t,SCN)}
 r.err=scErr;r.dur=r2(t);r.px=r2(P.x);r.py=r2(P.y);r.on=P.on;r.pz=PZ;const R=typeof rms!=='undefined'?rms[0]:null;
 if(R){const b=opq(R.cv);Object.assign(r,{n:b.n,x0:r2(R.x+b.x0/R.q),x1:r2(R.x+b.x1/R.q),y0:r2(R.y+b.y0/R.q),y1:r2(R.y+b.y1/R.q),low:low(R.cv,(r.floor-R.y)*R.q)})}
 window.__noCamp=1;return r}
const lying=r=>r.n>150&&Math.abs(r.y1-r.floor)<=3&&r.low&&r.low0&&r.low.md<=r.low0.md*.88;   /* its lowest pixels on the floor, and half of them lower
   above it than when it stood (the median height at most 88% of that; the bulky golem is the highest lying, near 84%, and a weapon it held out may stick up) */
try{
 const RS={};
 /* 1: every mini boss */
 for(const tp of TPS)own(tp,()=>{const o=setup(tp,500,440),r=fin(o);RS[tp]=r;const mid=(r.x0+r.x1)/2;
  rec('1. the '+tp+' killed with it: FIN[7] plays its full length with no error, and its body is handed over lying on its back on the floor, away from the hero (beyond it), inside the island',
   r.st&&r.k==='7'&&r.dur>=r.d-.03&&r.dur<6.4&&r.err===''&&lying(r)&&mid>r.ox&&r.x0>=0&&r.x1<=WW,r)});
 out.data.runs=RS;
 /* the moves, watched: the bolt on the axe, the blade against the middle of the chest (from its floor: c.y is the floor under it, its picture standing
    there by the blow), the hold, the pull, and the body at rest */
 const moves=o=>{const W={};let c=null,hs=0;
  const r=fin(o,(t,s)=>{c=s.c;const p=headAt();if(!p)return;const hx=P.x+(PZ.x||0);
   if(t>=.22&&t<.3&&!W.bolt){const b=bolts.find(b=>Math.hypot(b.x-p[0],b.y-p[1])<6&&b.y0<p[1]-300);if(b)W.bolt={x:r2(b.x),y:r2(b.y),y0:r2(b.y0)}}
   if(t>=1.77&&t<1.83&&W.blow===undefined){hs=Math.sign(hx-c.x);const Q=[c.x+hs*c.hw*.3,c.y-c.h*.58];W.Q=Q.map(r2);W.blow=r2(Math.hypot(p[0]-Q[0],p[1]-Q[1]))}
   if(t>=2.23&&t<2.33&&W.hold===undefined&&W.Q){W.hold=r2(Math.hypot(p[0]-W.Q[0],p[1]-W.Q[1]));W.holdAir=!!PZ.air;W.holdY=r2(P.y+(PZ.y||0))}
   if(t>=2.73&&t<2.79&&W.out===undefined&&W.Q)W.out=r2(Math.hypot(p[0]-W.Q[0],p[1]-W.Q[1]));
   if(s.rest!=null&&t>=s.rest&&!W.atRest)W.atRest=bodyBox(s)});
  return {r,W,hs}};
 /* 2-6: on the duelist */
 own('2-6',()=>{const {r,W,hs}=moves(setup('duelist',500,440));
  out.data.moves=W;
  rec('2. a bolt from the sky strikes the raised axe early on',!!W.bolt,W);
  rec('3. at the blow the blade meets the middle of its chest (within 9 px)',W.blow!==undefined&&W.blow<9,W);
  rec('4. the hero lands holding it there (on the floor, the blade still in its chest), then wrenches it out',W.hold<9&&!W.holdAir&&Math.abs(W.holdY-r.floor)<2&&W.out>30,W);
  const a=W.atRest;rec('5. the body lies still from before the scene\'s rest: at rest, body() is already the body handed over at the end',!!a&&a.n>150&&['x0','x1','y0','y1'].every(k=>Math.abs(a[k]-r[k])<=1.5),{atRest:a,end:{x0:r.x0,x1:r.x1,y0:r.y0,y1:r.y1}});
  rec('6. the hero ends standing on the floor where the scene put them, on the side they struck from',!r.pz&&r.on&&Math.abs(r.py-r.floor)<1&&r.px>=30&&r.px<=WW-30&&Math.sign(r.px-r.ox)===hs,{px:r.px,py:r.py,on:r.on,hs,ox:r.ox})});
 /* 7: near the walls it falls to the open side */
 own('7',()=>{const a=fin(setup('duelist',WW-70,WW-130)),b=fin(setup('warlord',70,130));out.data.walls={a,b};
  rec('7. near a wall it falls to the open side, inside the island (the hero strikes from the wall\'s side then)',lying(a)&&a.x1<=WW&&(a.x0+a.x1)/2<a.ox&&lying(b)&&b.x0>=0&&(b.x0+b.x1)/2>b.ox&&a.err===''&&b.err==='',{a,b})});
 /* 9: on a ledge: it lies on the ledge, on the side with room, the hero beside it at the ledge's height */
 for(const [nm,lx,lw,ox,hx] of [['in the middle',340,320,500,440],['near its right end, the hero on the left',340,200,490,430],['near its left end, the hero on the right',400,260,440,500]])own('9 '+nm,()=>{
  const o=setup('duelist',ox,hx),L={x:lx,y:G-110,w:lw,dead:0,warn:0,x0:lx};PL=[L];o.y=L.y;P.y=L.y;P.on=true;const r=fin(o);r.L={x:lx,w:lw,y:L.y};
  rec('9. the duelist on a ledge, '+nm+': it lies on its back on the ledge (every pixel of it over the ledge), the hero ending at the ledge\'s height',
   r.floor===L.y&&lying(r)&&r.x0>=lx-2&&r.x1<=lx+lw+2&&Math.abs(r.py-L.y)<1&&r.err==='',r)});
 /* 10: killed in mid-leap: its picture comes down to its floor, and the blade meets its chest there */
 own('10',()=>{const o=setup('duelist',500,440);o.y=G-60;const {r,W}=moves(o);out.data.air={r,W};
  rec('10. killed in mid-leap (60 px up): the blade meets the middle of its chest where it stands on the floor by the blow (within 9 px), and it lies there',
   W.blow!==undefined&&W.blow<9&&W.hold<9&&lying(r)&&r.err==='',{W,r})});
 /* 11: killed from 250 px off (a bolt or a throw): the tick of the kill already draws the hero where they stood, and the camera sits between them */
 own('11',()=>{const o=setup('warlord',600,350);scErr='';o.hp=1;window.__noCamp=0;hurtFoe(o,999,'H');const s=SCN;let de='';try{draw()}catch(e){de=String(e)}
  const r={st:!!(s&&s.k==='fin'),hx:PZ?r2(P.x+(PZ.x||0)):null,fx:s?r2(s.fx):null,de,err:scErr};let t=0;while(SCN&&t<9){step(DT);t+=DT}r.err2=scErr;window.__noCamp=1;out.data.far=r;
  rec('11. killed from 250 px off: on the tick of the kill the hero is drawn where they stood (raising the axe there), the picture draws, and the camera sits between them',
   r.st&&r.hx!==null&&Math.abs(r.hx-350)<1&&r.fx>350&&r.fx<600&&r.de===''&&r.err===''&&r.err2==='',r)});
 /* 12: a ledge too narrow for it to lie on either side: the scene still plays to its end */
 own('12',()=>{const o=setup('duelist',500,470),L={x:460,y:G-110,w:80,dead:0,warn:0,x0:460};PL=[L];o.y=L.y;P.y=L.y;P.on=true;const r=fin(o);out.data.narrow=r;
  rec('12. on a ledge too narrow for it to lie on either side: the scene still plays to its end, with no error',r.st&&r.k==='7'&&r.dur>=r.d-.03&&r.dur<6.4&&r.err==='',r)});
 /* 8: the Count (step 5b): his head comes off. The hall with Storm's Rage, the hero at hx and the Count at bx, the screen drawn every 3 ticks so the
    scene's drawing runs too; watched: the blade's middle against his neck around the blow (.8-.95 s), the scene's particles, and body() at rest */
 const segs=cv=>{const d=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,w=cv.width,h=cv.height,o=[];let a=-1;
  for(let x=0;x<=w;x++){let on=false;if(x<w)for(let y=0;y<h;y++)if(d[(y*w+x)*4+3]>48){on=true;break}
   if(on&&a<0)a=x;if(!on&&a>=0){o.push([a,x-1]);a=-1}}return o};   /* the runs of columns with paint in them */
 const hall=(hx,bx)=>{localStorage.clear();readSave(1);cleanSave();SAVE.race='human';for(const q of [0,1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[7,0];SAVE.she='';SAVE.shs={};
  readRun(1);save();startPlay();cut=null;keys();DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];
  P.w=7;stats();P.srX=null;P.srGs=gs;P.hp=P.mh;P.x=hx;P.y=G;P.on=true;P.vy=0;P.f=hx<bx?1:-1;B.x=bx;B.s='idle';B.t=99;for(let i=0;i<60;i++){B.s='idle';B.t=99;step(DT)}
  scErr='';window.__finK=null;window.__noCamp=0;B.hp=0;check();const s=SCN,c=s&&s.c;
  const r={fin:!!(s&&s.k==='fin'&&s.o===B),k:window.__finK,d:s?s.d:0,rest:s?s.rest:null,body:!!(s&&s.body),cx:c?r2(c.x):0,hs:c?Math.sign(c.hx-c.x):0,drops:0,bats:0,neck:99,atRest:null};
  if(!r.fin){window.__noCamp=1;return r}
  const N=[c.x+r.hs*c.ps,G-34-35.5*c.ps],seen=new Set();let t=0,n=0;
  while(SCN===s&&t<9){step(DT);t+=DT;if(++n%3===0){T+=DT*3;draw()}if(SCN!==s)break;const st=s.t;
   if(st>=1.69&&st<=1.84){const p=headAt();if(p)r.neck=Math.min(r.neck,r2(Math.hypot(p[0]-N[0],p[1]-N[1])))}
   for(const q of c.pt){if(q.k==='drop')r.drops++;if(q.k==='bat'&&!seen.has(q)){seen.add(q);r.bats++}}
   if(st>=s.rest+.05&&!r.atRest){const p=bodyPaint(s),b=opq(p.cv),sg=segs(p.cv).map(([a,e])=>[a+p.x0,e+p.x0]);
    r.atRest={n:b.n,top:p.y0+b.y0,bot:p.y0+b.y1,segs:sg}}}
  r.err=scErr;r.dur=r2(t);window.__noCamp=1;return r};
 /* at rest: on the floor, nothing standing up, and two pieces: the body (44 px or more; 60 while he was tall) and, away from the hero past a gap of 3 px or more, the head */
 const apart=r=>{const a=r.atRest;if(!a||a.segs.length<2)return false;const sg=r.hs<0?a.segs:a.segs.slice().reverse(),hd=sg[sg.length-1],bd=sg[sg.length-2],
  gap=r.hs<0?hd[0]-bd[1]-1:bd[0]-hd[1]-1,hw=hd[1]-hd[0]+1,bw=Math.abs(bd[1]-bd[0])+1;return gap>=3&&hw>=15&&hw<=50&&bw>=44};
 for(const [nm,hx,bx] of [['the hero on his left',330,520],['the hero on his right',700,520]])own('8 '+nm,()=>{const r=hall(hx,bx);out.data['count '+nm]=r;const a=r.atRest;
  rec('8. the Count, '+nm+': killed with it he gets its own finisher (his head comes off), played to its end (4 s) with no error, handing his body over',
   r.fin&&r.k==='7'&&Math.abs(r.d-4.89)<.01&&r.dur>=r.d-.03&&r.dur<7.2&&r.body&&r.err==='',r);
  rec('8. the Count, '+nm+': around the blow the middle of the blade passes through his neck (within 6 px)',r.neck<6,{neck:r.neck});
  rec('8. the Count, '+nm+': no blood (no red drops at all), and bats burst from his neck instead (5 or more)',r.drops===0&&r.bats>=5,{drops:r.drops,bats:r.bats});
  rec('8. the Count, '+nm+': at rest his body lies on its back on the floor with nothing standing up out of it (at most 40 px high: his rapier is gone from his hand), and his head lies apart from it, away from the hero',
   !!a&&a.n>800&&Math.abs(a.bot-G)<=3&&a.top>=G-40&&apart(r),{atRest:a,hs:r.hs})});
 own('8 nob',()=>{const c={cnt:1,o:B},strip=p=>{const k=p.cv.width/p.w,d=p.cv.getContext('2d').getImageData(Math.round((26-p.ox)*k),Math.round((-11-p.oy)*k),Math.round(40*k),Math.round(16*k)).data;
   let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>48)n++;return n},na=strip(faCnt(c,'scx',0)),nb=strip(faCnt(c,'scx',1));
  rec('8. his picture without his blade (faCnt nob, also the axe finisher\'s once his rapier flies) has none of it, where the picture with it has it',na>100&&nb===0,{na,nb})});
 /* 13: the killing blow with the fists, by the real keys, the axe lying on the floor or stuck in the foe itself; drawn at 60 frames a second, which
    weapons the hero's own drawing (drawP; not the weapon bar's icons) gives weapon2 is noted on every frame of the scene. 14: the hero beaten in
    mid-punch (scExe) holds the axe as long as one beaten with it in hand */
 let wd=[],inP=0;const WPN=weapon2,DRP=drawP;weapon2=function(){if(inP)wd.push(arguments[3]);return WPN.apply(this,arguments)};
 drawP=function(){inP++;try{return DRP.apply(this,arguments)}finally{inP--}};
 let ts=performance.now();const fr=()=>{ts+=1000/60;last=ts-1000/60;wd=[];frame(ts);return wd};
 const lay=(x,o)=>{P.srX={s:o?'stuck':'floor',h:1,x,y:G,a:1.05,sd:1,vx:0,vy:0,on:!o,t:0,dd:0,hit:o?[o]:[],o:o||null,f0:o?o.f||1:1,dx:0,dy:0,el:0}};
 const watch=()=>{let sc=0,no=0,t=0,after=0,punch=0,k=null;while(t++<700){const w=fr();if(SCN){sc++;if(k===null)k=window.__finK;if(!w.includes(7))no++}else if(sc){if(P.act)punch++;if(++after>=30)break}else if(t>60)break}
  return {frames:sc,without:no,fin:k,punch,srX:!!P.srX,mv:mvW()}};
 const bare=(n,o,key,air,stuck)=>own('13 '+n,()=>{keys();hst=0;   /* the steps above run without frames, so the Count's blows would still hold the game */
  P.hp=P.mh=9999;lay(P.x-100,stuck?o:null);if(air){P.y=G-70;P.vy=0;P.on=false}window.__finK=null;window.__noCamp=0;o.hp=1;D[key]=.15;
  const fs0=fists(),r=watch();window.__noCamp=1;out.data[n]=r;
  rec('13. '+n+': the axe finisher, the axe in the hand on every frame of it, and no punch goes on after it',fs0&&r.frames>90&&r.fin==='7'&&r.without===0&&r.punch===0&&!r.srX&&r.mv===7,Object.assign({fs0},r))});
 for(const [n,key,air,stuck] of [['a warlord killed with a jab','e',0,0],['a warlord killed with a straight','r',0,0],['a warlord killed by a bare-handed Air Smash','r',1,0],['a champion killed with a jab, the axe stuck in it','e',0,1]])
  bare(n,setup(n.includes('champion')?'champion':'warlord',500,466),key,air,stuck);
 {localStorage.clear();readSave(1);cleanSave();for(const q of [0,1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[7,0];SAVE.she='';readRun(1);save();startPlay();cut=null;keys();DIFF=0;setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];
  P.w=7;stats();P.srX=null;P.srGs=gs;P.x=470;P.y=G;P.on=true;P.vy=0;P.f=1;for(let i=0;i<60;i++){B.s='idle';B.t=99;B.x=500;step(DT)}B.guard=0;bare('the Count killed with a jab',B,'e',0,0)}
 own('14',()=>{const beat=punch=>{const o=setup('warlord',500,466);if(punch)lay(P.x-100,null);hst=0;window.__noCamp=0;D.e=.15;fr();const act0=P.act,fst0=!!P.fst;P.hp=1;P.hurt=0;P.trA=0;P.bt=1;hurtP(99999);
   const s=SCN,r=watch();window.__noCamp=1;r.act0=act0;r.fst0=fst0;r.exe=!!(s&&s.k==='exe');return r};
  const a=beat(0),b=beat(1);out.data.beaten={swinging:a,punching:b};   /* in that scene the hero loses the weapon part of the way in: the axe is in the hand on as many frames as when it was never away */
  rec('14. beaten by a warlord in mid-punch, the axe away: the scene shows the axe in the hand on as many frames as when it is beaten in mid-swing with it',
   a.exe&&b.exe&&a.act0==='L'&&b.act0==='L'&&!a.fst0&&b.fst0&&a.frames-a.without>30&&Math.abs((a.frames-a.without)-(b.frames-b.without))<=1,{a,b})});
 weapon2=WPN;drawP=DRP;
 /* 15: the hole. gap(cv,q): the largest see-through patch in picture cv with the body all round it, in world units (q: pixels a unit).
    patch(A,B,q): where two pictures of the same moment differ, with and without the hole: the largest joined patch of changed pixels (n its
    size, x,y its middle, w,h its box, in world units), and al, how many pixels are see-through in one and not in the other */
 const gap=(cv,q)=>{const {m,fl}=mask(cv);let b={n:0,x:0,y:0,w:0,h:0};for(let i=0;i<m.length;i++)if(!m[i]){const r=fl(i);if(r.n>b.n)b=r}
  return{n:r2(b.n/q/q),x:r2(b.x/q),y:r2(b.y/q),w:r2(b.w/q),h:r2(b.h/q)}};
 const patch=(A,B,q)=>{const w=Math.min(A.width,B.width),h=Math.min(A.height,B.height),a=A.getContext('2d').getImageData(0,0,w,h).data,b=B.getContext('2d').getImageData(0,0,w,h).data,m=new Uint8Array(w*h),st=[];let al=0;
  for(let i=0;i<w*h;i++){const k=i*4,oa=a[k+3]>48,ob=b[k+3]>48;if(oa!==ob)al++;else if(oa&&Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])>70)m[i]=1}
  let best={n:0,x:0,y:0,w:0,h:0};
  for(let i0=0;i0<w*h;i0++)if(m[i0]===1){let n=0,x0=1e9,x1=-1,y0=1e9,y1=-1,sx=0,sy=0;m[i0]=2;st.push(i0);
   while(st.length){const i=st.pop(),x=i%w,y=(i-x)/w;n++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
    if(x>0&&m[i-1]===1){m[i-1]=2;st.push(i-1)}if(x<w-1&&m[i+1]===1){m[i+1]=2;st.push(i+1)}if(y>0&&m[i-w]===1){m[i-w]=2;st.push(i-w)}if(y<h-1&&m[i+w]===1){m[i+w]=2;st.push(i+w)}}
   if(n>best.n)best={n,x:sx/n,y:sy/n,w:x1-x0+1,h:y1-y0+1}}
  return{n:r2(best.n/q/q),x:r2(best.x/q),y:r2(best.y/q),w:r2(best.w/q),h:r2(best.h/q),al:r2(al/q/q)}};
 /* one kill, its pictures: before the pull, once the axe is out, at rest, and its remains. plain: srHole hands back the picture without the hole */
 const sh0=srHole,noHole=function(c,A){const r=sh0(c,A),p=scSnap(c),e=document.createElement('canvas');e.width=p.cv.width;e.height=p.cv.height;return{pic:p,glow:{cv:e,ox:p.ox,oy:p.oy,w:p.w,h:p.h},fit:r.fit}};
 const shots=(mk,skip,plain)=>{const R={};let c=null;srHole=plain?noHole:sh0;try{const r=fin(mk(),(t,s)=>{c=s.c;
    if(t>=2.33&&t<2.43&&!R.before)R.before=bodyPaint(s,3);
    if(t>=2.53&&t<2.63&&!R.out){R.out=bodyPaint(s,3);R.ps=c.ps;R.Q=[r2(c.x),r2(c.y-c.h*.58)]}
    if(s.rest!=null&&t>=s.rest&&!R.rest)R.rest=bodyPaint(s,3);
    if(skip&&t>=skip&&!R.sk){R.sk=r2(t);D.enter=.15}});
   const M=rms[0];R.rem=M?{cv:M.cv,q:M.q}:null;R.err=r.err;R.dur=r.dur}finally{srHole=sh0}return R};
 const holes=(mk,skip)=>{const A=shots(mk,skip,0),B=shots(mk,skip,1),R={err:A.err+B.err,dur:A.dur,ps:A.ps,Q:A.Q},two=(k,q)=>A[k]&&B[k]?patch(A[k].cv,B[k].cv,q):null;
  R.before=two('before',3);R.out=two('out',3);if(R.out){R.out.x=r2(R.out.x+A.out.x0);R.out.y=r2(R.out.y+A.out.y0);R.see=gap(A.out.cv,3).n;R.see0=gap(B.out.cv,3).n}
  R.rest=two('rest',3);R.crumbles=A.rem&&B.rem?patch(A.rem.cv,B.rem.cv,A.rem.q):null;return R};
 const big=b=>!!b&&b.n>=28&&b.h>b.w*1.1&&b.al===0,RH={};
 for(const tp of TPS)for(const [sd,hx] of [['left',440],['right',560]])own('15 '+tp+' '+sd,()=>{const R=holes(()=>setup(tp,500,hx));RH[tp+' '+sd]=R;const o=R.out,Q=R.Q;
  rec('15. the '+tp+', the hero on the '+sd+': once the axe is out there is a wound in the middle of its chest, painted on the body (nothing see-through, the outline as it was; none before the pull), higher than wide, and the body that lies and crumbles has it',
   R.err===''&&big(o)&&R.see<=R.see0+1&&R.before&&R.before.n<o.n*.35&&Math.hypot(o.x-Q[0],o.y-Q[1])<16*R.ps&&R.rest&&R.rest.al===0&&Math.abs(R.rest.n-o.n)<o.n*.35&&R.crumbles&&R.crumbles.al===0&&Math.abs(R.crumbles.n-o.n)<Math.max(o.n*.4,30),R)});   /* 30: the remains are cut into cells of 2.5, a small wound is a dozen of them */
 own('15 leap',()=>{const R=holes(()=>{const o=setup('duelist',500,440);o.y=G-60;return o});RH.leap=R;rec('15. killed in mid-leap: the hole is there too',R.err===''&&big(R.out)&&R.crumbles&&R.crumbles.n>R.out.n*.6,R)});
 for(const tp of ['duelist','golem'])own('15 skip '+tp,()=>{const R=holes(()=>setup(tp,500,440),.4);RH['skip '+tp]=R;rec('15. the '+tp+', the scene skipped before the axe has even landed: its remains crumble with the hole',R.err===''&&R.dur<.6&&R.crumbles&&R.crumbles.n>=20&&R.crumbles.al===0,R)});
 out.data.holes=RH;
 rec('no error',!(window.__errs&&window.__errs.length),window.__errs);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();

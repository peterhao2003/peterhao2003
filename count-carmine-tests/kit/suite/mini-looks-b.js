/* the menacing look of the three slight mini bosses (the Archmage, the Necromancer, the Duelist). The owner: "make mini boss and boss more
   menacing designs". A drawing-only change, so this measures pictures: each boss's own picture (eSprite) at a fixed clock, compared with the
   numbers of the build before it (BASE, recorded on that build with this same file: units are the body's own, 1 = 1 px at size 1).
   It must fail on the build before: darker, a shadowed face with lit eyes, more shape at the head and shoulders, a second phase that looks
   different. Every other human() figure must be pixel for pixel what it was (KEEP: a number made of every pixel of its picture, taken without the sky's light of
   gxLight): the Warlord, the Champion and the merchant's kind; the ordinary foes left human() on 2026-12-22 (new-looks.js).
   2.10.0: each of them has one golden move more (gLance, gLance, gCoup) and the Necromancer's wraiths are gone; a golden blow or cast is painted like the first move's (within 4). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;
 S=1;SCAP=1;cv.width=W;cv.height=H;g.setTransform(1,0,0,1,0,0);
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(4,routeOpts(4)[0]);cut=null;zones=[];eshots=[];enemies=[];
 const r1=x=>Math.round(x*10)/10,r3=x=>Math.round(x*1000)/1000,TPS=['archmage','necro','duelist'];
 const BASE={"archmage":{"idle":{"n":1470,"dark":0.687,"white":0.009,"top":-69.2,"bot":1.2,"band":591,"bw":32,"glow":190,"x1":43.6,"x0":-17.2,"face":0.5,"edge":0},"eye":94,"ph2":0,"ph2m":{"n":1470,"dark":0.687,"white":0.009,"top":-69.2,"bot":1.2,"band":591,"bw":32,"glow":190,"x1":43.6,"x0":-17.2,"face":0.5,"edge":0},"eye2":94,"walk":{"n":1532,"dark":0.692,"white":0.011,"top":-72.4,"bot":2,"band":628,"bw":27.2,"glow":203,"x1":43.6,"x0":-14,"face":0.31,"edge":0},"stag":{"n":1505,"dark":0.693,"white":0.009,"top":-68.4,"bot":1.2,"band":588,"bw":32.8,"glow":189,"x1":42.8,"x0":-20.4,"face":0.574,"edge":0},"flash":0.96,"life":0.397,"mv":{"bolts":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"summon":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"circles":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"blink":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"rain":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"floor":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"stars":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"ray":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]},"well":{"w":[26,-67.6,1.2],"dn":[49.2,-69.2,1.2],"up":[48.4,-69.2,1.2]}},"edge":0},"necro":{"idle":{"n":1344,"dark":0.708,"white":0,"top":-53.2,"bot":1.5,"band":399,"bw":26.2,"glow":88,"x1":44.2,"x0":-21.2,"face":0.389,"edge":0},"eye":0,"ph2":0,"ph2m":{"n":1344,"dark":0.708,"white":0,"top":-53.2,"bot":1.5,"band":399,"bw":26.2,"glow":88,"x1":44.2,"x0":-21.2,"face":0.389,"edge":0},"eye2":0,"walk":{"n":1371,"dark":0.714,"white":0,"top":-55.5,"bot":1.5,"band":453,"bw":38.5,"glow":90,"x1":43.5,"x0":-22.7,"face":0.283,"edge":0},"stag":{"n":1364,"dark":0.713,"white":0,"top":-52.4,"bot":1.5,"band":442,"bw":33.8,"glow":88,"x1":42.7,"x0":-23.5,"face":0.413,"edge":0},"flash":0.938,"life":0.338,"mv":{"bolts":{"w":[21.2,-67.8,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"summon":{"w":[21.2,-67.8,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"circles":{"w":[21.2,-58.5,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"blink":{"w":[21.2,-67.8,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"spikes":{"w":[21.2,-58.5,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"wraiths":{"w":[21.2,-67.8,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"stars":{"w":[21.2,-58.5,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"skulls":{"w":[21.2,-67.8,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]},"cage":{"w":[21.2,-58.5,1.5],"dn":[49.6,-52.4,1.5],"up":[48.8,-52.4,1.5]}},"edge":0},"duelist":{"idle":{"n":1356,"dark":0.793,"white":0.053,"top":-50.7,"bot":0.9,"band":397,"bw":41.7,"glow":194,"x1":50.4,"x0":-27.1,"face":0.207,"edge":0},"eye":52,"ph2":0,"ph2m":{"n":1356,"dark":0.793,"white":0.053,"top":-50.7,"bot":0.9,"band":397,"bw":41.7,"glow":194,"x1":50.4,"x0":-27.1,"face":0.207,"edge":0},"eye2":52,"walk":{"n":1464,"dark":0.802,"white":0.05,"top":-52.4,"bot":1.8,"band":474,"bw":40.8,"glow":199,"x1":50.4,"x0":-26.2,"face":0.175,"edge":0},"stag":{"n":1349,"dark":0.792,"white":0.054,"top":-49.9,"bot":0.9,"band":338,"bw":35.8,"glow":197,"x1":48.8,"x0":-29.6,"face":0.256,"edge":0},"flash":0.96,"life":0.346,"mv":{"combo":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"dash":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"circles":{"w":[8.8,-58.2,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"fan":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"vanish":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"upcut":{"w":[8.8,-58.2,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"feint":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]},"riposte":{"w":[19.6,-72.4,2.6],"dn":[56.3,-49.9,0.9],"up":[54.6,-49.9,0.9]}},"edge":0},"keep":{"warlord1":"1r6wwfo.218736 1ajaylv.218736 11mzuqs.218736 k6e2gu.218736","warlord2":"3vjlhb.218736 4fd6k4.218736 skmlm4.218736 1b055g0.218736","champion1":"7104rf.182160 7elsl4.182160 fkkeks.182160 jygtyn.182160","champion2":"1lyf2wy.182160 fsqcin.182160 1g5z15a.182160 1qp1q6b.182160","knight":"bui9pf.71424 vutthv.71424 vqb1rp.71424 1g54xpa.71424","shaman":"1bivvm2.71424 1lshpyg.71424 16jiq8s.71424 24su0q.71424","rogue":"13udibk.71424 4te62f.71424 1ix5qnn.71424 1jruaab.71424","archer":"122yom8.71424 16kznrl.71424 zlnmj7.71424 zsjrb1.71424","soldier":"rugq4z.71424 x7r5x4.71424 9e348k.71424 1sxdd33.71424","robed":"ubg3lo.71424"}};
 const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 const mkB=(t,ph)=>{const o=mk(t,420,G);o.px=o.x;o.a=0;o.f=1;o.s='idle';o.tm=99;o.ph=ph||1;o.on=true;o.hf=0;o.af=0;o.guard=0;o.roll=0;o.mv=null;o.tel='';return o};
 /* the boss's picture, measured: opaque = alpha over 128 */
 const pic=(o,tt)=>{T=tt===undefined?1.3:tt;o.sv=null;const sp=eSprite(o),w=Math.round(144*sp.q),h=Math.round(124*sp.q);return{d:sp.x.getImageData(0,Math.round((EY-92)*sp.q),w,h).data,w,h,q:sp.q}};   /* the box it had until 2026-12-24 (144 x 124, the feet at 60, 92); today's has 20 more above */
 /* how bright a picture is on the whole (0..255), and how many tones it has (16 steps a colour): a struck foe is washed pale, its lines stay (akWash) */
 const pale=p=>{let n=0,s=0;const c=new Set();for(let k=0;k<p.d.length;k+=4)if(p.d[k+3]>128){n++;s+=.3*p.d[k]+.59*p.d[k+1]+.11*p.d[k+2];c.add((p.d[k]>>4)*256+(p.d[k+1]>>4)*16+(p.d[k+2]>>4))}return[Math.round(s/Math.max(1,n)),c.size]};
 const lum=(R,Gc,Bc)=>.3*R+.59*Gc+.11*Bc;
 const meas=(p,t)=>{const {d,w,h,q}=p,col=rgb(MB[t].col),cl=Math.hypot(col[0],col[1],col[2]);
  let n=0,dark=0,white=0,top=1e9,bot=-1e9,band=0,bx0=1e9,bx1=-1e9,x1=-1e9,x0=1e9,glow=0,edge=0,hn=0,hd=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<=128)continue;n++;const R=d[k],Gc=d[k+1],Bc=d[k+2],ux=(x+.5)/q-EX,uy=(y+.5)/q-92,L=lum(R,Gc,Bc);
   if(L<75)dark++;if(R>235&&Gc>235&&Bc>235)white++;if(uy<top)top=uy;if(uy>bot)bot=uy;if(x<1||y<1||x>w-2||y>h-2)edge++;
   if(ux>x1)x1=ux;if(ux<x0)x0=ux;
   /* lit: of the boss's colour's hue (the colours' directions less than 8 degrees apart) and bright */
   if(Math.max(R,Gc,Bc)>=150&&(R*col[0]+Gc*col[1]+Bc*col[2])/(Math.hypot(R,Gc,Bc)*cl)>.99)glow++;
   /* the band from the crown to under the shoulders, the body's own width and a little more (not the weapon out in front) */
   if(uy<=-30&&ux>=-32&&ux<=16){band++;if(ux<bx0)bx0=ux;if(ux>bx1)bx1=ux}
   /* the face: the box around where the gate scene lights the eyes */
   if(ux>=-2&&ux<=8.5&&uy>=-48.5&&uy<=-39){hn++;if(L<75)hd++}}
  return{n:Math.round(n/q/q),dark:r3(dark/n),white:r3(white/n),top:r1(top),bot:r1(bot),band:Math.round(band/q/q),bw:r1(bx1-bx0),glow:Math.round(glow/q/q),x1:r1(x1),x0:r1(x0),face:r3(hd/Math.max(1,hn)),edge}};
 /* the eye: the pixel nearest the boss's colour within 2 units of where the gate scene lights the eyes (s.ey) */
 const eye=(p,t)=>{const {d,w,q}=p,col=rgb(MB[t].col),E=[[2.6,-44.3],[6.6,-44.3]];let best=1e9;
  for(const e of E)for(let uy=e[1]-2;uy<=e[1]+2;uy+=.5/q)for(let ux=e[0]-2;ux<=e[0]+2;ux+=.5/q){const k=(Math.floor((uy+92)*q)*w+Math.floor((ux+EX)*q))*4;if(d[k+3]<=128)continue;
   const dd=Math.abs(d[k]-col[0])+Math.abs(d[k+1]-col[1])+Math.abs(d[k+2]-col[2]);if(dd<best)best=dd}return best};
 const diff=(a,b)=>{let n=0,m=0;for(let k=0;k<a.d.length;k+=4){const oa=a.d[k+3]>128,ob=b.d[k+3]>128;if(!oa&&!ob)continue;n++;if(oa!==ob||Math.abs(a.d[k]-b.d[k])+Math.abs(a.d[k+1]-b.d[k+1])+Math.abs(a.d[k+2]-b.d[k+2])>60)m++}return r3(m/n)};
 /* a number made of every pixel of a picture */
 const hash=d=>{let h=2166136261;for(let i=0;i<d.length;i++){h^=d[i];h=Math.imul(h,16777619)}return (h>>>0).toString(36)+'.'+d.length};
 const NOW={};
 for(const t of TPS){const R={},o=mkB(t,1),p1=pic(o);R.idle=meas(p1,t);R.eye=eye(p1,t);
  const o2=mkB(t,2),p2=pic(o2);R.ph2=diff(p1,p2);R.ph2m=meas(p2,t);R.eye2=eye(p2,t);
  {const w=mkB(t,1);w.px=w.x-1.4;R.walk=meas(pic(w,1.42),t)}
  {const s=mkB(t,1);s.s='stagger';R.stag=meas(pic(s),t)}
  {const f=mkB(t,1);f.hf=.1;R.flash=[pale(p1)[0],...pale(pic(f))]}
  /* a little life at rest: the standing picture a third of a second later is not the same picture */
  R.life=diff(p1,pic(mkB(t,1),1.63));
  /* every move: its wind-up, and its blow cutting down and cutting up (human() takes the cut from floor(x/40+a)) */
  R.mv={};let edge=R.idle.edge+R.ph2m.edge+R.walk.edge+R.stag.edge;
  for(const mm of MB[t].mv){const id=mm[0],mv=MV[id],a=mkB(t,mm[1]||1);a.s='wind';a.mv=mv;a.tel=mv.tel;a.tm=mv.wt*.4;const mw=meas(pic(a),t);
   const b=mkB(t,mm[1]||1);b.s='rec';b.mv=mv;b.tel=mv.tel;b.af=.075;const md=meas(pic(b),t);b.x=b.px=460;const mu=meas(pic(b),t);
   R.mv[id]={w:[mw.x1,mw.top,mw.bot],dn:[md.x1,md.top,md.bot],up:[mu.x1,mu.top,mu.bot]};edge+=mw.edge+md.edge+mu.edge}
  R.edge=edge;NOW[t]=R}
 /* the figures that must stay as they were: the heavy bosses, each standing, winding up and striking, and the robed, hooded merchant */
 /* recorded anew on 2026-12-25: their canvas is 20 higher, and the same shades on another line of it are rounded otherwise (no dot differs by more than one step of 255 in a colour) */
 const KEEP={},lt0=typeof gxLight==='function'?gxLight:null;if(lt0)gxLight=function(){};   /* the sky's light on a finished picture (gx) comes on top: here the bodies themselves are compared */
 {const one=(nm,o)=>{const a=[];for(const st of ['idle','wind','rec','stagger']){o.s=st;o.af=st==='rec'?.075:0;o.tel=st==='wind'?'r':'';a.push(hash(pic(o,1.3).d))}KEEP[nm]=a.join(' ')};
  for(const t of ['warlord','champion'])for(const ph of [1,2]){const o=mkB(t,ph);o.guard=t==='champion'&&ph<2?1:0;one(t+ph,o)}
  /* the merchant and the ferryman: human() called by hand with a robe and a hood */
  {const c=document.createElement('canvas');c.width=144;c.height=124;const x=c.getContext('2d'),o0=g;x.setTransform(1,0,0,1,60,92);g=x;T=1.3;
   try{human({hf:0,x:420,px:420,a:1,s:'idle',af:0,guard:0},{b:['#3a2a5a','#7a5ab0'],sk:'#e8c8a8',gear:'hood',wp:'none',eye:'#ffffff',robe:1})}finally{g=o0}
   KEEP.robed=hash(x.getImageData(0,0,144,124).data)}}
 if(lt0)gxLight=lt0;NOW.keep=KEEP;out.data.now=NOW;
 const NM={archmage:'the Archmage',necro:'the Necromancer',duelist:'the Duelist'};
 for(const t of TPS){const N=NOW[t],B=BASE&&BASE[t],nm=NM[t];if(!B){rec(nm+': the numbers of the build before are in this file',false,'BASE missing');continue}
  {const up=t==='duelist'?.02:.04;rec(nm+' is darker: the share of dark pixels of the body grew by at least '+up,N.idle.dark>=B.idle.dark+up,{now:N.idle.dark,base:B.idle.dark})}   /* his red doublet and feather, 2026-12-22 */
  rec(nm+': the face is in shadow (the share of dark pixels around the eyes grew by at least 0.10: the Necromancer\'s is a pale skull with black sockets, the other two are all shadow)',N.idle.face>=B.idle.face+.1,{now:N.idle.face,base:B.idle.face});
  rec(nm+' has more shape at the head and shoulders: at least 1.12x the pixels in the band from the crown to under the shoulders',N.idle.band>=B.idle.band*1.12,{now:N.idle.band,base:B.idle.band,bw:N.idle.bw,bw0:B.idle.bw});
  rec(nm+': the eyes glow in the boss\'s own colour (a pixel within 40 of MB.col where the gate scene lights them), in both phases',N.eye<40&&N.eye2<40,{eye:N.eye,eye2:N.eye2,base:B.eye});
  rec(nm+': in the second phase more glows (at least 1.2x the lit pixels of the first phase, and at least 20 more)',N.ph2m.glow>=N.idle.glow*1.2&&N.ph2m.glow>=N.idle.glow+20,{ph1:N.idle.glow,ph2:N.ph2m.glow,base:[B.idle.glow,B.ph2m.glow]});
  rec(nm+': the second phase looks different from the first (at least 3% of the pixels)',N.ph2>=.03,{ph2:N.ph2,base:B.ph2});
  const tl=t==='duelist'?4.5:3.5;   /* the Duelist: a peaked hood since 2026-12-22, his flat hat before (the owner wants nothing from a later age) */
  rec(nm+': standing, walking and staggered the picture is as tall as before (the top within '+tl+', the feet within 1)',['idle','walk','stag'].every(k=>Math.abs(N[k].top-B[k].top)<=tl&&Math.abs(N[k].bot-B[k].bot)<=1),{now:[N.idle.top,N.idle.bot,N.walk.top,N.walk.bot,N.stag.top,N.stag.bot],base:[B.idle.top,B.idle.bot,B.walk.top,B.walk.bot,B.stag.top,B.stag.bot]});
  const bad=[];let worst=0,wx=0,ww=0;for(const id in B.mv){const a=N.mv[id],b=B.mv[id];if(!a){if(!(t==='necro'&&id==='wraiths'))bad.push(id+' missing');continue}for(const k of ['w','dn','up']){const dx=Math.abs(a[k][0]-b[k][0]),dy=Math.max(Math.abs(a[k][1]-b[k][1]),Math.abs(a[k][2]-b[k][2]));if(k!=='w'&&dx>wx)wx=dx;if(k==='w'&&dx>ww)ww=dx;if(dy>worst)worst=dy;if(k!=='w'&&dx>2||dy>Math.max(4,tl))bad.push(id+' '+k+' '+a[k]+' was '+b[k])}}
  out.data['reach_'+t]={front:r1(wx),upDown:r1(worst),windFront:r1(ww)};
  rec(nm+': in every move\'s blow or cast (cut down and cut up) the picture reaches as far forward as before (within 2), and in its wind-up and blow as high and low (within '+Math.max(4,tl)+'; a wind-up\'s front is the body, not the weapon, and is not judged)',!bad.length&&Object.keys(N.mv).length===Object.keys(B.mv).length+(t==='necro'?0:1)&&!N.mv.wraiths&&(q=>!!q&&['dn','up'].every(k=>[0,1,2].every(j=>Math.abs(q[k][j]-N.mv[MB[t].mv[0][0]][k][j])<=4)))(N.mv[{archmage:'gLance',necro:'gLance',duelist:'gCoup'}[t]]),{bad:bad.slice(0,6),n:Object.keys(N.mv),front:r1(wx),upDown:r1(worst)});
  rec(nm+': struck, the picture is washed pale (60 brighter or more, and 165 of 255 or more), and 6 tones or more are left of its drawing',N.flash[1]>=N.flash[0]+60&&N.flash[1]>=165&&N.flash[2]>=6,{now:N.flash});
  rec(nm+': standing still, something moves (a third of a second later at least 2% of the pixels differ)',N.life>=.02,{now:N.life,base:B.life});
  rec(nm+': no pose reaches the edge of the picture (nothing is cut off)',N.edge===0,{edge:N.edge})}
 /* everybody else is pixel for pixel what they were on the build before */
 if(BASE&&BASE.keep){const K=BASE.keep,df=a=>a.filter(k=>KEEP[k]!==K[k]);
  let d=df(['warlord1','warlord2','champion1','champion2']);rec('the Warlord (as of his skull flag and buckle, 2026-12-22) and the Champion are pixel for pixel as before (standing, winding up, striking, staggered; both phases)',!d.length,{differ:d});
  d=df(['robed']);rec('a robed, hooded figure like the merchant is pixel for pixel as before (the ordinary foes have bodies of their own since the gx looks: new-looks.js)',!d.length,{differ:d})}
 else rec('the pictures of the figures that must not change are in this file',false,'BASE.keep missing');
 /* nothing in the drawing asks the game for a random number: the game's rnd is Math.random itself, which a page cannot rewind or count, so
    this reads the drawing functions' own text, and checks that 100 draws leave the game's state alone */
 {const fns=['human','gear','eweap','miniExtra','eBody','limb','bone2','mnbC','mnbFl','mnbBack','mnbRobe','mnbSh','mnbBody','mnbTop','mnbHat','mnbCowl','mnbMask','mnbFace','mnbStaff','mnbSkl','mnbSky'],hit=[],seen=[];
  for(const f of fns){let fn=null;try{fn=(0,eval)(f)}catch(e){}if(typeof fn!=='function')continue;seen.push(f);if(/\brnd\s*\(|Math\.random|\brnd\b/.test(String(fn)))hit.push(f)}
  out.data.fns=seen.join(' ');
  rec('the drawing of these bosses never calls rnd() (the text of the drawing functions holds neither rnd nor Math.random; the new ones, mnb..., are among them)',!hit.length&&seen.includes('human')&&seen.includes('mnbFace')&&seen.includes('mnbStaff'),{hit,seen});
  const os=TPS.map((t,i)=>{const o=mkB(t,1+(i%2));o.x=o.px=300+i*120;return o});enemies=os;fade=0;cam=0;const st=()=>JSON.stringify(os.map(o=>[o.x,o.y,o.hp,o.s,o.tm,o.ph,o.a,o.af])),n=()=>[eshots.length,zones.length,blasts.length,fx.length].join(),k0=st(),n0=n();
  let err='';try{for(let i=0;i<100;i++){T=1+i/30;for(const o of os){if(o.sv)o.sv.t=-9;drawE(o)}}}catch(e){err=String(e)}
  const k1=st(),n1=n();
  rec('100 draws of the three change nothing in the game (the bosses, the particles, the shots and zones are as they were)',!err&&k0===k1&&n0===n1,{err,k0,k1,n0,n1})}
 /* how long 2,000 paintings of each boss take (recorded, not judged: machines differ) */
 {const ms={};for(const t of TPS){const o=mkB(t,2);pic(o);const t0=performance.now();for(let i=0;i<2000;i++){T=1+i/30;o.sv.t=-9;eSprite(o)}o.sv.x.getImageData(0,0,1,1);ms[t]=Math.round(performance.now()-t0)}out.data.ms2000=ms}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

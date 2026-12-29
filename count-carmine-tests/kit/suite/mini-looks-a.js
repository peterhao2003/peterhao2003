/* the menacing look of the three heavy mini bosses (the Warlord, the Golem, the Champion). The owner: "make mini boss and boss more
   menacing designs". A drawing-only change, so this measures pictures: each boss's own picture (eSprite) at a fixed clock, compared with the
   numbers of the build before it (BASE, recorded on that build with this same file: units are the body's own, 1 = 1 px at size 1).
   It must fail on the build before: darker, broader at the shoulders, an eye in the boss's colour, and a second phase that looks different.
   2.10.0: each of them has one golden move more (gCleave, gFist, gVerdict); its blow is painted like the blow of his first move (within 4). */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;window.requestAnimationFrame=()=>0;
 localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null;setupStage(4,routeOpts(4)[0]);cut=null;zones=[];eshots=[];enemies=[];
 const r1=x=>Math.round(x*10)/10,r3=x=>Math.round(x*1000)/1000,TPS=['warlord','golem','champion'];
 const BASE={"warlord":{"idle":{"n":2505,"dark":0.615,"white":0,"top":-68.3,"bot":0.9,"band":334,"bw":29.7,"glow":8,"x1":52.9,"edge":0},"eye":80,"ph2":0,"ph2m":{"n":2505,"dark":0.615,"white":0,"top":-68.3,"bot":0.9,"band":334,"bw":29.7,"glow":8,"x1":52.9,"edge":0},"eye2":80,"walk":{"n":2609,"dark":0.629,"white":0,"top":-71.1,"bot":2,"band":349,"bw":33.1,"glow":10,"x1":54,"edge":0},"stag":{"n":2521,"dark":0.614,"white":0,"top":-64.3,"bot":0.9,"band":378,"bw":55.4,"glow":8,"x1":51.1,"edge":0},"flash":0.976,"mv":{"cleave":{"w":[28.3,-79.1,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"slam":{"w":[11.7,-70.6,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"charge":{"w":[28.3,-79.1,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"leap":{"w":[11.7,-70.6,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"floor":{"w":[11.7,-70.6,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"upcut":{"w":[11.7,-70.6,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"axe":{"w":[28.3,-79.1,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]},"hook":{"w":[28.3,-79.1,2.6],"dn":[59.7,-71.1,1.4],"up":[58.6,-71.1,1.4]}},"edge":0},"golem":{"idle":{"n":1833,"dark":0.199,"white":0,"top":-51.8,"bot":0.1,"band":418,"bw":51,"glow":38,"x1":26.9,"edge":0},"eye":0,"ph2":0.131,"ph2m":{"n":1833,"dark":0.199,"white":0,"top":-51.8,"bot":0.1,"band":418,"bw":51,"glow":35,"x1":26.9,"edge":0},"eye2":0,"walk":{"n":1754,"dark":0.204,"white":0,"top":-53.2,"bot":0.1,"band":443,"bw":48.6,"glow":63,"x1":28.8,"edge":0},"stag":{"n":1833,"dark":0.199,"white":0,"top":-51.8,"bot":0.1,"band":418,"bw":51,"glow":38,"x1":26.9,"edge":0},"flash":0.735,"mv":{"smash":{"w":[46.4,-53.2,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"floor":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"boulder":{"w":[46.4,-53.2,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"roll":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"spikes":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"flare":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"pillars":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]},"rocks":{"w":[26.9,-51.8,0.1],"dn":[26.9,-51.8,0.1],"up":[26.9,-51.8,0.1]}},"roll":[20.2,-40.3,0.1],"edge":0},"champion":{"idle":{"n":1766,"dark":0.673,"white":0,"top":-67.3,"bot":0.8,"band":358,"bw":31.9,"glow":467,"x1":44.1,"edge":0},"eye":152,"ph2":0,"ph2m":{"n":1766,"dark":0.673,"white":0,"top":-67.3,"bot":0.8,"band":358,"bw":31.9,"glow":467,"x1":44.1,"edge":0},"eye2":152,"walk":{"n":1873,"dark":0.686,"white":0,"top":-69.8,"bot":2.1,"band":380,"bw":33.1,"glow":608,"x1":44.7,"edge":0},"stag":{"n":1774,"dark":0.666,"white":0,"top":-66.7,"bot":0.8,"band":363,"bw":34.4,"glow":457,"x1":41.6,"edge":0},"flash":0.943,"mv":{"combo":{"w":[17.2,-71.7,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"bash":{"w":[17.2,-71.7,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"slam":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"beam":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"leap":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"floor":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"upcut":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"whirl":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]},"brand":{"w":[12.8,-66.1,2.7],"dn":[50.3,-67.3,1.4],"up":[49.1,-67.3,1.4]}},"edge":0}};
 const rgb=c=>[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];
 const mkB=(t,ph)=>{const o=mk(t,420,G);o.px=o.x;o.a=0;o.f=1;o.s='idle';o.tm=99;o.ph=ph||1;o.on=true;o.hf=0;o.af=0;o.guard=0;o.roll=0;o.mv=null;o.tel='';return o};
 /* the boss's picture, measured: opaque = alpha over 128 */
 const pic=(o,tt)=>{T=tt===undefined?1.3:tt;o.sv=null;const sp=eSprite(o),w=sp.c.width,h=sp.c.height;return{d:sp.x.getImageData(0,0,w,h).data,w,h,q:sp.q}};
 /* how bright a picture is on the whole (0..255), and how many tones it has (16 steps a colour): a struck foe is washed pale, its lines stay (akWash) */
 const pale=p=>{let n=0,s=0;const c=new Set();for(let k=0;k<p.d.length;k+=4)if(p.d[k+3]>128){n++;s+=.3*p.d[k]+.59*p.d[k+1]+.11*p.d[k+2];c.add((p.d[k]>>4)*256+(p.d[k+1]>>4)*16+(p.d[k+2]>>4))}return[Math.round(s/Math.max(1,n)),c.size]};
 const GLOW=(t,ph)=>t==='golem'&&ph>1?'#ff8a3a':MB[t].col;   /* the Golem's core turns orange in its second phase, as before */
 const meas=(p,t,ph)=>{const {d,w,h,q}=p,gol=t==='golem',col=rgb(GLOW(t,ph)),cl=Math.hypot(col[0],col[1],col[2]),by0=gol?-52:-51,by1=gol?-34:-34;
  let n=0,dark=0,white=0,top=1e9,bot=-1e9,band=0,bx0=1e9,bx1=-1e9,x1=-1e9,glow=0,edge=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=(y*w+x)*4;if(d[k+3]<=128)continue;n++;const R=d[k],Gc=d[k+1],Bc=d[k+2],ux=(x+.5)/q-EX,uy=(y+.5)/q-EY;
   if(.3*R+.59*Gc+.11*Bc<75)dark++;if(R>235&&Gc>235&&Bc>235)white++;if(uy<top)top=uy;if(uy>bot)bot=uy;if(x<1||y<1||x>w-2||y>h-2)edge++;
   if(ux>x1)x1=ux;
   /* lit: of the glow colour's hue (the colours' directions less than 8 degrees apart) and not dim */
   if(Math.max(R,Gc,Bc)>=110&&(R*col[0]+Gc*col[1]+Bc*col[2])/(Math.hypot(R,Gc,Bc)*cl)>.99)glow++;
   if(uy>=by0&&uy<=by1&&ux>=-32&&ux<=24){band++;if(ux<bx0)bx0=ux;if(ux>bx1)bx1=ux}
}
  return{n:Math.round(n/q/q),dark:r3(dark/n),white:r3(white/n),top:r1(top),bot:r1(bot),band:Math.round(band/q/q),bw:r1(bx1-bx0),glow:Math.round(glow/q/q),x1:r1(x1),edge}};
 /* the eye: the pixel nearest the boss's colour within 2 units of where the gate scene lights the eyes (s.ey) */
 const eye=(p,t,ph)=>{const {d,w,q}=p,col=rgb(GLOW(t,ph)),tall=t==='golem'?0:4,E=t==='golem'?[[2.2,-46.8],[-1.8,-46.8]]:[[2.6,-44.3-tall],[6.6,-44.3-tall]];let best=1e9;
  for(const e of E)for(let uy=e[1]-2;uy<=e[1]+2;uy+=.5/q)for(let ux=e[0]-2;ux<=e[0]+2;ux+=.5/q){const k=(Math.floor((uy+EY)*q)*w+Math.floor((ux+EX)*q))*4;if(d[k+3]<=128)continue;
   const dd=Math.abs(d[k]-col[0])+Math.abs(d[k+1]-col[1])+Math.abs(d[k+2]-col[2]);if(dd<best)best=dd}return best};
 const diff=(a,b)=>{let n=0,m=0;for(let k=0;k<a.d.length;k+=4){const oa=a.d[k+3]>128,ob=b.d[k+3]>128;if(!oa&&!ob)continue;n++;if(oa!==ob||Math.abs(a.d[k]-b.d[k])+Math.abs(a.d[k+1]-b.d[k+1])+Math.abs(a.d[k+2]-b.d[k+2])>60)m++}return r3(m/n)};
 const NOW={};
 for(const t of TPS){const R={},o=mkB(t,1),p1=pic(o);R.idle=meas(p1,t);R.eye=eye(p1,t);
  const o2=mkB(t,2),p2=pic(o2);R.ph2=diff(p1,p2);R.ph2m=meas(p2,t,2);R.eye2=eye(p2,t,2);
  {const w=mkB(t,1);w.px=w.x-1.4;R.walk=meas(pic(w,1.42),t)}
  {const s=mkB(t,1);s.s='stagger';R.stag=meas(pic(s),t)}
  {const f=mkB(t,1);f.hf=.1;R.flash=[pale(p1)[0],...pale(pic(f))]}
  /* every move: its wind-up, and its blow cutting down and cutting up (human() takes the cut from floor(x/40+a)) */
  R.mv={};let edge=R.idle.edge+R.ph2m.edge+R.walk.edge;
  for(const mm of MB[t].mv){const id=mm[0],mv=MV[id],a=mkB(t,mm[1]||1);a.s='wind';a.mv=mv;a.tel=mv.tel;a.tm=mv.wt*.4;const mw=meas(pic(a),t);
   const b=mkB(t,mm[1]||1);b.s='rec';b.mv=mv;b.tel=mv.tel;b.af=.075;const md=meas(pic(b),t);b.x=b.px=460;const mu=meas(pic(b),t);
   R.mv[id]={w:[mw.x1,mw.top,mw.bot],dn:[md.x1,md.top,md.bot],up:[mu.x1,mu.top,mu.bot]};edge+=mw.edge+md.edge+mu.edge}
  if(t==='golem'){const r=mkB(t,2);r.roll=1;r.s='run';const m=meas(pic(r),t);R.roll=[m.x1,m.top,m.bot];edge+=m.edge}
  R.edge=edge;NOW[t]=R}
 out.data.now=NOW;
 const NM={warlord:'the Warlord',golem:'the Golem',champion:'the Champion'};
 for(const t of TPS){const N=NOW[t],B=BASE&&BASE[t],nm=NM[t];if(!B){rec(nm+': the numbers of the build before are in this file',false,'BASE missing');continue}
  rec(nm+' is darker: the share of dark pixels of his body grew by at least 0.10',N.idle.dark>=B.idle.dark+.1,{now:N.idle.dark,base:B.idle.dark});
  rec(nm+' is broader at the shoulders: at least 1.2x the pixels in the band from the crown to under the shoulders',N.idle.band>=B.idle.band*1.2,{now:N.idle.band,base:B.idle.band,bw:N.idle.bw,bw0:B.idle.bw});
  rec(nm+': the eye glows in the boss\'s own colour (a pixel within 70 of MB.col where the eyes are), in both phases',N.eye<70&&N.eye2<70,{eye:N.eye,eye2:N.eye2,base:B.eye});
  if(t==='golem')rec(nm+': fissures glow in the core\'s colour (at least 2x the lit pixels of before)',N.idle.glow>=B.idle.glow*2,{now:N.idle.glow,base:B.idle.glow});
  rec(nm+': in the second phase more of him glows (at least 1.25x the lit pixels of his first phase)',N.ph2m.glow>=N.idle.glow*1.25&&N.ph2m.glow>=20,{ph1:N.idle.glow,ph2:N.ph2m.glow,base:[B.idle.glow,B.ph2m.glow]});
  rec(nm+': standing, walking and staggered he is as tall as before (the top within 3, the feet within 1)',['idle','walk','stag'].every(k=>Math.abs(N[k].top-B[k].top)<=3&&Math.abs(N[k].bot-B[k].bot)<=1),{now:[N.idle.top,N.idle.bot,N.walk.top,N.walk.bot,N.stag.top,N.stag.bot],base:[B.idle.top,B.idle.bot,B.walk.top,B.walk.bot,B.stag.top,B.stag.bot]});
  const bad=[];let worst=0,wx=0;for(const id in B.mv){const a=N.mv[id],b=B.mv[id];if(!a){bad.push(id+' missing');continue}for(const k of ['w','dn','up']){const dx=Math.abs(a[k][0]-b[k][0]),dy=Math.max(Math.abs(a[k][1]-b[k][1]),Math.abs(a[k][2]-b[k][2]));if(k!=='w'&&dx>wx)wx=dx;if(dy>worst)worst=dy;if(k!=='w'&&dx>2||dy>4)bad.push(id+' '+k+' '+a[k]+' was '+b[k])}}
  out.data['reach_'+t]={front:r1(wx),upDown:r1(worst)};
  rec(nm+': in every move\'s blow (cut down and cut up) the picture reaches as far forward as before (within 2), and in its wind-up and blow as high and low (within 4: the weapon\'s head is broader; a wind-up\'s front is the new shoulder spike, not judged)',!bad.length&&Object.keys(N.mv).length===Object.keys(B.mv).length+1&&(q=>!!q&&['dn','up'].every(k=>[0,1,2].every(j=>Math.abs(q[k][j]-N.mv[MB[t].mv[0][0]][k][j])<=4)))(N.mv[{warlord:'gCleave',golem:'gFist',champion:'gVerdict'}[t]]),{bad:bad.slice(0,6),n:Object.keys(N.mv),front:r1(wx),upDown:r1(worst)});
  if(t==='golem')rec(nm+': rolled up he is the same ball (front, top and floor within 1)',[0,1,2].every(i=>Math.abs(N.roll[i]-B.roll[i])<=1),{now:N.roll,base:B.roll});
  rec(nm+': the second phase looks different from the first (at least 3% of his pixels)',N.ph2>=.03,{ph2:N.ph2,base:B.ph2});
  rec(nm+': struck, he is washed pale (the whole picture 60 brighter or more, and 165 of 255 or more), and 6 tones or more are left of his drawing',N.flash[1]>=N.flash[0]+60&&N.flash[1]>=165&&N.flash[2]>=6,{now:N.flash});
  rec(nm+': no pose reaches the edge of his picture (nothing is cut off)',N.edge===0,{edge:N.edge})}
 /* nothing in the drawing asks the game for a random number: the game's rnd is Math.random itself, which a page cannot rewind or count, so
    this reads the drawing functions' own text, and checks that 100 draws leave the game's state alone */
 {const fns=['human','gear','eweap','miniExtra','dGolem','eBody','limb','bone2','menCape','menPaul','menBody','menTop','menHelm','menFace','menSword','menShield'],hit=[],seen=[];
  for(const f of fns){let fn=null;try{fn=(0,eval)(f)}catch(e){}if(typeof fn!=='function')continue;seen.push(f);if(/\brnd\s*\(|Math\.random|\brnd\b/.test(String(fn)))hit.push(f)}
  out.data.fns=seen.join(' ');
  rec('the drawing of these bosses never calls rnd() (the text of '+seen.length+' drawing functions holds neither rnd nor Math.random)',!hit.length&&seen.includes('human')&&seen.includes('dGolem'),{hit,seen});
  const os=TPS.map((t,i)=>{const o=mkB(t,1+(i%2));o.x=o.px=300+i*120;return o});enemies=os;fade=0;cam=0;const k0=JSON.stringify(os.map(o=>[o.x,o.y,o.hp,o.s,o.tm,o.ph,o.a,o.af])),n0=[eshots.length,zones.length,blasts.length].join();
  let err='';try{for(let i=0;i<100;i++){T=1+i/30;for(const o of os){if(o.sv)o.sv.t=-9;drawE(o)}}}catch(e){err=String(e)}
  const k1=JSON.stringify(os.map(o=>[o.x,o.y,o.hp,o.s,o.tm,o.ph,o.a,o.af])),n1=[eshots.length,zones.length,blasts.length].join();
  rec('100 draws of the three change nothing in the game (the bosses, the particles, the shots and zones are as they were)',!err&&k0===k1&&n0===n1,{err,k0,k1,n0,n1})}
 /* how long 2,000 paintings of each boss take (recorded, not judged: machines differ) */
 {const ms={};for(const t of TPS){const o=mkB(t,2);pic(o);const t0=performance.now();for(let i=0;i<2000;i++){T=1+i/30;o.sv.t=-9;eSprite(o)}o.sv.x.getImageData(0,0,1,1);ms[t]=Math.round(performance.now()-t0)}out.data.ms2000=ms}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

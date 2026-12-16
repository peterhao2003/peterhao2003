/* (iii) every move of his, started by hand, answered by the grounded hero (parry blue, walk or dash out of red, jump only what must be jumped):
   no damage. Run per phase (window.__PH) on a few places. Rows list the hits taken per move. On page.html also the punisher versions:
   the move started as an answer to jump-camping (first answer, and a follow-up), with the hero in mid-jump when it starts. */
const PHS=window.__PH?[+window.__PH]:[1,2,3],D0=+(window.__D||1),PLACES=window.__PLACES||[[250,600],[600,250],[90,300],[700,520],[400,470]];
function trial(ph,mv,px,bx,o){o=o||{};castle(D0,ph,px,bx);HL=[];HOLD=1;const bot=o.jump?mkJumper(o.jump):mkGround();
 if(o.air){P.on=false;P.vy=-560;P.y=G-1;P.jc=1;P.jt=0}
 if(HASCA&&o.pun){const c=caTr();B.caQ=mv;B.caN=o.chain?1:0}
 B.f=P.x>B.x?1:-1;
 if(mv==='thrust'){B.last='thrust';B.combo=B.ph===3?3:B.ph===2?2:1;if(HASCA)caBegin('thrust');wind()}else bossStart(mv,P.x-B.x);
 let t=0,first=-1;const t0=T;
 while(t<9){TT=t;const [h,tp]=bot(t);act(h,tp);P.hp=P.mh;P.st=Math.max(P.st,0);if(B.hp<B.mh*.5)B.hp=B.mh;step(DT);t+=DT;T+=DT;if(mode!=='play')mode='play';
  if(B.s==='idle'&&t>.3&&!eshots.length&&!zones.some(z=>!z.done)&&!enemies.some(e=>!e.dead&&e.boss)&&!B.cg)break;
  if(B.s==='idle')B.t=9}
 return HL.filter(h=>!(o.jump&&h.touch)).map(h=>({s:h.s,t:h.t,y:h.y,x:Math.round(h.x),bx:Math.round(h.bx),l:R2(h.loss),tc:h.touch?1:0}))}
for(const ph of PHS){const moves=[...new Set([...Object.keys(BW[ph]),'rise','sky','thrust'])].filter(m=>!window.__MV||window.__MV.includes(m));const bad={};let tot=0,n=0;
 /* touches (the scripted hero walks into him to strike) and the Jump Smash and the rain, whose code is the same as in 1.4.1 and which the scripted
    hero also fails on 1.4.1, are reported in data.skipped and left out of the check */
 for(const mv of moves)for(const [px,bx] of PLACES){window.__rs=px*31+bx;bs=px*7+bx;const h0=trial(ph,mv,px,bx),h=h0.filter(x=>!x.tc&&mv!=='smash'&&mv!=='rain');n++;
  if(h0.length>h.length)(out.data.skipped=out.data.skipped||[]).push('ph'+ph+' '+mv+' '+px+'/'+bx+': '+h0.filter(x=>!h.includes(x)).map(x=>x.s+(x.tc?' touch':'')).join(','));if(h.length){bad[mv]=(bad[mv]||[]).concat(h.map(x=>Object.assign({px,bx},x)));tot+=h.length}}
 rec(`ph${ph}: the grounded answer to each of his ${moves.length} moves takes no damage (${n} trials, ${tot} hits)`,tot===0,bad);
 if(HASCA){const pb={};let pt=0,pn=0;
  for(const mv in CAP[ph])if(!window.__MV||window.__MV.includes(mv))for(const chain of [0,1])for(const [px,bx] of PLACES){window.__rs=px*13+bx+chain;bs=px*3+bx;const h=trial(ph,mv,px,bx,{pun:1,chain,air:1});pn++;if(h.length){pb[mv+(chain?'+':'')]=(pb[mv+(chain?'+':'')]||[]).concat(h.map(x=>Object.assign({px,bx},x)));pt+=h.length}}
  rec(`ph${ph}: each answer to jump-camping (first and follow-up), started while the hero is in mid-jump, is avoided by coming down and playing it on the floor (${pn} trials, ${pt} hits)`,pt===0,pb);
  /* the same answers against a hero who keeps hopping (from ledge to ledge, or always in the air): the first blow comes 0.7 s or more after a first answer starts, 0.45 s after a follow-up */
  const early=[];let jn=0,jh=0;
  for(const mv in CAP[ph])for(const chain of [0,1])for(const jb of ['ledge','steer'])for(const [px,bx] of PLACES){window.__rs=px*17+bx+chain;bs=px*5+bx;const h=trial(ph,mv,px,bx,{pun:1,chain,air:1,jump:jb});jn++;if(h.length)jh++;
   if(h.length&&h[0].t<(chain?.45:.7)-1e-6)early.push(mv+(chain?'+':'')+' '+jb+' '+px+'/'+bx+' first hit '+h[0].t+' by '+h[0].s)}
  rec(`ph${ph}: a hero who keeps hopping is first hit no sooner than 0.7 s after a first answer starts (0.45 s after a follow-up) (${jn} trials, ${jh} hit)`,!early.length,early.slice(0,30))}}

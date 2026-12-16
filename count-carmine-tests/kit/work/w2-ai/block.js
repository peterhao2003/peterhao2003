/* ---------- the smarter mini bosses, finished: how often they answer a hero who camps in the air, and how long each answer warns ----------
   A camping hero (maCamp) is answered by a move that reaches the air (maPick), but never by more than AI2CAP answers in a row: then a move of the
   round comes (pickMove), so every move of the boss still shows up in a fight. A hero who camps hard (more than AI2HA of the last 4 s off the floor,
   AI2HJ jumps in 4 s, or under 40% health) gets up to 3 answers in a row, one who only jumps a lot gets answers and other moves by turns.
   A move of his phase that he has not shown yet in this fight comes before the rest of the round, so a short fight still sees them all.
   Every answer warns long enough to come down to the floor and play it there: at least MAW s for a first answer and MAW2 s for a follow-up,
   and never less than the time the hero needs to land plus AI2FM s */
const AI2HA=.75,AI2HJ=6,AI2CAP=[1,3],AI2FM=.2;
/* Count Carmine idles this much less between moves while the hero camps in the air (caIdle), and answers his camping this often (always when he is low) */
const AI2CI=.75,AI2CP=.96;
/* a blow of an answer to camping (a mini boss's or the Count's) that lands hurts this many times as much: off the floor you are theirs */
const AI2PD=1.25;
/* how much faster the mini bosses walk than in 1.4.1, by difficulty: Easy keeps the old pace. A boss who has not yet shown a move of his phase
   that needs the hero nearer than he is now walks in 40% faster still, so a hero who keeps away does not hide that move from him */
const AI2WK=[1,MASPD,MASPD,MASPD];
function ai2Wk(o,ad){const mu=o.mu||{};return(AI2WK[DIFF]||MASPD)*(MB[o.t].mv.some(m=>m[1]<=o.ph&&!mu[m[0]]&&ad>(m[3]||9999))?1.4:1)}
/* how long the hero needs to reach the floor if he stops jumping now (gravity 1500, as in land(); a ledge on a boss island breaks under him) */
function ai2Fall(){if(P.on&&P.y>=G-2)return 0;const v=P.on?0:P.vy,h=Math.max(0,G-P.y);return(-v+Math.sqrt(v*v+3000*h))/1500}
function ai2Hard(o){const k=o.maK;return!!k&&(maLow()||k.b.reduce((a,b)=>a+b,0)/4>AI2HA||k.js.length>=AI2HJ)}
/* a move of his phase never used in this fight that he can use from here (the same limits as pickMove), or null. When none can, one that wants
   you further away comes anyway (and blink from anywhere), as in pickMove: so a hero who keeps close does not hide a move from him */
function ai2New(o,ad){const M=MB[o.t],mu=o.mu=o.mu||{},dk=o.dk=o.dk||{};
 const ok=(m,nr)=>m[1]<=o.ph&&!mu[m[0]]&&m[0]!==o.last&&!((m[0]==='summon'||m[0]==='wraiths')&&minions(o)>=3)&&(nr||ad>=(m[2]||0))&&(nr&&m[0]==='blink'||ad<=(m[3]||9999));
 let l=M.mv.filter(m=>ok(m));if(!l.length)l=M.mv.filter(m=>ok(m,1));
 const r=l.filter(m=>(m[2]||0)>M.keep[1]||(m[3]||9999)<900);if(r.length)l=r;   /* one that works only within a reach (or further than he likes to keep you) first, while you are there */
 if(!l.length)return null;const id=l[Math.floor(rnd()*l.length)][0];dk[id]=mu[id]=1;return id}
/* his next move: an opening or a camping hero first (maPick), else a move not shown yet, else the round (pickMove); o.ai2N counts the answers in a row,
   o.ai2W is the warning the next answer needs. The ledge he camps on still shatters first (pickMove) */
function ai2Pick(o,ad){const k=o.maK,M=MB[o.t];
 if(M.melee&&P.camp>2.2&&o.last!=='shatter'&&PL.some(p=>!p.dead&&Math.abs(p.y-P.y)<3&&P.x>p.x-8&&P.x<p.x+p.w+8))return pickMove(o,ad);
 if(k&&!(k.op>0)&&(o.ai2N|0)>=AI2CAP[ai2Hard(o)?1:0]&&maCamp(o)){o.ai2N=0;return ai2New(o,ad)||pickMove(o,ad)}
 const id=maPick(o,ad);
 if(id&&k&&k.cw){o.ai2N=(o.ai2N|0)+1;o.ai2W=Math.max(MAW,ai2Fall()+AI2FM);return id}
 if(!id)o.ai2N=0;return id||ai2New(o,ad)||pickMove(o,ad)}

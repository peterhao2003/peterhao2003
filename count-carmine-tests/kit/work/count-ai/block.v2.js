/* ---------- a smarter, faster Count (1.5.0): he watches how you fight him ----------
   B.caT keeps the last 4 s in 40 slices of 0.1 s: the time you spent in the air or on a ledge, and your jumps. Air time and jumps that one of his own
   moves asks for (the floor, geysers, the swarm, his phantoms, waves, crescents, the chequer, a lunge, a jump smash, a dive, the purple lunge, or any
   red circle on the floor near you) do not count: jumping those is right.
   Jump-camping: more than 55% of the last 4 s off the floor, or 4 jumps in 4 s (40% or 3 jumps while you are under 40% health). Then nearly every move
   he picks reaches the air and the ledges at once and is aimed at where you will land; if you jump again, the next answer follows at once.
   A first answer warns at least 0.7 s, a follow-up at least 0.45 s. On the floor every one of them is parried, dashed out of or simply stood under */
const CAJ={floor:1,geyser:1,swarm1:1,swarm2:1,mirror:1,wave:1,blades:1,cheq:1,fl1:1,fl2:1,sm1:1,sm2:1,sm3:1,cast:1,grab1:1,grab2:1,dive1:1,dive2:1,dive3:1};
const CAH=125,CATOP=70;   /* CAH: how high his dive and the burst of his vortex reach (a jump on the spot rises 104); CATOP: the top of the Crimson Heron */
function caTr(){return B.caT||(B.caT={a:new Array(40).fill(0),j:new Array(40).fill(0),i:0,u:0,clk:0,pjt:P.jt,nj:0,nj0:0,pok:0,np:[],far:0,wcd:0,beat:{},mv:'',mt:0})}
/* is the hero off the floor because one of his moves asks for it? */
function caFree(){
 if(CAJ[B.s])return true;
 for(const z of zones)if(!z.done&&!z.air&&!z.tide&&Math.abs(P.x-z.x)<z.r+40)return true;
 for(const a of eshots)if((a.kind==='wave'||a.kind==='clone'||a.kind==='cres'||a.kind==='brand')&&Math.abs(a.x-P.x)<260)return true;
 return false}
/* every step: the tracker, lances that lead you, and the full height of his tall red circles */
function caTrack(dt){const c=caTr();
 c.clk+=dt;c.u+=dt;while(c.u>=.1){c.u-=.1;c.i=(c.i+1)%40;c.a[c.i]=0;c.j[c.i]=0}
 const ok=!caFree(),jmp=P.jt<c.pjt;c.pjt=P.jt;   /* P.jt goes back to 0 on every jump */
 if(jmp)c.nj++;
 if(ok&&(!P.on||P.y<G-40))c.a[c.i]+=dt;if(ok&&jmp)c.j[c.i]++;
 if(P.pok&&!c.pok)c.np.push(c.clk);c.pok=P.pok;
 for(const a of eshots)if(a.caL&&!a.caD&&!(a.dl>0)){a.caD=1;let q=caPred(0);   /* a lance just loosed at you is turned to where you will be when it arrives */
  for(let k=0;k<3;k++)q=caPred(Math.hypot(q.x-a.x,q.y-26-a.y)/620);const an=Math.atan2(q.y-26-a.y,q.x-a.x);a.vx=Math.cos(an)*620;a.vy=Math.sin(an)*620;a.aim=an}
 /* a tall red circle (z.cah) also hits a hero whose feet are less than z.cah above the floor: a jump on the spot does not clear it, a dash out does */
 for(const z of zones)if(z.cah&&!z.caC&&(z.done||z.t<=dt)){z.caC=1;
  if(Math.abs(P.x-z.x)<z.r&&P.y<=G-36&&P.y>G-z.cah&&P.hurt<=0&&!cut&&mode==='play'){if(P.blk&&P.bt<=pwin()&&smax())parryFx(P.x,P.y-30);else hurtP(z.d,z.pc)}}}
function caCamp(){const c=caTr(),low=P.hp<P.mh*.4;let a=0,j=0;for(let i=0;i<40;i++){a+=c.a[i];j+=c.j[i]}
 return a/4>(low?.4:.55)||j>=(low?3:4)}
/* where the hero will be tau seconds from now if he keeps his course (gravity as in land()); he stops on the floor, or on a ledge that will be standing */
function caPred(tau){let x=P.x,y=P.y,vy=P.on?0:P.vy,t=0;if(P.on&&y>=G-2)return{x,y,t:0};
 const vx=P.dash>0?P.dd*P.dsp:(P.ivx||0),h=1/60;
 while(t<tau){const py=y;vy+=1500*h;y+=vy*h;x=clamp(x+vx*(P.dash>0&&t>P.dash?0:1)*h,30,WW-30);t+=h;
  if(vy>=0){if(y>=G)return{x,y:G,t};for(const p of PL)if(!(p.dead>t)&&x>p.x-6&&x<p.x+p.w+6&&py<=p.y+1&&y>=p.y)return{x,y:p.y,t}}}
 return{x,y,t}}
const caLand=()=>caPred(1.6);
/* his answers to jump-camping, per phase. Each reaches the air and the ledges; on the floor each is parried, dashed out of, or simply stood under */
const CAP=[null,{cahawk:2.4,stars:2,sky:1.8,rise:1.2,lance:1},{cahawk:2.2,stars:1.8,sky:1.5,rise:1,lance:1,fleche:1.4,tide:1.6},{cahawk:2.2,stars:1.8,sky:1.5,rise:1,lance:1,fleche:1.4,tide:1.6}];
const CAHN={stars:'air',rise:'air',cahawk:'cahawk',lance:'lance',fleche:'fleche',sky:''};
/* no red circle on the floor and no purple mark still to go off: an answer on top of one could leave no way out */
function caSafe(){for(const z of zones)if(!z.done&&!z.air&&!z.tide)return false;for(const a of eshots)if(a.kind==='brand')return false;return true}
function caPun(chain){const tb=Object.assign({},CAP[B.ph]);if(B.last&&tb[B.last])tb[B.last]*=.25;if(chain&&tb.tide)tb.tide*=.5;
 let sum=0;for(const k in tb)sum+=tb[k];let r=rnd()*sum;for(const k in tb){r-=tb[k];if(r<=0)return k}return'cahawk'}
function caPick(){if(!caCamp()||!caSafe()||rnd()>(P.hp<P.mh*.4?.96:.88))return'';const k=caPun(0);B.caQ=k;B.caN=0;
 if(k!=='tide'&&(!CAHN[k]||hint[CAHN[k]]))hintOnce('cajump','He reads your jumps! Off the floor you are his: keep your feet down, parry and dash');
 return k}
/* a move begins: was the one before it beaten (no hit on you since it began)? Is this one an answer to your jumping? */
function caBegin(a){const c=caTr();if(c.mv)c.beat[c.mv]=P.lh>=c.clk-c.mt-1e-6?(c.beat[c.mv]|0)+1:0;c.mv=a;c.mt=c.clk;
 B.caP=B.caQ===a?1:0;B.caQ='';if(!B.caP)B.caN=0;B.caF=B.caP&&B.caN>0?1:0;if(B.caP){c.nj0=c.nj;sfx('count_punish')}}
/* an answer ends and you have jumped again since it began: the next one follows at once (two follow-ups at most) */
function caChain(){const c=caTr();if(!B.caP||!CAP[B.ph][B.last]||(B.caN|0)>=2||c.nj===c.nj0||!caSafe()||mode!=='play')return false;
 B.caN=(B.caN|0)+1;const k=caPun(1);B.caQ=k;bossStart(k,P.x-B.x);return true}
/* the other picks are weighed by how you fight */
function caWeigh(tb){const c=caTr();
 for(const k in tb)if((c.beat[k]|0)>=2)tb[k]*=.3;   /* a move you have beaten twice running comes up less */
 c.np=c.np.filter(t=>c.clk-t<10);if(c.np.length>=2&&tb.thrust){tb.thrust*=.4;if(tb.grab)tb.grab*=1.6;if(tb.cahawk)tb.cahawk*=1.4}   /* parried twice lately: fewer plain thrusts */
 if(P.st<P.ms*.3)for(const k of ['waltz','smash','dive'])if(tb[k])tb[k]*=1.4;   /* out of breath: little guard and no dash */
 if(P.hp<P.mh*.4)for(const k of ['thrust','waltz','tp','smash','cahawk'])if(tb[k])tb[k]*=1.3}   /* you are low: he presses */
/* he idles less between moves: 15% less on Easy, 25% on Normal, 30% on Hard and God, and 30% less again while you are under 40% health */
const CAI=[.85,.75,.7,.7],caIdle=()=>(CAI[DIFF]||.75)*(P.hp<P.mh*.4?.7:1);
/* in idle: a heavy attack or a skill of yours that does not land is answered at once by a thrust, blinking in if he must */
function caIdleAct(dt,ad,dx){const c=caTr();c.far=ad>230?c.far+dt:0;if(c.wcd>0)c.wcd-=dt;
 if(c.wcd<=0&&(P.act==='H'||P.sk0)&&!(B.hf>0)&&P.on&&Math.abs(P.y-G)<50&&ad<280){c.wcd=3;sfx('count_punish');B.wz=0;
  if(ad<150){B.last='thrust';B.combo=0;wind()}else{bossStart('tp',dx);B.t=.26}return true}
 return false}
/* Crimson Stars aimed at where you will land: there a column of two bursts, one at head height and one at ledge height, then more columns beside it.
   A follow-up has two columns and warns 0.5 s */
function caStars(n){const L=caLand(),t0=B.caF?.5:1,r=br(56),sd=(P.ivx||0)<0?-1:1;if(B.caF)n=2;
 for(let i=0;i<n;i++){const off=B.caF?i*sd*116:(i%2?1:-1)*Math.ceil(i/2)*116,x=clamp(L.x+off,50,WW-50),t=t0+i*.12;
  mkAir(x,r,t,bd(15),BRED);zones.push({air:1,x,y:G-AIRB-r*3,r,t,m:t,d:bd(15),c:BRED})}
 B.t=t0+n*.12}
/* Rising Crescent: he steps beside where you will land, so the cut goes up right there */
function caRise(){const L=caLand();let s=B.x<L.x?1:-1;if(L.x-s*56<40||L.x-s*56>WW-40)s=-s;spark(B.x,B.y-20,'#ff3b5c',14);B.x=clamp(L.x-s*56,40,WW-40);B.f=s;B.t=B.caF?.5:.7;spark(B.x,B.y-20,'#ff3b5c',14)}
/* Sky Blink: he appears beside where you will land, at its height, behind you */
function caSky(){const L=caLand(),s=-(Math.sign(P.ivx||0)||P.f);let x=L.x+s*90;if(x<40||x>WW-40)x=L.x-s*90;B.x=clamp(x,40,WW-40);B.base=Math.min(G-34,L.y-34)}
/* Flèche: the line follows where you will land */
function caAim(){const L=caLand();B.ax=L.x;B.ay=L.y-34}
function caHawk(){const L=B.caP?caLand():{x:P.x};spark(B.x,B.y-20,'#ff3b5c',16);
 B.cahx=clamp(L.x,40,WW-40);B.x=B.cahx;B.base=G-34;B.y=B.base;B.f=P.x>=B.x?1:-1;B.s='cah1';B.t=B.caF?.45:.75;B.cahm=B.t;B.hitd=0;spark(B.x,B.y-20,TELC.w,16);
 hintOnce('cahawk','Crimson Heron! He springs up the blue column as high as the ledges: from the floor parry him, or dash out of it')}
function caHawkUp(dt){const s=B.s;B.ng=.4;B.x=B.cahx;   /* touching him does not hurt while he does this: the spring is the hit */
 if(s==='cah1'){B.t-=dt;B.f=P.x>=B.x?1:-1;B.y=B.base;if(B.t<=0){B.s='cah2';B.hitd=0;sfx('count_heron');spark(B.x,G-4,TELC.w,18);shake=Math.max(shake,6)}return}
 if(s==='cah2'){B.base-=1250*dt;B.y=B.base;
  if(!B.hitd&&Math.abs(P.x-B.x)<br(40)){B.f=sgn(P.x-B.x)||B.f;const r=foeHit(B,bd(18),26,br(40)+12);if(r)B.hitd=1;
   if(r===2){B.s='stagger';B.t=1.8+frz();B.base=G-34;B.combo=0;if(B.guard){B.guard=0;B.sb=6}spark(B.x,B.y-10,'#ffffff',20);return}}   /* parried: dazed, and the Blood Shield breaks as for a parried thrust */
  if(B.base<=CATOP){B.base=CATOP;B.y=B.base;B.s='cah3';B.t=.25}return}
 B.t-=dt;if(B.t<=0){B.base=Math.min(G-34,B.base+620*dt);if(B.base>=G-34){B.s='recover';B.t=.8;B.ng=.6}}B.y=B.base}   /* he hangs a moment at the top, then glides back down */

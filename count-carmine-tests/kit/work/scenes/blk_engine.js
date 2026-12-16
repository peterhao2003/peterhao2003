/* ---------- scripted scenes (SCN): the hero's finishing moves on bosses (FIN) and the bosses' executions of the hero (EXE) ----------
 While a scene runs, step() only advances it: no foe, shot, zone or timer moves and the hero cannot be hurt or open the camp. Sparks, rings, streaks and
 numbers keep animating, the HUD dims, black bars slide in, the camera may zoom on a point, and Enter (or a tap on the screen) skips. noScene() (tests)
 skips every scene at once. However a scene ends - by itself, skipped, or because its boss died - the engine then runs the OLD code, so the game is left
 exactly as it was before scenes existed (rewards, chest, unlocks, texts, mode). The drawing is the scene's; the outcome is never the scene's.
 Triggers: kill() of a mini boss -> scFin(o), then kill() again at the end (miniDown); check() at the Count's final death -> scFin(B) after his death is
 counted (unlocks saved at once), then his dying sequence and the win; hurtP() when the hero dies with a boss alive, after lastStand() -> scExe(), then mode 'lose'.

 ADDING A SCENE (one function, nothing else to touch):
   FIN[k]=c=>({...})  the hero's finisher with weapon k: 0 sword, 1 spear, 2 axe, 3 bow, 4 daggers, 5 rapier, 6 trident, 'fists' (daggers both thrown). FIN.gen = fallback
   EXE[t]=c=>({...})  boss t executes the hero: 'count', or a mini boss type (warlord, archmage, golem, necro, duelist, champion). EXE.gen = fallback
 The function gets the context c (below) and returns the scene:
   d          its length in seconds (finishers 2 to 4, executions 3 to 5)
   beats      the timeline, in time order: [t,fn] runs fn() once when the clock passes t; [t0,t1,fn] runs fn(u) every tick from t0 to t1 with u going 0..1
              (linear: ease it yourself), and always once more with u=1 when t1 is passed. Use scBeats/sfx/effects freely; never after() or defer()
   go()       optional, once at the start.   tick(dt) optional, every tick after the beats (your own particles: scTick does c.pt)
   bk(),fr()  optional drawing in world space: bk behind the hero (after foes and the Count), fr in front of the hero
   last()     executions only, optional: puts boss and hero in the scene's final places; the engine calls it when the scene is skipped
   ko         executions only: the hero's pose left lying under the "Defeated" panel (a PZ object, see drawP); kx: the hero's final x
 Scenes may set: PZ (the hero's pose), SCN.z (zoom, 1 = none, about 1.1 to 1.45), SCN.fx,SCN.fy (the world point the zoom centres on), flash, shake,
 hurtV, effects, and the boss's drawing fields (o.x/o.y/o.f/o.s/o.af of a mini boss, B.x/B.y/B.f during an execution). Never rewards, hp, mode or timers.
 The engine eases the zoom and the bars in and out by itself and sets PZ back to null at the end.
 The context c: o the boss (a foe or B); cnt true for the Count; t its type ('count' or the mini's); col its colour; f its facing; x its centre x;
   y the floor under it; top the top of its head; h its height (y-top); hw its half width; px,py,pf,ps where its picture is drawn (origin, flip, size);
   hx,hy,hf where the hero was and which way they faced; w the weapon key; pt a list of your particles (scPart adds one, scTick moves them, scParts draws).
 Helpers: scSnap(c) its picture {cv,ox,oy,w,h} at the moment it fell (local units); scPic(c,a,dx,dy,rot) draws it whole; scCut(c,lines) cuts it along
   world lines [{x,y,a}] into pieces; scPcsGo/scPcsStep/scPcs throw, move and draw the pieces; scHero(x,y,pose) sets PZ with the hero's feet at world x,y;
   scGhost(c,l) leaves an afterimage of the hero; scGhosts(c) draws them; scBurst(c,x,y) the boss's own debris (rock, bones, runes ...). */
let SCN=null,PZ=null,scErr='';   /* scErr: the last error a scene threw (the scene was ended; tests read it) */
const FIN={},EXE={};
/* the boss that is alive on this island, or null */
const scBoss=()=>B&&B.hp>0&&B.s!=='dying'?B:enemies.find(e=>e.mini&&!e.dead&&e.hp>0)||null;
function scPlay(s){
 if(SCN||noScene()||mode!=='play'||cut||FG)return false;
 SCN=s;s.t=0;s.bar=0;s.z=s.z||1;s.zs=1;if(s.fx===undefined){s.fx=P.x;s.fy=P.y-40}s.fxs=s.fx;s.fys=s.fy;s.dn=[];s.ml=msg.l;
 D.enter=0;
 try{if(s.go)s.go()}catch(e){scErr=String(e&&e.stack||e);scEnd(true)}
 return true}
function scStep(dt){
 const s=SCN;
 if(!s.here()){scDrop();return}   /* its island is gone (a new run, or a test jumped away): dropped without an outcome */
 /* the fight's own shots, warned zones, thrown knives and shockwaves stand aside until the end, so nothing hangs frozen over the scene.
    Done here, on the first held tick, and not when the scene starts: the killing blow can come from inside the loops that rebuild those lists */
 if(!s.keep){s.keep={eshots,zones,knives,pw};eshots=[];zones=[];knives=[];pw=[]}
 if(noScene()||s.over()){scEnd(true);return}
 if(s.k==='fin'&&s.o!==B)s.o.inv=1;   /* the scene draws the fallen mini boss, not drawE */
 if(tap('enter')){sfx('scene_skip');scEnd(true);return}
 s.t+=dt;
 try{for(let i=0;i<s.beats.length&&SCN===s;i++){const b=s.beats[i];if(s.dn[i])continue;
   if(b.length===2){if(s.t>=b[0]){s.dn[i]=1;b[1]()}}
   else if(s.t>=b[0]){const u=clamp((s.t-b[0])/Math.max(1e-6,b[1]-b[0]),0,1);b[2](u);if(u>=1)s.dn[i]=1}}
  if(SCN===s&&s.tick)s.tick(dt)}
 catch(e){scErr=String(e&&e.stack||e);if(SCN===s)scEnd(true);return}
 if(SCN!==s)return;
 const k=Math.min(1,dt*7);s.zs+=(s.z-s.zs)*k;s.fxs+=(s.fx-s.fxs)*k;s.fys+=(s.fy-s.fys)*k;
 s.bar=clamp(Math.min(s.t/.3,(s.d-s.t)/.3),0,1);
 if(s.t>=s.d)scEnd(false)}
function scDrop(){SCN=null;PZ=null}
/* the only way out: the shots come back, the message shown when it began gets its time back, then the old code runs */
function scEnd(skip){
 const s=SCN;if(!s)return;SCN=null;PZ=null;
 if(s.keep){eshots=s.keep.eshots.concat(eshots);zones=s.keep.zones.concat(zones);knives=s.keep.knives.concat(knives);pw=s.keep.pw.concat(pw)}
 msg.l=Math.max(msg.l,s.ml);
 if(skip&&s.last)try{s.last()}catch(e){scErr=String(e&&e.stack||e)}
 s.end(!!skip)}
/* the scene's own drawing (k: 'bk' behind the hero, 'fr' in front), called by drawWorld. A drawing error ends the scene instead of stopping the game */
function scDraw(k){
 const s=SCN;if(!s||!s[k])return;
 if(!s.here()){scDrop();return}
 g.save();try{s[k]()}catch(e){scErr=String(e&&e.stack||e);if(SCN===s)scEnd(true)}g.restore()}
/* zoom on SCN.fx,SCN.fy, kept inside the screen; called by draw() before the background */
function scCam(){
 const s=SCN,z=1+(s.zs-1)*clamp((s.d-s.t)/.4,0,1);if(z<=1.002)return;
 const qx=clamp(s.fxs-cam,W/2/z,W-W/2/z),qy=clamp(s.fys-camY,H/2/z,H-H/2/z);
 g.translate(W/2,H/2);g.scale(z,z);g.translate(-qx,-qy)}
/* black bars and the skip hint, over everything */
function scBars(){
 const s=SCN,h=Math.round(46*ease(s.bar));if(h<1)return;
 g.fillStyle='#000000';g.fillRect(0,0,W,h);g.fillRect(0,H-h,W,h);
 g.globalAlpha=s.bar*.6;g.textAlign='right';g.font='11px '+FB;g.fillStyle='#ffffff';g.fillText('Enter skips',W-16,H-h/2+4);g.globalAlpha=1}
/* what a scene knows about its boss */
function scCtx(o){
 const cnt=o===B,ps=cnt?1:o.sc||1,h=cnt?92:(o.t==='golem'?58:(ES[o.t]&&ES[o.t].wide?62:58))*ps,y=cnt?G:o.y;
 return{o,cnt,t:cnt?'count':o.t,col:cnt?'#ff2846':(MB[o.t]?MB[o.t].col:'#ffd24a'),f:o.f||1,x:o.x,y,top:(cnt?B.y+34:o.y)-h,h,hw:(cnt?24:20)*ps,
  px:o.x,py:o.y,pf:cnt?1:o.f||1,ps,hx:P.x,hy:P.y,hf:P.f,w:fists()?'fists':P.w,pt:[],gh:[]}}
/* the hero's finishing move (from kill() for a mini boss, from check() for the Count). True: a scene took over */
function scFin(o){
 if(SCN)return SCN.o===o&&SCN.k==='fin';
 if(o.scD||noScene())return false;
 const cnt=o===B,c=scCtx(o),inv=o.inv,x0=o.x,y0=o.y;let s;   /* x0,y0: where the blow found it (the rest of that tick may still move it) */
 try{s=(FIN[c.w]||FIN.gen)(c)}catch(e){scErr=String(e&&e.stack||e);return false}
 Object.assign(s,{k:'fin',o,c,here:()=>cnt?B===o:enemies.includes(o),over:()=>false,
  end(skip){o.scD=1;
   if(cnt){B.scGone=skip?0:1;return}   /* his death already ran in check(): the dying sequence and the win follow. Cut to pieces, he is not drawn again */
   o.inv=inv;const n=ghosts.length,kx=o.x,ky=o.y;o.x=x0;o.y=y0;kill(o);o.x=kx;o.y=ky;
   if(!skip)ghosts=ghosts.filter((q,i)=>i<n||!q.scD)}});   /* the pieces are gone: no whole ghost of him rises */
 scSnap(c);if(cnt)B.scGone=1;else o.inv=1;   /* the scene draws him from now on */
 return scPlay(s)}
/* a boss executes the hero (from hurtP() once the hero is dead and lastStand() failed). True: a scene took over and sets mode 'lose' at its end */
function scExe(){
 if(SCN||noScene())return false;
 const o=scBoss();if(!o)return false;
 const cnt=o===B,c=scCtx(o);let s;
 try{s=(EXE[c.t]||EXE.gen)(c)}catch(e){scErr=String(e&&e.stack||e);return false}
 Object.assign(s,{k:'exe',o,c,here:()=>cnt?B===o:enemies.includes(o),over:()=>cnt?B.s==='dying':!!o.dead,
  end(){if(cnt)B.scGone=0;if(s.kx!==undefined)P.x=s.kx;P.hp=0;P.scKO=s.ko||null;mode='lose'}});
 if(!scPlay(s))return false;
 runOver(false);   /* the run is lost now, as before: closing the game during the scene cannot bring it back */
 return true}

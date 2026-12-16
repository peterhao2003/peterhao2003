/* ---------- journeys between islands ----------
   After the hero hops off an island (startCut('leave')) the next island is set up at once (setupStage, exactly as before) and a JOURNEY
   plays: a full-screen scene of 4 to 9 s painted in the destination's theme colours (th), with the real hero drawing; then the usual
   arrival (startCut('arrive')). The journey lives in cut (cut.kind==='journey'), so cut=null cancels it (the hero already stands at the
   island's arrival spot), Enter skips it, and noScene() never starts one. The destination's arrival checkpoint is written as the journey
   starts, so a page closed mid-journey continues on the new island, with the usual hop-in.
   ADDING A JOURNEY: jnDef('name',{pick,dur,start,step,draw,castle,out})
    pick(from,to)  weight of this journey for a trip from island def `from` to island def `to` (0 = never). The castle (to.goal==='boss')
                   only takes journeys marked castle:1, and those go nowhere else. The journey played last is skipped when another fits.
    dur            seconds (a number, or a function (s) => seconds): 4 to 7, the castle road 8
    start(s)       once: build the cached layers (jnLayer), place things. s is the journey state (= cut): s.t time, s.u = t/dur, s.dur,
                   s.from, s.to (island defs), s.th (the destination's TH colours), s.rd (a random number 0..1 fixed for this trip)
    step(s,dt)     moves things and plays sounds (jnAt(s,key,t,name): a sound once when s.t passes t)
    draw(s)        paints the whole screen (800 x 450, screen units). The island card, 'Enter skips' and the fades are added after it
    out            the colour the journey fades out to, as 'r,g,b' (default night blue-black)
   Helpers: jnHero(x,y,o)  the real hero (drawP) with its feet at x,y; o = {f,mv,wt,on,vy,lt,sc,sh} (sc scale, sh false: no shadow)
            jnLayer(s,k,w,h,fn)  an off-screen picture built once per trip (fn draws into it with g); blit(it,x,y) or jnTile it
            jnTile(cv,x,y)  a picture that repeats sideways, shifted by x (parallax: x = -camera*factor)
            jnSky(s)        the destination's sky with its sun or moon and stars (cached)
            jnIsle(w,top,seed,dir,c)  paints a floating island (grass top at y=top) in the colours c, trees or spires on top
            jnStepSfx(s,ph,name)  a footstep sound each time the stride phase ph passes half a stride
            jnClouds(w,h,seed,col,sh,n,sc)  (inside jnLayer) a bank of clouds that tiles sideways; jnFlame(s,x,y,k,tl) a torch flame
            (tl = when it was lit, -1 = an ember; it flares, then burns steadily); jnBanner(s,x,y,w,l,p) a rippling banner;
            jnAnimal(s,x,y,a) the deer, rabbit or owl of the forest trail (a = {k,st:'graze'|'alert'|'bolt',t,f,ph,y})
            jnR(seed) a seeded random generator, jnE(u) a smooth ease, jnAmb(dx) the island's weather particles moved by dx
   Keep a journey cheap: build everything that does not move once with jnLayer, never a transparent picture the size of the screen,
   and few large glows (halo, pillar); jn-perf.js checks that a journey frame costs no more than a play frame.
   Other code can test jnOn(): true while a journey is shown (the hero drawn by jnHero is then not on the island at P.x, P.y). */
const JN={},JNL=[];let jnLast='';
const jnOn=()=>!!cut&&cut.kind==='journey';
function jnDef(k,o){if(!JN[k])JNL.push(k);JN[k]=o;return o}
function jnPick(from,to){
 const bos=to.goal==='boss';let c=JNL.map(k=>({k,w:!!JN[k].castle===bos?Math.max(0,+JN[k].pick(from,to)||0):0})).filter(o=>o.w>0);
 if(c.some(o=>o.k!==jnLast))c=c.filter(o=>o.k!==jnLast);
 let r=rnd()*c.reduce((a,o)=>a+o.w,0);for(const o of c)if((r-=o.w)<0)return o.k;return c.length?c[c.length-1].k:''}
/* called by endCut right after the next island is set up; from = the island just left; k forces a journey (tests, films) */
function jnBegin(from,k){
 if(noScene()||mode!=='play'||!from)return;
 k=JN[k]?k:jnPick(from,CUR);if(!k)return;const d=JN[k];
 cut=null;stones=[];P.x=th.castle?80:70;P.y=G;P.vy=0;P.on=true;P.mv=false;P.jc=0;
 arrived();   /* the destination's arrival checkpoint now: closing the page mid-journey continues on the new island */
 const s={kind:'journey',jn:k,t:0,u:0,from,to:CUR,th,rd:rnd(),lay:{},once:{},stepN:-1,dx:0};
 s.dur=clamp(+(typeof d.dur==='function'?d.dur(s):d.dur)||6,3,10);jnLast=k;
 s.card=jnCardTxt();d.start(s);cut=s;sfx('jn_start')}
function jnStep(dt){const s=cut,d=JN[s.jn];SS.time-=dt;s.t+=dt;   /* the trip does not count as time spent on the island */
 s.u=clamp(s.t/s.dur,0,1);if(d.step)d.step(s,dt);if(cut===s&&(s.t>=s.dur||tap('enter')))jnEnd(s)}
/* the journey is over (or skipped): the usual arrival; the castle road already ends inside the hall */
function jnEnd(s){cut=null;sfx('jn_arrive');startCut('arrive');if(JN[s.jn].castle){endCut();fade=0;flash=1}}
function jnDraw(){
 const s=cut,d=JN[s.jn];g.save();d.draw(s);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';
 jnCard(s);
 blit(jnLayer(s,'skip',80,18,()=>{g.fillStyle='rgba(10,6,18,.35)';rr(0,0,80,18,9);g.fill();g.textAlign='center';g.font='11px '+FB;g.fillStyle='rgba(255,255,255,.85)';g.fillText('Enter skips',40,13)}),W/2-40,H-27);
 /* in from the black of the hop off the old island, out to black (or the journey's own colour) */
 const fi=1-s.t/.5,fo=(s.t-(s.dur-.45))/.45,f=Math.max(fi,fo);
 if(f>0){g.fillStyle='rgba('+(fo>fi&&d.out||'10,5,25')+','+Math.min(1,f).toFixed(2)+')';g.fillRect(0,0,W,H)}}
/* the card: which island this is and what waits there, in the HUD's words */
function jnCardTxt(){
 const c=CUR,t=(wv>NS+1?'Endless isle '+depth():'Isle '+wv+' of '+(NS+1))+' · '+c.name;
 const gl=c.goal==='mini'?EN[c.mini].nm+' guards this island':c.goal==='boss'?GOALS.boss:GOALS[c.goal]+(c.kind==='elite'?' · elite foes':'');
 return[t,gl,c.haz&&HZN[c.haz]?'Hazard: '+HZN[c.haz]:'']}
function jnCard(s){
 const a=clamp(Math.min((s.t-.5)/.45,(s.dur-.6-s.t)/.45),0,1);if(a<=0)return;
 const L=s.card;if(!s.cw){g.font='700 17px '+FD;let w=g.measureText(L[0]).width;g.font='12px '+FB;w=Math.max(w,g.measureText(L[1]).width,g.measureText(L[2]).width);s.cw=Math.min(620,Math.ceil(w)+70)}
 const w=s.cw,h=L[2]?72:56,c=jnLayer(s,'card',w,h,()=>{
  g.fillStyle='rgba(14,8,22,.74)';rr(1,1,w-2,h-2,10);g.fill();g.strokeStyle='rgba(232,194,122,.75)';g.lineWidth=1.2;rr(4.5,4.5,w-9,h-9,7);g.stroke();
  g.fillStyle='#e8c27a';for(const x of [16,w-16]){g.beginPath();g.moveTo(x,17);g.lineTo(x+5,23);g.lineTo(x,29);g.lineTo(x-5,23);g.closePath();g.fill()}
  g.textAlign='center';g.fillStyle='#ffffff';g.font='700 17px '+FD;g.fillText(L[0],w/2,29);
  g.fillStyle='#f3e6c8';g.font='12px '+FB;g.fillText(L[1],w/2,47);if(L[2]){g.fillStyle='#ffb27a';g.font='11px '+FB;g.fillText(L[2],w/2,63)}});
 g.globalAlpha=a;blit(c,Math.round(W/2-w/2),Math.round(16-(1-a)*8));g.globalAlpha=1}
/* the real hero, drawn with its feet at screen x,y in one of the poses it already has; P is put back as it was afterwards */
const JNP=['x','y','f','mv','wt','on','vy','lt','lock','act','sk0','dash','hurt','shOut','stun','blk'];
function jnHero(x,y,o){
 o=o||{};const sv=JNP.map(n=>P[n]),c=o.sc||1;
 P.x=0;P.y=0;P.f=o.f||1;P.mv=!!o.mv;P.wt=o.wt||0;P.on=o.on!==false;P.vy=o.vy||0;P.lt=o.lt||0;P.lock=null;P.act='';P.sk0='';P.dash=0;P.hurt=0;P.shOut=null;P.stun=0;P.blk=0;
 g.save();g.translate(x,y);if(c!==1)g.scale(c,c);
 if(o.sh!==false){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,2,15,4,0,0,TAU);g.fill()}
 try{drawP()}finally{g.restore();JNP.forEach((n,i)=>{P[n]=sv[i]})}}
/* a big picture cv placed at world x,y, drawn only where it meets the visible world rectangle v=[x0,y0,x1,y1]: under a zoom,
   scaling only the visible part of a big picture is much cheaper than scaling all of it */
function jnPart(cv,x,y,v){const a=Math.max(x,v[0]),b=Math.max(y,v[1]),c=Math.min(x+cv.lw,v[2]),d=Math.min(y+cv.lh,v[3]);if(c<=a||d<=b)return;
 const k=cv.width/cv.lw;g.drawImage(cv,(a-x)*k,(b-y)*k,(c-a)*k,(d-b)*k,a,b,c-a,d-b)}
/* light rays baked once into a picture: n rays from x,y (in the picture), turned by angles a0, a0+da ..., widths w0+i*dw, length l */
function jnRays(s,k,w,h,x,y,n,a0,da,w0,dw,l,c,al){return jnLayer(s,k,w,h,()=>{for(let i=0;i<n;i++){g.save();g.translate(x,y);g.rotate(a0+i*da);pillar(0,0,w0+i*dw,l,c,al);g.restore()}})}
function jnLayer(s,k,w,h,fn){let c=s.lay[k];if(!c){const p=mkCv(w,h);onto(p[1],fn);c=s.lay[k]=p[0]}return c}
function jnTile(cv,x,y){const w=cv.lw;let a=x%w;if(a>0)a-=w;for(;a<W;a+=w)g.drawImage(cv,Math.round(a*S)/S,y,w,cv.lh)}
const jnE=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
function jnR(seed){let a=(seed*9301+49297)%233280||1;return()=>(a=(a*9301+49297)%233280)/233280}
function jnAt(s,k,t,name,o){if(s.once[k]||s.t<t)return false;s.once[k]=1;if(name)sfx(name,o);return true}
function jnStepSfx(s,ph,name){const n=Math.floor(ph/PI);if(n!==s.stepN){if(s.stepN>=0)sfx(name,{v:.35});s.stepN=n}}
/* the island's own weather (rain, snow, leaves, fireflies, embers ...) drifting with the journey's camera */
function jnAmb(dx){const c0=cam,p0=camP;cam=dx;camP=0;try{drawAmb()}finally{cam=c0;camP=p0}}
function jnSky(s){
 const c=s.th;return blit(jnLayer(s,'sky',W,H,()=>{
  g.fillStyle=lg(0,0,0,H,c.sky[0],c.sky[1],c.sky[2]);g.fillRect(0,0,W,H);
  const r=jnR(7),dark=!!(c.stars||c.moon);
  if(dark)for(let i=0;i<90;i++){g.globalAlpha=.25+r()*.6;g.fillStyle='#ffffff';const z=r()<.12?1.8:1;g.fillRect(r()*W,r()*H*.6,z,z)}
  g.globalAlpha=1;
  if(c.orb){const x=610,y=92;halo(x,y,150,c.orb,.55);halo(x,y,70,c.orb,.6);g.fillStyle=c.orb;circ(x,y,dark?22:30);g.fill();
   if(dark){g.fillStyle='rgba(0,0,0,.12)';circ(x-7,y-4,6);g.fill();circ(x+6,y+7,4);g.fill()}}}),0,0)}
/* a floating island: flat grass top at y=top across x 0..w, a rock body tapering to a tip below; dir = the side its edge faces
   (1 right, -1 left); c = TH colours. Trees for green themes, glowing spires for the rest */
function jnIsle(w,top,seed,dir,c){
 const r=jnR(seed),dk=c.dirt,gr=c.gr,tip=top+170+r()*60,tx=w*(.45+r()*.1);
 const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([u*w,top+10+(tip-top-10)*Math.pow(Math.sin(PI*u),.75)*(1-.25*Math.abs(u-tx/w))+(i%14?(r()-.5)*16:0)])}
 g.fillStyle=lg(0,top,0,tip,dk[0],dk[1],mix(dk[1],'#000000',.35));g.beginPath();g.moveTo(0,top);pts.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(w,top);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle=hexA(mix(dk[1],'#000000',.4),.45);g.lineWidth=2;
 for(let k=0;k<5;k++){const y=top+26+k*26;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=40)g.lineTo(x,y+Math.sin(x*.05+k*2)*5);g.stroke()}
 g.fillStyle=hexA(mix(dk[0],'#ffffff',.25),.35);for(let k=0;k<26;k++){const x=r()*w,y=top+18+r()*(tip-top)*.7;g.beginPath();g.ellipse(x,y,4+r()*8,2+r()*3,0,0,TAU);g.fill()}
 g.fillStyle=lg(dir>0?w:0,0,dir>0?w-60:60,0,'rgba(255,255,255,.14)','rgba(255,255,255,0)');g.fillRect(0,top,w,tip-top);g.restore();
 /* hanging roots */
 g.strokeStyle=mix(c.trunk||dk[1],'#000000',.2);g.lineWidth=1.6;for(let k=0;k<9;k++){const x=20+r()*(w-40),l=14+r()*30;g.beginPath();g.moveTo(x,top+12);g.quadraticCurveTo(x+(r()-.5)*14,top+12+l*.6,x+(r()-.5)*10,top+12+l);g.stroke()}
 /* the grass cap with a scalloped lip and blades */
 g.fillStyle=gr[0];g.beginPath();g.moveTo(-4,top-3);g.lineTo(w+4,top-3);for(let x=w+4;x>=-4;x-=12)g.quadraticCurveTo(x-6,top+16+r()*5,x-12,top+9);g.closePath();g.fill();
 g.fillStyle=gr[1];g.fillRect(-4,top-4,w+8,8);g.fillStyle=gr[2];g.fillRect(-4,top-4,w+8,2.5);
 g.fillStyle=gr[1];for(let x=0;x<w;x+=5){const h=3+r()*6;g.beginPath();g.moveTo(x,top-3);g.lineTo(x+1.5+r(),top-3-h);g.lineTo(x+3.5,top-3);g.fill()}
 if(c.fl){const fc=['#ffffff','#ffe14a','#ff8ab0','#b08aff'];for(let k=0;k<14;k++){g.fillStyle=fc[k%4];circ(r()*w,top-4-r()*4,1.8);g.fill()}}
 /* what grows on top: trees (never in front of the bridge end), else rock spires with glowing tips */
 const t0=th;th=c;try{
  const n=3+Math.floor(r()*2);for(let k=0;k<n;k++){const x=dir>0?20+r()*(w-130):110+r()*(w-130),sc=.7+r()*.45;
   if(c.leaf){g.save();g.translate(0,top);tree(x,sc,r);g.restore()}
   else{const h=50+r()*70;g.fillStyle=lg(x-10,0,x+10,0,mix(c.mt[0],'#000000',.1),c.mt[1]);g.beginPath();g.moveTo(x-12,top);g.lineTo(x-3,top-h);g.lineTo(x+3,top-h+6);g.lineTo(x+12,top);g.closePath();g.fill();
    if(c.glow){halo(x,top-h,22,c.glow,.8);g.fillStyle=c.glow;circ(x-1,top-h+2,2.6);g.fill()}}}
 }finally{th=t0}}
/* a bank of clouds that repeats every w (tiles cleanly) */
function jnClouds(w,h,seed,col,sh,n,sc){const r=jnR(seed);for(let i=0;i<n;i++){const x=r()*w,y=h*.35+r()*h*.45,s=sc*(.8+r()*.7);for(const dx of [-w,0,w])if(x+dx>-90*s&&x+dx<w+90*s)cloud(x+dx,y,s,col,sh)}
 g.fillStyle=col;g.fillRect(0,h*.72,w,h*.28)}

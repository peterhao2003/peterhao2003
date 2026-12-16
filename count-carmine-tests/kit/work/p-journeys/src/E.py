# p-journeys edits on base.html 1.5.0 (each: (old_text, new_text)); keep anchors scene-specific
EDITS=[]
def E(o,n):EDITS.append((o,n))
# --- castle road: helpers (a new block just before the castle's table) ---
E("const JNC={S0:520,",
"""/* (p-journeys) the castle road's bats as 8 pictures of the wing beat, painted once per trip by the game's own dBat: 26 bats then cost
   one picture each instead of some 30 path calls */
function pjBatFr(s){return s.pjbf||(s.pjbf=Array.from({length:8},(_,i)=>jnLayer(s,'pjbat'+i,52,40,()=>{g.translate(26,22);dBat({a:i*TAU/8,hf:0})})))}
/* the torch glows of the castle road: as jnGlows, with a smaller flare (a large glow scaled up each frame is the dearest thing in the scene) */
function pjGlows(s,l){const e=haloCv('#ff5a1a'),f=haloCv('#ff9a3c');g.globalCompositeOperation='lighter';
 for(const [x,y,k,tl] of l){if(tl<0){const r=12*k;g.globalAlpha=.35;g.drawImage(e,x-r,y+2-r,r*2,r*2)}
  else{const fl=Math.max(0,1-(s.t-tl)/.6),r=(32+fl*44)*k;g.globalAlpha=.55+.3*fl;g.drawImage(f,x-r,y-6-r,r*2,r*2)}}
 g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* a big picture at world x,y drawn as a few pieces r=[x0,y0,x1,y1] (world units, overlapping by 2 so no seam shows) that leave out its
   empty corners, each only where it meets the visible rectangle v: under the zoom every pixel drawn is resampled, empty ones too */
function pjParts(cv,x,y,v,r){for(const q of r)jnPart(cv,x,y,[Math.max(v[0],q[0]),Math.max(v[1],q[1]),Math.min(v[2],q[2]),Math.min(v[3],q[3])])}
const JNC={S0:520,""")
E("jnGlows(s,fl);for(const f of fl)jnFlame","pjGlows(s,fl);for(const f of fl)jnFlame")
E("for(const b of s.bats){if(b.dl>0)continue;g.save();g.translate(b.x,b.y);g.scale(-b.sc,b.sc);dBat({a:b.a,hf:0});g.restore()}",
  "const bf=pjBatFr(s);for(const b of s.bats){if(b.dl>0)continue;const q=b.sc;g.drawImage(bf[Math.floor(b.a/TAU*8)&7],b.x-26*q,b.y-22*q,52*q,40*q)}")
# --- shared by the bridge and the forest (new block, before the bridge's table) ---
E("const JNB={L:880,N:40,SAG:58,CR:17,PW:19};",
"""/* (p-journeys) the destination's sky (jnSky), and whatever fn paints on it, copied once into one OPAQUE picture w wide (default the
   screen; a wider strip repeats the sky's left edge): a full-screen copy of an opaque picture is much cheaper than blending transparent
   ones, so the farthest layers, which barely move, are painted into it and the strip slides as a whole */
function pjSkyO(s,fn,w){let c=s.lay.pjsky;if(!c){w=w||W;const p=mkCv(w,H,true);onto(p[1],()=>{jnSky(s);const k=s.lay.sky;if(w>W)g.drawImage(k,0,0,(w-W)*S,H*S,W,0,w-W,H);if(fn)fn()});c=s.lay.pjsky=p[0]}return c}
/* a picture drawn at a screen x rounded to whole device pixels: a plain copy, never resampled */
const pjX=x=>Math.round(x*S)/S;
const JNB={L:880,N:40,SAG:58,CR:17,PW:19};""")
E("  jnTile(s.far,-pc*.08,120);\n","")
# bridge: the rays are baked into the opaque sky (they no longer breathe: that blend of a 600 x 420 picture cost a sixth of the frame)
E("""  jnSky(s);
  /* sun rays slanting down from the sun (baked once, breathing slowly); none under a night sky */
  if(c.orb&&!c.stars){const r=jnRays(s,'rays',600,420,560,10,4,PI+.5,.21,40,14,440,c.orb,.5);g.globalCompositeOperation='lighter';g.globalAlpha=.32+.1*Math.sin(s.t*1.3);blit(r,50,82);g.globalAlpha=1;g.globalCompositeOperation='source-over'}""",
"""  /* one opaque strip: the sky, sun rays slanting down from the sun (none under a night sky) and the far mountains and islets; it
     slides at the far layer's pace (the camera's pc goes from 281.6 to at most 1210) */
  blit(pjSkyO(s,()=>{if(c.orb&&!c.stars){const r=jnRays(s,'rays',600,420,560,10,4,PI+.5,.21,40,14,440,c.orb,.5);g.globalCompositeOperation='lighter';g.globalAlpha=.34;blit(r,50,82);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
   jnTile(s.far,-281.6*.08,120)},W+80),pjX(clamp((281.6-pc)*.08,-80,0)),0);""")
E("s.mid.forEach((m,i)=>{const x=(i?560:120)-pc*.3,y=(i?115:300)+Math.sin(s.t*1.1+i*2)*5;g.drawImage(m,(((x+300)%1300)+1300)%1300-300,y,m.lw,m.lh)});",
  "s.mid.forEach((m,i)=>{const x=(i?560:120)-pc*.3,y=(i?115:300)+Math.sin(s.t*1.1+i*2)*5;g.drawImage(m,pjX((((x+300)%1300)+1300)%1300-300),pjX(y),m.lw,m.lh)});")
# forest: opaque sky; the light shafts drawn one by one, each in three slices hugging the slanted beam, instead of a screen-wide picture
E("  jnSky(s);jnTile(s.ridge,-cx*.08,150);","  blit(pjSkyO(s,()=>jnTile(s.ridge,0,150),W+60),pjX(Math.max(-60,-cx*.08)),0);   /* the sky and the far ridge: one opaque strip (cx: 0 to 732) */\n  ")
E("""  const sh=jnLayer(s,'shaft',1320,H,()=>{for(let i=0;i<3;i++)for(const o of [-1320,0,1320]){g.save();g.translate(180+i*440+o,-20);g.rotate(PI+.36);pillar(0,0,56+i%2*26,470,lc,1);g.restore()}});
  g.globalCompositeOperation='lighter';g.globalAlpha=(s.dark?.1:.17)+.04*Math.sin(s.t*.9);jnTile(sh,-cx*.6-160,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
""","")
E("""  /* shafts of light through the trees: warm by day, pale moonbeams at night */\n  const lc=s.dark?'#cfe0ff':(c.orb||'#fff6b0');\n""","")
# the shafts of light are painted into the row of trees behind them (it moves at .55 of the camera, the shafts moved at .6): one
# screen-wide blend of light every frame was a fifth of the frame
E("g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.16);g.fillRect(0,0,1300,350)});",
  "g.globalCompositeOperation='source-atop';g.fillStyle=hexA(haze,.16);g.fillRect(0,0,1300,350);\n   /* the shafts go over the trees, so they light the leaves they cross (under the trees they were hidden) */\n   g.globalCompositeOperation='source-over';const lc=dark?'#cfe0ff':(c.orb||'#fff6b0');g.globalAlpha=dark?.3:.55;for(let i=0;i<3;i++)for(const o of [-1300,0,1300]){g.save();g.translate(20+i*1300/3+o,-52);g.rotate(PI+.36);pillar(0,0,56+i%2*26,470,lc,1);g.restore()}g.globalAlpha=1});")
E("blit(s.sign,820-cx-95,GY-112);","blit(s.sign,pjX(820-cx-95),GY-112);")
E("if(X<W+40)blit(s.trunk,X,-4);if(X-1700>-70)blit(s.trunk,X-1700,-4)","if(X<W+40)blit(s.trunk,pjX(X),-4);if(X-1700>-70)blit(s.trunk,pjX(X-1700),-4)")

# castle: the zoom ends at exactly 1 as the hero reaches the landing, and the camera then sits on whole device pixels, so the big castle
# and road pictures are plain copies (not resampled) for the last third of the trip; the sky is an opaque picture
E("const C=JNC,hy=jnCy(s.hx),e=jnE((s.t-.4)/6),z=lerp(.5,1.02,e),cx=lerp(640,s.hx+110,e),cy=lerp(-300,hy-95,e),pc=cx*z,",
  "const C=JNC,hy=pjCy(s.hx),e=jnE((s.t-.4)/4.4),z=lerp(.5,1,e),cx=e<1?lerp(640,s.hx+110,e):pjX(s.hx+110),cy=e<1?lerp(-300,hy-95,e):pjX(hy-95),pc=cx*z,")
E("s.sky=jnLayer(s,'csky',W,H,()=>{","s.sky=s.lay.csky||(s.lay.csky=mkCv(W,H,true)[0]);onto(s.sky.getContext('2d'),()=>{")
# bridge: once the zoom has ended the camera sits on whole device pixels too
E("const c=s.th,L=JNB.L,e=jnE((s.t-.2)/4.9),z=lerp(.64,1,e),cx=Math.min(lerp(L*.5,s.hx+150,e),L+330),Y0=250-18*e,pc=cx*z;",
  "const c=s.th,L=JNB.L,e=jnE((s.t-.2)/4.9),z=lerp(.64,1,e),cx=(e<1?q=>q:pjX)(Math.min(lerp(L*.5,s.hx+150,e),L+330)),Y0=250-18*e,pc=cx*z;")
# the hero's feet on the stair: the treads are 9 px steps above and below the slope line, so the hero walks 4.5 px above it (the feet
# were 0 to 9 px inside the stone); eased in and out at the foot and the top of the stair
E("const jnCy=x=>x<=JNC.S0?0:x>=JNC.S1?JNC.SY:JNC.SY*(x-JNC.S0)/(JNC.S1-JNC.S0);",
  "const jnCy=x=>x<=JNC.S0?0:x>=JNC.S1?JNC.SY:JNC.SY*(x-JNC.S0)/(JNC.S1-JNC.S0);\nconst pjCy=x=>jnCy(x)-4.5*clamp((x-JNC.S0+20)/20,0,1)*clamp((JNC.S1+10-x)/12,0,1);")
# castle: the mist in front sits lower, so it no longer hides the hero's feet on the causeway (the hero walks at screen y 375-380 there)
E("jnTile(s.mist,-pc*.4-s.t*12,346);","jnTile(s.mist,-pc*.4-s.t*12,388);")
# castle: the castle and the road are drawn in pieces that skip the empty sky between the towers and above the causeway and the stair
E("const v=[cx-W/2/z-3,cy-H/2/z-3,cx+W/2/z+3,cy+H/2/z+3];jnPart(s.cas,840,-740,v);",
  "const v=[cx-W/2/z-3,cy-H/2/z-3,cx+W/2/z+3,cy+H/2/z+3];pjParts(s.cas,840,-740,v,[[866,-670,964,-444],[972,-740,1202,-444],[1236,-720,1344,-444],[840,-446,1420,330]]);")
E("  jnPart(s.road,-340,-240,v);","  pjParts(s.road,-340,-240,v,[[-340,-52,522,330],[518,-145,707,330],[703,-232,904,330]]);")
# the steps match the speed: in drawP's walk the planted foot sweeps back about 11 px per unit of the stride phase (wt) at scale 1, so a
# hero moving v px/s at scale sc steps at v/(11*sc); the trips used to step about a quarter too slowly (the feet skated)
E("s.wt+=(s.mode==='walk'?12:16)*dt;","s.wt+=(s.mode==='walk'?14.5:19)*dt;")   # 170 and 235 px/s at scale 1.05
E("const a=s.an,hx=jnFx(s,s.t);s.wt+=11*dt;","const a=s.an,hx=jnFx(s,s.t);s.wt+=13*dt;")   # 178 px/s at scale 1.25
E("s.wt+=(s.mode==='stairs'?11:12)*dt;","s.wt+=(s.mode==='stairs'?11.7:s.mode==='land'?13:15)*dt;")   # 135, 150, 175 px/s at 1.05
E("s.hx=Math.min(1062,s.hx+95*dt);s.wt+=10*dt","s.hx=Math.min(1062,s.hx+95*dt);s.wt+=8.5*dt")
# ---- session 2 ----
# bridge: the two island pictures reach 180 (was 50) above the grass, so the trees and the glowing spires on them are whole (their
# crowns and tips were cut off by the picture's top edge: bare trunks and flat-topped spires)
E("s.isA=jnLayer(s,'isA',640,330,()=>{g.translate(0,50);","s.isA=jnLayer(s,'isA',640,460,()=>{g.translate(0,180);")
E("s.isB=jnLayer(s,'isB',680,330,()=>{g.translate(0,50);","s.isB=jnLayer(s,'isB',680,460,()=>{g.translate(0,180);")
E("jnPart(s.isA,-628,-50,v);jnPart(s.isB,L-14,-50,v);","jnPart(s.isA,-628,-180,v);jnPart(s.isB,L-14,-180,v);")
# castle: the walk into the hall is seen. The hero waits 0.5 s (was 0.95) as the doors swing, walks to the middle of the doorway while
# they finish opening, then walks on into the hall (s.pjIn 0..1 over 0.6 s): smaller, a little higher, swallowed by the light; the
# warm wash over the screen starts 0.9 s before the end (was 1.3 s, which hid the whole walk-in)
E("else if(s.mode==='wait'){if(s.mt>.95){s.mode='enter';s.mt=0}}","else if(s.mode==='wait'){if(s.mt>.5){s.mode='enter';s.mt=0}}")
E("s.hx=Math.min(1062,s.hx+95*dt);s.wt+=8.5*dt","s.hx=Math.min(JNC.DX,s.hx+95*dt);s.wt+=8.5*dt;if(s.hx>=JNC.DX)s.pjIn=Math.min(1,(s.pjIn||0)+dt/.6)")
E("""  jnHero(s.hx,hy,{f:1,mv,wt:ph,sc:1.05});
  /* the hero walks into the light */
  if(s.mode==='enter'){g.save();g.globalCompositeOperation='lighter';halo(s.hx,hy-26,60,'#ffd27a',clamp(s.mt*1.4,0,1));g.restore()}""",
"""  const dp=jnE(s.pjIn||0);jnHero(s.hx,hy-8*dp,{f:1,mv,wt:ph,sc:1.05-.3*dp,sh:dp<.2});
  /* the hero walks into the light, and on into the hall: the light swallows them */
  if(s.mode==='enter'){g.save();g.globalCompositeOperation='lighter';halo(s.hx,hy-26,60+24*dp,'#ffd27a',clamp(s.mt*1.4,0,1));if(dp>0)halo(s.hx,hy-30,44,'#fff4d0',dp);g.restore()}""")
E("if(s.t>s.dur-1.3){g.fillStyle='rgba(255,240,214,'+(clamp((s.t-(s.dur-1.3))/.85,0,1)*.85)","if(s.t>s.dur-.9){g.fillStyle='rgba(255,240,214,'+(clamp((s.t-(s.dur-.9))/.6,0,1)*.85)")
# forest: the path picture ends 6 px above the bottom of the screen; that strip showed the pale sky between the bushes
E("  jnTile(s.path,-cx,GY-46);\n","  jnTile(s.path,-cx,GY-46);g.fillStyle=mix(c.gr[0],'#000000',.25);g.fillRect(0,GY+62,W,H-GY-62);\n")
# bridge: no shadow under the hero while they leap the broken plank (it hung in the air over the gap)
E("jnHero(s.hx,s.hy-3,{f:s.f,mv:hm,wt:s.wt,on:s.mode!=='hop',","jnHero(s.hx,s.hy-3,{f:s.f,mv:hm,wt:s.wt,on:s.mode!=='hop',sh:s.mode!=='hop',")
# forest: when the island left behind has the same name as the destination, the signpost shows one board, not the same name twice
E("if(n2)board(95,42,w2,-1,n2,'700 9px '+FD)","if(n2&&n2!==n1)board(95,42,w2,-1,n2,'700 9px '+FD)")
# bridge into a dark island (night, moon, grave, arcane, volcano, crimson, quarry): the island left behind, the planks and the ropes
# are dimmed to the night (they kept full daylight colours), two lanterns glow on the end posts, and bats cross instead of birds
E("const JNB={L:880,N:40,SAG:58,CR:17,PW:19};","""/* how dark the destination's sky is, 0 (day) to 1 (night), from the brightness of its middle colour */
function pjDark(c){const q=rgbOf(c.sky[1]);return clamp((.36-(.2126*q[0]+.7152*q[1]+.0722*q[2])/255)/.24,0,1)}
/* inside a picture being built: darkens what is already painted towards the night sky (k = how much, at full dark) */
function pjDim(s,k){if(!(s.pjDk>0))return;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=hexA(s.th.sky[0],k*s.pjDk);g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()}
/* the parts of an island picture cv (drawn at world x,y; its grass top `top` below its upper edge) that hold something: the body from
   just above the grass down, and above it only the runs of n-wide columns where a tree or a spire stands, each from its highest painted
   row. Read once per trip; under the zoom every pixel drawn is resampled, the empty sky between the trees too */
function pjTops(cv,x,y,top,n){const k=cv.width/cv.lw,yb=top-14,w=cv.width,h=Math.ceil(yb*k),d=cv.getContext('2d').getImageData(0,0,w,h).data,r=[[x,y+yb,x+cv.lw,y+cv.lh]];let run=null;
 for(let x0=0;x0<cv.lw;x0+=n){const a=Math.floor(x0*k),b=Math.min(w,Math.ceil((x0+n)*k));let t=-1;
  for(let j=0;j<h&&t<0;j++)for(let i=a;i<b;i++)if(d[(j*w+i)*4+3]>4){t=j;break}
  if(t<0){run=null;continue}t=Math.max(0,Math.floor(t/k)-1);if(run){run[1]=Math.min(run[1],y+t);run[2]=x+Math.min(cv.lw,x0+n)}else r.push(run=[x+x0,y+t,x+Math.min(cv.lw,x0+n),y+yb])}
 return r}
/* the bridge's lanterns: one hangs from each end post on a small arm, flickering, in the dark only */
function pjLamps(s){const a=s.pjDk;for(const [x,p] of [[-9,0],[JNB.L+9,JNB.L]]){const f=.86+.14*Math.sin(s.t*9+x)*Math.sin(s.t*5.3+x*.7);
 halo(x,-41,44*f,'#ffb050',.7*a);g.fillStyle='#2a1a10';g.fillRect(Math.min(x,p),-51,9,1.8);g.fillRect(x-.6,-50,1.2,4);g.fillRect(x-3.5,-46.5,7,2);
 g.fillStyle='#ffd27a';g.fillRect(x-2.6,-44.5,5.2,6);g.fillStyle='#fff4d0';g.fillRect(x-1,-43,2,3);g.fillStyle='#2a1a10';g.fillRect(x-3.5,-38.5,7,1.8)}}
const JNB={L:880,N:40,SAG:58,CR:17,PW:19};""")
E("Object.assign(s,{hx:-110,hy:0,jv:0,","s.pjDk=pjDark(c);s.pjR0=mix('#7a5a36',c.sky[0],.45*s.pjDk);s.pjR1=mix('#c9a46b',c.sky[0],.4*s.pjDk);Object.assign(s,{hx:-110,hy:0,jv:0,")
E("jnIsle(640,0,11,1,fc);jnPosts(628)});","jnIsle(640,0,11,1,fc);jnPosts(628);pjDim(s,.6)});")
E("g.fillRect(JNB.PW-2.4,3.5,1.4,1.4)})},","g.fillRect(JNB.PW-2.4,3.5,1.4,1.4);pjDim(s,.45)})},")
E("jnRope(s,-4,'#7a5a36',1.8);","jnRope(s,-4,s.pjR0,1.8);")
E("jnRope(s,0,'#c9a46b',2.4);","jnRope(s,0,s.pjR1,2.4);")
E("jnPart(s.isA,-628,-180,v);jnPart(s.isB,L-14,-180,v);","jnPart(s.isA,-628,-180,v);jnPart(s.isB,L-14,-180,v);if(s.pjDk>.3)pjLamps(s);")
E("jnAt(s,'bird',1.5,'jn_bird',{v:.5})","jnAt(s,'bird',1.5,s.pjDk>.5?'pj_bats_far':'jn_bird',{v:.5})")
E("for(const b of s.birds){const w=Math.sin(s.t*11+b.p)*4.5,x=b.x,y=b.y+Math.sin(s.t*2+b.p)*3;g.moveTo(x-7,y-w);g.quadraticCurveTo(x-3,y-1,x,y+1);g.quadraticCurveTo(x+3,y-1,x+7,y-w)}",
  "const bt=s.pjDk>.5;for(const b of s.birds){const w=Math.sin(s.t*11+b.p)*4.5,x=b.x,y=b.y+Math.sin(s.t*2+b.p)*3;if(bt){const k=Math.sin(s.t*17+b.p)*4;g.moveTo(x-8,y-k);g.lineTo(x-5.5,y-k*.4+1.6);g.lineTo(x-3,y-k*.2);g.lineTo(x,y+1.2);g.lineTo(x+3,y-k*.2);g.lineTo(x+5.5,y-k*.4+1.6);g.lineTo(x+8,y-k);continue}g.moveTo(x-7,y-w);g.quadraticCurveTo(x-3,y-1,x,y+1);g.quadraticCurveTo(x+3,y-1,x+7,y-w)}")
# bridge cost: the islands drawn by their filled parts only (pjTops), and the planks and hangers outside the view skipped
E("s.pl=jnLayer(s,'plank',","s.pjRa=pjTops(s.isA,-628,-180,180,40);s.pjRb=pjTops(s.isB,JNB.L-14,-180,180,40);\n   s.pl=jnLayer(s,'plank',")
E("jnPart(s.isA,-628,-180,v);jnPart(s.isB,L-14,-180,v);","pjParts(s.isA,-628,-180,v,s.pjRa);pjParts(s.isB,L-14,-180,v,s.pjRb);")
E("g.beginPath();for(let i=1;i<n;i+=2){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);","g.beginPath();for(let i=1;i<n;i+=2){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);if(x<v[0]-dx||x>v[2]+dx)continue;")
E("for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i),y=py(i),a=","for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);if(x<v[0]-dx||x>v[2]+dx)continue;const y=py(i),a=")
# castle cost: the closed doors are painted into the castle picture; the doors are drawn each frame (under a clip, which is dear) only
# once they start to open
E("""  /* the two great doors, swinging inwards */
  {const hw=C.DW/2,k=Math.cos(da*1.35);g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   for(const d of [-1,1]){const x0=C.DX+d*hw,w=hw*k;if(w<1)continue;const xa=Math.min(x0,x0-d*w);
    g.fillStyle=lg(xa,0,xa+w,0,'#2a140c','#5a2e18','#3a1c10');g.fillRect(xa,-180-C.DH,w,C.DH);
    g.strokeStyle='rgba(15,6,4,.6)';g.lineWidth=1;g.beginPath();for(let j=1;j<4;j++){const xx=x0-d*w*j/4;g.moveTo(xx,-180-C.DH);g.lineTo(xx,-180)}g.stroke();
    g.fillStyle='#1a1214';for(const yy of [-208,-280])g.fillRect(xa,yy,w,6);g.fillStyle='#8a7a6a';for(const yy of [-205,-277])for(let j=1;j<4;j++)g.fillRect(x0-d*w*j/4-1,yy-1,2,2);
    if(k>.6){g.strokeStyle='#c99a3a';g.lineWidth=1.6;circ(x0-d*w*.82,-240,4.5*k);g.stroke()}}
   g.restore()}
""","""  /* the two great doors, swinging inwards (shut, they are part of the castle picture) */
  if(da>0)pjDoors(C,da);
""")
E("const JNC={S0:520,","""/* the castle's two great doors, opened by da (0 shut .. 1 open: they swing inwards) */
function pjDoors(C,da){const hw=C.DW/2,k=Math.cos(da*1.35);g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
 for(const d of [-1,1]){const x0=C.DX+d*hw,w=hw*k;if(w<1)continue;const xa=Math.min(x0,x0-d*w);
  g.fillStyle=lg(xa,0,xa+w,0,'#2a140c','#5a2e18','#3a1c10');g.fillRect(xa,-180-C.DH,w,C.DH);
  g.strokeStyle='rgba(15,6,4,.6)';g.lineWidth=1;g.beginPath();for(let j=1;j<4;j++){const xx=x0-d*w*j/4;g.moveTo(xx,-180-C.DH);g.lineTo(xx,-180)}g.stroke();
  g.fillStyle='#1a1214';for(const yy of [-208,-280])g.fillRect(xa,yy,w,6);g.fillStyle='#8a7a6a';for(const yy of [-205,-277])for(let j=1;j<4;j++)g.fillRect(x0-d*w*j/4-1,yy-1,2,2);
  if(k>.6){g.strokeStyle='#c99a3a';g.lineWidth=1.6;circ(x0-d*w*.82,-240,4.5*k);g.stroke()}}
 g.restore()}
const JNC={S0:520,""")
E("g.fillStyle='#0c0610';archPath(JNC.DX,-180-JNC.DH,JNC.DW,JNC.DH);g.fill();","g.fillStyle='#0c0610';archPath(JNC.DX,-180-JNC.DH,JNC.DW,JNC.DH);g.fill();pjDoors(JNC,0);")
# castle stair: the hero really climbs. The stride phase follows the hero's x (wt = position), so the feet plant every two treads, on
# the middle of a tread; on the stair (and blending in and out over 30 px at its foot and top) the legs are set by a little two-bone
# solver (pjIK) to reach those footholds, the swing foot arcs up over the step noses, and the hips dip a little at the end of each
# long step (the leg could not reach otherwise). The arms keep swinging as in the walk
E("const JNC={S0:520,","""/* (p-journeys) the castle stair under a foot at world x: the causeway (0), a tread's top, or the landing */
const pjGy=x=>x<JNC.S0?0:x>=JNC.S1?JNC.SY:-9*Math.floor((x-JNC.S0)/18)-11;
/* where a foot is planted when the stride phase is n: every 36 px from the middle of the first tread (2 treads a step) */
const pjXs=n=>JNC.S0+9+(n-20*PI)*36/PI;
/* a foot at stride phase ps, o = its offset (0 the back leg, PI the front one): planted from a quarter phase before the hip passes over
   its foothold to a quarter after, else swinging to the next foothold in an arc. [x,y,planted] */
function pjFoot(ps,o){const q=ps-o,r=((q%TAU)+TAU)%TAU;if(r<=PI/2||r>=1.5*PI){const x=pjXs((r<=PI/2?q-r:q-r+TAU)+o);return[x,pjGy(x),1]}
 const n=q-r+o,x0=pjXs(n),x1=pjXs(n+TAU),v=(r-PI/2)/PI,e=jnE(v),y0=pjGy(x0),y1=pjGy(x1);return[lerp(x0,x1,e),lerp(y0,y1,e)-(y1<y0-1?13:4)*Math.sin(PI*v),0]}
/* the hero's leg (thigh 11, shin 14, as drawP draws it) reaching a foot dx forward, dy down from the hip: [thigh, knee] in drawP's terms */
function pjIK(dx,dy){const A=11,Bl=14,d=clamp(Math.hypot(dx,dy),4,A+Bl-.05),kn=Math.acos(clamp((d*d-A*A-Bl*Bl)/(2*A*Bl),-1,1));return[Math.atan2(-dx,dy)-Math.atan2(Bl*Math.sin(kn),A+Bl*Math.cos(kn)),kn]}
/* the walk's legs at phase ps (as drawP) and the hip height it gives */
const pjLegW=ps=>[-.64*Math.sin(ps),.1+Math.max(0,Math.cos(ps)),.64*Math.sin(ps),.1+Math.max(0,-Math.cos(ps))];
const pjHipY=l=>(25-Math.max(11*Math.cos(l[0])+14*Math.cos(l[0]+l[1]),11*Math.cos(l[2])+14*Math.cos(l[2]+l[3])))*.9;
/* where the hero stops before the doors: a whole number of strides from the stair (wt = 33 PI), so the feet are passing, not apart */
const pjDS=997;   /* = JNC.S0+9+13*36 (JNC is defined just below) */
/* the hero walking the castle road at scale sc: {y: where to draw the feet origin, pz: the pose, w: 0 on the flat .. 1 on the stair,
   ft: the planted feet} or null once the walk is over. The pose is used for the whole walk (from the fade-in on), not only on the
   stair: a pose stills the cape and changes the weapon's swing, so switching it on or off mid-walk made them jump. On the flat the
   legs are the walk's own; over the last 24 px before the doors they settle into the standing pose the hero then holds */
function pjStair(s,sc){if(s.mode!=='walk'&&s.mode!=='stairs'&&s.mode!=='land')return null;
 const x=s.hx,w=clamp(Math.min((x-JNC.S0+40)/30,(JNC.S1+40-x)/30),0,1),k=jnE((pjDS-x)/24);
 const ps=s.wt,sl=clamp(Math.min((x-JNC.S0+10)/20,(JNC.S1+10-x)/20),0,1),rm=((ps+PI/2)%PI+PI)%PI-PI/2;
 const lw=pjLegW(ps).map(a=>a*k),hw=jnCy(x)+(-23+pjHipY(lw))*sc,hs=jnCy(x)-6.5*sl-18.5*sc+8*sl*Math.pow(rm/(PI/2),2),Hy=lerp(hw,hs,w);
 const F=pjFoot(ps,PI),Bk=pjFoot(ps,0),a=pjIK((F[0]-x-1.3*sc)/sc,(F[1]-Hy)/sc),b=pjIK((Bk[0]-x+1.5*sc)/sc,(Bk[1]-Hy)/sc);
 const L=[lerp(lw[0],a[0],w),lerp(lw[1],a[1],w),lerp(lw[2],b[0],w),lerp(lw[3],b[1],w)],ab=-.75*Math.sin(ps)*k;
 const pz={legs:L,back:[-3.9-13.2*Math.sin(ab),-38.9+13.2*Math.cos(ab)]};if(P.w!==3)pz.ang=-.3+Math.sin(ps)*.16*k;
 return{y:Hy-(-23+pjHipY(L))*sc,pz,w,ft:w>0?[F,Bk].filter(f=>f[2]):[]}}
const JNC={S0:520,""")
E("s.wt+=(s.mode==='stairs'?11.7:s.mode==='land'?13:15)*dt;","s.wt=(s.hx-JNC.S0-9)*PI/36+20*PI;")
E("const dp=jnE(s.pjIn||0);jnHero(s.hx,hy-8*dp,{f:1,mv,wt:ph,sc:1.05-.3*dp,sh:dp<.2});",
  "const dp=jnE(s.pjIn||0),st=pjStair(s,1.05);\n  if(st){g.fillStyle='rgba(0,0,0,'+(.25*st.w).toFixed(3)+')';for(const f of st.ft){g.beginPath();g.ellipse(f[0]+3,f[1]+1,8,2.2,0,0,TAU);g.fill()}\n   if(st.w<1){g.fillStyle='rgba(0,0,0,'+(.25*(1-st.w)).toFixed(3)+')';g.beginPath();g.ellipse(s.hx,jnCy(s.hx)+2.1,15.75,4.2,0,0,TAU);g.fill()}const p0=PZ;PZ=st.pz;try{jnHero(s.hx,st.y,{f:1,wt:ph,sc:1.05,sh:false})}finally{PZ=p0}}\n  else jnHero(s.hx,hy-8*dp,{f:1,mv,wt:ph,sc:1.05-.3*dp,sh:dp<.2});")
# castle: the hero stops at the doors on a passing step (see pjDS)
E("if(s.hx>=985){s.hx=985;","if(s.hx>=pjDS){s.hx=pjDS;s.wt=33*PI;")
# castle: the hall behind the doors is one picture painted once (it was a gradient under a clip every frame), with depth: a floor in
# perspective, near and far columns, a carpet shading from the far end, a chandelier, and the Count's throne waiting at the far end
# (through a narrow gap the flat light and the red block read as a bar, not a room)
E("const JNC={S0:520,","""/* the castle's hall as seen through its doorway: a picture of the arch (world x DX-46..DX+46, y -316..-180) */
function pjHall(s,C){return jnLayer(s,'pjhall',C.DW,C.DH,()=>{const X=C.DX,F=-226;g.translate(C.DW/2-X,180+C.DH);archPath(X,-180-C.DH,C.DW,C.DH);g.clip();
 g.fillStyle=radg(X,-235,6,120,'#fff4d0','#ffc060','#a0401a');g.fillRect(X-C.DW/2,-180-C.DH,C.DW,C.DH);
 g.fillStyle=lg(0,F,0,-180,'rgba(170,80,30,.5)','rgba(90,30,14,.85)');g.fillRect(X-C.DW/2,F,C.DW,46);
 g.strokeStyle='rgba(70,24,10,.35)';g.lineWidth=1;g.beginPath();for(let i=-4;i<=4;i++){g.moveTo(X+i*5,F);g.lineTo(X+i*26,-180)}for(const y of [-218,-206,-192]){g.moveTo(X-C.DW/2,y);g.lineTo(X+C.DW/2,y)}g.stroke();
 for(const [d,w,t,a] of [[16,5,-268,.3],[30,10,-300,.5]])for(const k of [-1,1]){const x=X+k*d;g.fillStyle='rgba(110,40,20,'+a+')';g.fillRect(x-w/2,t,w,(d>20?-180:F)-t);g.fillStyle='rgba(255,230,170,'+a*.6+')';g.fillRect(x-w/2-1,t,w+2,3)}
 g.fillStyle=lg(0,F,0,-180,'#5a0c1c','#c01c36');g.beginPath();g.moveTo(X-4,F);g.lineTo(X+4,F);g.lineTo(X+24,-180);g.lineTo(X-24,-180);g.closePath();g.fill();
 g.strokeStyle='rgba(232,194,122,.7)';g.beginPath();g.moveTo(X-3,F);g.lineTo(X-21,-180);g.moveTo(X+3,F);g.lineTo(X+21,-180);g.stroke();
 g.fillStyle='rgba(70,12,24,.8)';g.beginPath();g.moveTo(X-5,F);g.lineTo(X-5,F-17);g.lineTo(X,F-23);g.lineTo(X+5,F-17);g.lineTo(X+5,F);g.closePath();g.fill();g.fillRect(X-7,F-7,14,4);
 halo(X,-290,26,'#ffe08a',.8);g.strokeStyle='rgba(60,24,10,.7)';g.beginPath();g.moveTo(X,-316);g.lineTo(X,-294);g.moveTo(X-10,-290);g.quadraticCurveTo(X,-284,X+10,-290);g.stroke();g.fillStyle='#fff4d0';for(const d of [-10,0,10])g.fillRect(X+d-.8,d?-294:-290,1.6,3)})}
const JNC={S0:520,""")
E("""  if(da>0){g.save();archPath(C.DX,-180-C.DH,C.DW,C.DH);g.clip();
   g.fillStyle=radg(C.DX,-205,6,120,'#fff4d0','#ffc060','#a0401a');g.fillRect(C.DX-C.DW/2,-180-C.DH,C.DW,C.DH);
   g.fillStyle='rgba(110,40,20,.45)';for(const d of [-1,1]){g.fillRect(C.DX+d*30-5,-300,10,120)}
   g.fillStyle='#a01830';g.beginPath();g.moveTo(C.DX-26,-180);g.lineTo(C.DX+26,-180);g.lineTo(C.DX+6,-222);g.lineTo(C.DX-6,-222);g.closePath();g.fill();
   halo(C.DX,-290,26,'#ffe08a',.8);g.restore()}""","""  if(da>0)blit(pjHall(s,C),C.DX-C.DW/2,-180-C.DH);""")
# forest by day: butterflies flutter over the path (in the fireflies' place); each takes off up and away as the hero comes near
E("if(s.dark)for(let i=0;i<20;i++)s.ff.push({x:rnd()*W,y:170+rnd()*200,p:rnd()*6,q:rnd()*6})},",
  "if(s.dark)for(let i=0;i<20;i++)s.ff.push({x:rnd()*W,y:170+rnd()*200,p:rnd()*6,q:rnd()*6});\n  s.pjBf=[];if(!s.dark){const bc=s.to.th==='meadow'?['#ffe14a','#ff8ab0','#ffffff','#b08aff']:['#ffb040','#ffe14a','#ffffff','#ff7a4a'];for(let i=0;i<7;i++)s.pjBf.push({x:330+i*150+rnd()*90,y:GY-14-rnd()*40,p:rnd()*6,c:bc[i%4],ft:-1})}},")
E("jnHero(hx-cx,GY,{f:1,mv:true,wt:s.wt,sc:1.25});",
  "jnHero(hx-cx,GY,{f:1,mv:true,wt:s.wt,sc:1.25});\n  pjFlies(s,cx,hx);")
E("const JNF={GY:380,","""/* (p-journeys) the forest's butterflies: they hover over the path (world x b.x) and take off, up and ahead, once the hero is 70 px away */
function pjFlies(s,cx,hx){for(const b of s.pjBf){if(b.ft<0&&hx>b.x-70)b.ft=s.t;const u=b.ft<0?0:s.t-b.ft,x=b.x+Math.sin(s.t*1.3+b.p)*10+u*u*40+u*50-cx,y=b.y+Math.sin(s.t*2.1+b.p)*6-u*u*60-u*30;
 if(x<-10||x>W+10||y<-10)continue;const k=Math.abs(Math.sin(s.t*(u?22:13)+b.p));g.fillStyle=b.c;g.beginPath();el(x-2.4*k-.4,y-1,2.6*k+.5,2.4);el(x+2.4*k+.4,y-1,2.6*k+.5,2.4);el(x-1.6*k,y+1.6,1.8*k+.3,1.5);el(x+1.6*k,y+1.6,1.8*k+.3,1.5);g.fill();
 g.fillStyle='#3a2a1a';g.fillRect(x-.5,y-2.4,1,4.8)}}
const JNF={GY:380,""")
# bridge cost: each plank is placed by setting the transform once (the zoom's matrix M times its own turn) instead of a save, a
# translate, a rotate and a restore: 40 of those pairs were a tenth of the frame
E("const JNB={L:880,","""/* (p-journeys) sets the drawing transform to M, then moved to x,y and turned by a (one call instead of save/translate/rotate/restore) */
function pjRT(M,x,y,a){const c=Math.cos(a),s=Math.sin(a);g.setTransform(M.a*c+M.c*s,M.b*c+M.d*s,M.c*c-M.a*s,M.d*c-M.b*s,M.a*x+M.c*y+M.e,M.b*x+M.d*y+M.f)}
const JNB={L:880,""")
E("for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);if(x<v[0]-dx","const M=g.getTransform();for(let i=0;i<n;i++){if(i===JNB.CR&&s.cr.st>=2)continue;const x=px(i);if(x<v[0]-dx")
E("g.save();g.translate(x,y);g.rotate(a+(i===JNB.CR&&s.cr.st===1?.18*Math.sin(s.t*40):0));","pjRT(M,x,y,a+(i===JNB.CR&&s.cr.st===1?.18*Math.sin(s.t*40):0));")
E("g.lineTo(2,5);g.stroke()}g.restore()}","g.lineTo(2,5);g.stroke()}}g.setTransform(M);")

/* ---- the gate of a mini boss ("The Gauntlet"): on a mini boss island the hero walks a causeway toward the arena gate. Its banners in the
   boss's colour snap taut, the boss's challenge flies out of the arch and lands at his feet (the Warlord's axe, the Archmage's crystal, the
   Champion's burning brand stick in the stone; the Golem's boulder and the Necromancer's skull roll up to him; the Duelist's glove flutters
   down), he answers in guard, the boss's black silhouette appears in the arch, its eyes ignite, its name is written across the sky; then it
   turns away, the portcullis grinds up and the hero walks in. The boss only waits: no attack pose and no warning colours. The island card is
   not shown here: the scene writes the boss's name and the island line itself. Screen units: the causeway's top at GY, the gate's centre GX,
   its opening OW wide and OH tall; the hero stops at HS and the challenge lands at HS+50 ---- */
const JCG={GY:360,GX:590,OW:120,OH:170,HS:390,BX:600,PY:232,
 /* each boss's challenge: how it comes (stick, roll, flutter) and its sound */
 CH:{warlord:['stick','jn_gate_axe'],archmage:['stick','jn_gate_crystal'],champion:['stick','jn_gate_brand'],golem:['roll','jn_gate_boulder'],necro:['roll','jn_gate_skull'],duelist:['flutter','jn_gate_glove']}};
/* the hero's x at time t (a table every 1/120 s): walking, stopping dead at HS at 2.0 s, still until 4.4 s, then walking on into the arch */
function jcGx(s,t){const a=s.xt,i=clamp(t*120,0,a.length-1),k=Math.floor(i);return k>=a.length-1?a[a.length-1]:lerp(a[k],a[k+1],i-k)}
/* where the challenge is at time t: [x,y,turn]; it lands (or settles) at HS+50 on the causeway */
function jcGch(s,t){
 const m=s.cm,X=JCG.HS+50,GY=JCG.GY;
 if(m==='stick'){const u=clamp((t-1.8)/.35,0,1),x0=JCG.GX-6,y0=JCG.GY-JCG.OH+30;
  const tl=s.mb==='warlord'?-.5:0;   /* the axe bites in at a slant, the blades stand straight */
  if(u<1)return[lerp(x0,X,u),lerp(y0,GY-6,u)-150*u*(1-u),u*(3*TAU+tl)];
  const a=t-2.15,q=.1*Math.sin(a*18*TAU)*Math.exp(-a*5);return[X,GY-6,tl+q]}
 if(m==='roll'){/* thrown low out of the arch: lands, bounces twice, rolls to his boots and rocks to a stop */
  const r=s.cr,x0=JCG.GX-30,y0=GY-r-40;let x,y;
  if(t<2.15){const u=clamp((t-1.8)/.35,0,1);x=lerp(x0,X+60,u);y=lerp(y0,GY-r,u)-60*u*(1-u)}
  else if(t<2.6){const a=t-2.15,u=a/.45;x=X+60*(1-jnE(u));const b=a<.25?Math.sin(PI*a/.25)*16:Math.sin(PI*(a-.25)/.2)*5;y=GY-r-b}
  else{x=X+Math.sin((t-2.6)*12)*3*Math.exp(-(t-2.6)*5);y=GY-r}
  return[x,y,(x-x0)/r]}
 /* flutter: out of the arch, then drifting down like a leaf, swaying, until it settles flat at 2.4 s */
 const u=clamp((t-1.8)/.6,0,1),x=lerp(JCG.GX-20,X,jnE(u))+Math.sin(u*PI*3)*18*(1-u),y=lerp(GY-110,GY-7,u*u*(3-2*u)*.6+u*.4);
 return[x,y,u<1?Math.sin(u*PI*4)*.7*(1-u):0]}
function jcGpose(s,t){
 const x=jcGx(s,t),w=P.w,wt=.05*(x-s.x0);
 if(t<1.98||t>=4.4)return{legs:jcWalk(wt),lean:.05};
 const st=[-.46,.3,.4,.12],gd=[-.62,.42,.55,.22];
 const gu=w===3?{ang:-.2,off:10,hand:[13,-37]}:{ang:-.15,off:6,hand:[13,-35]};
 /* stop dead and rock back, look at it, then guard: weapon pointed at the gate; a micro flinch when the eyes ignite; back to rest at 4.4 */
 let p={legs:jnE(clamp((t-1.98)/.12,0,1))<1?jcWalk(wt).map((v,i)=>lerp(v,st[i],jnE((t-1.98)/.12))):st,lean:jcKey(t,[[1.98,.05],[2.06,-.08],[2.2,-.08],[2.45,.02]])};
 if(t>=2.45){const u=jnE((t-2.45)/.3);p=jcMix(p,Object.assign({legs:gd,lean:.1},gu),u);
  if(t>=2.9&&t<3.15)p.lean=.1+jcKey(t,[[2.9,0],[2.95,-.16],[3.15,0]]);
  if(t>=4.25)p=jcMix(p,{legs:st,lean:.04,ang:-.3,off:0,hand:[8,-28]},jnE((t-4.25)/.15))}
 return p}
jnDef('jcGate',{pick:(f,t)=>t.goal==='mini'&&MB[t.mini]?3:0,dur:6,
 start(s){
  const c=s.th,m=s.to.mini,col=MB[m].col,GY=JCG.GY,GX=JCG.GX,OW=JCG.OW,OH=JCG.OH,glow=c.glow||c.orb||'#ffd27a',sc=SC[m]||1;
  Object.assign(s,{pt:[],mb:m,col,cm:JCG.CH[m][0],cs:JCG.CH[m][1],cr:m==='golem'?18:14,eye:(ES[m]&&ES[m].eye)||col,sc,landed:0,glint:0,ban:0});
  if(m==='necro')s.cr=8;
  /* the hero's walk as a table of x: 140/s, easing to a stop at HS at 2.0 s, still, then on from 4.4 s at up to 150/s */
  const xt=[0];let x=0;for(let i=1;i<=Math.ceil(s.dur*120);i++){const t=i/120,v=t<1.85?140:t<2?140*(1-jnE((t-1.85)/.15)):t<4.4?0:150*jnE((t-4.4)/.25);x+=v/120;xt.push(x)}
  const x2=xt[Math.round(2*120)];s.x0=JCG.HS-x2;s.xt=xt.map(v=>s.x0+v);
  /* the card is not shown (an empty picture in its place): the scene writes the boss's name itself */
  s.cw=1;s.lay.card=mkCv(1,1)[0];
  /* the boss: its own sprite painted once on a stand-in (never one of the island's foes), kept as a flat black mask and its rim */
  const o=Object.assign(mk(m,0,0),{s:'idle',f:1,hf:0,af:0,guard:0,a:0,ph:1,tel:'',sv:null});o.px=o.x;
  const sp=eSprite(o),rim=eOutline(sp,col),cp=k=>{const v=document.createElement('canvas');v.width=sp.c.width;v.height=sp.c.height;const q=v.getContext('2d');q.drawImage(k,0,0);return[v,q]};
  const mk1=cp(sp.c);mk1[1].globalCompositeOperation='source-in';mk1[1].fillStyle='#06040a';mk1[1].fillRect(0,0,mk1[0].width,mk1[0].height);
  s.sil={m:mk1[0],r:cp(rim)[0],w:sp.c.width/sp.q,h:sp.c.height/sp.q};
  /* its eyes, in its own units (facing right): the golem's two core lights, a humanoid's eye at the front of the head */
  const tall=ES[m]&&ES[m].wide?4:0;s.ey=m==='golem'?[[2.2,-46.8],[-1.8,-46.8]]:[[2.6,-44.3-tall],[6.6,-44.3-tall]];
  /* the title: the boss's name in spaced capitals over the island line */
  s.tw=760;s.title=jnLayer(s,'title',s.tw,80,()=>{const nm=EN[m].nm.toUpperCase(),ch=Array.from(nm);let fs=30,sp=6,ws,tw;
   /* a long name gets smaller letters so it always fits across the sky (at most 600 wide; it is shown up to 1.2x as it lands) */
   for(;;){g.font='700 '+fs+'px '+FD;ws=ch.map(k=>g.measureText(k).width);tw=ws.reduce((a,b)=>a+b,0)+sp*(ch.length-1);if(tw<=600||fs<=18)break;fs-=1;sp=Math.max(3,sp-.3)}let cx=s.tw/2-tw/2;g.textAlign='left';g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#000000';g.fillStyle='#f4efe6';
   ch.forEach((k,i)=>{g.strokeText(k,cx,36);g.fillText(k,cx,36);cx+=ws[i]+sp});
   g.textAlign='center';g.font='14px '+FB;g.globalAlpha=.85;g.lineWidth=3;g.strokeText(s.card[0],s.tw/2,70);g.fillStyle='#f4efe6';g.fillText(s.card[0],s.tw/2,70);g.globalAlpha=1});
  /* the portcullis: a grid of dark iron bars with spikes, slid up and down behind the gate's front */
  s.port=jnLayer(s,'port',OW,130,()=>{g.fillStyle='#262030';for(let x=6;x<OW;x+=13){g.fillRect(x-2,0,4,124);g.beginPath();g.moveTo(x-3,124);g.lineTo(x,131);g.lineTo(x+3,124);g.fill()}
   for(let y=10;y<124;y+=22)g.fillRect(0,y,OW,4);g.fillStyle='rgba(255,255,255,.22)';for(let x=6;x<OW;x+=13)g.fillRect(x-1.5,0,1,124);g.fillStyle=hexA(col,.35);for(let x=6;x<OW;x+=13)g.fillRect(x+1,0,1,124)});   /* lit from the arena behind */
  /* everything behind the gate in one opaque picture: the sky, far spires, the arena's curved wall, the dark inside of the arch, the causeway */
  const mt=c.mt,gr=c.gr,dk=c.dirt,haze=c.sky[1];
  s.bg=jcCv(s,'bg',W,H,1.4,()=>{
   jnSky(s);
   const q=jnR(41);
   /* far spires (or pillars, tombs and towers, as the island's own scenery) in the haze */
   g.fillStyle=mix(mt[0],haze,.45);for(let i=0;i<14;i++){const x=q()*W,hh=50+q()*110,w=10+q()*14;g.beginPath();
    if(c.ar==='towers'||c.ar==='pillars'){g.rect(x-w/2,GY-60-hh,w,hh+60);g.moveTo(x-w/2-3,GY-60-hh);g.lineTo(x,GY-80-hh);g.lineTo(x+w/2+3,GY-60-hh)}
    else{g.moveTo(x-w,GY);g.lineTo(x-2,GY-60-hh);g.lineTo(x+3,GY-52-hh);g.lineTo(x+w,GY)}g.fill()}
   g.fillStyle=mix(mt[1],haze,.3);g.beginPath();g.moveTo(0,GY);for(let x=0;x<=W;x+=40)g.lineTo(x,GY-40-Math.sin(x*.013)*14-q()*10);g.lineTo(W,GY);g.closePath();g.fill();
   /* the arena: a great curved wall behind the gate, two tiers of dark arches, a few lit by the light inside */
   const ac=mix(mt[1],'#000000',.15),top=x=>150+Math.pow((x-GX)/330,2)*90;
   g.fillStyle=lg(0,140,0,GY,mix(ac,haze,.15),mix(ac,'#000000',.3));g.beginPath();g.moveTo(250,GY);for(let x=250;x<=W;x+=10)g.lineTo(x,top(x));g.lineTo(W,GY);g.closePath();g.fill();
   g.strokeStyle=hexA(mix(ac,'#ffffff',.2),.5);g.lineWidth=2;g.beginPath();for(let x=250;x<=W;x+=10)g.lineTo(x,top(x)+2);g.stroke();
   for(const [y0,hh] of [[22,30],[66,34]])for(let x=270;x<W;x+=30){const y=top(x)+y0;if(y+hh>GY-6)continue;g.fillStyle=q()<.25?hexA(glow,.55):mix(ac,'#000000',.5);archPath(x,y,13,hh);g.fill()}
   g.fillStyle=hexA(mix(ac,'#000000',.4),.8);for(let x=258;x<W;x+=30)g.fillRect(x,top(x)+14,2,GY);
   /* the inside of the arch: dark, the far floor lit faintly by the arena */
   g.save();archPath(GX,GY-OH,OW,OH);g.clip();g.fillStyle=lg(0,GY-OH,0,GY,mix(dk[1],'#000000',.3),dk[1]);g.fillRect(GX-OW,GY-OH,OW*2,OH);
   g.fillStyle=lg(0,GY-40,0,GY,hexA(glow,0),hexA(glow,.28));g.fillRect(GX-OW,GY-40,OW*2,40);halo(GX,GY-6,70,glow,.35);g.restore();halo(GX,GY-30,80,col,.18);
   /* the causeway: flagstones on top, its stone face below with the dark of the drop showing through its arches */
   const sy=GY;g.fillStyle=mix(mt[1],'#000000',.2);g.fillRect(0,sy+8,W,H-sy);
   g.fillStyle=mix(c.sky[0],'#000000',.35);for(let x=-20;x<W;x+=170){archPath(x+85,sy+44,96,H-sy-44+4);g.fill()}
   g.strokeStyle=hexA(mix(mt[1],'#000000',.6),.6);g.lineWidth=1;g.beginPath();for(let y=sy+20;y<H;y+=14){g.moveTo(0,y);g.lineTo(W,y);for(let x=(y/14%2)*16;x<W;x+=32){g.moveTo(x,y);g.lineTo(x,y+14)}}g.stroke();
   g.fillStyle=mix(c.sky[0],'#000000',.35);for(let x=-20;x<W;x+=170){archPath(x+85,sy+48,88,H-sy-48+4);g.fill()}
   g.fillStyle=lg(0,sy-4,0,sy+10,gr[2],gr[1],gr[0]);g.fillRect(0,sy-3,W,13);g.fillStyle=hexA('#000000',.3);for(let x=0;x<W;x+=26+q()*14)g.fillRect(x,sy-3,1.5,13);
   g.fillStyle=hexA('#ffffff',.18);g.fillRect(0,sy-3,W,1.5);g.fillStyle=mix(gr[0],'#000000',.3);g.fillRect(0,sy+9,W,3)});
  /* the gate's front: two towers and the wall over the arch, the opening cut out (the silhouette and the portcullis show through) */
  const FX=430,FY=90;
  s.front=jnLayer(s,'front',320,282,()=>{g.translate(-FX,-FY);const st=mt[1],lt=mix(mt[1],'#ffffff',.14),dd=mix(mt[1],'#000000',.35);
   const block=(x0,y0,x1,y1)=>{g.fillStyle=lg(x0,0,x1,0,lt,st,dd);g.fillRect(x0,y0,x1-x0,y1-y0);g.strokeStyle=hexA(mix(st,'#000000',.6),.7);g.lineWidth=1;g.beginPath();
    for(let y=y0+14;y<y1;y+=14){g.moveTo(x0,y);g.lineTo(x1,y);for(let x=x0+((y-y0)/14%2?10:0);x<x1;x+=20){g.moveTo(x,y);g.lineTo(x,Math.min(y1,y+14))}}g.stroke()};
   block(530,165,650,GY);g.save();g.globalCompositeOperation='destination-out';archPath(GX,GY-OH,OW,OH);g.fill();g.restore();
   g.strokeStyle=mix(st,'#000000',.5);g.lineWidth=5;archPath(GX,GY-OH,OW+6,OH+2);g.stroke();g.strokeStyle=lt;g.lineWidth=1.5;archPath(GX,GY-OH,OW+10,OH+4);g.stroke();
   g.fillStyle=lt;g.beginPath();g.moveTo(GX-8,GY-OH-6);g.lineTo(GX+8,GY-OH-6);g.lineTo(GX+5,GY-OH+10);g.lineTo(GX-5,GY-OH+10);g.closePath();g.fill();   /* the keystone */
   for(let x=530;x<650;x+=16)g.fillRect(x,152,10,14);
   for(const tx of [454,650]){block(tx,112,tx+76,GY);g.fillStyle=dd;for(let x=tx-4;x<tx+80;x+=16){g.fillRect(x,98,10,15)}g.fillStyle=lt;g.fillRect(tx-4,108,84,6);
    g.fillStyle=mix(dk[1],'#000000',.3);rr(tx+34,140,8,22,4);g.fill();g.fillStyle=hexA(glow,.7);rr(tx+36,146,4,14,2);g.fill()}
   g.fillStyle=hexA('#000000',.25);g.fillRect(454,GY-6,272,6)});
  s.fxy=[FX,FY]},
 step(s,dt){
  const t=s.t,x=jcGx(s,t);
  jnAt(s,'bed',0,'jn_gate_wind');jnAt(s,'bed2',3,'jn_gate_wind',{v:.7});
  for(const [k,at,v] of [['d1',.6,1],['d2',1.2,.85],['d3',1.8,.7]])jnAt(s,k,at,'jn_gate_drum',{v});
  if(t<1.98||t>=4.4)jnStepSfx(s,.05*(x-s.x0),'jn_gate_step');
  jnAt(s,'ban',1.3,'jn_gate_banner');jnAt(s,'ch',1.8,s.cs);
  /* the landing: effects by boss (a stuck blade bites the stone, the boulder and the skull knock, the glove lands without a sound) */
  if(jnAt(s,'land',2.15)){const p=jcGch(s,2.15),m=s.mb,X=p[0],Y=JCG.GY;
   if(m==='warlord'||m==='champion'){s.shk=3;for(let i=0;i<7;i++)jcPart(s,{x:X,y:Y-4,vx:(rnd()-.5)*160,vy:-60-rnd()*120,gv:500,s:2.4,c:m==='warlord'?'#ff8a3a':'#ffd24a',l:.45});
    for(let i=0;i<6;i++)jcPart(s,{x:X+(rnd()-.5)*8,y:Y-2,vx:(rnd()-.5)*120,vy:-80-rnd()*100,gv:600,s:3,c:s.th.gr[0],l:.6})}
   if(m==='archmage'||m==='champion')jcPart(s,{k:'ring',fl:1,x:X,y:Y,s:30,c:m==='archmage'?'#b08aff':'#ff3a4a',a:.9,l:.5});
   if(m==='archmage')jcPart(s,{k:'glow',x:X,y:Y-8,s:26,c:'#b08aff',a:.9,l:.4});
   if(m==='golem'){s.shk=3;for(let i=0;i<5;i++)jcPart(s,{x:X+50,y:Y-2,vx:(rnd()-.5)*140,vy:-70-rnd()*90,gv:600,s:3,c:s.th.mt[0],l:.6})}
   if(m==='necro')for(let i=0;i<3;i++)jcPart(s,{x:X+50,y:Y-2,vx:(rnd()-.5)*90,vy:-40-rnd()*50,gv:500,s:2,c:'#d8d2c4',l:.4})}
  if(s.shk>0)s.shk=Math.max(0,s.shk-dt*10);
  /* the crystal trails a streak of light as it flies */
  if(s.mb==='archmage'&&t>=1.8&&t<2.15){const p=jcGch(s,t);jcPart(s,{k:'glow',x:p[0],y:p[1],s:12,c:'#b08aff',a:.7,l:.25})}
  if(s.mb==='champion'&&t>=1.8&&((s.em=(s.em||0)-dt)<=0)){s.em=.08;const p=jcGch(s,t);jcPart(s,{x:p[0]+(rnd()-.5)*4,y:p[1]-16,vx:(rnd()-.5)*20,vy:-50-rnd()*30,s:1.8,c:rnd()<.5?'#ffd24a':'#ff5a3a',l:.6})}
  if(jnAt(s,'ready',2.6,'jn_gate_ready'))s.glint=2.6;
  if(jnAt(s,'eyes',2.9,'jn_gate_eyes')){for(const k of [0,.18])jcPart(s,{k:'ring',x:JCG.BX,y:JCG.GY-24*s.sc,s:20*s.sc,gr:1.3,c:s.col,a:.7,l:.6+k,wait:k})}
  jnAt(s,'name',3.1,'jn_gate_name');jnAt(s,'port',4.15,'jn_gate_portcullis');
  jcTick(s,dt)},
 draw(s){
  const t=s.t,c=s.th,GY=JCG.GY,GX=JCG.GX,x=jcGx(s,t),col=s.col,glow=c.glow||c.orb||'#ffd27a';
  /* a slow push in on the gate; once it has settled (2.4 s) the background and the gate's front are copied 1:1 from pictures taken
     through the settled camera, which is much cheaper than scaling them every frame */
  const pu=jnE(t/2.4),set=t>=2.4;s.z=1+.16*pu;s.cx=lerp(W/2,480,pu);s.cy=lerp(H/2,262,pu);jcClampCam(s,W,H);
  if(set)blit(jcSnap(s,'bk',()=>jnPart(s.bg,0,0,jcView(s)),0,0,W,H,1),0,0);
  jcCam(s,()=>{
   if(!set)jnPart(s.bg,0,0,jcView(s));
   /* the light inside the arena, stronger as the gate opens */
   const op=jnE((t-4.15)/.5);if(op>0)halo(GX,GY-30,80+40*op,col,.3*op);   /* (its steady part is in the background picture) */
   /* the silhouette in the arch: fades in at 2.5 s, breathes, turns away at 4.1 s and fades */
   const sa=clamp((t-2.5)/.4,0,1)*(1-clamp((t-4.1)/.3,0,1));
   if(sa>0){const sv=s.sil,sc=s.sc,tr=t>=4.1,bx=JCG.BX+(tr?8*jnE((t-4.1)/.3):0),br=1+.01*Math.sin(t*.8*TAU),rp=t<2.9?.5:t<3.2?lerp(1,.5,(t-2.9)/.3):.5;
    g.save();g.translate(bx,GY);g.scale((tr?1:-1)*sc,sc*br);g.globalAlpha=sa*rp;g.drawImage(sv.r,-EX,-EY,sv.w,sv.h);g.globalAlpha=sa;g.drawImage(sv.m,-EX,-EY,sv.w,sv.h);g.restore();g.globalAlpha=1;
    /* the eyes ignite at 2.9 s: 0, then 1.3, then 1 in 0.15 s */
    if(t>=2.9&&!tr){const k=t<2.98?lerp(0,1.3,(t-2.9)/.08):t<3.05?lerp(1.3,1,(t-2.98)/.07):1;
     for(const e of s.ey){const ex=bx-e[0]*sc,ey=GY+e[1]*sc*br;halo(ex,ey,9*k,s.eye,.95*sa);g.fillStyle='#ffffff';g.globalAlpha=sa;g.fillRect(ex-k,ey-k,2*k,2*k);g.globalAlpha=1}}}
   /* the portcullis, half raised; it grinds up 40 from 4.15 s */
   jnPart(s.port,GX-JCG.OW/2,JCG.PY-130-40*op,[0,166,W,H]);   /* only the part below the wall's top: the front picture hides the rest */
   if(!set)blit(s.front,s.fxy[0],s.fxy[1])});
  if(set){const z=s.z,fx=Math.floor(W/2+(s.fxy[0]-s.cx)*z),fy=Math.floor(H/2+(s.fxy[1]-s.cy)*z);blit(jcSnap(s,'fk',()=>blit(s.front,s.fxy[0],s.fxy[1]),fx,fy,Math.ceil(320*z)+2,Math.ceil(282*z)+2),fx,fy)}
  jcCam(s,()=>{
   const op=jnE((t-4.15)/.5);
   /* the banners: limp, then streaming from 1.3 s; a flare of the boss's colour runs down each at 3.1 s */
   const bs=jnE((t-1.3)/.25);for(const [bx,ph] of [[492,0],[688,1.7]])jcGBan(s,bx,176,24,96,col,bs,t,ph);
   /* the challenge */
   if(t>=1.8)jcGchal(s,t);
   /* the hero; a glint runs along the raised weapon at 2.6 s */
   const pz=jcGpose(s,t),hy=GY;
   g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x,hy+1,15,3.5,0,0,TAU);g.fill();
   /* stepping over the boulder, the skull or the glove: a small hop as he passes it */
   const cx=JCG.HS+50,hop=s.cm!=='stick'&&t>4.4?Math.max(0,1-Math.abs(x-cx)/26)*(s.cm==='roll'?16:6):0;
   jcHero(x,hy-hop,1,pz);
   if(t>=2.6&&t<2.95&&P.w!==3){const L=(P.w===1||P.w===6?100:P.w===4?30:P.w===5?64:55),h=jcPt(x,hy,1,pz,pz.hand||[13,-35]),a=(pz.ang||0)+(pz.lean||0),u=(t-2.6)/.35,tx=h[0]+Math.cos(a)*L*(.3+.7*u),ty=h[1]+Math.sin(a)*L*(.3+.7*u);
    halo(tx,ty,16,'#ffffff',.8*(1-u));g.fillStyle='#ffffff';star4(tx,ty,7*(1-u*.6),t*3)}
   /* in the arch the hero is lit from inside */
   if(x>520)halo(x,hy-30,40,col,.3*clamp((x-520)/30,0,1));
   jcParts(s)});
  jnAmb(0);
  /* the name: 3.1 s, scaling 1.2 to 1 and fading in over 0.3 s; a rule line in the boss's colour grows under it */
  if(t>=3.1){const u=jnE((t-3.1)/.3),k=1.2-.2*u,tw=s.tw;g.save();g.globalAlpha=u;g.translate(W/2,110);g.scale(k,k);g.drawImage(s.title,-tw/2,-44,tw,80);g.restore();
   const rl=260*u;g.fillStyle=col;g.globalAlpha=u;g.fillRect(W/2-rl/2,113,rl,2);halo(W/2,114,40*u,col,.4*u);g.globalAlpha=1}}});
/* a banner hanging from its bar at x,y: w wide, l long, in colour col, with a darker border, a swallow-tail notch and a gold ring;
   st 0 hangs limp, 1 streams in the wind; at 3.1 s a flare of its own colour runs down it */
function jcGBan(s,x,y,w,l,col,st,t,ph){
 const n=7,pt=[];for(let i=0;i<=n;i++){const v=i/n,amp=(1.2+5*st)*v,dx=Math.sin(t*(2+5*st)+ph-v*3.4)*amp-st*v*v*l*.32;pt.push([dx,y+l*v*(1-.12*st*v)])}
 g.fillStyle='#1a1014';g.fillRect(x-w/2-4,y-4,w+8,4);g.fillStyle='#caa24a';circ(x-w/2-4,y-2,2.2);g.fill();circ(x+w/2+4,y-2,2.2);g.fill();
 const L=pt[n];g.fillStyle=col;g.strokeStyle=mix(col,'#000000',.25);g.lineWidth=2.4;g.lineJoin='round';g.beginPath();g.moveTo(x-w/2,y);
 for(const q of pt)g.lineTo(x-w/2+q[0],q[1]);g.lineTo(x+L[0],L[1]-12);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();g.stroke();
 g.fillStyle=hexA('#000000',.18);g.beginPath();for(const q of pt)g.lineTo(x+w/2-6+q[0],q[1]);for(let i=n;i>=0;i--)g.lineTo(x+w/2+pt[i][0],pt[i][1]);g.closePath();g.fill();
 const m=pt[2],ex=x+m[0],ey=m[1]+4;g.strokeStyle='#ffd24a';g.lineWidth=2.2;circ(ex,ey,6);g.stroke();g.fillStyle='#ffd24a';circ(ex,ey,1.6);g.fill();
 if(t>=3.1&&t<3.6){const u=(t-3.1)/.5,i=Math.min(n,Math.floor(u*n)),q=pt[i];halo(x+q[0],q[1],26,col,.8*(1-u*.6))}}
/* the boss's challenge at its place at time t */
function jcGchal(s,t){
 const p=jcGch(s,t),m=s.mb;g.save();g.translate(p[0],p[1]);g.rotate(p[2]);g.lineJoin='round';g.lineCap='round';
 if(m==='warlord'){/* his axe: a long haft and a broad grey head, the head buried in the stone once it lands */
  g.strokeStyle='#2a1608';g.lineWidth=6;g.beginPath();g.moveTo(0,-2);g.lineTo(0,-52);g.stroke();g.strokeStyle='#5a3a1e';g.lineWidth=4;g.stroke();
  g.strokeStyle='#caa24a';g.lineWidth=4.4;for(const y of [-40,-46]){g.beginPath();g.moveTo(-2.2,y);g.lineTo(2.2,y);g.stroke()}
  g.fillStyle='#8a9098';g.strokeStyle='#2a2a30';g.lineWidth=1.2;g.beginPath();g.moveTo(-3,-12);g.quadraticCurveTo(-11,-12,-14,-22);g.quadraticCurveTo(-24,-8,-20,8);g.quadraticCurveTo(-12,2,-3,2);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(3,-10);g.quadraticCurveTo(10,-10,13,-18);g.quadraticCurveTo(20,-6,16,6);g.quadraticCurveTo(10,1,3,2);g.closePath();g.fill();g.stroke();
  g.strokeStyle='#e8ecf4';g.lineWidth=1.6;g.beginPath();g.moveTo(-14,-21);g.quadraticCurveTo(-23,-8,-19.5,7);g.stroke();g.fillStyle='#3a3a42';g.fillRect(-3.5,-14,7,17)}
 else if(m==='archmage'){/* a violet crystal, point first */
  halo(0,-6,16,'#b08aff',.7);g.fillStyle='#b08aff';g.strokeStyle='#ffffff';g.lineWidth=1.2;g.beginPath();g.moveTo(0,6);g.lineTo(5,-6);g.lineTo(0,-18);g.lineTo(-5,-6);g.closePath();g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(0,-16);g.lineTo(-3.5,-6);g.lineTo(0,4);g.closePath();g.fill()}
 else if(m==='champion'){/* a burning brand */
  g.strokeStyle='#2a1608';g.lineWidth=4.6;g.beginPath();g.moveTo(0,6);g.lineTo(0,-30);g.stroke();g.strokeStyle='#6a4426';g.lineWidth=3;g.stroke();g.fillStyle='#3a2414';g.fillRect(-3,-34,6,6);
  const f=Math.sin(T*13)*2;halo(0,-40,22,'#ff5a3a',.7);g.fillStyle='#ff5a3a';g.beginPath();g.moveTo(-5,-32);g.quadraticCurveTo(-7,-44,f,-54);g.quadraticCurveTo(7,-44,5,-32);g.closePath();g.fill();
  g.fillStyle='#ffd24a';g.beginPath();g.moveTo(-2.5,-32);g.quadraticCurveTo(-3,-39,f*.5,-45);g.quadraticCurveTo(3,-39,2.5,-32);g.closePath();g.fill()}
 else if(m==='golem'){/* a boulder with cracks that glow cyan */
  const r=s.cr;g.fillStyle=radg(-4,-4,2,r,mix(s.th.mt[0],'#ffffff',.35),mix(s.th.mt[1],'#000000',.1));g.strokeStyle='#14181c';g.lineWidth=1.2;circ(0,0,r);g.fill();g.stroke();
  const pu=.6+.4*Math.sin(t*6);halo(0,0,r*1.3,'#5ae8e0',.45*pu);g.strokeStyle='#5ae8e0';g.lineWidth=1.4;g.beginPath();g.moveTo(-9,-5);g.lineTo(-2,1);g.lineTo(3,-8);g.moveTo(2,1);g.lineTo(9,5);g.moveTo(-5,6);g.lineTo(0,10);g.stroke()}
 else if(m==='necro'){/* a skull that comes to rest face up; its sockets light green */
  const r=s.cr;g.rotate(-p[2]+Math.sin(p[2])*.6);g.fillStyle='#e8e2d4';g.strokeStyle='#2a2620';g.lineWidth=1.1;circ(0,-1,r);g.fill();g.stroke();g.fillStyle='#d8d2c4';rr(-4.5,4,9,5,2);g.fill();g.stroke();
  const lit=clamp((t-2.7)/.3,0,1);g.fillStyle='#1a1610';circ(-3,-1,2.3);g.fill();circ(3,-1,2.3);g.fill();if(lit>0){halo(0,-1,16,'#7dff9b',.7*lit);g.fillStyle='#7dff9b';g.globalAlpha=lit;circ(-3,-1,1.4);g.fill();circ(3,-1,1.4);g.fill();g.globalAlpha=1}
  g.strokeStyle='#2a2620';g.beginPath();for(let i=-3;i<=3;i+=2){g.moveTo(i,4);g.lineTo(i,8.6)}g.stroke()}
 else{/* the Duelist's white glove, a red ribbon settling across it */
  g.scale(1.7,1.7);g.fillStyle='#f4efe6';g.strokeStyle='#3a3440';g.lineWidth=1;g.beginPath();g.moveTo(-9,2);g.lineTo(5,2);for(let i=0;i<4;i++){g.lineTo(6+i*.4,-1-i*.2);g.lineTo(12-i,-2.4+i*1.1)}g.lineTo(6,3.5);g.lineTo(-9,4.5);g.closePath();g.fill();g.stroke();
  g.fillStyle='#e0d8cc';g.fillRect(-11,1.5,4,3.5);const rb=clamp((t-2.2)/.3,0,1);g.strokeStyle='#c81e3a';g.lineWidth=1.8;g.beginPath();g.moveTo(-6,-4+rb*5);g.quadraticCurveTo(-1,-3+rb*6,3,-6+rb*7);g.quadraticCurveTo(6,-2+rb*5,9,-5+rb*6);g.stroke()}
 g.restore();
 /* a stuck blade sits in a little crater of broken stone */
 if(s.cm==='stick'&&t>=2.15){g.fillStyle=hexA('#000000',.35);g.beginPath();g.ellipse(p[0],JCG.GY-1,10,2.5,0,0,TAU);g.fill();g.fillStyle=s.th.gr[0];for(const d of [-8,-4,5,9]){g.beginPath();g.moveTo(p[0]+d-2,JCG.GY-1);g.lineTo(p[0]+d,JCG.GY-4-Math.abs(d)*.1);g.lineTo(p[0]+d+2,JCG.GY-1);g.fill()}}}
/* the sounds of the gate (recipe format: see the SFX table). A challenge's sound starts as it is thrown (1.8 s) and lands 0.35 s later */
sfxDef({
 jn_gate_wind:{w:'gate of a mini boss: a cold, low wind bed',vr:[.3,8],L:[{noise:'pink',lp:[500,300,600],a:.6,h:1.2,d:2.9,c:1,v:.35},{noise:'white',bp:[700,1100,600],q:3,a:.8,d:2.8,c:1,v:.08},{tone:'sine',f:55,a:.8,d:2.8,c:1,v:.08}]},
 jn_gate_drum:{w:'gate of a mini boss: one low drum beat (three, slowing)',rv:.3,vr:[.3,5],L:[{tone:'sine',f:[90,45],d:.35,c:2.5,v:.7},{noise:'brown',lp:300,d:.2,v:.5}]},
 jn_gate_banner:{w:'gate of a mini boss: the banners snap taut',L:[{noise:'white',bp:1400,q:1.2,d:.06,c:3,n:2,s:.07,fa:.6,v:.55},{noise:'pink',bp:[600,1200],q:1,a:.02,d:.25,v:.3}]},
 jn_gate_axe:{w:'gate of a mini boss: the Warlord\'s axe whirls through the air and bites the stone',L:[{noise:'white',bp:900,q:2,trem:[14,.9],a:.05,d:.35,c:1,v:.4},{tone:'sine',f:[110,45],t:.35,d:.25,c:3,v:.5},{noise:'pink',lp:[2500,400],t:.35,d:.18,v:.42},{ring:'metal',f:520,t:.35,d:.3,v:.2}]},
 jn_gate_crystal:{w:'gate of a mini boss: the Archmage\'s crystal shrieks down and chimes',rv:.3,L:[{tone:'sine',f:[1800,3200],fm:[3.01,2,.2],a:.03,d:.35,c:1.2,v:.15},{ring:'glass',f:2400,t:.35,d:.8,v:.3},{ring:'glass',f:3600,t:.37,d:.6,v:.15}]},
 jn_gate_brand:{w:'gate of a mini boss: the Champion\'s burning brand whooshes down and stabs the stone',L:[{noise:'pink',bp:[400,1200],q:.9,trem:[22,.4],a:.05,d:.35,c:1,v:.45},{noise:'white',bp:2000,t:.35,d:.05,c:3,v:.5},{tone:'sine',f:[180,70],t:.35,d:.15,v:.5},{noise:'pink',lp:2000,trem:[18,.5],t:.37,a:.05,d:.5,v:.2}]},
 jn_gate_boulder:{w:'gate of a mini boss: the Golem\'s boulder lands, bounces and rolls to a stop',L:[{tone:'sine',f:[90,40],t:.35,d:.2,c:3,v:.6},{tone:'sine',f:[80,40],t:.6,d:.15,c:3,v:.35},{noise:'brown',lp:[300,150],trem:[16,.5],t:.35,a:.05,d:.5,c:1.5,v:.5}]},
 jn_gate_skull:{w:'gate of a mini boss: the Necromancer\'s skull bounces twice and its jaw clacks',L:[{ring:'wood',f:700,t:.35,d:.1,v:.4},{ring:'wood',f:760,t:.6,d:.08,v:.3},{noise:'white',bp:2500,q:2,t:.35,d:.02,n:2,s:.25,v:.3},{ring:'wood',f:1100,t:.9,d:.06,c:4,n:2,s:.06,v:.3}]},
 jn_gate_glove:{w:'gate of a mini boss: the Duelist\'s glove lands softly, one plucked string',rv:.25,L:[{noise:'pink',bp:900,q:.8,t:.6,d:.06,c:3,v:.5},{tone:'tri',f:392,lp:1800,t:.7,a:.005,d:.6,c:2.5,vib:[5,.2],v:.3}]},
 jn_gate_ready:{w:'gate of a mini boss: the hero raises his weapon, a bright metal ring',rv:.25,L:[{ring:'metal',f:1500,d:.9,v:.35},{noise:'white',hp:5000,d:.05,v:.2},{ring:'glass',f:3000,t:.02,d:.6,v:.1}]},
 jn_gate_eyes:{w:'gate of a mini boss: the boss\'s eyes ignite, a deep and sinister swell',rv:.4,L:[{tone:'saw',f:[55,52],lp:[200,700,300],u:20,a:.25,d:1.3,c:1.5,v:.4},{tone:'sine',f:[220,233],trem:[6,.3],a:.3,d:1.2,v:.12},{noise:'brown',lp:300,a:.2,d:1,v:.3}]},
 jn_gate_name:{w:'gate of a mini boss: the boss\'s name across the sky, a deep gong',rv:.5,L:[{ring:'gong',f:110,d:2.6,v:.36},{tone:'sine',f:55,a:.01,d:2,v:.18}]},
 jn_gate_portcullis:{w:'gate of a mini boss: the portcullis grinds up on its chains',L:[{noise:'white',bp:2500,q:4,trem:[24,.8],a:.05,d:.55,c:1,v:.25},{noise:'brown',lp:500,trem:[9,.5],a:.05,d:.55,c:1,v:.45},{ring:'metal',f:300,t:.52,d:.4,c:3,v:.3}]},
 jn_gate_step:{w:'gate of a mini boss: a step on flagstones',vr:[1.5,25],L:[{noise:'pink',bp:[700,350],q:1,d:.06,c:3,v:.45},{tone:'sine',f:[140,80],d:.04,v:.2},{noise:'white',hp:4000,d:.015,v:.08}]}});

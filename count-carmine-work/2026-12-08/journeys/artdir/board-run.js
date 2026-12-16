/* STYLE.md snippets, exactly as printed there (prefix K_ = rename to your scene kind). p = K_pal(J.th), t = scene time (J.t) */
function K_pal(t){return{t,ar:!!(t.ar||t.castle),
 glow:t.glow||(t.stars||t.moon?'#8fdcff':'#ffc870'),leaf:t.leaf||null,trunk:t.trunk||mix(t.dirt[1],'#000000',.25),
 hill:t.hill||[mix(t.mt[1],t.gr[1],.35),mix(t.mt[1],'#000000',.2)],
 wood:[mix('#c48a4a',t.dirt[0],.25),mix('#8a5a2c',t.dirt[0],.25),mix('#5a3a1e',t.dirt[1],.25)],wol:'#2a1608',rope:['#3a2412','#c8a46a'],
 water:[mix(t.sky[2],'#ffffff',.45),mix(mix(t.sky[1],t.mt[1],.4),'#3a7ac0',.45),mix(mix(t.mt[1],'#000000',.35),'#1a3a6a',.4)],
 cave:[mix(t.dirt[1],'#000000',.5),mix(t.dirt[0],t.mt[1],.3)],snow:['#ffffff','#dce8f6','rgba(110,140,190,.35)'],
 bird:mix(t.sky[0],'#000000',.55),sunny:!!t.orb&&!t.moon&&!t.stars&&!t.ar,
 far:(c,k)=>mix(c,t.sky[1],k===undefined?.45:k),near:(c,k)=>mix(c,'#000000',k===undefined?.4:k)}}

function K_rockFill(p,x0,y0,w,h,r){const side=w<=300;   /* narrow masses (cliffs, columns) get the side light; wide floors and ceilings only the vertical gradient, so tiles join */
 g.fillStyle=side?lg(x0,y0,x0+w*.3,y0+h,mix(p.t.dirt[0],'#ffffff',.08),p.t.dirt[0],p.t.dirt[1]):lg(0,y0,0,y0+h,p.t.dirt[0],p.t.dirt[1]);g.fill();g.save();g.clip();
 for(let i=0;i<h/24;i++){const y=y0+14+i*24+r()*8;g.strokeStyle='rgba(0,0,0,.14)';g.lineWidth=2+r()*2;g.beginPath();g.moveTo(x0-10,y);for(let x=x0;x<=x0+w+30;x+=30)g.lineTo(x,y+Math.sin(x*.03+i*2)*4+r()*3);g.stroke()}
 g.translate(x0,y0-6);rockTex(w,h,r);g.translate(-x0,6-y0);
 g.strokeStyle='rgba(20,10,6,.45)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<w*h/7000;i++){let x=x0+r()*w,y=y0+r()*h;g.moveTo(x,y);for(let k=0;k<3;k++){x+=(r()-.5)*10;y+=5+r()*8;g.lineTo(x,y)}}g.stroke();
 if(side){g.fillStyle=lg(x0,0,x0+w,0,'rgba(255,255,255,.1)','rgba(255,255,255,0)','rgba(0,0,0,0)','rgba(0,0,0,.22)');g.fillRect(x0-12,y0-12,w+24,h+24)}g.restore()}

function K_post(p,x,y,h){g.lineJoin='round';g.strokeStyle=p.wol;g.lineWidth=1.4;
 g.fillStyle=lg(x-3.5,0,x+3.5,0,p.wood[0],p.wood[1],p.wood[2]);g.beginPath();g.moveTo(x-3.5,y+2);g.lineTo(x-3.5,y-h+2);g.lineTo(x,y-h-1.5);g.lineTo(x+3.5,y-h+2);g.lineTo(x+3.5,y+2);g.closePath();g.fill();g.stroke();
 g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();g.moveTo(x+1.2,y-h+7);g.lineTo(x+1.2,y-3);g.stroke();
 g.fillStyle=p.rope[1];g.strokeStyle=p.rope[0];g.lineWidth=1;for(const k of [8,12]){rr(x-4.6,y-h+k,9.2,3,1.2);g.fill();g.stroke()}}

function K_sagY(y0,y1,sag,u){return lerp(y0,y1,u)+4*sag*u*(1-u)}
function K_rope(p,x0,y0,x1,y1,sag,w){w=w||1.6;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+sag*2,x1,y1);
 g.strokeStyle=p.rope[0];g.lineWidth=w+1.4;g.stroke();g.strokeStyle=p.rope[1];g.lineWidth=w;g.stroke();
 g.setLineDash([1.5,3]);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=w*.5;g.stroke();g.setLineDash([])}

function K_plank(p,x,y,a,w){w=w||9;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=lg(0,-2,0,2.6,p.wood[0],p.wood[2]);g.strokeStyle=p.wol;g.lineWidth=1.1;
 rr(-w/2,-2,w,4.6,1);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-w/2+1,-1.5,w-2,1);g.restore()}

function K_water(p,x0,x1,y,d,t){g.fillStyle=lg(0,y,0,y+d,p.water[1],p.water[2]);g.fillRect(x0,y,x1-x0,d);g.fillStyle=hexA(p.water[0],.9);g.fillRect(x0,y,x1-x0,1.6);
 g.fillStyle=hexA(p.water[0],.55);for(let i=0;i<(x1-x0)/12;i++){const u=(hsh(i,1)+t*(.06+.08*hsh(i,2)))%1;g.fillRect(x0+u*(x1-x0-10),y+3+hsh(i,3)*(d-6),4+7*hsh(i,4),1.2)}}
function K_ripple(p,x,y,rx,t){g.strokeStyle=hexA(p.water[0],.7);g.lineWidth=1.2;for(let k=0;k<2;k++){const u=(t*.8+k*.5)%1;g.globalAlpha=1-u;g.beginPath();g.ellipse(x,y,rx+u*10,2+u*2.5,0,0,TAU);g.stroke()}g.globalAlpha=1}

function K_fallCv(p,w,h){const c=mkCv(w,h);onto(c[1],()=>{g.fillStyle=lg(0,0,w,0,hexA(p.water[0],.85),hexA(p.water[1],.8),hexA(p.water[2],.85));g.fillRect(0,0,w,h);g.lineCap='round';
 for(let i=0;i<w*h/60;i++){const x=hsh(i,1)*w,y=hsh(i,2)*h,l=10+hsh(i,3)*34;g.strokeStyle=hsh(i,4)<.6?'rgba(255,255,255,.5)':hexA(p.water[2],.4);g.lineWidth=.8+hsh(i,5)*1.6;
  for(const o of [0,-h]){g.beginPath();g.moveTo(x,y+o);g.lineTo(x,y+o+l);g.stroke()}}});return c[0]}
function K_fall(p,cv,x,y,h,t){const w=cv.lw,o=(t*170)%cv.lh;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let k=-1;k*cv.lh<h+cv.lh;k++)g.drawImage(cv,x,y+o+k*cv.lh,w,cv.lh);g.restore();
 g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x,y,2,h);halo(x+w/2,y+h,w*.9,'#ffffff',.35);
 g.fillStyle='#ffffff';g.beginPath();for(let i=0;i<7;i++){const u=i/6,b=Math.sin(t*9+i*2.1)*2;el(x+u*w,y+h-1+b*.3,6+b,3.5+b*.5)}g.fill()}

function K_stalactite(p,x,y,l,w){g.fillStyle=lg(x-w,0,x+w,0,mix(p.cave[1],'#ffffff',.12),p.cave[0]);g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.3,y+l*.5,x,y+l);g.quadraticCurveTo(x+w*.2,y+l*.5,x+w,y);g.closePath();g.fill();
 g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(x-w*.6,y);g.quadraticCurveTo(x-w*.25,y+l*.5,x-.5,y+l*.9);g.lineTo(x-w*.1,y);g.closePath();g.fill()}
function K_dark(J,lights,a){if(!J.dk||J.dk.S!==S){const c=mkCv(W,H);J.dk={S,c:c[0],x:c[1]}}
 onto(J.dk.x,()=>{g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,W,H);g.fillStyle='rgba(6,4,14,'+a+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';
  for(const l of lights)for(let k=0;k<2;k++)g.drawImage(haloCv('#ffffff'),l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2);g.globalCompositeOperation='source-over'});
 blit(J.dk.c,0,0);for(const l of lights)if(l[3])halo(l[0],l[1],l[2]*.7,l[3],.3)}

function K_crystal(p,x,y,s,t){const c=p.glow,pu=.75+.25*Math.sin(t*2.4+x);halo(x,y-12*s,30*s,c,.5*pu);
 for(const [dx,h,a] of [[-6,15,-.38],[6,12,.42],[0,24,.04]]){g.save();g.translate(x+dx*s,y+2);g.rotate(a);const w=4.2*s,hh=h*s;
  g.fillStyle=mix(c,'#ffffff',.5);g.beginPath();g.moveTo(-w,0);g.lineTo(-w,-hh);g.lineTo(0,-hh-w*1.7);g.lineTo(0,0);g.closePath();g.fill();
  g.fillStyle=mix(c,'#000000',.3);g.beginPath();g.moveTo(w,0);g.lineTo(w,-hh);g.lineTo(0,-hh-w*1.7);g.lineTo(0,0);g.closePath();g.fill();
  g.globalAlpha=.6*pu;g.fillStyle='#ffffff';g.fillRect(-w*.65,-hh+1,1.1*s,hh*.75);g.globalAlpha=1;g.restore()}}

function K_flame(x,y,s,t){const fl=(w,h,c,ph)=>{const sw=Math.sin(t*11+ph+x)*2.2*s,hh=h*s*(1+.1*Math.sin(t*15+ph+x));g.fillStyle=c;g.beginPath();g.moveTo(x-w*s,y);g.quadraticCurveTo(x-w*s*1.15,y-hh*.45,x+sw,y-hh);g.quadraticCurveTo(x+w*s*1.15,y-hh*.45,x+w*s,y);g.quadraticCurveTo(x,y+4*s,x-w*s,y);g.closePath();g.fill()};
 fl(9.5,32,'#ff7a2a',0);fl(6.6,23,'#ffb23a',1.7);fl(3.7,13,'#fff0a8',3.1)}
function K_torch(p,x,y,t){halo(x,y-12,44,'#ff9a3a',.5+.08*Math.sin(t*13+x));g.strokeStyle=OL;g.lineWidth=1.1;g.lineJoin='round';
 g.fillStyle='#2a2430';rr(x-3,y+5,6,13,1.5);g.fill();g.stroke();g.fillStyle=lg(x-2,0,x+2,0,p.wood[0],p.wood[2]);rr(x-2,y-2,4,17,1);g.fill();g.stroke();
 g.fillStyle='#4a3a2c';rr(x-3,y-3,6,6,1.5);g.fill();g.stroke();g.fillStyle='#5a5068';rr(x-4,y+8,8,3,1);g.fill();g.stroke();K_flame(x,y-1,.42,t)}

function K_steps(c,x,y,n,run,rise){g.fillStyle=lg(0,y-n*rise,0,y,c[1],c[0]);g.beginPath();g.moveTo(x,y);for(let i=0;i<n;i++){g.lineTo(x+i*run,y-(i+1)*rise);g.lineTo(x+(i+1)*run,y-(i+1)*rise)}g.lineTo(x+n*run,y+40);g.lineTo(x,y+40);g.closePath();g.fill();
 for(let i=0;i<n;i++){const sx=x+i*run,sy=y-(i+1)*rise;g.fillStyle=c[2];g.fillRect(sx,sy,run,2.5);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(sx,sy+2.5,run,1.5);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(sx,sy+2.5,1.5,rise-2.5);
  if(i%2){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(sx+run*.55,sy+4,1.2,rise+8)}}}

function K_castle(x,y,s,body,win,t){g.fillStyle=body;const tw=(cx,w,h,sp)=>{g.fillRect(cx-w/2,y-h,w,h);for(let q=0;q<3;q++)g.fillRect(cx-w/2+q*w/2.5,y-h-6*s,w/5,6*s);
  if(sp){g.beginPath();g.moveTo(cx-w/2-3*s,y-h-6*s);g.lineTo(cx,y-h-sp);g.lineTo(cx+w/2+3*s,y-h-6*s);g.closePath();g.fill()}};
 tw(x,90*s,120*s,0);tw(x-62*s,30*s,170*s,60*s);tw(x+62*s,30*s,170*s,60*s);tw(x-110*s,26*s,110*s,44*s);tw(x+110*s,26*s,110*s,44*s);tw(x,34*s,200*s,80*s);
 g.fillRect(x-130*s,y-60*s,260*s,60*s);
 g.fillStyle=win;for(const [wx,wy] of [[-62,140],[62,150],[0,170],[-110,85],[110,90],[0,120],[-24,95],[24,95]]){g.globalAlpha=.75+.25*Math.sin(t*3+wx);rr(x+wx*s-2.5*s,y-wy*s,5*s,9*s,2.5*s);g.fill()}g.globalAlpha=1;
 halo(x,y-130*s,90*s,win,.18);const fw=Math.sin(t*5)*3*s;g.fillStyle='#b01c44';g.beginPath();g.moveTo(x,y-280*s);g.lineTo(x+18*s,y-275*s+fw);g.lineTo(x,y-270*s);g.closePath();g.fill()}

function K_snowCap(p,x0,x1,y){g.fillStyle=p.snow[2];g.beginPath();for(let x=x0;x<x1;x+=9)el(x+4.5,y+3.5,5.8,3.2);g.fill();
 g.fillStyle=p.snow[0];g.beginPath();g.rect(x0,y-2.5,x1-x0,3);for(let x=x0;x<x1;x+=9)el(x+4.5,y+.6,5.4,2.8);g.fill();
 g.fillStyle=p.snow[1];for(let x=x0+6;x<x1-4;x+=23){g.beginPath();g.moveTo(x-2,y+2);g.lineTo(x,y+7+hsh(x,1)*5);g.lineTo(x+2,y+2);g.fill()}}

function K_tuft(p,x,y,s,t){if(p.ar)return;const sw=Math.sin(t*1.8+x*.03)*2*s;g.lineCap='round';g.lineWidth=1.5;
 for(let k=0;k<5;k++){const h=(6+hsh(x,k)*7)*s,dx=(k-2)*1.7*s;g.strokeStyle=p.t.gr[k%3];g.beginPath();g.moveTo(x+dx,y+1);g.quadraticCurveTo(x+dx+sw*.3,y-h*.6,x+dx*1.5+sw,y-h);g.stroke()}}

function K_snag(p,x,y,s,col){g.strokeStyle=col||p.trunk;g.lineCap='round';const br=(x0,y0,a,l,w,d)=>{const x1=x0+Math.sin(a)*l,y1=y0-Math.cos(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();
  if(d>0){br(x1,y1,a-.45-hsh(x0,d)*.3,l*.68,w*.62,d-1);br(x1,y1,a+.4+hsh(y0,d)*.3,l*.62,w*.62,d-1)}};br(x,y,-.05,34*s,6*s,3)}
function K_tree(p,x,y,s,r){if(p.leaf){g.save();g.translate(0,y);tree(x,s,r);g.restore()}else K_snag(p,x,y,s)}

function K_bird(p,x,y,s,t,ph){const f=Math.sin(t*9+ph)*4*s;g.strokeStyle=p.bird;g.lineWidth=1.6*s;g.lineCap='round';g.lineJoin='round';
 g.beginPath();g.moveTo(x-8*s,y-f);g.quadraticCurveTo(x-3*s,y-3*s-f*.4,x,y);g.quadraticCurveTo(x+3*s,y-3*s-f*.4,x+8*s,y-f);g.stroke()}
function K_eagle(p,x,y,s,t,dir){const f=Math.sin(t*3.2)*8,c=mix('#4a3020',p.t.sky[1],.2);g.save();g.translate(x,y);g.scale(dir*s,s);
 const wing=(col,fy,sx)=>{g.fillStyle=col;g.beginPath();g.moveTo(5,-1);g.quadraticCurveTo(2*sx,-12+fy*.5,-4*sx,-22+fy);
  for(const [wx,wy] of [[-8,-19],[-7,-17],[-11,-16],[-9,-14],[-13,-12]])g.lineTo(wx*sx,wy+fy*(1+wy/40));g.quadraticCurveTo(-8,-4,-5,1);g.closePath();g.fill()};
 wing(mix(c,'#000000',.3),f*.8,.8);g.fillStyle=c;g.beginPath();el(0,1,11,3.6);g.fill();g.beginPath();g.moveTo(-9,0);g.lineTo(-17,-2.5);g.lineTo(-17,4.5);g.closePath();g.fill();
 g.fillStyle='#f4efe6';g.beginPath();el(10.5,-.5,3.8,3.1);g.fill();g.fillStyle='#ffd24a';g.beginPath();g.moveTo(13.6,-1.6);g.lineTo(17.4,.2);g.lineTo(13.8,1.4);g.closePath();g.fill();
 wing(mix(c,'#ffffff',.08),f,1);g.restore()}

function K_sign(p,x,y,txt){g.font='bold 11px '+FB;const w=Math.max(46,g.measureText(txt).width+18);K_post(p,x,y,62);
 g.fillStyle=lg(0,y-78,0,y-56,p.wood[0],p.wood[1]);g.strokeStyle=p.wol;g.lineWidth=1.4;g.lineJoin='round';g.beginPath();g.moveTo(x-12,y-78);g.lineTo(x+w-14,y-78);g.lineTo(x+w,y-67);g.lineTo(x+w-14,y-56);g.lineTo(x-12,y-56);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x-10,y-76,w-26,1.5);g.fillStyle=p.wol;g.textAlign='center';g.fillText(txt,x+w/2-12,y-63);g.textAlign='left'}

function K_peak(p,x,y,w,h,k){const c=p.far(p.t.mt[0],k);g.fillStyle=c;g.beginPath();g.moveTo(x-w,y);g.lineTo(x-w*.1,y-h);g.lineTo(x+w,y);g.closePath();g.fill();
 g.fillStyle=mix(c,'#000000',.18);g.beginPath();g.moveTo(x-w*.1,y-h);g.lineTo(x+w,y);g.lineTo(x+w*.15,y);g.closePath();g.fill();
 if(p.t.amb==='snow'||p.t.pine){g.fillStyle=mix('#ffffff',c,k===undefined?.15:k*.4);g.beginPath();g.moveTo(x-w*.1,y-h);g.lineTo(x-w*.38,y-h*.62);g.lineTo(x-w*.2,y-h*.66);g.lineTo(x-w*.06,y-h*.56);g.lineTo(x+w*.1,y-h*.68);g.lineTo(x+w*.3,y-h*.6);g.closePath();g.fill()}}

function K_rainbow(p,x,y,R){if(!p.sunny)return;g.lineWidth=3;['#ff5a5a','#ffb84a','#ffe45e','#6ad86a','#5ab8ff','#9a6aff'].forEach((c,i)=>{g.strokeStyle=hexA(c,.16);g.beginPath();g.arc(x,y,R-i*3,PI*1.08,PI*1.92);g.stroke()})}
function K_cloudSeaCv(p,w){const c=mkCv(w,110),t=p.t,sh=mix(t.cl,t.sky[0],.35);onto(c[1],()=>{for(let row=0;row<3;row++)for(let x=-40;x<w+40;x+=64){const s=.8+row*.3+hsh(x,row)*.4;cloud(x+hsh(x,row+3)*40,26+row*24,s,mix(t.cl,t.sky[2],.35-row*.12),sh)}
 g.fillStyle=lg(0,80,0,110,mix(t.cl,t.sky[2],.1),mix(t.cl,t.sky[2],.3));g.fillRect(0,84,w,26)});return c[0]}
/* specimen board for STYLE.md: every snippet in snips.js drawn on several themes, with the hero and a 64 px ruler for scale */
function clr(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0)}
function hero(x,y){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+2,15,4,0,0,TAU);g.fill();P.x=x;P.y=y;P.f=1;P.on=true;P.mv=false;P.vy=0;drawP()}
function ruler(x,y){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(x,y-64,2,64);g.fillRect(x-3,y-64,8,1.5);g.fillRect(x-3,y-1.5,8,1.5);g.font='bold 9px '+FB;g.fillText('64',x+5,y-56)}
function setTh(t){th=t;WW=1600;BGC=null;dirty=false;cam=0;camP=0;initAmb()}
function outdoor(k,t){const p=K_pal(TH[k]),r=RNG(7);setTh(TH[k]);clr();drawBg();
 K_peak(p,120,300,90,120,.55);K_peak(p,250,310,70,90,.5);if(!J0.cs)J0.cs=K_cloudSeaCv(p,420);blit(J0.cs,180,330+Math.sin(t)*2);
 /* cliff on the left: climbable face on its right edge */
 g.beginPath();g.moveTo(0,150);g.lineTo(180,150);for(let y=150;y<=450;y+=25)g.lineTo(180+(hsh(y,1)-.5)*8+(y>300?14:0),y);g.lineTo(0,450);g.closePath();K_rockFill(p,0,150,200,300,r);
 g.save();g.translate(0,150);if(p.ar)slabCap(-6,186);else grassCap(-6,186,r);g.restore();if(p.t.amb==='snow')K_snowCap(p,-4,186,148);
 K_tree(p,40,150,.8,RNG(3));for(const x of [70,110,150])K_tuft(p,x,150,1,t);hero(120,150);ruler(150,150);
 /* rope bridge */
 const x0=215,x1=515,y0=232,sag=18;g.globalAlpha=1;
 K_rope(p,x0,y0-30,x1,y0-30,sag*.8,1.4);
 for(let x=x0+6;x<x1;x+=11){const u=(x-x0)/(x1-x0),y=K_sagY(y0,y0,sag,u);if(Math.abs(x-385)<8)continue;K_plank(p,x,y,(sag*4*(1-2*u))/(x1-x0)*1.6,9)}
 for(let x=x0+30;x<x1-10;x+=34){const u=(x-x0)/(x1-x0);g.strokeStyle=p.rope[0];g.lineWidth=1;g.beginPath();g.moveTo(x,K_sagY(y0-30,y0-30,sag*.8,u));g.lineTo(x,K_sagY(y0,y0,sag,u));g.stroke()}
 K_post(p,x0,y0+4,40);K_post(p,x1,y0+4,40);hero(300,K_sagY(y0,y0,sag,(300-x0)/(x1-x0))-2);
 K_rope(p,x0,y0-26,x1,y0-26,sag*.85,1.8);
 /* ground, sign, waterfall and pool on the right */
 g.beginPath();g.moveTo(540,372);g.lineTo(800,372);g.lineTo(800,450);g.lineTo(540,450);g.closePath();K_rockFill(p,540,372,260,80,r);g.save();g.translate(0,372);if(p.ar)slabCap(534,806);else grassCap(534,806,r);g.restore();
 g.beginPath();g.moveTo(640,160);g.lineTo(800,160);g.lineTo(800,372);g.lineTo(700,372);g.lineTo(690,160);g.closePath();K_rockFill(p,640,160,160,212,r);
 if(!J0.fc)J0.fc=K_fallCv(p,34,180);K_fall(p,J0.fc,650,170,190,t);K_rainbow(p,667,380,70);K_water(p,600,720,366,14,t);K_ripple(p,667,368,14,t);
 K_sign(p,560,372,'Isle 6 of 23');K_tree(p,760,372,1,RNG(5));K_tuft(p,600,372,1,t);
 for(let i=0;i<3;i++)K_bird(p,400+i*30,70+i*9,.8,t,i*1.7);K_eagle(p,520,110,1,t,1);
 drawAmb();vignette();SHEET.grab(k+' outdoor: cliff, bridge, sign, fall, birds, eagle')}
function cave(k,t){const p=K_pal(TH[k]),r=RNG(11);setTh(TH[k]);clr();
 g.fillStyle=lg(0,0,0,H,p.cave[0],p.cave[1],p.cave[0]);g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.5;g.beginPath();g.rect(0,60,W,320);g.clip();g.translate(0,54);rockTex(W,320,r);g.restore();
 g.beginPath();g.moveTo(0,0);g.lineTo(W,0);for(let x=W;x>=0;x-=40)g.lineTo(x,70+hsh(x,2)*30);g.closePath();K_rockFill(p,0,0,W,100,r);
 for(let x=30;x<W;x+=70)K_stalactite(p,x+hsh(x,3)*30,80+hsh(x,4)*18,18+hsh(x,5)*26,6+hsh(x,6)*5);
 g.beginPath();g.moveTo(0,372);for(let x=0;x<=W;x+=40)g.lineTo(x,372+(hsh(x,7)-.5)*3);g.lineTo(W,450);g.lineTo(0,450);g.closePath();K_rockFill(p,0,372,W,80,r);
 K_crystal(p,180,374,1,t);K_crystal(p,560,374,1.3,t);K_torch(p,400,250,t);hero(300,372);ruler(330,372);
 K_dark(J0,[[300,340,110],[180,355,90,p.glow],[560,350,110,p.glow],[400,240,120,'#ff9a3a'],[760,300,200]],.78);
 SHEET.grab(k+' cave: walls, stalactites, crystals (glow '+p.glow+'), torch, darkness')}
function stairs(t){const p=K_pal(TH.castle),J=J0;th=TH.castle;WW=1600;BGC=null;cam=0;camP=0;clr();
 const o=th;th=TTH;BGC=J.bgc&&J.bgS===S?J.bgc:null;drawBg();J.bgc=BGC;J.bgS=S;th=o;titleSky();const back=th===TH.castle;
 g.fillStyle='rgba(26,16,36,.35)';g.fillRect(0,0,W,H);K_castle(560,330,.9,'#1a1024','#ffb04a',t);
 const c=['#2e2640','#4a4060','#6a5e86'];K_steps(c,120,400,12,30,12);for(let i=0;i<12;i+=4)K_torch(p,150+i*30,400-i*12-46,t);
 hero(255,400-5*12);ruler(280,340);g.fillStyle=lg(0,330,0,H,'rgba(200,180,220,0)','rgba(200,180,220,.35)');g.fillRect(0,330,W,120);vignette();
 SHEET.grab('stairs: back(J) line from STYLE.md, th restored: '+back)}
function waterCell(k,t){const p=K_pal(TH[k]),r=RNG(9);setTh(TH[k]);clr();drawBg();
 g.beginPath();g.rect(0,372,800,80);K_rockFill(p,0,372,800,80,r);g.save();g.translate(0,372);if(p.ar)slabCap(-6,806);else grassCap(-6,806,r);g.restore();
 K_water(p,250,470,374,18,t);for(const x of [290,345,400]){g.fillStyle=mix(p.t.dirt[0],'#888888',.5);g.beginPath();g.ellipse(x,373,13,6,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x-3,370,7,2.5,0,0,TAU);g.fill();K_ripple(p,x,376,12,t+x)}
 g.beginPath();g.moveTo(600,150);g.lineTo(800,150);g.lineTo(800,372);g.lineTo(640,372);g.lineTo(640,150);g.closePath();K_rockFill(p,600,150,200,222,r);
 if(!J0.wc)J0.wc=K_fallCv(p,44,180);K_rainbow(p,700,380,80);K_fall(p,J0.wc,650,160,205,t);K_water(p,560,760,366,8,t);
 K_tree(p,90,372,1,RNG(4));for(const x of [140,500,540])K_tuft(p,x,372,1,t);hero(200,372);K_sign(p,500,372,'Isle 8 of 23');
 drawAmb();vignette();SHEET.grab(k+' water: stream, stones, fall, rainbow (wide ground fill)')}
const J0={};
try{SHEET.start(2,600);localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;fade=0;enemies=[];P.hp=P.mh;hurtV=0;
 T=3.3;DT=1/60;
 for(const k of ['meadow','snow','night','quarry']){J0.fc=null;J0.cs=null;outdoor(k,2.2);cave(k,2.2)}
 for(const k of ['meadow','autumn','sunset','dusk','grave','night','snow','storm']){J0.wc=null;waterCell(k,2.2)}
 stairs(2.2);
}catch(e){SHEET.fail(e)}
SHEET.done();

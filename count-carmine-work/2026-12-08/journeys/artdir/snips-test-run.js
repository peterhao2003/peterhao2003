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
/* test: every STYLE.md snippet runs on every theme (and the title theme) without throwing, leaves the canvas state clean, and is fast */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 const ks=Object.keys(TH),bad=[],J={};let ms=0,n=0;
 for(const k of ks.concat(['TTH'])){const t=k==='TTH'?TTH:TH[k];th=t;BGC=null;const p=K_pal(t),r=RNG(5);
  for(const v of ['glow','trunk','bird','water','cave','wood','hill'])(Array.isArray(p[v])?p[v]:[p[v]]).forEach(c=>{if(!/^#[0-9a-f]{6}$/i.test(c))bad.push(k+' '+v+' '+c)});
  try{const t0=performance.now();g.save();
   g.beginPath();g.rect(0,100,200,300);K_rockFill(p,0,100,200,300,r);g.beginPath();g.rect(0,370,800,80);K_rockFill(p,0,370,800,80,r);K_post(p,50,300,44);K_rope(p,50,270,250,270,16);K_plank(p,100,300,.1);
   K_water(p,0,300,370,14,1.3);K_ripple(p,40,372,12,1.3);const fc=K_fallCv(p,34,160);K_fall(p,fc,400,100,200,1.3);K_stalactite(p,200,0,30,7);
   K_dark(J,[[300,300,100],[100,300,80,p.glow]],.8);K_crystal(p,500,370,1,1.3);K_flame(600,370,1,1.3);K_torch(p,650,250,1.3);
   K_steps(['#2e2640','#4a4060','#6a5e86'],100,400,6,28,11);K_castle(560,330,.8,'#1a1024','#ffb04a',1.3);K_snowCap(p,0,200,100);K_tuft(p,300,370,1,1.3);
   K_snag(p,700,370,1);K_tree(p,720,370,1,RNG(3));K_bird(p,300,80,1,1.3,0);K_eagle(p,400,90,1,1.3,1);K_sign(p,500,370,'Isle 6 of 23');K_peak(p,300,300,80,100);
   K_rainbow(p,300,300,60);blit(K_cloudSeaCv(p,300),0,330);
   if(g.globalAlpha!==1||g.globalCompositeOperation!=='source-over')bad.push(k+' left alpha/composite changed');
   if(typeof g.getLineDash==='function'&&g.getLineDash().length)bad.push(k+' left a line dash');
   g.restore();ms+=performance.now()-t0;n++}
  catch(e){bad.push(k+' threw '+String(e.stack||e).slice(0,300))}}
 rec('every snippet runs on all '+(ks.length+1)+' themes, colours are #rrggbb, canvas state restored',bad.length===0,bad);
 out.data.msPerTheme=+(ms/Math.max(1,n)).toFixed(2);
 /* per-frame snippets only (cached canvases excluded): must be cheap */
 th=TH.night;const p=K_pal(th),fc=K_fallCv(p,40,180),t0=performance.now();for(let i=0;i<60;i++){K_fall(p,fc,400,100,200,i/60);K_water(p,0,300,370,14,i/60);K_crystal(p,500,370,1,i/60);K_torch(p,650,250,i/60);K_rope(p,50,270,250,270,16);K_bird(p,300,80,1,i/60,0);K_eagle(p,400,90,1,i/60,1);K_dark(J,[[300,300,100],[100,300,80,p.glow]],.8)}
 const per=(performance.now()-t0)/60;out.data.msPerFrameAnimated=+per.toFixed(2);rec('the animated snippets together cost under 4 ms a frame',per<4,{per});
 /* no top-level const/let in the snippet source (two scene files pasting the same const would break the whole page) */
 rec('snippets define only K_ functions',Object.keys(window).filter(k=>/^K_/.test(k)).every(k=>typeof window[k]==='function'),Object.keys(window).filter(k=>/^K_/.test(k)));
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();

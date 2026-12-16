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

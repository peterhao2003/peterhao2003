/* close-ups of each snippet at 3x (pieces) and the cave with and without darkness */
function clr(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0)}
function hero(x,y){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(x,y+2,15,4,0,0,TAU);g.fill();P.x=x;P.y=y;P.f=1;P.on=true;P.mv=false;P.vy=0;drawP()}
function setTh(t){th=t;WW=1600;BGC=null;dirty=false;cam=0;camP=0;initAmb()}
function pieces(k,t){const p=K_pal(TH[k]);setTh(TH[k]);clr();drawBg();g.save();g.scale(3,3);
 K_post(p,20,120,46);K_rope(p,20,86,120,86,8,1.8);for(let x=26;x<120;x+=11)K_plank(p,x,K_sagY(122,122,6,(x-20)/100),0,9);K_post(p,120,120,46);
 K_sign(p,150,120,'Isle 6 of 23');K_crystal(p,30,60,1,t);K_torch(p,70,40,t);K_bird(p,110,20,1,t,0);K_eagle(p,170,30,1,t,1);
 K_tuft(p,215,120,1,t);K_snag(p,240,120,.8);K_stalactite(p,200,0,30,7);g.restore();SHEET.grab(k+' pieces 3x: post rope plank sign crystal torch bird eagle tuft snag stalactite')}
function cave(k,t,dark){const p=K_pal(TH[k]),r=RNG(11);setTh(TH[k]);clr();
 g.fillStyle=lg(0,0,0,H,p.cave[0],p.cave[1],p.cave[0]);g.fillRect(0,0,W,H);
 g.save();g.globalAlpha=.5;g.beginPath();g.rect(0,60,W,320);g.clip();g.translate(0,54);rockTex(W,320,r);g.restore();
 g.beginPath();g.moveTo(0,0);g.lineTo(W,0);for(let x=W;x>=0;x-=40)g.lineTo(x,70+hsh(x,2)*30);g.closePath();K_rockFill(p,0,0,W,100,r);
 for(let x=30;x<W;x+=70)K_stalactite(p,x+hsh(x,3)*30,80+hsh(x,4)*18,18+hsh(x,5)*26,6+hsh(x,6)*5);
 g.beginPath();g.moveTo(0,372);for(let x=0;x<=W;x+=40)g.lineTo(x,372+(hsh(x,7)-.5)*3);g.lineTo(W,450);g.lineTo(0,450);g.closePath();K_rockFill(p,0,372,W,80,r);
 K_crystal(p,180,374,1,t);K_crystal(p,560,374,1.3,t);K_torch(p,400,250,t);hero(300,372);
 if(dark)K_dark(J0,[[300,340,110],[180,355,90,p.glow],[560,350,110,p.glow],[400,240,120,'#ff9a3a'],[760,300,200]],dark);
 SHEET.grab(k+' cave, darkness '+dark)}
const J0={};
try{SHEET.start(2,600);localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;fade=0;enemies=[];P.hp=P.mh;hurtV=0;T=3.3;DT=1/60;
 pieces('meadow',2.2);pieces('night',2.2);pieces('snow',2.2);pieces('volcano',2.2);
 cave('night',2.2,0);cave('night',2.2,.78);cave('volcano',2.2,0);cave('volcano',2.2,.78);
}catch(e){SHEET.fail(e)}
SHEET.done();

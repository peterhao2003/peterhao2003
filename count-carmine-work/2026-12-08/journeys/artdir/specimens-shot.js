/* art director reference: close-ups (zoomed world) of the game's props, the hero and foes, so the journey scenes can match them */
function zoomFrame(cx,cy,z,extra){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);
 if(dirty)buildCaches();cam=cx-W/2;camP=cam;drawBg();g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy);drawWorld();if(extra)extra();g.restore();vignette()}
function setTh(k){th=TH[k];dirty=true;BGC=null;initAmb();cut=null;fade=0;enemies=[];P.hp=P.mh;P.hurt=0;hurtV=0;flash=0;exit=false;for(let i=0;i<20;i++){T+=1/60;DT=1/60}}
try{SHEET.start(2,600);localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;fade=0;
 /* 1: meadow, hero beside a tree on the decor strip, 2.4x */
 setTh('meadow');P.x=300;P.y=G;P.f=1;zoomFrame(300,G-40,2.4);SHEET.grab('meadow 2.4x: hero, decor trees/bushes, ground, grass');
 setTh('meadow');P.x=560;P.y=G;zoomFrame(620,G-110,2.2);SHEET.grab('meadow 2.2x: floating platform rockCv + grassCap + vines');
 setTh('snow');P.x=300;P.y=G;zoomFrame(300,G-40,2.4);SHEET.grab('snow 2.4x: pine trees, snowy grass');
 setTh('volcano');P.x=90;P.y=G;zoomFrame(110,G-50,2.6);SHEET.grab('volcano 2.6x: brazier, slabCap, ar ground, hero');
 setTh('quarry');P.x=420;P.y=G;zoomFrame(560,G-120,1.6);SHEET.grab('quarry 1.6x: spires+crystals far, slab platforms');
 setTh('grave');P.x=420;P.y=G;zoomFrame(420,G-120,1.5);SHEET.grab('grave 1.5x: tombs, dead trees');
 /* signpost and a chest */
 setTh('autumn');exit=true;chests=[{x:WW-150,y:G,vy:0,open:0,item:'x'}];P.x=WW-110;P.y=G;P.f=1;zoomFrame(WW-100,G-50,2.6);SHEET.grab('autumn 2.6x: NEXT ISLE signpost, chest');chests=[];exit=false;
 /* foes */
 setTh('dusk');const xs=[200,270,340,410,480,560];['skeleton','knight','wolf','goblin','zombie','bat'].forEach((t,i)=>{const o=mk(t,xs[i],t==='bat'?G-60:G);o.f=-1;enemies.push(o)});P.x=130;P.y=G;
 zoomFrame(360,G-40,1.9);SHEET.grab('dusk 1.9x: foes and their outlines');enemies=[];
 setTh('night');P.x=400;P.y=G;CAMPA={t:.95,x:400,y:G,f:1};zoomFrame(400,G-40,2.4);SHEET.grab('night 2.4x: camp (tent, flag, fire)');CAMPA=null;
 /* hero alone, very close */
 setTh('highsky');P.x=400;P.y=G;P.f=1;zoomFrame(400,G-32,5);SHEET.grab('hero 5x (feet at G, ~60 px tall)');
 setTh('meadow');P.x=400;P.y=G;P.f=1;P.mv=true;P.wt=1.2;zoomFrame(400,G-32,5);SHEET.grab('hero 5x running');P.mv=false;
 mode='title';preview();for(let i=0;i<30;i++){T+=1/60;DT=1/60}
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);if(dirty)buildCaches();cam=0;drawBg();g.save();g.translate(-668*1.2+400,-200*1.2+225);g.scale(1.2,1.2);titleSky();g.restore();
 g.save();g.translate(W/2,H/2);g.scale(3,3);dBat({a:1.2,hf:0});g.translate(40,0);dBat({a:2.8,hf:0});g.restore();SHEET.grab('title sky blood moon 1.2x + dBat 3x');
}catch(e){SHEET.fail(e)}
SHEET.done();

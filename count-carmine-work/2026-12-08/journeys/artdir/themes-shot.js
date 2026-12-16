/* art director reference: the existing game art in many themes (no HUD), plus the title scene */
function frameNoHud(){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,cv.width,cv.height);g.setTransform(S,0,0,S,0,0);
 if(dirty)buildCaches();drawBg();g.save();g.translate(-Math.round(cam*S)/S,-Math.round(camY*S)/S);drawWorld();g.restore();drawFront()}
try{SHEET.start(3,400);localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;fade=0;
 const ks=['meadow','highsky','sunset','autumn','dusk','storm','snow','night','volcano','arcane','quarry','grave','moon','crimson','castle'];
 for(const k of ks){th=TH[k];dirty=true;BGC=null;initAmb();cut=null;fade=0;
  enemies=[];P.hp=P.mh;P.hurt=0;hurtV=0;flash=0;for(let i=0;i<40;i++){T+=1/60;DT=1/60}
  P.x=520;P.y=G;P.f=1;cam=k==='castle'?0:330;camP=cam;fade=0;frameNoHud();SHEET.grab(k+(TH[k].ar?' (ar:'+TH[k].ar+')':''))}
 mode='title';preview();for(let i=0;i<30;i++){T+=1/60;DT=1/60}draw();SHEET.grab('title scene (TTH + titleSky)');
}catch(e){SHEET.fail(e)}
SHEET.done();

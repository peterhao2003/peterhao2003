/* example for film.sh: a hero swings at a zombie on isle 6; eight pictures, one every 0.1 s */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'sunset',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;
enemies=[mk('zombie',P.x+70,G,{tm:99})];fade=0;
FILM.play(.3);
press('r');FILM.shoot(.8,.1,'heavy');rel('r');
FILM.zoom(P.x-cam,G-60,320);FILM.grab('zoomed in on the hero');
FILM.done(4);

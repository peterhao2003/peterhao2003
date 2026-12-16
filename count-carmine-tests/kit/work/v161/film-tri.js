/* the trident's Air Smash since 1.6.1: a burst of water */
window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.wl=[6];save();startPlay();cut=null;
setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;
enemies=[mk('zombie',P.x+90,G,{tm:99})];enemies[0].hp=enemies[0].mh=1e6;P.w=6;stats();P.x=400;P.acd=0;FILM.play(.2);
press('w');FILM.play(.05);rel('w');FILM.play(.28);press('r');FILM.play(.03);rel('r');
FILM.zoom(P.x-cam+40,G-70,420);FILM.shoot(1.1,.07,'tri');FILM.zoom(null);FILM.grab('whole screen, weapon '+WP[P.w].n);FILM.done(4);
